(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const fl="180",Df=0,zl=1,Uf=2,Mu=1,Nf=2,Ii=3,ki=0,Mn=1,Ge=2,Ki=0,Ks=1,jn=2,Ol=3,Bl=4,Ff=5,gs=100,kf=101,zf=102,Of=103,Bf=104,Hf=200,Vf=201,Gf=202,Wf=203,lc=204,hc=205,qf=206,Xf=207,Yf=208,jf=209,Zf=210,Jf=211,$f=212,Kf=213,Qf=214,uc=0,fc=1,dc=2,ir=3,pc=4,mc=5,gc=6,vc=7,Ko=0,td=1,ed=2,Qi=0,nd=1,id=2,sd=3,rd=4,od=5,ad=6,cd=7,wu=300,sr=301,rr=302,xc=303,_c=304,Qo=306,yc=1e3,ys=1001,Mc=1002,Yn=1003,ld=1004,Qr=1005,Mi=1006,fa=1007,Ji=1008,Si=1009,Su=1010,bu=1011,zr=1012,dl=1013,es=1014,mi=1015,Zr=1016,pl=1017,ml=1018,Or=1020,Eu=35902,Tu=35899,Au=1021,Cu=1022,ni=1023,Br=1026,Hr=1027,gl=1028,vl=1029,Ru=1030,xl=1031,_l=1033,Io=33776,Do=33777,Uo=33778,No=33779,wc=35840,Sc=35841,bc=35842,Ec=35843,Tc=36196,Ac=37492,Cc=37496,Rc=37808,Pc=37809,Lc=37810,Ic=37811,Dc=37812,Uc=37813,Nc=37814,Fc=37815,kc=37816,zc=37817,Oc=37818,Bc=37819,Hc=37820,Vc=37821,Gc=36492,Wc=36494,qc=36495,Xc=36283,Yc=36284,jc=36285,Zc=36286,hd=3200,ud=3201,ta=0,fd=1,Zi="",Wn="srgb",or="srgb-linear",Bo="linear",ke="srgb",Rs=7680,Hl=519,dd=512,pd=513,md=514,Pu=515,gd=516,vd=517,xd=518,_d=519,Vl=35044,Gl="300 es",wi=2e3,Ho=2001;class hr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Wl=1234567;const Ir=Math.PI/180,Vr=180/Math.PI;function Ts(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]+"-"+gn[t&255]+gn[t>>8&255]+"-"+gn[t>>16&15|64]+gn[t>>24&255]+"-"+gn[e&63|128]+gn[e>>8&255]+"-"+gn[e>>16&255]+gn[e>>24&255]+gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]).toLowerCase()}function ge(i,t,e){return Math.max(t,Math.min(e,i))}function yl(i,t){return(i%t+t)%t}function yd(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Md(i,t,e){return i!==t?(e-i)/(t-i):0}function Dr(i,t,e){return(1-e)*i+e*t}function wd(i,t,e,n){return Dr(i,t,1-Math.exp(-e*n))}function Sd(i,t=1){return t-Math.abs(yl(i,t*2)-t)}function bd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Ed(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Td(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Ad(i,t){return i+Math.random()*(t-i)}function Cd(i){return i*(.5-Math.random())}function Rd(i){i!==void 0&&(Wl=i);let t=Wl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Pd(i){return i*Ir}function Ld(i){return i*Vr}function Id(i){return(i&i-1)===0&&i!==0}function Dd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ud(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Nd(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),f=o((t+n)/2),h=r((t-n)/2),u=o((t-n)/2),d=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*f,c*h,c*u,a*l);break;case"YZY":i.set(c*u,a*f,c*h,a*l);break;case"ZXZ":i.set(c*h,c*u,a*f,a*l);break;case"XZX":i.set(a*f,c*p,c*d,a*l);break;case"YXY":i.set(c*d,a*f,c*p,a*l);break;case"ZYZ":i.set(c*p,c*d,a*f,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ys(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Rn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Xt={DEG2RAD:Ir,RAD2DEG:Vr,generateUUID:Ts,clamp:ge,euclideanModulo:yl,mapLinear:yd,inverseLerp:Md,lerp:Dr,damp:wd,pingpong:Sd,smoothstep:bd,smootherstep:Ed,randInt:Td,randFloat:Ad,randFloatSpread:Cd,seededRandom:Rd,degToRad:Pd,radToDeg:Ld,isPowerOfTwo:Id,ceilPowerOfTwo:Dd,floorPowerOfTwo:Ud,setQuaternionFromProperEuler:Nd,normalize:Rn,denormalize:Ys};class mt{constructor(t=0,e=0){mt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class nn{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],f=n[s+2],h=n[s+3];const u=r[o+0],d=r[o+1],p=r[o+2],v=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=f,t[e+3]=h;return}if(a===1){t[e+0]=u,t[e+1]=d,t[e+2]=p,t[e+3]=v;return}if(h!==v||c!==u||l!==d||f!==p){let g=1-a;const m=c*u+l*d+f*p+h*v,y=m>=0?1:-1,x=1-m*m;if(x>Number.EPSILON){const E=Math.sqrt(x),M=Math.atan2(E,m*y);g=Math.sin(g*M)/E,a=Math.sin(a*M)/E}const _=a*y;if(c=c*g+u*_,l=l*g+d*_,f=f*g+p*_,h=h*g+v*_,g===1-a){const E=1/Math.sqrt(c*c+l*l+f*f+h*h);c*=E,l*=E,f*=E,h*=E}}t[e]=c,t[e+1]=l,t[e+2]=f,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],f=n[s+3],h=r[o],u=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+f*h+c*d-l*u,t[e+1]=c*p+f*u+l*h-a*d,t[e+2]=l*p+f*d+a*u-c*h,t[e+3]=f*p-a*h-c*u-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),f=a(s/2),h=a(r/2),u=c(n/2),d=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=u*f*h+l*d*p,this._y=l*d*h-u*f*p,this._z=l*f*p+u*d*h,this._w=l*f*h-u*d*p;break;case"YXZ":this._x=u*f*h+l*d*p,this._y=l*d*h-u*f*p,this._z=l*f*p-u*d*h,this._w=l*f*h+u*d*p;break;case"ZXY":this._x=u*f*h-l*d*p,this._y=l*d*h+u*f*p,this._z=l*f*p+u*d*h,this._w=l*f*h-u*d*p;break;case"ZYX":this._x=u*f*h-l*d*p,this._y=l*d*h+u*f*p,this._z=l*f*p-u*d*h,this._w=l*f*h+u*d*p;break;case"YZX":this._x=u*f*h+l*d*p,this._y=l*d*h+u*f*p,this._z=l*f*p-u*d*h,this._w=l*f*h-u*d*p;break;case"XZY":this._x=u*f*h-l*d*p,this._y=l*d*h-u*f*p,this._z=l*f*p+u*d*h,this._w=l*f*h+u*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],f=e[6],h=e[10],u=n+a+h;if(u>0){const d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(f-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>h){const d=2*Math.sqrt(1+n-a-h);this._w=(f-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>h){const d=2*Math.sqrt(1+a-n-h);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+f)/d}else{const d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ge(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,f=e._w;return this._x=n*f+o*a+s*l-r*c,this._y=s*f+o*c+r*a-n*l,this._z=r*f+o*l+n*c-s*a,this._w=o*f-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),f=Math.atan2(l,a),h=Math.sin((1-e)*f)/l,u=Math.sin(e*f)/l;return this._w=o*h+this._w*u,this._x=n*h+this._x*u,this._y=s*h+this._y*u,this._z=r*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{constructor(t=0,e=0,n=0){N.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ql.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ql.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),f=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+c*l+o*h-a*f,this.y=n+c*f+a*l-r*h,this.z=s+c*h+r*f-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return da.copy(this).projectOnVector(t),this.sub(da)}reflect(t){return this.sub(da.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const da=new N,ql=new nn;class de{constructor(t,e,n,s,r,o,a,c,l){de.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){const f=this.elements;return f[0]=t,f[1]=s,f[2]=a,f[3]=e,f[4]=r,f[5]=c,f[6]=n,f[7]=o,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],f=n[4],h=n[7],u=n[2],d=n[5],p=n[8],v=s[0],g=s[3],m=s[6],y=s[1],x=s[4],_=s[7],E=s[2],M=s[5],b=s[8];return r[0]=o*v+a*y+c*E,r[3]=o*g+a*x+c*M,r[6]=o*m+a*_+c*b,r[1]=l*v+f*y+h*E,r[4]=l*g+f*x+h*M,r[7]=l*m+f*_+h*b,r[2]=u*v+d*y+p*E,r[5]=u*g+d*x+p*M,r[8]=u*m+d*_+p*b,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8];return e*o*f-e*a*l-n*r*f+n*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8],h=f*o-a*l,u=a*c-f*r,d=l*r-o*c,p=e*h+n*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return t[0]=h*v,t[1]=(s*l-f*n)*v,t[2]=(a*n-s*o)*v,t[3]=u*v,t[4]=(f*e-s*c)*v,t[5]=(s*r-a*e)*v,t[6]=d*v,t[7]=(n*c-l*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(pa.makeScale(t,e)),this}rotate(t){return this.premultiply(pa.makeRotation(-t)),this}translate(t,e){return this.premultiply(pa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const pa=new de;function Lu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Vo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Fd(){const i=Vo("canvas");return i.style.display="block",i}const Xl={};function Gr(i){i in Xl||(Xl[i]=!0,console.warn(i))}function kd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const Yl=new de().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jl=new de().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function zd(){const i={enabled:!0,workingColorSpace:or,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ke&&(s.r=Fi(s.r),s.g=Fi(s.g),s.b=Fi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ke&&(s.r=Qs(s.r),s.g=Qs(s.g),s.b=Qs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Zi?Bo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Gr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Gr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[or]:{primaries:t,whitePoint:n,transfer:Bo,toXYZ:Yl,fromXYZ:jl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Wn},outputColorSpaceConfig:{drawingBufferColorSpace:Wn}},[Wn]:{primaries:t,whitePoint:n,transfer:ke,toXYZ:Yl,fromXYZ:jl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Wn}}}),i}const be=zd();function Fi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Qs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ps;class Od{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ps===void 0&&(Ps=Vo("canvas")),Ps.width=t.width,Ps.height=t.height;const s=Ps.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ps}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Vo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Fi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Fi(e[n]/255)*255):e[n]=Fi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Bd=0;class Ml{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=Ts(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ma(s[o].image)):r.push(ma(s[o]))}else r=ma(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function ma(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Od.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Hd=0;const ga=new N;class wn extends hr{constructor(t=wn.DEFAULT_IMAGE,e=wn.DEFAULT_MAPPING,n=ys,s=ys,r=Mi,o=Ji,a=ni,c=Si,l=wn.DEFAULT_ANISOTROPY,f=Zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hd++}),this.uuid=Ts(),this.name="",this.source=new Ml(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ga).x}get height(){return this.source.getSize(ga).y}get depth(){return this.source.getSize(ga).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==wu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case yc:t.x=t.x-Math.floor(t.x);break;case ys:t.x=t.x<0?0:1;break;case Mc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case yc:t.y=t.y-Math.floor(t.y);break;case ys:t.y=t.y<0?0:1;break;case Mc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=wu;wn.DEFAULT_ANISOTROPY=1;class ze{constructor(t=0,e=0,n=0,s=1){ze.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],f=c[4],h=c[8],u=c[1],d=c[5],p=c[9],v=c[2],g=c[6],m=c[10];if(Math.abs(f-u)<.01&&Math.abs(h-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(f+u)<.1&&Math.abs(h+v)<.1&&Math.abs(p+g)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(l+1)/2,_=(d+1)/2,E=(m+1)/2,M=(f+u)/4,b=(h+v)/4,A=(p+g)/4;return x>_&&x>E?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=M/n,r=b/n):_>E?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=M/s,r=A/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=b/r,s=A/r),this.set(n,s,r,e),this}let y=Math.sqrt((g-p)*(g-p)+(h-v)*(h-v)+(u-f)*(u-f));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(h-v)/y,this.z=(u-f)/y,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this.w=ge(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this.w=ge(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Vd extends hr{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ze(0,0,t,e),this.scissorTest=!1,this.viewport=new ze(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new wn(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Mi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ml(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ns extends Vd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Iu extends wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Yn,this.minFilter=Yn,this.wrapR=ys,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Gd extends wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Yn,this.minFilter=Yn,this.wrapR=ys,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class vi{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ri.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ri.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=ri.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ri):ri.fromBufferAttribute(r,o),ri.applyMatrix4(t.matrixWorld),this.expandByPoint(ri);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),to.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),to.copy(n.boundingBox)),to.applyMatrix4(t.matrixWorld),this.union(to)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ri),ri.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(pr),eo.subVectors(this.max,pr),Ls.subVectors(t.a,pr),Is.subVectors(t.b,pr),Ds.subVectors(t.c,pr),Bi.subVectors(Is,Ls),Hi.subVectors(Ds,Is),rs.subVectors(Ls,Ds);let e=[0,-Bi.z,Bi.y,0,-Hi.z,Hi.y,0,-rs.z,rs.y,Bi.z,0,-Bi.x,Hi.z,0,-Hi.x,rs.z,0,-rs.x,-Bi.y,Bi.x,0,-Hi.y,Hi.x,0,-rs.y,rs.x,0];return!va(e,Ls,Is,Ds,eo)||(e=[1,0,0,0,1,0,0,0,1],!va(e,Ls,Is,Ds,eo))?!1:(no.crossVectors(Bi,Hi),e=[no.x,no.y,no.z],va(e,Ls,Is,Ds,eo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ri).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ri).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ei),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Ei=[new N,new N,new N,new N,new N,new N,new N,new N],ri=new N,to=new vi,Ls=new N,Is=new N,Ds=new N,Bi=new N,Hi=new N,rs=new N,pr=new N,eo=new N,no=new N,os=new N;function va(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){os.fromArray(i,r);const a=s.x*Math.abs(os.x)+s.y*Math.abs(os.y)+s.z*Math.abs(os.z),c=t.dot(os),l=e.dot(os),f=n.dot(os);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>a)return!1}return!0}const Wd=new vi,mr=new N,xa=new N;class gi{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Wd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;mr.subVectors(t,this.center);const e=mr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(mr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(mr.copy(t.center).add(xa)),this.expandByPoint(mr.copy(t.center).sub(xa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Ti=new N,_a=new N,io=new N,Vi=new N,ya=new N,so=new N,Ma=new N;class Jr{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ti)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Ti.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ti.copy(this.origin).addScaledVector(this.direction,e),Ti.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){_a.copy(t).add(e).multiplyScalar(.5),io.copy(e).sub(t).normalize(),Vi.copy(this.origin).sub(_a);const r=t.distanceTo(e)*.5,o=-this.direction.dot(io),a=Vi.dot(this.direction),c=-Vi.dot(io),l=Vi.lengthSq(),f=Math.abs(1-o*o);let h,u,d,p;if(f>0)if(h=o*c-a,u=o*a-c,p=r*f,h>=0)if(u>=-p)if(u<=p){const v=1/f;h*=v,u*=v,d=h*(h+o*u+2*a)+u*(o*h+u+2*c)+l}else u=r,h=Math.max(0,-(o*u+a)),d=-h*h+u*(u+2*c)+l;else u=-r,h=Math.max(0,-(o*u+a)),d=-h*h+u*(u+2*c)+l;else u<=-p?(h=Math.max(0,-(-o*r+a)),u=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+u*(u+2*c)+l):u<=p?(h=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+l):(h=Math.max(0,-(o*r+a)),u=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+u*(u+2*c)+l);else u=o>0?-r:r,h=Math.max(0,-(o*u+a)),d=-h*h+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(_a).addScaledVector(io,u),d}intersectSphere(t,e){Ti.subVectors(t.center,this.origin);const n=Ti.dot(this.direction),s=Ti.dot(Ti)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c;const l=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),f>=0?(r=(t.min.y-u.y)*f,o=(t.max.y-u.y)*f):(r=(t.max.y-u.y)*f,o=(t.min.y-u.y)*f),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-u.z)*h,c=(t.max.z-u.z)*h):(a=(t.max.z-u.z)*h,c=(t.min.z-u.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ti)!==null}intersectTriangle(t,e,n,s,r){ya.subVectors(e,t),so.subVectors(n,t),Ma.crossVectors(ya,so);let o=this.direction.dot(Ma),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Vi.subVectors(this.origin,t);const c=a*this.direction.dot(so.crossVectors(Vi,so));if(c<0)return null;const l=a*this.direction.dot(ya.cross(Vi));if(l<0||c+l>o)return null;const f=-a*Vi.dot(Ma);return f<0?null:this.at(f/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class _e{constructor(t,e,n,s,r,o,a,c,l,f,h,u,d,p,v,g){_e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,f,h,u,d,p,v,g)}set(t,e,n,s,r,o,a,c,l,f,h,u,d,p,v,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=f,m[10]=h,m[14]=u,m[3]=d,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _e().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Us.setFromMatrixColumn(t,0).length(),r=1/Us.setFromMatrixColumn(t,1).length(),o=1/Us.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),f=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const u=o*f,d=o*h,p=a*f,v=a*h;e[0]=c*f,e[4]=-c*h,e[8]=l,e[1]=d+p*l,e[5]=u-v*l,e[9]=-a*c,e[2]=v-u*l,e[6]=p+d*l,e[10]=o*c}else if(t.order==="YXZ"){const u=c*f,d=c*h,p=l*f,v=l*h;e[0]=u+v*a,e[4]=p*a-d,e[8]=o*l,e[1]=o*h,e[5]=o*f,e[9]=-a,e[2]=d*a-p,e[6]=v+u*a,e[10]=o*c}else if(t.order==="ZXY"){const u=c*f,d=c*h,p=l*f,v=l*h;e[0]=u-v*a,e[4]=-o*h,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*f,e[9]=v-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const u=o*f,d=o*h,p=a*f,v=a*h;e[0]=c*f,e[4]=p*l-d,e[8]=u*l+v,e[1]=c*h,e[5]=v*l+u,e[9]=d*l-p,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const u=o*c,d=o*l,p=a*c,v=a*l;e[0]=c*f,e[4]=v-u*h,e[8]=p*h+d,e[1]=h,e[5]=o*f,e[9]=-a*f,e[2]=-l*f,e[6]=d*h+p,e[10]=u-v*h}else if(t.order==="XZY"){const u=o*c,d=o*l,p=a*c,v=a*l;e[0]=c*f,e[4]=-h,e[8]=l*f,e[1]=u*h+v,e[5]=o*f,e[9]=d*h-p,e[2]=p*h-d,e[6]=a*f,e[10]=v*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(qd,t,Xd)}lookAt(t,e,n){const s=this.elements;return On.subVectors(t,e),On.lengthSq()===0&&(On.z=1),On.normalize(),Gi.crossVectors(n,On),Gi.lengthSq()===0&&(Math.abs(n.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),Gi.crossVectors(n,On)),Gi.normalize(),ro.crossVectors(On,Gi),s[0]=Gi.x,s[4]=ro.x,s[8]=On.x,s[1]=Gi.y,s[5]=ro.y,s[9]=On.y,s[2]=Gi.z,s[6]=ro.z,s[10]=On.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],f=n[1],h=n[5],u=n[9],d=n[13],p=n[2],v=n[6],g=n[10],m=n[14],y=n[3],x=n[7],_=n[11],E=n[15],M=s[0],b=s[4],A=s[8],w=s[12],S=s[1],R=s[5],I=s[9],F=s[13],H=s[2],U=s[6],k=s[10],O=s[14],z=s[3],W=s[7],K=s[11],rt=s[15];return r[0]=o*M+a*S+c*H+l*z,r[4]=o*b+a*R+c*U+l*W,r[8]=o*A+a*I+c*k+l*K,r[12]=o*w+a*F+c*O+l*rt,r[1]=f*M+h*S+u*H+d*z,r[5]=f*b+h*R+u*U+d*W,r[9]=f*A+h*I+u*k+d*K,r[13]=f*w+h*F+u*O+d*rt,r[2]=p*M+v*S+g*H+m*z,r[6]=p*b+v*R+g*U+m*W,r[10]=p*A+v*I+g*k+m*K,r[14]=p*w+v*F+g*O+m*rt,r[3]=y*M+x*S+_*H+E*z,r[7]=y*b+x*R+_*U+E*W,r[11]=y*A+x*I+_*k+E*K,r[15]=y*w+x*F+_*O+E*rt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],f=t[2],h=t[6],u=t[10],d=t[14],p=t[3],v=t[7],g=t[11],m=t[15];return p*(+r*c*h-s*l*h-r*a*u+n*l*u+s*a*d-n*c*d)+v*(+e*c*d-e*l*u+r*o*u-s*o*d+s*l*f-r*c*f)+g*(+e*l*h-e*a*d-r*o*h+n*o*d+r*a*f-n*l*f)+m*(-s*a*f-e*c*h+e*a*u+s*o*h-n*o*u+n*c*f)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8],h=t[9],u=t[10],d=t[11],p=t[12],v=t[13],g=t[14],m=t[15],y=h*g*l-v*u*l+v*c*d-a*g*d-h*c*m+a*u*m,x=p*u*l-f*g*l-p*c*d+o*g*d+f*c*m-o*u*m,_=f*v*l-p*h*l+p*a*d-o*v*d-f*a*m+o*h*m,E=p*h*c-f*v*c-p*a*u+o*v*u+f*a*g-o*h*g,M=e*y+n*x+s*_+r*E;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const b=1/M;return t[0]=y*b,t[1]=(v*u*r-h*g*r-v*s*d+n*g*d+h*s*m-n*u*m)*b,t[2]=(a*g*r-v*c*r+v*s*l-n*g*l-a*s*m+n*c*m)*b,t[3]=(h*c*r-a*u*r-h*s*l+n*u*l+a*s*d-n*c*d)*b,t[4]=x*b,t[5]=(f*g*r-p*u*r+p*s*d-e*g*d-f*s*m+e*u*m)*b,t[6]=(p*c*r-o*g*r-p*s*l+e*g*l+o*s*m-e*c*m)*b,t[7]=(o*u*r-f*c*r+f*s*l-e*u*l-o*s*d+e*c*d)*b,t[8]=_*b,t[9]=(p*h*r-f*v*r-p*n*d+e*v*d+f*n*m-e*h*m)*b,t[10]=(o*v*r-p*a*r+p*n*l-e*v*l-o*n*m+e*a*m)*b,t[11]=(f*a*r-o*h*r-f*n*l+e*h*l+o*n*d-e*a*d)*b,t[12]=E*b,t[13]=(f*v*s-p*h*s+p*n*u-e*v*u-f*n*g+e*h*g)*b,t[14]=(p*a*s-o*v*s-p*n*c+e*v*c+o*n*g-e*a*g)*b,t[15]=(o*h*s-f*a*s+f*n*c-e*h*c-o*n*u+e*a*u)*b,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,f=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,f*a+n,f*c-s*o,0,l*c-s*a,f*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,f=o+o,h=a+a,u=r*l,d=r*f,p=r*h,v=o*f,g=o*h,m=a*h,y=c*l,x=c*f,_=c*h,E=n.x,M=n.y,b=n.z;return s[0]=(1-(v+m))*E,s[1]=(d+_)*E,s[2]=(p-x)*E,s[3]=0,s[4]=(d-_)*M,s[5]=(1-(u+m))*M,s[6]=(g+y)*M,s[7]=0,s[8]=(p+x)*b,s[9]=(g-y)*b,s[10]=(1-(u+v))*b,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Us.set(s[0],s[1],s[2]).length();const o=Us.set(s[4],s[5],s[6]).length(),a=Us.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],oi.copy(this);const l=1/r,f=1/o,h=1/a;return oi.elements[0]*=l,oi.elements[1]*=l,oi.elements[2]*=l,oi.elements[4]*=f,oi.elements[5]*=f,oi.elements[6]*=f,oi.elements[8]*=h,oi.elements[9]*=h,oi.elements[10]*=h,e.setFromRotationMatrix(oi),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=wi,c=!1){const l=this.elements,f=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s);let p,v;if(c)p=r/(o-r),v=o*r/(o-r);else if(a===wi)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Ho)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=wi,c=!1){const l=this.elements,f=2/(e-t),h=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s);let p,v;if(c)p=1/(o-r),v=o/(o-r);else if(a===wi)p=-2/(o-r),v=-(o+r)/(o-r);else if(a===Ho)p=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Us=new N,oi=new _e,qd=new N(0,0,0),Xd=new N(1,1,1),Gi=new N,ro=new N,On=new N,Zl=new _e,Jl=new nn;class bn{constructor(t=0,e=0,n=0,s=bn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],f=s[9],h=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ge(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ge(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ge(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ge(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Zl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Zl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Jl.setFromEuler(this),this.setFromQuaternion(Jl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}bn.DEFAULT_ORDER="XYZ";class wl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Yd=0;const $l=new N,Ns=new nn,Ai=new _e,oo=new N,gr=new N,jd=new N,Zd=new nn,Kl=new N(1,0,0),Ql=new N(0,1,0),th=new N(0,0,1),eh={type:"added"},Jd={type:"removed"},Fs={type:"childadded",child:null},wa={type:"childremoved",child:null};class Qe extends hr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=Ts(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Qe.DEFAULT_UP.clone();const t=new N,e=new bn,n=new nn,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _e},normalMatrix:{value:new de}}),this.matrix=new _e,this.matrixWorld=new _e,this.matrixAutoUpdate=Qe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Qe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ns.setFromAxisAngle(t,e),this.quaternion.multiply(Ns),this}rotateOnWorldAxis(t,e){return Ns.setFromAxisAngle(t,e),this.quaternion.premultiply(Ns),this}rotateX(t){return this.rotateOnAxis(Kl,t)}rotateY(t){return this.rotateOnAxis(Ql,t)}rotateZ(t){return this.rotateOnAxis(th,t)}translateOnAxis(t,e){return $l.copy(t).applyQuaternion(this.quaternion),this.position.add($l.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Kl,t)}translateY(t){return this.translateOnAxis(Ql,t)}translateZ(t){return this.translateOnAxis(th,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ai.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?oo.copy(t):oo.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ai.lookAt(gr,oo,this.up):Ai.lookAt(oo,gr,this.up),this.quaternion.setFromRotationMatrix(Ai),s&&(Ai.extractRotation(s.matrixWorld),Ns.setFromRotationMatrix(Ai),this.quaternion.premultiply(Ns.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(eh),Fs.child=t,this.dispatchEvent(Fs),Fs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Jd),wa.child=t,this.dispatchEvent(wa),wa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ai.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ai.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ai),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(eh),Fs.child=t,this.dispatchEvent(Fs),Fs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,t,jd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,Zd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){const h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),f=o(t.images),h=o(t.shapes),u=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),f.length>0&&(n.images=f),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){const c=[];for(const l in a){const f=a[l];delete f.metadata,c.push(f)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Qe.DEFAULT_UP=new N(0,1,0);Qe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ai=new N,Ci=new N,Sa=new N,Ri=new N,ks=new N,zs=new N,nh=new N,ba=new N,Ea=new N,Ta=new N,Aa=new ze,Ca=new ze,Ra=new ze;class di{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ai.subVectors(t,e),s.cross(ai);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ai.subVectors(s,e),Ci.subVectors(n,e),Sa.subVectors(t,e);const o=ai.dot(ai),a=ai.dot(Ci),c=ai.dot(Sa),l=Ci.dot(Ci),f=Ci.dot(Sa),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;const u=1/h,d=(l*c-a*f)*u,p=(o*f-a*c)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ri)===null?!1:Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Ri)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ri.x),c.addScaledVector(o,Ri.y),c.addScaledVector(a,Ri.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Aa.setScalar(0),Ca.setScalar(0),Ra.setScalar(0),Aa.fromBufferAttribute(t,e),Ca.fromBufferAttribute(t,n),Ra.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Aa,r.x),o.addScaledVector(Ca,r.y),o.addScaledVector(Ra,r.z),o}static isFrontFacing(t,e,n,s){return ai.subVectors(n,e),Ci.subVectors(t,e),ai.cross(Ci).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ai.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),ai.cross(Ci).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return di.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return di.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return di.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return di.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return di.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;ks.subVectors(s,n),zs.subVectors(r,n),ba.subVectors(t,n);const c=ks.dot(ba),l=zs.dot(ba);if(c<=0&&l<=0)return e.copy(n);Ea.subVectors(t,s);const f=ks.dot(Ea),h=zs.dot(Ea);if(f>=0&&h<=f)return e.copy(s);const u=c*h-f*l;if(u<=0&&c>=0&&f<=0)return o=c/(c-f),e.copy(n).addScaledVector(ks,o);Ta.subVectors(t,r);const d=ks.dot(Ta),p=zs.dot(Ta);if(p>=0&&d<=p)return e.copy(r);const v=d*l-c*p;if(v<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(n).addScaledVector(zs,a);const g=f*p-d*h;if(g<=0&&h-f>=0&&d-p>=0)return nh.subVectors(r,s),a=(h-f)/(h-f+(d-p)),e.copy(s).addScaledVector(nh,a);const m=1/(g+v+u);return o=v*m,a=u*m,e.copy(n).addScaledVector(ks,o).addScaledVector(zs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Du={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wi={h:0,s:0,l:0},ao={h:0,s:0,l:0};function Pa(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Ht{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Wn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,be.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=be.workingColorSpace){return this.r=t,this.g=e,this.b=n,be.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=be.workingColorSpace){if(t=yl(t,1),e=ge(e,0,1),n=ge(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Pa(o,r,t+1/3),this.g=Pa(o,r,t),this.b=Pa(o,r,t-1/3)}return be.colorSpaceToWorking(this,s),this}setStyle(t,e=Wn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Wn){const n=Du[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Fi(t.r),this.g=Fi(t.g),this.b=Fi(t.b),this}copyLinearToSRGB(t){return this.r=Qs(t.r),this.g=Qs(t.g),this.b=Qs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Wn){return be.workingToColorSpace(vn.copy(this),t),Math.round(ge(vn.r*255,0,255))*65536+Math.round(ge(vn.g*255,0,255))*256+Math.round(ge(vn.b*255,0,255))}getHexString(t=Wn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=be.workingColorSpace){be.workingToColorSpace(vn.copy(this),e);const n=vn.r,s=vn.g,r=vn.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const f=(a+o)/2;if(a===o)c=0,l=0;else{const h=o-a;switch(l=f<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=f,t}getRGB(t,e=be.workingColorSpace){return be.workingToColorSpace(vn.copy(this),e),t.r=vn.r,t.g=vn.g,t.b=vn.b,t}getStyle(t=Wn){be.workingToColorSpace(vn.copy(this),t);const e=vn.r,n=vn.g,s=vn.b;return t!==Wn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Wi),this.setHSL(Wi.h+t,Wi.s+e,Wi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Wi),t.getHSL(ao);const n=Dr(Wi.h,ao.h,e),s=Dr(Wi.s,ao.s,e),r=Dr(Wi.l,ao.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const vn=new Ht;Ht.NAMES=Du;let $d=0;class zi extends hr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=Ts(),this.name="",this.type="Material",this.blending=Ks,this.side=ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lc,this.blendDst=hc,this.blendEquation=gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ht(0,0,0),this.blendAlpha=0,this.depthFunc=ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rs,this.stencilZFail=Rs,this.stencilZPass=Rs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ks&&(n.blending=this.blending),this.side!==ki&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==lc&&(n.blendSrc=this.blendSrc),this.blendDst!==hc&&(n.blendDst=this.blendDst),this.blendEquation!==gs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ir&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Hl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Rs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Rs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Rs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class si extends zi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=Ko,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const tn=new N,co=new mt;let Kd=0;class un{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Kd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Vl,this.updateRanges=[],this.gpuType=mi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)co.fromBufferAttribute(this,e),co.applyMatrix3(t),this.setXY(e,co.x,co.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix3(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix4(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyNormalMatrix(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.transformDirection(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ys(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Rn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ys(e,this.array)),e}setX(t,e){return this.normalized&&(e=Rn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ys(e,this.array)),e}setY(t,e){return this.normalized&&(e=Rn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ys(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Rn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ys(e,this.array)),e}setW(t,e){return this.normalized&&(e=Rn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Rn(e,this.array),n=Rn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Rn(e,this.array),n=Rn(n,this.array),s=Rn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Rn(e,this.array),n=Rn(n,this.array),s=Rn(s,this.array),r=Rn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Vl&&(t.usage=this.usage),t}}class Uu extends un{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Nu extends un{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Jt extends un{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Qd=0;const $n=new _e,La=new Qe,Os=new N,Bn=new vi,vr=new vi,an=new N;class Me extends hr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=Ts(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Lu(t)?Nu:Uu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new de().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return $n.makeRotationFromQuaternion(t),this.applyMatrix4($n),this}rotateX(t){return $n.makeRotationX(t),this.applyMatrix4($n),this}rotateY(t){return $n.makeRotationY(t),this.applyMatrix4($n),this}rotateZ(t){return $n.makeRotationZ(t),this.applyMatrix4($n),this}translate(t,e,n){return $n.makeTranslation(t,e,n),this.applyMatrix4($n),this}scale(t,e,n){return $n.makeScale(t,e,n),this.applyMatrix4($n),this}lookAt(t){return La.lookAt(t),La.updateMatrix(),this.applyMatrix4(La.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Os).negate(),this.translate(Os.x,Os.y,Os.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Jt(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Bn.setFromBufferAttribute(r),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,Bn.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){const n=this.boundingSphere.center;if(Bn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];vr.setFromBufferAttribute(a),this.morphTargetsRelative?(an.addVectors(Bn.min,vr.min),Bn.expandByPoint(an),an.addVectors(Bn.max,vr.max),Bn.expandByPoint(an)):(Bn.expandByPoint(vr.min),Bn.expandByPoint(vr.max))}Bn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)an.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(an));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,f=a.count;l<f;l++)an.fromBufferAttribute(a,l),c&&(Os.fromBufferAttribute(t,l),an.add(Os)),s=Math.max(s,n.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new un(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<n.count;A++)a[A]=new N,c[A]=new N;const l=new N,f=new N,h=new N,u=new mt,d=new mt,p=new mt,v=new N,g=new N;function m(A,w,S){l.fromBufferAttribute(n,A),f.fromBufferAttribute(n,w),h.fromBufferAttribute(n,S),u.fromBufferAttribute(r,A),d.fromBufferAttribute(r,w),p.fromBufferAttribute(r,S),f.sub(l),h.sub(l),d.sub(u),p.sub(u);const R=1/(d.x*p.y-p.x*d.y);isFinite(R)&&(v.copy(f).multiplyScalar(p.y).addScaledVector(h,-d.y).multiplyScalar(R),g.copy(h).multiplyScalar(d.x).addScaledVector(f,-p.x).multiplyScalar(R),a[A].add(v),a[w].add(v),a[S].add(v),c[A].add(g),c[w].add(g),c[S].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let A=0,w=y.length;A<w;++A){const S=y[A],R=S.start,I=S.count;for(let F=R,H=R+I;F<H;F+=3)m(t.getX(F+0),t.getX(F+1),t.getX(F+2))}const x=new N,_=new N,E=new N,M=new N;function b(A){E.fromBufferAttribute(s,A),M.copy(E);const w=a[A];x.copy(w),x.sub(E.multiplyScalar(E.dot(w))).normalize(),_.crossVectors(M,w);const R=_.dot(c[A])<0?-1:1;o.setXYZW(A,x.x,x.y,x.z,R)}for(let A=0,w=y.length;A<w;++A){const S=y[A],R=S.start,I=S.count;for(let F=R,H=R+I;F<H;F+=3)b(t.getX(F+0)),b(t.getX(F+1)),b(t.getX(F+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new un(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);const s=new N,r=new N,o=new N,a=new N,c=new N,l=new N,f=new N,h=new N;if(t)for(let u=0,d=t.count;u<d;u+=3){const p=t.getX(u+0),v=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,g),f.subVectors(o,r),h.subVectors(s,r),f.cross(h),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),a.add(f),c.add(f),l.add(f),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),f.subVectors(o,r),h.subVectors(s,r),f.cross(h),n.setXYZ(u+0,f.x,f.y,f.z),n.setXYZ(u+1,f.x,f.y,f.z),n.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)an.fromBufferAttribute(t,e),an.normalize(),t.setXYZ(e,an.x,an.y,an.z)}toNonIndexed(){function t(a,c){const l=a.array,f=a.itemSize,h=a.normalized,u=new l.constructor(c.length*f);let d=0,p=0;for(let v=0,g=c.length;v<g;v++){a.isInterleavedBufferAttribute?d=c[v]*a.data.stride+a.offset:d=c[v]*f;for(let m=0;m<f;m++)u[p++]=l[d++]}return new un(u,f,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Me,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let f=0,h=l.length;f<h;f++){const u=l[f],d=t(u,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],f=[];for(let h=0,u=l.length;h<u;h++){const d=l[h];f.push(d.toJSON(t.data))}f.length>0&&(s[c]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const l in s){const f=s[l];this.setAttribute(l,f.clone(e))}const r=t.morphAttributes;for(const l in r){const f=[],h=r[l];for(let u=0,d=h.length;u<d;u++)f.push(h[u].clone(e));this.morphAttributes[l]=f}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,f=o.length;l<f;l++){const h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ih=new _e,as=new Jr,lo=new gi,sh=new N,ho=new N,uo=new N,fo=new N,Ia=new N,po=new N,rh=new N,mo=new N;class ne extends Qe{constructor(t=new Me,e=new si){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){po.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const f=a[c],h=r[c];f!==0&&(Ia.fromBufferAttribute(h,t),o?po.addScaledVector(Ia,f):po.addScaledVector(Ia.sub(e),f))}e.add(po)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),lo.copy(n.boundingSphere),lo.applyMatrix4(r),as.copy(t.ray).recast(t.near),!(lo.containsPoint(as.origin)===!1&&(as.intersectSphere(lo,sh)===null||as.origin.distanceToSquared(sh)>(t.far-t.near)**2))&&(ih.copy(r).invert(),as.copy(t.ray).applyMatrix4(ih),!(n.boundingBox!==null&&as.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,as)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,f=r.attributes.uv1,h=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=u.length;p<v;p++){const g=u[p],m=o[g.materialIndex],y=Math.max(g.start,d.start),x=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let _=y,E=x;_<E;_+=3){const M=a.getX(_),b=a.getX(_+1),A=a.getX(_+2);s=go(this,m,t,n,l,f,h,M,b,A),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const p=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){const y=a.getX(g),x=a.getX(g+1),_=a.getX(g+2);s=go(this,o,t,n,l,f,h,y,x,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,v=u.length;p<v;p++){const g=u[p],m=o[g.materialIndex],y=Math.max(g.start,d.start),x=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let _=y,E=x;_<E;_+=3){const M=_,b=_+1,A=_+2;s=go(this,m,t,n,l,f,h,M,b,A),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const p=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){const y=g,x=g+1,_=g+2;s=go(this,o,t,n,l,f,h,y,x,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function tp(i,t,e,n,s,r,o,a){let c;if(t.side===Mn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===ki,a),c===null)return null;mo.copy(a),mo.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(mo);return l<e.near||l>e.far?null:{distance:l,point:mo.clone(),object:i}}function go(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,ho),i.getVertexPosition(c,uo),i.getVertexPosition(l,fo);const f=tp(i,t,e,n,ho,uo,fo,rh);if(f){const h=new N;di.getBarycoord(rh,ho,uo,fo,h),s&&(f.uv=di.getInterpolatedAttribute(s,a,c,l,h,new mt)),r&&(f.uv1=di.getInterpolatedAttribute(r,a,c,l,h,new mt)),o&&(f.normal=di.getInterpolatedAttribute(o,a,c,l,h,new N),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));const u={a,b:c,c:l,normal:new N,materialIndex:0};di.getNormal(ho,uo,fo,u.normal),f.face=u,f.barycoord=h}return f}class Oi extends Me{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],f=[],h=[];let u=0,d=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Jt(l,3)),this.setAttribute("normal",new Jt(f,3)),this.setAttribute("uv",new Jt(h,2));function p(v,g,m,y,x,_,E,M,b,A,w){const S=_/b,R=E/A,I=_/2,F=E/2,H=M/2,U=b+1,k=A+1;let O=0,z=0;const W=new N;for(let K=0;K<k;K++){const rt=K*R-F;for(let vt=0;vt<U;vt++){const Lt=vt*S-I;W[v]=Lt*y,W[g]=rt*x,W[m]=H,l.push(W.x,W.y,W.z),W[v]=0,W[g]=0,W[m]=M>0?1:-1,f.push(W.x,W.y,W.z),h.push(vt/b),h.push(1-K/A),O+=1}}for(let K=0;K<A;K++)for(let rt=0;rt<b;rt++){const vt=u+rt+U*K,Lt=u+rt+U*(K+1),It=u+(rt+1)+U*(K+1),Wt=u+(rt+1)+U*K;c.push(vt,Lt,Wt),c.push(Lt,It,Wt),z+=6}a.addGroup(d,z,w),d+=z,u+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Oi(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ar(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Pn(i){const t={};for(let e=0;e<i.length;e++){const n=ar(i[e]);for(const s in n)t[s]=n[s]}return t}function ep(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Fu(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:be.workingColorSpace}const np={clone:ar,merge:Pn};var ip=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Se extends zi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ip,this.fragmentShader=sp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ar(t.uniforms),this.uniformsGroups=ep(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class ku extends Qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _e,this.projectionMatrix=new _e,this.projectionMatrixInverse=new _e,this.coordinateSystem=wi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const qi=new N,oh=new mt,ah=new mt;class Un extends ku{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Vr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ir*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Vr*2*Math.atan(Math.tan(Ir*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(qi.x,qi.y).multiplyScalar(-t/qi.z),qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qi.x,qi.y).multiplyScalar(-t/qi.z)}getViewSize(t,e){return this.getViewBounds(t,oh,ah),e.subVectors(ah,oh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ir*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Bs=-90,Hs=1;class zu extends Qe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Un(Bs,Hs,t,e);s.layers=this.layers,this.add(s);const r=new Un(Bs,Hs,t,e);r.layers=this.layers,this.add(r);const o=new Un(Bs,Hs,t,e);o.layers=this.layers,this.add(o);const a=new Un(Bs,Hs,t,e);a.layers=this.layers,this.add(a);const c=new Un(Bs,Hs,t,e);c.layers=this.layers,this.add(c);const l=new Un(Bs,Hs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===wi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ho)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,f]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,f),t.setRenderTarget(h,u,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Ou extends wn{constructor(t=[],e=sr,n,s,r,o,a,c,l,f){super(t,e,n,s,r,o,a,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Bu extends ns{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ou(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Oi(5,5,5),r=new Se({name:"CubemapFromEquirect",uniforms:ar(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Mn,blending:Ki});r.uniforms.tEquirect.value=e;const o=new ne(s,r),a=e.minFilter;return e.minFilter===Ji&&(e.minFilter=Mi),new zu(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class De extends Qe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const rp={type:"move"};class Da{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new De,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new De,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new De,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,n),m=this._getHandJoint(l,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const f=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=f.position.distanceTo(h.position),d=.02,p=.005;l.inputState.pinching&&u>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(rp)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new De;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Sl{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ht(t),this.density=e}clone(){return new Sl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class tr extends Qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Hu extends wn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Yn,f=Yn,h,u){super(null,o,a,c,l,f,s,r,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class cr extends un{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Vs=new _e,ch=new _e,vo=[],lh=new vi,op=new _e,xr=new ne,_r=new gi;class ea extends ne{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new cr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,op)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new vi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Vs),lh.copy(t.boundingBox).applyMatrix4(Vs),this.boundingBox.union(lh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new gi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Vs),_r.copy(t.boundingSphere).applyMatrix4(Vs),this.boundingSphere.union(_r)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(xr.geometry=this.geometry,xr.material=this.material,xr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_r.copy(this.boundingSphere),_r.applyMatrix4(n),t.ray.intersectsSphere(_r)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Vs),ch.multiplyMatrices(n,Vs),xr.matrixWorld=ch,xr.raycast(t,vo);for(let o=0,a=vo.length;o<a;o++){const c=vo[o];c.instanceId=r,c.object=this,e.push(c)}vo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new cr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Hu(new Float32Array(s*this.count),s,this.count,gl,mi));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ua=new N,ap=new N,cp=new de;class ds{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Ua.subVectors(n,e).cross(ap.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Ua),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||cp.getNormalMatrix(t),s=this.coplanarPoint(Ua).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const cs=new gi,lp=new mt(.5,.5),xo=new N;class na{constructor(t=new ds,e=new ds,n=new ds,s=new ds,r=new ds,o=new ds){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=wi,n=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],f=r[4],h=r[5],u=r[6],d=r[7],p=r[8],v=r[9],g=r[10],m=r[11],y=r[12],x=r[13],_=r[14],E=r[15];if(s[0].setComponents(l-o,d-f,m-p,E-y).normalize(),s[1].setComponents(l+o,d+f,m+p,E+y).normalize(),s[2].setComponents(l+a,d+h,m+v,E+x).normalize(),s[3].setComponents(l-a,d-h,m-v,E-x).normalize(),n)s[4].setComponents(c,u,g,_).normalize(),s[5].setComponents(l-c,d-u,m-g,E-_).normalize();else if(s[4].setComponents(l-c,d-u,m-g,E-_).normalize(),e===wi)s[5].setComponents(l+c,d+u,m+g,E+_).normalize();else if(e===Ho)s[5].setComponents(c,u,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),cs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),cs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(cs)}intersectsSprite(t){cs.center.set(0,0,0);const e=lp.distanceTo(t.center);return cs.radius=.7071067811865476+e,cs.applyMatrix4(t.matrixWorld),this.intersectsSphere(cs)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(xo.x=s.normal.x>0?t.max.x:t.min.x,xo.y=s.normal.y>0?t.max.y:t.min.y,xo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(xo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Vu extends zi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ht(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Go=new N,Wo=new N,hh=new _e,yr=new Jr,_o=new gi,Na=new N,uh=new N;class hp extends Qe{constructor(t=new Me,e=new Vu){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Go.fromBufferAttribute(e,s-1),Wo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Go.distanceTo(Wo);t.setAttribute("lineDistance",new Jt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_o.copy(n.boundingSphere),_o.applyMatrix4(s),_o.radius+=r,t.ray.intersectsSphere(_o)===!1)return;hh.copy(s).invert(),yr.copy(t.ray).applyMatrix4(hh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,f=n.index,u=n.attributes.position;if(f!==null){const d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let v=d,g=p-1;v<g;v+=l){const m=f.getX(v),y=f.getX(v+1),x=yo(this,t,yr,c,m,y,v);x&&e.push(x)}if(this.isLineLoop){const v=f.getX(p-1),g=f.getX(d),m=yo(this,t,yr,c,v,g,p-1);m&&e.push(m)}}else{const d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let v=d,g=p-1;v<g;v+=l){const m=yo(this,t,yr,c,v,v+1,v);m&&e.push(m)}if(this.isLineLoop){const v=yo(this,t,yr,c,p-1,d,p-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function yo(i,t,e,n,s,r,o){const a=i.geometry.attributes.position;if(Go.fromBufferAttribute(a,s),Wo.fromBufferAttribute(a,r),e.distanceSqToSegment(Go,Wo,Na,uh)>n)return;Na.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Na);if(!(l<t.near||l>t.far))return{distance:l,point:uh.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const fh=new N,dh=new N;class up extends hp{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)fh.fromBufferAttribute(e,s),dh.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+fh.distanceTo(dh);t.setAttribute("lineDistance",new Jt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class bl extends zi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ht(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const ph=new _e,Jc=new Jr,Mo=new gi,wo=new N;class Ss extends Qe{constructor(t=new Me,e=new bl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Mo.copy(n.boundingSphere),Mo.applyMatrix4(s),Mo.radius+=r,t.ray.intersectsSphere(Mo)===!1)return;ph.copy(s).invert(),Jc.copy(t.ray).applyMatrix4(ph);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){const u=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let p=u,v=d;p<v;p++){const g=l.getX(p);wo.fromBufferAttribute(h,g),mh(wo,g,c,s,t,e,this)}}else{const u=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let p=u,v=d;p<v;p++)wo.fromBufferAttribute(h,p),mh(wo,p,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function mh(i,t,e,n,s,r,o){const a=Jc.distanceSqToPoint(i);if(a<e){const c=new N;Jc.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class fp extends wn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class El extends wn{constructor(t,e,n=es,s,r,o,a=Yn,c=Yn,l,f=Br,h=1){if(f!==Br&&f!==Hr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:h};super(u,s,r,o,a,c,f,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ml(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Gu extends wn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Tl extends Me{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new N,f=new mt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,u=3;h<=e;h++,u+=3){const d=n+h/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),f.x=(o[u]/t+1)/2,f.y=(o[u+1]/t+1)/2,c.push(f.x,f.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Jt(o,3)),this.setAttribute("normal",new Jt(a,3)),this.setAttribute("uv",new Jt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Tl(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Fn extends Me{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const f=[],h=[],u=[],d=[];let p=0;const v=[],g=n/2;let m=0;y(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(f),this.setAttribute("position",new Jt(h,3)),this.setAttribute("normal",new Jt(u,3)),this.setAttribute("uv",new Jt(d,2));function y(){const _=new N,E=new N;let M=0;const b=(e-t)/n;for(let A=0;A<=r;A++){const w=[],S=A/r,R=S*(e-t)+t;for(let I=0;I<=s;I++){const F=I/s,H=F*c+a,U=Math.sin(H),k=Math.cos(H);E.x=R*U,E.y=-S*n+g,E.z=R*k,h.push(E.x,E.y,E.z),_.set(U,b,k).normalize(),u.push(_.x,_.y,_.z),d.push(F,1-S),w.push(p++)}v.push(w)}for(let A=0;A<s;A++)for(let w=0;w<r;w++){const S=v[w][A],R=v[w+1][A],I=v[w+1][A+1],F=v[w][A+1];(t>0||w!==0)&&(f.push(S,R,F),M+=3),(e>0||w!==r-1)&&(f.push(R,I,F),M+=3)}l.addGroup(m,M,0),m+=M}function x(_){const E=p,M=new mt,b=new N;let A=0;const w=_===!0?t:e,S=_===!0?1:-1;for(let I=1;I<=s;I++)h.push(0,g*S,0),u.push(0,S,0),d.push(.5,.5),p++;const R=p;for(let I=0;I<=s;I++){const H=I/s*c+a,U=Math.cos(H),k=Math.sin(H);b.x=w*k,b.y=g*S,b.z=w*U,h.push(b.x,b.y,b.z),u.push(0,S,0),M.x=U*.5+.5,M.y=k*.5*S+.5,d.push(M.x,M.y),p++}for(let I=0;I<s;I++){const F=E+I,H=R+I;_===!0?f.push(H,H+1,F):f.push(H+1,H,F),A+=3}l.addGroup(m,A,_===!0?1:2),m+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ia extends Me{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),l(n),f(),this.setAttribute("position",new Jt(r,3)),this.setAttribute("normal",new Jt(r.slice(),3)),this.setAttribute("uv",new Jt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const x=new N,_=new N,E=new N;for(let M=0;M<e.length;M+=3)d(e[M+0],x),d(e[M+1],_),d(e[M+2],E),c(x,_,E,y)}function c(y,x,_,E){const M=E+1,b=[];for(let A=0;A<=M;A++){b[A]=[];const w=y.clone().lerp(_,A/M),S=x.clone().lerp(_,A/M),R=M-A;for(let I=0;I<=R;I++)I===0&&A===M?b[A][I]=w:b[A][I]=w.clone().lerp(S,I/R)}for(let A=0;A<M;A++)for(let w=0;w<2*(M-A)-1;w++){const S=Math.floor(w/2);w%2===0?(u(b[A][S+1]),u(b[A+1][S]),u(b[A][S])):(u(b[A][S+1]),u(b[A+1][S+1]),u(b[A+1][S]))}}function l(y){const x=new N;for(let _=0;_<r.length;_+=3)x.x=r[_+0],x.y=r[_+1],x.z=r[_+2],x.normalize().multiplyScalar(y),r[_+0]=x.x,r[_+1]=x.y,r[_+2]=x.z}function f(){const y=new N;for(let x=0;x<r.length;x+=3){y.x=r[x+0],y.y=r[x+1],y.z=r[x+2];const _=g(y)/2/Math.PI+.5,E=m(y)/Math.PI+.5;o.push(_,1-E)}p(),h()}function h(){for(let y=0;y<o.length;y+=6){const x=o[y+0],_=o[y+2],E=o[y+4],M=Math.max(x,_,E),b=Math.min(x,_,E);M>.9&&b<.1&&(x<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),E<.2&&(o[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function d(y,x){const _=y*3;x.x=t[_+0],x.y=t[_+1],x.z=t[_+2]}function p(){const y=new N,x=new N,_=new N,E=new N,M=new mt,b=new mt,A=new mt;for(let w=0,S=0;w<r.length;w+=9,S+=6){y.set(r[w+0],r[w+1],r[w+2]),x.set(r[w+3],r[w+4],r[w+5]),_.set(r[w+6],r[w+7],r[w+8]),M.set(o[S+0],o[S+1]),b.set(o[S+2],o[S+3]),A.set(o[S+4],o[S+5]),E.copy(y).add(x).add(_).divideScalar(3);const R=g(E);v(M,S+0,y,R),v(b,S+2,x,R),v(A,S+4,_,R)}}function v(y,x,_,E){E<0&&y.x===1&&(o[x]=y.x-1),_.x===0&&_.z===0&&(o[x]=E/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ia(t.vertices,t.indices,t.radius,t.details)}}class bi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const f=n[s],u=n[s+1]-f,d=(o-f)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new mt:new N);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new N,s=[],r=[],o=[],a=new N,c=new _e;for(let d=0;d<=t;d++){const p=d/t;s[d]=this.getTangentAt(p,new N)}r[0]=new N,o[0]=new N;let l=Number.MAX_VALUE;const f=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);f<=l&&(l=f,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(ge(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ge(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class sa extends bi{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new mt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const f=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=c-this.aX,d=l-this.aY;c=u*f-d*h+this.aX,l=u*h+d*f+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class dp extends sa{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Al(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,f,h){let u=(o-r)/l-(a-r)/(l+f)+(a-o)/f,d=(a-o)/f-(c-o)/(f+h)+(c-a)/h;u*=f,d*=f,s(o,a,u,d)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const So=new N,Fa=new Al,ka=new Al,za=new Al;class xi extends bi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,f;this.closed||a>0?l=s[(a-1)%r]:(So.subVectors(s[0],s[1]).add(s[0]),l=So);const h=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?f=s[(a+2)%r]:(So.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=So),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(l.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(f),d);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),Fa.initNonuniformCatmullRom(l.x,h.x,u.x,f.x,p,v,g),ka.initNonuniformCatmullRom(l.y,h.y,u.y,f.y,p,v,g),za.initNonuniformCatmullRom(l.z,h.z,u.z,f.z,p,v,g)}else this.curveType==="catmullrom"&&(Fa.initCatmullRom(l.x,h.x,u.x,f.x,this.tension),ka.initCatmullRom(l.y,h.y,u.y,f.y,this.tension),za.initCatmullRom(l.z,h.z,u.z,f.z,this.tension));return n.set(Fa.calc(c),ka.calc(c),za.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function gh(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function pp(i,t){const e=1-i;return e*e*t}function mp(i,t){return 2*(1-i)*i*t}function gp(i,t){return i*i*t}function Ur(i,t,e,n){return pp(i,t)+mp(i,e)+gp(i,n)}function vp(i,t){const e=1-i;return e*e*e*t}function xp(i,t){const e=1-i;return 3*e*e*i*t}function _p(i,t){return 3*(1-i)*i*i*t}function yp(i,t){return i*i*i*t}function Nr(i,t,e,n,s){return vp(i,t)+xp(i,e)+_p(i,n)+yp(i,s)}class Wu extends bi{constructor(t=new mt,e=new mt,n=new mt,s=new mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new mt){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Nr(t,s.x,r.x,o.x,a.x),Nr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Mp extends bi{constructor(t=new N,e=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new N){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Nr(t,s.x,r.x,o.x,a.x),Nr(t,s.y,r.y,o.y,a.y),Nr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class qu extends bi{constructor(t=new mt,e=new mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new mt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class wp extends bi{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Xu extends bi{constructor(t=new mt,e=new mt,n=new mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new mt){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ur(t,s.x,r.x,o.x),Ur(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Yu extends bi{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ur(t,s.x,r.x,o.x),Ur(t,s.y,r.y,o.y),Ur(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Cl extends bi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new mt){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],f=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(gh(a,c.x,l.x,f.x,h.x),gh(a,c.y,l.y,f.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new mt().fromArray(s))}return this}}var qo=Object.freeze({__proto__:null,ArcCurve:dp,CatmullRomCurve3:xi,CubicBezierCurve:Wu,CubicBezierCurve3:Mp,EllipseCurve:sa,LineCurve:qu,LineCurve3:wp,QuadraticBezierCurve:Xu,QuadraticBezierCurve3:Yu,SplineCurve:Cl});class Sp extends bi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new qo[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const f=c[l];n&&n.equals(f)||(e.push(f),n=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new qo[s.type]().fromJSON(s))}return this}}class vh extends Sp{constructor(t){super(),this.type="Path",this.currentPoint=new mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new qu(this.currentPoint.clone(),new mt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new Xu(this.currentPoint.clone(),new mt(t,e),new mt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new Wu(this.currentPoint.clone(),new mt(t,e),new mt(n,s),new mt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Cl(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){const l=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+l,e+f,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){const l=new sa(t,e,n,s,r,o,a,c);if(this.curves.length>0){const h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);const f=l.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Rl extends vh{constructor(t){super(t),this.uuid=Ts(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new vh().fromJSON(s))}return this}}function bp(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=ju(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Rp(i,t,r,e)),i.length>80*e){a=1/0,c=1/0;let f=-1/0,h=-1/0;for(let u=e;u<s;u+=e){const d=i[u],p=i[u+1];d<a&&(a=d),p<c&&(c=p),d>f&&(f=d),p>h&&(h=p)}l=Math.max(f-a,h-c),l=l!==0?32767/l:0}return Wr(r,o,e,a,c,l,0),o}function ju(i,t,e,n,s){let r;if(s===Bp(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=xh(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=xh(o/n|0,i[o],i[o+1],r);return r&&lr(r,r.next)&&(Xr(r),r=r.next),r}function bs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(lr(e,e.next)||je(e.prev,e,e.next)===0)){if(Xr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Wr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Up(i,n,s,r);let a=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(r?Tp(i,n,s,r):Ep(i)){t.push(c.i,i.i,l.i),Xr(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Ap(bs(i),t),Wr(i,t,e,n,s,r,2)):o===2&&Cp(i,t,e,n,s,r):Wr(bs(i),t,e,n,s,r,1);break}}}function Ep(i){const t=i.prev,e=i,n=i.next;if(je(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,f=Math.min(s,r,o),h=Math.min(a,c,l),u=Math.max(s,r,o),d=Math.max(a,c,l);let p=n.next;for(;p!==t;){if(p.x>=f&&p.x<=u&&p.y>=h&&p.y<=d&&Er(s,a,r,c,o,l,p.x,p.y)&&je(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Tp(i,t,e,n){const s=i.prev,r=i,o=i.next;if(je(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,f=s.y,h=r.y,u=o.y,d=Math.min(a,c,l),p=Math.min(f,h,u),v=Math.max(a,c,l),g=Math.max(f,h,u),m=$c(d,p,t,e,n),y=$c(v,g,t,e,n);let x=i.prevZ,_=i.nextZ;for(;x&&x.z>=m&&_&&_.z<=y;){if(x.x>=d&&x.x<=v&&x.y>=p&&x.y<=g&&x!==s&&x!==o&&Er(a,f,c,h,l,u,x.x,x.y)&&je(x.prev,x,x.next)>=0||(x=x.prevZ,_.x>=d&&_.x<=v&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&Er(a,f,c,h,l,u,_.x,_.y)&&je(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;x&&x.z>=m;){if(x.x>=d&&x.x<=v&&x.y>=p&&x.y<=g&&x!==s&&x!==o&&Er(a,f,c,h,l,u,x.x,x.y)&&je(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;_&&_.z<=y;){if(_.x>=d&&_.x<=v&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&Er(a,f,c,h,l,u,_.x,_.y)&&je(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Ap(i,t){let e=i;do{const n=e.prev,s=e.next.next;!lr(n,s)&&Ju(n,e,e.next,s)&&qr(n,s)&&qr(s,n)&&(t.push(n.i,e.i,s.i),Xr(e),Xr(e.next),e=i=s),e=e.next}while(e!==i);return bs(e)}function Cp(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&kp(o,a)){let c=$u(o,a);o=bs(o,o.next),c=bs(c,c.next),Wr(o,t,e,n,s,r,0),Wr(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Rp(i,t,e,n){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=ju(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Fp(l))}s.sort(Pp);for(let r=0;r<s.length;r++)e=Lp(s[r],e);return e}function Pp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Lp(i,t){const e=Ip(i,t);if(!e)return t;const n=$u(e,i);return bs(n,n.next),bs(e,e.next)}function Ip(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,o;if(lr(i,e))return e;do{if(lr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,c=o.x,l=o.y;let f=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Zu(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){const h=Math.abs(s-e.y)/(n-e.x);qr(e,i)&&(h<f||h===f&&(e.x>o.x||e.x===o.x&&Dp(o,e)))&&(o=e,f=h)}e=e.next}while(e!==a);return o}function Dp(i,t){return je(i.prev,i,t.prev)<0&&je(t.next,i,i.next)<0}function Up(i,t,e,n){let s=i;do s.z===0&&(s.z=$c(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Np(s)}function Np(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function $c(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Fp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Zu(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Er(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Zu(i,t,e,n,s,r,o,a)}function kp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!zp(i,t)&&(qr(i,t)&&qr(t,i)&&Op(i,t)&&(je(i.prev,i,t.prev)||je(i,t.prev,t))||lr(i,t)&&je(i.prev,i,i.next)>0&&je(t.prev,t,t.next)>0)}function je(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function lr(i,t){return i.x===t.x&&i.y===t.y}function Ju(i,t,e,n){const s=Eo(je(i,t,e)),r=Eo(je(i,t,n)),o=Eo(je(e,n,i)),a=Eo(je(e,n,t));return!!(s!==r&&o!==a||s===0&&bo(i,e,t)||r===0&&bo(i,n,t)||o===0&&bo(e,i,n)||a===0&&bo(e,t,n))}function bo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Eo(i){return i>0?1:i<0?-1:0}function zp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Ju(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function qr(i,t){return je(i.prev,i,i.next)<0?je(i,t,i.next)>=0&&je(i,i.prev,t)>=0:je(i,t,i.prev)<0||je(i,i.next,t)<0}function Op(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function $u(i,t){const e=Kc(i.i,i.x,i.y),n=Kc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function xh(i,t,e,n){const s=Kc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Xr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Kc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Bp(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class Hp{static triangulate(t,e,n=2){return bp(t,e,n)}}class Zs{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Zs.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];_h(t),yh(n,t);let o=t.length;e.forEach(_h);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,yh(n,e[c]);const a=Hp.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function _h(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function yh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class ra extends Me{constructor(t=new Rl([new mt(.5,.5),new mt(-.5,.5),new mt(-.5,-.5),new mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new Jt(s,3)),this.setAttribute("uv",new Jt(r,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,f=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Vp;let x,_=!1,E,M,b,A;m&&(x=m.getSpacedPoints(f),_=!0,u=!1,E=m.computeFrenetFrames(f,!1),M=new N,b=new N,A=new N),u||(g=0,d=0,p=0,v=0);const w=a.extractPoints(l);let S=w.shape;const R=w.holes;if(!Zs.isClockWise(S)){S=S.reverse();for(let ut=0,at=R.length;ut<at;ut++){const st=R[ut];Zs.isClockWise(st)&&(R[ut]=st.reverse())}}function F(ut){const st=10000000000000001e-36;let Z=ut[0];for(let wt=1;wt<=ut.length;wt++){const ht=wt%ut.length,Et=ut[ht],se=Et.x-Z.x,Yt=Et.y-Z.y,P=se*se+Yt*Yt,T=Math.max(Math.abs(Et.x),Math.abs(Et.y),Math.abs(Z.x),Math.abs(Z.y)),G=st*T*T;if(P<=G){ut.splice(ht,1),wt--;continue}Z=Et}}F(S),R.forEach(F);const H=R.length,U=S;for(let ut=0;ut<H;ut++){const at=R[ut];S=S.concat(at)}function k(ut,at,st){return at||console.error("THREE.ExtrudeGeometry: vec does not exist"),ut.clone().addScaledVector(at,st)}const O=S.length;function z(ut,at,st){let Z,wt,ht;const Et=ut.x-at.x,se=ut.y-at.y,Yt=st.x-ut.x,P=st.y-ut.y,T=Et*Et+se*se,G=Et*P-se*Yt;if(Math.abs(G)>Number.EPSILON){const tt=Math.sqrt(T),ft=Math.sqrt(Yt*Yt+P*P),Q=at.x-se/tt,Pt=at.y+Et/tt,gt=st.x-P/ft,Nt=st.y+Yt/ft,Ut=((gt-Q)*P-(Nt-Pt)*Yt)/(Et*P-se*Yt);Z=Q+Et*Ut-ut.x,wt=Pt+se*Ut-ut.y;const pt=Z*Z+wt*wt;if(pt<=2)return new mt(Z,wt);ht=Math.sqrt(pt/2)}else{let tt=!1;Et>Number.EPSILON?Yt>Number.EPSILON&&(tt=!0):Et<-Number.EPSILON?Yt<-Number.EPSILON&&(tt=!0):Math.sign(se)===Math.sign(P)&&(tt=!0),tt?(Z=-se,wt=Et,ht=Math.sqrt(T)):(Z=Et,wt=se,ht=Math.sqrt(T/2))}return new mt(Z/ht,wt/ht)}const W=[];for(let ut=0,at=U.length,st=at-1,Z=ut+1;ut<at;ut++,st++,Z++)st===at&&(st=0),Z===at&&(Z=0),W[ut]=z(U[ut],U[st],U[Z]);const K=[];let rt,vt=W.concat();for(let ut=0,at=H;ut<at;ut++){const st=R[ut];rt=[];for(let Z=0,wt=st.length,ht=wt-1,Et=Z+1;Z<wt;Z++,ht++,Et++)ht===wt&&(ht=0),Et===wt&&(Et=0),rt[Z]=z(st[Z],st[ht],st[Et]);K.push(rt),vt=vt.concat(rt)}let Lt;if(g===0)Lt=Zs.triangulateShape(U,R);else{const ut=[],at=[];for(let st=0;st<g;st++){const Z=st/g,wt=d*Math.cos(Z*Math.PI/2),ht=p*Math.sin(Z*Math.PI/2)+v;for(let Et=0,se=U.length;Et<se;Et++){const Yt=k(U[Et],W[Et],ht);bt(Yt.x,Yt.y,-wt),Z===0&&ut.push(Yt)}for(let Et=0,se=H;Et<se;Et++){const Yt=R[Et];rt=K[Et];const P=[];for(let T=0,G=Yt.length;T<G;T++){const tt=k(Yt[T],rt[T],ht);bt(tt.x,tt.y,-wt),Z===0&&P.push(tt)}Z===0&&at.push(P)}}Lt=Zs.triangulateShape(ut,at)}const It=Lt.length,Wt=p+v;for(let ut=0;ut<O;ut++){const at=u?k(S[ut],vt[ut],Wt):S[ut];_?(b.copy(E.normals[0]).multiplyScalar(at.x),M.copy(E.binormals[0]).multiplyScalar(at.y),A.copy(x[0]).add(b).add(M),bt(A.x,A.y,A.z)):bt(at.x,at.y,0)}for(let ut=1;ut<=f;ut++)for(let at=0;at<O;at++){const st=u?k(S[at],vt[at],Wt):S[at];_?(b.copy(E.normals[ut]).multiplyScalar(st.x),M.copy(E.binormals[ut]).multiplyScalar(st.y),A.copy(x[ut]).add(b).add(M),bt(A.x,A.y,A.z)):bt(st.x,st.y,h/f*ut)}for(let ut=g-1;ut>=0;ut--){const at=ut/g,st=d*Math.cos(at*Math.PI/2),Z=p*Math.sin(at*Math.PI/2)+v;for(let wt=0,ht=U.length;wt<ht;wt++){const Et=k(U[wt],W[wt],Z);bt(Et.x,Et.y,h+st)}for(let wt=0,ht=R.length;wt<ht;wt++){const Et=R[wt];rt=K[wt];for(let se=0,Yt=Et.length;se<Yt;se++){const P=k(Et[se],rt[se],Z);_?bt(P.x,P.y+x[f-1].y,x[f-1].x+st):bt(P.x,P.y,h+st)}}}et(),nt();function et(){const ut=s.length/3;if(u){let at=0,st=O*at;for(let Z=0;Z<It;Z++){const wt=Lt[Z];Dt(wt[2]+st,wt[1]+st,wt[0]+st)}at=f+g*2,st=O*at;for(let Z=0;Z<It;Z++){const wt=Lt[Z];Dt(wt[0]+st,wt[1]+st,wt[2]+st)}}else{for(let at=0;at<It;at++){const st=Lt[at];Dt(st[2],st[1],st[0])}for(let at=0;at<It;at++){const st=Lt[at];Dt(st[0]+O*f,st[1]+O*f,st[2]+O*f)}}n.addGroup(ut,s.length/3-ut,0)}function nt(){const ut=s.length/3;let at=0;dt(U,at),at+=U.length;for(let st=0,Z=R.length;st<Z;st++){const wt=R[st];dt(wt,at),at+=wt.length}n.addGroup(ut,s.length/3-ut,1)}function dt(ut,at){let st=ut.length;for(;--st>=0;){const Z=st;let wt=st-1;wt<0&&(wt=ut.length-1);for(let ht=0,Et=f+g*2;ht<Et;ht++){const se=O*ht,Yt=O*(ht+1),P=at+Z+se,T=at+wt+se,G=at+wt+Yt,tt=at+Z+Yt;oe(P,T,G,tt)}}}function bt(ut,at,st){c.push(ut),c.push(at),c.push(st)}function Dt(ut,at,st){ve(ut),ve(at),ve(st);const Z=s.length/3,wt=y.generateTopUV(n,s,Z-3,Z-2,Z-1);D(wt[0]),D(wt[1]),D(wt[2])}function oe(ut,at,st,Z){ve(ut),ve(at),ve(Z),ve(at),ve(st),ve(Z);const wt=s.length/3,ht=y.generateSideWallUV(n,s,wt-6,wt-3,wt-2,wt-1);D(ht[0]),D(ht[1]),D(ht[3]),D(ht[1]),D(ht[2]),D(ht[3])}function ve(ut){s.push(c[ut*3+0]),s.push(c[ut*3+1]),s.push(c[ut*3+2])}function D(ut){r.push(ut.x),r.push(ut.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Gp(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new qo[s.type]().fromJSON(s)),new ra(n,t.options)}}const Vp={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],f=t[s*3+1];return[new mt(r,o),new mt(a,c),new mt(l,f)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],f=t[n*3+1],h=t[n*3+2],u=t[s*3],d=t[s*3+1],p=t[s*3+2],v=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-f)<Math.abs(o-l)?[new mt(o,1-c),new mt(l,1-h),new mt(u,1-p),new mt(v,1-m)]:[new mt(a,1-c),new mt(f,1-h),new mt(d,1-p),new mt(g,1-m)]}};function Gp(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class ei extends ia{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ei(t.radius,t.detail)}}class ur extends Me{constructor(t=[new mt(0,-.5),new mt(.5,0),new mt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ge(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],f=1/e,h=new N,u=new mt,d=new N,p=new N,v=new N;let g=0,m=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:g=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,d.x=m*1,d.y=-g,d.z=m*0,v.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:g=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),c.push(d.x,d.y,d.z),v.copy(p)}for(let y=0;y<=e;y++){const x=n+y*f*s,_=Math.sin(x),E=Math.cos(x);for(let M=0;M<=t.length-1;M++){h.x=t[M].x*_,h.y=t[M].y,h.z=t[M].x*E,o.push(h.x,h.y,h.z),u.x=y/e,u.y=M/(t.length-1),a.push(u.x,u.y);const b=c[3*M+0]*_,A=c[3*M+1],w=c[3*M+0]*E;l.push(b,A,w)}}for(let y=0;y<e;y++)for(let x=0;x<t.length-1;x++){const _=x+y*t.length,E=_,M=_+t.length,b=_+t.length+1,A=_+1;r.push(E,M,A),r.push(b,A,M)}this.setIndex(r),this.setAttribute("position",new Jt(o,3)),this.setAttribute("uv",new Jt(a,2)),this.setAttribute("normal",new Jt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ur(t.points,t.segments,t.phiStart,t.phiLength)}}class fr extends ia{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new fr(t.radius,t.detail)}}class sn extends Me{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,f=c+1,h=t/a,u=e/c,d=[],p=[],v=[],g=[];for(let m=0;m<f;m++){const y=m*u-o;for(let x=0;x<l;x++){const _=x*h-r;p.push(_,-y,0),v.push(0,0,1),g.push(x/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<a;y++){const x=y+l*m,_=y+l*(m+1),E=y+1+l*(m+1),M=y+1+l*m;d.push(x,_,M),d.push(_,E,M)}this.setIndex(d),this.setAttribute("position",new Jt(p,3)),this.setAttribute("normal",new Jt(v,3)),this.setAttribute("uv",new Jt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Zn extends Me{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const f=[],h=new N,u=new N,d=[],p=[],v=[],g=[];for(let m=0;m<=n;m++){const y=[],x=m/n;let _=0;m===0&&o===0?_=.5/e:m===n&&c===Math.PI&&(_=-.5/e);for(let E=0;E<=e;E++){const M=E/e;h.x=-t*Math.cos(s+M*r)*Math.sin(o+x*a),h.y=t*Math.cos(o+x*a),h.z=t*Math.sin(s+M*r)*Math.sin(o+x*a),p.push(h.x,h.y,h.z),u.copy(h).normalize(),v.push(u.x,u.y,u.z),g.push(M+_,1-x),y.push(l++)}f.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){const x=f[m][y+1],_=f[m][y],E=f[m+1][y],M=f[m+1][y+1];(m!==0||o>0)&&d.push(x,_,M),(m!==n-1||c<Math.PI)&&d.push(_,E,M)}this.setIndex(d),this.setAttribute("position",new Jt(p,3)),this.setAttribute("normal",new Jt(v,3)),this.setAttribute("uv",new Jt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class qn extends Me{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],l=[],f=new N,h=new N,u=new N;for(let d=0;d<=n;d++)for(let p=0;p<=s;p++){const v=p/s*r,g=d/n*Math.PI*2;h.x=(t+e*Math.cos(g))*Math.cos(v),h.y=(t+e*Math.cos(g))*Math.sin(v),h.z=e*Math.sin(g),a.push(h.x,h.y,h.z),f.x=t*Math.cos(v),f.y=t*Math.sin(v),u.subVectors(h,f).normalize(),c.push(u.x,u.y,u.z),l.push(p/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let p=1;p<=s;p++){const v=(s+1)*d+p-1,g=(s+1)*(d-1)+p-1,m=(s+1)*(d-1)+p,y=(s+1)*d+p;o.push(v,g,y),o.push(g,m,y)}this.setIndex(o),this.setAttribute("position",new Jt(a,3)),this.setAttribute("normal",new Jt(c,3)),this.setAttribute("uv",new Jt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class ss extends Me{constructor(t=new Yu(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new N,c=new N,l=new mt;let f=new N;const h=[],u=[],d=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new Jt(h,3)),this.setAttribute("normal",new Jt(u,3)),this.setAttribute("uv",new Jt(d,2));function v(){for(let x=0;x<e;x++)g(x);g(r===!1?e:0),y(),m()}function g(x){f=t.getPointAt(x/e,f);const _=o.normals[x],E=o.binormals[x];for(let M=0;M<=s;M++){const b=M/s*Math.PI*2,A=Math.sin(b),w=-Math.cos(b);c.x=w*_.x+A*E.x,c.y=w*_.y+A*E.y,c.z=w*_.z+A*E.z,c.normalize(),u.push(c.x,c.y,c.z),a.x=f.x+n*c.x,a.y=f.y+n*c.y,a.z=f.z+n*c.z,h.push(a.x,a.y,a.z)}}function m(){for(let x=1;x<=e;x++)for(let _=1;_<=s;_++){const E=(s+1)*(x-1)+(_-1),M=(s+1)*x+(_-1),b=(s+1)*x+_,A=(s+1)*(x-1)+_;p.push(E,M,A),p.push(M,b,A)}}function y(){for(let x=0;x<=e;x++)for(let _=0;_<=s;_++)l.x=x/e,l.y=_/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new ss(new qo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Nn extends zi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ta,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ku extends zi{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ht(16777215),this.specular=new Ht(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ta,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=Ko,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ni extends zi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ta,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=Ko,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Wp extends zi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class qp extends zi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Pl extends Qe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ht(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Qu extends Pl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ht(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Oa=new _e,Mh=new N,wh=new N;class tf{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new mt(512,512),this.mapType=Si,this.map=null,this.mapPass=null,this.matrix=new _e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new na,this._frameExtents=new mt(1,1),this._viewportCount=1,this._viewports=[new ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Mh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Mh),wh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(wh),e.updateMatrixWorld(),Oa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Oa,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Oa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Sh=new _e,Mr=new N,Ba=new N;class Xp extends tf{constructor(){super(new Un(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new mt(4,2),this._viewportCount=6,this._viewports=[new ze(2,1,1,1),new ze(0,1,1,1),new ze(3,1,1,1),new ze(1,1,1,1),new ze(3,0,1,1),new ze(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Mr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Mr),Ba.copy(n.position),Ba.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ba),n.updateMatrixWorld(),s.makeTranslation(-Mr.x,-Mr.y,-Mr.z),Sh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sh,n.coordinateSystem,n.reversedDepth)}}class bh extends Pl{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Xp}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Ll extends ku{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=f*this.view.offsetY,c=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Yp extends tf{constructor(){super(new Ll(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Xo extends Pl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.target=new Qe,this.shadow=new Yp}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class ef extends Me{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class jp extends Un{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const Eh=new _e;class Zp{constructor(t,e,n=0,s=1/0){this.ray=new Jr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new wl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Eh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Eh),this}intersectObject(t,e=!0,n=[]){return Qc(t,this,n,e),n.sort(Th),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Qc(t[s],this,n,e);return n.sort(Th),n}}function Th(i,t){return i.distance-t.distance}function Qc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)Qc(r[o],t,e,!0)}}function Ah(i,t,e,n){const s=Jp(n);switch(e){case Au:return i*t;case gl:return i*t/s.components*s.byteLength;case vl:return i*t/s.components*s.byteLength;case Ru:return i*t*2/s.components*s.byteLength;case xl:return i*t*2/s.components*s.byteLength;case Cu:return i*t*3/s.components*s.byteLength;case ni:return i*t*4/s.components*s.byteLength;case _l:return i*t*4/s.components*s.byteLength;case Io:case Do:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Uo:case No:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sc:case Ec:return Math.max(i,16)*Math.max(t,8)/4;case wc:case bc:return Math.max(i,8)*Math.max(t,8)/2;case Tc:case Ac:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Cc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Rc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Pc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Lc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ic:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Dc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Uc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Nc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Fc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case kc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case zc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Oc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Bc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Hc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Vc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Gc:case Wc:case qc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Xc:case Yc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case jc:case Zc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Jp(i){switch(i){case Si:case Su:return{byteLength:1,components:1};case zr:case bu:case Zr:return{byteLength:2,components:1};case pl:case ml:return{byteLength:2,components:4};case es:case dl:case mi:return{byteLength:4,components:1};case Eu:case Tu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:fl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=fl);function nf(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function $p(i){const t=new WeakMap;function e(a,c){const l=a.array,f=a.usage,h=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,f),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){const f=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,f);else{h.sort((d,p)=>d.start-p.start);let u=0;for(let d=1;d<h.length;d++){const p=h[u],v=h[d];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++u,h[u]=v)}h.length=u+1;for(let d=0,p=h.length;d<p;d++){const v=h[d];i.bufferSubData(l,v.start*f.BYTES_PER_ELEMENT,f,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const f=t.get(a);(!f||f.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Kp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qp=`#ifdef USE_ALPHAHASH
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
#endif`,t0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,e0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,n0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,i0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,s0=`#ifdef USE_AOMAP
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
#endif`,r0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,o0=`#ifdef USE_BATCHING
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
#endif`,a0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,c0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,l0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,h0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,u0=`#ifdef USE_IRIDESCENCE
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
#endif`,f0=`#ifdef USE_BUMPMAP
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
#endif`,d0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,p0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,m0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,g0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,v0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,x0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,_0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,y0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,M0=`#define PI 3.141592653589793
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
} // validated`,w0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,S0=`vec3 transformedNormal = objectNormal;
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
#endif`,b0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,E0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,T0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,A0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,C0="gl_FragColor = linearToOutputTexel( gl_FragColor );",R0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,P0=`#ifdef USE_ENVMAP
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
#endif`,L0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,I0=`#ifdef USE_ENVMAP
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
#endif`,D0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,U0=`#ifdef USE_ENVMAP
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
#endif`,N0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,F0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,k0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,z0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,O0=`#ifdef USE_GRADIENTMAP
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
}`,B0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,H0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,V0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,G0=`uniform bool receiveShadow;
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
#endif`,W0=`#ifdef USE_ENVMAP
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
#endif`,q0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,X0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Y0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,j0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Z0=`PhysicalMaterial material;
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
#endif`,J0=`struct PhysicalMaterial {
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
}`,$0=`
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
#endif`,K0=`#if defined( RE_IndirectDiffuse )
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
#endif`,Q0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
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
#endif`,om=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,am=`#if defined( USE_POINTS_UV )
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
#endif`,um=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,fm=`#ifdef USE_MORPHNORMALS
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,vm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_m=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ym=`#ifdef USE_NORMALMAP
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
#endif`,Mm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wm=`#ifdef USE_CLEARCOAT_NORMALMAP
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
#endif`,bm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Em=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Tm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Am=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Rm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Pm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Lm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Im=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Um=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Nm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Fm=`float getShadowMask() {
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
}`,km=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zm=`#ifdef USE_SKINNING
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
#endif`,Om=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bm=`#ifdef USE_SKINNING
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
#endif`,Hm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gm=`#if defined( TONE_MAPPING )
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qm=`#ifdef USE_TRANSMISSION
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
#endif`,Xm=`#ifdef USE_TRANSMISSION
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
#endif`,Ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;const $m=`varying vec2 vUv;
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
}`,eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ng=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ig=`#include <common>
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
}`,sg=`#if DEPTH_PACKING == 3200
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
}`,rg=`#define DISTANCE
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
}`,ag=`varying vec3 vWorldDirection;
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
}`,lg=`uniform float scale;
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
}`,hg=`uniform vec3 diffuse;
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
}`,ug=`#include <common>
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
}`,fg=`uniform vec3 diffuse;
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
}`,dg=`#define LAMBERT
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
}`,pg=`#define LAMBERT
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
}`,mg=`#define MATCAP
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
}`,gg=`#define MATCAP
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
}`,vg=`#define NORMAL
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
}`,xg=`#define NORMAL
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
}`,_g=`#define PHONG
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
}`,yg=`#define PHONG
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
}`,Mg=`#define STANDARD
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
}`,wg=`#define STANDARD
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
}`,Sg=`#define TOON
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
}`,bg=`#define TOON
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
}`,Eg=`uniform float size;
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
}`,Tg=`uniform vec3 diffuse;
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
}`,Ag=`#include <common>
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
}`,Cg=`uniform vec3 color;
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
}`,Rg=`uniform float rotation;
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
}`,me={alphahash_fragment:Kp,alphahash_pars_fragment:Qp,alphamap_fragment:t0,alphamap_pars_fragment:e0,alphatest_fragment:n0,alphatest_pars_fragment:i0,aomap_fragment:s0,aomap_pars_fragment:r0,batching_pars_vertex:o0,batching_vertex:a0,begin_vertex:c0,beginnormal_vertex:l0,bsdfs:h0,iridescence_fragment:u0,bumpmap_pars_fragment:f0,clipping_planes_fragment:d0,clipping_planes_pars_fragment:p0,clipping_planes_pars_vertex:m0,clipping_planes_vertex:g0,color_fragment:v0,color_pars_fragment:x0,color_pars_vertex:_0,color_vertex:y0,common:M0,cube_uv_reflection_fragment:w0,defaultnormal_vertex:S0,displacementmap_pars_vertex:b0,displacementmap_vertex:E0,emissivemap_fragment:T0,emissivemap_pars_fragment:A0,colorspace_fragment:C0,colorspace_pars_fragment:R0,envmap_fragment:P0,envmap_common_pars_fragment:L0,envmap_pars_fragment:I0,envmap_pars_vertex:D0,envmap_physical_pars_fragment:W0,envmap_vertex:U0,fog_vertex:N0,fog_pars_vertex:F0,fog_fragment:k0,fog_pars_fragment:z0,gradientmap_pars_fragment:O0,lightmap_pars_fragment:B0,lights_lambert_fragment:H0,lights_lambert_pars_fragment:V0,lights_pars_begin:G0,lights_toon_fragment:q0,lights_toon_pars_fragment:X0,lights_phong_fragment:Y0,lights_phong_pars_fragment:j0,lights_physical_fragment:Z0,lights_physical_pars_fragment:J0,lights_fragment_begin:$0,lights_fragment_maps:K0,lights_fragment_end:Q0,logdepthbuf_fragment:tm,logdepthbuf_pars_fragment:em,logdepthbuf_pars_vertex:nm,logdepthbuf_vertex:im,map_fragment:sm,map_pars_fragment:rm,map_particle_fragment:om,map_particle_pars_fragment:am,metalnessmap_fragment:cm,metalnessmap_pars_fragment:lm,morphinstance_vertex:hm,morphcolor_vertex:um,morphnormal_vertex:fm,morphtarget_pars_vertex:dm,morphtarget_vertex:pm,normal_fragment_begin:mm,normal_fragment_maps:gm,normal_pars_fragment:vm,normal_pars_vertex:xm,normal_vertex:_m,normalmap_pars_fragment:ym,clearcoat_normal_fragment_begin:Mm,clearcoat_normal_fragment_maps:wm,clearcoat_pars_fragment:Sm,iridescence_pars_fragment:bm,opaque_fragment:Em,packing:Tm,premultiplied_alpha_fragment:Am,project_vertex:Cm,dithering_fragment:Rm,dithering_pars_fragment:Pm,roughnessmap_fragment:Lm,roughnessmap_pars_fragment:Im,shadowmap_pars_fragment:Dm,shadowmap_pars_vertex:Um,shadowmap_vertex:Nm,shadowmask_pars_fragment:Fm,skinbase_vertex:km,skinning_pars_vertex:zm,skinning_vertex:Om,skinnormal_vertex:Bm,specularmap_fragment:Hm,specularmap_pars_fragment:Vm,tonemapping_fragment:Gm,tonemapping_pars_fragment:Wm,transmission_fragment:qm,transmission_pars_fragment:Xm,uv_pars_fragment:Ym,uv_pars_vertex:jm,uv_vertex:Zm,worldpos_vertex:Jm,background_vert:$m,background_frag:Km,backgroundCube_vert:Qm,backgroundCube_frag:tg,cube_vert:eg,cube_frag:ng,depth_vert:ig,depth_frag:sg,distanceRGBA_vert:rg,distanceRGBA_frag:og,equirect_vert:ag,equirect_frag:cg,linedashed_vert:lg,linedashed_frag:hg,meshbasic_vert:ug,meshbasic_frag:fg,meshlambert_vert:dg,meshlambert_frag:pg,meshmatcap_vert:mg,meshmatcap_frag:gg,meshnormal_vert:vg,meshnormal_frag:xg,meshphong_vert:_g,meshphong_frag:yg,meshphysical_vert:Mg,meshphysical_frag:wg,meshtoon_vert:Sg,meshtoon_frag:bg,points_vert:Eg,points_frag:Tg,shadow_vert:Ag,shadow_frag:Cg,sprite_vert:Rg,sprite_frag:Pg},Ot={common:{diffuse:{value:new Ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},envMapRotation:{value:new de},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new Ht(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},yi={basic:{uniforms:Pn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.fog]),vertexShader:me.meshbasic_vert,fragmentShader:me.meshbasic_frag},lambert:{uniforms:Pn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new Ht(0)}}]),vertexShader:me.meshlambert_vert,fragmentShader:me.meshlambert_frag},phong:{uniforms:Pn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new Ht(0)},specular:{value:new Ht(1118481)},shininess:{value:30}}]),vertexShader:me.meshphong_vert,fragmentShader:me.meshphong_frag},standard:{uniforms:Pn([Ot.common,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.roughnessmap,Ot.metalnessmap,Ot.fog,Ot.lights,{emissive:{value:new Ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag},toon:{uniforms:Pn([Ot.common,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.gradientmap,Ot.fog,Ot.lights,{emissive:{value:new Ht(0)}}]),vertexShader:me.meshtoon_vert,fragmentShader:me.meshtoon_frag},matcap:{uniforms:Pn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,{matcap:{value:null}}]),vertexShader:me.meshmatcap_vert,fragmentShader:me.meshmatcap_frag},points:{uniforms:Pn([Ot.points,Ot.fog]),vertexShader:me.points_vert,fragmentShader:me.points_frag},dashed:{uniforms:Pn([Ot.common,Ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:me.linedashed_vert,fragmentShader:me.linedashed_frag},depth:{uniforms:Pn([Ot.common,Ot.displacementmap]),vertexShader:me.depth_vert,fragmentShader:me.depth_frag},normal:{uniforms:Pn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,{opacity:{value:1}}]),vertexShader:me.meshnormal_vert,fragmentShader:me.meshnormal_frag},sprite:{uniforms:Pn([Ot.sprite,Ot.fog]),vertexShader:me.sprite_vert,fragmentShader:me.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:me.background_vert,fragmentShader:me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new de}},vertexShader:me.backgroundCube_vert,fragmentShader:me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:me.cube_vert,fragmentShader:me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:me.equirect_vert,fragmentShader:me.equirect_frag},distanceRGBA:{uniforms:Pn([Ot.common,Ot.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:me.distanceRGBA_vert,fragmentShader:me.distanceRGBA_frag},shadow:{uniforms:Pn([Ot.lights,Ot.fog,{color:{value:new Ht(0)},opacity:{value:1}}]),vertexShader:me.shadow_vert,fragmentShader:me.shadow_frag}};yi.physical={uniforms:Pn([yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new Ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new Ht(0)},specularColor:{value:new Ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag};const To={r:0,b:0,g:0},ls=new bn,Lg=new _e;function Ig(i,t,e,n,s,r,o){const a=new Ht(0);let c=r===!0?0:1,l,f,h=null,u=0,d=null;function p(x){let _=x.isScene===!0?x.background:null;return _&&_.isTexture&&(_=(x.backgroundBlurriness>0?e:t).get(_)),_}function v(x){let _=!1;const E=p(x);E===null?m(a,c):E&&E.isColor&&(m(E,1),_=!0);const M=i.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(x,_){const E=p(_);E&&(E.isCubeTexture||E.mapping===Qo)?(f===void 0&&(f=new ne(new Oi(1,1,1),new Se({name:"BackgroundCubeMaterial",uniforms:ar(yi.backgroundCube.uniforms),vertexShader:yi.backgroundCube.vertexShader,fragmentShader:yi.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(M,b,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),ls.copy(_.backgroundRotation),ls.x*=-1,ls.y*=-1,ls.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(ls.y*=-1,ls.z*=-1),f.material.uniforms.envMap.value=E,f.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(Lg.makeRotationFromEuler(ls)),f.material.toneMapped=be.getTransfer(E.colorSpace)!==ke,(h!==E||u!==E.version||d!==i.toneMapping)&&(f.material.needsUpdate=!0,h=E,u=E.version,d=i.toneMapping),f.layers.enableAll(),x.unshift(f,f.geometry,f.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new ne(new sn(2,2),new Se({name:"BackgroundMaterial",uniforms:ar(yi.background.uniforms),vertexShader:yi.background.vertexShader,fragmentShader:yi.background.fragmentShader,side:ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=be.getTransfer(E.colorSpace)!==ke,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||u!==E.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=E,u=E.version,d=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,_){x.getRGB(To,Fu(i)),n.buffers.color.setClear(To.r,To.g,To.b,_,o)}function y(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,_=1){a.set(x),c=_,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,m(a,c)},render:v,addToRenderList:g,dispose:y}}function Dg(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,o=!1;function a(S,R,I,F,H){let U=!1;const k=h(F,I,R);r!==k&&(r=k,l(r.object)),U=d(S,F,I,H),U&&p(S,F,I,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,_(S,R,I,F),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function c(){return i.createVertexArray()}function l(S){return i.bindVertexArray(S)}function f(S){return i.deleteVertexArray(S)}function h(S,R,I){const F=I.wireframe===!0;let H=n[S.id];H===void 0&&(H={},n[S.id]=H);let U=H[R.id];U===void 0&&(U={},H[R.id]=U);let k=U[F];return k===void 0&&(k=u(c()),U[F]=k),k}function u(S){const R=[],I=[],F=[];for(let H=0;H<e;H++)R[H]=0,I[H]=0,F[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:I,attributeDivisors:F,object:S,attributes:{},index:null}}function d(S,R,I,F){const H=r.attributes,U=R.attributes;let k=0;const O=I.getAttributes();for(const z in O)if(O[z].location>=0){const K=H[z];let rt=U[z];if(rt===void 0&&(z==="instanceMatrix"&&S.instanceMatrix&&(rt=S.instanceMatrix),z==="instanceColor"&&S.instanceColor&&(rt=S.instanceColor)),K===void 0||K.attribute!==rt||rt&&K.data!==rt.data)return!0;k++}return r.attributesNum!==k||r.index!==F}function p(S,R,I,F){const H={},U=R.attributes;let k=0;const O=I.getAttributes();for(const z in O)if(O[z].location>=0){let K=U[z];K===void 0&&(z==="instanceMatrix"&&S.instanceMatrix&&(K=S.instanceMatrix),z==="instanceColor"&&S.instanceColor&&(K=S.instanceColor));const rt={};rt.attribute=K,K&&K.data&&(rt.data=K.data),H[z]=rt,k++}r.attributes=H,r.attributesNum=k,r.index=F}function v(){const S=r.newAttributes;for(let R=0,I=S.length;R<I;R++)S[R]=0}function g(S){m(S,0)}function m(S,R){const I=r.newAttributes,F=r.enabledAttributes,H=r.attributeDivisors;I[S]=1,F[S]===0&&(i.enableVertexAttribArray(S),F[S]=1),H[S]!==R&&(i.vertexAttribDivisor(S,R),H[S]=R)}function y(){const S=r.newAttributes,R=r.enabledAttributes;for(let I=0,F=R.length;I<F;I++)R[I]!==S[I]&&(i.disableVertexAttribArray(I),R[I]=0)}function x(S,R,I,F,H,U,k){k===!0?i.vertexAttribIPointer(S,R,I,H,U):i.vertexAttribPointer(S,R,I,F,H,U)}function _(S,R,I,F){v();const H=F.attributes,U=I.getAttributes(),k=R.defaultAttributeValues;for(const O in U){const z=U[O];if(z.location>=0){let W=H[O];if(W===void 0&&(O==="instanceMatrix"&&S.instanceMatrix&&(W=S.instanceMatrix),O==="instanceColor"&&S.instanceColor&&(W=S.instanceColor)),W!==void 0){const K=W.normalized,rt=W.itemSize,vt=t.get(W);if(vt===void 0)continue;const Lt=vt.buffer,It=vt.type,Wt=vt.bytesPerElement,et=It===i.INT||It===i.UNSIGNED_INT||W.gpuType===dl;if(W.isInterleavedBufferAttribute){const nt=W.data,dt=nt.stride,bt=W.offset;if(nt.isInstancedInterleavedBuffer){for(let Dt=0;Dt<z.locationSize;Dt++)m(z.location+Dt,nt.meshPerAttribute);S.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let Dt=0;Dt<z.locationSize;Dt++)g(z.location+Dt);i.bindBuffer(i.ARRAY_BUFFER,Lt);for(let Dt=0;Dt<z.locationSize;Dt++)x(z.location+Dt,rt/z.locationSize,It,K,dt*Wt,(bt+rt/z.locationSize*Dt)*Wt,et)}else{if(W.isInstancedBufferAttribute){for(let nt=0;nt<z.locationSize;nt++)m(z.location+nt,W.meshPerAttribute);S.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let nt=0;nt<z.locationSize;nt++)g(z.location+nt);i.bindBuffer(i.ARRAY_BUFFER,Lt);for(let nt=0;nt<z.locationSize;nt++)x(z.location+nt,rt/z.locationSize,It,K,rt*Wt,rt/z.locationSize*nt*Wt,et)}}else if(k!==void 0){const K=k[O];if(K!==void 0)switch(K.length){case 2:i.vertexAttrib2fv(z.location,K);break;case 3:i.vertexAttrib3fv(z.location,K);break;case 4:i.vertexAttrib4fv(z.location,K);break;default:i.vertexAttrib1fv(z.location,K)}}}}y()}function E(){A();for(const S in n){const R=n[S];for(const I in R){const F=R[I];for(const H in F)f(F[H].object),delete F[H];delete R[I]}delete n[S]}}function M(S){if(n[S.id]===void 0)return;const R=n[S.id];for(const I in R){const F=R[I];for(const H in F)f(F[H].object),delete F[H];delete R[I]}delete n[S.id]}function b(S){for(const R in n){const I=n[R];if(I[S.id]===void 0)continue;const F=I[S.id];for(const H in F)f(F[H].object),delete F[H];delete I[S.id]}}function A(){w(),o=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:w,dispose:E,releaseStatesOfGeometry:M,releaseStatesOfProgram:b,initAttributes:v,enableAttribute:g,disableUnusedAttributes:y}}function Ug(i,t,e){let n;function s(l){n=l}function r(l,f){i.drawArrays(n,l,f),e.update(f,n,1)}function o(l,f,h){h!==0&&(i.drawArraysInstanced(n,l,f,h),e.update(f,n,h))}function a(l,f,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,f,0,h);let d=0;for(let p=0;p<h;p++)d+=f[p];e.update(d,n,1)}function c(l,f,h,u){if(h===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<l.length;p++)o(l[p],f[p],u[p]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,f,0,u,0,h);let p=0;for(let v=0;v<h;v++)p+=f[v]*u[v];e.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Ng(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const b=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(b){return!(b!==ni&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){const A=b===Zr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==Si&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==mi&&!A)}function c(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const f=c(l);f!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);const h=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=p>0,M=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:_,vertexTextures:E,maxSamples:M}}function Fg(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new ds,a=new de,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const d=h.length!==0||u||n!==0||s;return s=u,n=h.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){e=f(h,u,0)},this.setState=function(h,u,d){const p=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,m=i.get(h);if(!s||p===null||p.length===0||r&&!g)r?f(null):l();else{const y=r?0:n,x=y*4;let _=m.clippingState||null;c.value=_,_=f(p,u,x,d);for(let E=0;E!==x;++E)_[E]=e[E];m.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(h,u,d,p){const v=h!==null?h.length:0;let g=null;if(v!==0){if(g=c.value,p!==!0||g===null){const m=d+v*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let x=0,_=d;x!==v;++x,_+=4)o.copy(h[x]).applyMatrix4(y,a),o.normal.toArray(g,_),g[_+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function kg(i){let t=new WeakMap;function e(o,a){return a===xc?o.mapping=sr:a===_c&&(o.mapping=rr),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===xc||a===_c)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Bu(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Js=4,Ch=[.125,.215,.35,.446,.526,.582],vs=20,Ha=new Ll,Rh=new Ht;let Va=null,Ga=0,Wa=0,qa=!1;const ps=(1+Math.sqrt(5))/2,Gs=1/ps,Ph=[new N(-ps,Gs,0),new N(ps,Gs,0),new N(-Gs,0,ps),new N(Gs,0,ps),new N(0,ps,-Gs),new N(0,ps,Gs),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],zg=new N;class Lh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=zg}=r;Va=this._renderer.getRenderTarget(),Ga=this._renderer.getActiveCubeFace(),Wa=this._renderer.getActiveMipmapLevel(),qa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Dh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Va,Ga,Wa),this._renderer.xr.enabled=qa,t.scissorTest=!1,Ao(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===sr||t.mapping===rr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Va=this._renderer.getRenderTarget(),Ga=this._renderer.getActiveCubeFace(),Wa=this._renderer.getActiveMipmapLevel(),qa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Mi,minFilter:Mi,generateMipmaps:!1,type:Zr,format:ni,colorSpace:or,depthBuffer:!1},s=Ih(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ih(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Og(r)),this._blurMaterial=Bg(r,t,e)}return s}_compileMaterial(t){const e=new ne(this._lodPlanes[0],t);this._renderer.compile(e,Ha)}_sceneToCubeUV(t,e,n,s,r){const c=new Un(90,1,e,n),l=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Rh),h.toneMapping=Qi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));const v=new si({name:"PMREM.Background",side:Mn,depthWrite:!1,depthTest:!1}),g=new ne(new Oi,v);let m=!1;const y=t.background;y?y.isColor&&(v.color.copy(y),t.background=null,m=!0):(v.color.copy(Rh),m=!0);for(let x=0;x<6;x++){const _=x%3;_===0?(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+f[x],r.y,r.z)):_===1?(c.up.set(0,0,l[x]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+f[x],r.z)):(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+f[x]));const E=this._cubeSize;Ao(s,_*E,x>2?E:0,E,E),h.setRenderTarget(s),m&&h.render(g,c),h.render(t,c)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=y}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===sr||t.mapping===rr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Dh());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new ne(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;Ao(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Ha)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ph[(s-r-1)%Ph.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,h=new ne(this._lodPlanes[s],l),u=l.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*vs-1),v=r/p,g=isFinite(r)?1+Math.floor(f*v):vs;g>vs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${vs}`);const m=[];let y=0;for(let b=0;b<vs;++b){const A=b/v,w=Math.exp(-A*A/2);m.push(w),b===0?y+=w:b<g&&(y+=2*w)}for(let b=0;b<m.length;b++)m[b]=m[b]/y;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=m,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:x}=this;u.dTheta.value=p,u.mipInt.value=x-n;const _=this._sizeLods[s],E=3*_*(s>x-Js?s-x+Js:0),M=4*(this._cubeSize-_);Ao(e,E,M,3*_,2*_),c.setRenderTarget(e),c.render(h,Ha)}}function Og(i){const t=[],e=[],n=[];let s=i;const r=i-Js+1+Ch.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Js?c=Ch[o-i+Js-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),f=-l,h=1+l,u=[f,f,h,f,h,h,f,f,h,h,f,h],d=6,p=6,v=3,g=2,m=1,y=new Float32Array(v*p*d),x=new Float32Array(g*p*d),_=new Float32Array(m*p*d);for(let M=0;M<d;M++){const b=M%3*2/3-1,A=M>2?0:-1,w=[b,A,0,b+2/3,A,0,b+2/3,A+1,0,b,A,0,b+2/3,A+1,0,b,A+1,0];y.set(w,v*p*M),x.set(u,g*p*M);const S=[M,M,M,M,M,M];_.set(S,m*p*M)}const E=new Me;E.setAttribute("position",new un(y,v)),E.setAttribute("uv",new un(x,g)),E.setAttribute("faceIndex",new un(_,m)),t.push(E),s>Js&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ih(i,t,e){const n=new ns(i,t,e);return n.texture.mapping=Qo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ao(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Bg(i,t,e){const n=new Float32Array(vs),s=new N(0,1,0);return new Se({name:"SphericalGaussianBlur",defines:{n:vs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Il(),fragmentShader:`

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
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function Dh(){return new Se({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Il(),fragmentShader:`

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
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function Uh(){return new Se({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Il(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function Il(){return`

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
	`}function Hg(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===xc||c===_c,f=c===sr||c===rr;if(l||f){let h=t.get(a);const u=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Lh(i)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const d=a.image;return l&&d&&d.height>0||f&&d&&s(d)?(e===null&&(e=new Lh(i)),h=l?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0;const l=6;for(let f=0;f<l;f++)a[f]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Vg(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Gr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Gg(i,t,e,n){const s={},r=new WeakMap;function o(h){const u=h.target;u.index!==null&&t.remove(u.index);for(const p in u.attributes)t.remove(u.attributes[p]);u.removeEventListener("dispose",o),delete s[u.id];const d=r.get(u);d&&(t.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(h,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function c(h){const u=h.attributes;for(const d in u)t.update(u[d],i.ARRAY_BUFFER)}function l(h){const u=[],d=h.index,p=h.attributes.position;let v=0;if(d!==null){const y=d.array;v=d.version;for(let x=0,_=y.length;x<_;x+=3){const E=y[x+0],M=y[x+1],b=y[x+2];u.push(E,M,M,b,b,E)}}else if(p!==void 0){const y=p.array;v=p.version;for(let x=0,_=y.length/3-1;x<_;x+=3){const E=x+0,M=x+1,b=x+2;u.push(E,M,M,b,b,E)}}else return;const g=new(Lu(u)?Nu:Uu)(u,1);g.version=v;const m=r.get(h);m&&t.remove(m),r.set(h,g)}function f(h){const u=r.get(h);if(u){const d=h.index;d!==null&&u.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:f}}function Wg(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,d){i.drawElements(n,d,r,u*o),e.update(d,n,1)}function l(u,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,u*o,p),e.update(d,n,p))}function f(u,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];e.update(g,n,1)}function h(u,d,p,v){if(p===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<u.length;m++)l(u[m]/o,d[m],v[m]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,v,0,p);let m=0;for(let y=0;y<p;y++)m+=d[y]*v[y];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=f,this.renderMultiDrawInstances=h}function qg(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Xg(i,t,e){const n=new WeakMap,s=new ze;function r(o,a,c){const l=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=f!==void 0?f.length:0;let u=n.get(a);if(u===void 0||u.count!==h){let S=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",S)};var d=S;u!==void 0&&u.texture.dispose();const p=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let _=0;p===!0&&(_=1),v===!0&&(_=2),g===!0&&(_=3);let E=a.attributes.position.count*_,M=1;E>t.maxTextureSize&&(M=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);const b=new Float32Array(E*M*4*h),A=new Iu(b,E,M,h);A.type=mi,A.needsUpdate=!0;const w=_*4;for(let R=0;R<h;R++){const I=m[R],F=y[R],H=x[R],U=E*M*4*R;for(let k=0;k<I.count;k++){const O=k*w;p===!0&&(s.fromBufferAttribute(I,k),b[U+O+0]=s.x,b[U+O+1]=s.y,b[U+O+2]=s.z,b[U+O+3]=0),v===!0&&(s.fromBufferAttribute(F,k),b[U+O+4]=s.x,b[U+O+5]=s.y,b[U+O+6]=s.z,b[U+O+7]=0),g===!0&&(s.fromBufferAttribute(H,k),b[U+O+8]=s.x,b[U+O+9]=s.y,b[U+O+10]=s.z,b[U+O+11]=H.itemSize===4?s.w:1)}}u={count:h,texture:A,size:new mt(E,M)},n.set(a,u),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let g=0;g<l.length;g++)p+=l[g];const v=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Yg(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,f=c.geometry,h=t.get(c,f);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return h}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}const sf=new wn,Nh=new El(1,1),rf=new Iu,of=new Gd,af=new Ou,Fh=[],kh=[],zh=new Float32Array(16),Oh=new Float32Array(9),Bh=new Float32Array(4);function dr(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Fh[s];if(r===void 0&&(r=new Float32Array(s),Fh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function rn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function on(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function oa(i,t){let e=kh[t];e===void 0&&(e=new Int32Array(t),kh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function jg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Zg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;i.uniform2fv(this.addr,t),on(e,t)}}function Jg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(rn(e,t))return;i.uniform3fv(this.addr,t),on(e,t)}}function $g(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;i.uniform4fv(this.addr,t),on(e,t)}}function Kg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),on(e,t)}else{if(rn(e,n))return;Bh.set(n),i.uniformMatrix2fv(this.addr,!1,Bh),on(e,n)}}function Qg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),on(e,t)}else{if(rn(e,n))return;Oh.set(n),i.uniformMatrix3fv(this.addr,!1,Oh),on(e,n)}}function t1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),on(e,t)}else{if(rn(e,n))return;zh.set(n),i.uniformMatrix4fv(this.addr,!1,zh),on(e,n)}}function e1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function n1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;i.uniform2iv(this.addr,t),on(e,t)}}function i1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;i.uniform3iv(this.addr,t),on(e,t)}}function s1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;i.uniform4iv(this.addr,t),on(e,t)}}function r1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function o1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;i.uniform2uiv(this.addr,t),on(e,t)}}function a1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;i.uniform3uiv(this.addr,t),on(e,t)}}function c1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;i.uniform4uiv(this.addr,t),on(e,t)}}function l1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Nh.compareFunction=Pu,r=Nh):r=sf,e.setTexture2D(t||r,s)}function h1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||of,s)}function u1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||af,s)}function f1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||rf,s)}function d1(i){switch(i){case 5126:return jg;case 35664:return Zg;case 35665:return Jg;case 35666:return $g;case 35674:return Kg;case 35675:return Qg;case 35676:return t1;case 5124:case 35670:return e1;case 35667:case 35671:return n1;case 35668:case 35672:return i1;case 35669:case 35673:return s1;case 5125:return r1;case 36294:return o1;case 36295:return a1;case 36296:return c1;case 35678:case 36198:case 36298:case 36306:case 35682:return l1;case 35679:case 36299:case 36307:return h1;case 35680:case 36300:case 36308:case 36293:return u1;case 36289:case 36303:case 36311:case 36292:return f1}}function p1(i,t){i.uniform1fv(this.addr,t)}function m1(i,t){const e=dr(t,this.size,2);i.uniform2fv(this.addr,e)}function g1(i,t){const e=dr(t,this.size,3);i.uniform3fv(this.addr,e)}function v1(i,t){const e=dr(t,this.size,4);i.uniform4fv(this.addr,e)}function x1(i,t){const e=dr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function _1(i,t){const e=dr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function y1(i,t){const e=dr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function M1(i,t){i.uniform1iv(this.addr,t)}function w1(i,t){i.uniform2iv(this.addr,t)}function S1(i,t){i.uniform3iv(this.addr,t)}function b1(i,t){i.uniform4iv(this.addr,t)}function E1(i,t){i.uniform1uiv(this.addr,t)}function T1(i,t){i.uniform2uiv(this.addr,t)}function A1(i,t){i.uniform3uiv(this.addr,t)}function C1(i,t){i.uniform4uiv(this.addr,t)}function R1(i,t,e){const n=this.cache,s=t.length,r=oa(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||sf,r[o])}function P1(i,t,e){const n=this.cache,s=t.length,r=oa(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||of,r[o])}function L1(i,t,e){const n=this.cache,s=t.length,r=oa(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||af,r[o])}function I1(i,t,e){const n=this.cache,s=t.length,r=oa(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||rf,r[o])}function D1(i){switch(i){case 5126:return p1;case 35664:return m1;case 35665:return g1;case 35666:return v1;case 35674:return x1;case 35675:return _1;case 35676:return y1;case 5124:case 35670:return M1;case 35667:case 35671:return w1;case 35668:case 35672:return S1;case 35669:case 35673:return b1;case 5125:return E1;case 36294:return T1;case 36295:return A1;case 36296:return C1;case 35678:case 36198:case 36298:case 36306:case 35682:return R1;case 35679:case 36299:case 36307:return P1;case 35680:case 36300:case 36308:case 36293:return L1;case 36289:case 36303:case 36311:case 36292:return I1}}class U1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=d1(e.type)}}class N1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=D1(e.type)}}class F1{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const Xa=/(\w+)(\])?(\[|\.)?/g;function Hh(i,t){i.seq.push(t),i.map[t.id]=t}function k1(i,t,e){const n=i.name,s=n.length;for(Xa.lastIndex=0;;){const r=Xa.exec(n),o=Xa.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Hh(e,l===void 0?new U1(a,i,t):new N1(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new F1(a),Hh(e,h)),e=h}}}class Fo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);k1(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function Vh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const z1=37297;let O1=0;function B1(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Gh=new de;function H1(i){be._getMatrix(Gh,be.workingColorSpace,i);const t=`mat3( ${Gh.elements.map(e=>e.toFixed(4))} )`;switch(be.getTransfer(i)){case Bo:return[t,"LinearTransferOETF"];case ke:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Wh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+B1(i.getShaderSource(t),a)}else return r}function V1(i,t){const e=H1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function G1(i,t){let e;switch(t){case nd:e="Linear";break;case id:e="Reinhard";break;case sd:e="Cineon";break;case rd:e="ACESFilmic";break;case ad:e="AgX";break;case cd:e="Neutral";break;case od:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Co=new N;function W1(){be.getLuminanceCoefficients(Co);const i=Co.x.toFixed(4),t=Co.y.toFixed(4),e=Co.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function q1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Tr).join(`
`)}function X1(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Y1(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Tr(i){return i!==""}function qh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Xh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const j1=/^[ \t]*#include +<([\w\d./]+)>/gm;function tl(i){return i.replace(j1,J1)}const Z1=new Map;function J1(i,t){let e=me[t];if(e===void 0){const n=Z1.get(t);if(n!==void 0)e=me[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return tl(e)}const $1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yh(i){return i.replace($1,K1)}function K1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function jh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Q1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Mu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Nf?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ii&&(t="SHADOWMAP_TYPE_VSM"),t}function tv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case sr:case rr:t="ENVMAP_TYPE_CUBE";break;case Qo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function ev(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===rr&&(t="ENVMAP_MODE_REFRACTION"),t}function nv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ko:t="ENVMAP_BLENDING_MULTIPLY";break;case td:t="ENVMAP_BLENDING_MIX";break;case ed:t="ENVMAP_BLENDING_ADD";break}return t}function iv(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function sv(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=Q1(e),l=tv(e),f=ev(e),h=nv(e),u=iv(e),d=q1(e),p=X1(r),v=s.createProgram();let g,m,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Tr).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Tr).join(`
`),m.length>0&&(m+=`
`)):(g=[jh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Tr).join(`
`),m=[jh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+f:"",e.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Qi?"#define TONE_MAPPING":"",e.toneMapping!==Qi?me.tonemapping_pars_fragment:"",e.toneMapping!==Qi?G1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",me.colorspace_pars_fragment,V1("linearToOutputTexel",e.outputColorSpace),W1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Tr).join(`
`)),o=tl(o),o=qh(o,e),o=Xh(o,e),a=tl(a),a=qh(a,e),a=Xh(a,e),o=Yh(o),a=Yh(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Gl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Gl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const x=y+g+o,_=y+m+a,E=Vh(s,s.VERTEX_SHADER,x),M=Vh(s,s.FRAGMENT_SHADER,_);s.attachShader(v,E),s.attachShader(v,M),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function b(R){if(i.debug.checkShaderErrors){const I=s.getProgramInfoLog(v)||"",F=s.getShaderInfoLog(E)||"",H=s.getShaderInfoLog(M)||"",U=I.trim(),k=F.trim(),O=H.trim();let z=!0,W=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,E,M);else{const K=Wh(s,E,"vertex"),rt=Wh(s,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+U+`
`+K+`
`+rt)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(k===""||O==="")&&(W=!1);W&&(R.diagnostics={runnable:z,programLog:U,vertexShader:{log:k,prefix:g},fragmentShader:{log:O,prefix:m}})}s.deleteShader(E),s.deleteShader(M),A=new Fo(s,v),w=Y1(s,v)}let A;this.getUniforms=function(){return A===void 0&&b(this),A};let w;this.getAttributes=function(){return w===void 0&&b(this),w};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(v,z1)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=O1++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=E,this.fragmentShader=M,this}let rv=0;class ov{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new av(t),e.set(t,n)),n}}class av{constructor(t){this.id=rv++,this.code=t,this.usedTimes=0}}function cv(i,t,e,n,s,r,o){const a=new wl,c=new ov,l=new Set,f=[],h=s.logarithmicDepthBuffer,u=s.vertexTextures;let d=s.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return l.add(w),w===0?"uv":`uv${w}`}function g(w,S,R,I,F){const H=I.fog,U=F.geometry,k=w.isMeshStandardMaterial?I.environment:null,O=(w.isMeshStandardMaterial?e:t).get(w.envMap||k),z=O&&O.mapping===Qo?O.image.height:null,W=p[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));const K=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,rt=K!==void 0?K.length:0;let vt=0;U.morphAttributes.position!==void 0&&(vt=1),U.morphAttributes.normal!==void 0&&(vt=2),U.morphAttributes.color!==void 0&&(vt=3);let Lt,It,Wt,et;if(W){const te=yi[W];Lt=te.vertexShader,It=te.fragmentShader}else Lt=w.vertexShader,It=w.fragmentShader,c.update(w),Wt=c.getVertexShaderID(w),et=c.getFragmentShaderID(w);const nt=i.getRenderTarget(),dt=i.state.buffers.depth.getReversed(),bt=F.isInstancedMesh===!0,Dt=F.isBatchedMesh===!0,oe=!!w.map,ve=!!w.matcap,D=!!O,ut=!!w.aoMap,at=!!w.lightMap,st=!!w.bumpMap,Z=!!w.normalMap,wt=!!w.displacementMap,ht=!!w.emissiveMap,Et=!!w.metalnessMap,se=!!w.roughnessMap,Yt=w.anisotropy>0,P=w.clearcoat>0,T=w.dispersion>0,G=w.iridescence>0,tt=w.sheen>0,ft=w.transmission>0,Q=Yt&&!!w.anisotropyMap,Pt=P&&!!w.clearcoatMap,gt=P&&!!w.clearcoatNormalMap,Nt=P&&!!w.clearcoatRoughnessMap,Ut=G&&!!w.iridescenceMap,pt=G&&!!w.iridescenceThicknessMap,Tt=tt&&!!w.sheenColorMap,Ft=tt&&!!w.sheenRoughnessMap,Vt=!!w.specularMap,At=!!w.specularColorMap,Kt=!!w.specularIntensityMap,B=ft&&!!w.transmissionMap,Mt=ft&&!!w.thicknessMap,yt=!!w.gradientMap,kt=!!w.alphaMap,_t=w.alphaTest>0,lt=!!w.alphaHash,xt=!!w.extensions;let zt=Qi;w.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(zt=i.toneMapping);const re={shaderID:W,shaderType:w.type,shaderName:w.name,vertexShader:Lt,fragmentShader:It,defines:w.defines,customVertexShaderID:Wt,customFragmentShaderID:et,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:Dt,batchingColor:Dt&&F._colorsTexture!==null,instancing:bt,instancingColor:bt&&F.instanceColor!==null,instancingMorph:bt&&F.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:nt===null?i.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:or,alphaToCoverage:!!w.alphaToCoverage,map:oe,matcap:ve,envMap:D,envMapMode:D&&O.mapping,envMapCubeUVHeight:z,aoMap:ut,lightMap:at,bumpMap:st,normalMap:Z,displacementMap:u&&wt,emissiveMap:ht,normalMapObjectSpace:Z&&w.normalMapType===fd,normalMapTangentSpace:Z&&w.normalMapType===ta,metalnessMap:Et,roughnessMap:se,anisotropy:Yt,anisotropyMap:Q,clearcoat:P,clearcoatMap:Pt,clearcoatNormalMap:gt,clearcoatRoughnessMap:Nt,dispersion:T,iridescence:G,iridescenceMap:Ut,iridescenceThicknessMap:pt,sheen:tt,sheenColorMap:Tt,sheenRoughnessMap:Ft,specularMap:Vt,specularColorMap:At,specularIntensityMap:Kt,transmission:ft,transmissionMap:B,thicknessMap:Mt,gradientMap:yt,opaque:w.transparent===!1&&w.blending===Ks&&w.alphaToCoverage===!1,alphaMap:kt,alphaTest:_t,alphaHash:lt,combine:w.combine,mapUv:oe&&v(w.map.channel),aoMapUv:ut&&v(w.aoMap.channel),lightMapUv:at&&v(w.lightMap.channel),bumpMapUv:st&&v(w.bumpMap.channel),normalMapUv:Z&&v(w.normalMap.channel),displacementMapUv:wt&&v(w.displacementMap.channel),emissiveMapUv:ht&&v(w.emissiveMap.channel),metalnessMapUv:Et&&v(w.metalnessMap.channel),roughnessMapUv:se&&v(w.roughnessMap.channel),anisotropyMapUv:Q&&v(w.anisotropyMap.channel),clearcoatMapUv:Pt&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:gt&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Nt&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Ut&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:Ft&&v(w.sheenRoughnessMap.channel),specularMapUv:Vt&&v(w.specularMap.channel),specularColorMapUv:At&&v(w.specularColorMap.channel),specularIntensityMapUv:Kt&&v(w.specularIntensityMap.channel),transmissionMapUv:B&&v(w.transmissionMap.channel),thicknessMapUv:Mt&&v(w.thicknessMap.channel),alphaMapUv:kt&&v(w.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Z||Yt),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!U.attributes.uv&&(oe||kt),fog:!!H,useFog:w.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:dt,skinning:F.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:vt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:zt,decodeVideoTexture:oe&&w.map.isVideoTexture===!0&&be.getTransfer(w.map.colorSpace)===ke,decodeVideoTextureEmissive:ht&&w.emissiveMap.isVideoTexture===!0&&be.getTransfer(w.emissiveMap.colorSpace)===ke,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Ge,flipSided:w.side===Mn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:xt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xt&&w.extensions.multiDraw===!0||Dt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return re.vertexUv1s=l.has(1),re.vertexUv2s=l.has(2),re.vertexUv3s=l.has(3),l.clear(),re}function m(w){const S=[];if(w.shaderID?S.push(w.shaderID):(S.push(w.customVertexShaderID),S.push(w.customFragmentShaderID)),w.defines!==void 0)for(const R in w.defines)S.push(R),S.push(w.defines[R]);return w.isRawShaderMaterial===!1&&(y(S,w),x(S,w),S.push(i.outputColorSpace)),S.push(w.customProgramCacheKey),S.join()}function y(w,S){w.push(S.precision),w.push(S.outputColorSpace),w.push(S.envMapMode),w.push(S.envMapCubeUVHeight),w.push(S.mapUv),w.push(S.alphaMapUv),w.push(S.lightMapUv),w.push(S.aoMapUv),w.push(S.bumpMapUv),w.push(S.normalMapUv),w.push(S.displacementMapUv),w.push(S.emissiveMapUv),w.push(S.metalnessMapUv),w.push(S.roughnessMapUv),w.push(S.anisotropyMapUv),w.push(S.clearcoatMapUv),w.push(S.clearcoatNormalMapUv),w.push(S.clearcoatRoughnessMapUv),w.push(S.iridescenceMapUv),w.push(S.iridescenceThicknessMapUv),w.push(S.sheenColorMapUv),w.push(S.sheenRoughnessMapUv),w.push(S.specularMapUv),w.push(S.specularColorMapUv),w.push(S.specularIntensityMapUv),w.push(S.transmissionMapUv),w.push(S.thicknessMapUv),w.push(S.combine),w.push(S.fogExp2),w.push(S.sizeAttenuation),w.push(S.morphTargetsCount),w.push(S.morphAttributeCount),w.push(S.numDirLights),w.push(S.numPointLights),w.push(S.numSpotLights),w.push(S.numSpotLightMaps),w.push(S.numHemiLights),w.push(S.numRectAreaLights),w.push(S.numDirLightShadows),w.push(S.numPointLightShadows),w.push(S.numSpotLightShadows),w.push(S.numSpotLightShadowsWithMaps),w.push(S.numLightProbes),w.push(S.shadowMapType),w.push(S.toneMapping),w.push(S.numClippingPlanes),w.push(S.numClipIntersection),w.push(S.depthPacking)}function x(w,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),w.push(a.mask)}function _(w){const S=p[w.type];let R;if(S){const I=yi[S];R=np.clone(I.uniforms)}else R=w.uniforms;return R}function E(w,S){let R;for(let I=0,F=f.length;I<F;I++){const H=f[I];if(H.cacheKey===S){R=H,++R.usedTimes;break}}return R===void 0&&(R=new sv(i,S,w,r),f.push(R)),R}function M(w){if(--w.usedTimes===0){const S=f.indexOf(w);f[S]=f[f.length-1],f.pop(),w.destroy()}}function b(w){c.remove(w)}function A(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:_,acquireProgram:E,releaseProgram:M,releaseShaderCache:b,programs:f,dispose:A}}function lv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function hv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Zh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Jh(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h,u,d,p,v,g){let m=i[t];return m===void 0?(m={id:h.id,object:h,geometry:u,material:d,groupOrder:p,renderOrder:h.renderOrder,z:v,group:g},i[t]=m):(m.id=h.id,m.object=h,m.geometry=u,m.material=d,m.groupOrder=p,m.renderOrder=h.renderOrder,m.z=v,m.group=g),t++,m}function a(h,u,d,p,v,g){const m=o(h,u,d,p,v,g);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):e.push(m)}function c(h,u,d,p,v,g){const m=o(h,u,d,p,v,g);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):e.unshift(m)}function l(h,u){e.length>1&&e.sort(h||hv),n.length>1&&n.sort(u||Zh),s.length>1&&s.sort(u||Zh)}function f(){for(let h=t,u=i.length;h<u;h++){const d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:f,sort:l}}function uv(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new Jh,i.set(n,[o])):s>=r.length?(o=new Jh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function fv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new Ht};break;case"SpotLight":e={position:new N,direction:new N,color:new Ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Ht,groundColor:new Ht};break;case"RectAreaLight":e={color:new Ht,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function dv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let pv=0;function mv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function gv(i){const t=new fv,e=dv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new N);const s=new N,r=new _e,o=new _e;function a(l){let f=0,h=0,u=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,p=0,v=0,g=0,m=0,y=0,x=0,_=0,E=0,M=0,b=0;l.sort(mv);for(let w=0,S=l.length;w<S;w++){const R=l[w],I=R.color,F=R.intensity,H=R.distance,U=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)f+=I.r*F,h+=I.g*F,u+=I.b*F;else if(R.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(R.sh.coefficients[k],F);b++}else if(R.isDirectionalLight){const k=t.get(R);if(k.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const O=R.shadow,z=e.get(R);z.shadowIntensity=O.intensity,z.shadowBias=O.bias,z.shadowNormalBias=O.normalBias,z.shadowRadius=O.radius,z.shadowMapSize=O.mapSize,n.directionalShadow[d]=z,n.directionalShadowMap[d]=U,n.directionalShadowMatrix[d]=R.shadow.matrix,y++}n.directional[d]=k,d++}else if(R.isSpotLight){const k=t.get(R);k.position.setFromMatrixPosition(R.matrixWorld),k.color.copy(I).multiplyScalar(F),k.distance=H,k.coneCos=Math.cos(R.angle),k.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),k.decay=R.decay,n.spot[v]=k;const O=R.shadow;if(R.map&&(n.spotLightMap[E]=R.map,E++,O.updateMatrices(R),R.castShadow&&M++),n.spotLightMatrix[v]=O.matrix,R.castShadow){const z=e.get(R);z.shadowIntensity=O.intensity,z.shadowBias=O.bias,z.shadowNormalBias=O.normalBias,z.shadowRadius=O.radius,z.shadowMapSize=O.mapSize,n.spotShadow[v]=z,n.spotShadowMap[v]=U,_++}v++}else if(R.isRectAreaLight){const k=t.get(R);k.color.copy(I).multiplyScalar(F),k.halfWidth.set(R.width*.5,0,0),k.halfHeight.set(0,R.height*.5,0),n.rectArea[g]=k,g++}else if(R.isPointLight){const k=t.get(R);if(k.color.copy(R.color).multiplyScalar(R.intensity),k.distance=R.distance,k.decay=R.decay,R.castShadow){const O=R.shadow,z=e.get(R);z.shadowIntensity=O.intensity,z.shadowBias=O.bias,z.shadowNormalBias=O.normalBias,z.shadowRadius=O.radius,z.shadowMapSize=O.mapSize,z.shadowCameraNear=O.camera.near,z.shadowCameraFar=O.camera.far,n.pointShadow[p]=z,n.pointShadowMap[p]=U,n.pointShadowMatrix[p]=R.shadow.matrix,x++}n.point[p]=k,p++}else if(R.isHemisphereLight){const k=t.get(R);k.skyColor.copy(R.color).multiplyScalar(F),k.groundColor.copy(R.groundColor).multiplyScalar(F),n.hemi[m]=k,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ot.LTC_FLOAT_1,n.rectAreaLTC2=Ot.LTC_FLOAT_2):(n.rectAreaLTC1=Ot.LTC_HALF_1,n.rectAreaLTC2=Ot.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=h,n.ambient[2]=u;const A=n.hash;(A.directionalLength!==d||A.pointLength!==p||A.spotLength!==v||A.rectAreaLength!==g||A.hemiLength!==m||A.numDirectionalShadows!==y||A.numPointShadows!==x||A.numSpotShadows!==_||A.numSpotMaps!==E||A.numLightProbes!==b)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=_+E-M,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=b,A.directionalLength=d,A.pointLength=p,A.spotLength=v,A.rectAreaLength=g,A.hemiLength=m,A.numDirectionalShadows=y,A.numPointShadows=x,A.numSpotShadows=_,A.numSpotMaps=E,A.numLightProbes=b,n.version=pv++)}function c(l,f){let h=0,u=0,d=0,p=0,v=0;const g=f.matrixWorldInverse;for(let m=0,y=l.length;m<y;m++){const x=l[m];if(x.isDirectionalLight){const _=n.directional[h];_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),h++}else if(x.isSpotLight){const _=n.spot[d];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),d++}else if(x.isRectAreaLight){const _=n.rectArea[p];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(x.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),p++}else if(x.isPointLight){const _=n.point[u];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),u++}else if(x.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(g),v++}}}return{setup:a,setupView:c,state:n}}function $h(i){const t=new gv(i),e=[],n=[];function s(f){l.camera=f,e.length=0,n.length=0}function r(f){e.push(f)}function o(f){n.push(f)}function a(){t.setup(e)}function c(f){t.setupView(e,f)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function vv(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new $h(i),t.set(s,[a])):r>=o.length?(a=new $h(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const xv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_v=`uniform sampler2D shadow_pass;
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
}`;function yv(i,t,e){let n=new na;const s=new mt,r=new mt,o=new ze,a=new Wp({depthPacking:ud}),c=new qp,l={},f=e.maxTextureSize,h={[ki]:Mn,[Mn]:ki,[Ge]:Ge},u=new Se({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:xv,fragmentShader:_v}),d=u.clone();d.defines.HORIZONTAL_PASS=1;const p=new Me;p.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new ne(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mu;let m=this.type;this.render=function(M,b,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;const w=i.getRenderTarget(),S=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Ki),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const F=m!==Ii&&this.type===Ii,H=m===Ii&&this.type!==Ii;for(let U=0,k=M.length;U<k;U++){const O=M[U],z=O.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);const W=z.getFrameExtents();if(s.multiply(W),r.copy(z.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/W.x),s.x=r.x*W.x,z.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/W.y),s.y=r.y*W.y,z.mapSize.y=r.y)),z.map===null||F===!0||H===!0){const rt=this.type!==Ii?{minFilter:Yn,magFilter:Yn}:{};z.map!==null&&z.map.dispose(),z.map=new ns(s.x,s.y,rt),z.map.texture.name=O.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();const K=z.getViewportCount();for(let rt=0;rt<K;rt++){const vt=z.getViewport(rt);o.set(r.x*vt.x,r.y*vt.y,r.x*vt.z,r.y*vt.w),I.viewport(o),z.updateMatrices(O,rt),n=z.getFrustum(),_(b,A,z.camera,O,this.type)}z.isPointLightShadow!==!0&&this.type===Ii&&y(z,A),z.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(w,S,R)};function y(M,b){const A=t.update(v);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new ns(s.x,s.y)),u.uniforms.shadow_pass.value=M.map.texture,u.uniforms.resolution.value=M.mapSize,u.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(b,null,A,u,v,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(b,null,A,d,v,null)}function x(M,b,A,w){let S=null;const R=A.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(R!==void 0)S=R;else if(S=A.isPointLight===!0?c:a,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){const I=S.uuid,F=b.uuid;let H=l[I];H===void 0&&(H={},l[I]=H);let U=H[F];U===void 0&&(U=S.clone(),H[F]=U,b.addEventListener("dispose",E)),S=U}if(S.visible=b.visible,S.wireframe=b.wireframe,w===Ii?S.side=b.shadowSide!==null?b.shadowSide:b.side:S.side=b.shadowSide!==null?b.shadowSide:h[b.side],S.alphaMap=b.alphaMap,S.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,S.map=b.map,S.clipShadows=b.clipShadows,S.clippingPlanes=b.clippingPlanes,S.clipIntersection=b.clipIntersection,S.displacementMap=b.displacementMap,S.displacementScale=b.displacementScale,S.displacementBias=b.displacementBias,S.wireframeLinewidth=b.wireframeLinewidth,S.linewidth=b.linewidth,A.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const I=i.properties.get(S);I.light=A}return S}function _(M,b,A,w,S){if(M.visible===!1)return;if(M.layers.test(b.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&S===Ii)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,M.matrixWorld);const F=t.update(M),H=M.material;if(Array.isArray(H)){const U=F.groups;for(let k=0,O=U.length;k<O;k++){const z=U[k],W=H[z.materialIndex];if(W&&W.visible){const K=x(M,W,w,S);M.onBeforeShadow(i,M,b,A,F,K,z),i.renderBufferDirect(A,null,F,K,M,z),M.onAfterShadow(i,M,b,A,F,K,z)}}}else if(H.visible){const U=x(M,H,w,S);M.onBeforeShadow(i,M,b,A,F,U,null),i.renderBufferDirect(A,null,F,U,M,null),M.onAfterShadow(i,M,b,A,F,U,null)}}const I=M.children;for(let F=0,H=I.length;F<H;F++)_(I[F],b,A,w,S)}function E(M){M.target.removeEventListener("dispose",E);for(const A in l){const w=l[A],S=M.target.uuid;S in w&&(w[S].dispose(),delete w[S])}}}const Mv={[uc]:fc,[dc]:gc,[pc]:vc,[ir]:mc,[fc]:uc,[gc]:dc,[vc]:pc,[mc]:ir};function wv(i,t){function e(){let B=!1;const Mt=new ze;let yt=null;const kt=new ze(0,0,0,0);return{setMask:function(_t){yt!==_t&&!B&&(i.colorMask(_t,_t,_t,_t),yt=_t)},setLocked:function(_t){B=_t},setClear:function(_t,lt,xt,zt,re){re===!0&&(_t*=zt,lt*=zt,xt*=zt),Mt.set(_t,lt,xt,zt),kt.equals(Mt)===!1&&(i.clearColor(_t,lt,xt,zt),kt.copy(Mt))},reset:function(){B=!1,yt=null,kt.set(-1,0,0,0)}}}function n(){let B=!1,Mt=!1,yt=null,kt=null,_t=null;return{setReversed:function(lt){if(Mt!==lt){const xt=t.get("EXT_clip_control");lt?xt.clipControlEXT(xt.LOWER_LEFT_EXT,xt.ZERO_TO_ONE_EXT):xt.clipControlEXT(xt.LOWER_LEFT_EXT,xt.NEGATIVE_ONE_TO_ONE_EXT),Mt=lt;const zt=_t;_t=null,this.setClear(zt)}},getReversed:function(){return Mt},setTest:function(lt){lt?nt(i.DEPTH_TEST):dt(i.DEPTH_TEST)},setMask:function(lt){yt!==lt&&!B&&(i.depthMask(lt),yt=lt)},setFunc:function(lt){if(Mt&&(lt=Mv[lt]),kt!==lt){switch(lt){case uc:i.depthFunc(i.NEVER);break;case fc:i.depthFunc(i.ALWAYS);break;case dc:i.depthFunc(i.LESS);break;case ir:i.depthFunc(i.LEQUAL);break;case pc:i.depthFunc(i.EQUAL);break;case mc:i.depthFunc(i.GEQUAL);break;case gc:i.depthFunc(i.GREATER);break;case vc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}kt=lt}},setLocked:function(lt){B=lt},setClear:function(lt){_t!==lt&&(Mt&&(lt=1-lt),i.clearDepth(lt),_t=lt)},reset:function(){B=!1,yt=null,kt=null,_t=null,Mt=!1}}}function s(){let B=!1,Mt=null,yt=null,kt=null,_t=null,lt=null,xt=null,zt=null,re=null;return{setTest:function(te){B||(te?nt(i.STENCIL_TEST):dt(i.STENCIL_TEST))},setMask:function(te){Mt!==te&&!B&&(i.stencilMask(te),Mt=te)},setFunc:function(te,he,Ae){(yt!==te||kt!==he||_t!==Ae)&&(i.stencilFunc(te,he,Ae),yt=te,kt=he,_t=Ae)},setOp:function(te,he,Ae){(lt!==te||xt!==he||zt!==Ae)&&(i.stencilOp(te,he,Ae),lt=te,xt=he,zt=Ae)},setLocked:function(te){B=te},setClear:function(te){re!==te&&(i.clearStencil(te),re=te)},reset:function(){B=!1,Mt=null,yt=null,kt=null,_t=null,lt=null,xt=null,zt=null,re=null}}}const r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let f={},h={},u=new WeakMap,d=[],p=null,v=!1,g=null,m=null,y=null,x=null,_=null,E=null,M=null,b=new Ht(0,0,0),A=0,w=!1,S=null,R=null,I=null,F=null,H=null;const U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,O=0;const z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(z)[1]),k=O>=1):z.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),k=O>=2);let W=null,K={};const rt=i.getParameter(i.SCISSOR_BOX),vt=i.getParameter(i.VIEWPORT),Lt=new ze().fromArray(rt),It=new ze().fromArray(vt);function Wt(B,Mt,yt,kt){const _t=new Uint8Array(4),lt=i.createTexture();i.bindTexture(B,lt),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let xt=0;xt<yt;xt++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(Mt,0,i.RGBA,1,1,kt,0,i.RGBA,i.UNSIGNED_BYTE,_t):i.texImage2D(Mt+xt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_t);return lt}const et={};et[i.TEXTURE_2D]=Wt(i.TEXTURE_2D,i.TEXTURE_2D,1),et[i.TEXTURE_CUBE_MAP]=Wt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),et[i.TEXTURE_2D_ARRAY]=Wt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),et[i.TEXTURE_3D]=Wt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),nt(i.DEPTH_TEST),o.setFunc(ir),st(!1),Z(zl),nt(i.CULL_FACE),ut(Ki);function nt(B){f[B]!==!0&&(i.enable(B),f[B]=!0)}function dt(B){f[B]!==!1&&(i.disable(B),f[B]=!1)}function bt(B,Mt){return h[B]!==Mt?(i.bindFramebuffer(B,Mt),h[B]=Mt,B===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Mt),B===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Mt),!0):!1}function Dt(B,Mt){let yt=d,kt=!1;if(B){yt=u.get(Mt),yt===void 0&&(yt=[],u.set(Mt,yt));const _t=B.textures;if(yt.length!==_t.length||yt[0]!==i.COLOR_ATTACHMENT0){for(let lt=0,xt=_t.length;lt<xt;lt++)yt[lt]=i.COLOR_ATTACHMENT0+lt;yt.length=_t.length,kt=!0}}else yt[0]!==i.BACK&&(yt[0]=i.BACK,kt=!0);kt&&i.drawBuffers(yt)}function oe(B){return p!==B?(i.useProgram(B),p=B,!0):!1}const ve={[gs]:i.FUNC_ADD,[kf]:i.FUNC_SUBTRACT,[zf]:i.FUNC_REVERSE_SUBTRACT};ve[Of]=i.MIN,ve[Bf]=i.MAX;const D={[Hf]:i.ZERO,[Vf]:i.ONE,[Gf]:i.SRC_COLOR,[lc]:i.SRC_ALPHA,[Zf]:i.SRC_ALPHA_SATURATE,[Yf]:i.DST_COLOR,[qf]:i.DST_ALPHA,[Wf]:i.ONE_MINUS_SRC_COLOR,[hc]:i.ONE_MINUS_SRC_ALPHA,[jf]:i.ONE_MINUS_DST_COLOR,[Xf]:i.ONE_MINUS_DST_ALPHA,[Jf]:i.CONSTANT_COLOR,[$f]:i.ONE_MINUS_CONSTANT_COLOR,[Kf]:i.CONSTANT_ALPHA,[Qf]:i.ONE_MINUS_CONSTANT_ALPHA};function ut(B,Mt,yt,kt,_t,lt,xt,zt,re,te){if(B===Ki){v===!0&&(dt(i.BLEND),v=!1);return}if(v===!1&&(nt(i.BLEND),v=!0),B!==Ff){if(B!==g||te!==w){if((m!==gs||_!==gs)&&(i.blendEquation(i.FUNC_ADD),m=gs,_=gs),te)switch(B){case Ks:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case jn:i.blendFunc(i.ONE,i.ONE);break;case Ol:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Bl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Ks:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case jn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ol:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}y=null,x=null,E=null,M=null,b.set(0,0,0),A=0,g=B,w=te}return}_t=_t||Mt,lt=lt||yt,xt=xt||kt,(Mt!==m||_t!==_)&&(i.blendEquationSeparate(ve[Mt],ve[_t]),m=Mt,_=_t),(yt!==y||kt!==x||lt!==E||xt!==M)&&(i.blendFuncSeparate(D[yt],D[kt],D[lt],D[xt]),y=yt,x=kt,E=lt,M=xt),(zt.equals(b)===!1||re!==A)&&(i.blendColor(zt.r,zt.g,zt.b,re),b.copy(zt),A=re),g=B,w=!1}function at(B,Mt){B.side===Ge?dt(i.CULL_FACE):nt(i.CULL_FACE);let yt=B.side===Mn;Mt&&(yt=!yt),st(yt),B.blending===Ks&&B.transparent===!1?ut(Ki):ut(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);const kt=B.stencilWrite;a.setTest(kt),kt&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),ht(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?nt(i.SAMPLE_ALPHA_TO_COVERAGE):dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function st(B){S!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),S=B)}function Z(B){B!==Df?(nt(i.CULL_FACE),B!==R&&(B===zl?i.cullFace(i.BACK):B===Uf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):dt(i.CULL_FACE),R=B}function wt(B){B!==I&&(k&&i.lineWidth(B),I=B)}function ht(B,Mt,yt){B?(nt(i.POLYGON_OFFSET_FILL),(F!==Mt||H!==yt)&&(i.polygonOffset(Mt,yt),F=Mt,H=yt)):dt(i.POLYGON_OFFSET_FILL)}function Et(B){B?nt(i.SCISSOR_TEST):dt(i.SCISSOR_TEST)}function se(B){B===void 0&&(B=i.TEXTURE0+U-1),W!==B&&(i.activeTexture(B),W=B)}function Yt(B,Mt,yt){yt===void 0&&(W===null?yt=i.TEXTURE0+U-1:yt=W);let kt=K[yt];kt===void 0&&(kt={type:void 0,texture:void 0},K[yt]=kt),(kt.type!==B||kt.texture!==Mt)&&(W!==yt&&(i.activeTexture(yt),W=yt),i.bindTexture(B,Mt||et[B]),kt.type=B,kt.texture=Mt)}function P(){const B=K[W];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function T(){try{i.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function G(){try{i.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function tt(){try{i.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ft(){try{i.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Q(){try{i.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Pt(){try{i.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function gt(){try{i.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Nt(){try{i.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ut(){try{i.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function pt(){try{i.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Tt(B){Lt.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),Lt.copy(B))}function Ft(B){It.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),It.copy(B))}function Vt(B,Mt){let yt=l.get(Mt);yt===void 0&&(yt=new WeakMap,l.set(Mt,yt));let kt=yt.get(B);kt===void 0&&(kt=i.getUniformBlockIndex(Mt,B.name),yt.set(B,kt))}function At(B,Mt){const kt=l.get(Mt).get(B);c.get(Mt)!==kt&&(i.uniformBlockBinding(Mt,kt,B.__bindingPointIndex),c.set(Mt,kt))}function Kt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},W=null,K={},h={},u=new WeakMap,d=[],p=null,v=!1,g=null,m=null,y=null,x=null,_=null,E=null,M=null,b=new Ht(0,0,0),A=0,w=!1,S=null,R=null,I=null,F=null,H=null,Lt.set(0,0,i.canvas.width,i.canvas.height),It.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:nt,disable:dt,bindFramebuffer:bt,drawBuffers:Dt,useProgram:oe,setBlending:ut,setMaterial:at,setFlipSided:st,setCullFace:Z,setLineWidth:wt,setPolygonOffset:ht,setScissorTest:Et,activeTexture:se,bindTexture:Yt,unbindTexture:P,compressedTexImage2D:T,compressedTexImage3D:G,texImage2D:Ut,texImage3D:pt,updateUBOMapping:Vt,uniformBlockBinding:At,texStorage2D:gt,texStorage3D:Nt,texSubImage2D:tt,texSubImage3D:ft,compressedTexSubImage2D:Q,compressedTexSubImage3D:Pt,scissor:Tt,viewport:Ft,reset:Kt}}function Sv(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new mt,f=new WeakMap;let h;const u=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(P,T){return d?new OffscreenCanvas(P,T):Vo("canvas")}function v(P,T,G){let tt=1;const ft=Yt(P);if((ft.width>G||ft.height>G)&&(tt=G/Math.max(ft.width,ft.height)),tt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const Q=Math.floor(tt*ft.width),Pt=Math.floor(tt*ft.height);h===void 0&&(h=p(Q,Pt));const gt=T?p(Q,Pt):h;return gt.width=Q,gt.height=Pt,gt.getContext("2d").drawImage(P,0,0,Q,Pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+Q+"x"+Pt+")."),gt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),P;return P}function g(P){return P.generateMipmaps}function m(P){i.generateMipmap(P)}function y(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(P,T,G,tt,ft=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Q=T;if(T===i.RED&&(G===i.FLOAT&&(Q=i.R32F),G===i.HALF_FLOAT&&(Q=i.R16F),G===i.UNSIGNED_BYTE&&(Q=i.R8)),T===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.R8UI),G===i.UNSIGNED_SHORT&&(Q=i.R16UI),G===i.UNSIGNED_INT&&(Q=i.R32UI),G===i.BYTE&&(Q=i.R8I),G===i.SHORT&&(Q=i.R16I),G===i.INT&&(Q=i.R32I)),T===i.RG&&(G===i.FLOAT&&(Q=i.RG32F),G===i.HALF_FLOAT&&(Q=i.RG16F),G===i.UNSIGNED_BYTE&&(Q=i.RG8)),T===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.RG8UI),G===i.UNSIGNED_SHORT&&(Q=i.RG16UI),G===i.UNSIGNED_INT&&(Q=i.RG32UI),G===i.BYTE&&(Q=i.RG8I),G===i.SHORT&&(Q=i.RG16I),G===i.INT&&(Q=i.RG32I)),T===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),G===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),G===i.UNSIGNED_INT&&(Q=i.RGB32UI),G===i.BYTE&&(Q=i.RGB8I),G===i.SHORT&&(Q=i.RGB16I),G===i.INT&&(Q=i.RGB32I)),T===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),G===i.UNSIGNED_INT&&(Q=i.RGBA32UI),G===i.BYTE&&(Q=i.RGBA8I),G===i.SHORT&&(Q=i.RGBA16I),G===i.INT&&(Q=i.RGBA32I)),T===i.RGB&&(G===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),T===i.RGBA){const Pt=ft?Bo:be.getTransfer(tt);G===i.FLOAT&&(Q=i.RGBA32F),G===i.HALF_FLOAT&&(Q=i.RGBA16F),G===i.UNSIGNED_BYTE&&(Q=Pt===ke?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function _(P,T){let G;return P?T===null||T===es||T===Or?G=i.DEPTH24_STENCIL8:T===mi?G=i.DEPTH32F_STENCIL8:T===zr&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===es||T===Or?G=i.DEPTH_COMPONENT24:T===mi?G=i.DEPTH_COMPONENT32F:T===zr&&(G=i.DEPTH_COMPONENT16),G}function E(P,T){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==Yn&&P.minFilter!==Mi?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function M(P){const T=P.target;T.removeEventListener("dispose",M),A(T),T.isVideoTexture&&f.delete(T)}function b(P){const T=P.target;T.removeEventListener("dispose",b),S(T)}function A(P){const T=n.get(P);if(T.__webglInit===void 0)return;const G=P.source,tt=u.get(G);if(tt){const ft=tt[T.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&w(P),Object.keys(tt).length===0&&u.delete(G)}n.remove(P)}function w(P){const T=n.get(P);i.deleteTexture(T.__webglTexture);const G=P.source,tt=u.get(G);delete tt[T.__cacheKey],o.memory.textures--}function S(P){const T=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(T.__webglFramebuffer[tt]))for(let ft=0;ft<T.__webglFramebuffer[tt].length;ft++)i.deleteFramebuffer(T.__webglFramebuffer[tt][ft]);else i.deleteFramebuffer(T.__webglFramebuffer[tt]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[tt])}else{if(Array.isArray(T.__webglFramebuffer))for(let tt=0;tt<T.__webglFramebuffer.length;tt++)i.deleteFramebuffer(T.__webglFramebuffer[tt]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let tt=0;tt<T.__webglColorRenderbuffer.length;tt++)T.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[tt]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const G=P.textures;for(let tt=0,ft=G.length;tt<ft;tt++){const Q=n.get(G[tt]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),o.memory.textures--),n.remove(G[tt])}n.remove(P)}let R=0;function I(){R=0}function F(){const P=R;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),R+=1,P}function H(P){const T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function U(P,T){const G=n.get(P);if(P.isVideoTexture&&Et(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&G.__version!==P.version){const tt=P.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{et(G,P,T);return}}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+T)}function k(P,T){const G=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){et(G,P,T);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+T)}function O(P,T){const G=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){et(G,P,T);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+T)}function z(P,T){const G=n.get(P);if(P.version>0&&G.__version!==P.version){nt(G,P,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+T)}const W={[yc]:i.REPEAT,[ys]:i.CLAMP_TO_EDGE,[Mc]:i.MIRRORED_REPEAT},K={[Yn]:i.NEAREST,[ld]:i.NEAREST_MIPMAP_NEAREST,[Qr]:i.NEAREST_MIPMAP_LINEAR,[Mi]:i.LINEAR,[fa]:i.LINEAR_MIPMAP_NEAREST,[Ji]:i.LINEAR_MIPMAP_LINEAR},rt={[dd]:i.NEVER,[_d]:i.ALWAYS,[pd]:i.LESS,[Pu]:i.LEQUAL,[md]:i.EQUAL,[xd]:i.GEQUAL,[gd]:i.GREATER,[vd]:i.NOTEQUAL};function vt(P,T){if(T.type===mi&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Mi||T.magFilter===fa||T.magFilter===Qr||T.magFilter===Ji||T.minFilter===Mi||T.minFilter===fa||T.minFilter===Qr||T.minFilter===Ji)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,W[T.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,W[T.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,W[T.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,K[T.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,K[T.minFilter]),T.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,rt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Yn||T.minFilter!==Qr&&T.minFilter!==Ji||T.type===mi&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Lt(P,T){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",M));const tt=T.source;let ft=u.get(tt);ft===void 0&&(ft={},u.set(tt,ft));const Q=H(T);if(Q!==P.__cacheKey){ft[Q]===void 0&&(ft[Q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),ft[Q].usedTimes++;const Pt=ft[P.__cacheKey];Pt!==void 0&&(ft[P.__cacheKey].usedTimes--,Pt.usedTimes===0&&w(T)),P.__cacheKey=Q,P.__webglTexture=ft[Q].texture}return G}function It(P,T,G){return Math.floor(Math.floor(P/G)/T)}function Wt(P,T,G,tt){const Q=P.updateRanges;if(Q.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,G,tt,T.data);else{Q.sort((pt,Tt)=>pt.start-Tt.start);let Pt=0;for(let pt=1;pt<Q.length;pt++){const Tt=Q[Pt],Ft=Q[pt],Vt=Tt.start+Tt.count,At=It(Ft.start,T.width,4),Kt=It(Tt.start,T.width,4);Ft.start<=Vt+1&&At===Kt&&It(Ft.start+Ft.count-1,T.width,4)===At?Tt.count=Math.max(Tt.count,Ft.start+Ft.count-Tt.start):(++Pt,Q[Pt]=Ft)}Q.length=Pt+1;const gt=i.getParameter(i.UNPACK_ROW_LENGTH),Nt=i.getParameter(i.UNPACK_SKIP_PIXELS),Ut=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let pt=0,Tt=Q.length;pt<Tt;pt++){const Ft=Q[pt],Vt=Math.floor(Ft.start/4),At=Math.ceil(Ft.count/4),Kt=Vt%T.width,B=Math.floor(Vt/T.width),Mt=At,yt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Kt),i.pixelStorei(i.UNPACK_SKIP_ROWS,B),e.texSubImage2D(i.TEXTURE_2D,0,Kt,B,Mt,yt,G,tt,T.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,gt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Nt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ut)}}function et(P,T,G){let tt=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(tt=i.TEXTURE_3D);const ft=Lt(P,T),Q=T.source;e.bindTexture(tt,P.__webglTexture,i.TEXTURE0+G);const Pt=n.get(Q);if(Q.version!==Pt.__version||ft===!0){e.activeTexture(i.TEXTURE0+G);const gt=be.getPrimaries(be.workingColorSpace),Nt=T.colorSpace===Zi?null:be.getPrimaries(T.colorSpace),Ut=T.colorSpace===Zi||gt===Nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut);let pt=v(T.image,!1,s.maxTextureSize);pt=se(T,pt);const Tt=r.convert(T.format,T.colorSpace),Ft=r.convert(T.type);let Vt=x(T.internalFormat,Tt,Ft,T.colorSpace,T.isVideoTexture);vt(tt,T);let At;const Kt=T.mipmaps,B=T.isVideoTexture!==!0,Mt=Pt.__version===void 0||ft===!0,yt=Q.dataReady,kt=E(T,pt);if(T.isDepthTexture)Vt=_(T.format===Hr,T.type),Mt&&(B?e.texStorage2D(i.TEXTURE_2D,1,Vt,pt.width,pt.height):e.texImage2D(i.TEXTURE_2D,0,Vt,pt.width,pt.height,0,Tt,Ft,null));else if(T.isDataTexture)if(Kt.length>0){B&&Mt&&e.texStorage2D(i.TEXTURE_2D,kt,Vt,Kt[0].width,Kt[0].height);for(let _t=0,lt=Kt.length;_t<lt;_t++)At=Kt[_t],B?yt&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,At.width,At.height,Tt,Ft,At.data):e.texImage2D(i.TEXTURE_2D,_t,Vt,At.width,At.height,0,Tt,Ft,At.data);T.generateMipmaps=!1}else B?(Mt&&e.texStorage2D(i.TEXTURE_2D,kt,Vt,pt.width,pt.height),yt&&Wt(T,pt,Tt,Ft)):e.texImage2D(i.TEXTURE_2D,0,Vt,pt.width,pt.height,0,Tt,Ft,pt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){B&&Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,kt,Vt,Kt[0].width,Kt[0].height,pt.depth);for(let _t=0,lt=Kt.length;_t<lt;_t++)if(At=Kt[_t],T.format!==ni)if(Tt!==null)if(B){if(yt)if(T.layerUpdates.size>0){const xt=Ah(At.width,At.height,T.format,T.type);for(const zt of T.layerUpdates){const re=At.data.subarray(zt*xt/At.data.BYTES_PER_ELEMENT,(zt+1)*xt/At.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,zt,At.width,At.height,1,Tt,re)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,At.width,At.height,pt.depth,Tt,At.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_t,Vt,At.width,At.height,pt.depth,0,At.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?yt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,At.width,At.height,pt.depth,Tt,Ft,At.data):e.texImage3D(i.TEXTURE_2D_ARRAY,_t,Vt,At.width,At.height,pt.depth,0,Tt,Ft,At.data)}else{B&&Mt&&e.texStorage2D(i.TEXTURE_2D,kt,Vt,Kt[0].width,Kt[0].height);for(let _t=0,lt=Kt.length;_t<lt;_t++)At=Kt[_t],T.format!==ni?Tt!==null?B?yt&&e.compressedTexSubImage2D(i.TEXTURE_2D,_t,0,0,At.width,At.height,Tt,At.data):e.compressedTexImage2D(i.TEXTURE_2D,_t,Vt,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?yt&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,At.width,At.height,Tt,Ft,At.data):e.texImage2D(i.TEXTURE_2D,_t,Vt,At.width,At.height,0,Tt,Ft,At.data)}else if(T.isDataArrayTexture)if(B){if(Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,kt,Vt,pt.width,pt.height,pt.depth),yt)if(T.layerUpdates.size>0){const _t=Ah(pt.width,pt.height,T.format,T.type);for(const lt of T.layerUpdates){const xt=pt.data.subarray(lt*_t/pt.data.BYTES_PER_ELEMENT,(lt+1)*_t/pt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,lt,pt.width,pt.height,1,Tt,Ft,xt)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,pt.width,pt.height,pt.depth,Tt,Ft,pt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Vt,pt.width,pt.height,pt.depth,0,Tt,Ft,pt.data);else if(T.isData3DTexture)B?(Mt&&e.texStorage3D(i.TEXTURE_3D,kt,Vt,pt.width,pt.height,pt.depth),yt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,pt.width,pt.height,pt.depth,Tt,Ft,pt.data)):e.texImage3D(i.TEXTURE_3D,0,Vt,pt.width,pt.height,pt.depth,0,Tt,Ft,pt.data);else if(T.isFramebufferTexture){if(Mt)if(B)e.texStorage2D(i.TEXTURE_2D,kt,Vt,pt.width,pt.height);else{let _t=pt.width,lt=pt.height;for(let xt=0;xt<kt;xt++)e.texImage2D(i.TEXTURE_2D,xt,Vt,_t,lt,0,Tt,Ft,null),_t>>=1,lt>>=1}}else if(Kt.length>0){if(B&&Mt){const _t=Yt(Kt[0]);e.texStorage2D(i.TEXTURE_2D,kt,Vt,_t.width,_t.height)}for(let _t=0,lt=Kt.length;_t<lt;_t++)At=Kt[_t],B?yt&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,Tt,Ft,At):e.texImage2D(i.TEXTURE_2D,_t,Vt,Tt,Ft,At);T.generateMipmaps=!1}else if(B){if(Mt){const _t=Yt(pt);e.texStorage2D(i.TEXTURE_2D,kt,Vt,_t.width,_t.height)}yt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Tt,Ft,pt)}else e.texImage2D(i.TEXTURE_2D,0,Vt,Tt,Ft,pt);g(T)&&m(tt),Pt.__version=Q.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function nt(P,T,G){if(T.image.length!==6)return;const tt=Lt(P,T),ft=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+G);const Q=n.get(ft);if(ft.version!==Q.__version||tt===!0){e.activeTexture(i.TEXTURE0+G);const Pt=be.getPrimaries(be.workingColorSpace),gt=T.colorSpace===Zi?null:be.getPrimaries(T.colorSpace),Nt=T.colorSpace===Zi||Pt===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);const Ut=T.isCompressedTexture||T.image[0].isCompressedTexture,pt=T.image[0]&&T.image[0].isDataTexture,Tt=[];for(let lt=0;lt<6;lt++)!Ut&&!pt?Tt[lt]=v(T.image[lt],!0,s.maxCubemapSize):Tt[lt]=pt?T.image[lt].image:T.image[lt],Tt[lt]=se(T,Tt[lt]);const Ft=Tt[0],Vt=r.convert(T.format,T.colorSpace),At=r.convert(T.type),Kt=x(T.internalFormat,Vt,At,T.colorSpace),B=T.isVideoTexture!==!0,Mt=Q.__version===void 0||tt===!0,yt=ft.dataReady;let kt=E(T,Ft);vt(i.TEXTURE_CUBE_MAP,T);let _t;if(Ut){B&&Mt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,kt,Kt,Ft.width,Ft.height);for(let lt=0;lt<6;lt++){_t=Tt[lt].mipmaps;for(let xt=0;xt<_t.length;xt++){const zt=_t[xt];T.format!==ni?Vt!==null?B?yt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,xt,0,0,zt.width,zt.height,Vt,zt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,xt,Kt,zt.width,zt.height,0,zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,xt,0,0,zt.width,zt.height,Vt,At,zt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,xt,Kt,zt.width,zt.height,0,Vt,At,zt.data)}}}else{if(_t=T.mipmaps,B&&Mt){_t.length>0&&kt++;const lt=Yt(Tt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,kt,Kt,lt.width,lt.height)}for(let lt=0;lt<6;lt++)if(pt){B?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,Tt[lt].width,Tt[lt].height,Vt,At,Tt[lt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,Kt,Tt[lt].width,Tt[lt].height,0,Vt,At,Tt[lt].data);for(let xt=0;xt<_t.length;xt++){const re=_t[xt].image[lt].image;B?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,xt+1,0,0,re.width,re.height,Vt,At,re.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,xt+1,Kt,re.width,re.height,0,Vt,At,re.data)}}else{B?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,Vt,At,Tt[lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,Kt,Vt,At,Tt[lt]);for(let xt=0;xt<_t.length;xt++){const zt=_t[xt];B?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,xt+1,0,0,Vt,At,zt.image[lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,xt+1,Kt,Vt,At,zt.image[lt])}}}g(T)&&m(i.TEXTURE_CUBE_MAP),Q.__version=ft.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function dt(P,T,G,tt,ft,Q){const Pt=r.convert(G.format,G.colorSpace),gt=r.convert(G.type),Nt=x(G.internalFormat,Pt,gt,G.colorSpace),Ut=n.get(T),pt=n.get(G);if(pt.__renderTarget=T,!Ut.__hasExternalTextures){const Tt=Math.max(1,T.width>>Q),Ft=Math.max(1,T.height>>Q);ft===i.TEXTURE_3D||ft===i.TEXTURE_2D_ARRAY?e.texImage3D(ft,Q,Nt,Tt,Ft,T.depth,0,Pt,gt,null):e.texImage2D(ft,Q,Nt,Tt,Ft,0,Pt,gt,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),ht(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,ft,pt.__webglTexture,0,wt(T)):(ft===i.TEXTURE_2D||ft>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,ft,pt.__webglTexture,Q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function bt(P,T,G){if(i.bindRenderbuffer(i.RENDERBUFFER,P),T.depthBuffer){const tt=T.depthTexture,ft=tt&&tt.isDepthTexture?tt.type:null,Q=_(T.stencilBuffer,ft),Pt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=wt(T);ht(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,gt,Q,T.width,T.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,gt,Q,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Q,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pt,i.RENDERBUFFER,P)}else{const tt=T.textures;for(let ft=0;ft<tt.length;ft++){const Q=tt[ft],Pt=r.convert(Q.format,Q.colorSpace),gt=r.convert(Q.type),Nt=x(Q.internalFormat,Pt,gt,Q.colorSpace),Ut=wt(T);G&&ht(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ut,Nt,T.width,T.height):ht(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ut,Nt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Nt,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Dt(P,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const tt=n.get(T.depthTexture);tt.__renderTarget=T,(!tt.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),U(T.depthTexture,0);const ft=tt.__webglTexture,Q=wt(T);if(T.depthTexture.format===Br)ht(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ft,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ft,0);else if(T.depthTexture.format===Hr)ht(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ft,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ft,0);else throw new Error("Unknown depthTexture format")}function oe(P){const T=n.get(P),G=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){const tt=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),tt){const ft=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,tt.removeEventListener("dispose",ft)};tt.addEventListener("dispose",ft),T.__depthDisposeCallback=ft}T.__boundDepthTexture=tt}if(P.depthTexture&&!T.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");const tt=P.texture.mipmaps;tt&&tt.length>0?Dt(T.__webglFramebuffer[0],P):Dt(T.__webglFramebuffer,P)}else if(G){T.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[tt]),T.__webglDepthbuffer[tt]===void 0)T.__webglDepthbuffer[tt]=i.createRenderbuffer(),bt(T.__webglDepthbuffer[tt],P,!1);else{const ft=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=T.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,Q)}}else{const tt=P.texture.mipmaps;if(tt&&tt.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),bt(T.__webglDepthbuffer,P,!1);else{const ft=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,Q)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ve(P,T,G){const tt=n.get(P);T!==void 0&&dt(tt.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&oe(P)}function D(P){const T=P.texture,G=n.get(P),tt=n.get(T);P.addEventListener("dispose",b);const ft=P.textures,Q=P.isWebGLCubeRenderTarget===!0,Pt=ft.length>1;if(Pt||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=T.version,o.memory.textures++),Q){G.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer[gt]=[];for(let Nt=0;Nt<T.mipmaps.length;Nt++)G.__webglFramebuffer[gt][Nt]=i.createFramebuffer()}else G.__webglFramebuffer[gt]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer=[];for(let gt=0;gt<T.mipmaps.length;gt++)G.__webglFramebuffer[gt]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Pt)for(let gt=0,Nt=ft.length;gt<Nt;gt++){const Ut=n.get(ft[gt]);Ut.__webglTexture===void 0&&(Ut.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&ht(P)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let gt=0;gt<ft.length;gt++){const Nt=ft[gt];G.__webglColorRenderbuffer[gt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[gt]);const Ut=r.convert(Nt.format,Nt.colorSpace),pt=r.convert(Nt.type),Tt=x(Nt.internalFormat,Ut,pt,Nt.colorSpace,P.isXRRenderTarget===!0),Ft=wt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft,Tt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,G.__webglColorRenderbuffer[gt])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),bt(G.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),vt(i.TEXTURE_CUBE_MAP,T);for(let gt=0;gt<6;gt++)if(T.mipmaps&&T.mipmaps.length>0)for(let Nt=0;Nt<T.mipmaps.length;Nt++)dt(G.__webglFramebuffer[gt][Nt],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Nt);else dt(G.__webglFramebuffer[gt],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);g(T)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Pt){for(let gt=0,Nt=ft.length;gt<Nt;gt++){const Ut=ft[gt],pt=n.get(Ut);let Tt=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Tt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Tt,pt.__webglTexture),vt(Tt,Ut),dt(G.__webglFramebuffer,P,Ut,i.COLOR_ATTACHMENT0+gt,Tt,0),g(Ut)&&m(Tt)}e.unbindTexture()}else{let gt=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(gt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(gt,tt.__webglTexture),vt(gt,T),T.mipmaps&&T.mipmaps.length>0)for(let Nt=0;Nt<T.mipmaps.length;Nt++)dt(G.__webglFramebuffer[Nt],P,T,i.COLOR_ATTACHMENT0,gt,Nt);else dt(G.__webglFramebuffer,P,T,i.COLOR_ATTACHMENT0,gt,0);g(T)&&m(gt),e.unbindTexture()}P.depthBuffer&&oe(P)}function ut(P){const T=P.textures;for(let G=0,tt=T.length;G<tt;G++){const ft=T[G];if(g(ft)){const Q=y(P),Pt=n.get(ft).__webglTexture;e.bindTexture(Q,Pt),m(Q),e.unbindTexture()}}}const at=[],st=[];function Z(P){if(P.samples>0){if(ht(P)===!1){const T=P.textures,G=P.width,tt=P.height;let ft=i.COLOR_BUFFER_BIT;const Q=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=n.get(P),gt=T.length>1;if(gt)for(let Ut=0;Ut<T.length;Ut++)e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer);const Nt=P.texture.mipmaps;Nt&&Nt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let Ut=0;Ut<T.length;Ut++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ft|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ft|=i.STENCIL_BUFFER_BIT)),gt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[Ut]);const pt=n.get(T[Ut]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,pt,0)}i.blitFramebuffer(0,0,G,tt,0,0,G,tt,ft,i.NEAREST),c===!0&&(at.length=0,st.length=0,at.push(i.COLOR_ATTACHMENT0+Ut),P.depthBuffer&&P.resolveDepthBuffer===!1&&(at.push(Q),st.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,st)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,at))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),gt)for(let Ut=0;Ut<T.length;Ut++){e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[Ut]);const pt=n.get(T[Ut]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.TEXTURE_2D,pt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){const T=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function wt(P){return Math.min(s.maxSamples,P.samples)}function ht(P){const T=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Et(P){const T=o.render.frame;f.get(P)!==T&&(f.set(P,T),P.update())}function se(P,T){const G=P.colorSpace,tt=P.format,ft=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==or&&G!==Zi&&(be.getTransfer(G)===ke?(tt!==ni||ft!==Si)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),T}function Yt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=I,this.setTexture2D=U,this.setTexture2DArray=k,this.setTexture3D=O,this.setTextureCube=z,this.rebindTextures=ve,this.setupRenderTarget=D,this.updateRenderTargetMipmap=ut,this.updateMultisampleRenderTarget=Z,this.setupDepthRenderbuffer=oe,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=ht}function bv(i,t){function e(n,s=Zi){let r;const o=be.getTransfer(s);if(n===Si)return i.UNSIGNED_BYTE;if(n===pl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ml)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Eu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Tu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Su)return i.BYTE;if(n===bu)return i.SHORT;if(n===zr)return i.UNSIGNED_SHORT;if(n===dl)return i.INT;if(n===es)return i.UNSIGNED_INT;if(n===mi)return i.FLOAT;if(n===Zr)return i.HALF_FLOAT;if(n===Au)return i.ALPHA;if(n===Cu)return i.RGB;if(n===ni)return i.RGBA;if(n===Br)return i.DEPTH_COMPONENT;if(n===Hr)return i.DEPTH_STENCIL;if(n===gl)return i.RED;if(n===vl)return i.RED_INTEGER;if(n===Ru)return i.RG;if(n===xl)return i.RG_INTEGER;if(n===_l)return i.RGBA_INTEGER;if(n===Io||n===Do||n===Uo||n===No)if(o===ke)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Io)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Do)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===No)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Io)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Do)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Uo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===No)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wc||n===Sc||n===bc||n===Ec)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===wc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Sc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===bc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ec)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Tc||n===Ac||n===Cc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Tc||n===Ac)return o===ke?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Cc)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Rc||n===Pc||n===Lc||n===Ic||n===Dc||n===Uc||n===Nc||n===Fc||n===kc||n===zc||n===Oc||n===Bc||n===Hc||n===Vc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Rc)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Pc)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Lc)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ic)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Dc)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Uc)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Nc)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fc)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===kc)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===zc)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Oc)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Bc)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Hc)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Vc)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Gc||n===Wc||n===qc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Gc)return o===ke?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===qc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Xc||n===Yc||n===jc||n===Zc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Xc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Yc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===jc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Or?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Ev=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Tv=`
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

}`;class Av{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Gu(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Se({vertexShader:Ev,fragmentShader:Tv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ne(new sn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Cv extends hr{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,f=null,h=null,u=null,d=null,p=null;const v=typeof XRWebGLBinding<"u",g=new Av,m={},y=e.getContextAttributes();let x=null,_=null;const E=[],M=[],b=new mt;let A=null;const w=new Un;w.viewport=new ze;const S=new Un;S.viewport=new ze;const R=[w,S],I=new jp;let F=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let nt=E[et];return nt===void 0&&(nt=new Da,E[et]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(et){let nt=E[et];return nt===void 0&&(nt=new Da,E[et]=nt),nt.getGripSpace()},this.getHand=function(et){let nt=E[et];return nt===void 0&&(nt=new Da,E[et]=nt),nt.getHandSpace()};function U(et){const nt=M.indexOf(et.inputSource);if(nt===-1)return;const dt=E[nt];dt!==void 0&&(dt.update(et.inputSource,et.frame,l||o),dt.dispatchEvent({type:et.type,data:et.inputSource}))}function k(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",O);for(let et=0;et<E.length;et++){const nt=M[et];nt!==null&&(M[et]=null,E[et].disconnect(nt))}F=null,H=null,g.reset();for(const et in m)delete m[et];t.setRenderTarget(x),d=null,u=null,h=null,s=null,_=null,Wt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){r=et,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){a=et,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(et){l=et},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(et){if(s=et,s!==null){if(x=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",k),s.addEventListener("inputsourceschange",O),y.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(b),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let dt=null,bt=null,Dt=null;y.depth&&(Dt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,dt=y.stencil?Hr:Br,bt=y.stencil?Or:es);const oe={colorFormat:e.RGBA8,depthFormat:Dt,scaleFactor:r};h=this.getBinding(),u=h.createProjectionLayer(oe),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),_=new ns(u.textureWidth,u.textureHeight,{format:ni,type:Si,depthTexture:new El(u.textureWidth,u.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,dt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const dt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,dt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new ns(d.framebufferWidth,d.framebufferHeight,{format:ni,type:Si,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Wt.setContext(s),Wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function O(et){for(let nt=0;nt<et.removed.length;nt++){const dt=et.removed[nt],bt=M.indexOf(dt);bt>=0&&(M[bt]=null,E[bt].disconnect(dt))}for(let nt=0;nt<et.added.length;nt++){const dt=et.added[nt];let bt=M.indexOf(dt);if(bt===-1){for(let oe=0;oe<E.length;oe++)if(oe>=M.length){M.push(dt),bt=oe;break}else if(M[oe]===null){M[oe]=dt,bt=oe;break}if(bt===-1)break}const Dt=E[bt];Dt&&Dt.connect(dt)}}const z=new N,W=new N;function K(et,nt,dt){z.setFromMatrixPosition(nt.matrixWorld),W.setFromMatrixPosition(dt.matrixWorld);const bt=z.distanceTo(W),Dt=nt.projectionMatrix.elements,oe=dt.projectionMatrix.elements,ve=Dt[14]/(Dt[10]-1),D=Dt[14]/(Dt[10]+1),ut=(Dt[9]+1)/Dt[5],at=(Dt[9]-1)/Dt[5],st=(Dt[8]-1)/Dt[0],Z=(oe[8]+1)/oe[0],wt=ve*st,ht=ve*Z,Et=bt/(-st+Z),se=Et*-st;if(nt.matrixWorld.decompose(et.position,et.quaternion,et.scale),et.translateX(se),et.translateZ(Et),et.matrixWorld.compose(et.position,et.quaternion,et.scale),et.matrixWorldInverse.copy(et.matrixWorld).invert(),Dt[10]===-1)et.projectionMatrix.copy(nt.projectionMatrix),et.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{const Yt=ve+Et,P=D+Et,T=wt-se,G=ht+(bt-se),tt=ut*D/P*Yt,ft=at*D/P*Yt;et.projectionMatrix.makePerspective(T,G,tt,ft,Yt,P),et.projectionMatrixInverse.copy(et.projectionMatrix).invert()}}function rt(et,nt){nt===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(nt.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(s===null)return;let nt=et.near,dt=et.far;g.texture!==null&&(g.depthNear>0&&(nt=g.depthNear),g.depthFar>0&&(dt=g.depthFar)),I.near=S.near=w.near=nt,I.far=S.far=w.far=dt,(F!==I.near||H!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),F=I.near,H=I.far),I.layers.mask=et.layers.mask|6,w.layers.mask=I.layers.mask&3,S.layers.mask=I.layers.mask&5;const bt=et.parent,Dt=I.cameras;rt(I,bt);for(let oe=0;oe<Dt.length;oe++)rt(Dt[oe],bt);Dt.length===2?K(I,w,S):I.projectionMatrix.copy(w.projectionMatrix),vt(et,I,bt)};function vt(et,nt,dt){dt===null?et.matrix.copy(nt.matrixWorld):(et.matrix.copy(dt.matrixWorld),et.matrix.invert(),et.matrix.multiply(nt.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(nt.projectionMatrix),et.projectionMatrixInverse.copy(nt.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=Vr*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(et){c=et,u!==null&&(u.fixedFoveation=et),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=et)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(et){return m[et]};let Lt=null;function It(et,nt){if(f=nt.getViewerPose(l||o),p=nt,f!==null){const dt=f.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let bt=!1;dt.length!==I.cameras.length&&(I.cameras.length=0,bt=!0);for(let D=0;D<dt.length;D++){const ut=dt[D];let at=null;if(d!==null)at=d.getViewport(ut);else{const Z=h.getViewSubImage(u,ut);at=Z.viewport,D===0&&(t.setRenderTargetTextures(_,Z.colorTexture,Z.depthStencilTexture),t.setRenderTarget(_))}let st=R[D];st===void 0&&(st=new Un,st.layers.enable(D),st.viewport=new ze,R[D]=st),st.matrix.fromArray(ut.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(ut.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(at.x,at.y,at.width,at.height),D===0&&(I.matrix.copy(st.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),bt===!0&&I.cameras.push(st)}const Dt=s.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=n.getBinding();const D=h.getDepthInformation(dt[0]);D&&D.isValid&&D.texture&&g.init(D,s.renderState)}if(Dt&&Dt.includes("camera-access")&&v){t.state.unbindTexture(),h=n.getBinding();for(let D=0;D<dt.length;D++){const ut=dt[D].camera;if(ut){let at=m[ut];at||(at=new Gu,m[ut]=at);const st=h.getCameraImage(ut);at.sourceTexture=st}}}}for(let dt=0;dt<E.length;dt++){const bt=M[dt],Dt=E[dt];bt!==null&&Dt!==void 0&&Dt.update(bt,nt,l||o)}Lt&&Lt(et,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),p=null}const Wt=new nf;Wt.setAnimationLoop(It),this.setAnimationLoop=function(et){Lt=et},this.dispose=function(){}}}const hs=new bn,Rv=new _e;function Pv(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Fu(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,y,x,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),h(g,m)):m.isMeshPhongMaterial?(r(g,m),f(g,m)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&d(g,m,_)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,y,x):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Mn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Mn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const y=t.get(m),x=y.envMap,_=y.envMapRotation;x&&(g.envMap.value=x,hs.copy(_),hs.x*=-1,hs.y*=-1,hs.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(hs.y*=-1,hs.z*=-1),g.envMapRotation.value.setFromMatrix4(Rv.makeRotationFromEuler(hs)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,y,x){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=x*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function f(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,y){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Mn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){const y=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Lv(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,x){const _=x.program;n.uniformBlockBinding(y,_)}function l(y,x){let _=s[y.id];_===void 0&&(p(y),_=f(y),s[y.id]=_,y.addEventListener("dispose",g));const E=x.program;n.updateUBOMapping(y,E);const M=t.render.frame;r[y.id]!==M&&(u(y),r[y.id]=M)}function f(y){const x=h();y.__bindingPointIndex=x;const _=i.createBuffer(),E=y.__size,M=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,E,M),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,_),_}function h(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){const x=s[y.id],_=y.uniforms,E=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let M=0,b=_.length;M<b;M++){const A=Array.isArray(_[M])?_[M]:[_[M]];for(let w=0,S=A.length;w<S;w++){const R=A[w];if(d(R,M,w,E)===!0){const I=R.__offset,F=Array.isArray(R.value)?R.value:[R.value];let H=0;for(let U=0;U<F.length;U++){const k=F[U],O=v(k);typeof k=="number"||typeof k=="boolean"?(R.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,I+H,R.__data)):k.isMatrix3?(R.__data[0]=k.elements[0],R.__data[1]=k.elements[1],R.__data[2]=k.elements[2],R.__data[3]=0,R.__data[4]=k.elements[3],R.__data[5]=k.elements[4],R.__data[6]=k.elements[5],R.__data[7]=0,R.__data[8]=k.elements[6],R.__data[9]=k.elements[7],R.__data[10]=k.elements[8],R.__data[11]=0):(k.toArray(R.__data,H),H+=O.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,x,_,E){const M=y.value,b=x+"_"+_;if(E[b]===void 0)return typeof M=="number"||typeof M=="boolean"?E[b]=M:E[b]=M.clone(),!0;{const A=E[b];if(typeof M=="number"||typeof M=="boolean"){if(A!==M)return E[b]=M,!0}else if(A.equals(M)===!1)return A.copy(M),!0}return!1}function p(y){const x=y.uniforms;let _=0;const E=16;for(let b=0,A=x.length;b<A;b++){const w=Array.isArray(x[b])?x[b]:[x[b]];for(let S=0,R=w.length;S<R;S++){const I=w[S],F=Array.isArray(I.value)?I.value:[I.value];for(let H=0,U=F.length;H<U;H++){const k=F[H],O=v(k),z=_%E,W=z%O.boundary,K=z+W;_+=W,K!==0&&E-K<O.storage&&(_+=E-K),I.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=_,_+=O.storage}}}const M=_%E;return M>0&&(_+=E-M),y.__size=_,y.__cache={},this}function v(y){const x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function g(y){const x=y.target;x.removeEventListener("dispose",g);const _=o.indexOf(x.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function m(){for(const y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}class Iv{constructor(t={}){const{canvas:e=Fd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const p=new Uint32Array(4),v=new Int32Array(4);let g=null,m=null;const y=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let E=!1;this._outputColorSpace=Wn;let M=0,b=0,A=null,w=-1,S=null;const R=new ze,I=new ze;let F=null;const H=new Ht(0);let U=0,k=e.width,O=e.height,z=1,W=null,K=null;const rt=new ze(0,0,k,O),vt=new ze(0,0,k,O);let Lt=!1;const It=new na;let Wt=!1,et=!1;const nt=new _e,dt=new N,bt=new ze,Dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let oe=!1;function ve(){return A===null?z:1}let D=n;function ut(C,V){return e.getContext(C,V)}try{const C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${fl}`),e.addEventListener("webglcontextlost",yt,!1),e.addEventListener("webglcontextrestored",kt,!1),e.addEventListener("webglcontextcreationerror",_t,!1),D===null){const V="webgl2";if(D=ut(V,C),D===null)throw ut(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let at,st,Z,wt,ht,Et,se,Yt,P,T,G,tt,ft,Q,Pt,gt,Nt,Ut,pt,Tt,Ft,Vt,At,Kt;function B(){at=new Vg(D),at.init(),Vt=new bv(D,at),st=new Ng(D,at,t,Vt),Z=new wv(D,at),st.reversedDepthBuffer&&u&&Z.buffers.depth.setReversed(!0),wt=new qg(D),ht=new lv,Et=new Sv(D,at,Z,ht,st,Vt,wt),se=new kg(_),Yt=new Hg(_),P=new $p(D),At=new Dg(D,P),T=new Gg(D,P,wt,At),G=new Yg(D,T,P,wt),pt=new Xg(D,st,Et),gt=new Fg(ht),tt=new cv(_,se,Yt,at,st,At,gt),ft=new Pv(_,ht),Q=new uv,Pt=new vv(at),Ut=new Ig(_,se,Yt,Z,G,d,c),Nt=new yv(_,G,st),Kt=new Lv(D,wt,st,Z),Tt=new Ug(D,at,wt),Ft=new Wg(D,at,wt),wt.programs=tt.programs,_.capabilities=st,_.extensions=at,_.properties=ht,_.renderLists=Q,_.shadowMap=Nt,_.state=Z,_.info=wt}B();const Mt=new Cv(_,D);this.xr=Mt,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const C=at.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=at.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(C){C!==void 0&&(z=C,this.setSize(k,O,!1))},this.getSize=function(C){return C.set(k,O)},this.setSize=function(C,V,$=!0){if(Mt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=C,O=V,e.width=Math.floor(C*z),e.height=Math.floor(V*z),$===!0&&(e.style.width=C+"px",e.style.height=V+"px"),this.setViewport(0,0,C,V)},this.getDrawingBufferSize=function(C){return C.set(k*z,O*z).floor()},this.setDrawingBufferSize=function(C,V,$){k=C,O=V,z=$,e.width=Math.floor(C*$),e.height=Math.floor(V*$),this.setViewport(0,0,C,V)},this.getCurrentViewport=function(C){return C.copy(R)},this.getViewport=function(C){return C.copy(rt)},this.setViewport=function(C,V,$,J){C.isVector4?rt.set(C.x,C.y,C.z,C.w):rt.set(C,V,$,J),Z.viewport(R.copy(rt).multiplyScalar(z).round())},this.getScissor=function(C){return C.copy(vt)},this.setScissor=function(C,V,$,J){C.isVector4?vt.set(C.x,C.y,C.z,C.w):vt.set(C,V,$,J),Z.scissor(I.copy(vt).multiplyScalar(z).round())},this.getScissorTest=function(){return Lt},this.setScissorTest=function(C){Z.setScissorTest(Lt=C)},this.setOpaqueSort=function(C){W=C},this.setTransparentSort=function(C){K=C},this.getClearColor=function(C){return C.copy(Ut.getClearColor())},this.setClearColor=function(){Ut.setClearColor(...arguments)},this.getClearAlpha=function(){return Ut.getClearAlpha()},this.setClearAlpha=function(){Ut.setClearAlpha(...arguments)},this.clear=function(C=!0,V=!0,$=!0){let J=0;if(C){let q=!1;if(A!==null){const St=A.texture.format;q=St===_l||St===xl||St===vl}if(q){const St=A.texture.type,Ct=St===Si||St===es||St===zr||St===Or||St===pl||St===ml,Bt=Ut.getClearColor(),Rt=Ut.getClearAlpha(),ee=Bt.r,ae=Bt.g,Qt=Bt.b;Ct?(p[0]=ee,p[1]=ae,p[2]=Qt,p[3]=Rt,D.clearBufferuiv(D.COLOR,0,p)):(v[0]=ee,v[1]=ae,v[2]=Qt,v[3]=Rt,D.clearBufferiv(D.COLOR,0,v))}else J|=D.COLOR_BUFFER_BIT}V&&(J|=D.DEPTH_BUFFER_BIT),$&&(J|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",yt,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),Ut.dispose(),Q.dispose(),Pt.dispose(),ht.dispose(),se.dispose(),Yt.dispose(),G.dispose(),At.dispose(),Kt.dispose(),tt.dispose(),Mt.dispose(),Mt.removeEventListener("sessionstart",Ae),Mt.removeEventListener("sessionend",Jn),ue.stop()};function yt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function kt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const C=wt.autoReset,V=Nt.enabled,$=Nt.autoUpdate,J=Nt.needsUpdate,q=Nt.type;B(),wt.autoReset=C,Nt.enabled=V,Nt.autoUpdate=$,Nt.needsUpdate=J,Nt.type=q}function _t(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function lt(C){const V=C.target;V.removeEventListener("dispose",lt),xt(V)}function xt(C){zt(C),ht.remove(C)}function zt(C){const V=ht.get(C).programs;V!==void 0&&(V.forEach(function($){tt.releaseProgram($)}),C.isShaderMaterial&&tt.releaseShaderCache(C))}this.renderBufferDirect=function(C,V,$,J,q,St){V===null&&(V=Dt);const Ct=q.isMesh&&q.matrixWorld.determinant()<0,Bt=Fe(C,V,$,J,q);Z.setMaterial(J,Ct);let Rt=$.index,ee=1;if(J.wireframe===!0){if(Rt=T.getWireframeAttribute($),Rt===void 0)return;ee=2}const ae=$.drawRange,Qt=$.attributes.position;let fe=ae.start*ee,Ie=(ae.start+ae.count)*ee;St!==null&&(fe=Math.max(fe,St.start*ee),Ie=Math.min(Ie,(St.start+St.count)*ee)),Rt!==null?(fe=Math.max(fe,0),Ie=Math.min(Ie,Rt.count)):Qt!=null&&(fe=Math.max(fe,0),Ie=Math.min(Ie,Qt.count));const ye=Ie-fe;if(ye<0||ye===1/0)return;At.setup(q,J,Bt,$,Rt);let Ue,Re=Tt;if(Rt!==null&&(Ue=P.get(Rt),Re=Ft,Re.setIndex(Ue)),q.isMesh)J.wireframe===!0?(Z.setLineWidth(J.wireframeLinewidth*ve()),Re.setMode(D.LINES)):Re.setMode(D.TRIANGLES);else if(q.isLine){let jt=J.linewidth;jt===void 0&&(jt=1),Z.setLineWidth(jt*ve()),q.isLineSegments?Re.setMode(D.LINES):q.isLineLoop?Re.setMode(D.LINE_LOOP):Re.setMode(D.LINE_STRIP)}else q.isPoints?Re.setMode(D.POINTS):q.isSprite&&Re.setMode(D.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)Gr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Re.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(at.get("WEBGL_multi_draw"))Re.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const jt=q._multiDrawStarts,Be=q._multiDrawCounts,xe=q._multiDrawCount,fn=Rt?P.get(Rt).bytesPerElement:1,En=ht.get(J).currentProgram.getUniforms();for(let He=0;He<xe;He++)En.setValue(D,"_gl_DrawID",He),Re.render(jt[He]/fn,Be[He])}else if(q.isInstancedMesh)Re.renderInstances(fe,ye,q.count);else if($.isInstancedBufferGeometry){const jt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Be=Math.min($.instanceCount,jt);Re.renderInstances(fe,ye,Be)}else Re.render(fe,ye)};function re(C,V,$){C.transparent===!0&&C.side===Ge&&C.forceSinglePass===!1?(C.side=Mn,C.needsUpdate=!0,we(C,V,$),C.side=ki,C.needsUpdate=!0,we(C,V,$),C.side=Ge):we(C,V,$)}this.compile=function(C,V,$=null){$===null&&($=C),m=Pt.get($),m.init(V),x.push(m),$.traverseVisible(function(q){q.isLight&&q.layers.test(V.layers)&&(m.pushLight(q),q.castShadow&&m.pushShadow(q))}),C!==$&&C.traverseVisible(function(q){q.isLight&&q.layers.test(V.layers)&&(m.pushLight(q),q.castShadow&&m.pushShadow(q))}),m.setupLights();const J=new Set;return C.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const St=q.material;if(St)if(Array.isArray(St))for(let Ct=0;Ct<St.length;Ct++){const Bt=St[Ct];re(Bt,$,q),J.add(Bt)}else re(St,$,q),J.add(St)}),m=x.pop(),J},this.compileAsync=function(C,V,$=null){const J=this.compile(C,V,$);return new Promise(q=>{function St(){if(J.forEach(function(Ct){ht.get(Ct).currentProgram.isReady()&&J.delete(Ct)}),J.size===0){q(C);return}setTimeout(St,10)}at.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let te=null;function he(C){te&&te(C)}function Ae(){ue.stop()}function Jn(){ue.start()}const ue=new nf;ue.setAnimationLoop(he),typeof self<"u"&&ue.setContext(self),this.setAnimationLoop=function(C){te=C,Mt.setAnimationLoop(C),C===null?ue.stop():ue.start()},Mt.addEventListener("sessionstart",Ae),Mt.addEventListener("sessionend",Jn),this.render=function(C,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),Mt.enabled===!0&&Mt.isPresenting===!0&&(Mt.cameraAutoUpdate===!0&&Mt.updateCamera(V),V=Mt.getCamera()),C.isScene===!0&&C.onBeforeRender(_,C,V,A),m=Pt.get(C,x.length),m.init(V),x.push(m),nt.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),It.setFromProjectionMatrix(nt,wi,V.reversedDepth),et=this.localClippingEnabled,Wt=gt.init(this.clippingPlanes,et),g=Q.get(C,y.length),g.init(),y.push(g),Mt.enabled===!0&&Mt.isPresenting===!0){const St=_.xr.getDepthSensingMesh();St!==null&&X(St,V,-1/0,_.sortObjects)}X(C,V,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(W,K),oe=Mt.enabled===!1||Mt.isPresenting===!1||Mt.hasDepthSensing()===!1,oe&&Ut.addToRenderList(g,C),this.info.render.frame++,Wt===!0&&gt.beginShadows();const $=m.state.shadowsArray;Nt.render($,C,V),Wt===!0&&gt.endShadows(),this.info.autoReset===!0&&this.info.reset();const J=g.opaque,q=g.transmissive;if(m.setupLights(),V.isArrayCamera){const St=V.cameras;if(q.length>0)for(let Ct=0,Bt=St.length;Ct<Bt;Ct++){const Rt=St[Ct];Gt(J,q,C,Rt)}oe&&Ut.render(C);for(let Ct=0,Bt=St.length;Ct<Bt;Ct++){const Rt=St[Ct];ot(g,C,Rt,Rt.viewport)}}else q.length>0&&Gt(J,q,C,V),oe&&Ut.render(C),ot(g,C,V);A!==null&&b===0&&(Et.updateMultisampleRenderTarget(A),Et.updateRenderTargetMipmap(A)),C.isScene===!0&&C.onAfterRender(_,C,V),At.resetDefaultState(),w=-1,S=null,x.pop(),x.length>0?(m=x[x.length-1],Wt===!0&&gt.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function X(C,V,$,J){if(C.visible===!1)return;if(C.layers.test(V.layers)){if(C.isGroup)$=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(V);else if(C.isLight)m.pushLight(C),C.castShadow&&m.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||It.intersectsSprite(C)){J&&bt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(nt);const Ct=G.update(C),Bt=C.material;Bt.visible&&g.push(C,Ct,Bt,$,bt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||It.intersectsObject(C))){const Ct=G.update(C),Bt=C.material;if(J&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),bt.copy(C.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),bt.copy(Ct.boundingSphere.center)),bt.applyMatrix4(C.matrixWorld).applyMatrix4(nt)),Array.isArray(Bt)){const Rt=Ct.groups;for(let ee=0,ae=Rt.length;ee<ae;ee++){const Qt=Rt[ee],fe=Bt[Qt.materialIndex];fe&&fe.visible&&g.push(C,Ct,fe,$,bt.z,Qt)}}else Bt.visible&&g.push(C,Ct,Bt,$,bt.z,null)}}const St=C.children;for(let Ct=0,Bt=St.length;Ct<Bt;Ct++)X(St[Ct],V,$,J)}function ot(C,V,$,J){const q=C.opaque,St=C.transmissive,Ct=C.transparent;m.setupLightsView($),Wt===!0&&gt.setGlobalState(_.clippingPlanes,$),J&&Z.viewport(R.copy(J)),q.length>0&&$t(q,V,$),St.length>0&&$t(St,V,$),Ct.length>0&&$t(Ct,V,$),Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),Z.setPolygonOffset(!1)}function Gt(C,V,$,J){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[J.id]===void 0&&(m.state.transmissionRenderTarget[J.id]=new ns(1,1,{generateMipmaps:!0,type:at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float")?Zr:Si,minFilter:Ji,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:be.workingColorSpace}));const St=m.state.transmissionRenderTarget[J.id],Ct=J.viewport||R;St.setSize(Ct.z*_.transmissionResolutionScale,Ct.w*_.transmissionResolutionScale);const Bt=_.getRenderTarget(),Rt=_.getActiveCubeFace(),ee=_.getActiveMipmapLevel();_.setRenderTarget(St),_.getClearColor(H),U=_.getClearAlpha(),U<1&&_.setClearColor(16777215,.5),_.clear(),oe&&Ut.render($);const ae=_.toneMapping;_.toneMapping=Qi;const Qt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),m.setupLightsView(J),Wt===!0&&gt.setGlobalState(_.clippingPlanes,J),$t(C,$,J),Et.updateMultisampleRenderTarget(St),Et.updateRenderTargetMipmap(St),at.has("WEBGL_multisampled_render_to_texture")===!1){let fe=!1;for(let Ie=0,ye=V.length;Ie<ye;Ie++){const Ue=V[Ie],Re=Ue.object,jt=Ue.geometry,Be=Ue.material,xe=Ue.group;if(Be.side===Ge&&Re.layers.test(J.layers)){const fn=Be.side;Be.side=Mn,Be.needsUpdate=!0,ie(Re,$,J,jt,Be,xe),Be.side=fn,Be.needsUpdate=!0,fe=!0}}fe===!0&&(Et.updateMultisampleRenderTarget(St),Et.updateRenderTargetMipmap(St))}_.setRenderTarget(Bt,Rt,ee),_.setClearColor(H,U),Qt!==void 0&&(J.viewport=Qt),_.toneMapping=ae}function $t(C,V,$){const J=V.isScene===!0?V.overrideMaterial:null;for(let q=0,St=C.length;q<St;q++){const Ct=C[q],Bt=Ct.object,Rt=Ct.geometry,ee=Ct.group;let ae=Ct.material;ae.allowOverride===!0&&J!==null&&(ae=J),Bt.layers.test($.layers)&&ie(Bt,V,$,Rt,ae,ee)}}function ie(C,V,$,J,q,St){C.onBeforeRender(_,V,$,J,q,St),C.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),q.onBeforeRender(_,V,$,J,C,St),q.transparent===!0&&q.side===Ge&&q.forceSinglePass===!1?(q.side=Mn,q.needsUpdate=!0,_.renderBufferDirect($,V,J,q,C,St),q.side=ki,q.needsUpdate=!0,_.renderBufferDirect($,V,J,q,C,St),q.side=Ge):_.renderBufferDirect($,V,J,q,C,St),C.onAfterRender(_,V,$,J,q,St)}function we(C,V,$){V.isScene!==!0&&(V=Dt);const J=ht.get(C),q=m.state.lights,St=m.state.shadowsArray,Ct=q.state.version,Bt=tt.getParameters(C,q.state,St,V,$),Rt=tt.getProgramCacheKey(Bt);let ee=J.programs;J.environment=C.isMeshStandardMaterial?V.environment:null,J.fog=V.fog,J.envMap=(C.isMeshStandardMaterial?Yt:se).get(C.envMap||J.environment),J.envMapRotation=J.environment!==null&&C.envMap===null?V.environmentRotation:C.envMapRotation,ee===void 0&&(C.addEventListener("dispose",lt),ee=new Map,J.programs=ee);let ae=ee.get(Rt);if(ae!==void 0){if(J.currentProgram===ae&&J.lightsStateVersion===Ct)return Ce(C,Bt),ae}else Bt.uniforms=tt.getUniforms(C),C.onBeforeCompile(Bt,_),ae=tt.acquireProgram(Bt,Rt),ee.set(Rt,ae),J.uniforms=Bt.uniforms;const Qt=J.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Qt.clippingPlanes=gt.uniform),Ce(C,Bt),J.needsLights=Je(C),J.lightsStateVersion=Ct,J.needsLights&&(Qt.ambientLightColor.value=q.state.ambient,Qt.lightProbe.value=q.state.probe,Qt.directionalLights.value=q.state.directional,Qt.directionalLightShadows.value=q.state.directionalShadow,Qt.spotLights.value=q.state.spot,Qt.spotLightShadows.value=q.state.spotShadow,Qt.rectAreaLights.value=q.state.rectArea,Qt.ltc_1.value=q.state.rectAreaLTC1,Qt.ltc_2.value=q.state.rectAreaLTC2,Qt.pointLights.value=q.state.point,Qt.pointLightShadows.value=q.state.pointShadow,Qt.hemisphereLights.value=q.state.hemi,Qt.directionalShadowMap.value=q.state.directionalShadowMap,Qt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Qt.spotShadowMap.value=q.state.spotShadowMap,Qt.spotLightMatrix.value=q.state.spotLightMatrix,Qt.spotLightMap.value=q.state.spotLightMap,Qt.pointShadowMap.value=q.state.pointShadowMap,Qt.pointShadowMatrix.value=q.state.pointShadowMatrix),J.currentProgram=ae,J.uniformsList=null,ae}function Ze(C){if(C.uniformsList===null){const V=C.currentProgram.getUniforms();C.uniformsList=Fo.seqWithValue(V.seq,C.uniforms)}return C.uniformsList}function Ce(C,V){const $=ht.get(C);$.outputColorSpace=V.outputColorSpace,$.batching=V.batching,$.batchingColor=V.batchingColor,$.instancing=V.instancing,$.instancingColor=V.instancingColor,$.instancingMorph=V.instancingMorph,$.skinning=V.skinning,$.morphTargets=V.morphTargets,$.morphNormals=V.morphNormals,$.morphColors=V.morphColors,$.morphTargetsCount=V.morphTargetsCount,$.numClippingPlanes=V.numClippingPlanes,$.numIntersection=V.numClipIntersection,$.vertexAlphas=V.vertexAlphas,$.vertexTangents=V.vertexTangents,$.toneMapping=V.toneMapping}function Fe(C,V,$,J,q){V.isScene!==!0&&(V=Dt),Et.resetTextureUnits();const St=V.fog,Ct=J.isMeshStandardMaterial?V.environment:null,Bt=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:or,Rt=(J.isMeshStandardMaterial?Yt:se).get(J.envMap||Ct),ee=J.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,ae=!!$.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Qt=!!$.morphAttributes.position,fe=!!$.morphAttributes.normal,Ie=!!$.morphAttributes.color;let ye=Qi;J.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(ye=_.toneMapping);const Ue=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Re=Ue!==void 0?Ue.length:0,jt=ht.get(J),Be=m.state.lights;if(Wt===!0&&(et===!0||C!==S)){const Y=C===S&&J.id===w;gt.setState(J,C,Y)}let xe=!1;J.version===jt.__version?(jt.needsLights&&jt.lightsStateVersion!==Be.state.version||jt.outputColorSpace!==Bt||q.isBatchedMesh&&jt.batching===!1||!q.isBatchedMesh&&jt.batching===!0||q.isBatchedMesh&&jt.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&jt.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&jt.instancing===!1||!q.isInstancedMesh&&jt.instancing===!0||q.isSkinnedMesh&&jt.skinning===!1||!q.isSkinnedMesh&&jt.skinning===!0||q.isInstancedMesh&&jt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&jt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&jt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&jt.instancingMorph===!1&&q.morphTexture!==null||jt.envMap!==Rt||J.fog===!0&&jt.fog!==St||jt.numClippingPlanes!==void 0&&(jt.numClippingPlanes!==gt.numPlanes||jt.numIntersection!==gt.numIntersection)||jt.vertexAlphas!==ee||jt.vertexTangents!==ae||jt.morphTargets!==Qt||jt.morphNormals!==fe||jt.morphColors!==Ie||jt.toneMapping!==ye||jt.morphTargetsCount!==Re)&&(xe=!0):(xe=!0,jt.__version=J.version);let fn=jt.currentProgram;xe===!0&&(fn=we(J,V,q));let En=!1,He=!1,Tn=!1;const Ve=fn.getUniforms(),mn=jt.uniforms;if(Z.useProgram(fn.program)&&(En=!0,He=!0,Tn=!0),J.id!==w&&(w=J.id,He=!0),En||S!==C){Z.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Ve.setValue(D,"projectionMatrix",C.projectionMatrix),Ve.setValue(D,"viewMatrix",C.matrixWorldInverse);const ct=Ve.map.cameraPosition;ct!==void 0&&ct.setValue(D,dt.setFromMatrixPosition(C.matrixWorld)),st.logarithmicDepthBuffer&&Ve.setValue(D,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Ve.setValue(D,"isOrthographic",C.isOrthographicCamera===!0),S!==C&&(S=C,He=!0,Tn=!0)}if(q.isSkinnedMesh){Ve.setOptional(D,q,"bindMatrix"),Ve.setOptional(D,q,"bindMatrixInverse");const Y=q.skeleton;Y&&(Y.boneTexture===null&&Y.computeBoneTexture(),Ve.setValue(D,"boneTexture",Y.boneTexture,Et))}q.isBatchedMesh&&(Ve.setOptional(D,q,"batchingTexture"),Ve.setValue(D,"batchingTexture",q._matricesTexture,Et),Ve.setOptional(D,q,"batchingIdTexture"),Ve.setValue(D,"batchingIdTexture",q._indirectTexture,Et),Ve.setOptional(D,q,"batchingColorTexture"),q._colorsTexture!==null&&Ve.setValue(D,"batchingColorTexture",q._colorsTexture,Et));const L=$.morphAttributes;if((L.position!==void 0||L.normal!==void 0||L.color!==void 0)&&pt.update(q,$,fn),(He||jt.receiveShadow!==q.receiveShadow)&&(jt.receiveShadow=q.receiveShadow,Ve.setValue(D,"receiveShadow",q.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(mn.envMap.value=Rt,mn.flipEnvMap.value=Rt.isCubeTexture&&Rt.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&V.environment!==null&&(mn.envMapIntensity.value=V.environmentIntensity),He&&(Ve.setValue(D,"toneMappingExposure",_.toneMappingExposure),jt.needsLights&&Pe(mn,Tn),St&&J.fog===!0&&ft.refreshFogUniforms(mn,St),ft.refreshMaterialUniforms(mn,J,z,O,m.state.transmissionRenderTarget[C.id]),Fo.upload(D,Ze(jt),mn,Et)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Fo.upload(D,Ze(jt),mn,Et),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Ve.setValue(D,"center",q.center),Ve.setValue(D,"modelViewMatrix",q.modelViewMatrix),Ve.setValue(D,"normalMatrix",q.normalMatrix),Ve.setValue(D,"modelMatrix",q.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){const Y=J.uniformsGroups;for(let ct=0,qt=Y.length;ct<qt;ct++){const pe=Y[ct];Kt.update(pe,fn),Kt.bind(pe,fn)}}return fn}function Pe(C,V){C.ambientLightColor.needsUpdate=V,C.lightProbe.needsUpdate=V,C.directionalLights.needsUpdate=V,C.directionalLightShadows.needsUpdate=V,C.pointLights.needsUpdate=V,C.pointLightShadows.needsUpdate=V,C.spotLights.needsUpdate=V,C.spotLightShadows.needsUpdate=V,C.rectAreaLights.needsUpdate=V,C.hemisphereLights.needsUpdate=V}function Je(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(C,V,$){const J=ht.get(C);J.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),ht.get(C.texture).__webglTexture=V,ht.get(C.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:$,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,V){const $=ht.get(C);$.__webglFramebuffer=V,$.__useDefaultFramebuffer=V===void 0};const In=D.createFramebuffer();this.setRenderTarget=function(C,V=0,$=0){A=C,M=V,b=$;let J=!0,q=null,St=!1,Ct=!1;if(C){const Rt=ht.get(C);if(Rt.__useDefaultFramebuffer!==void 0)Z.bindFramebuffer(D.FRAMEBUFFER,null),J=!1;else if(Rt.__webglFramebuffer===void 0)Et.setupRenderTarget(C);else if(Rt.__hasExternalTextures)Et.rebindTextures(C,ht.get(C.texture).__webglTexture,ht.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Qt=C.depthTexture;if(Rt.__boundDepthTexture!==Qt){if(Qt!==null&&ht.has(Qt)&&(C.width!==Qt.image.width||C.height!==Qt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Et.setupDepthRenderbuffer(C)}}const ee=C.texture;(ee.isData3DTexture||ee.isDataArrayTexture||ee.isCompressedArrayTexture)&&(Ct=!0);const ae=ht.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(ae[V])?q=ae[V][$]:q=ae[V],St=!0):C.samples>0&&Et.useMultisampledRTT(C)===!1?q=ht.get(C).__webglMultisampledFramebuffer:Array.isArray(ae)?q=ae[$]:q=ae,R.copy(C.viewport),I.copy(C.scissor),F=C.scissorTest}else R.copy(rt).multiplyScalar(z).floor(),I.copy(vt).multiplyScalar(z).floor(),F=Lt;if($!==0&&(q=In),Z.bindFramebuffer(D.FRAMEBUFFER,q)&&J&&Z.drawBuffers(C,q),Z.viewport(R),Z.scissor(I),Z.setScissorTest(F),St){const Rt=ht.get(C.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+V,Rt.__webglTexture,$)}else if(Ct){const Rt=V;for(let ee=0;ee<C.textures.length;ee++){const ae=ht.get(C.textures[ee]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+ee,ae.__webglTexture,$,Rt)}}else if(C!==null&&$!==0){const Rt=ht.get(C.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Rt.__webglTexture,$)}w=-1},this.readRenderTargetPixels=function(C,V,$,J,q,St,Ct,Bt=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=ht.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ct!==void 0&&(Rt=Rt[Ct]),Rt){Z.bindFramebuffer(D.FRAMEBUFFER,Rt);try{const ee=C.textures[Bt],ae=ee.format,Qt=ee.type;if(!st.textureFormatReadable(ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!st.textureTypeReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=C.width-J&&$>=0&&$<=C.height-q&&(C.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Bt),D.readPixels(V,$,J,q,Vt.convert(ae),Vt.convert(Qt),St))}finally{const ee=A!==null?ht.get(A).__webglFramebuffer:null;Z.bindFramebuffer(D.FRAMEBUFFER,ee)}}},this.readRenderTargetPixelsAsync=async function(C,V,$,J,q,St,Ct,Bt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=ht.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ct!==void 0&&(Rt=Rt[Ct]),Rt)if(V>=0&&V<=C.width-J&&$>=0&&$<=C.height-q){Z.bindFramebuffer(D.FRAMEBUFFER,Rt);const ee=C.textures[Bt],ae=ee.format,Qt=ee.type;if(!st.textureFormatReadable(ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!st.textureTypeReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const fe=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,fe),D.bufferData(D.PIXEL_PACK_BUFFER,St.byteLength,D.STREAM_READ),C.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Bt),D.readPixels(V,$,J,q,Vt.convert(ae),Vt.convert(Qt),0);const Ie=A!==null?ht.get(A).__webglFramebuffer:null;Z.bindFramebuffer(D.FRAMEBUFFER,Ie);const ye=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await kd(D,ye,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,fe),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,St),D.deleteBuffer(fe),D.deleteSync(ye),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,V=null,$=0){const J=Math.pow(2,-$),q=Math.floor(C.image.width*J),St=Math.floor(C.image.height*J),Ct=V!==null?V.x:0,Bt=V!==null?V.y:0;Et.setTexture2D(C,0),D.copyTexSubImage2D(D.TEXTURE_2D,$,0,0,Ct,Bt,q,St),Z.unbindTexture()};const Le=D.createFramebuffer(),en=D.createFramebuffer();this.copyTextureToTexture=function(C,V,$=null,J=null,q=0,St=null){St===null&&(q!==0?(Gr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),St=q,q=0):St=0);let Ct,Bt,Rt,ee,ae,Qt,fe,Ie,ye;const Ue=C.isCompressedTexture?C.mipmaps[St]:C.image;if($!==null)Ct=$.max.x-$.min.x,Bt=$.max.y-$.min.y,Rt=$.isBox3?$.max.z-$.min.z:1,ee=$.min.x,ae=$.min.y,Qt=$.isBox3?$.min.z:0;else{const L=Math.pow(2,-q);Ct=Math.floor(Ue.width*L),Bt=Math.floor(Ue.height*L),C.isDataArrayTexture?Rt=Ue.depth:C.isData3DTexture?Rt=Math.floor(Ue.depth*L):Rt=1,ee=0,ae=0,Qt=0}J!==null?(fe=J.x,Ie=J.y,ye=J.z):(fe=0,Ie=0,ye=0);const Re=Vt.convert(V.format),jt=Vt.convert(V.type);let Be;V.isData3DTexture?(Et.setTexture3D(V,0),Be=D.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Et.setTexture2DArray(V,0),Be=D.TEXTURE_2D_ARRAY):(Et.setTexture2D(V,0),Be=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,V.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,V.unpackAlignment);const xe=D.getParameter(D.UNPACK_ROW_LENGTH),fn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),En=D.getParameter(D.UNPACK_SKIP_PIXELS),He=D.getParameter(D.UNPACK_SKIP_ROWS),Tn=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Ue.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ue.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,ee),D.pixelStorei(D.UNPACK_SKIP_ROWS,ae),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Qt);const Ve=C.isDataArrayTexture||C.isData3DTexture,mn=V.isDataArrayTexture||V.isData3DTexture;if(C.isDepthTexture){const L=ht.get(C),Y=ht.get(V),ct=ht.get(L.__renderTarget),qt=ht.get(Y.__renderTarget);Z.bindFramebuffer(D.READ_FRAMEBUFFER,ct.__webglFramebuffer),Z.bindFramebuffer(D.DRAW_FRAMEBUFFER,qt.__webglFramebuffer);for(let pe=0;pe<Rt;pe++)Ve&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ht.get(C).__webglTexture,q,Qt+pe),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ht.get(V).__webglTexture,St,ye+pe)),D.blitFramebuffer(ee,ae,Ct,Bt,fe,Ie,Ct,Bt,D.DEPTH_BUFFER_BIT,D.NEAREST);Z.bindFramebuffer(D.READ_FRAMEBUFFER,null),Z.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(q!==0||C.isRenderTargetTexture||ht.has(C)){const L=ht.get(C),Y=ht.get(V);Z.bindFramebuffer(D.READ_FRAMEBUFFER,Le),Z.bindFramebuffer(D.DRAW_FRAMEBUFFER,en);for(let ct=0;ct<Rt;ct++)Ve?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,L.__webglTexture,q,Qt+ct):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,L.__webglTexture,q),mn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Y.__webglTexture,St,ye+ct):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Y.__webglTexture,St),q!==0?D.blitFramebuffer(ee,ae,Ct,Bt,fe,Ie,Ct,Bt,D.COLOR_BUFFER_BIT,D.NEAREST):mn?D.copyTexSubImage3D(Be,St,fe,Ie,ye+ct,ee,ae,Ct,Bt):D.copyTexSubImage2D(Be,St,fe,Ie,ee,ae,Ct,Bt);Z.bindFramebuffer(D.READ_FRAMEBUFFER,null),Z.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else mn?C.isDataTexture||C.isData3DTexture?D.texSubImage3D(Be,St,fe,Ie,ye,Ct,Bt,Rt,Re,jt,Ue.data):V.isCompressedArrayTexture?D.compressedTexSubImage3D(Be,St,fe,Ie,ye,Ct,Bt,Rt,Re,Ue.data):D.texSubImage3D(Be,St,fe,Ie,ye,Ct,Bt,Rt,Re,jt,Ue):C.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,St,fe,Ie,Ct,Bt,Re,jt,Ue.data):C.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,St,fe,Ie,Ue.width,Ue.height,Re,Ue.data):D.texSubImage2D(D.TEXTURE_2D,St,fe,Ie,Ct,Bt,Re,jt,Ue);D.pixelStorei(D.UNPACK_ROW_LENGTH,xe),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,fn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,En),D.pixelStorei(D.UNPACK_SKIP_ROWS,He),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Tn),St===0&&V.generateMipmaps&&D.generateMipmap(Be),Z.unbindTexture()},this.initRenderTarget=function(C){ht.get(C).__webglFramebuffer===void 0&&Et.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Et.setTextureCube(C,0):C.isData3DTexture?Et.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Et.setTexture2DArray(C,0):Et.setTexture2D(C,0),Z.unbindTexture()},this.resetState=function(){M=0,b=0,A=null,Z.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=be._getDrawingBufferColorSpace(t),e.unpackColorSpace=be._getUnpackColorSpace()}}const Dv=[["feed",.93,.25,6.4,2.3],["watch",1.5,1.6,2.7,1.4],["comb",2.05,1,9.8,1.85],["ruffle",.71,.36,8.1,1.12],["sing",1.07,.65,19.5,1.65]],Uv=[["sniff",1.55,1.17,3.95,2.3],["watch",1.73,1.45,3.1,1.48],["wash",1.76,.95,8.1,1.28],["shake",.81,.26,14.8,1.25]],Kh=i=>Xt.clamp(i,0,1),Ro=i=>Xt.smoothstep(i,0,1);class cf{constructor(t,e){this.bird=t,this.random=e,this.options=t?Dv:Uv,this.next=1+e()*1.6}bird;random;last=new N;arrived=!1;speed=0;calm=0;cooldown={};lastAct="quiet";options;age=0;duration=1;eventSent=!1;time=0;next;started=0;phase="quiet";u=0;weight=0;alert=0;toward=0;side=1;focus=.4;distance=99;step(t,e,n,s,r){if(s<=0)return;this.time+=s;const o=t.position;this.distance=o.distanceTo(e);const a=this.arrived?this.last.distanceTo(o)/s:0;this.arrived=!0,this.last.copy(o),this.speed=Xt.damp(this.speed,Math.min(a,4),6.4,s),this.calm=this.speed>.13?0:this.calm+s;const l=Ro(((this.bird?4.25:5.1)-this.distance)/2.35)*(.12+.88*(1-Ro((this.calm-.85)/4)))*(.62+.38*Kh(this.speed*1.35));this.alert=Xt.damp(this.alert,l,l>this.alert?5.2:1.18,s);const f=o.x-e.x,h=o.z-e.z,u=Math.atan2(-h,f)-n;if(this.toward=Xt.damp(this.toward,Math.sin(u),4,s),this.age+=s,this.phase!=="quiet"&&this.age>=this.duration&&(this.lastAct=this.phase,this.cooldown[this.phase]=this.time+this.options.find(p=>p[0]===this.phase)[3],this.phase="quiet",this.next=this.time+.87+this.random()**1.2*(this.bird?2.7:3.9)),this.phase==="quiet"&&this.time>=this.next){let p=0;const v=this.options.filter(([g,,,,m])=>(this.cooldown[g]??0)>this.time||this.lastAct===g||this.alert>.42&&g!=="watch"?!1:(p+=m,!0));if(this.next=this.time+.54,p){let g=this.random()*p;const[m,y,x]=v.find(_=>(g-=_[4])<=0)??v[0];this.phase=m,this.age=0,this.duration=y+this.random()*x,this.side=this.random()<.5?-1:1,this.focus=.39+this.random()*.61,this.eventSent=!1,this.started=this.time}}this.u=this.phase==="quiet"?0:Kh(this.age/this.duration);const d=this.phase==="feed"?.435:this.phase==="shake"?.25:.295;this.weight=Ro(this.u/d)*Ro((1-this.u)/d),this.u>.22&&!this.eventSent&&(this.eventSent=!0,this.phase==="ruffle"&&r("flutter"),this.phase==="sing"&&r("call"),this.phase==="shake"&&r("powder"))}}function Ne(i=93271){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}const{sin:Ya,cos:Qh,abs:Yo,hypot:Ws,PI:ko}=Math,xs=N,Xn=i=>Xt.smoothstep(i,0,1),qs=(i,t,e)=>Math.min(i,t)-e*.25*Math.max(1-Yo(i-t)/e,0)**2,Xs=[[-.394,.155,.156,.001,.5],[-.374,.094,.249,.081,.52],[-.314,.044,.322,.145,.52],[-.217,.019,.371,.179,.51],[-.136,.023,.379,.173,.5],[-.045,.034,.366,.147,.5],[.018,.045,.361,.126,.51],[.099,.059,.382,.127,.47],[.157,.093,.428,.113,.51],[.192,.154,.445,.105,.54],[.213,.195,.461,.112,.55],[.265,.229,.467,.117,.47],[.319,.236,.438,.104,.44],[.369,.242,.394,.079,.38],[.412,.261,.349,.052,.43],[.431,.294,.298,.002,.5]];function lf(i){const t=Xs.length-1;let e=0;for(;e<t-1&&Xs[e+1][0]<i;)e++;const[n,s,r,o]=[Xs[Math.max(0,e-1)],Xs[e],Xs[e+1],Xs[Math.min(e+2,t)]],a=r[0]-s[0],c=Xt.clamp((i-s[0])/a,0,1),l=p=>Xt.lerp(s[p],r[p],Xn(c))+c*(1-c)*a*((1-c)*(r[p]-n[p])/(r[0]-n[0])-c*(o[p]-s[p])/(o[0]-s[0])),f=l(1),h=l(2),u=l(3),d=Xt.lerp(f,h,l(4));return(p,v)=>{const g=Math.max(.001,p<d?d-f:h-d),m=Yo(v),y=Math.max(.002,u)*(1-.13*Xn((d-p)/g)),x=.011*Math.exp(-(((i-.258)/.07)**2+((p-.304)/.061)**2));let _=(Ws((p-d)/g,v/(y+x))-1)*Math.min(y,g);_=Math.max(_,i-.431,-.394-i);const E=Ws((i+.169-(.156-p)*.38)*.82,(p-.148)*.78,(m-.112)*1.33)-.114;_=qs(_,E,.046);const M=A=>{const w=(i+(A?.126:-.199))/(A?.139:.09);return(Ws(w,(p-.027+.006*w)/.034,(m-(A?.126:.061))/(A?.052:.035))-1)*.039},b=Ws(i-.145+.042*Xn((p-.05)/.12),Math.max(0,.041-p,p-.158),m-.066)-.043-.024*Xn((p-.04)/.095);return _=qs(qs(_,b,.027),M(!1),.019),_=qs(_,M(!0),.021),_=qs(_,Ws((i+.383)*.84,(p-.131)*1.15,v)-.062,.025),_=qs(_,Ws((i-.377)*.83,p-.292,(m-.034)*1.18)-.046,.023),Math.max(_,-.004-p)}}function*Nv(){const o=new Float32Array(312936),a=new Int32Array(312936).fill(-1),c=new xs(-.48,-.024,-.225);for(let w=0;w<104;w++){yield;const S=lf(c.x+w*.009);for(let R=0;R<51;R++)for(let I=0;I<59;I++)o[R*6136+I*104+w]=S(c.y+I*.009,c.z+R*.009)}const l=[],f=[],h=[1,104,6136],u=[0,1,104,105,6136,6137,6240,6241];for(let w=0;w<50;w++)for(let S=0;S<58;S++)for(let R=0;R<103;R++){R===0&&S%16===0&&(yield);const I=w*6136+S*104+R;let F=0;for(let W=0;W<8;W++)o[I+u[W]]<0&&(F|=1<<W);if(!F||F===255)continue;let H=0,U=0,k=0,O=0;for(let W=0;W<8;W++)for(let K=0;K<3;K++){const rt=1<<K;if(W&rt)continue;const vt=I+u[W],Lt=o[vt],It=o[vt+h[K]];if(Lt<0==It<0)continue;const Wt=Lt/(Lt-It);H+=(W&1)+(K===0?Wt:0),U+=(W>>1&1)+(K===1?Wt:0),k+=(W>>2)+(K===2?Wt:0),O++}const z=a[I]=l.length/3;l.push(c.x+(R+H/O)*.009,c.y+(S+U/O)*.009,c.z+(w+k/O)*.009);for(let W=0;W<3;W++){if(o[I]<0==o[I+h[W]]<0)continue;const K=h[(W+1)%3],rt=h[(W+2)%3],vt=a[I-K],Lt=a[I-K-rt],It=a[I-rt];Math.min(vt,Lt,It)<0||(o[I]<0?f.push(z,vt,Lt,z,Lt,It):f.push(z,It,Lt,z,Lt,vt))}}const d=new Me;d.setAttribute("position",new Jt(l,3)),d.setIndex(f),d.computeVertexNormals();const p=[],v=Ne(4312),g=new xs,m=new xs,y=new Ht(9148851),x=new Ht(15921123),_=new Ht(10195072),E=[],M=[],b=[];for(let w=0;w<l.length/3;w++){w%256===0&&(yield),g.fromBufferAttribute(d.attributes.position,w),m.fromBufferAttribute(d.attributes.normal,w);const{x:S,y:R,z:I}=g,F=Math.sign(I),H=Xn((.055-Yo(S+.038+.28*(R-.1)))/.055)*Xn((Yo(I)-.093)*20)*Xn((.24-R)*8),U=Math.exp(-(((S-.319)/.055)**2+((R-.365)/.038)**2)),k=y.clone().lerp(x,.37+.6*Xn(R*3.3+.24*m.y)+.19*m.y).lerp(_,.36*U+.15*Xn((R-.31)*18)+.36*H).multiplyScalar((.975+.05*v())*(1-.31*H));if(p.push(k.r,k.g,k.b),R<.032||v()>.38||U>.39)continue;const O=new xs(-.84,.19*Math.sin(8*S)-.58-.22*S,F*.22);O.addScaledVector(m,-O.dot(m)).normalize();const z=new xs().crossVectors(O,m).multiplyScalar(.0012+v()*.0017),W=.004+.008*v(),K=g.clone().addScaledVector(O,W).addScaledVector(m,.0012+.22*W);for(const rt of[g.clone().sub(z),g.clone().add(z),K]){E.push(rt.x,rt.y,rt.z),b.push(m.x,m.y,m.z);const vt=rt===K?1.06:.949;M.push(k.r*vt,k.g*vt,k.b*vt)}}d.setAttribute("color",new Jt(p,3));const A=new Me;for(const[w,S]of Object.entries({position:E,normal:b,color:M}))A.setAttribute(w,new Jt(S,3));return[d,A]}function Fv(i){const t=[],e=[],n=[],r=new Ht(10845043),o=new Ht(11581376),a=new Ht(1647159);for(let l=0;l<=32;l++)for(let f=0;f<28;f++){const h=l/32,u=f/28*2*ko,d=Ya(u),p=15e-5+.046*(.48+.55*Ya(ko*h))*Math.pow(1-h**4,.64),v=Xn((Qh(u)-.3)*1.8)*Xn(h*5)*Xn((1-h)*6);t.push(.52*p*Qh(u)-v*p*.61-.015*Ya(h*ko),.311*h,d*p);const g=o.clone().lerp(new Ht(15853529),.55+.4*d).lerp(r,v*.83).lerp(a,Xn((h-.686+.05*d*i)*5.6)*(.987-.31*v));if(e.push(g.r,g.g,g.b),l<32){const m=l*28+f,y=l*28+(f+1)%28;n.push(m,m+28,y,y,m+28,y+28)}}const c=new Me;return c.setAttribute("position",new Jt(t,3)),c.setAttribute("color",new Jt(e,3)),c.setIndex(n),c.computeVertexNormals(),c}function kv(i,t=!1){const e=new Ni({vertexColors:!0,side:Ge}),n=new De,s={value:new mt};e.onBeforeCompile=b=>{b.uniforms.skull={value:n.matrix},b.uniforms.flank=s,b.vertexShader=`uniform mat4 skull; uniform vec2 flank;
`+b.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
    float lift=smoothstep(.09,.23,position.y);
    float neck=lift*smoothstep(0.,1.,(position.x-.036)*6.6+(position.y-.236)*3.34);
    objectNormal=mix(objectNormal,mat3(skull)*objectNormal,neck);`).replace("#include <begin_vertex>",`#include <begin_vertex>
    transformed=mix(position,(skull*vec4(position,1.)).xyz,neck);
    transformed.yz+=flank*lift*(1.-neck);`),b.fragmentShader=b.fragmentShader.replace("#include <opaque_fragment>",`
   float rim=pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);
   outgoingLight+=diffuseColor.rgb*(vec3(.12,.13,.16)+vec3(.19,.17,.13)*rim);
   #include <opaque_fragment>`)};const r=e.clone();r.side=ki,r.onBeforeCompile=e.onBeforeCompile;const o=e.clone();o.onBeforeCompile=b=>{b.fragmentShader=b.fragmentShader.replace("#include <opaque_fragment>",`
    float rim=pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);
    outgoingLight+=diffuseColor.rgb*(vec3(.12,.13,.16)+vec3(.19,.17,.13)*rim);
    #include <opaque_fragment>`)};const a=Nv(),c=new ne(void 0,e),l=new ne(void 0,r);i.add(c,l,n),i.visible=!1;function f(b){if(i.visible)return!1;const A=performance.now()+b;do{const w=a.next();if(w.done)return c.geometry.dispose(),l.geometry.dispose(),c.geometry=w.value[0],l.geometry=w.value[1],i.visible=!0,!0}while(performance.now()<A);return!1}t||f(1/0);const h=new Ni({color:2104359}),u=new si({color:16446167}),d=new Ni({color:6834504}),p=[],v=[];function g(b,A,w){const S=new xi(w.map(R=>new xs(...R)));n.add(new ne(new ss(S,10,A,5),b))}for(const b of[-1,1]){const A=new ne(Fv(b),o);A.position.set(.206,.404,b*.048),A.rotation.set(.238*b,-.51*b,b<0?.36:.61,"ZXY"),n.add(A),v.push(A);const w=(I,F)=>{const H=lf(I);let U=0;for(;U<.2&&H(F,U)<0;)U+=4e-4;return b*U},S=new De;n.add(S),S.position.set(.322,.365,w(.322,.365)),S.rotation.set(-.32*b,.39*b,-.13);const R=(I,F,H,U,k,O,z)=>{const W=new ne(new Zn(1,20,14),I);W.position.set(F,H,U*b),W.scale.set(k,O,z),S.add(W)};R(d,0,0,-.002,.022,.018,.009),R(h,0,.001,.003,.0165,.015,.007),R(u,.005,.007,.009,.003,.0024,.0014);for(const I of[-1,1]){const F=[];for(let H=0;H<7;H++){const U=.322+(H-3)*.0068,k=.365+I*Math.sin(ko*H/6)*.016-.003*(H-3)/3;F.push([U,k,w(U,k)])}g(I>0?h:d,.0011,F)}for(let I=0;I<6;I++){const F=.278+.004*I,H=.387+.006*(I%2),U=[H,F,w(H,F)],k=[.41+.004*I,F+.009,b*.103];p.push(...U,...k,...k,.38+.012*I,F-.023+.011*I,b*(.143+.004*(I%3)))}g(d,.0016,[[.431,.301,0],[.424,.289,.011*b],[.416,.283,.032*b]])}const m=new Me;m.setAttribute("position",new Jt(p,3)),n.add(new up(m,new Vu({color:15524558,transparent:!0,opacity:.2})));const y=new ne(new fr(.014,1),d);y.scale.set(.86,.83,1.43),y.position.set(.429,.31,0),n.add(y);const x=new ne(new Zn(1,12,8),new Ni({color:10842479}));x.scale.set(.004,.011,.006),n.add(x);const _=new xs(.145,.305,0),[E,M]=v;return{prepare:f,turn:n,left:E,right:M,nose:y,pose(b,A,w,S,R,I,F){n.rotation.set(w,b,A,"YXZ"),n.position.copy(_).applyQuaternion(n.quaternion).negate().add(_),n.position.y+=.0013*S,n.position.z+=.004*R,n.updateMatrix(),s.value.set(.0033*S,.012*R),y.position.set(.429+.0015*I,.31+.0024*I+.0015*F,0),y.scale.y=.83+.11*I,x.visible=F>.12,x.position.set(.421+.014*F,.289+.01*F,.003*F),x.scale.y=.002+.009*F}}}function _s(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Me;let l=0;for(let f=0;f<i.length;++f){const h=i[f];let u=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(t){let d;if(e)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,f),l+=d}}if(e){let f=0;const h=[];for(let u=0;u<i.length;++u){const d=i[u].index;for(let p=0;p<d.count;++p)h.push(d.getX(p)+f);f+=i[u].attributes.position.count}c.setIndex(h)}for(const f in r){const h=tu(r[f]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;c.setAttribute(f,h)}for(const f in o){const h=o[f][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[f]=[];for(let u=0;u<h;++u){const d=[];for(let v=0;v<o[f].length;++v)d.push(o[f][v][u]);const p=tu(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;c.morphAttributes[f].push(p)}}return c}function tu(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){const f=i[l];if(t===void 0&&(t=f.array.constructor),t!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=f.itemSize),e!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=f.normalized),n!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=f.gpuType),s!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*e}const o=new t(r),a=new un(o,e,n);let c=0;for(let l=0;l<i.length;++l){const f=i[l];if(f.isInterleavedBufferAttribute){const h=c/e;for(let u=0,d=f.count;u<d;u++)for(let p=0;p<e;p++){const v=f.getComponent(u,p);a.setComponent(u+h,p,v)}}else o.set(f.array,c);c+=f.count*e}return s!==void 0&&(a.gpuType=s),a}const j=N,ce=Ht,Ee=Math.PI*2,Oe=(i,t,e)=>new j(Math.sin(i)*t,e,Math.cos(i)*t),Te=i=>Math.min(1,Math.max(0,i));class As{positions=[];colors=[];indices=[];point(t,e){return this.positions.push(t.x,t.y,t.z),this.colors.push(e.r,e.g,e.b),this.positions.length/3-1}triangle(t,e,n,s){this.indices.push(this.point(t,s),this.point(e,s),this.point(n,s))}geometry(){const t=new Me;return t.setAttribute("position",new Jt(this.positions,3)),t.setAttribute("color",new Jt(this.colors,3)),t.setIndex(this.indices),t.computeVertexNormals(),t}}class Qn{items=[];colors=[];put(t,e,n,s=new nn){this.items.push(new _e().compose(t,s,e)),this.colors.push(n)}rod(t,e,n,s){const r=e.clone().sub(t);this.put(t.clone().lerp(e,.5),new j(n,r.length(),n),s,new nn().setFromUnitVectors(new j(0,1,0),r.normalize()))}mesh(t,e){const n=new ea(t,e,this.items.length);return this.items.forEach((s,r)=>{n.setMatrixAt(r,s),n.setColorAt(r,this.colors[r])}),n}}const aa=new j(.76,.55,-.34).normalize(),kn=`
float salt(vec2 st){
 vec3 p=fract(st.xyx*vec3(.11369,.13787,.10991));
 p+=dot(p,p.yzx+19.19);return fract((p.x+p.y)*p.z);
}
float pigmentRow(vec2 uv,float travel){
 float pixel=max(fwidth(uv.y),fwidth(uv.x)*.56);
 // Compute the pixel footprint before row-specific travel. Adjacent rows
 // retain their own speed without an ever-growing shear in the mip filter.
 float row=salt(vec2(floor(uv.y),82.6));
 uv.x+=row*6.-travel*(.76+.46*row);
 vec2 cell=floor(uv);
 float seed=salt(cell);
 vec2 t=fract(uv)*2.-1.;
 t.y+=(t.x*t.x-.5)*(seed-.5)*.68;
 float k=abs(t.y)+.41*t.x*t.x*t.x*t.x;
 float streak=.12*sin(t.y*12.+seed*9.)*(1.-smoothstep(.06,.55,pixel));
 float ridge=.36*exp(-22.*abs(t.y+.48))-.14*exp(-14.*abs(t.y-.55));
 float tip=1.-smoothstep(.69,1.12,k+.075*sin(8.*t.y+seed*9.));
 return (seed-.48+streak+ridge)*tip*(1.-smoothstep(.36,1.35,pixel));
}
float filbert(vec2 uv){return pigmentRow(uv,0.);}
`,eu=`
attribute vec3 anchor, along, across;
attribute vec4 pigment;
attribute vec3 relief;
uniform float phase;
#ifdef BREEZE
 attribute vec4 course;
 uniform sampler2D channel;
 uniform float span,pace;
 // Two rows store the centreline and its local tangent on the unit dome.
 // Use explicit interpolation so float linear filtering is not required.
 vec3 station(float x,int row){
  int n=textureSize(channel,0).x-1;
  float i=clamp(x/span,0.,1.)*float(n);
  int a=min(int(i),n-1);
  return mix(texelFetch(channel,ivec2(a,row),0).xyz,
             texelFetch(channel,ivec2(a+1,row),0).xyz,i-float(a));
 }
#endif
varying vec2 st;
varying vec4 paint;
varying float seed;
void main(){
 st=position.xy;
 paint=pigment;
 seed=relief.z;
 float barrel=1.-st.x*st.x;
 float width=.54+.46*barrel+.1*sin(seed*28.+st.x*4.);
 vec3 raised=normalize(cross(along,across))*relief.y;
 vec3 v=anchor+along*st.x+across*(width*st.y+barrel*relief.x)+raised*barrel*(1.-st.y*st.y);
 #ifdef BREEZE
  float lane=course.z;
  float wave=phase*.124+course.x*6.7-lane*.8;
  float travel=phase*pace*(1.-.29*lane*lane+.21*seed)+.029*(sin(wave)-sin(wave-phase*.124));
  // Each stroke follows a short stretch of its own spiral. Its change of
  // segment happens while fully transparent. The cloud never rotates as one.
  float u=fract(seed+travel);
  float life=smoothstep(.0,.095,u)*(1.-smoothstep(.882,1.,u));
  float s=course.x+.131*course.w*(u-seed);
  vec3 radial=normalize(station(s,0));
  vec3 x=normalize(station(s,1));
  vec3 y=normalize(cross(x,radial));
  float curl=sin(9.*s-phase*.143+1.1*lane);
  float offset=course.y*(1.+.105*curl)+.0041*course.w*sin(7.3*s-phase*.106+lane*.36);
  vec3 centre=normalize(radial+offset*y);
  v=centre*(length(anchor)+.39*curl)+x*(length(along)*st.x)+
    y*length(across)*(width*st.y+barrel*relief.x)-centre*relief.y*barrel;
  paint.a*=life*1.09;
  paint.rgb*=1.+.088*cos(s*18.-phase*.173+lane)+.043*curl;
 #endif
 #ifdef HALO
  float gleam=phase*(.158+.046*seed)+seed*15.+anchor.y*.11;
  v+=along*.41*sin(gleam);
  paint.a*=.924+.076*cos(gleam);
  paint.rgb*=1.+.083*sin(gleam+.7);
 #endif
 gl_Position=projectionMatrix*modelViewMatrix*vec4(v,1.);
}`,nu=`
varying vec2 st;
varying vec4 paint;
varying float seed;
uniform float amount;
uniform float lamplight;
uniform float polarLight;
void main(){
 float tooth=st.y*18.+seed*69.+st.x*(1.8+seed);
 float face=abs(st.x)+.068*sin(tooth)+.055*cos(tooth*1.64);
 float edge=1.-smoothstep(.74,1.04,face);
 float groove=.083*sin(tooth)+.064*sin(tooth*1.88);
 float relief=.14*exp(-18.*abs(st.y+.58))-.105*st.y;
 float blend=paint.a*amount*edge*(1.-smoothstep(.8,1.04,abs(st.y)));
 vec3 c=paint.rgb*(1.+(relief+groove)*(1.-smoothstep(.3,1.6,fwidth(st.y))))+.019*(1.-st.x*st.x);
 #ifdef GROUND
  c+=vec3(.46,.236,.054)*lamplight*exp(-.42*pow(abs(length(vGround)-1.74),2.));
  c+=vec3(.006,.046,.039)*polarLight;
 #endif
 #ifdef SOLID
  if(blend<.32)discard;
  blend=1.;
 #endif
 gl_FragColor=sRGBTransferEOTF(vec4(c,blend));
 #include <colorspace_fragment>
}`;class is{centers=[];u=[];v=[];colors=[];shape=[];course=[];bounds=new vi;padding=0;rnd;constructor(t=941){this.rnd=Ne(t)}get count(){return this.shape.length/3}stroke(t,e,n,s,r,o,a={}){const c=new j().crossVectors(n,e);if(c.lengthSq()<1e-12)return;c.setLength(r*.5);const l=new j().crossVectors(c,n).setLength(s*.5),f=o.clone().convertLinearToSRGB();this.centers.push(t.x,t.y,t.z),this.u.push(l.x,l.y,l.z),this.v.push(c.x,c.y,c.z),this.colors.push(f.r,f.g,f.b,a.alpha??1),a.course&&this.course.push(...a.course),this.shape.push(a.bend??0,a.height??r*.06,this.rnd()),this.bounds.expandByPoint(t),this.padding=Math.max(this.padding,s+r)}tiles(t,e,n){const s=new Map;for(let o=0;o<this.count;o++){const a=3*o,c=4*o,l=new j().fromArray(this.centers,a),f=[l.x,l.y,l.z].map(u=>Math.floor((u+t*.5)/t)).join("/");let h=s.get(f);h||(h=new is,s.set(f,h)),h.centers.push(l.x,l.y,l.z),h.bounds.expandByPoint(l),h.u.push(this.u[a],this.u[a+1],this.u[a+2]),h.v.push(this.v[a],this.v[a+1],this.v[a+2]),h.colors.push(this.colors[c],this.colors[c+1],this.colors[c+2],this.colors[c+3]),h.shape.push(this.shape[a],this.shape[a+1],this.shape[a+2]),e.flow&&h.course.push(this.course[c],this.course[c+1],this.course[c+2],this.course[c+3]),h.padding=this.padding}const r=new De;for(const o of s.values()){const a=o.batch(e);a.renderOrder=n,r.add(a)}return r}batch(t={}){const e=new ef,n=[],s=[],r=t.segments??3,o=t.solid?3:2;for(let c=0;c<=r;c++)for(let l=0;l<o;l++){n.push(2*c/r-1,2*l/(o-1)-1,0);const f=c*o+l;c<r&&l<o-1&&s.push(f,f+o,f+1,f+1,f+o,f+o+1)}e.setIndex(s),e.instanceCount=this.count,e.setAttribute("position",new Jt(n,3));for(const[c,l,f]of[["anchor",this.centers,3],["along",this.u,3],["across",this.v,3],["pigment",this.colors,4],["relief",this.shape,3]])e.setAttribute(c,new cr(new Float32Array(l),f));t.flow&&e.setAttribute("course",new cr(new Float32Array(this.course),4)),e.boundingSphere=this.bounds.getBoundingSphere(new gi),e.boundingSphere.radius+=this.padding+(t.flow?18:0);const a=new Se({transparent:!t.solid,side:Ge,depthTest:t.depth??!0,depthWrite:!!t.solid,defines:{BREEZE:!!t.flow,HALO:!!t.halo,GROUND:!!t.ground,SOLID:!!t.solid},uniforms:{...t.flow?{channel:{value:t.flow.channel},span:{value:t.flow.span},pace:{value:t.flow.pace}}:{},phase:t.time??{value:0},amount:t.amount??{value:1},lamplight:t.light??{value:0},polarLight:t.aurora??{value:0}},vertexShader:t.ground?`varying vec2 vGround;
`+eu.replace("st=position.xy;","st=position.xy;vGround=anchor.xz;"):eu,fragmentShader:t.ground?`varying vec2 vGround;
`+nu:nu});return a.forceSinglePass=!0,new ne(e,a)}}function zv(i,t,e,n,s,r){const o=t(n,s),a=(t(n+.04,s)-o)*25,c=(t(n,s+.04)-o)*25,l=new j(-a,1,-c).normalize(),f=new j(.46+c*.65,0,-a*.6+.095*Math.sin(n*1.1+s*.7)+.09*(e()-.5)),h=new Ht([6716357,9210059,5666980,10738671,14277355,8169929][Math.floor(e()*6)]);h.multiplyScalar(.38+Math.max(l.dot(aa),0)*.8),i.stroke(new j(n,o+.008,s),f,l,r,r*(.09+.17*e()),h,{alpha:.22+e()*.5,bend:(e()-.5)*1.3,height:.004})}function We(i,t){const e=Math.hypot(i,t),n=Te((e-1.86)/3.9),s=.18*Math.sin(.86*i+.66*t)+.2*Math.cos(1.2*t-.42*i)+.17*Math.cos(1.56*i+.28*t),r=2.28*Math.exp(-((i-8.7)**2/22+(t-18.4)**2/24)),o=Te((Math.max(Math.abs(i-10.8),Math.abs(t-4.1))-2.5)*.72),a=Te((Math.hypot((i+8)*.84,t-17.6)-1.76)*.75);return r+.38*(1-o*a)+o*a*(n*(s*(.69+.31*Te((2-t)*.3))+.038*Math.sin(i*3.33+t*3.12)+.046*Math.sin(t*4.2)+.021*e)+.012*Math.sin(i*4-t*2)*Math.sin(t*5+i))}const Ln=N,Ms=Math.PI,iu=1447465,Gn=i=>Xt.smoothstep(i,0,1),su=(i,t,e,n=.18)=>Gn((i-t)/n)*Gn((e-i)/n),hf=new Ni({vertexColors:!0});hf.onBeforeCompile=i=>{i.vertexShader=`varying vec3 local;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
local=position;`),i.fragmentShader=`varying vec3 local;
`+kn+i.fragmentShader.replace("#include <opaque_fragment>",`
  vec2 u=local.xy+local.z*vec2(.48,.21);
  float grain=filbert(vec2(u.x*37.,(u.y-u.x*.33)*186.));
  outgoingLight=outgoingLight*(1.+.41*grain)+diffuseColor.rgb*.17;
  #include <opaque_fragment>`)};function ms(i,t=0,e=0,n=0){const s=new De;return s.position.set(t,e,n),i.add(s),s}class Ov{parts=[];add(t,e){const n=t.getAttribute("position"),s=[];for(let r=0;r<n.count;r++){const o=typeof e=="number"?new Ht(e):e(n.getX(r),n.getY(r),n.getZ(r));s.push(o.r,o.g,o.b)}return t.setAttribute("color",new Jt(s,3)),this.parts.push(t),t}plum(t,e,n,s,r,o=r,a=r,c=0,l=0,f=0){const h=f||(Math.max(r,o,a)>.098?28:12),u=this.add(new Zn(1,h,h/2),t),d=u.getAttribute("position");for(let p=0;p<d.count;p++){const v=d.getX(p),g=1+v*l;d.setXYZ(p,v*r,d.getY(p)*o*g,d.getZ(p)*a*g)}u.computeVertexNormals(),u.rotateZ(c).translate(e,n,s)}line(t,e,n,s,r=.27){const o=new Ln(...e),a=new Ln(...n),c=a.clone().sub(o);this.add(new Fn(r*s,s,c.length(),7),t).applyQuaternion(new nn().setFromUnitVectors(new Ln(0,1,0),c.normalize())).translate(...o.lerp(a,.5).toArray())}bake(t){const e=new ne(_s(this.parts),hf);return t.add(e),this.parts.forEach(n=>n.dispose()),this.parts=[],e}}const ru=new Ln(.171,-.018,0),ou=new Ln(.20138767,.020959906,0);function Bv(i,t,e){const n=ms(i,-9.275,We(-9.95,6)+1.536,6.186);n.rotation.y=.48;const s=new Ov,r=ms(n,0,.095),o=ms(r,.11,.167),a=ms(r,-.111,.087),c=Ne(942);for(const m of[-1,1]){s.line(6440251,[-.019,.111,m*.043],[.006,.054,m*.046],.008,.72),s.line(8741194,[.006,.055,m*.046],[-.013,.005,m*.047],.006,.83);for(const y of[-1,0,1,2]){const x=y===2?-.051:.041-.011*Math.abs(y),_=m*.047+(y===2?m*.008:y*.021),E=[x,.0031,_],M=[x*.52-.006,.0063,_*.58+m*.0197];s.line(8610629,[-.013,.006,m*.047],M,.0052,.89),s.line(9858898,M,E,.0045,.76),s.line(iu,E,[x+Math.sign(x)*.009,4e-4,_+.002*m],.0029)}s.plum(4402997,-.006,1e-4,.047*m,.063,.001,.023)}const l=s.bake(n),f=new Ht(15656143);s.plum((m,y)=>new Ht(5401732).lerp(f,Gn(.46+.56*m-y*1.5)).lerp(new Ht(12228723),.31*Gn((m-y)*1.6)),0,.064,0,.184,.119,.114,.295,.014);const h=[];s.bake(r);for(const m of[-1,1]){s.plum((x,_)=>new Ht(1652565).lerp(new Ht(5468814),Gn(.2+.55*x+.42*_)),-.057,.089,m*.081,.153,.069,.047,.245,.2);for(let x=0;x<8;x++){const _=-.139+x*.009,E=.053+.007*x,M=m*(.092+.022*Math.sin(.29*x)),b=.11+.033*x;s.plum((A,w)=>new Ht(x%3===0?2443625:1650257).lerp(new Ht(7778506),.59*Gn((.15-w)*2)*Gn((-A+.16)*1.4)),_,E,M,.106-.004*x,.014,.011,b,.34)}for(let x=0;x<3;x++)for(let _=0;_<5;_++){const E=-.105+.04*x+.005*_,M=.054+.015*_+.013*x,b=m*(.115+.014*Math.sin(.69*_+.25)+.002*x),A=.09+.061*_+.104*x;s.plum((w,S)=>new Ht([2376816,3497862,5404050][x]).lerp(new Ht(11390926),Gn((-w-.62)*3.2)*(.38+.28*c())).lerp(new Ht(7511747),Gn(S)*.42),E,M,b,.055-.004*x,.011+.001*x,.006,A,.17)}const y=ms(r,.026,.116,m*.088);for(const x of s.parts)x.translate(-y.position.x,-y.position.y,-y.position.z);s.bake(y),h.push(y)}for(let m=-2;m<=2;m++)s.plum(m%2?2307929:2838644,-.117+.009*Math.abs(m),-.015,.015*m,.13,.011,.017,-.028,-.09);s.bake(a),s.plum((m,y)=>{const x=Gn(1.4-Math.hypot((m-.32)/.5,(y-.2)/.167)),_=Gn(1.45-Math.hypot((m-.23)/.51,(y-.39-.08*m)/.069));return new Ht(5798032).lerp(new Ht(2110808),Gn(.66+y)*.81).lerp(f,Gn((m*.41-y-.08)*2.7)).lerp(new Ht(1386040),x).lerp(new Ht(12834249),_*.81)},0,0,0,.102,.095,.095,-.11,-.1,72);for(const m of[-1,1]){const y=new Ln(.47,.16,.868*m).normalize(),x=new nn().setFromUnitVectors(new Ln(0,0,1),y),_=new Ln(.043,.015,.078*m),E=(b,A,w,S)=>{const R=_.clone().addScaledVector(y,S);s.add(new Zn(1,18,12).scale(A,A,w).applyQuaternion(x).translate(...R.toArray()),b)};E(8743247,.015,.0045,0),E(iu,.0137,.005,.0017);const M=_.clone().addScaledVector(y,.0054);s.plum(16774095,M.x+.003,M.y+.004,M.z,.0026)}s.line(2433843,[.087,-.005,0],ru.toArray(),.017,.016),s.line(9927251,[.094,-.021,0],[.161,-.019,0],.011,.02),s.bake(o);const u=ms(n,...ou.toArray());s.plum(4072749,0,-.0208,0,.023,8e-4,.015),s.plum(11216439,0,0,0,.021),s.plum(16750192,.008,.008,.017,.0028),s.line(6635835,[.015,.009,0],[.024,.016,0],.002),s.bake(u);const d=new Ln().copy(n.position);d.y+=.2;const p=new cf(!0,t),v=h[0],g=h[1];return{root:n,claws:l,perch:d,temperament:p,head:o,body:r,move(m,y,x,_){const E=p;E.step(m,d,n.rotation.y,y,_);const{phase:M,u:b,weight:A,focus:w,side:S}=E,R=M==="feed"?A:0,I=M==="comb"?A:0,F=M==="watch"?A:0,H=M==="sing"?A:0,U=M==="ruffle"?A:0,k=(1-R)*(1-I),O=E.alert*k,z=.65*E.toward*O+(F*w*S*.66+.04*Math.sin(2.04*x))*k,W=I*I*Math.sin(9*Ms*b),K=U*(.48-.46*Math.cos(b*Ms*9));o.position.y=.167+.018*I,o.rotation.y=z+S*(2.203*I+.057*W),o.rotation.x=-.24*F*S*w+.044*k*Math.sin(1.3*x),o.rotation.z=(.03*Math.sin(x*2.73)+H*(.113+.02*Math.cos(16*Ms*b))-.14*F)*k+.126*O-.85*R-.244*I+.058*W,r.rotation.z=-.43*R+.058*O+.022*H-.031*I-.044*K,r.position.y=.105+(-.012+.0032*Math.sin(x*3.76))*(1-R)+.013*O+.005*H,a.rotation.z=.04*Math.sin(x*3.31)+.15*O+.115*R+.087*K+.039*A*Math.sin(b*Ms*4);for(let rt=0;rt<2;rt++){const vt=rt?g:v,Lt=rt?1:-1,It=S===-Lt?I:0;vt.rotation.set(-Lt*(.19*K+.068*It),Lt*(.24*K+.062*It),-.135*K-.041*It)}if(R===1&&e){const rt=ru.clone().applyQuaternion(o.quaternion).add(o.position).applyQuaternion(r.quaternion).add(r.position);e("contact-mm",1e3*Math.abs(rt.distanceTo(ou)-.021))}}}}function Hv(i){const t=new Me,e=new Float32Array(39),n=new un(e,3);t.setAttribute("position",n);const s=new Ss(t,new bl({size:.013,color:14215154,transparent:!0,opacity:.73,depthWrite:!1}));s.frustumCulled=!1,s.visible=!1,i.add(s);const r=Ne(309),o=Array.from({length:13},(a,c)=>({x:-.235+r()*.29,y:.361+r()*.014,side:c%2?1:-1,v:.71+.81*r(),dx:r()*.74-.37,dz:.33+.51*r(),wait:.015*c+r()*.08}));return a=>{if(a<0||a>1){s.visible=!1;return}let c=0;for(const l of o){const f=a-l.wait,h=l.y+l.v*f-4.9*f*f;f>0&&h>.007&&n.setXYZ(c++,l.x+l.dx*f,h,l.side*(.043+l.dz*f))}t.setDrawRange(0,c),n.needsUpdate=!0,s.visible=c>0}}function Vv(i,t,e){const n=ms(i),s=kv(n,e),{left:r,right:o}=s,a={value:0},c=new ne(new Tl(1,28),new Se({uniforms:{weight:a},transparent:!0,depthWrite:!1,vertexShader:"varying vec2 ground; void main(){ground=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 ground;uniform float weight;
   void main(){
    vec2 p=ground*vec2(.54,.344);
    p.y=abs(p.y);
    float foot=length((p-vec2(.19,.061))/vec2(.134,.073));
    float heel=length((p-vec2(-.132,.126))/vec2(.235,.104));
    float contact=1.-smoothstep(.15,1.,min(foot,heel));
    float pool=1.-smoothstep(.22,1.,length(ground));
    gl_FragColor=vec4(.009,.016,.042,min(.88,weight*pool+.67*contact));
   }`}));c.rotation.x=-Ms/2,c.scale.set(.54,.344,1),i.add(c);const l=.79,f=-7.99+.536*Math.cos(l),h=18.265+.319*Math.sin(l),u=Math.atan2(-.319*Math.cos(l),-.536*Math.sin(l)),d=We(f,h);n.position.set(f,d,h),n.rotation.y=u,c.position.set(f,d+.003,h),c.rotation.z=u,a.value=.61;const p=n.position.clone();p.y+=.33;const v=new cf(!1,t),g=Hv(n);let m=2;return{root:n,anchor:p,shadow:c,temperament:v,rig:s,move(y,x,_,E){const M=v;M.step(y,p,n.rotation.y,x,bt=>{bt==="powder"&&(m=0),E(bt)});const{weight:b,phase:A,u:w,alert:S,toward:R,side:I,focus:F}=M,H=A==="wash"?b:0,U=A==="watch"?b:0,k=A==="shake"?b:0,O=A==="sniff"?b:0,z=Math.sin(3.23*_+.35*Math.sin(.71*_)),W=k*Math.sin(11*Ms*w),K=.39*Math.sin(16.42*_+.64*Math.sin(_))+O*.51*Math.sin(27*_),rt=H*Math.pow(.5+.5*Math.sin(10*Ms*w),2),vt=H*I*.24,Lt=(.057*Math.sin(_*.68)+S*R*.46+U*I*F*.32)*(1-H)+vt,It=.016*z+.121*S-.23*O-.225*H+.021*rt+.04*U;s.pose(Lt,It,.09*W-.36*vt,z,W,K,rt);const Wt=S+U*(1-S),et=su(w,.09,.57,.17),nt=su(w,.36,.98,.13),dt=Math.sin(_*.88+Math.sin(.54*_));r.rotation.z=.36-.18*Wt+.16*H+.12*et*O+.075*W+.036*dt,o.rotation.z=.61-.29*Wt+.08*O*nt+.082*H-.134*W+.052*Math.sin(1.34*_),r.rotation.y=.51+.36*Wt+.19*et*U-.11*Math.sin(_*1.13)+.09*W,o.rotation.y=-.51-.4*S+.28*nt*U-.17*O+.092*Math.cos(_*.79),g(m+=x)}}}function Gv(i,t={}){const e=t.seed===void 0?Math.random:Ne(t.seed),n=Bv(i,e,t.report),s=Vv(i,e,!!t.incremental),r=new Ln,o=new Ln,a=new _e,c=new na,l=new gi(n.perch,.54),f=new gi(s.anchor,.77),h=[new Ln(-12.3,4.5,10.24),new Ln(5.2,3.6,14.6),new Ln(-6.2,4.1,22.1)];let u=11+e()*10,d=-1,p=-1,v=0,g="",m="",y;const x=new Ln;function _(A,w){if(!y)return;x.subVectors(w,r);const S=x.length();S>(A==="reply"?18:A==="copse"?14:8)||y(A,x.normalize().dot(o),S)}const E=A=>_(A,l.center),M=A=>_(A,f.center);return{bird:n,rabbit:s,update:(A,w,S,R=!1)=>{const I=s.rig.prepare(R?1.6:2.8),F=Math.floor(w*(R?18:26));if(F===p)return I;const H=d<0?0:Math.max(0,Math.min(.09,w-d));if(p=F,d=w,v+=H,r.copy(A.position),o.setFromMatrixColumn(A.matrixWorld,0),y=S,n.move(A,H,v,E),s.move(A,H,v,M),y&&v>=u){const O=Math.floor(e()*h.length);_(e()<.49?"reply":"copse",h[O]),u=v+18+36*e()}if(t.report){const O=n.temperament,z=s.temperament;g!==O.phase&&t.report("bird-"+(g=O.phase),v),m!==z.phase&&t.report("hare-"+(m=z.phase),v)}c.setFromProjectionMatrix(a.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse));const U=A.position.distanceToSquared(l.center)<56&&c.intersectsSphere(l),k=A.position.distanceToSquared(f.center)<56&&c.intersectsSphere(f);return I||U||k}}}const Wv="art",uf=Wv==="art";function $r(){const i=new URLSearchParams(location.search),t=new URLSearchParams,e=i.get("quality");return e&&["auto","low","high","light"].includes(e)&&t.set("quality",e),t}const qv={},ja={...qv,"点亮冬夜…":"Lighting the night…","拾起星光…":"Gathering starlight…",冬夜序曲:"A Living Painting by L","一场为你而下的雪。":"A snowfall, just for you.",进入冬夜:"Enter the Night",其他体验与声音:"Other ways to enter and sound",新年特别演出:"A New Year’s Nocturne",自由探索:"Free Exploration",继续探索:"Continue exploring","此刻只有风声，漫游音乐会稍后响起。":"Just the wind for now. Music will return as you wander.","灯已点亮。树下音乐已关闭，可在设置中开启。":"The tree is lit. Its music is off. Turn it on in Settings.",电影漫游:"Cinematic Journey",进入时播放音乐:"Play music on entry","♪ 声音开":"♪ Sound on","♪ 静音":"♪ Muted","♪ 聆听":"♪ Sound","切换画境 B 与光影 A":"Switch between Painterly B and Cinema A","画境 B":"Paint B","光影、画境与动态":"Light, brushwork and motion","光影 A　云带更轻，树针和雪地少一层笔触。适合喜欢清晰轮廓或希望减轻绘制负担的设备。":"Film A · Softer clouds and fewer brush marks on pine needles and snow. Choose this for crisper outlines or a lighter render.","画境 B　云带更浓，枝叶和积雪保留细笔触。近看细节更多，绘制开销略高。":"Paint B · Richer clouds and fine strokes on branches and snow. Close views take a little more work to draw.","动态　两种画境都能看见星云流动。手机发热可选「轻盈」，让云带静下来。容易晕动可用「减少动态」，同时停用电影漫游。":"Motion · Clouds drift in both styles. If your phone runs warm, choose Low to still them. Less motion also turns off Cinematic Journey.","光影 A":"Film A",音乐与环境声:"Music & ambience",冬夜指南与操作演示:"Guide and walkthrough",指南:"Guide",设置:"Settings",冬夜设置:"Winter settings",漫游:"Map",点亮:"Light up",熄灯:"Lights off",近看:"Closer",全景:"Wide",摄影:"Photo","拖动环绕　·　WASD 漫步":"Drag to look around · WASD to walk",取消引路:"End trail",归中:"Center",再看雪橇:"Replay sleigh",摇杆快走:"Walk faster with the joystick",快走:"Fast",快走中:"Fast on",按住摇杆漫步:"Hold the joystick to walk",初见冬夜:"First steps",为我引路:"Guide me",保持安静:"Stay quiet",跳过引导:"Skip the guide",跳过:"Skip",退出:"Exit",推荐机位:"Photo spots",存高清:"Save HD",隐藏界面:"Hide UI",返回冬夜:"Return",机位:"Spots",电影:"Film",返回:"Back",打开信箱:"Open mailbox",细看:"Inspect",写祝福:"Write a wish",收起:"Put away",关闭:"Close",旅程:"Journey",跟随引导:"Guided",探索:"Explore",自由行走:"Walk freely",自动观赏:"Sit back","点地点让星屑为你引路，推摇杆或按 WASD 走。摄影可直接抵达机位。":"Pick a place, then follow the stardust with the joystick or WASD. In Photo, choose a spot to go there directly.",树下礼盒:"Gifts",木屋信箱:"Mailbox",玻璃信笺:"Glass card",给我线索:"A hint",回广场:"To the square",极光:"Aurora",落雪:"Snow",减少动态:"Less motion",反向横拖:"Invert horizontal",反向竖拖:"Invert vertical",观察灵敏度:"Look sensitivity","画质 · 自动":"Quality · Auto","画质 · 轻盈":"Quality · Low","画质 · 精细":"Quality · High",轻量欣赏:"Gallery",开启声音:"Enable sound","圣诞树音乐 · 开":"Tree music · On","圣诞树音乐 · 关":"Tree music · Off",写玻璃信笺:"Write a glass card",冬夜漫游指南:"Winter guide","L 的公开信":"A letter from L","打开声音，点亮圣诞树，听一支冬夜的曲子。":"Turn on sound and light the tree to hear a Christmas carol.","轻触星星、挂饰或礼物。H 隐藏界面，Esc 返回。摄影模式可以反复播放漫游。":"Touch a star, ornament or gift. H hides the controls. Esc takes you back. Replay the film in Photo.",授权节选与混音:"Licensed excerpts and mixes","曲目及许可 CC BY 4.0 ↗":"Music credits · CC BY 4.0 ↗",回到序幕:"Title screen","✧　跟着做一遍":"✧  Try the walkthrough",拖动:"Drag","选地点后自己沿星屑走。可随时点「取消引路」或换个去处。":"Choose a place and follow the stardust on foot. Tap End trail or pick a new place at any time.",去哪里看看:"Where to begin","先在广场点亮树灯，再向林间走走。靠近圣诞袜可以收藏，点「圣诞袜」重读或找线索。":"Light the tree in the square, then wander into the woods. Walk up to stockings to collect them. Open Socks to reread a wish or find a clue.","到月光山丘走近望远镜，拖动观星。双指或滚轮调焦，点「归中」回到原位。":"On Moonlight Hill, walk up to the telescope and drag to explore the stars. Pinch or scroll to zoom. Tap Center to reset.",灯光与声音:"Light and sound","「点亮」让灯光爬上枝头。右上角的音符开关声音，设置里还可单独关闭树下的音乐，留下风声和偶尔响起的乐曲。":"Tap Light up to watch the lights climb the tree. The music note toggles all sound. In Settings, turn off tree music to hear the wind and an occasional melody.","收信、寄信和分享":"Letters and sharing",雪中来信:"Letters in the Snow","绿色礼盒里是 L 写给大家的公开信。木屋信箱暂未开放在线寄信。":"The green gift holds a letter from L for everyone. The cabin mailbox is closed for now.","在树上的玻璃信封或设置中写祝福，复制明文链接给朋友。它不会寄到信箱，拿到链接的人都能读。":"Use the glass envelope on the tree or Settings to write a wish. Anyone with the link can read it. It never goes to the mailbox.",摄影与画质:"Photos and quality","「摄影 → 机位」可停在推荐构图，拖动微调。隐藏界面后直接截屏，轻触画面恢复按钮。「存高清」另存 PNG。在设置可调画质，关闭飘雪或减少动态。":"Choose Photo → Spots, then drag to frame the view. Hide UI for a screenshot and tap to bring the controls back. Save HD downloads a PNG. Adjust quality, snow or motion in Settings.",重置进度:"Reset progress",写给:"To",此刻想说的话:"Your wish",你的署名:"From",捧起信笺:"Preview",复制祝福链接:"Copy link",恢复默认:"Reset","链接不寄给 L。编码不加密，持有者可读、改写或转发，发出后无法撤回。请勿填写隐私。":"This link is not sent to L. It is unencrypted. Anyone with it can read, edit or forward the message. You cannot recall it. Leave out private details.",手动复制祝福链接:"Copy the full link manually",冬夜来信:"Winter letters",收起信件:"Close letter",归鸟:"The Returning Bird","候鸟循着星光飞向远方，":"By starlight they fly far from home.","也循着灯火找到归途。":"By lamplight they find their way back.",午夜奇迹:"The Midnight Miracle","✧　来客寄语　·　明文信笺　✧":"✧  A visitor’s wish · Unencrypted  ✧",也为某个人写一封:"Write one for someone",继续写:"Keep writing",手动复制链接:"Copy link manually",再看一次:"Replay",留在星空:"Stay here","01　迈出一步":"01   First steps","推一下左下角的摇杆，松手就停。":"Push the joystick at lower left. Release to stop.","按住 W 向前走，松开就停。":"Hold W to walk. Release to stop.","02　看看四周":"02   Look around","转动太快或太慢？可在右上角「设置」中调整灵敏度":"Turning too fast or too slow? Adjust sensitivity in Settings at the top right.","可点右上角「指南」重新查看操作。":"Open Guide at the top right to revisit the controls.","在空处用一根手指滑动。":"Swipe with one finger on the scene.","按住鼠标，在空处拖动。":"Click and drag on the scene.","03　走近一点":"03   Come closer","选引路，沿星屑走向树下。":"Tap Guide me, then follow the sparks.","03　触碰":"03   Reach out","轻触一件物品，或点下方亮起的按钮。":"Tap an object or the lit button below.","点击附近的物品，或按 E。":"Click a nearby object or press E.","04　选个去处":"04   Pick a place","点「漫游」看看可以去哪里。":"Open Map to see where you can go.","05　留下此刻":"05   Take a photo","点「摄影」，试试推荐机位。":"Open Photo to find a view.","05　选个角度":"05   Frame the view","点「机位」，选一幅喜欢的风景。":"Tap Spots and choose a view.","05　停在这里":"05   Hold still","可隐藏界面直接截屏。点「返回」继续。":"Hide UI for a screenshot. Tap Back to walk.","06　听一听":"06   Listen","点右上角音符开启声音。":"Tap the music note at the top right.",摇杆:"Stick","左下角按住圆点，往想走的方向推。点「快走」加速。":"Push the joystick at lower left to walk. Tap Fast to speed up.","按 W 前进，S 后退，A / D 左右走。按住 Shift 快走。":"W and S move forward and back. A and D move sideways. Hold Shift for a quicker pace.",单指:"Swipe","滑动看四周，双指张开放大。设置里可调方向与速度。":"Swipe to look around. Pinch to zoom. Adjust direction and sensitivity in Settings.","鼠标拖动画面看四周，滚轮推近或拉远。":"Drag to look around. Scroll to zoom.",轻触:"Tap","走近后轻触物品，或点出现的按钮。":"Step closer and tap the object or its button.","靠近后点击物品，也可对准后按 E。":"Walk over and click, or face the object and press E.","推摇杆沿星屑走，滑动看脚下。":"Use the stick to follow the sparks. Swipe to look down.","沿星屑按 W 往前走，拖动看脚下。":"Hold W to follow the sparks. Drag to look down.","拖动环绕或抬头，滚轮或双指缩放。方向键转动，WASD 漫步，按住 Shift 快走，Home 回广场，回车触碰画面中心的物件。":"Drag or use the arrow keys to look around. Pinch or scroll to zoom. WASD to walk, Shift to move faster, Home for the square, Enter to interact.",拾起圣诞袜:"Pick up stocking",打开礼盒:"Open gift",触碰树顶星:"Touch the star",透过望远镜:"Look through",轻拨挂饰:"Tap ornament",轻触星光:"Touch starlight",圣诞广场:"Christmas Square",星光小径:"Starlight Path",低语森林:"Whispering Woods",月光山丘:"Moonlight Hill",冬日木屋:"The Little Cabin",雪上的脚印:"Tracks in the Snow",秘密角落:"Secret Corner",广场:"Square",木屋:"Cabin",望远镜:"Telescope",山丘:"Hill",小径:"Path",希望:"Hope","即使还看不见远方，也请相信手中的微光。":"Even when the road ahead is dark, trust the little light you hold.",不灭的微光:"The Unfading Light","第二盏路灯下，有一截红色的毛线。":"A thread of red wool lies beneath the second lamp.",勇气:"Courage","鸟儿不必看见风的尽头，才决定展开翅膀。":"A bird opens its wings without knowing where the wind will take it.",一片羽毛:"A Feather","听一听白桦间，谁在等春天。":"Listen among the birches. Who is waiting for spring?",奇迹:"Wonder","今夜望远镜的另一端，也有人许下同一个愿。":"Somewhere beyond the telescope, someone is making the same wish tonight.",一弯新月:"A Crescent Moon","月光最高的地方，有一只望向远方的眼睛。":"Find the eye that gazes into the distance, high in the moonlight.",回忆:"Memory","有些日子已经走远，却仍在我们心里下雪。":"Some days are long gone, yet their snow still falls inside us.",雪落之心:"A Heart in Snow","那扇亮着的窗，守着去年的信。":"A light in the window keeps watch over last year’s letter.",喜悦:"Joy","愿那些微不足道的快乐，也值得你郑重收藏。":"May you keep a place of honour for the smallest joys.",一朵雪花:"A Snowflake","沿小径向西找一串小脚印，白兔在等你。":"Look for tiny tracks west of the path. A white rabbit is waiting.",亲爱的你:"Dear friend","愿你走过最长的夜，也总有一盏灯为你留着。":"May a light be waiting for you, even at the end of the longest night.",一位冬夜来客:"A winter visitor",漫游冬夜:"A Winter Walk",遗落的圣诞袜:"The Lost Stockings",写一张玻璃信笺:"A Glass Card","愿每一次出发，都有一条闪着星光的小路。":"May a path of stars unfold each time you set out.","愿门前的铃声，常常捎来好消息。":"May the bell at your door bring good news often.","愿寄向远方的心意，都有人轻轻拆开。":"May every letter sent far away be opened with care.",无音频:"No audio",静音:"Mute","声音正在准备…":"Preparing sound…","树下的音乐正在准备…":"Preparing the tree music…","轻触画面恢复声音。":"Touch the scene to resume sound.","音乐未下载完成，轻触音符重试。":"Music didn’t finish downloading. Tap the note to retry.","音乐解码失败，轻触音符重试。":"Music couldn’t be decoded. Tap the note to retry.","声音未能播放，轻触音符重试。":"Sound couldn’t start. Tap the note to retry.","当前浏览器无法播放声音。":"Audio is unavailable in this browser.","声音已关闭，灯光可以独立点亮。":"Sound is off. You can still light the tree.","音量已调至零。":"Volume is at zero.","走进风里，钢琴与弦乐会交替响起。":"Listen for piano and strings in the wind.","灯火依旧。回到雪地后，风声与乐声会自然交替。":"The lights stay on. Out in the snow, music drifts in and out of the wind.","树下的乐声随脚步渐近、渐远。":"The music grows softer as you leave the tree.","无法使用本地存储，本次进度仅保留到关闭页面。":"Storage unavailable. Progress lasts only while this page is open.",请先在设置中关闭减少动态:"Turn off Less motion in Settings first",回到雪地:"Back to the snow","微光正飞往树顶。望远镜旁的山丘也能看见它们。":"The lights are rising to the treetop. You can also see them from the hill.","五束微光都落在了最高的枝头。走到树下，抬头看看吧。":"Five lights rest on the highest branch. Walk to the tree and look up.","点一行读线索。找到挂在雪地里的袜子，轻触它。":"Pick a clue. When you find a stocking, touch it.","确认清空五只袜子？":"Clear all five stockings?","沿着灯光，去林间走走吧。":"Follow the lights into the woods.","现在，点亮树灯，或去林间走走吧。":"Light the tree, or wander into the woods.","点「为我引路」，沿星屑走到树下。":"Choose Guide me and follow the lights to the tree.","轻触绿色礼盒，读 L 写给大家的信。":"Open the green gift for a letter from L.","轻触玻璃信封，写一张可以分享的祝福。":"Tap the glass envelope to write a wish you can share.","木屋信箱暂未开放寄信。树下绿盒里有 L 的公开信。":"The mailbox is closed. Read L’s letter in the green gift.","窗边是寄信处，在线寄信暂未开放。":"The mailbox by the window is closed for now.","点「透过望远镜」，拖动看星星，双指调焦。":"Tap Look through, drag to explore and pinch to zoom.","点「透过望远镜」，拖动看星星，滚轮调焦。":"Choose Look through, drag to explore and scroll to zoom.","轻触圣诞袜收藏礼物，在「圣诞袜」里重读。":"Tap a stocking to collect it. Find it again under Socks.",雪地线索:"Clue",树顶星:"Treetop","往空地走两步，再试一次引路。":"Step into the open and try again.","回望广场，看五束微光汇入树顶。":"Look back at the square as five lights meet above the tree.","抬头，轻触树顶的星光。":"Look up and touch the star.","到树下了，低头看看礼物。":"Look down at the gifts beneath the tree.","环顾四周，轻触物品。":"Look around and touch an object.","移到空地，再选一次目的地。":"Step into the open and choose a place again.",回身:"Turn around",向左:"Left",向右:"Right",低头:"Look down","摇杆漫步　·　拖动环顾":"Joystick to walk · Swipe to look","旅程　·　拖动环顾　·　E 触碰":"Journey · Drag to look · E to interact","探索　·　WASD 移动　·　Shift 快走　·　E 触碰":"Explore · WASD to walk · Shift for speed · E to interact","拖动环顾　·　左下摇杆漫步":"Swipe to look · Joystick to walk","拖动环顾　·　WASD 漫步":"Drag to look · WASD to walk","听说，在冬夜的第一颗流星下许愿，会遇见意想不到的惊喜。":"They say the first shooting star of winter carries a surprise.","不妨闭上眼睛，许个愿吧。":"Close your eyes and make a wish.","自由观星　·　拖动望远镜，双指或滚轮调焦":"Explore the sky · Drag to look, pinch or scroll to zoom","拖动观星　·　滚轮或双指调焦":"Drag to look · Pinch or scroll to zoom","声音暂未启动，请轻触右上角音符。":"Tap the music note to start sound.","愿你有勇气奔赴远方，":"May you find the courage to fly,","也有一盏灯，值得你归来。":"and a light to guide you home.","玻璃信笺　·　A WINTER WISH":"A WINTER WISH","午夜奇迹　·　THE MIDNIGHT MIRACLE":"THE MIDNIGHT MIRACLE","请检查字数和表情后再复制。":"Check the length and any incomplete emoji.",已复制:"Copied",现有公开站兼容版:"Original site","请发完整链接，含 # 后的文字。":"Include everything after the # when sharing.","长按下方文字，复制整条链接。":"Press and hold below to copy the entire link.","按 H 或轻触画面可恢复界面":"Tap the view or press H to bring controls back.","保存失败，请稍后重试":"Unable to save. Try again in a moment.","已请求下载 Christmas-Nocturne-L.png，请查看浏览器下载列表":"Look for Christmas-Nocturne-L.png in Downloads.",跳过运镜:"Skip intro",望向树顶:"Look up","为我引路 · 树下":"Guide me to the tree",抬头看星光:"Look up at the star","为我引路 · 礼盒":"Find the gifts","为我引路 · 线索":"Follow a clue",放下望远镜:"Step away",查看信箱:"Mailbox",打开绿色礼盒:"Open green gift",读金色回忆:"Read memories",重读留言:"Read again","用左下摇杆走近，或点「漫游」前往。":"Use the joystick to move closer, or open Map.","按 W 走近，或点「漫游」前往。":"Press W to move closer, or open Map.","还有几缕微光，在回来的路上。":"A few lights are still finding their way home.",寄往冬夜:"Winter Post","这里是写信给 L 的地方。在线寄信暂未开放，你可以在树下的绿色礼盒读到 L 的公开信。":"The mailbox is closed for now. A letter from L awaits you in the green gift under the tree.",一枚引路星:"The Guiding Star",一只报喜铃:"Bells of Joy",一封冬夜来信:"A Winter Letter","这封来信，写给每一位走进冬夜的人。":"For everyone who steps into this winter night.",阅读公开信:"Read the letter",树顶的星星:"The Treetop Star","如果你也想许愿，沿灯光找找五只遗落的圣诞袜。":"If you have a wish, follow the lights and look for five lost stockings.","写一份可分享的祝福，或读枝头获准公开的回忆。":"Write a wish to share, or read the memories left among the branches.",封存星光:"Starlight in Glass",初雪:"First Snow",平安铃:"A Bell for Safe Travels",金色回忆:"Golden Memories","有人把一颗星星留在了松枝间。":"Someone left a star among the fir branches.","这一片雪，过了冬天也不会融化。":"This flake will outlast the winter.","铃声响起时，愿远行的人平安。":"As the bell rings, may all who travel be safe.","信封旁的金色星光，来自别人留下的祝福。":"The gold around the envelope shines with wishes left by others.","玻璃里有一封很小的信。":"A tiny letter rests inside the glass.",雪松的低音:"The low voice of cedar",铃铛的回声:"An echo of bells",琥珀色和弦:"A chord of amber",玻璃上的月光:"Moonlight on glass","五束微光正飞向树顶。山丘上也看得见。":"Five lights rise to the treetop, visible from the hill.","此浏览器未启用 WebGL 2":"WebGL 2 is unavailable",可用画幅较小:"Limited display resolution",三维画面初始化失败:"The 3D scene could not load","冬夜之灵　·　L":"The Breath of Winter · L","愿每一盏灯，都照亮回家的路。":"May every light show you the way home.",静态画廊:"Gallery",重试三维:"Retry 3D","正在恢复画面…":"Restoring the scene…"},ff="winter.preview.L.language",el=/[\u3400-\u9fff]/;function Xv(){try{const i=localStorage.getItem(ff);if(i==="zh"||i==="en")return i}catch{}return/^zh(-|$)/i.test(navigator.language)?"zh":"en"}let jo=Xv();const Es=()=>jo==="en",df=new Set;function nl(i){df.add(i)}const ca=new WeakMap,pf=["aria-label","title","placeholder"];function zo(i){if(!el.test(i))return i;const t=i.trim();if(Object.hasOwn(ja,t))return i.replace(t,ja[t]);if(t.startsWith("再读一封　"))return t.replace("再读一封　","Another · ");if(/^删除第 \d+ 份祝福$/.test(t))return"Delete wish "+t.split(" ")[1];if(/^圣诞袜 \d\/5$/.test(t))return t.replace("圣诞袜","Socks");if(/^◇　线索 \d$/.test(t))return t.replace("线索","Clue");if(t.startsWith("✧　")&&t.includes(" · "))return"✧  "+t.split(" · ")[1];if(t.endsWith("，取消引路"))return zo(t.slice(0,-5))+", end trail";if(t.includes("　·　L")&&t.startsWith("冬夜序曲"))return"Christmas Nocturne · L";if(t.includes("　")&&t.split("　").length===2&&ja[t.split("　")[0]])return zo(t.split("　")[1]);for(const e of[`
`,"　·　"," · "])if(t.includes(e))return t.split(e).map(zo).join(e);return i}function $i(i){return Es()?zo(i):i}function mf(i,t){ca.set(i,t),i.data=$i(t)}function yn(i,t){if(i.childNodes.length===1&&i.firstChild instanceof Text&&ca.get(i.firstChild)===t)return;const e=document.createTextNode("");mf(e,t),i.replaceChildren(e)}function Fr(i,t,e){i.setAttribute("data-zh-"+t,e),i.setAttribute(t,$i(e))}function Yv(i){const t=document.createTreeWalker(i,NodeFilter.SHOW_TEXT);for(;t.nextNode();){const e=t.currentNode;!ca.has(e)&&el.test(e.data)&&!e.parentElement?.closest("script,style,textarea,[data-language]")&&mf(e,e.data)}for(const e of pf)for(const n of i.querySelectorAll("["+e+"]")){const s=n.getAttribute(e);el.test(s)&&Fr(n,e,s)}}function au(){document.documentElement.lang=Es()?"en":"zh-CN",document.title=Es()?"Christmas Nocturne — A Living Painting by L":"Christmas Nocturne · 冬夜序曲 — L";const i=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);for(;i.nextNode();){const t=i.currentNode,e=ca.get(t);e!==void 0&&(t.data=$i(e))}for(const t of pf){const e="data-zh-"+t;for(const n of document.querySelectorAll("["+e+"]"))n.setAttribute(t,$i(n.getAttribute(e)))}for(const t of document.querySelectorAll("[data-language]"))t.ariaPressed=String(t.dataset.language===jo);df.forEach(t=>t())}function gf(){Yv(document.body);for(const i of document.querySelectorAll(".language"))if(!i.childElementCount)for(const[t,e]of[["zh","中文"],["en","EN"]]){const n=document.createElement("button");n.type="button",n.lang=t,n.dataset.language=t,n.textContent=e,n.onclick=()=>{jo=t==="zh"?"zh":"en";try{localStorage.setItem(ff,jo)}catch{}au()},i.append(n)}au()}const Ar=[{place:1,seconds:5.8,from:[-.9,2.64,23.85],to:[.39,2.1,19.14],focus:[1.46,2.07,14],end:[.58,3.96,0],lens:[45,59],bow:.22},{place:2,seconds:5.1,from:[-7.48,2.31,11.33],to:[-10.73,1.76,9.94],focus:[-9.88,1.55,6.1],end:[-10.03,1.79,5.98],lens:[37,58],bow:-.21},{place:4,seconds:6.1,from:[8.58,3.18,15.62],to:[11.21,2.3,12.44],focus:[10.89,2.72,4.32],end:[10.67,2.19,5.93],lens:[40,73],bow:.17},{place:3,seconds:5.1,from:[9.43,3.89,21.62],to:[7.69,3.86,21.25],focus:[8.08,3.8,17.65],end:[7.99,4.31,17.5],lens:[36,56],bow:.12},{place:3,seconds:6.3,from:[5.17,4.13,15.94],to:[5.73,4.54,15.35],focus:[.29,4.84,0],end:[-2,13.92,0],lens:[49,63],bow:.09},{place:0,seconds:5.3,from:[-1.8,1.38,3.91],to:[.84,2.65,3.65],focus:[-.43,1.31,1],end:[.21,3,1],lens:[33,47],bow:.23},{place:0,seconds:7.2,from:[2.9,2.19,9.86],to:[-.53,2.08,11.52],focus:[.05,3.28,0],end:[0,3.07,0],lens:[45,61],bow:.36}],jv=[["广场",6,.75],["木屋",2,.31],["望远镜",3,.52],["山丘",4,.38]];function il(i,t,e){const{from:n,to:s,focus:r,end:o,lens:a,bow:c,place:l}=Ar[i],f=t*t*(3-2*t),h=Math.sin(f*Math.PI),u=new N(...n).lerp(new N(...s),f);u.z+=h*c,u.y+=h*.09;const d=new N(...r).lerp(new N(...o),.5-.5*Math.cos(Math.PI*t)),p=Math.atan2(u.x-d.x,u.z-d.z),v=Math.atan2(d.y-u.y,Math.hypot(u.x-d.x,u.z-d.z))-(i===4?.106*Xt.smoothstep(e,.55,1.1):0),g=Xt.lerp(a[0],a[1],1-Xt.smoothstep(e,.5,1.1));return{p:u,yaw:p,pitch:v,place:l,fov:g+Xt.clamp((.46-e)*98,0,13)}}class vf{constructor(t,e,n){this.ctx=t,this.changed=n;const s=this.media;s.preload="none",this.gain=t.createGain(),this.gain.gain.value=0,t.createMediaElementSource(s).connect(this.gain).connect(e),s.addEventListener("loadedmetadata",()=>{this.seek(),this.note("metadata")}),s.addEventListener("progress",()=>{const r=this.session;if(!r||!s.buffered.length)return;const o=s.buffered.end(s.buffered.length-1);o>r.buffered+.02&&(r.buffered=o,r.touched=performance.now())}),s.addEventListener("timeupdate",()=>{const r=this.session;r&&s.currentTime!==r.lastTime&&(r.lastTime=s.currentTime,r.touched=performance.now())}),s.addEventListener("waiting",()=>{this.session&&!this.dormant&&!this.failure&&!this.media.paused&&(this.envelope(0,.018),this.status("waiting"))}),s.addEventListener("playing",()=>{const r=this.session;if(!r||this.dormant){s.pause();return}s.paused||s.seeking||s.readyState<2||(!r.started&&s.duration&&Math.abs(s.currentTime-this.target(r))>.35&&this.align(),r.started=!0,r.touched=performance.now(),this.status("playing"))}),s.addEventListener("error",()=>{const r=s.error?.code;r&&this.session&&!this.dormant&&this.fail(r===3?"decode":r===2?"network":"output","media "+r)}),s.addEventListener("ended",()=>{s.ended&&this.end()})}ctx;changed;media=new Audio;gain;session;seeking=!1;targetLevel=0;low=!1;checked=0;runway=0;ticket=0;timer=0;retryTimer=0;dormant=!1;stage="idle";trace=[];failure;loading=!1;onEnd=t=>{};note(t){const e=this.session?.cue.url.split("/").at(-1)??"—";this.trace.push(Math.round(performance.now())+" "+e+" "+t),this.trace.length>14&&this.trace.shift()}status(t,e){t===this.stage&&e===this.failure||(this.stage=t,this.failure=e,this.loading=["request","waiting","retry"].includes(t),this.note(t+(e?" "+e:"")),this.changed())}get cue(){return this.session?.cue}get position(){return this.media.currentTime}get remaining(){return Number.isFinite(this.media.duration)?Math.max(0,this.media.duration-this.position):1/0}prime(){if(this.session||this.dormant||this.media.hasAttribute("src"))return;const t=atob("UklGRiQBAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQABAAA=");this.media.src="data:audio/wav;base64,"+btoa(t+"".repeat(256)),this.media.play().catch(()=>{})}get playing(){return!this.dormant&&!this.media.paused&&this.stage==="playing"}align(){this.seeking=!0,this.seek()}get diagnostic(){const t=this.media;return[this.stage+" · buffer "+this.ahead().toFixed(2)+"s · context "+this.ctx.state+" · media "+t.readyState+"/"+t.networkState,t.error?"MediaError "+t.error.code:"",...this.trace].filter(Boolean).join(`
`)}target(t){const e=t.cue.inPoint+Math.max(0,t.clock());return t.cue.loop&&Number.isFinite(this.media.duration)?e%this.media.duration:e}seek(){if(!this.seeking||!this.session||!Number.isFinite(this.media.duration))return;this.seeking=!1;const t=Math.min(this.target(this.session),Math.max(0,this.media.duration-.03));if(Math.abs(this.media.currentTime-t)>.09)try{this.media.currentTime=t}catch{}}play(){const t=this.media,e=++this.ticket,n=this.session;if(n){n.touched=performance.now(),this.status("request"),clearInterval(this.timer),this.timer=window.setInterval(()=>{this.session!==n||this.dormant||!this.loading||performance.now()-n.touched>1e4&&this.fail("network","no transfer or playback progress")},1e3);try{t.play().catch(s=>{e!==this.ticket||this.dormant||this.fail(s?.name==="NotAllowedError"?"gesture":s?.name==="NotSupportedError"?"output":"network",String(s?.name??"play"))})}catch{this.fail("output","play threw")}}}start(t,e){this.cue!==t&&(this.clear(),this.session={cue:t,clock:e,attempt:0,touched:performance.now(),started:!1,buffered:0,lastTime:-1},this.load())}load(){const t=this.session;if(!t||this.dormant)return;t.touched=performance.now(),t.buffered=0,t.lastTime=-1,t.started=!1,this.checked=0,this.low=!1,this.runway=0,this.seeking=!0,this.media.loop=!!t.cue.loop;const e=new URL(t.cue.url,document.baseURI);t.attempt&&e.searchParams.set("retry","1"),this.media.src=e.href,this.play()}fail(t,e){const n=this.session;if(!n||this.stage==="retry"||this.stage==="failed")return;if(this.note(e),++this.ticket,this.media.pause(),t==="gesture"||n.attempt>=1){clearInterval(this.timer),this.status("failed",t);return}n.attempt++;const s=this.media.currentTime;n.started&&(!Number.isFinite(n.cue.length)||n.cue.loop)&&(n.clock=()=>Math.max(0,s-n.cue.inPoint)),this.status("retry"),this.retryTimer=window.setTimeout(()=>{this.session===n&&this.load()},420)}retry(){const t=this.session;if(t){if(this.failure==="gesture"){this.play();return}this.failure&&(t.attempt=0,this.load())}}ahead(){const t=this.media,e=t.buffered,n=t.currentTime;for(let s=0;s<e.length;s++)if(e.start(s)<=n+.01&&e.end(s)>=n)return e.end(s)-n;return 0}envelope(t,e){t===this.targetLevel||t>0&&Math.abs(t-this.targetLevel)<8e-4||(this.targetLevel=t,this.gain.gain.setTargetAtTime(t,this.ctx.currentTime,e))}level(t){const e=this.ctx.currentTime;if(!this.playing||this.media.seeking||this.media.readyState<2){this.envelope(0,.02);return}if(e>=this.checked){this.checked=e+.06,this.runway=this.ahead();const n=this.media.buffered.length>0&&this.runway<(this.low?.48:.16)&&this.remaining>this.runway+.12&&this.media.readyState<4;n!==this.low&&(this.note(n?"low buffer":"buffer restored"),this.low=n)}this.envelope(this.low?0:t,this.low?.025:.095)}suspend(){this.dormant=!0,this.silence(),++this.ticket,clearTimeout(this.retryTimer),clearInterval(this.timer),this.media.pause()}resume(){if(!(!this.dormant||(this.dormant=!1,!this.session||this.failure))){if(this.stage==="retry"){this.load();return}this.play()}}end(){const t=this.cue;t&&(this.clear(),this.onEnd(t))}silence(){this.targetLevel=0;const t=this.gain.gain;t.cancelScheduledValues(this.ctx.currentTime),t.setValueAtTime(0,this.ctx.currentTime)}clear(){++this.ticket,clearTimeout(this.retryTimer),clearInterval(this.timer),this.session=void 0,this.media.pause(),this.media.hasAttribute("src")&&(this.media.removeAttribute("src"),this.media.load()),this.silence(),this.status("idle")}}const Zv="/p8c1-preview/assets/noel.mp3",Jv="/p8c1-preview/assets/light.mp3",$v="/p8c1-preview/assets/sleigh.mp3",Kv="/p8c1-preview/assets/time.mp3",Qv="/p8c1-preview/assets/home.mp3",la={noel:Zv,carol:Jv,sleigh:$v,time:Kv,home:Qv},sl=$r().get("encore"),Pi=sl==="time"||sl==="home",ws=sl==="home"?"home":"time",dn={first:9,ink:11.64,crest:ws==="home"?20.52:19.98,get name(){return this.crest+.95},get wish(){return this.name+4.2},end:39};function tx(i){if(i<dn.ink)return i;const t=17.59;return i>=dn.crest?t+i-dn.crest:dn.ink+(i-dn.ink)*(t-dn.ink)/(dn.crest-dn.ink)}const Cr=.26;function ex(i){const t=Math.round(i.sampleRate*Cr);for(let e=0;e<i.numberOfChannels;e++){const n=i.getChannelData(e);for(let s=0;s<t;s++){const r=s*Math.PI/(2*(t-1)),o=n.length-t+s;n[o]=n[o]*Math.cos(r)+n[s]*Math.sin(r)}}}function nx(i){let t;try{t=new BroadcastChannel("winter.preview.L.playback"),t.onmessage=e=>{e.data==="listen"&&i()}}catch{}return()=>t?.postMessage("listen")}const xf="/p8c1-preview/assets/piano.mp3",Ye=Xt.smoothstep,ii=5.4,_n=[0,10.4,20.1,28.8+ii,41.6+ii,51.9+ii,60+ii],ix=i=>i-ii*Ye(i,21.06,_n[3]),Dn={spark:_n[2]+.96,hush:30.12,strings:_n[3],ridge:_n[4],road:_n[5],end:_n[6]};function sx(i){const{spark:t,strings:e,ridge:n,road:s}=Dn,r=Ye(i,e,39.65+ii)*(1-Ye(i,n,s+.55)),o=Ye(i,n-1,s+.8),a=Ye(i,t,t+1.1);return{s:i,paintTime:ix(i),tide:r,dawn:o,windows:Ye(i,6.2,19),rise:1.02*a+5.63*Ye(i,t+.29,27.22)+1.35*Ye(i,27.22,29.86),glow:.28+.38*Ye(i,16,30)+1.04*r-.31*Ye(i,44+ii,56+ii),flakes:.37+.5*a-.52*r+.42*o}}const Za=[{url:xf,inPoint:0,length:Dn.hush,fade:1.6,tail:1.13,level:.737},{url:la.home,inPoint:.15,length:29.24,fade:5.5,tail:7.2,level:.32}];function rx(i){const e=new Me,n=new Float32Array(288);for(let a=0;a<96;a++)n[a*3]=a%3-1,n[a*3+1]=a*31%97/97,n[a*3+2]=a*73%101/101;e.setAttribute("position",new un(n,3));const s={value:0},r=new Se({uniforms:{at:s},depthWrite:!1,transparent:!0,blending:jn,vertexShader:`
  uniform float at;varying float light;
  void main(){
   float lane=position.x,seed=position.z;
   float t=clamp((at-19.91-position.y*5.59)/(8.77+seed*1.75),0.,1.);
   float u=t*t*(3.-2.*t),turn=lane*.39+sin(u*8.2+lane*.5-1.63)*.24+smoothstep(.53,1.,u)*1.84;
   float h=.48+u*5.95;
   float radius=(1.-u)*2.75+.25;
   vec3 world=vec3(sin(turn)*radius,h,cos(turn)*radius);
   world+=vec3(.128*sin(at+seed*27.),.15*seed,.14*cos(27.*seed))*sin(u*3.14159);
   vec4 p=modelViewMatrix*vec4(world,1.);
   light=smoothstep(.0,.17,t)*(1.-smoothstep(.87,1.,t))*(.61+.21*sin(2.1*at+seed*19.));
   gl_Position=projectionMatrix*p;
   gl_PointSize=clamp((18.+18.*seed)/max(.68,-p.z),3.2,17.);
  }`,fragmentShader:`
   varying float light;
   void main(){
    float r=length(gl_PointCoord-.5)*2.;
    float v=pow(max(0.,1.-r),2.);
    gl_FragColor=vec4(1.,.63,.258,light*(.54*v+smoothstep(.65,.975,1.-r)));
   }`}),o=new Ss(e,r);return o.frustumCulled=!1,i.add(o),(a,c)=>{o.visible=!c&&a>20.2&&a<36.94,s.value=a}}function ox(i){if(!new URLSearchParams(location.search).has("january"))return;const t=rx(i),e=Es(),n=document.createElement("section");document.body.classList.add("january"),n.id="solstice",n.innerHTML=`<div id="spliceSnow"></div><div id="threshold">
 <small>DEC 31 &nbsp; · &nbsp; JAN 01 &nbsp; / &nbsp; 2027</small><h1>Christmas <i>Nocturne</i></h1>
 <p>${e?"New Year’s Eve":"冬夜序曲"}</p>
 <a href="./" id="backWinter">‹　${e?"Back to the world":"返回冬夜"}</a>
 <button id="beginSnow" disabled>${e?"Stay for the snow":"听雪"} &nbsp; ◇</button>
 <em>A Living Painting by L</em></div>
 <div id="winterVerse"></div>
 <div id="projection"><button id="quietSnow"></button><button id="cutSnow">${e?"Leave":"退出"}</button></div>`,document.body.append(n);const s=I=>n.querySelector("#"+I),r=s("beginSnow"),o=s("quietSnow"),a=s("cutSnow"),c=s("spliceSnow"),l=s("threshold"),f=s("winterVerse");let h=-1,u,d,p,v,g=!1,m=.42,y=-1,x=!1;try{g=localStorage.getItem("winter.preview.L.sound")==="false",m=Xt.clamp(Number(localStorage.getItem("winter.preview.L.volume")??42)/100,0,1)}catch{}function _(){o.textContent=g||!m?e?"Sound off":"静音":e?"Sound on":"有声",o.ariaPressed=String(!g&&!!m),p&&u&&p.gain.setTargetAtTime(g||h<0?0:m,u.currentTime,.22)}function E(){if(!u){u=new AudioContext,p=u.createGain(),p.gain.value=0,p.connect(u.destination),d=new vf(u,p,()=>{});const I=u.createBufferSource(),F=u.createBiquadFilter();I.buffer=u.createBuffer(1,u.sampleRate*6,u.sampleRate);const H=I.buffer.getChannelData(0);for(let U=0;U<H.length;U++)H[U]=Math.random()*2-1;F.frequency.value=376,I.loop=!0,v=u.createGain(),v.gain.value=.036,I.connect(F).connect(v).connect(p),I.start()}u.resume().catch(()=>{}),d?.resume(),M()}function M(){const I=h<Dn.hush?0:h>=Dn.strings&&h<Dn.strings+Za[1].length?1:-1;if(I!==y&&d&&(y=I,I<0?d.clear():d.start(Za[I],()=>Math.max(0,h-(I?Dn.strings:0)))),I>=0&&d){const F=Za[I],H=h-(I?Dn.strings:0);d.level(F.level*Ye(H,0,F.fade)*(1-Ye(H,F.length-F.tail,F.length)))}v&&u&&v.gain.setTargetAtTime((.032+.023*Ye(h,27.6,31.6)*(1-Ye(h,34,39)))*(1-Ye(h,53+ii,Dn.end)),u.currentTime,.26)}_(),o.onclick=()=>{g=!g,h>=0&&!g&&m&&(E(),d?.failure&&d.retry()),_()};function b(){h=-1,y=-1,S=-1,d?.clear(),l.hidden=!1,a.hidden=!0,f.textContent="",r.textContent=e?"Watch again":"再看一遍",_()}a.onclick=b,a.hidden=!0,r.onclick=()=>{if(h=0,y=-1,l.hidden=!0,a.hidden=!1,x=!0,!g&&m)try{E()}catch{g=!0}_()},window.addEventListener("keydown",I=>{I.key==="Escape"&&h>=0&&b()},!0);const A=()=>{d?.suspend(),u?.suspend().catch(()=>{})},w=()=>{!document.hidden&&h>=0&&!g&&(d?.resume(),u?.resume().catch(()=>{}))};document.addEventListener("visibilitychange",()=>document.hidden?A():w()),window.addEventListener("pagehide",A),window.addEventListener("pageshow",w);let S=-1;const R=[[2.15,9.64,"冬夜已至，我想留下这片雪","Winter has come. I wish this snow could stay."],[11.92,19.35,"有些日子，已悄然走远","Some days have quietly slipped away."],[Dn.spark,30.25,"有些微光，仍在闪烁","A few lights still flicker."],[Dn.ridge+.74,Dn.road-.69,`愿我们带着旧日的温柔
走向尚未命名的明天`,`May we carry the tenderness of days gone by
into a tomorrow still unnamed.`],[Dn.road+.53,56.45+ii,"2027  ·  新岁安好","2027  ·  A gentle year ahead"],[56.54+ii,Dn.end,"A Living Painting by L","A Living Painting by L"]];return(I,F,H,U)=>{U&&r.disabled&&(r.disabled=!1),h>=0&&(h+=document.hidden||x?0:F,x=!1,h>=Dn.end?b():g||M());const k=Math.max(0,h),O=sx(k);t(O.paintTime,H);const z=Math.max(0,_n.findIndex(et=>et>k)-1);let W=z===2?(O.paintTime-_n[2])/(_n[3]-ii-_n[2]):(k-_n[z])/(_n[z+1]-_n[z]);H&&(W=.52);const K=il([0,2,5,6,4,0][z],z===0?W*.58:z===5?.57-.51*W:z===3?.14+W*.84:z===4?.13+.85*W:W,I.aspect);I.position.copy(K.p),I.zoom=1,z===2&&(I.position.z+=1.07);const rt=Ye(I.aspect,.52,1.15),vt=H?0:z===3?(.28+.125*rt)*Ye(W,.29,.99):z===4?.12-.65*Ye(W,.12,1):z===5?.063*(1-W):0;I.rotation.set(K.pitch+vt,K.yaw-(z===4?.14*Math.sin(W*Math.PI):0),0,"YXZ"),I.fov=K.fov-(z===2?-5:0)+(z===3?10*Ye(W,.04,.91):0),I.updateProjectionMatrix(),I.updateMatrixWorld();const Lt=z===2?.96:z===5?.49:.62,It=h<0?0:Math.max(1-Ye(k-_n[z],0,Lt),Ye(k,_n[z+1]-Lt,_n[z+1]));c.style.opacity=String(It);const Wt=R.findIndex(([et,nt])=>k>=et&&k<=nt);if(S!==Wt&&(S=Wt,f.textContent=Wt<0?"":R[Wt][e?3:2],f.classList.toggle("wish",Wt===3),f.classList.toggle("newDawn",Wt===4),f.classList.toggle("signed",Wt===5),f.lang=e||Wt===5?"en":"zh-CN"),Wt>=0){const[et,nt]=R[Wt];f.style.opacity=String(Ye(k,et,et+(Wt>=4?.76:1.24))*(1-Ye(k,nt-(Wt>=4?.83:1.33),nt)))}return n.dataset.shot=String(z),n.dataset.clock=k.toFixed(3),n.dataset.rise=O.rise.toFixed(3),O}}const _f="https://christmas-nocturne.github.io/",rl=_f,ax=["to","message","from"],cx=[24,96,24];function yf(i){const t=new URLSearchParams;return ax.forEach((e,n)=>t.set(e,i[n])),t}function Mf(i){return i.length===3&&i.every((t,e)=>t.length<=cx[e]&&!/[\uD800-\uDFFF]/u.test(t))}function wf(i){if(!Mf(i))throw Error("请检查字数或不完整的表情。");const t=i.join(""),e=new TextEncoder().encode(t),n=e.length>t.length*2,s=new Uint8Array(4+(n?t.length*2:e.length));if(s.set([n?2:1,...i.map(r=>r.length)]),n)for(let r=0;r<t.length;r++){const o=t.charCodeAt(r);s[4+2*r]=o&255,s[5+2*r]=o>>8}else s.set(e,4);return"#g="+btoa(String.fromCharCode(...s)).replaceAll("+","-").replaceAll("/","_").replace(/=+$/,"")}function ol(i){const t=new URLSearchParams,e=new URLSearchParams(i.slice(1));if(e.has("winter"))return new URLSearchParams({winter:""});if(!e.has("g"))return e;const n=e.get("g");if(!/^[\w-]{6,390}$/.test(n))return t;try{const s=Uint8Array.from(atob(n.replaceAll("-","+").replaceAll("_","/")),h=>h.charCodeAt(0)),[r,o,a,c]=s;if(r!==1&&r!==2)return t;const l=new TextDecoder(r===2?"utf-16le":"utf-8",{fatal:!0,ignoreBOM:!0}).decode(s.subarray(4));if(o+a+c!==l.length)return t;const f=[l.slice(0,o),l.slice(o,o+a),l.slice(o+a)];return Mf(f)&&wf(f)===i?yf(f):t}catch{return t}}function lx(i,t=globalThis.location?.origin){const e=wf(i),n="#"+yf(i).toString();return t+"/"===rl?rl+(e.length<n.length?e:n):_f+n}function hx(i,t){const e=document.getElementById("menu"),n=document.getElementById("wish"),s=new tr,r=new Ll(-1,1,1,-1,.1,10);r.position.z=4;const o=new mt(1,1),a={value:0},c=new Se({uniforms:{world:{value:i},sky:{value:t},size:{value:o},clock:a},depthTest:!1,depthWrite:!1,transparent:!0,vertexShader:`varying vec2 st,screen;
   void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);screen=.5+.5*gl_Position.xy;}`,fragmentShader:`varying vec2 st,screen;
   uniform vec2 size;uniform float clock;
   uniform sampler2D world; uniform samplerCube sky;
   float sq(vec2 v){return dot(v,v);}
   float star(vec2 p,float r){
    p=abs(p)/r;
    return exp(-6.*length(p))+.9*exp(-38.*min(p.x,p.y)-1.8*max(p.x,p.y));
   }
   // Six growing branches with paired oblique spurs etched along each edge.
   float ice(vec2 p){
    float a=mod(atan(p.y,p.x)+.524,1.0472)-.524;
    vec2 q=length(p)*vec2(cos(a),abs(sin(a)));
    float stem=max(q.y,q.x-1.);
    float j=clamp(floor((q.x-q.y-.16)/.2+.5),1.,3.);
    float side=max(abs((q.x-.16-.2*j)-q.y)*.72,q.y-.31+.056*j);
    return (1.-smoothstep(.005,.033,min(side,stem)))*(1.-smoothstep(.84,1.,length(p)));
   }
   void main(){
    vec2 q=(st-.5)*size,h=.5*size;
    vec2 corner=abs(q)-h+vec2(20.);
    vec2 outer=max(corner,0.);
    float d=20.-length(outer)-min(0.,max(corner.x,corner.y));
    if(d<0.)discard;
    float bevel=1.-smoothstep(0.,8.,d);
    vec2 n=normalize(outer+.001*(corner.x>corner.y?vec2(1.,0.):vec2(0.,1.)))*sign(q);
    vec2 normal=.72*n*bevel+.075*(st-.5);
    vec2 uv=screen-.027*normal;
    vec4 under=texture2D(world,uv);
    vec3 refl=textureCube(sky,normalize(vec3(normal*2.8+st-.5,1.-bevel))).rgb;
    vec3 pigment=mix(vec3(.014,.047,.128),vec3(.067,.197,.304),st.y*.65);
    float wash=exp(-abs(st.y-.83+.34*st.x)*7.);
    vec3 col=pigment+mix(under.rgb,refl,.42)*(.27+.48*bevel)+vec3(.035,.09,.102)*wash;
    col+=vec3(.21,.38,.45)*bevel*(.55+.38*dot(n,vec2(-.6,.8)));
    col+=vec3(.43,.62,.69)*exp(-1.85*abs(d-1.4))+.33*vec3(.62,.91,1.)*exp(-2.4*abs(d-7.5));
    float light=sin(clock*.68)*.4+.58;
    vec2 k=h-abs(q);
    if(k.x<103.&&k.y<103.&&q.x*q.y<0.){
     vec2 a=k-vec2(17.,22.);
     col+=vec3(.55,.8,1.)*(.72*ice(a/46.)+.42*ice((a-vec2(44.,-8.))/16.)+.51*ice((a-vec2(-4.,43.))/20.));
     col+=vec3(1.,.81,.43)*star(a-vec2(26.,15.),12.)*light;
    }
    float sweep=exp(-abs(st.x+.46*st.y-.67-.6*sin(clock*.35))*28.);
    col+=vec3(.099,.19,.22)*sweep*(.13+bevel);
    col+=vec3(1.,.79,.43)*star(vec2(q.x,k.y-8.),14.)*(1.-.4*light);
    gl_FragColor=vec4(col,.91+.08*bevel);
   }`}),l=new ne(new sn,c);l.frustumCulled=!1,s.add(l);let f,h=!0;const u=new ResizeObserver(()=>{h=!0});return u.observe(e),u.observe(n),window.addEventListener("resize",()=>{h=!0}),(d,p)=>{const v=e.open&&e.classList.contains("crystal")?e:!n.hidden&&!document.body.classList.contains("miracle")?n:void 0;if(!v){f=void 0;return}if(v!==f||h){f=v,h=!1;const g=v.getBoundingClientRect(),m=innerWidth,y=innerHeight;o.set(g.width,g.height),l.scale.set(2*g.width/m,2*g.height/y,1),l.position.set((g.left+g.right)/m-1,1-(g.top+g.bottom)/y,0)}a.value=p,d.autoClear=!1,d.render(s,r),d.autoClear=!0}}class ux{room=new tr;camera=new Un(32,1,.01,20);turntable=new De;wash={value:0};pointer;yaw=0;tilt=0;size=0;near=!1;radius=1;amount=0;portrait=!1;anchors=new mt;bounds=new vi;note=document.getElementById("note");item;copies=new Map;get active(){return!!this.item}get info(){return this.active?{x:this.anchors.x,y:this.anchors.y,r:this.size,turn:this.yaw}:null}constructor(t){const e=new Xo(16769970,2.1),n=new Xo(10014463,2.7);e.position.set(-2,4,3),n.position.set(2,1,-1),this.room.add(e,n,new Qu(16773855,9537452,1.44),this.turntable);const s=new ne(new sn(2,2),new Se({depthTest:!1,depthWrite:!1,transparent:!0,uniforms:{amount:this.wash},vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=vec4(p,0.,1.);}",fragmentShader:`varying vec2 p;uniform float amount;
    void main(){
     float edge=smoothstep(.04,1.31,length(p));
     gl_FragColor=vec4(mix(vec3(.061,.118,.227),vec3(.017,.039,.101),edge),amount*(.68+.135*edge));
    }`}));s.frustumCulled=!1,s.renderOrder=-100,this.background.add(s);const r=o=>{!this.active||this.pointer||(t.setPointerCapture(o.pointerId),this.pointer={id:o.pointerId,x:o.clientX,y:o.clientY})};t.addEventListener("pointerdown",r),t.addEventListener("pointermove",o=>{!this.active||this.pointer?.id!==o.pointerId||(this.rotate((o.clientX-this.pointer.x)*.009,(o.clientY-this.pointer.y)*.008),this.pointer.x=o.clientX,this.pointer.y=o.clientY)}),t.addEventListener("lostpointercapture",()=>this.pointer=void 0),window.addEventListener("keydown",o=>{!this.active||!o.key.startsWith("Arrow")||(this.rotate(o.key==="ArrowLeft"?-.08:o.key==="ArrowRight"?.08:0,o.key==="ArrowDown"?.065:o.key==="ArrowUp"?-.065:0),o.preventDefault())})}background=new tr;rotate(t,e){this.yaw=Xt.clamp(this.yaw+t,-1.1,1.1),this.tilt=Xt.clamp(this.tilt+e,-.59,.59)}open(t){this.item=t;const e=this.copies.get(t)??t.clone();this.copies.set(t,e),e.visible=!0,e.position.set(0,0,0),e.rotation.set(0,0,t.rotation.z),e.scale.setScalar(1),this.bounds.setFromObject(e,!0);const n=this.bounds.getCenter(new j);let s=0;const r=new j;e.traverse(o=>{if(!(o instanceof ne))return;const a=o.geometry.attributes.position;for(let c=0;c<a.count;c++)s=Math.max(s,r.fromBufferAttribute(a,c).applyMatrix4(o.matrixWorld).distanceToSquared(n))}),this.radius=Math.sqrt(s),e.position.sub(n),this.turntable.add(e),this.near=!1,this.yaw=-.105,this.tilt=.05,document.body.classList.add("showpiece")}close(){this.item&&(this.turntable.clear(),this.item=void 0,this.pointer=void 0,document.body.classList.remove("showpiece"))}detail(){return this.near=!this.near,this.near}animate(t){this.amount=Te(t)}draw(t,e){if(!this.active||this.amount<=0)return;const n=e.clientWidth,s=e.clientHeight,r=this.note.getBoundingClientRect();this.portrait=n<=740&&s>n;const o=this.portrait?n:r.left,a=this.portrait?r.top:s,c=Math.min(o,a);this.size=c*(this.near?.402:this.portrait?.314:.263);const l=o*.5,f=a*.49;this.anchors.set(l,f);const h=this.camera;h.position.z=3.5,h.setViewOffset(n,s,n/2-l,s/2-f,n,s);const u=h.position.z,d=this.size*2*Math.tan(h.fov*Math.PI/360)/s,p=u*d/Math.sqrt(1+d*d);this.turntable.rotation.set(this.tilt,this.yaw,0,"YXZ"),this.turntable.scale.setScalar(p/this.radius*(.62+.38*this.amount)),this.turntable.position.y=-.42*(1-this.amount),this.wash.value=this.amount,t.autoClear=!1,t.clearDepth(),t.render(this.background,h),t.render(this.room,h),t.autoClear=!0}}const Vn=i=>document.getElementById(i),_i=(i,t)=>yn(Vn(i),t);function fx(i,t,e){const n={move:["01　迈出一步",i?"推一下左下角的摇杆，松手就停。":"按住 W 向前走，松开就停。",i?"pad":"",i?"◎":"W"],look:["02　看看四周",i?"在空处用一根手指滑动。":"按住鼠标，在空处拖动。","","↔"],approach:["03　走近一点","选引路，沿星屑走向树下。","nearby","✧"],touch:["03　触碰",i?"轻触一件物品，或点下方亮起的按钮。":"点击附近的物品，或按 E。","interact","✧"],map:["04　选个去处","点「漫游」看看可以去哪里。","map","◇"],photo:["05　留下此刻","点「摄影」，试试推荐机位。","photo","▣"],spots:["05　选个角度","点「机位」，选一幅喜欢的风景。","spots","▣"],leave:["05　停在这里","可隐藏界面直接截屏。点「返回」继续。","leave","▣"],sound:["06　听一听","点右上角音符开启声音。","sound","♪"]};_i("moveMark",i?"摇杆":"WASD"),_i("moveLine",i?"左下角按住圆点，往想走的方向推。点「快走」加速。":"按 W 前进，S 后退，A / D 左右走。按住 Shift 快走。"),_i("lookMark",i?"单指":"拖动"),_i("lookLine",i?"滑动看四周，双指张开放大。设置里可调方向与速度。":"鼠标拖动画面看四周，滚轮推近或拉远。"),_i("pickMark",i?"轻触":"E"),_i("pickLine",i?"走近后轻触物品，或点出现的按钮。":"靠近后点击物品，也可对准后按 E。");let s,r=0,o=0,a=0,c="";const l=Vn("coach");let f;function h(){c&&(document.body.classList.remove("coaching"),l.hidden=!0,f?.classList.remove("beckon"),c="")}function u(p=!1){if(s){s=void 0,h();try{localStorage.setItem("winter.preview.L.encounter",p?"done":"skipped")}catch{}p&&e()}}function d(){h(),s="move",r=o=a=0}return Vn("nearby").onclick=t,Vn("quiet").onclick=()=>u(!0),Vn("finishGuide").onclick=()=>u(),{start:d,stop:u,get active(){return!!s},look(p){s==="look"&&!l.hidden&&p>=.023&&a++},pick(){(s==="touch"||s==="approach")&&(s="map")},map(){s==="map"&&(s="photo")},camera(p){p&&s==="photo"?s="spots":!p&&(s==="leave"||s==="spots")&&(s="sound")},framed(){s==="spots"&&(s="leave")},update(p,v,g,m,y){if(!s)return;if(!g||m!==(s==="spots"||s==="leave")){h();return}if(s==="move"&&(r+=p*v)>.17&&(s="look"),s==="look"&&!l.hidden&&l.dataset.step==="look"&&(o+=p)>=5&&a>=2&&(s="approach"),(s==="approach"||s==="touch")&&(s=Vn("interact").hidden?"approach":"touch"),s==="sound"&&(y||Vn("sound").disabled)){u(!0);return}const[x,_,E,M]=n[s],b=s==="spots"&&!Vn("postcards").hidden?"postcards":E,A=s==="approach"&&!Vn("way").hidden,w=s+b+A;c!==w&&(h(),c=w,_i("cueTitle",x),_i("cueLine",A?i?"推摇杆沿星屑走，滑动看脚下。":"沿星屑按 W 往前走，拖动看脚下。":_),_i("cueMark",M),Vn("cueHint").hidden=s!=="look",s==="look"&&_i("cueHint","转动太快或太慢？可在右上角「设置」中调整灵敏度"),document.body.classList.add("coaching"),l.dataset.step=s,l.hidden=!1,Vn("nearby").hidden=s!=="approach"||A,Vn("quiet").hidden=s!=="sound",f=b?Vn(b):void 0,f?.classList.add("beckon"))}}}const dx="canvas,#tools,#title button,#film button,#camera button,#coach button,#postcards button,#lingerTools button";function Ja(i,t){return i instanceof Element&&!!i.closest(t)}function px(i){for(const t of["selectstart","contextmenu","dragstart"])document.addEventListener(t,e=>{Ja(e.target,dx)&&(e.preventDefault(),t==="contextmenu"&&Ja(e.target,"canvas,#pad")&&i())},!0);document.addEventListener("touchcancel",t=>{Ja(t.target,"canvas,#pad")&&i()},{capture:!0,passive:!0})}function Sf(i,t){try{return i.setPointerCapture(t),i.hasPointerCapture(t)}catch{return!1}}function al(i,t){try{i.hasPointerCapture(t)&&i.releasePointerCapture(t)}catch{}}const ha=Array.from({length:5},(i,t)=>[[-2.45,1.63,-1.82,2.08,-2.36][t],13.7+t*2.28]),$a=[["圣诞广场","Christmas Square"],["星光小径","Starlight Path"],["低语森林","Whispering Woods"],["月光山丘","Moonlight Hill"],["冬日木屋","The Little Cabin"],["雪上的脚印","Secret Corner"]],Po=[["希望","Hope","即使还看不见远方，也请相信手中的微光。","不灭的微光","第二盏路灯下，有一截红色的毛线。"],["勇气","Courage","鸟儿不必看见风的尽头，才决定展开翅膀。","一片羽毛","听一听白桦间，谁在等春天。"],["奇迹","Wonder","今夜望远镜的另一端，也有人许下同一个愿。","一弯新月","月光最高的地方，有一只望向远方的眼睛。"],["回忆","Memory","有些日子已经走远，却仍在我们心里下雪。","雪落之心","那扇亮着的窗，守着去年的信。"],["喜悦","Joy","愿那些微不足道的快乐，也值得你郑重收藏。","一朵雪花","沿小径向西找一串小脚印，白兔在等你。"]],[cu,lu]=ha[1],Cs=[new j(cu-.29,We(cu,lu)+1.46,lu+.16),new j(-9.39,We(-9.95,6)+1.47,6.21),new j(7.46,We(8,17.65)+1.38,17.81),new j(9.74,1.96,6.19),new j(-7.29,1.73,17.99)],Dl=[[-13.6,3.6,8.2],[-12.9,7.8,5],[-14.5,10.3,8],[-11.9,16.4,7.6],[-10,15.1,5.8],[-7.4,14,6.6],[-5.5,15.4,4.7],[-4.9,17.2,4.2],[-13.8,20.8,6.2],[-8,24.2,7],[-5.7,21.4,5.7],[-3.8,24.8,8.1],[4.6,23.8,7],[12.8,19.3,6.8],[14,12.2,8.5],[13.8,6.9,6.4],[13.2,1.6,7.4],[6.3,13.1,3.7],[3.85,17.4,4.8]],Ul=[[-11.75,5.42,7],[-8.28,4.76,6.62],[-10.32,3.19,5.3],[-11.27,3.85,6.5],[-8.94,2.53,7.8],[-12.15,14.36,6.7],[-4.63,15.13,4.94],[-11.52,18.23,6.13]],Nl=[...Dl.map(([i,t,e])=>[i,t,.21*e+.24]),...Ul.map(([i,t])=>[i,t,.5]),...ha.map(([i,t])=>[i,t,.59]),[-9.95,6,1.01],[8,17.65,1.09],[12.13,6.71,.53],[-8,17.6,1.28],[-7.94,.38,2.42],[7.94,.38,2.42],[0,0,3.04]];function hu(i,t){return i<-12.34-1e-4||i>12.5+1e-4||t>24.62+1e-4||t<1.05+1.93*Xt.smoothstep(Math.abs(i),3.5,6)-1e-4||i>7.91+1e-4&&t<6.99-1e-4?!1:!Nl.some(([n,s,r])=>(i-n)**2+(t-s)**2<(r-1e-4)**2)}function pi(i,t,e){for(let n=0;n<8;n++){const s=i.x,r=i.z;i.x=Xt.clamp(i.x,-12.34,12.5),i.z=Xt.clamp(i.z,1.05+1.93*Xt.smoothstep(Math.abs(i.x),3.5,6),24.62),i.x>7.91&&i.z<6.99&&(i.x-7.91<6.99-i.z?i.x=7.91:i.z=6.99);for(const[o,a,c]of Nl){const l=i.x-o,f=i.z-a,h=l*l+f*f;if(h<c*c){const u=Math.sqrt(h);i.x=o+(u?l/u:0)*c,i.z=a+(u?f/u:1)*c}}if((i.x-s)**2+(i.z-r)**2<1e-12)break}return t!==void 0&&e!==void 0&&!hu(i.x,i.z)&&hu(t,e)&&(i.x=t,i.z=e),i}function Yr(i,t){if(Math.min(i.z,t.z)<2.981){const a=Math.ceil(Math.hypot(i.x-t.x,i.z-t.z)*10);for(let c=1;c<a;c++){const l=Xt.lerp(i.x,t.x,c/a);if(Xt.lerp(i.z,t.z,c/a)<1.05+1.93*Xt.smoothstep(Math.abs(l),3.5,6))return!1}}const e=t.x-i.x,n=t.z-i.z,s=e*e+n*n;if(s<1e-5)return!0;const r=7.911,o=6.989;if(Math.max(i.x,t.x)>r&&Math.min(i.z,t.z)<o&&(i.x>r&&i.z<o||t.x>r&&t.z<o||e!==0&&i.z+(r-i.x)*n/e<o))return!1;for(const a of Nl){const c=a[0]-i.x,l=a[1]-i.z,f=Xt.clamp((e*c+n*l)/s,0,1);if((c-e*f)**2+(l-n*f)**2<(a[2]-5e-4)**2)return!1}return!0}const ua=[];for(let i=4;i<=24;i+=2)for(let t=-12;t<=12;t+=2){const e=pi(new j(t,0,i));e.x===t&&e.z===i&&ua.push(e)}function mx(i,t){if(i.z<12.1||i.x<-4&&i.z<13.1)return $s(i,t);const e=new j(-1.03,0,10.86),n=new j(-4.4,0,9.78);return i.x<-9.45&&i.z<19.4?$s(i,new j(-9.1,0,12.1)).slice(0,-1).concat([new j(-9.1,0,12.1),t]):[...$s(i,e),n,...$s(n,t).slice(1)]}const Ka=new Int8Array(ua.length**2);function gx(i,t,e,n){if(i<2||t<2)return Yr(e,n);const s=(Math.min(i,t)-2)*ua.length+Math.max(i,t)-2;return Ka[s]||(Ka[s]=Yr(e,n)?1:-1),Ka[s]>0}function $s(i,t,e=!1){if(Yr(i,t))return[i,t];const n=[i,t,...ua],s=n.map(()=>1/0),r=n.map(()=>-1),o=new Set([0]);for(s[0]=0;o.size;){const c=[...o].reduce((l,f)=>s[l]+n[l].distanceTo(t)<s[f]+n[f].distanceTo(t)?l:f);if(c===1)break;o.delete(c),n.forEach((l,f)=>{const h=n[c].distanceTo(l),u=s[c]+h;h>5.7&&f!==1&&c!==0||u>=s[f]||!gx(c,f,n[c],l)||(o.add(f),r[f]=c,s[f]=u)})}if(e&&r[1]<0)return[];const a=[t];for(let c=r[1];c>0;c=r[c])a.unshift(n[c]);return[i,...a]}const js=53;class vx{age=-1;origin=0;waiting=!1;get pending(){return this.waiting}get ready(){return this.age>=js}get flying(){return this.waiting||this.age>=0&&!this.ready}restore(t){this.waiting=!1,this.age=t?js:-1}invite(t){this.origin=t,this.age=-1,this.waiting=!0}advance(t,e,n){return n?this.waiting?(this.waiting=!1,this.age=e?js:0,!0):(this.flying&&(this.age=e?js:Math.min(js,this.age+t)),!1):!1}}function xx(i){const t=Ne(692),e=new sn(2,2),n=new ef;n.setIndex(e.index),n.setAttribute("position",e.attributes.position);const s=[],r=[],o=[],a=[[1,.82,.5],[.46,.94,.81],[.76,.69,1],[1,.66,.58],[.57,.82,1]];for(let p=-2;p<86;p++)for(let v=0;v<(p===-2?1:5);v++){const g=Cs[v];s.push(v,p,t(),t()),r.push(g.x+.045,g.y+.06,g.z+.192),o.push(...a[v])}for(const[p,v,g]of[["grain",s,4],["sourcePoint",r,3],["tint",o,3]])n.setAttribute(p,new cr(new Float32Array(v),g));const c={value:0},l={value:0},f={value:0},h={value:1},u=new Se({uniforms:{age:c,first:l,breath:f,focal:h,sceneDepth:{value:i}},transparent:!0,depthTest:!1,depthWrite:!1,blending:jn,vertexShader:`
  attribute vec3 sourcePoint,tint;
  attribute vec4 grain;
  uniform float age,first,breath,focal;
  varying vec2 q;
  varying vec4 light;
  varying float flare;
  void main(){
   q=position.xy;
   float i=grain.x,j=grain.y,k=grain.z,seed=grain.w;
   float delay=.72*mod(i-first+5.,5.);
   float t=age-delay;
   vec3 star=vec3(0.,6.37,0.),p=sourcePoint;
   float radius,front=0.;
   vec3 tangent=vec3(0.);
   float lengthwise=1.;
   flare=0.;
   light=vec4(tint,0.);
   if(j < -1.5){
    // An amber aureole with a fine diffraction cross. Keep the points
    // of the original gold star visible through its centre.
    float gain=smoothstep(25.5,38.7,age);
    float bloom=sin(3.14159*smoothstep(30.,40.,age));
    radius=1.18+.19*breath+.16*bloom;
    light=vec4(1.,.755+.055*breath,.39,gain*(.59+.2*breath+.19*bloom));
    front=.17;flare=1.;p=star;
   }else if(j < -.5){
    radius=.68;
    front=.105;
    light.a=(.62+.09*cos(t*1.44))*smoothstep(0.,1.28,t)*(1.-smoothstep(3.,12.8,t));
   }else{
    // Stagger both ends. The tail is still rising as the leaders turn
    // above the eaves. Every density level samples the whole ribbon.
    float lag=fract(j*.618034+.032*k);
    float leave=.18+delay+lag*(14.8-delay)+.55*seed;
    float land=26.+.75*delay+(13.55-.75*delay)*lag+.32*seed;
    float s=clamp((age-leave)/(land-leave),0.,1.);
    float u=s+.027*sin(6.283*s)*sin(i*1.93+age*.16);
    float v=1.-u;
    float phi=i*2.4;
    // Lift clear of the stocking and the eaves, then bank over the fir.
    vec3 a=sourcePoint+vec3(sin(phi)*1.7,4.8+cos(phi),2.31);
    vec3 b=vec3(sourcePoint.x*.38+3.1*cos(phi),8.6+1.2*sin(phi),3.+1.75*sin(phi));
    p=v*v*v*p+3.*v*v*u*a+3.*v*u*u*b+u*u*u*star;
    tangent=v*v*(a-sourcePoint)+2.*v*u*(b-a)+u*u*(star-b);
    float ribbon=sin(3.14159*u),angle=phi+u*10.+age*.14+step(.63,k)*3.14;
    float spread=(.096+.19*seed+.19*k*k)*ribbon+.028*v;
    p+=spread*vec3(cos(angle+seed),.78*sin(angle),sin(angle+u*4.));
    p+=ribbon*.18*k*k*vec3(sin(32.*seed),cos(17.*k),0.);
    float glint=.78+.22*sin((.91+.38*seed)*t+seed*33.);
    radius=(.083+.085*seed)*glint;
    light.a=(.53+.31*seed)*glint*smoothstep(0.,.052,s)*(1.-smoothstep(.901,1.,s));
    light.rgb=mix(tint,vec3(1.,.86,.59),smoothstep(.76,1.,u));
    flare=seed>.94?.49:0.;
    lengthwise+=ribbon*(1.-smoothstep(.46,.91,seed))*(1.7+1.45*k);
   }
   vec4 eye=modelViewMatrix*vec4(p,1.);
   eye.z+=front;
   vec2 plane=position.xy;
   if(j>=0.){
    // Elongate the fine dabs along the perspective-projected Bézier.
    vec3 d=mat3(modelViewMatrix)*tangent;
    vec2 vel=d.xy*(-eye.z)+eye.xy*d.z;
    vec2 axis=length(vel)>.0001?normalize(vel):vec2(1.,0.);
    float farView=smoothstep(6.,22.,-eye.z);
    radius=max(radius,(3.8+farView*1.6)*(-eye.z)/focal);
    lengthwise*=1.+.34*farView;
    light.a*=1.09+.26*farView;
    plane=mat2(axis,vec2(-axis.y,axis.x))*(position.xy*vec2(lengthwise,1.));
    light.a*=smoothstep(.36,1.13,-eye.z);
   }
   eye.xy+=plane*radius;
   gl_Position=projectionMatrix*eye;
  }`,fragmentShader:`
  uniform sampler2D sceneDepth;
  varying vec2 q;
  varying vec4 light;
  varying float flare;
  void main(){
   if(light.a<.003||gl_FragCoord.z>texelFetch(sceneDepth,ivec2(gl_FragCoord.xy),0).r+.000002)discard;
   float d=dot(q,q);
   float halo=.31*exp(-5.8*d)+.51*exp(-38.*d);
   float rays=exp(-94.*min(abs(q.x),abs(q.y)))*(1.-smoothstep(.01,.67,d));
   float highlight=flare>.9?.16:.81;
   float energy=halo+highlight*exp(-104.*d)+.74*flare*rays;
   gl_FragColor=vec4(light.rgb,light.a*energy);
  }`}),d=new ne(n,u);return d.frustumCulled=!1,d.renderOrder=10,d.visible=!1,{mesh:d,update(p,v,g,m,y,x,_){c.value=p.age*40/js,l.value=p.origin,f.value=x?0:.75*Math.sin(v*1.07)+.18*Math.sin(v*2.23)+.07*Math.cos(v*4.67),h.value=g.projectionMatrix.elements[5]*m*.5,d.visible=!_&&c.value>=0,n.instanceCount=p.ready?1:6+5*(y?28:g.aspect<.82?48:86)}}}function _x(i,t,e={value:1},n=16,s=27,r={value:100}){const o=Ne(i),a=new As,c=[],l=new is(i+3);for(let p=0;p<n;p++){const v=.125+.857*p/n,g=7+Math.floor(3*o()),m=.235*(1-v)**.79;for(let y=0;y<g;y++){let x=function(U,k){return Oe(_+k*(.37+.19*U),.006+E*U,v+b-U*M-.033*U*Math.abs(k)-E*.1*Math.sin(U*4))};const _=Ee*(y+.34*o())/g+p*2.39,E=m*(.58+.62*o()),M=E*(.2+.32*o())-.018,b=o()*.038,A=new ce([1056834,1188674,1914190,1454148,1654610][Math.floor(5*o())]),w=o()>.33,S=Oe(_,.74,.65).normalize(),R=.32+.63*Math.max(S.dot(aa),0)+.19*o(),I=new ce(w?7903427:2839138).multiplyScalar(R*.68),F=a.positions.length/3;for(let U=0;U<=3;U++){const k=U/3;for(let O=0;O<=4;O++){const z=O*.5-1,W=x(k+(U===3?o()*.14:0),z),K=A.clone().lerp(I,Math.min(1,k*(1.18-.76*Math.abs(z))*(.63+.57*o())));if(a.point(W,K),c.push(k,z),O&&U){const rt=F+U*5+O;a.indices.push(rt-6,rt-1,rt,rt-6,rt,rt-5)}}}if(s<16){const U=Ne(i*7+p*83+y*1147);for(let k=0;k<5;k++){const O=k*.46-.93,z=x(.71,O),W=x(.95,O+.15),K=x(1.06+U()*.21,O+(U()-.5)*.4);K.y-=U()*.041,a.triangle(z,W,K,A.clone().lerp(I,U()*.88)),c.push(.71,O,.95,O+.15,1.17,O)}}const H=Ne(i+p*83+y*1181);for(let U=0;U<s;U++){const k=H,O=s<16?.46+k()*.62:.23+k()*.81,z=k()*2-1,W=x(O,z);W.y+=.003+k()*.008;const K=x(O+.14,z+(z>0?1:-1)*(.04+k()*.31)).sub(W),vt=Oe(_+Math.PI*.5,1,0).cross(K).normalize();vt.y<0&&vt.negate();const Lt=w&&Math.abs(z)<.66&&k()<.77,It=new ce(Lt?k()<.32?11258084:7248072:k()>.5?2708849:2310236).multiplyScalar(R*(.58+.68*k())),Wt=.012+E*(.12+.26*k());l.stroke(W,K,vt,Wt,.005+.014*k(),It,{height:.002,bend:k()-.5})}}}const f=a.geometry();f.setAttribute("uv",new Jt(c,2));const h=new Se({uniforms:{amount:e,dawn:r},defines:{STROKES:t!=="geometry"},side:Ge,vertexColors:!0,vertexShader:`varying vec3 c,localTip,worldTip;varying vec2 v;varying float depth;
  void main(){vec4 p=modelViewMatrix*vec4(position,1.);depth=-p.z;localTip=position;worldTip=(modelMatrix*vec4(position,1.)).xyz;c=color;v=uv;gl_Position=projectionMatrix*p;}`,fragmentShader:`varying vec3 c,localTip,worldTip;varying vec2 v;varying float depth;uniform float amount,dawn;uniform mat4 modelMatrix;
  ${kn}
  void main(){
   vec3 tint=c;
   #ifdef STROKES
    vec2 u=vec2(v.x,v.y*(1.+.77*v.x));
    float mark=filbert(u*vec2(4.,9.))+.62*filbert(u*vec2(9.,24.)+8.);
    tint*=1.+amount*mark*1.14;
   #endif
   float rim=smoothstep(46.,50.4,dawn+.39*worldTip.y-worldTip.z*.124)*(1.-step(80.,dawn));
   float facing=dot(normalize((mat3(modelMatrix)*vec3(localTip.x,.001,localTip.z))),vec3(-.36,0.,-.93));
   float ray=worldTip.x-worldTip.z*.38+4.;
   tint+=vec3(.91,.473,.147)*rim*exp(-.006*ray*ray)*(.14+.86*smoothstep(-.32,.86,facing))
     *smoothstep(.18,.89,localTip.y)*(.18+1.54*c.b)*smoothstep(.12,.94,v.x);
   gl_FragColor=vec4(mix(tint,vec3(.126,.192,.342),.62*smoothstep(11.,32.,depth)),1.);
   #include <colorspace_fragment>
  }`}),u=new De;u.add(new ne(f,h));const d=new ne(new Fn(.003,.014,.97,7),new si({color:1516089}));return d.position.y=.482,u.add(d),l.count&&u.add(l.batch({solid:!0,segments:2})),u}function uu(i,t,e){const s=new As,r=[],o=e?66:46,a=e?8.91:6.75,c=7;for(let f=0;f<=500;f++){const h=Ee*f/500,u=h+(e?.78:0),d=Math.sin(u*5+Math.sin(u*9))*.45+Math.sin(u*13)*.33+Math.sin(u*23)*.17+.07*Math.sin(u*71)+.07*Math.cos(u*119),p=a*(1+d*.58),v=Te(.42+.26*Math.cos(u*24)+.16*Math.sin(u*61)+.24*Math.sin(u*14)+.13*Math.sin(u*123));for(let g=0;g<=c;g++){const m=g/c,y=h+.041*m*Math.sin(u*12)+.013*Math.sin(u*38+m*5)*m,x=o+4*Math.sin(u*7)-m*12+Math.sin(u*49+m),_=Oe(Math.PI-y,x,p*(1-m)-m*1.9),E=Te((.5-m+.2*Math.sin(u*31)+.16*Math.sin(u*107+m*4))*3),M=new ce(e?4808593:2571882).lerp(new ce(e?8032697:5534886),v*(.31+E*.69));M.lerp(new ce(11256287),E*Te(v-.42)*.46);const b=s.point(_,M);r.push(f*.43+m*3.6,m*12),g&&f&&s.indices.push(b-c-2,b-c-1,b,b-c-2,b,b-1)}}const l=s.geometry();l.setAttribute("uv",new Jt(r,2)),i.add(new ne(l,new Se({side:Ge,vertexColors:!0,uniforms:t,vertexShader:`varying vec2 st;varying vec3 tint,peak;
   void main(){st=uv;tint=color;peak=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 st;varying vec3 tint,peak;uniform float paint,aurora,solstice;uniform vec3 hue;
   ${kn}
   void main(){
    float k=filbert(st.yx*vec2(1.4,4.8))+.74*filbert(st.yx*vec2(3.,8.)+.45);
    vec3 c=tint*(1.+k*(.13+paint*.27));
    c+=aurora*hue*.055;
    // Crest elevation and individual rock planes determine first light.
    float time=solstice*(1.-step(80.,solstice));
    float angle=atan(peak.x,-peak.z)+.365;
    vec3 face=normalize(cross(dFdx(peak),dFdy(peak)));
    float edge=clamp(.61-.72*face.x+.32*face.y+k*.47,0.,1.);
    float back=smoothstep(50.,58.,length(peak.xz));
    float swept=smoothstep(42.0,47.7,time+back*1.36+.47*peak.y-4.15-abs(angle)*2.2);
    float cap=swept*exp(-angle*angle*2.8)*exp(-st.y*.19);
    c*=1.-.26*swept*(1.-edge);
    c+=vec3(.86,.435,.129)*cap*(.15+edge*.93)*(.62+1.26*tint.b);
    c+=vec3(.056,.045,.087)*back*cap;
    gl_FragColor=vec4(mix(c,vec3(.124,.183,.33),smoothstep(2.,17.,st.y)*.79),1.);
    #include <colorspace_fragment>
   }`})))}function yx(i,t){const e=Ne(i),n=new As,s=t>7?7:5;for(let r=0;r<t;r++){const o=.143+r*.855/t,a=(1-o)*.125,c=.221*(1-o)**.79+.011,l=r*2.02;for(let f=0;f<s;f++){const h=Ee*(f+.16*e())/s+l,u=c*(.83+.51*e()),d=new j(0,Math.min(1,o+.148+e()*.052),0),p=o+.032*e()-a*.48,v=Oe(h-.73,u*.61,p+.042),g=Oe(h,u*(.91+.31*e()),p-.009),m=Oe(h+.8,u*.55,p+.016),y=Oe(h,u*.89,p-.039-e()*.068),x=new ce(e()>.43?5469336:2904184).multiplyScalar(.46+.26*e()+.39*Math.max(0,Oe(h,.87,.49).dot(aa))),_=new ce(1320774).multiplyScalar(.63+.66*e());if(n.triangle(d,v,g,_),n.triangle(d,g,m,x.clone().multiplyScalar(.57)),n.triangle(v,y,m,_),t>5){const E=Oe(h-.37,u*1.13,p-.056);n.triangle(v,g,E,x.clone().multiplyScalar(.71))}t>7&&(n.triangle(v,g,d.clone().lerp(m,.41),x),n.triangle(g,y,m,_))}}return n.geometry()}function Mx(i,t){const e=Ne(4811);uu(i,t,!0),uu(i,t,!1);const n=[],s=new si({side:Ge,vertexColors:!0});s.onBeforeCompile=c=>{c.uniforms.painter=t.paint,c.uniforms.sunClock=t.solstice,c.vertexShader=`varying vec3 twig,branch;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
twig=position;branch=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;`),c.fragmentShader=`varying vec3 twig,branch; uniform float painter,sunClock;
`+kn+c.fragmentShader.replace("#include <opaque_fragment>",`
    vec2 uvTree=vec2(twig.y+.52*length(twig.xz),twig.x+.43*twig.z);
    outgoingLight*=1.+(.58+painter*.9)*filbert(uvTree*vec2(18.,104.));
    float sweep=smoothstep(45.,50.,sunClock+.146*branch.y-.155*branch.z)*(1.-step(80.,sunClock));
    float facing=smoothstep(-.14,.08,-twig.x*.75-twig.z*.38+twig.y*.048);
    outgoingLight+=vec3(.49,.226,.061)*sweep*smoothstep(.22,.96,twig.y)*facing*
      (.21+2.7*diffuseColor.b)*exp(-.006*pow(abs(branch.x-.38*branch.z+4.),2.));
    #include <opaque_fragment>`)};for(const[c,l,f,h]of[[5,163,28,4.72],[7,119,19,4.61],[9,54,12,3.75]]){const u=Array.from({length:6},()=>new Qn);for(let d=0;d<l;d++){const p=((d+e()*.87)/l-.5)*5.4,v=f+e()*4+.74*Math.cos(p*11);if(Math.abs(p)>1.59&&v<20&&v*Math.sin(Math.PI-Math.abs(p)-1.06)<4)continue;const g=(.49+e()*.7)*h*(.92+.19*Math.cos(p*14)),m=Oe(Math.PI-p,v,0);if(m.z>1.6&&m.z<27&&Math.abs(m.x)<14.5)continue;m.y=We(m.x,m.z)-g*.088,n.push([m.x,m.z,g]);const y=g*(.53+.47*e());u[Math.floor(d*6/l)].put(m,new j(y,g,y),new ce().setScalar(.52+e()*.54),new nn().setFromEuler(new bn(.05*(e()-.5),e()*Ee,(e()-.5)*.19)))}if(c===5){const d=Ne(761);for(let p=0;p<51;p++){const v=2.8+d()*4.42,g=p*.83-20.74,m=28.5+3.12*d(),y=new j(g,We(g,m)-v*.106,m);u[p<25?0:5].put(y,new j(v*.84,v,v*.91),new ce(.45,.56,.74)),n.push([g,m,v])}}u.forEach((d,p)=>i.add(d.mesh(yx(c*53+p,c),s)))}const r=[[-1.58,8.68,8.78],[-1.31,7.9,7.3],[-1.08,9.2,5.36],[-.96,11.3,4.16],[-.85,7.25,5.99],[-.647,10.2,4.83],[-.447,8.8,3.59],[-.27,10.5,2.58],[.35,10.1,2.42],[.53,9.3,5.26],[.712,8.6,4.51],[.914,9.4,4.29],[1.166,9.5,5.82],[1.421,8.25,6.43],[1.62,7.91,9.15]],o=Dl;for(const[c,l,f]of o)r.push([Math.atan2(c,-l),Math.hypot(c,l),f]);const a=[];return r.forEach(([c,l,f],h)=>{const u=_x(9348+h*11,"hybrid",t.paint,h<15?14:10,h<15?9:6,t.solstice),d=Oe(Math.PI-c,l,0);d.y=We(d.x,d.z)-f*.066,u.position.copy(d);const p=f*(.84+e()*.26);u.rotation.y=e()*Ee,u.rotation.z=(e()-.5)*.12,u.scale.set(p,f,p),i.add(u),a.push(u),n.push([d.x,d.z,f])}),{roots:n,near:a}}const Fl=[[-1.28,2.47,.72,.5,.28,9709110],[-.28,2.39,.49,.38,-.2,14727034],[1.12,2.15,.65,.67,-.32,1462864]];function wx(i,t){const n=new sn(2,2,148,148).rotateX(-Math.PI/2),s=n.attributes.position,r=[],o=[],a=[...i,[0,0,7.1]],c=l=>l*(10+36*l*l);for(let l=0;l<s.count;l++){const f=c(s.getX(l)),h=c(s.getZ(l));s.setXYZ(l,f,We(f,h),h);let u=1;for(const[p,v,g]of i){const m=f-p,y=h-v;if(Math.abs(m)>g||Math.abs(y)>g)continue;const x=Math.hypot(m,y)/g,_=Math.abs(m*.72+y*.695)/g;u=Math.min(u,.47+.53*Te(x*3.1),.58+.42*Te(_*6+x*.76+(m-y>0?.5:0)))}let d=1;for(const[p,v,g]of a){const m=(f-p)*.355+(h-v)*.935;if(m<=0||m>5*g)continue;const y=Math.abs((f-p)*.935-(h-v)*.355),x=g*(.18-.019*m/g);d=Math.min(d,.11+.89*Te((y-x+.47)/.92))}o.push(d),r.push(u)}return n.computeVertexNormals(),n.setAttribute("sunlit",new Jt(o,1)),n.setAttribute("shade",new Jt(r,1)),new ne(n,new Se({uniforms:t,vertexShader:`attribute float shade,sunlit;varying vec3 n,p;varying float occlusion,exposure;
   void main(){occlusion=shade;exposure=sunlit;p=position;n=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:`varying vec3 n,p;varying float occlusion,exposure;uniform float light,paint,aurora,solstice; uniform vec3 hue;
   ${kn}
   void main(){
    float r=length(p.xz),d=distance(cameraPosition,p);
    vec3 N=normalize(n);
    vec2 u=p.xz+vec2(.14*cos(1.4*p.z),p.y*.53+.101*sin(p.x*1.45+p.z));
    vec2 v=mat2(.77,-.638,.638,.77)*u;
    float broken=filbert(v*vec2(6.8,13.)+.32);
    float brush=filbert(u*vec2(4.6,14.))*(.72+.35*broken)+.55*filbert(v*vec2(9.,25.)+.47)+.34*broken;
    float g=salt(floor(p.xz*162.));
    float micro=1.-smoothstep(.005,.024,length(fwidth(p.xz)));
    float m=sin(p.z*1.3+p.x*1.7+.8*sin(p.x*1.9))+sin(p.x*3.-p.z*2.+p.y*2.);
    float stripe=p.x*.79+p.z*.66+.18*m;
    float trail=smoothstep(-.35,.58,sin(stripe*3.+sin(p.z)*.8)+.22*m);
    float diffuse=clamp(dot(N,normalize(vec3(.84,.62,-.41)))+.22*p.y-.055*m,0.,1.);
    float shade=occlusion*(1.-.53*smoothstep(2.8,7.,r+m*.53))*(1.-.13*trail*smoothstep(2.,5.,r));
    vec3 color=mix(vec3(.128,.172,.373),vec3(.649,.819,.942),diffuse);
    color+=hue*.139*aurora*(.69+.31*sin(p.x*.6));
    color+=paint*vec3(.033,.009,.035)*m;
    color*=shade;
    float ao=(.52+.48*smoothstep(.9,2.39,r))*(1.-.67*exp(-r*r*.7));
    for(int i=0;i<3;i++){
     vec3 gift=i==0?vec3(-1.28,2.47,.72):i==1?vec3(-.28,2.39,.49):vec3(1.12,2.15,.65);
     vec2 delta=(p.xz-gift.xy)/gift.z;
     ao*=1.-.83*(1.-smoothstep(.36,.86,length(delta*vec2(.94,1.12))));
    }
    float pool=exp(-pow(abs(r-1.65),2.)*.42)*(.825+.14*sin(3.5*p.x+p.z*1.44)+.05*m);
    color+=light*pool*vec3(.694,.374,.075);
    color+=brush*(.031+paint*.174)*mix(vec3(.86,.94,1.),vec3(1.,.72,.27),light*pool);
    color*=ao;
    float fringe=smoothstep(5.6,11.,r);
    color+=fringe*vec3(.053,.086,.157)*(.63+.49*diffuse);
    float road=1.-smoothstep(.67,1.66,abs(p.x-.39*sin(.76*p.z)-.18*m));
    color+=vec3(.19,.174,.165)*road*smoothstep(9.,15.,p.z);
    float wick=0.;
    for(int j=0;j<5;j++){
     vec2 foot=vec2(j==0?-2.45:j==1?1.63:j==2?-1.82:j==3?2.08:-2.36,13.7+float(j)*2.28);
     vec2 s=p.xz-foot;
     float onset=7.9-.24*(foot.y-13.);
     wick+=exp(-dot(s,s)*.71)*smoothstep(onset,onset+1.76,solstice);
    }
    vec2 door=p.xz-vec2(10.8,6.44);
    vec2 den=p.xz-vec2(-9.8,6.2);
    vec2 grotto=p.xz-vec2(-8.,17.6);
    color+=vec3(.64,.31,.058)*(wick+.75*exp(-dot(door,door)*.37)*smoothstep(11.36,16.6,solstice)+(.64*exp(-dot(den,den)*.54)+.39*exp(-dot(grotto,grotto)*.45))*smoothstep(8.,11.,solstice));
    // Shorter front paws trail the long hind prints in each landing.
    // All edges are in ground coordinates, so sloping snow cannot separate them.
    color*=1.-.34*exp(-dot(den,den)*2.3);
    if(abs(grotto.x)<2.6&&grotto.y>1.&&grotto.y<4.8&&d<8.){
     float path=grotto.y-.16*grotto.x;
     float order=clamp(floor((path-1.)/.61),0.,5.);
     float at=1.32+.61*order+.043*sin(1.71*order);
     float across=grotto.x+.37+(.31+.06*order)*(at-1.32)+.109*sin(order*1.6);
     vec2 q=vec2(across+.36*(path-at),path-at);
     q.y+=.02*sin(order*6.91)+.01*sign(q.x);
     float fore=length((q-vec2(.028,.159))/vec2(.037,.053));
     float second=length((q-vec2(-.023,.232))/vec2(.033,.046));
     float pad=length(vec2((abs(q.x)-.063)/.039,(q.y+.037)/.091));
     float depth=min(pad,min(fore,second))+.15*(g-.5);
     float printMask=(1.-smoothstep(.23,1.16,depth))*(1.-smoothstep(4.,8.,d));
     color*=1.-.38*printMask;
     color+=.056*printMask*smoothstep(.5,1.05,depth);
    }
    color*=.63+.37*smoothstep(-.13,.51,max(abs(door.x)-2.14,door.y+.43));
    color=mix(color,vec3(.349,.442,.662),smoothstep(11.,32.,d));
    color+=((g-.5)*.038+step(.998,g)*.27*shade)*micro*(1.-smoothstep(8.,14.,d));
    float front=solstice-.24*p.z+1.81*p.y+.22*brush;
    float morning=smoothstep(47.,52.,front)*(1.-step(80.,solstice));
    float ribbon=p.x-.38*p.z+4.;
    float beam=exposure*exp(-.024*ribbon*ribbon)*(.67+.33*smoothstep(-.08,.15,dot(N,vec3(-.355,.005,-.935))));
    color*=1.-morning*(1.-exposure)*vec3(.26,.16,.05);
    color+=morning*beam*vec3(.55,.28,.054)*(.73+.51*brush)*ao;
    gl_FragColor=sRGBTransferEOTF(vec4(color,1.));
    #include <colorspace_fragment>
   }`}))}function Sx(i,t){const{roots:e,near:n}=Mx(i,t);i.add(wx(e,t));const s=Ne(3017),r=new is(981);for(let f=0;f<6700;f++){const h=s()*Ee,u=2.28+7.6*s();zv(r,We,s,Math.cos(h)*u,Math.sin(h)*u,.144+.42*s())}const o={value:t.paint.value*.51},a=r.batch({segments:2,ground:!0,...t,amount:o});a.onBeforeRender=()=>{o.value=t.paint.value*.51},a.renderOrder=2,i.add(a);const c=new is(601),l=new Qn;for(let f=0;f<116;f++){const h=Ee*s(),u=3.68+s()*5.76,d=Math.sin(h)*u,p=Math.cos(h)*u,v=(.135+s()**2*.27)*Te(Math.abs(d)/2.87+.25);for(let g=0;g<22;g++){const m=d+s()*.51,y=p+s()*.34,x=new j(m,We(m,y)-.04,y),_=new j((s()-.5)*.51,v*(.54+s()*.62),.27*(s()-.5)),E=new ce([3429243,3362924,6852275,3492720,2047579][g%5]);c.stroke(x.clone().addScaledVector(_,.5),_,new j(s()-.5,0,s()-.5),_.length(),.009+s()*.024,E,{bend:s()*2.65,height:.002}),f%6===0&&g%4===0&&l.put(x.clone().add(_),new j(.017,.021,.016),new ce(10305616))}}return i.add(c.batch({solid:!0,segments:2}),l.mesh(new ei(1,0),new Ni)),n}const wr=new N;function Kn(i,t,e,n,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;wr.copy(t),wr[n]=0,wr.normalize();const l=.5*o/(o+a),f=1-wr.angleTo(i)/c;return Math.sign(wr[e])===1?f*l:a/(o+a)+l+l*(1-f)}class Kr extends Oi{constructor(t=1,e=1,n=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new N,l=new N,f=new N(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,p=h.length/6,v=new N,g=.5/o;for(let m=0,y=0;m<h.length;m+=3,y+=2)switch(c.fromArray(h,m),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),h[m+0]=f.x*Math.sign(c.x)+l.x*r,h[m+1]=f.y*Math.sign(c.y)+l.y*r,h[m+2]=f.z*Math.sign(c.z)+l.z*r,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/p)){case 0:v.set(1,0,0),d[y+0]=Kn(v,l,"z","y",r,n),d[y+1]=1-Kn(v,l,"y","z",r,e);break;case 1:v.set(-1,0,0),d[y+0]=1-Kn(v,l,"z","y",r,n),d[y+1]=1-Kn(v,l,"y","z",r,e);break;case 2:v.set(0,1,0),d[y+0]=1-Kn(v,l,"x","z",r,t),d[y+1]=Kn(v,l,"z","x",r,n);break;case 3:v.set(0,-1,0),d[y+0]=1-Kn(v,l,"x","z",r,t),d[y+1]=1-Kn(v,l,"z","x",r,n);break;case 4:v.set(0,0,1),d[y+0]=1-Kn(v,l,"x","y",r,t),d[y+1]=1-Kn(v,l,"y","x",r,e);break;case 5:v.set(0,0,-1),d[y+0]=Kn(v,l,"x","y",r,t),d[y+1]=1-Kn(v,l,"y","x",r,e);break}}static fromJSON(t){return new Kr(t.width,t.height,t.depth,t.segments,t.radius)}}const hn=16104532,pn=16773055,Zo=11135743,bf=new Nn({vertexColors:!0,metalness:.41,roughness:.31,side:Ge});bf.onBeforeCompile=i=>{i.vertexShader=`varying vec3 grain;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
grain=position;`),i.fragmentShader=`varying vec3 grain;
`+kn+i.fragmentShader.replace("#include <opaque_fragment>",`
  float fleck=filbert(grain.xy*vec2(76.,260.)+grain.z*21.);
  outgoingLight=outgoingLight*(.85+.32*fleck)+diffuseColor.rgb*.38;
  #include <opaque_fragment>`)};class Sn{parts=[];put(t,e,n=0,s=0,r=0,o=0){const a=t.index?t.toNonIndexed():t;a.deleteAttribute("uv"),a.rotateZ(o),a.translate(n,s,r);const c=new Float32Array(a.attributes.position.count*3),l=new Ht(e);for(let f=0;f<c.length;f+=3)l.toArray(c,f);a.setAttribute("color",new un(c,3)),this.parts.push(a)}oval(t,e,n,s,r,o=r,a=r,c=0){this.put(new Zn(1,14,9).scale(r,o,a),t,e,n,s,c)}stroke(t,e,n,s){const r=new xi(e.map(([o,a])=>new j(o,a,s)));this.put(new ss(r,Math.max(3,e.length*3),n,6),t)}enamel(t,e,n,s=.018,r=.004){const o=new Rl(e.map(a=>new mt(...a)));this.put(new ra(o,{depth:s,bevelThickness:r,bevelSize:r,bevelSegments:3}),t,0,0,n-s/2)}star(t,e,n,s,r,o=5){this.enamel(t,Array.from({length:o*2},(a,c)=>{const l=c*Math.PI/o,f=c%2?r*.44:r;return[e+Math.sin(l)*f,n+Math.cos(l)*f]}),s,r*.14,r*.046)}mesh(t=bf){return new ne(_s(this.parts),t)}}function bx(i,t){const e=[],n=[];function o(l,f){const h=Math.cos(l*1.989),u=Math.cos(1.989),d=Math.max(1e-4,(h-u)/(1-u));return new j(.013-.21*h+.075*d*(1-Math.cos(f)),.212*Math.sin(l*1.989),.065*Math.sin(f)*d**.74)}for(let l=0;l<=92;l++)for(let f=0;f<32;f++){const h=l*32+f,u=l*32+(f+1)%32;e.push(...o(l/92*2-1,f*Ee/32).toArray()),l&&n.push(h-32,u-32,h,u-32,u,h)}const a=new Me;a.setAttribute("position",new Jt(e,3)),a.setIndex(n),a.computeVertexNormals();const c=new Nn({roughness:.27,transparent:!0,opacity:.87,side:Ge,depthWrite:!1});c.onBeforeCompile=l=>{l.vertexShader=`varying vec3 moon;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
moon=position;`),l.fragmentShader=`varying vec3 moon;
`+kn+l.fragmentShader.replace("#include <opaque_fragment>",`
   vec2 arc=vec2(atan(moon.y,.07-moon.x),length(vec2(moon.x-.048,moon.y)));
   float pigment=filbert(arc*vec2(7.,128.))+.45*filbert(arc*vec2(19.,305.));
   float edge=pow(1.-abs(dot(normal,normalize(vViewPosition))),1.4);
   vec3 pearl=mix(vec3(.27,.52,.84),vec3(1.,.78,.32),smoothstep(.141,.249,arc.y+.021*sin(3.*arc.x)));
   outgoingLight=pearl*(.53+.41*pigment+.18*outgoingLight)+edge*vec3(.69,.58,.25)+vec3(.06,.05,.033);
   diffuseColor.a=.77+.18*edge;
   #include <opaque_fragment>`)},i.add(new ne(a,c));for(const l of[0,Math.PI,.52]){const f=Array.from({length:42},(h,u)=>o(u/21-.975,l));t.put(new ss(new xi(f),64,l===.52?.0016:.0034,7),l===Math.PI?pn:hn)}t.star(pn,.069,.04,.006,.052,4),t.star(hn,.145,-.064,.011,.021,4);for(let l=0;l<11;l++){const f=o(-.69+l*.134,1.14);t.oval(l%2?pn:hn,f.x,f.y,f.z,.0038+.0022*Math.cos(l*1.8))}for(let l=0;l<8;l++)t.oval(l%2?Zo:pn,.12+.047*Math.sin(l*2.1),.154-l*.036,.032,.002+l%3*.0016)}function Jo(i){const t=new De,e=new Sn;if(i===0){e.star(hn,0,0,0,.197),e.star(11225891,0,0,.023,.142),e.star(pn,0,0,.038,.111),e.oval(16025397,0,0,.055,.039,.039,.027);for(let n=0;n<5;n++)e.oval(pn,.155*Math.sin(n*Ee/5),.155*Math.cos(n*Ee/5),.02,.009)}else if(i===1){for(const n of[-1,1])for(let s=0;s<13;s++){const r=s/13,o=-.131+.3*r,a=.035*Math.sin(o*7),c=n*(.031+.068*Math.sin(2.9*r))*(n<0?.82:1)*(s===4?.73:1);e.enamel([6799054,12116690,16768923,15267291][(s+(n+1))%4],[[a,o],[a+c,o+.07-r*.019],[a+.48*c,o+.059],[a,o+.037]],.006*Math.sin(s),.009,.0017)}e.stroke(hn,[[-.026,-.219],[-.031,-.124],[.005,.023],[.04,.221]],.006,.017),t.rotation.z=-.23}else if(i===2)bx(t,e);else if(i===3){const n=new Rl;n.moveTo(0,-.167),n.bezierCurveTo(-.24,.009,-.143,.216,0,.094),n.bezierCurveTo(.143,.216,.24,.009,0,-.167);for(const[s,r,o]of[[1,0,hn],[.88,.023,11805251],[.8,.035,14564683]])e.put(new ra(n,{depth:.03,bevelSize:.009,bevelThickness:.01,bevelSegments:4,curveSegments:24}).scale(s,s,1),o,0,0,r-.03);e.star(pn,0,0,.051,.05,4),e.stroke(16751485,[[-.1,.042],[-.079,.085],[-.05,.083]],.005,.047)}else if(i===4){for(let n=0;n<6;n++){const s=n*Ee/6,r=(o,a=0)=>[Math.sin(s)*o+Math.cos(s)*a,Math.cos(s)*o-Math.sin(s)*a];e.stroke(Zo,[[0,0],r(.187)],.009,0);for(const o of[.078,.117])e.stroke(o>.1?pn:Zo,[r(o+.036,-.039),r(o),r(o+.036,.039)],.006,.006);e.oval(pn,...r(.18),0,.013)}e.star(hn,0,0,.014,.073,6),e.oval(12253951,0,0,.027,.033)}else if(i===5){e.put(new Kr(.345,.229,.026,2,.011),13871224);for(const n of[-1,1])e.enamel(n>0?15849124:15519899,[[n*.167,-.107],[n*.167,.106],[n*.014,-.008]],.015,.004,.0023);e.enamel(16770233,[[-.165,-.107],[.165,-.107],[0,.016]],.022,.005,.002),e.enamel(12289369,[[-.165,.099],[.165,.099],[0,-.042]],.026,.006,.002),e.enamel(16772041,[[-.167,.109],[.167,.109],[.015,-.025],[-.015,-.025]],.031,.006,.0024),e.stroke(13015378,[[-.15,.104],[-.078,.045],[0,-.019],[.078,.045],[.15,.104]],.0014,.036),e.oval(8460327,0,-.018,.04,.043,.041,.012),e.put(new qn(.034,.0039,6,26),12336186,0,-.018,.049),e.star(hn,0,-.018,.052,.021,6)}else{const n=[[0,.135],[.027,.134],[.045,.128],[.063,.115],[.075,.102],[.083,.085],[.087,.058],[.092,.028],[.109,-.055],[.146,-.097],[.146,-.116],[.125,-.114],[.084,-.047],[.068,.05],[0,.097]];e.put(new ur(n.map(([s,r])=>new mt(s,r)),48),14258242);for(const[s,r]of[[.138,-.084],[.145,-.11],[.093,.02]])e.put(new qn(s,.006,8,36).rotateX(1.57),pn,0,r);e.oval(12411177,0,-.128,0,.037,.041,.037),e.put(new qn(.039,.006,8,30),hn,0,.157),e.star(pn,0,-.014,.103,.032,4);for(let s=0;s<24;s++){const r=Ee*s/24;e.put(new fr(.006).scale(1,1.46,1),s%2?10505759:pn,.114*Math.sin(r),-.062,.114*Math.cos(r))}}return t.add(e.mesh()),t}const Ef=new Nn({vertexColors:!0,roughness:.86});Ef.onBeforeCompile=i=>{i.vertexShader=`varying vec3 paper;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
paper=position;`),i.fragmentShader=`varying vec3 paper;
`+kn+i.fragmentShader.replace("#include <color_fragment>",`
  #include <color_fragment>
  vec2 fiber=paper.xy+paper.z*vec2(.62,.31);
  diffuseColor.rgb*=.96+.17*filbert(fiber*vec2(42.,189.))+.10*filbert(fiber*vec2(125.,498.));
 `)};const Ex=new Nn({vertexColors:!0,roughness:.43,metalness:.13});function Tf(){const i=new De,t=new Sn,e=new Sn;t.put(new Kr(.345,.229,.028,2,.011),14991246);for(const o of[-1,1])t.enamel(o>0?16047021:15980969,[[o*.167,-.107],[o*.167,.106],[o*.014,-.008]],.015,.004,.0023);t.enamel(16770749,[[-.164,-.106],[.164,-.106],[0,.018]],.022,.005,.002),t.enamel(12095844,[[-.165,.099],[.165,.099],[.017,-.037],[-.018,-.036]],.026,.006,.002),t.enamel(16772556,[[-.167,.109],[.167,.109],[.017,-.026],[-.019,-.025]],.031,.006,.0024),t.stroke(13345139,[[-.15,.103],[-.082,.045],[-.008,-.021],[.019,-.023],[.081,.044],[.152,.103]],.0012,.036);const n=(o,a)=>Array.from({length:48},(c,l)=>{const f=l*Ee/48,h=o*(1+a*(.67*Math.sin(f*5+.8)+.39*Math.cos(f*9)));return[h*Math.cos(f),-.018+.94*h*Math.sin(f)]});e.enamel(4985123,n(.05,.14),.042,.013,.003),e.enamel(8201781,n(.044,.09),.049,.008,.002),e.enamel(5838631,n(.034,.03),.054,.004,.0018);const s=[[-.018,.025],[.003,.025],[.003,.022],[-.004,.0205],[-.004,-.019],[.009,-.019],[.016,-.014],[.02,-.004],[.023,-.005],[.021,-.024],[-.018,-.024],[-.018,-.021],[-.012,-.019],[-.012,.02],[-.018,.022]];e.enamel(12879718,s.map(([o,a])=>[o,a-.018]),.057,.003,8e-4);const r=Array.from({length:10},(o,a)=>{const c=1.48+a*.189;return[.039*Math.cos(c),-.018+.037*Math.sin(c)]});return e.stroke(11227465,r,.0014,.056),i.add(t.mesh(Ef),e.mesh(Ex)),i}const er={value:0};function Tx(){er.value=0}function Ax(i,t,e){if(!i.name||e)return!1;const n=Math.floor(er.value*16);return er.value+=t,n!==Math.floor(er.value*16)}function ts(i,t,e="",n=!1){const s=new Ku({vertexColors:n,transparent:!0,depthWrite:!1,side:Ge,shininess:67});return s.customProgramCacheKey=()=>t+e,s.onBeforeCompile=r=>{r.uniforms.minute=er;const o=`uniform float minute; varying vec3 cellPos;
`;r.vertexShader=o+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
cellPos=position;
`+e),r.fragmentShader=o+kn+r.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 q=cellPos;
   vec3 ray=normalize(vViewPosition);
   float edge=pow(max(0.,1.-abs(dot(normal,ray))),1.7);
   vec3 env=reflect(-ray,normal);
   float windowLight=pow(max(0.,dot(env,normalize(vec3(-.52,.54,.66)))),28.);
   float rimLight=pow(max(0.,dot(env,normalize(vec3(.88,.26,-.47)))),19.);
   ${t}
   #include <opaque_fragment>`)},new ne(i,s)}const Rr=(i,t=44)=>new ur(i.map(e=>new mt(...e)),t);function $o(i,t){return new ss(new xi(i),i.length*3,t,7)}function Cx(i,t,e){const n=new Me,s=[],r=[];for(let o=0;o<=i;o++)for(let a=0;a<=t;a++){s.push(...e(o/i,a/t).toArray());const c=o*(t+1)+a;o&&a&&r.push(c-t-2,c-t-1,c,c-t-2,c,c-1)}return n.setAttribute("position",new Jt(s,3)),n.setIndex(r),n.computeVertexNormals(),n}function Rx(){const i=new De,t=new Sn,e=Ne(1125);i.name="A Heart in Snow";const n=(f,h)=>{const u=Math.sin(h),d=Math.cos(h)*(1+.37*u)*(1-.58*Math.min(0,u)**2),p=.145*d*Math.sin(f),v=Math.exp(-((p/.045)**2))*Xt.smoothstep(u,.38,1),g=.006+.185*u-.061*v+.081*p*(.4+u);return new j(p-.012*u+.008*Math.sin(2*h),g,.083*d*Math.cos(f)*(1-.32*v))},s=(f,h)=>{const u=Cx(112,f,(p,v)=>h(Ee*(p-.5),v)),d=u.attributes.normal;for(let p=0;p<=f;p++){const v=p+112*(f+1),g=new j().fromBufferAttribute(d,p).add(new j().fromBufferAttribute(d,v)).normalize();d.setXYZ(p,...g.toArray()),d.setXYZ(v,...g.toArray())}return u},r=ts(s(58,(f,h)=>n(f,(h-.5)*Math.PI)),`
  float band=q.y-.48*q.x+.027*cos(q.x*29.+q.y*18.);
  float strokes=filbert(vec2(q.x*32.,band*175.))+.6*filbert(vec2(q.x*68.,band*436.));
  float depth=smoothstep(.003,.092,abs(q.z));
  float ember=exp(-length((q.xy-vec2(-.021,-.055))*vec2(24.,17.)));
  float gleam=.5+.5*sin(band*100.+sin(54.*q.x)+1.3*strokes);
  vec3 wine=mix(vec3(.024,.002,.012),vec3(.235,.012,.033),.85*depth+.145*strokes+.065*gleam);
  outgoingLight=wine*(.59+.14*outgoingLight)+vec3(.26,.066,.012)*ember*(.58+.10*sin(.88*minute)+.47*strokes);
  float sky=smoothstep(.53,.99,env.y);
  float vein=exp(-abs(edge-.245)*35.)*(.63+.37*sin(41.*q.y));
  float thin=exp(-abs(env.x+.78)*31.)*smoothstep(.1,.66,env.z)*smoothstep(.0,.26,env.y);
  float facet=pow(max(0.,dot(env,normalize(vec3(.66,.31,.73)))),125.);
  outgoingLight+=vec3(.28,.026,.042)*vein+vec3(.19,.39,.69)*(.10*sky+.2*rimLight+.95*edge*edge+.63*thin)
   +vec3(.98,.69,.44)*(.27*facet+.067*windowLight);
  diffuseColor.a=.49+.38*depth+.52*edge;`);r.renderOrder=1,i.add(r);const o=f=>1.083+.085*Math.sin(f*3+.7)+.053*Math.sin(f*8)+.033*Math.cos(f*21)+.018*Math.sin(f*41),a=s(16,(f,h)=>{const u=Math.max(0,(h-.13)/.87),d=o(f)+(Math.PI*.5-o(f))*u,p=n(f,d),v=Xt.smoothstep(h,0,.21),g=.0024+.0024*Math.sin(f*4+.55)*Math.sin(Math.PI*u)+.0011*Math.cos(f*20+3*u)*(1-u);return p.y+=v*g-.002*(1-v),p.x+=.002*v*(1-u)*Math.sin(f),p.z+=.002*v*(1-u)*Math.cos(f),p}),c=new Nn({color:15593203,emissive:4738147,roughness:.96,side:Ge});i.add(new ne(a,c));for(let f=0;f<170;f++){const h=Ee*e(),u=n(h,o(h)-.26*e()**4+.02),d=6e-4+.0029*e()**2;t.put(new ei(d),f%4?15398143:Zo,u.x+.001*Math.sin(h),u.y+.001,u.z+.0016*Math.cos(h))}for(let f=0;f<9;f++){const h=f*.34-1.37,u=n(h,o(h)-.18*e()),d=.003+.005*e();for(let p=0;p<3;p++){const v=d*Math.cos(p*1.047),g=d*Math.sin(p*1.047);t.stroke(14678783,[[u.x-v,u.y-g],[u.x+v,u.y+g]],51e-5,u.z+.0026)}}const l=ts(Rr([[0,-.049],[.006,-.047],[.011,-.042],[.012,-.036],[.011,-.03],[.006,-.02],[.002,-.009],[.0015,.001],[0,.003]]),`
  float t=mod(minute,7.8);
  outgoingLight=vec3(.085,.185,.34)+vec3(.6,.82,1.)*(edge+1.4*windowLight+.86*rimLight+1.3*(1.-smoothstep(-.049,-.041,q.y)));
  diffuseColor.a=(.38+.62*edge+.59*windowLight)*(1.-smoothstep(5.99,6.39,t));`,`
  float t=mod(minute,7.8),grow=smoothstep(.1,5.98,t);
  float detach=smoothstep(5.84,6.09,t);
  float fall=clamp(t-5.9,0.,.5);
  transformed.xz*=sqrt(grow)*(1.-.92*smoothstep(-.027,-.004,position.y)*smoothstep(5.5,5.99,t));
  transformed.y=grow*mix(position.y,-.033+.56*position.y,detach)-.4*fall*fall;`);return l.position.set(.012,-.178,0),i.add(l,t.mesh()),i}function Px(){const i=new De,t=new Sn;i.name="The Unfading Light";const e=9986616,n=15117666,s=5059376,r=6832172,o=(v,g,m,y)=>t.put(new qn(v,m,7,44).rotateX(Math.PI/2),y,0,g);t.put(Rr([[0,-.161],[.076,-.161],[.083,-.157],[.083,-.15],[.077,-.146],[.073,-.125],[.069,-.119],[.05,-.113],[.04,-.109],[0,-.109]]),e),t.put(Rr([[0,-.111],[.043,-.111],[.042,-.102],[.026,-.09],[.026,-.083],[.015,-.08],[0,-.08]]),r);for(const[v,g,m,y]of[[.083,-.151,.003,n],[.076,-.141,.002,s],[.071,-.12,.0023,n],[.066,-.104,.004,r],[.029,-.085,.002,n],[.074,.078,.003,n],[.046,.086,.003,s],[.051,.119,.002,n]])o(v,g,m,y);t.put(new Fn(.005,.007,.016,10),3416613,0,-.074),t.put(Rr([[0,.072],[.075,.072],[.074,.078],[.047,.089],[.042,.091],[.04,.114],[.052,.117],[.051,.122],[.028,.132],[0,.133]]),r);for(let v=0;v<14;v++){const g=Ee*v/14;t.put(new Oi(.009,.013,.002).rotateY(g),2694433,...Oe(g,.041,.103).toArray())}for(const v of[-1,1]){const g=(m,y)=>new j(v*m,y,0);t.put($o([g(.068,-.133),g(.095,-.106),g(.098,-.035),g(.09,.047),g(.079,.081),g(.045,.098)],.0068),e),t.oval(s,v*.088,.064,0,.011,.012,.01),t.oval(n,v*.088,.064,.009,.006)}const a=Array.from({length:21},(v,g)=>{const m=g*Math.PI/20;return new j(.095*Math.cos(m),.064+.142*Math.sin(m)**.72,-.026*Math.sin(m))});t.put($o(a,.0036),e),t.put(new Fn(.009,.009,.024,14).rotateZ(Math.PI/2),n,.081,-.098,0),t.put(new Fn(.012,.012,.006,16).rotateZ(Math.PI/2),n,.095,-.098,0);const c=t.mesh(new Nn({vertexColors:!0,metalness:.52,roughness:.38,side:Ge})),l="float fire=.91+.076*sin(4.7*minute+.77*cos(minute*3.1))+.05*cos(7.9*minute)+.073*sin(2.87*minute);";c.material.onBeforeCompile=v=>{v.uniforms.minute=er,v.vertexShader=`varying vec3 localP;
`+v.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
localP=position;`),v.fragmentShader=`varying vec3 localP; uniform float minute;
`+kn+v.fragmentShader.replace("#include <opaque_fragment>",l+`
   float grain=filbert(localP.xy*vec2(82.,480.)+localP.z*50.);
   float coat=.45+.19*sin(localP.x*120.+sin(localP.y*58.))+.3*grain;
   outgoingLight=outgoingLight*(.61+coat*.54)+diffuseColor.rgb*(.18+grain*.24);
   outgoingLight+=vec3(.65,.215,.029)*fire*exp(-112.*dot(localP,localP))*max(.0,1.-abs(normal.z));
   #include <opaque_fragment>`)};const f=[[.052,-.104],[.068,-.09],[.075,-.06],[.073,-.023],[.065,.029],[.061,.074]],h=new Cl(f.map(v=>new mt(...v))),u=ts(new ur(h.getPoints(32),52),l+`
  float drift=.007*sin(2.13*minute);
  float pool=exp(-dot(q.xy-vec2(drift,-.018),q.xy-vec2(drift,-.018))*270.)*fire;
  float pane=exp(-abs(env.x+.76)*22.)*smoothstep(.2,.68,env.z)*(.76+.14*sin(67.*q.y));
  float grain=filbert(q.yx*vec2(53.,415.));
  outgoingLight=vec3(.06,.12,.23)+vec3(1.,.32,.042)*pool*(.88+.15*grain)
   +edge*vec3(.31,.39,.52)+.47*windowLight+.28*rimLight+pane*.64;
  diffuseColor.a=.042+.24*edge+.26*pool+.32*windowLight+.32*pane;`);u.renderOrder=3;const d=ts(Rr([[0,-.071],[.009,-.067],[.016,-.058],[.021,-.046],[.022,-.037],[.019,-.023],[.011,.001],[.007,.018],[.003,.032],[0,.045]],36),l+`
  float heart=(1.-edge)*(1.-smoothstep(-.041,.018,q.y));
  float wick=exp(-abs(q.x+.002)*145.-abs(q.y+.042)*38.);
  float blue=1.-smoothstep(-.07,-.055,q.y);
  outgoingLight=mix(vec3(1.31,.135,.006),vec3(3.12,1.45,.24),heart*heart)*fire;
  outgoingLight+=vec3(1.35,1.72,1.45)*wick*fire;
  outgoingLight=mix(outgoingLight,vec3(.26,.27,.66),blue);
  diffuseColor.a=.96-.52*smoothstep(.0,.045,q.y); `,`
   float f=smoothstep(-.06,.05,position.y);
   transformed.x+=f*(.013*sin(minute*3.14+f*3.)+.009*cos(minute*1.73-f));
   transformed.z+=f*.006*cos(minute*3.53+f*2.);
   transformed.y+=f*(.009*cos(minute*4.7)+.005*sin(6.3*minute));`),p=ts(new Zn(1,24,20).scale(.053,.079,.053),l+`
  outgoingLight=vec3(1.,.34,.05);diffuseColor.a=.17*pow(1.-edge,4.)*fire;`);return p.position.y=-.022,p.renderOrder=2,i.add(c,u,d,p),i}function Lx(){if($r().get("rays")==="8")return Ix();const i=new De,t=new As;i.name="The Guiding Star";const e=(a,c,l)=>new j(Math.sin(a)*c,Math.cos(a)*c,l),n=[.191,.162,.164,.202,.16,.166],s=(a,c,l,f,h)=>{h===1?t.triangle(a,c,l,new Ht(f)):t.triangle(c,a,l,new Ht(f))};for(let a=0;a<6;a++){const c=Math.PI*a/3,l=n[a],f=.021*Math.sin(a*3.84+.6),h=e(c,l,f);for(const u of[1,-1]){const d=new j(0,0,.077*u),p=e(c+.034,.058,.059*u),v=e(c-.017,l*.63,.024*u+f*.56),g=e(c,l-.009,.007*u+f);for(const m of[-1,1]){const y=e(c+m*Math.PI/6,.067,0),x=e(c+m*Math.PI/6,.041,.046*u),_=e(c+m*.237,.099,f*.26),E=e(c+m*.063,l-.018,f*.82),M=_.clone().lerp(v,.47);M.z+=.007*u;const b=(A,w,S,R)=>s(A,w,S,R,m*u);b(d,x,p,16772541),b(x,y,p,m>0?14459760:16768151),b(y,_,M,16772550),b(y,M,p,m>0?16768157:16759909),b(p,M,v,m<0?16773074:16164435),b(M,_,E,m>0?16108177:12879961),b(M,E,v,m>0?16773083:16760932),b(v,E,g,16770220),b(g,E,h,16775391)}}}const r=ts(t.geometry(),`
  float r=length(q.xy);
  float a=atan(q.x,q.y);
  float feather=filbert(vec2(r*54.,a*21.));
  float lane=pow(.5+.5*cos(a*6.),3.);
  float rhythm=minute*1.62+.59*sin(minute*.73)+2.21*sin(a*2.+minute*.38)+cos(a);
  float glint=pow(max(0.,cos(rhythm)),7.)*exp(-abs(r-.123-.051*sin(minute*1.92+a))*39.);
  float sun=exp(-r*39.)*(1.32+.13*cos(minute*2.26));
  float shaft=exp(-r*14.)*lane*(.56+.16*sin(minute*1.45+2.*a));
  vec3 goldLight=vec3(1.52,.76,.18)*(sun+shaft)+vec3(1.,.95,.67)*exp(-r*62.);
  outgoingLight=diffuseColor.rgb*(.36+.18*outgoingLight+.25*feather)+goldLight+
   vec3(.91,.96,1.)*(.32*edge+.28*windowLight+.17*rimLight)+vec3(1.2,.93,.51)*glint;
  diffuseColor.a=clamp(.46+.19*edge+.54*shaft+.44*sun+.18*glint,.45,.97);`,`
   float r=length(position.xy);
   float a=atan(position.x,position.y+.000001);
   transformed.xy*=1.+smoothstep(.04,.16,r)*(.031*sin(1.53*minute+2.*a)+.023*cos(2.02*minute-a));`,!0),o=ts(new ei(.036,2),`
  outgoingLight=vec3(2.1,1.42,.52)*(.98+.056*sin(minute*2.26));
  diffuseColor.a=.85-.49*edge;`);return r.renderOrder=1,i.add(o,r),i}function Ix(){const i=new De,t=new As,e=new Sn;i.name="The Guiding Star";const n=(a,c,l=0)=>new j(Math.sin(a*Math.PI/8)*c,Math.cos(a*Math.PI/8)*c,l),s=a=>n(a,a%4?.146:a%8?.214:.263),r=a=>new Ht(a);for(let a=0;a<8;a++){const c=a*2,l=s(c),f=n(c-1,.071),h=n(c+1,.071);for(const u of[-1,1]){const d=new j(0,0,.08*u),p=n(c,.083,.042*u),v=l.clone().lerp(p,.43);v.z+=.012*u;const g=f.clone().lerp(l,.27);t.triangle(f,g,v,r(a%2?14847544:15705434)),t.triangle(g,l,v,r(16772013)),t.triangle(f,v,p,r(16774366)),t.triangle(h,p,v,r(12216613)),t.triangle(h,v,l,r(a%2?5780562:7750180)),t.triangle(f,p,d,r(16774607)),t.triangle(d,p,h,r(15314772))}e.put($o([f,l],.00135),hn),e.put($o([l,h],.00135),hn);for(let u=0;u<3;u++){const d=n(c+.18*u+.24,.095+u*.042+.013*Math.cos(a),.026*Math.sin(a+u));e.oval(u===1?hn:pn,...d.toArray(),.002+u*9e-4)}}const o=ts(t.geometry(),`
  float rayDist=length(q.xy);
  float etch=filbert(vec2(rayDist*42.,atan(q.x,q.y)*18.));
  float arm=floor(atan(q.x,q.y)*1.27324+.5);
  float shimmer=pow(max(0.,sin(minute*(1.41+.17*sin(arm))+.57*sin(minute*.83+arm*1.7)+arm*4.28)),9.);
  float heartGlow=exp(-rayDist*rayDist*1360.)*(1.39+.14*cos(minute*2.1));
  float flash=shimmer*exp(-pow(abs(rayDist-.112-.05*sin(minute*.89+arm))*34.,2.));
  outgoingLight=diffuseColor.rgb*(.31+.23*outgoingLight+.3*etch)+vec3(1.,.71,.34)*heartGlow+edge*.22+windowLight*.48+vec3(1.,.92,.71)*flash;
  diffuseColor.a=.74+.22*edge+.27*heartGlow+.18*flash;`,"",!0);return i.add(o,e.mesh()),i}const Sr=i=>Xt.smoothstep(i,0,1),fu=new WeakMap;function Dx(i){const t=fu.get(i);if(t)return t;i.updateWorldMatrix(!0,!0);const e=i.matrixWorld.clone().invert(),n=new vi,s=new j;i.traverse(o=>{if(!(o instanceof ne))return;const a=o.geometry.attributes.position,c=e.clone().multiply(o.matrixWorld);for(let l=0;l<a.count;l++)n.expandByPoint(s.fromBufferAttribute(a,l).applyMatrix4(c))});const r=n.getBoundingSphere(new gi);return fu.set(i,r),r}class Ux{constructor(t,e){this.camera=t,this.sparks.visible=!1,this.sparks.frustumCulled=!1,e.add(this.sparks)}camera;sparks=new ea(new fr(1),new si({color:16767880}),17);dot=new Qe;shot;note=document.getElementById("note");t=0;closing=-1;spin=0;snowfall=0;settled=!1;w=0;h=0;clearWidth=0;clearHeight=0;size=0;projected=new j;point=new j;pivot=new j;get active(){return!!this.shot}get leaving(){return this.closing>=0}get item(){return this.shot?.item}get info(){return this.active?{x:this.projected.x,y:this.projected.y,r:this.size,world:this.point.toArray(),leaving:this.leaving}:null}compose(t,e,n){const s=this.camera,r=s.position.clone(),o=s.quaternion.clone(),a=s.zoom,c=Dx(t),[l,f,,h]=Fl[n?e:0],u=n?new j(l,h-.14,f):Cs[e].clone(),d=r.clone().sub(u);d.y=0;const p=d.length();p<.01&&d.set(0,0,1),d.normalize();const v=pi(u.clone().addScaledVector(d,Math.max(1.66,p-.28*Te(p-1.74))));v.y=r.y+(n?-.12:.025);const g=v.clone().sub(u);g.y=0,g.normalize();const m=new j(-g.z,0,g.x),y=u.clone().addScaledVector(g,n?.4:.62);y.y+=n?e===0?1.13:.99:e===2?.515:.47,y.addScaledVector(m,n?[.248,-.38,-.14][e]:e===2?.344:e===0?.39:.109);const x=new nn().setFromRotationMatrix(new _e().lookAt(v,y,s.up)),_=v.distanceTo(y),E=Math.min(n?.274:.307,_*.184),M=t.parent;M.updateWorldMatrix(!0,!1);const b=M.matrixWorld.clone().invert(),A=M.getWorldQuaternion(new nn).invert().multiply(x);return{item:t,box:n,index:e,p:r,q:o,zoom:a,shell:c,origin:u,goal:y,eye:v,orientation:x,localQ:A,inverse:b,depth:_,radius:E,towards:g}}begin(t,e,n){this.shot=this.compose(t,e,n),this.snowfall=0,Tx();const s=!n&&e===3;this.sparks.material.color.setHex(s?14282239:16767880),this.sparks.count=s?13:17,this.spin=0,this.closing=-1,this.t=0,this.settled=!1,document.body.classList.add("unwrapping")}close(){if(!this.shot)return;const{p:t,q:e,zoom:n,item:s}=this.shot,r=this.camera;r.position.copy(t),r.quaternion.copy(e),r.zoom=n,r.clearViewOffset(),r.updateMatrixWorld(),this.sparks.visible=s.visible=!1,this.shot=void 0,this.closing=-1,document.body.classList.remove("unwrapping")}collect(){this.leaving||(this.closing=0)}tick(t,e,n){if(!this.shot)return!1;const s=Ax(this.shot.item,t,e);if(n)return!1;const{item:r,box:o,index:a,p:c,q:l,zoom:f,shell:h,origin:u,goal:d,eye:p,orientation:v,localQ:g,inverse:m,depth:y,radius:x,towards:_}=this.shot,E=this.camera,M=innerWidth,b=innerHeight;if(o&&a===0&&!e&&(this.spin+=t*.42),!s&&this.settled&&!this.leaving&&M===this.w&&b===this.h)return!1;this.w=M,this.h=b,this.leaving?this.closing=e?1:Te(this.closing+t/.82):this.t=e?6:Math.min(6,this.t+t),this.settled=this.t>=6;const A=this.t,w=Sr(this.closing),S=Sr(A/(o?1.62:1.34))*(1-w),R=Sr((A-(o?.68:0))/(o?.94:1.21)),I=Sr((6-A)/2)*R,F=M<=740&&b>M;if(!this.leaving){const K=this.note.getBoundingClientRect();this.clearWidth=F?M:Math.max(.49*M,K.left),this.clearHeight=F?Math.max(.46*b,K.top):b}const H=this.clearWidth||M,U=this.clearHeight||b,O=Math.min(H*(F?.196:.18),U*(o?.134:.159),b*.168)*Math.sqrt(y*y-x*x)/x;E.position.lerpVectors(c,p,S),pi(E.position),E.quaternion.copy(l).slerp(v,S),E.zoom=Xt.lerp(f,Xt.clamp(2*O*Math.tan(E.fov*Math.PI/360)/b,.52,4.45),S),E.setViewOffset(M,b,(M*.5-H*.52)*S,(b*.5-U*(o?.332:.405))*S,M,b),E.updateMatrixWorld(),this.point.lerpVectors(u,d,R),o&&this.point.addScaledVector(_,-.23*Math.sin(R*Math.PI)),o||this.point.addScaledVector(_,.23*(1-R)),this.point.y+=.027*Math.sin(A*2.96)*I+.123*w,r.quaternion.copy(g),r.rotateY(.33*Math.sin(this.spin)-.14-.96*(1-R)+.34*Math.sin(A*1.68)*I+w*.84),r.rotateZ(.074*Math.sin(this.spin*.83)),r.rotateZ(!o&&a===1?-.27:-.055+.049*Math.sin(A*2.7)*I);const z=x/h.radius*(.13+.87*R)*(1-Sr(this.closing*1.49));if(r.visible=z>.002&&(!o||A>.68),r.scale.setScalar(z),r.position.copy(this.point).applyMatrix4(m).sub(this.pivot.copy(h.center).multiplyScalar(z).applyQuaternion(r.quaternion)),this.projected.copy(this.point).project(E),this.projected.set((this.projected.x+1)*M/2,(1-this.projected.y)*b/2,0),this.size=z*h.radius*E.projectionMatrix.elements[5]*b/(2*Math.max(.1,E.position.distanceTo(this.point))),!o&&a===3){if(this.sparks.visible=!e&&R>.01,e)return!0;this.snowfall+=t;for(let K=0;K<this.sparks.count;K++){const rt=(K*.618+this.snowfall*(.14+.012*(K%5)))%1,vt=K*2.4,Lt=this.dot;Lt.position.set(Math.sin(vt)*.91+.089*Math.sin(5*rt+vt),.84-1.83*rt,.55*Math.cos(vt)),Lt.position.multiplyScalar(x).applyQuaternion(v).add(this.point),Lt.scale.setScalar((.002+.003*(.5+.5*Math.sin(37*K)))*Math.sin(Math.PI*rt)*R*(1-w)),Lt.updateMatrix(),this.sparks.setMatrixAt(K,Lt.matrix)}return this.sparks.instanceMatrix.needsUpdate=!0,!0}const W=this.leaving?this.closing:Te((A-(o?.78:.32))/3.3);if(this.sparks.visible=!e&&W>0&&W<1,this.sparks.visible){for(let K=0;K<this.sparks.count;K++){const rt=Te(W*1.39-K%5*.094),vt=Ee*K*.382+rt*1.16,Lt=x*(this.leaving?.21+rt*1.24:.72+.45*rt),It=this.dot;It.position.set(Math.sin(vt)*Lt,Math.cos(vt)*Lt*.72+x*(rt-.62),Math.sin(vt*4)*Lt*.39),It.position.applyQuaternion(v).add(this.point),It.scale.set(.005,.011,.004).multiplyScalar((1+.34*Math.cos(K*9))*Math.sin(rt*Math.PI)),It.updateMatrix(),this.sparks.setMatrixAt(K,It.matrix)}this.sparks.instanceMatrix.needsUpdate=!0}return!0}get finished(){return this.closing===1}}const ji=new j(8,We(8,17.65)+1.773,17.65),ti={yaw:.89,pitch:.604},cl=1.014,Nx=Xt.degToRad,Xi=i=>Xt.smoothstep(i,0,1),du=i=>Math.atan2(Math.sin(i),Math.cos(i));function Fx(){const i=new De,t=new Sn,e=1518918,n=11893305,s=16764535;i.position.copy(ji);function r(c,...l){t.put(new ur(l.map(([f,h])=>new mt(h,f)),48).rotateX(-Math.PI/2),c)}r(e,[-.83,.103],[-.76,.146],[.36,.15],[.46,.178],[.87,.178]),r(791333,[.99,.165],[.85,.15],[.31,.129],[-.77,.128],[-.824,.073],[-.99,.059]),r(n,[.28,.149],[.33,.184],[.79,.191],[.82,.197],[.855,.193]),r(e,[.82,.192],[.839,.209],[.983,.209],[1,.201],[1,.17],[.86,.17]),r(n,[-.959,.085],[-.95,.099],[-.844,.102],[-.827,.121],[-.78,.125],[-.755,.151]),r(1316644,[-.928,.095],[-.988,.11],[-1.009,.097],[-cl,.082],[-cl,.064],[-1,.058],[-.962,.06]);for(const[c,l,f]of[[.995,.19,.014],[.863,.209,.006],[.814,.196,.006],[.69,.19,.004],[.657,.19,.002],[.364,.186,.009],[.306,.171,.007],[.068,.151,.011],[-.068,.151,.011],[-.589,.15,.006],[-.627,.15,.004],[-.754,.149,.009],[-.879,.103,.009],[-.977,.11,.004],[-1.012,.076,.005]])t.put(new qn(l,f,7,48),s,0,0,-c);for(let c=0;c<40;c++){const l=c*Math.PI/20;t.put(new Oi(.005,.004,c%5?.021:.048),s,.192*Math.sin(-l),.192*Math.cos(l),-.736,l)}for(const c of[-1,1])t.put(new Fn(.065,.065,.09,28).rotateZ(Math.PI/2),n,c*.169,0),t.oval(s,c*.222,0,0,.017,.045,.045);const o=new Nn({vertexColors:!0,metalness:.46,roughness:.34,side:Ge});i.add(t.mesh(o));const a=new Ku({color:2049633,emissive:795451,specular:9824511,shininess:74,transparent:!0,opacity:.77});for(const[c,l,f]of[[-.944,.165,-1],[.981,.058,1]]){const h=new ne(new Zn(l,40,14).scale(1,1,.16),a);h.position.z=c,i.add(h);const u=new sa(0,0,.79*l,.78*l,.66,2.27),d=new ne(new ss(new xi(u.getPoints(20).map(p=>new j(p.x,p.y,c+f*l*.104))),22,.016*l,5),new si({color:11131620}));i.add(d)}return i.rotation.set(ti.pitch,ti.yaw,0,"YXZ"),i}class kx{tube=Fx();progress=0;back=!1;home;wide=!1;get angles(){return[this.offset.x,this.offset.y]}aim=new mt;offset=new mt;power=1;focus=1;rim={value:0};blink={value:0};aspect={value:1};aperture=new ne(new sn(2,2),new Se({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{aspect:this.aspect,rim:this.rim,blink:this.blink},vertexShader:"varying vec2 xy;void main(){xy=position.xy;gl_Position=vec4(xy,0.,1.);}",fragmentShader:`varying vec2 xy;uniform float aspect,rim,blink;
   void main(){
    vec2 p=xy*vec2(aspect,1.)/min(1.,aspect);
    float r=length(p),h=atan(p.y,p.x);
    float edge=smoothstep(.914,.93,r);
    float light=.35+.19*cos(h-1.1)+.1*cos(h*3.);
    float brass=light*(1.-smoothstep(.001,.005,abs(r-.944)))+.18*(1.-smoothstep(.001,.003,abs(r-.955)));
    float a=max(edge,.69*smoothstep(.58,.965,r));
    vec3 ink=mix(vec3(.011,.018,.046),vec3(.044,.068,.119),exp(-8.*abs(r-.95)));
    gl_FragColor=vec4(ink+brass*vec3(1.,.76,.39),max(blink,a*rim));
   }`}));constructor(){this.aperture.renderOrder=100,this.aperture.frustumCulled=!1,this.aperture.visible=!1}get active(){return!!this.home}get viewing(){return this.progress===1&&!this.back}get through(){return this.progress>=.8}get magnification(){return this.focus}begin(t){this.wide=!1,this.reset(),this.progress=0,this.back=!1;const e=t.position.clone(),n=e.x-ji.x,s=e.z-ji.z,r=du(Math.atan2(n,s)-ti.yaw),{x:o,y:a}=new bn().setFromQuaternion(t.quaternion,"YXZ");this.home={p:e,pitch:o,yaw:du(a-ti.yaw-r),arc:r,radius:Math.hypot(n,s),fov:t.fov,zoom:t.zoom},this.aperture.visible=!0}reset(){this.aim.set(0,0),this.power=1}leave(){this.back=!0}turn(t,e,n=!1){if(!this.viewing)return;const s=this.wide?1.42:.168,r=this.wide?-.405:-.105,o=this.wide?.81:.105,a=n?this.wide?.78:.65:this.wide?.81:.38;this.aim.x=Xt.clamp(this.aim.x+t*a/this.focus,-s,s),this.aim.y=Xt.clamp(this.aim.y+e*(a+.04)/this.focus,r,o)}zoom(t){this.power=Xt.clamp(this.power+t,.81,1.46)}update(t,e,n){const s=this.home,r=Math.abs(s.arc)*.28,o=this.progress=n?this.back?0:1:Te(this.progress+e/(this.back?-1.36-r:2.15+r)),a=Xi(o/.55),c=Xi((o-.55)/.215),l=Xi((o-.77)/.21),f=n?1:1-Math.exp(-e*19);if(this.offset.lerp(this.aim,f),this.offset.distanceToSquared(this.aim)<1e-9&&this.offset.copy(this.aim),this.focus=Xt.lerp(this.focus,this.power,f),Math.abs(this.focus-this.power)<1e-5&&(this.focus=this.power),this.tube.rotation.set(ti.pitch+this.offset.y*l,ti.yaw+this.offset.x*l,0,"YXZ"),a<1){const u=ti.yaw+s.arc*(1-a),d=Math.sin(Math.PI*a),p=Xt.lerp(s.radius,1.4*Math.cos(ti.pitch),a)+.29*d,v=ji.x+p*Math.sin(u),g=ji.z+p*Math.cos(u),m=Xi((a-.48)/.52),y=Xt.lerp(s.p.y,ji.y-1.4*Math.sin(ti.pitch),m)+d*.12;t.position.set(v,Math.max(y,We(v,g)+.62),g),t.rotation.set(Xt.lerp(s.pitch,ti.pitch,m),u+s.yaw*(1-Xi(o/.39)),0,"YXZ")}else t.position.set(0,0,Xt.lerp(1.4,cl+.099,c)).applyQuaternion(this.tube.quaternion).add(ji),t.quaternion.copy(this.tube.quaternion);const h=2*Math.atan(Math.tan(Nx(10.6))/Math.min(1,t.aspect)/this.focus);t.fov=Xt.lerp(s.fov,Xt.radToDeg(h),l),t.zoom=Xt.lerp(s.zoom,1,a),t.updateProjectionMatrix(),t.updateMatrixWorld(),this.rim.value=Xi((o-.62)/.15),this.aspect.value=t.aspect,this.blink.value=Xi((o-.702)/.08)*(1-Xi((o-.823)/.17)),this.tube.visible=!this.through,!o&&this.back&&(this.home=void 0,this.aperture.visible=!1,this.offset.set(0,0),this.focus=1)}}const zx=new j(12.13,1.62,6.71),Ox=ji,Bx=new vi(new j(8.58,0,2.07),new j(13,3.64,6.05)),Hx=[...Dl.map(([i,t,e])=>[i,t,.124*e,e*.87]),...Ul.map(([i,t,e])=>[i,t,.136,e]),...ha.map(([i,t])=>[i,t,.099,1.8]),[-9.95,6,.13,1.45],[-8.01,17.66,.26,1.02],[-8.68,0,.98,7],[7.91,.4,1.03,7]].map(([i,t,e,n])=>({x:i,z:t,r:e,top:We(i,t)+n}));function Vx(i,t){const e=[...Cs.map((h,u)=>({p:h.clone().add(new j(0,-.329,0)),i:u,kind:"sock",r:.41,limit:3.65,label:"拾起圣诞袜"})),...Fl.map(([h,u,d,p],v)=>({p:new j(h,p*.56,u),i:v,kind:"gift",r:d*.594,limit:4.35,label:"打开礼盒"})),{p:new j(0,6.37,0),i:-2,kind:"star",r:.419,limit:7.7,label:"触碰树顶星"},{p:zx,i:0,kind:"post",r:.369,limit:3.6,label:"打开信箱"},{p:Ox,i:0,kind:"lens",r:.46,limit:3.6,label:"透过望远镜"},...t.map((h,u)=>({p:h,i:u,kind:"ball",r:.147,limit:u>=t.length-4?4.67:4.45,label:"轻拨挂饰"}))],n=new Zp,s=new mt,r=new j,o=new Jr,a=new j;let c=!1;function l(h){const u=i.position,d=h.p,p=u.distanceTo(d);if(p>h.limit)return!1;if(h.kind==="star")return Math.hypot(u.x,u.z)<(c?6.35:5.71)&&(c||i.rotation.x>.367);if(h.kind==="ball"&&d.x*u.x+d.z*u.z<.095)return!1;o.set(u,r.subVectors(d,u).normalize());const v=o.intersectBox(Bx,a);if(v&&v.distanceTo(u)<p-.14)return!1;const g=d.x-u.x,m=d.z-u.z,y=Math.max(.01,g*g+m*m);for(const x of Hx){const _=((x.x-u.x)*g+(x.z-u.z)*m)/y;if(!(_<0||_>1||u.y+(d.y-u.y)*_>x.top)&&(u.x+g*_-x.x)**2+(u.z+m*_-x.z)**2<x.r**2)return!1}for(let x=1;x<10;x++){const _=a.lerpVectors(u,d,x*.1);if(We(_.x,_.z)>_.y||_.x*_.x+_.z*_.z<(.86*Math.max(0,1-_.y/6))**2)return!1}return!0}function f(h,u,d=!1,p){n.setFromCamera(s.set(h/innerWidth*2-1,1-u/innerHeight*2),i);let v,g=1/0,m=!1;const y=(innerWidth<700?24:15)*2*Math.tan(i.fov*Math.PI/360)/(i.zoom*innerHeight);for(const x of e){if(p&&!p(x))continue;const _=x.p.distanceTo(i.position);if(d&&_>x.limit)continue;const E=a.copy(x.p).project(i);if(Math.abs(E.x)>.996||Math.abs(E.y)>.992||Math.abs(E.z)>1)continue;if(c&&x.kind==="star"){const A=E.x*innerWidth*.5+innerWidth*.5-h,w=-E.y*innerHeight*.5+innerHeight*.5-u,S=innerWidth<740?38:29;if(l(x)&&(d?Math.abs(E.x)<.59&&Math.abs(E.y)<.67:A*A+w*w<S*S))return{hit:x,far:!1}}const M=d?Math.hypot(E.x,E.y)*.68+(x.kind==="sock"?-.3:0):n.ray.distanceToPoint(x.p)/Math.max(x.r,_*y),b=x.kind==="ball"&&x.i>=t.length-4?.12:0;if(!(M>=1||M+_*.014-b>=g)){if(!l(x)){m=!0;continue}g=M+_*.014-b,v=x}}return{hit:v,far:m}}return{find:f,targets:e,sight:l,get shining(){return c},set shining(h){c=h;const u=e.find(d=>d.kind==="star");u.limit=h?8.2:7.7,u.label=h?"轻触星光":"触碰树顶星"}}}function Gx(i,t){const e={value:0},n=new ne(new sn(1.9,1.04),new Se({transparent:!0,depthTest:!1,depthWrite:!1,blending:jn,uniforms:{clock:t,wind:e},vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform float clock,wind; varying vec2 p;
  void main(){
   float x=p.x,t=wind*.114;
   float open=smoothstep(9.,17.59,clock);
   float spread=mix(.04,.69,open);
   float rise=.04*sin(7.*x+t)+.024*sin(21.*x-.5*t)+.017*cos(33.*x+t);
   float y=p.y+.17-.122*open-rise-.125*x;
   float strand=x-.205*y+.011*sin(63.*x+t)+.009*sin(17.*x-t)-.008*t;
   float veil=exp(-abs(y)*(y>0.?9.:38.));
   float light=.73+.14*cos(strand*210.)+.095*sin(strand*446.+t);
   float fold=exp(-abs(y-.067-.03*sin(x*14.+t))*15.);
   float alpha=(veil*light+.4*fold)*open*(1.-smoothstep(spread*.4,spread,abs(x+.04)));
   alpha*=1.-.51*smoothstep(17.59,29.,clock);
   vec3 col=mix(vec3(.125,.75,.68),vec3(.51,.39,.88),smoothstep(-.2,.45,x+.083*sin(t)+y));
   gl_FragColor=vec4(col,alpha*.46*(1.-smoothstep(.37,.51,abs(p.y))));
  }`}));n.position.z=-1.02,n.renderOrder=-.5,i.add(n);const s=new Me,r=[],o=Ne(1925);for(let c=0;c<62;c++)r.push(o(),o(),o());s.setAttribute("position",new Jt(r,3));const a=new Ss(s,new Se({transparent:!0,depthTest:!1,depthWrite:!1,blending:jn,uniforms:{clock:t,wind:e},vertexShader:`
  uniform float clock,wind;varying float a;
  void main(){
   float u=fract(position.y+wind*(.039+position.z*.028));
   float x=(position.x-.5)*1.26+.03*sin(wind*.47+position.z*65.);
   float y=.118-u*.81+position.z*.051;
   vec3 p=vec3(x,y,-1.);
   a=smoothstep(17.7,22.8,clock)*smoothstep(0.,.22,u)*(1.-smoothstep(.71,1.,u));
   a*=.58+.28*sin(wind*1.52+position.x*423.);
   gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
   gl_PointSize=3.5+6.5*position.z;
  }`,fragmentShader:`varying float a;void main(){
   vec2 k=gl_PointCoord-.5;
   gl_FragColor=vec4(1.,.716,.32,a*(exp(-94.*dot(k,k))+.3*exp(-16.*dot(k,k))));
  }`}));return a.frustumCulled=!1,a.renderOrder=3,i.add(a),(c,l,f,h)=>{e.value+=l?0:c,n.visible=h&&t.value>9,a.visible=!l&&t.value>17.7,s.setDrawRange(0,f?25:62)}}const Oo=.44,Af=1.03,Wx={stars:[[-.268,.083],[-.114,.062],[.005,-.012],[.167,.109],[.145,.011],[-.135,-.107],[-.172,-.046],[.083,.094],[.011,-.055]],brush:[[[-.268,.083],[-.178,.081],[-.114,.062],[-.053,.032],[.005,-.012]],[[-.268,.083],[-.151,.033],[-.082,-.017],[-.038,-.035]],[[-.23,.061],[-.156,.048],[-.083,.017],[-.038,-.026]],[[.005,-.012],[.035,.034],[.083,.094],[.167,.109]],[[.167,.109],[.119,.076],[.091,.035],[.077,.005]],[[.14,.094],[.096,.076],[.061,.024]],[[.005,-.012],[.076,.004],[.12,.022],[.145,.011],[.181,.004]],[[.181,.004],[.14,-.006],[.075,-.038],[.011,-.055],[-.05,-.064],[-.135,-.107]],[[-.038,-.035],[-.078,-.049],[-.172,-.046],[-.093,-.073],[-.135,-.107]]]},qx={stars:[[-.274,.081],[-.123,.064],[0,-.029],[.126,.068],[.275,.103],[-.083,-.011],[.086,-.006],[0,-.083]],brush:[[[-.274,.081],[-.206,.085],[-.123,.064],[-.053,.021],[0,-.029]],[[-.274,.081],[-.181,.053],[-.083,-.011],[-.024,-.042]],[[-.217,.068],[-.12,.032],[-.058,-.005]],[[0,-.029],[.058,.031],[.126,.068],[.208,.097],[.275,.103]],[[.275,.103],[.211,.075],[.086,-.006],[.024,-.042]],[[.215,.081],[.131,.032],[.063,.001]],[[-.024,-.042],[0,-.083],[.024,-.042]],[[-.037,-.025],[0,-.048],[.037,-.023]]]};function Xx(i,t){const e=[],n=[],s=[],r=[],o=Ne(32446),a=48;i.brush.forEach((f,h)=>{const u=new xi(f.map(([d,p])=>new j(d,p,0)));for(let d=0;d<4;d++){const p=d===0?0:(o()-.5)*.0095,v=d===0?1:.58,g=11.64+.52*h+.082*d;for(let m=0;m<=a;m++){const y=m/a,x=u.getPointAt(y),_=u.getTangentAt(y),E=Math.sin(Math.PI*y)**.52*(.00186+59e-5*o())*(d===0?1:.44),M=p*Math.sin(Math.PI*y)+44e-5*Math.sin(y*27+d*1.71),b=e.length/3;for(const A of[-1,1])e.push(x.x-_.y*(M+E*A),x.y+_.x*(M+E*A),-1),n.push(y,A),r.push(g,v);m&&s.push(b-2,b-1,b,b-1,b+1,b)}}});const c=new Me;for(const[f,h]of Object.entries({position:e,uv:n,ink:r}))c.setAttribute(f,new Jt(h,f==="position"?3:2));c.setIndex(s);const l=new ne(c,new Se({side:Ge,depthTest:!1,depthWrite:!1,transparent:!0,forceSinglePass:!0,uniforms:{clock:t},vertexShader:`attribute vec2 ink;varying vec4 mark;void main(){
   mark=vec4(uv,ink);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`,fragmentShader:`uniform float clock;varying vec4 mark;
   void main(){
    float f=(clock-mark.z)*.65-mark.x;
    float edge=1.-smoothstep(.36,1.,abs(mark.y));
    float gap=.79+.16*sin(127.*mark.x+mark.z)+.09*cos(43.*mark.x-mark.z);
    float lead=1.-smoothstep(.0,.23,abs(f));
    gl_FragColor=vec4(mix(vec3(1.,.762,.374),vec3(1.,.97,.741),lead+.27*edge),
       clamp((.46+.51*edge)*mark.w*gap*smoothstep(-.08,.025,f)+lead*.27,0.,1.));
   }`}));return l.renderOrder=1,l}function Yx(i,t){const e=t==="B"?qx:Wx,n=new De,s={value:-1};n.rotation.set(Af,Oo,0,"YXZ"),n.scale.setScalar(97),i.add(n);const r=Xx(e,s),o=new ea(new sn,new Se({uniforms:{clock:s},transparent:!0,depthWrite:!1,depthTest:!1,vertexShader:`uniform float clock;varying vec2 v;varying float power,primary;
   void main(){
    float j=float(gl_InstanceID);
    primary=1.-step(4.5,j);
    float start=j<5.?9.+j*.74:13.42+(j-5.)*.67;
    power=smoothstep(start,start+1.48,clock);
    v=position.xy*2.;vec4 p=instanceMatrix*vec4(0.,0.,0.,1.);
    p.xy+=v*mix(.013,.043,power)*mix(.53,1.,primary);
    gl_Position=projectionMatrix*modelViewMatrix*p;
   }`,fragmentShader:`varying vec2 v;varying float power,primary;
   void main(){
    float d=length(v);
    float core=1.-smoothstep(.055,.14,d);
    float star=exp(-abs(v.x*v.y)*133.)*(1.-smoothstep(.05,.71,d));
    float grain=.91+.08*cos(atan(v.y,v.x)*15.+d*12.);
    float halo=exp(-4.2*d)*grain*(1.-smoothstep(.74,1.,d));
    vec3 c=mix(vec3(1.,.651,.19),vec3(1.,.968,.811),core+.29*star);
    gl_FragColor=vec4(c,clamp((core+star*.72+halo*.93)*mix(.72*primary,1.,power),0.,1.));
   }`}),e.stars.length);e.stars.forEach(([u,d],p)=>o.setMatrixAt(p,new _e().makeTranslation(u,d,-1))),o.frustumCulled=!1,o.renderOrder=2,n.add(r,o);const a=new ne(new sn(2,2),new Se({uniforms:{clock:s},transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 v;uniform float clock;void main(){
   float a=smoothstep(7.,15.,clock)*(.41+.23*(1.-v.y));
   gl_FragColor=vec4(.02,.052,.148,a);
  }`}));a.frustumCulled=!1,a.renderOrder=-1,n.add(a);const c=new sn(1,1,24,1),l=[];for(let u=0;u<c.attributes.position.count;u++){const d=c.attributes.uv.getX(u);l.push(.86*d*d,.78*d*d,.63*d)}c.setAttribute("color",new Jt(l,3));const f=[0,1].map(()=>{const u=new ne(c,new si({vertexColors:!0,transparent:!0,depthTest:!1,depthWrite:!1,blending:jn}));return u.rotation.z=Math.PI+.51,u.renderOrder=0,n.add(u),u}),h=Gx(n,s);return(u,d,p,v,g)=>{s.value=u,h(d,p,v,g),r.visible=u>11,a.visible=u>=7,f.forEach((m,y)=>{const x=(u-[13.4,17.62][y])/1.8;m.visible=x>0&&x<1,m.visible&&(m.position.set(.458-.882*x,.289-.21*y-.49*x,-.961),m.scale.set(.144,.00145,1),m.material.opacity=.83*Math.sin(x*Math.PI))})}}const Pr={angle:0,zoom:0,tilt:0,slide:0},jx=Object.keys(Pr),qe=Xt.clamp,pu=i=>i*i*(3-2*i),us=(i,t)=>1.64+(We(i-.57,t)+We(i+.57,t)+We(i,t-.57)+We(i,t+.57))*.25,mu=i=>i===6?6:i<6?i:i===14?4:i===15?0:i>=9?i-8:0;class Zx{constructor(t){this.canvas=t,px(()=>this.stop()),t.tabIndex=0,Fr(t,"aria-label","拖动环绕或抬头，滚轮或双指缩放。方向键转动，WASD 漫步，按住 Shift 快走，Home 回广场，回车触碰画面中心的物件。"),t.onpointerdown=n=>{if(this.locked||n.button!==0||this.fingers.size>=2||!Sf(t,n.pointerId))return;this.touching=n.pointerType==="touch",this.fingers.set(n.pointerId,new mt(n.clientX,n.clientY)),this.singleDrag=this.fingers.size===1,this.lookDrag.set(0,0),this.tap=this.fingers.size===1&&!this.stick.lengthSq()?new mt(n.clientX,n.clientY):null,this.touchSlop=this.touching?5:2.5,this.fling.set(0,0),this.lastMove=n.timeStamp;const[s,r]=this.fingers.values();this.gap=r?s.distanceTo(r):0},t.onpointermove=n=>{const s=this.fingers.get(n.pointerId);if(!s||this.locked)return;const r=n.clientX-s.x,o=n.clientY-s.y;if(!(this.tap&&Math.hypot(r,o)<this.touchSlop)){if(this.tap=null,this.interrupt(),s.set(n.clientX,n.clientY),this.fingers.size>1){const[a,c]=this.fingers.values(),l=a.distanceTo(c);this.gap>12&&l>12&&this.zoom(qe(Math.log(l/this.gap),-.5,.5)*(this.optics.active?.67:this.photograph?.8:1.08)),this.gap=l,this.fling.set(0,0)}else{const a=this.sensitivity/this.camera.zoom,c=this.optics.active?84e-5:this.photograph?.00114:this.walking?.00183:.00158,l=qe(400/Math.min(t.clientWidth,t.clientHeight),.66,1.08),f=r*(this.reverseX?-1:1)*a*(this.touching?c*l:-qe((this.walking?1.86:1.48)/t.clientWidth,54e-5,.0031)),h=o*(this.reverseY?-1:1)*a*(this.touching?c*l*.79:qe(1.03/t.clientHeight,63e-5,.0027));this.turn(f,h),this.singleDrag&&(this.lookDrag.x+=f,this.lookDrag.y+=h);const u=qe((n.timeStamp-this.lastMove)*.001,.008,.12);this.fling.lerp(new mt(f/u,h/u).clampLength(0,1.5),1-Math.exp(-u*22))}this.lastMove=n.timeStamp}},t.onpointerup=n=>{if(!this.fingers.has(n.pointerId))return;const s=!this.locked&&!this.stick.lengthSq()&&this.tap&&this.tap.distanceTo(new mt(n.clientX,n.clientY))<this.touchSlop;(this.touching||n.timeStamp-this.lastMove>55||this.fingers.size!==1)&&this.fling.set(0,0),this.fingers.delete(n.pointerId),this.singleDrag&&!this.locked&&this.onLookGesture(this.lookDrag.length()),this.singleDrag=!1,this.lookDrag.set(0,0),this.tap=null,this.gap=0,s&&this.onPick(n.clientX,n.clientY)},t.onpointercancel=()=>this.stop(),t.onlostpointercapture=n=>{this.fingers.has(n.pointerId)&&this.stop()},t.addEventListener("touchstart",n=>{n.cancelable&&n.preventDefault()},{passive:!1}),t.addEventListener("touchmove",n=>{n.cancelable&&n.preventDefault()},{passive:!1}),t.addEventListener("wheel",n=>{n.ctrlKey||n.metaKey||this.locked||(n.preventDefault(),this.interrupt(),this.zoom(-qe(n.deltaY*(n.deltaMode===1?16:1),-136,136)*94e-5))},{passive:!1}),window.addEventListener("keydown",n=>{if(n.ctrlKey||n.metaKey||n.altKey||this.locked||n.target instanceof HTMLInputElement||n.target instanceof HTMLTextAreaElement)return;const s=n.key.toLowerCase();if(!((this.optics.active||this.skyHold)&&!s.startsWith("arrow"))){if(s==="shift"){this.held.add(s);return}if(["w","a","s","d"].includes(s)){if(n.repeat)return;this.walk(),this.held.add(s),n.shiftKey&&this.held.add("shift")}else if(s==="home")this.onHome();else if(s==="enter"&&n.target===t)this.onPick(innerWidth*.5,innerHeight*.5);else if(s.startsWith("arrow")){if(n.repeat)return;this.interrupt(),this.held.add(s);const r=this.walking?-.048:.048;this.turn(s==="arrowleft"?-r:s==="arrowright"?r:0,s==="arrowup"?.052:s==="arrowdown"?-.052:0)}else return;n.preventDefault()}}),window.addEventListener("keyup",n=>this.held.delete(n.key.toLowerCase()));const e=()=>this.stop();window.addEventListener("blur",e),window.addEventListener("pagehide",e),window.addEventListener("pageshow",n=>{n.persisted&&e()}),document.addEventListener("visibilitychange",e)}canvas;optics=new kx;camera=new Un(43,1,.06,230);current={...Pr};goal={...Pr};fingers=new Map;gap=0;tap=null;held=new Set;quick=!1;get pace(){return this.speed.length()*2.73}speed=new mt;fling=new mt;lastMove=0;touchSlop=0;lookDrag=new mt;singleDrag=!1;panKeys=new mt;yaw=0;pitch=0;focus=1;mount;frame(t){this.transition=void 0,this.walking=!0,this.place=t.place,this.yaw=t.yaw,this.pitch=t.pitch,this.focus=1,this.apply(t);const e=this.camera;(e.fov!==t.fov||e.zoom!==1)&&(e.fov=t.fov,e.zoom=1,e.updateProjectionMatrix())}tripod(t){this.mount=t,t&&(this.stop(),this.frame(t(this.camera.aspect)))}transition;place=0;walking=!1;locked=!1;still=!1;stick=new mt;sensitivity=1;reverseX=!1;reverseY=!1;photograph=!1;touching=!1;cancelTap(){this.tap=null,this.fling.set(0,0)}onHome=()=>{};skyHold=!1;onLookGesture=t=>{};onPick=(t,e)=>{};onArrive=()=>{};onControl=()=>{};onStop=()=>{};get traveling(){return!!this.transition}stopStick(){this.stick.set(0,0),this.speed.set(0,0)}stop(){this.held.clear(),this.stopStick(),this.fling.set(0,0),this.panKeys.set(0,0);const t=[...this.fingers.keys()];this.fingers.clear(),this.tap=null,this.gap=0,this.singleDrag=!1,this.lookDrag.set(0,0);for(const e of t)al(this.canvas,e);this.onStop()}settle(){this.stop(),this.yaw=this.camera.rotation.y,this.pitch=this.camera.rotation.x,this.focus=this.camera.zoom,Object.assign(this.goal,this.current)}interrupt(){this.transition&&(this.transition=void 0,this.walking=!0,this.yaw=this.camera.rotation.y,this.pitch=this.camera.rotation.x),this.onControl()}walk(){this.mount=void 0,this.interrupt(),this.walking||(this.walking=!0,this.yaw=this.camera.rotation.y,this.pitch=this.camera.rotation.x,this.focus=1)}turn(t,e){if(this.optics.active)return this.optics.turn(t,e,this.touching);if(this.skyHold){this.yaw=qe(this.yaw+t,Oo-.28,Oo+.38),this.pitch=qe(this.pitch+e,.42,1.28);return}this.walking?(this.yaw+=t,this.pitch=qe(this.pitch+e,-1.07,1.51)):this.set({angle:this.goal.angle+t,tilt:this.goal.tilt+e})}zoom(t){if(this.optics.active)return this.optics.zoom(t);this.skyHold?this.focus=qe(this.focus+t*.65,.84,1.65):this.walking?this.focus=qe(this.focus+t*.87,1,2.2):this.set({zoom:this.goal.zoom+t})}close(){this.walking?this.focus=this.focus>1.3?1:1.79:this.set({zoom:this.goal.zoom>.72?0:1,tilt:0,slide:0})}get closeUp(){return this.walking?this.focus>1.3:this.goal.zoom>.72}set(t,e=!1){const n=this.goal;Object.assign(n,t),n.angle=qe(n.angle,-1.07,1.07),n.zoom=qe(n.zoom,0,1.18),n.tilt=qe(n.tilt,-.22,1.21),n.slide=qe(n.slide,-1.08,1.08),e&&Object.assign(this.current,n)}squareFov(){const t=this.camera.aspect;return t<.82?qe(Xt.radToDeg(2*Math.atan(.266/t)),57.5,70):innerHeight<=540?47.5:44.5}resize(t){const e=this.camera,n=e.aspect<.82,s=this.mount?.(t);if(this.mount&&s){const r=s.pitch-this.mount(e.aspect).pitch;this.pitch=qe(this.pitch+r,-1.07,1.51),e.rotation.x=qe(e.rotation.x+r,-1.07,1.51),e.updateMatrixWorld()}if(e.aspect=t,e.fov=s?.fov??(this.walking?t<.82?this.phoneFov():48:this.squareFov()),this.transition&&this.place===0&&(this.transition.to=this.station(0)),n!==t<.82&&this.place===7&&this.walking&&!this.optics.active&&Math.abs(e.position.x)<.04&&Math.abs(e.position.z-(n?6.055:5.12))<.04){const r=this.station(7);this.pitch=r.pitch,this.apply(r)}e.updateProjectionMatrix()}orbit({angle:t,zoom:e,tilt:n,slide:s}){const r=this.camera,o=r.aspect<.82,a=o?Math.max(11.14,2.51/(Math.tan(this.squareFov()*Math.PI/360)*r.aspect)):11.47,c=Te(e),l=Math.min(a,21.5,8.96/Math.max(.01,Math.abs(Math.sin(t)))),f=1/((1-c)/l+c/3.69)-Math.max(0,e-1)*3.46,h=s*(1-.58*c)-.194*c*c,u=Math.sin(t),d=Math.cos(t),p=1.94+.55*c+.42*Te(1.54-1.7*r.aspect)*(1-c),v=new j(f*u+d*h,p,f*d-u*h);return(Math.abs(v.x)>4||v.z>12)&&pi(v),{p:v,yaw:t,pitch:Math.atan2(3.05+(o?.03:0)*(1-c)-.64*c-p,f)+n}}station(t){if(!t)return this.orbit(Pr);if(t===7||t===8){const a=t===7&&this.camera.aspect<.82?6.055:5.12;return{p:new j(0,us(0,a),a),yaw:0,pitch:t===7?this.camera.aspect<.82?.131:-.256:.733}}if(t===15){const a=$r().get("exhibit")==="one",c=a?.65:0,l=a?3.28:5.18;return{p:new j(c,us(c,l),l),yaw:a?.026:.019,pitch:a?-.205:.142}}if(t>=9){const a=t===14?new j(12.13,1.56,6.71):Cs[t-9].clone().add(new j(0,-.24,0)),c=pi(new j(a.x+[.12,-.21,.45,.015,-.14,-.39][t-9],0,a.z+(this.camera.aspect<.8?3.03:2.77)));c.y=us(c.x,c.z);const l=Math.atan2(a.y-c.y,c.z-a.z);return{p:c,yaw:Math.atan2(c.x-a.x,c.z-a.z),pitch:l+.064}}const e=this.camera.aspect<.82,[n,s,r,o]=[[],[.23,20.36,e?-.211:-.154,-.014],[-9.15,10.83,.145,-.018],[8.69,21.92,.192,.073],e?[10.28,14.19,-.027,.012]:[8.97,13.58,-.194,.038],[-7.47,22.37,e?.042:.111,-.138],[0,24.24,0,.07]][t];return{p:new j(n,us(n,s),s),yaw:r,pitch:o}}go(t,e){this.mount=void 0,this.stop();const n=this.camera,s={p:n.position.clone(),yaw:n.rotation.y,pitch:n.rotation.x},r=this.station(t);this.place=t,this.focus=1;const o=new xi(e===0||this.still?[s.p,r.p]:(t===2||t===10?mx:$s)(s.p,r.p));this.transition={path:o,from:s,to:r,elapsed:0,span:e??qe(1.08+o.getLength()*.165,1.25,5.3)},(e===0||this.still)&&this.finish()}stand(t,e,n){const s=pi(this.camera.position.set(t,0,e));s.y=us(s.x,s.z),this.look(Math.atan2(s.x-n.x,s.z-n.z),Math.atan2(n.y-s.y,Math.hypot(n.x-s.x,n.z-s.z)),!0)}phoneFov(){return this.place===15?qe(Xt.radToDeg(2*Math.atan(.325/this.camera.aspect)),56,91):this.place===7?qe(Xt.radToDeg(2*Math.atan(.591/this.camera.aspect)),94,113):56}framePrize(t){if(!this.walking||this.transition)return;const e=this.camera.position,n=Math.atan2(e.x-t.x,e.z-t.z)-this.yaw;this.yaw+=Math.atan2(Math.sin(n),Math.cos(n)),this.pitch=qe(Math.atan2(t.y-e.y,Math.hypot(t.x-e.x,t.z-e.z)),-1.07,1.51);const s=this.camera.aspect<.82;this.pitch-=s?.065:0,this.focus=this.focus>1.56?1:s?1.69:2.12}look(t,e,n=!1){this.walk(),this.yaw=this.camera.rotation.y+Math.atan2(Math.sin(t-this.camera.rotation.y),Math.cos(t-this.camera.rotation.y)),this.pitch=qe(e,-1.07,1.51),n&&this.apply({p:this.camera.position,yaw:this.yaw,pitch:this.pitch})}apply(t){this.camera.position.copy(t.p),this.camera.rotation.set(t.pitch,t.yaw,0,"YXZ"),this.camera.updateMatrixWorld()}finish(){const t=this.transition;t&&(this.transition=void 0,this.walking=this.place!==0,this.set(Pr,!0),this.yaw=t.to.yaw,this.pitch=t.to.pitch,this.apply(t.to),this.walking?this.camera.fov=this.camera.aspect<.82?this.phoneFov():48:this.resize(this.camera.aspect),this.camera.zoom=1,this.camera.updateProjectionMatrix(),this.onArrive())}ending(t){const e=pu(Te((t-2.26)/9.54)),n=this.camera,s=this.station(0),r=Math.max(43,Math.min(88,Xt.radToDeg(2*Math.atan(.357/n.aspect)))),o=Xt.lerp(this.squareFov(),r,e);n.fov!==o&&(n.fov=o,n.updateProjectionMatrix()),s.p.y+=3.74*e,s.p.z-=1.6*e,s.pitch=Xt.lerp(s.pitch,Af-Math.atan(.417*Math.tan(r*Math.PI/360)),e),s.yaw=(Oo+.061)*e,this.apply(s)}update(t,e){const n=this.camera,s=this.transition;this.still=e;const r=(c,l,f=9.5)=>e||Math.abs(c-l)<21e-5?l:Xt.lerp(c,l,1-Math.exp(-t*f));if(!this.locked&&!s){const c=h=>+this.held.has("arrow"+h),l=c("right")-c("left"),f=c("up")-c("down");if(this.panKeys.set(r(this.panKeys.x,l,10),r(this.panKeys.y,f,10)),this.panKeys.lengthSq()&&this.turn(this.panKeys.x*(this.walking?-1:1)*t*.93,this.panKeys.y*t*.72),!this.fingers.size&&this.fling.lengthSq()>4e-4&&!e){const h=Math.exp(-t*15);this.turn(this.fling.x*(1-h)/15,this.fling.y*(1-h)/15),this.fling.multiplyScalar(h)}}if(this.optics.active)return this.optics.update(n,t,e);if(this.skyHold){n.rotation.set(r(n.rotation.x,this.pitch,14),r(n.rotation.y,this.yaw,14),0,"YXZ"),n.zoom=r(n.zoom,this.focus,12),n.fov=qe(Xt.radToDeg(2*Math.atan(.357/n.aspect)),43,88),n.updateMatrixWorld(),n.updateProjectionMatrix();return}const o=this.mount?n.fov:r(n.fov,(s?this.place!==0:this.walking)?n.aspect<.82?this.phoneFov():48:this.squareFov(),4.8);n.fov!==o&&(n.fov=o,n.updateProjectionMatrix());const a=r(n.zoom,this.focus,this.touching?16:5.4);if(n.zoom!==a&&(n.zoom=a,n.updateProjectionMatrix()),s){const{from:c,to:l,path:f,span:h}=s;if(s.elapsed+=t,e||s.elapsed>=h){this.finish();return}const u=pu(s.elapsed/h),d=pi(f.getPointAt(u),n.position.x,n.position.z),p=l.yaw-c.yaw,v=Math.sin(u*Math.PI)*Te(f.getLength()/3);d.y=Xt.lerp(c.p.y,l.p.y,u)*(1-v)+(us(d.x,d.z)+.37)*v,this.apply({p:d,yaw:c.yaw+Math.atan2(Math.sin(p),Math.cos(p))*u,pitch:Xt.lerp(c.pitch,l.pitch,u)+v*.028})}else if(this.walking){const c=y=>+(!this.locked&&this.held.has(y)),l=new mt(c("d")-c("a"),c("w")-c("s")).add(this.stick).clampLength(0,1);(c("shift")||this.quick&&this.stick.lengthSq())&&l.multiplyScalar(1.7);const f=this.stick.lengthSq()||l.lengthSq()===0?16:7.2;this.speed.set(r(this.speed.x,l.x,f),r(this.speed.y,l.y,f));const h=this.yaw-n.rotation.y,u=this.touching?this.fingers.size?17:24:9.5,d=r(n.rotation.y,n.rotation.y+Math.atan2(Math.sin(h),Math.cos(h)),u),p=r(n.rotation.x,this.pitch,u),v=Math.cos(d),g=Math.sin(d),m=n.position;if(this.speed.lengthSq()>0){const y=m.x,x=m.z;m.x+=(this.speed.x*v-this.speed.y*g)*t*2.73,m.z-=(this.speed.x*g+this.speed.y*v)*t*2.73;const _=m.x,E=m.z;pi(m,y,x),m.x===y&&m.z===x&&this.speed.set(0,0);const M=m.x-_,b=m.z-E;this.speed.lengthSq()&&M*M+b*b>1e-10&&t>0&&(this.speed.x+=(M*v-b*g)/(t*2.73),this.speed.y+=(-M*g-b*v)/(t*2.73),this.speed.clampLength(0,1.7))}this.mount||(m.y=r(m.y,us(m.x,m.z),4.3)),this.apply({p:m,yaw:d,pitch:p})}else{for(const c of jx)this.current[c]=r(this.current[c],this.goal[c],this.touching?18:c==="zoom"?5.6:7.8);this.apply(this.orbit(this.current))}}}const Jx="致每一位途经冬夜的人",$x=`见字如晤。

我想送你一场雪，一片星空，还有一棵永远为来客亮着灯的圣诞树。

于是，便有了这个小小的世界。

也许这一年，你有过许多值得珍藏的瞬间，也有一些没能如愿的故事。

有人相逢，有人告别；有些愿望实现了，有些仍在等待春天。

但至少在今夜，不必急着赶路。

你可以去森林里听风，去山丘上看星星，也可以在圣诞树下，为自己许一个小小的愿望。

或者什么也不做，只是安静地看一场我为你下的雪。

愿我们在漫长的岁月里，依然保有对世界的好奇、对美好的期待，以及重新出发的勇气。

愿远方有星光，归途有灯火。

谢谢你来过我的冬夜。`,Kx="L",Qa={title:Jx,text:$x,sender:Kx},Qx={title:"To everyone passing through this winter night",text:`Reading these words, imagine us sitting face to face.

I wanted to give you a snowfall, a sky full of stars, and a Christmas tree that always keeps a light on for visitors.

And so this little world came to be.

Perhaps this year gave you moments you’ll treasure, and stories that didn’t quite turn out as you’d hoped.

Some people met. Others said goodbye. Some wishes came true, and some are still waiting for spring.

Tonight, at least, there’s no need to hurry.

Listen to the wind in the woods. Watch the stars from the hill. Or stand beneath the Christmas tree and make a little wish of your own.

You could also do nothing at all, and simply watch the snow I made fall for you.

May the years leave us curious about the world, hopeful for the good that lies ahead, and brave enough to begin again.

May there be stars in the distance and lights on the road home.

Thank you for spending a little of your night in mine.`};let ll;nl(()=>{ll&&Cf(ll)});function Cf(i,t="",e=!1){const n=!e&&i.title===Qa.title&&i.text===Qa.text&&i.sender===Qa.sender;ll=n?i:void 0;const s=n&&Es()?{...i,...Qx}:i,r=c=>document.getElementById(c),o=[];for(const[c,l]of s.text.split(/\n{2,}/).entries()){c&&o.push(document.createTextNode(`

`));const f=document.createElement("span");f.textContent=l,o.push(f)}const a=r("dear");if(a.textContent=s.title||(Es()?"Dear visitor,":"致来访的你，"),s.title==="致每一位途经冬夜的人"){const c=document.createElement("span");c.textContent=s.title.slice(4),a.replaceChildren(s.title.slice(0,4),c)}r("bodyText").replaceChildren(...o),r("valediction").textContent=s.closing||"",r("byline").textContent=s.sender,r("seal").textContent=t}var t_={text:`见字如晤。

我想送你一场雪，一片星空，还有一棵永远为来客亮着灯的圣诞树。

于是，便有了这个小小的世界。

也许这一年，你有过许多值得珍藏的瞬间，也有一些没能如愿的故事。

有人相逢，有人告别；有些愿望实现了，有些仍在等待春天。

但至少在今夜，不必急着赶路。

你可以去森林里听风，去山丘上看星星，也可以在圣诞树下，为自己许一个小小的愿望。

或者什么也不做，只是安静地看一场我为你下的雪。

愿我们在漫长的岁月里，依然保有对世界的好奇、对美好的期待，以及重新出发的勇气。

愿远方有星光，归途有灯火。

谢谢你来过我的冬夜。`,sender:"L",title:"致每一位途经冬夜的人",closing:`Merry Christmas.

December, 2026`};function kl(i){return location.pathname+"?quality="+i+(new URLSearchParams(location.hash.slice(1)).has("winter")?"":location.hash)}function Rf(i,t,e){const n=document.querySelector("#mail");Cf(t_),document.getElementById("personalView").hidden=!1,n.onclose=e,document.getElementById("fold").onclick=()=>{n.close(),e()};const s=async()=>{n.open||n.showModal(),n.scrollTop=0,e()};return{local:!0,show:s,receive:s,hasLink:()=>!1,hasLetter:()=>!1,hasPublic:()=>!1}}function e_(i,t,e,n,s,r,o){const a=i.currentTime+.012,c=o/(1+.06*r+.014*r*r);if(c<.02)return;const l=i.createGain();if(l.gain.value=c,i.createStereoPanner){const d=i.createStereoPanner();d.pan.value=s*.86,l.connect(d).connect(t)}else l.connect(t);const f=Math.random,h=.94+f()*.11;function u(d,p,v,g,m,y=.14){const x=a+d,_=i.createGain(),E=i.createBiquadFilter(),M=i.createBufferSource();M.buffer=e,E.type="bandpass",E.frequency.value=p,E.Q.value=v,E.frequency.exponentialRampToValueAtTime(p*.63,x+g),_.gain.setValueAtTime(0,x),_.gain.linearRampToValueAtTime(m,x+g*y),_.gain.exponentialRampToValueAtTime(1e-5,x+g),M.connect(E).connect(_).connect(l),M.start(x,f()*(e.duration-g),g)}if(n==="call"||n==="reply"){const d=n==="reply",p=(d?2180:2730)*h,v=d?1:f()>.7?3:2;for(let g=0;g<v;g++){const m=g*.19+f()*.03,y=a+m,x=(g?.133:.161)*(1+f()*.2),_=i.createOscillator(),E=i.createGain(),M=p*(g?.89+f()*.06:1);_.frequency.setValueAtTime(M*.82,y),_.frequency.exponentialRampToValueAtTime(M*1.15,y+.031),_.frequency.exponentialRampToValueAtTime(M*(g?.72:.96),y+x*.78),_.frequency.exponentialRampToValueAtTime(M*.89,y+x),E.gain.setValueAtTime(0,y),E.gain.linearRampToValueAtTime((d?.012:.016)/(1+.51*g),y+.021),E.gain.exponentialRampToValueAtTime(1e-5,y+x),_.connect(E).connect(l),_.start(y),_.stop(y+x),u(m,p,2.8,x,.023,.27)}}else if(n==="flutter")for(let d=0;d<4;d++)u(d*.099,1150+f()*605,1.36,.135,.074/(1+.3*d),.27);else n==="powder"?(u(0,1910,1.39,.41,.041),u(.19,3750,1.6,.47,.033)):(u(0,802+f()*490,1,.93,.098,.36),u(.37,2060,1.42,.84,.062,.46),u(.55,730,.9,.83,.051))}class jr extends Error{constructor(t){super(t),this.reason=t}reason}async function gu(i,t){const e=new AbortController,n=window.setTimeout(()=>e.abort(),8500);try{const s=await fetch(la[i],{signal:e.signal,cache:t?"reload":"default"});if(!s.ok)throw Error("HTTP");const r=await s.arrayBuffer();if(!r.byteLength)throw Error("empty response");return r}catch{throw new jr("network")}finally{clearTimeout(n)}}async function n_(i,t){let e=0;try{return await Promise.race([i.decodeAudioData(t),new Promise((n,s)=>{e=window.setTimeout(()=>s(new jr("decode")),4500)})])}catch{throw new jr("decode")}finally{clearTimeout(e)}}class i_{constructor(t){this.changed=t}changed;buffers=new Map;pending=new Set;failed=new Map;prepared;prepare(t){this.prepared?.clip===t||this.buffers.has(t)||this.pending.has(t)||this.failed.has(t)||(this.prepared={clip:t,bytes:gu(t,!1).catch(()=>null)})}async load(t,e,n=!1){if(this.buffers.has(e)||this.failed.has(e)||this.pending.has(e))return;const s=this.prepared?.clip===e?this.prepared:void 0;s&&(this.prepared=void 0),this.pending.add(e),this.changed();for(let r=0;r<2;r++)try{let o;if(!r&&!n&&s){const c=await s.bytes;if(!c)throw new jr("network");o=c}else o=await gu(e,n||r>0);const a=await n_(t,o);e==="carol"&&ex(a),this.buffers.set(e,a),this.failed.delete(e);break}catch(o){if(r===1||t.state==="closed"){this.failed.set(e,o instanceof jr?o.reason:"decode");break}await new Promise(a=>window.setTimeout(a,330))}this.pending.delete(e),this.changed()}}const s_="/p8c1-preview/assets/waltz.mp3",r_="/p8c1-preview/assets/cello.mp3",fi={forest:{clip:"noel",at:0,inPoint:.97,length:10.6,level:2.48,fade:1.6,tail:2.3},lighting:{clip:"carol",at:0,inPoint:13.14,length:1/0,level:2.52,fade:5.2,tail:0},watch:{clip:"sleigh",at:3.12,inPoint:.24,length:15.75,level:1.02,fade:2.1,tail:2.54},ending:{clip:ws,at:dn.first,inPoint:.04,length:29.35,level:ws==="home"?.52:.56,fade:5.7,tail:8.24}},Di=[{...fi.forest,inPoint:.08,length:25.65,fade:1.85,tail:5.8},{clip:"home",at:0,inPoint:.14,length:29.15,level:.34,fade:5.8,tail:6.4}],o_=5.8,Yi={...Di[0],url:la.noel},Li=[xf,s_,r_].map(i=>({url:i,inPoint:0,length:1/0,fade:1.25,tail:0,level:1})),tc=i=>{const t=fi[i];return{...t,inPoint:i==="lighting"?0:t.inPoint,url:la[t.clip],loop:i==="lighting"}},vu={lighting:tc("lighting"),watch:tc("watch"),ending:tc("ending")},ci=i=>Math.max(0,Math.min(1,i));function fs(i,t,e){const n=i.gain,s=i.context.currentTime;if(n.cancelAndHoldAtTime)n.cancelAndHoldAtTime(s);else{const r=n.value;n.cancelScheduledValues(s),n.setValueAtTime(r,s)}n.linearRampToValueAtTime(t,s+e)}class a_{ctx;master;wind;airSample;lastBird=-10;lastField=-10;outside=(t,e,n)=>{const s=this.ctx;if(!s||!this.airSample||this.paused||!this.enabled||!this.level||s.state!=="running"||this.overture||this.scene!=="air"&&this.scene!=="forest")return;const r=t==="call"||t==="reply";s.currentTime-this.lastField<1.7||r&&s.currentTime-this.lastBird<12||(r&&(this.lastBird=s.currentTime),this.lastField=s.currentTime,e_(s,this.master,this.airSample,t,e,n,this.resting?1:.39))};bed;duck;fx;attenuation=1;voice;outgoing=new Set;cursor=fi.lighting.inPoint;soloIn=30+Math.random()*60;overture=!1;arriving=!1;phrase=0;playedPhrase=!1;forestDone=!1;nearTree=!0;airZone=-1;records=new i_(()=>this.onStatus());clock=0;last=-1;scene="air";rest=0;paused=!1;waiting=0;resumePending=!1;resumeAttempt=0;resumeTimer=0;stream;track=Math.floor(Math.random()*Li.length);forestPosition=0;scoreFade=0;transition=0;changeTrack=!1;atPickup=!1;effect;onStatus=()=>{};tree=!0;enabled=!1;level=.42;get state(){return this.ctx?.state??"off"}get needsGesture(){return this.enabled&&!this.paused&&(this.stream?.failure==="gesture"||this.state!=="running"&&!this.resumePending)}get loading(){return this.enabled&&!this.paused&&(this.resumePending||(this.stream?this.stream.loading:!!this.currentClip&&this.records.pending.has(this.currentClip)))}get failure(){if(!(!this.enabled||this.paused)){if(this.stream)return this.stream.failure==="gesture"?void 0:this.stream.failure;if(this.currentClip)return this.records.failed.get(this.currentClip)}}get resting(){return!!this.stream&&this.scene==="air"&&!this.stream.cue&&!this.overture}get diagnostic(){return(this.enabled?this.level?this.paused?"paused":this.resting?"wind · "+Math.ceil(this.soloIn)+"s":this.overture?"intro":this.scene:"volume 0":"muted")+" · tree "+(this.tree?"on":"off")+`
`+(this.stream?.diagnostic??String(this.state))}get unavailable(){return!!this.failure}get currentClip(){if(!(this.scene==="watch"&&this.clock>=fi.watch.at+fi.watch.length)&&!(this.scene==="ending"&&this.clock>=fi.ending.at+fi.ending.length))return this.scene==="forest"||this.scene==="air"?Di[this.phrase].clip:this.scene==="hush"?ws:fi[this.scene].clip}get info(){const t=this.voice,e=this.stream;return{scene:this.scene,playing:e?.playing??!!t,media:e?.cue?.url.split("/").at(-1),mediaPosition:e?.position,tail:[...this.outgoing][0]?.clip??null,tails:this.outgoing.size,soloIn:this.soloIn,offset:t?.offset,clock:this.clock,failed:[...this.records.failed],ready:[...this.records.buffers.keys()],theme:ws,tree:this.tree,enabled:this.enabled,attenuation:this.attenuation,clip:t?.clip??null,wind:this.wind?.gain.value,head:t?t.source.context.currentTime-t.start:null,gain:t?.gain.gain.value,loop:t?.source.loop||!1}}constructor(){document.addEventListener("visibilitychange",()=>this.visibility(document.hidden)),window.addEventListener("pagehide",e=>{e.persisted?this.visibility(!0):this.ctx?.close().catch(()=>{})}),window.addEventListener("pageshow",()=>this.visibility(document.hidden));const t=e=>{e.target instanceof Element&&e.target.closest("#sound,#music")||this.needsGesture&&(this.resume(),this.stream?.failure==="gesture"&&this.stream.retry())};window.addEventListener("pointerup",t,!0),window.addEventListener("touchend",t,{capture:!0,passive:!0}),window.addEventListener("keydown",t,!0)}visibility(t){this.paused=t;const e=this.ctx;t?(this.stream?.suspend(),++this.resumeAttempt,clearTimeout(this.resumeTimer),this.resumePending=!1,e?.state==="running"&&e.suspend().then(()=>{!this.paused&&this.enabled&&this.resume()},()=>{})):this.enabled&&(this.resume(),this.stream?.resume()),this.onStatus()}resume(){const t=this.ctx;if(!t||this.paused||!this.enabled||this.resumePending||t.state==="running")return;const e=++this.resumeAttempt;this.resumePending=!0;const n=()=>{e===this.resumeAttempt&&(clearTimeout(this.resumeTimer),this.resumePending=!1,this.onStatus())};this.resumeTimer=window.setTimeout(n,1400);try{t.resume().then(n,n)}catch{n()}this.onStatus()}prepare(t){}prepareWatch(){this.stream||!this.enabled||!this.ctx||(this.records.failed.delete("sleigh")?this.records.load(this.ctx,"sleigh",!0):this.warm("sleigh"))}retry(){if(this.resume(),this.stream){this.stream.retry();return}const t=this.currentClip;t&&this.records.failed.delete(t)&&this.ctx&&this.records.load(this.ctx,t,!0)}masterBus(){const t=matchMedia("(pointer:coarse)").matches,e=this.ctx=new AudioContext(t?{latencyHint:"balanced"}:void 0);e.addEventListener("statechange",()=>{e.state==="running"&&(clearTimeout(this.resumeTimer),this.resumePending=!1),this.onStatus()});const n=(c,l=1)=>{const f=e.createGain();return f.gain.value=l,f.connect(c),f};{const c=e.createWaveShaper();c.curve=Float32Array.from({length:4097},(l,f)=>{const h=f/2048-1;return Math.abs(h)<=.82?h:Math.sign(h)*(.82+.14*Math.tanh((Math.abs(h)-.82)/.14))}),c.connect(e.destination),this.master=n(c,0)}this.wind=n(this.master,.045),this.duck=n(this.master),this.bed=n(this.duck),this.stream=new vf(e,this.duck,()=>this.onStatus()),this.stream.onEnd=c=>{if(c===Yi){this.overture=!1,this.onStatus();return}c===Li[this.track]&&(this.forestPosition=0,Li.length>1&&(this.track=(this.track+1+Math.floor(Math.random()*(Li.length-1)))%Li.length),this.soloIn=60+Math.random()*120,this.onStatus())};const s=e.createBuffer(1,e.sampleRate*5,e.sampleRate),r=s.getChannelData(0);for(let c=0;c<r.length;c++)r[c]=Math.random()*2-1;const o=e.createBufferSource(),a=e.createBiquadFilter();this.airSample=s,o.buffer=s,o.loop=!0,a.type="lowpass",a.frequency.value=417,o.connect(a),a.connect(this.wind),o.start()}enter(t,e=!0){if(this.stream){if(this.stream.cue||!this.enabled||!this.level)return;this.scene=t&&this.tree?"lighting":"air",this.scoreFade=0,this.overture=this.scene==="air"&&e,this.overture&&Li.length>1&&(this.track=1+Math.floor(Math.random()*(Li.length-1))),this.scene==="lighting"||this.overture?this.stream.start(this.overture?Yi:vu.lighting,()=>0):this.stream.prime();return}if(t&&this.tree){this.warm("carol");return}this.voice||this.scene==="forest"||(this.arriving=!0,this.soloIn=0,this.warm(Di[this.phrase].clip))}async warm(t){!this.ctx||this.records.buffers.has(t)||this.records.pending.has(t)||this.records.failed.has(t)||(await this.records.load(this.ctx,t),t==="noel"&&this.enabled&&this.tree&&this.records.buffers.has(t)&&this.prepare(!0))}relight(){if(this.stream){this.chime(2);return}this.tree&&this.nearTree&&this.release(this.scene==="forest"?1.65:.16),this.cursor=fi.lighting.inPoint,this.enabled&&this.tree&&(!this.records.buffers.has("carol")&&this.ctx?.state==="running"&&this.chime(2),this.warm("carol"))}carolPosition(t,e,n){const s=t+e;return s<n?s:Cr+(s-Cr)%(n-Cr)}fadeVoice(t,e){const n=t.source.context.currentTime,s=Math.max(0,Math.min(e,t.stopAt-n));s!==0&&(fs(t.gain,0,s),t.stopAt=Math.min(t.stopAt,n+s+.025),t.source.stop(t.stopAt))}release(t=.32,e=!1){if(e)for(const n of this.outgoing)this.fadeVoice(n,t);if(this.voice){const n=this.voice,{source:s,clip:r,start:o,offset:a}=n;this.outgoing.add(n),r==="carol"&&(this.cursor=this.carolPosition(a,s.context.currentTime-o+t,s.buffer.duration)),this.fadeVoice(n,t),this.voice=void 0}this.fx&&(fs(this.fx,0,Math.min(.48,t)),this.fx=void 0)}play(t,e,n=!1){const s=this.ctx,r=this.records.buffers.get(t.clip),o=t.clip==="carol",a=o?1/0:Math.min(t.length,(r?.duration??0)-t.inPoint);if(!r||this.records.failed.has(t.clip)||e<0||e>a-.16||this.voice||!n&&this.outgoing.size)return!1;const c=s.createBufferSource(),l=s.createGain(),f=s.currentTime,{fade:h,tail:u,level:d}=t;c.buffer=r,c.connect(l);const p=this.scene==="watch"?s.createBiquadFilter():void 0;if(p?(p.type="lowpass",p.frequency.value=3680,p.Q.value=.36,l.connect(p),p.connect(this.duck)):l.connect(o?this.bed:this.duck),l.gain.setValueAtTime(0,f),o)c.loop=!0,c.loopStart=Cr,c.loopEnd=r.duration,l.gain.linearRampToValueAtTime(d*.61,f+.49),l.gain.linearRampToValueAtTime(d,f+h);else{const y=x=>d*Math.min(ci(x/h),ci((a-x)/u));for(const x of[e+.09,h,a-u,a])x>=e+.09&&l.gain.linearRampToValueAtTime(y(x),f+x-e)}const v=o?this.cursor:t.inPoint+e,g=o?1/0:f+a-e,m={source:c,gain:l,clip:t.clip,offset:v,start:f-(o?0:e),stopAt:g};c.onended=()=>{c.disconnect(),l.disconnect(),p?.disconnect(),this.voice===m&&(this.voice=void 0),this.outgoing.delete(m)};try{c.start(f,v),o||c.stop(g)}catch{return c.disconnect(),l.disconnect(),p?.disconnect(),this.records.failed.set(t.clip,"output"),this.onStatus(),!1}return this.voice=m,!0}forest(){Di[this.phrase];const t=Di[this.phrase+1];if(this.voice){const n=this.ctx.currentTime,s=this.voice.stopAt-n;this.clock=n-this.voice.start,t&&s<15&&this.warm(t.clip),t&&s<=o_&&s>.17&&this.records.buffers.has(t.clip)&&(this.release(s),this.phrase++,this.clock=0,this.playedPhrase=this.play({...t,fade:s},0,!0));return}if(this.playedPhrase){if(!t){this.forestDone=!0;return}this.phrase++,this.playedPhrase=!1,this.clock=0}const e=Di[this.phrase];this.records.failed.has(e.clip)&&this.phrase===0&&(this.phrase=1,this.onStatus()),this.warm(Di[this.phrase].clip),this.playedPhrase=this.play(Di[this.phrase],0)}ping(t,e,n,s=0){const r=this.ctx,o=r.currentTime+s;this.fx||(this.fx=r.createGain(),this.fx.connect(this.master));const a=this.fx;for(const c of[1,2.016,3.87]){const l=r.createOscillator(),f=r.createGain();l.frequency.value=t*c,f.gain.setValueAtTime(1e-5,o),f.gain.exponentialRampToValueAtTime(e/c**2.3,o+.021),f.gain.exponentialRampToValueAtTime(1e-5,o+n/Math.sqrt(c)),l.connect(f),f.connect(a),l.start(o),l.stop(o+n+.05),l.onended=()=>{l.disconnect(),f.disconnect()}}}gather(){!this.enabled||this.ctx?.state!=="running"||this.paused||(this.rest=this.ctx.currentTime+1.9,this.ping(587.33,.016,3.6),this.ping(880,.011,3.25,.31),this.ping(1174.66,.007,3.9,.89),this.ping(1760,.0034,2.84,1.48))}chime(t,e=!1){if(this.stream&&this.enabled&&!this.paused&&this.ctx?.state!=="running"){this.effect={id:t,gift:e,until:performance.now()+1100},this.resume();return}if(!this.enabled||this.ctx?.state!=="running"||this.scene==="ending"||this.scene==="hush"||this.scene==="watch"||this.ctx.currentTime<this.rest)return;const n=this.ctx,s=n.currentTime;this.rest=s+.21,this.fx&&(fs(this.fx,0,.05),this.fx=void 0),fs(this.duck,.45,.09),this.duck.gain.linearRampToValueAtTime(1,s+1.62);const r=[392,440,523.25,587.33,659.26,784,329.63][t%7];this.ping(r,e?.037:.032,1.72),e&&this.ping(r*1.5,.025,2.12,.56)}tick(t,e,n,s,r,o,a,c,l){if(this.paused)return;if(this.stream){this.tickProgressive(this.stream,t,e,n,s,r,o,a,c,l);return}const f=this.enabled&&this.ctx?.state==="running";this.nearTree=o<(this.nearTree?19:15);const h=r&&this.tree&&this.nearTree,u=!t&&!h&&f&&this.level>0;u&&a&&this.scene!=="forest"&&(this.soloIn=Math.max(0,this.soloIn-n)),(t||h||!this.enabled)&&(this.arriving=!1);const d=u&&(this.scene==="forest"?!this.forestDone:(a||this.arriving)&&this.soloIn===0),p=t??(h?"lighting":d?"forest":"air"),v=this.currentClip,g=p!==this.scene||!!t&&e<this.clock-.1;if(g&&(this.scene==="forest"&&(this.soloIn=26+Math.random()*12),p==="forest"&&(this.phrase=0,this.playedPhrase=!1,this.forestDone=!1),p==="air"&&["ending","hush","watch"].includes(this.scene)&&(this.soloIn=Math.max(14,this.soloIn)),this.release(p==="hush"||p==="ending"?4.65:p==="watch"?2.1:p==="lighting"?1.65:1.2,!0),this.scene=p,this.last=-1,this.clock=0,this.onStatus(),this.ctx&&fs(this.duck,1,.35)),p==="forest"?this.arriving=!1:this.clock=e,!g&&v!==this.currentClip&&this.onStatus(),!f||!this.ctx)return;const m=this.clock,y=p==="ending"||p==="hush",x=c<5?0:o>17?2:1,E=(y?.021:p==="watch"?.014:[.029,.045,.054][x])*(l>.5&&a?1.06:1);if((g||this.last===-1||this.airZone!==E)&&(fs(this.wind,E,y?5.6:1.5),this.airZone=E),p==="air"||p==="hush"){p==="hush"?this.warm(ws):u&&a&&this.soloIn<3&&this.warm(Di[0].clip),this.last=m;return}if(p==="lighting"){const b=ci((o-5)/14),A=1-.94*b*b*(3-2*b);(g||this.last===-1||Math.abs(this.attenuation-A)>.012)&&(this.attenuation=A,this.bed.gain.setTargetAtTime(A,this.ctx.currentTime,.23))}if(p==="forest"){this.forest(),this.last=this.clock;return}const M=fi[p];if(s&&(p==="watch"||p==="ending")||m>=M.at+M.length){this.voice&&this.release(.78),this.last=m;return}if(this.warm(M.clip),p==="watch"){const b=Math.floor((m-2.64)/.63);if(b>=0&&b<25&&this.last<2.64+b*.63&&m-(2.64+b*.63)<.13){const A=.005*Math.sin(Math.PI*(b+1)/26);this.ping(b%2?2215:1976,A,.42),this.ping(2877,A*.36,.27,.046)}}this.play(M,m-M.at),this.last=m}tickProgressive(t,e,n,s,r,o,a,c,l,f){if(!this.enabled)return;const h=this.ctx,u=h.currentTime;this.nearTree=a<(this.nearTree?19:15);const d=o&&this.tree&&this.nearTree;!e&&!d&&this.scene!=="air"&&this.scene!=="forest"&&(this.soloIn=Math.max(this.soloIn,16+Math.random()*14)),!e&&!d&&c&&!this.overture&&u>=this.transition&&h.state==="running"&&this.level>0&&(this.soloIn=Math.max(0,this.soloIn-s));const p=e??(d?"lighting":this.soloIn===0?"forest":"air");if((p!==this.scene||e&&this.last>n+.1)&&(this.scene==="forest"&&t.cue===Li[this.track]&&(this.forestPosition=t.position,this.soloIn=16+Math.random()*14),this.overture=!1,this.scene=p,this.changeTrack=!0,this.atPickup=!1,this.transition=u+(t.cue&&t.playing?p==="ending"||p==="hush"?2.8:p==="watch"?1.1:.82:0),this.scoreFade=0,this.last=-1,this.onStatus()),h.state==="running"&&this.effect){const A=this.effect;this.effect=void 0,A.until>performance.now()&&this.chime(A.id,A.gift)}const g=l<5?0:a>17?2:1,m=(p==="watch"?.014:p==="ending"||p==="hush"?.021:[.029,.045,.054][g])*(f>.5&&c?1.06:1);if(this.airZone!==m&&(this.wind.gain.setTargetAtTime(m,u,.55),this.airZone=m),p==="watch"&&!r&&h.state==="running"){const A=Math.floor((n-2.64)/.63);if(A>=0&&A<25&&this.last<2.64+A*.63&&n-(2.64+A*.63)<.13){const w=.007*Math.sin(Math.PI*(A+1)/26);this.ping(A%2?2215:1976,w,.47),this.ping(2877,w*.36,.31,.046)}}if(this.last=n,u<this.transition){t.level(0);return}if(this.changeTrack&&(t.clear(),this.changeTrack=!1),this.overture){const A=t.position-Yi.inPoint;t.level(Yi.level*Math.min(ci(A/Yi.fade),ci((Yi.length-A)/Yi.tail))),A>=Yi.length&&(this.overture=!1,t.clear());return}const y=p==="forest"?Li[this.track]:p==="hush"||p==="air"?void 0:vu[p];if(!y)return;const x=p==="watch"||p==="ending",_=x?fi[p].at:0;if(x&&(r||n>=_+y.length)){t.cue&&t.clear();return}t.cue||t.start(y,()=>p==="forest"?this.forestPosition:x?Math.max(0,this.last-_):0),t.playing&&(this.scoreFade+=s);const E=x?n-_:this.scoreFade;x&&E>=0&&!this.atPickup&&(t.align(),this.atPickup=!0);const M=ci((a-5)/14);this.attenuation=p==="lighting"?1-.94*M*M*(3-2*M):1;const b=x?Math.min(ci(E/y.fade),ci((y.length-E)/y.tail)):ci(E/(p==="forest"?1.7:y.fade));t.level(y.level*this.attenuation*b*(p==="forest"?ci(t.remaining/1.5):1))}volume(t){this.level=ci(t),this.ctx&&fs(this.master,this.enabled?this.level:0,.145)}toggle(){this.ctx||this.masterBus();const t=this.ctx;clearTimeout(this.waiting),this.enabled=!this.enabled,this.enabled?(this.last=-1,this.records.failed.clear(),this.resume(),this.stream?.resume(),this.level>0&&this.stream?.prime()):(++this.resumeAttempt,clearTimeout(this.resumeTimer),this.resumePending=!1,this.stream&&this.stream.level(0),this.release(.115,!0),this.waiting=window.setTimeout(()=>{this.enabled||(this.stream?.suspend(),t.suspend().then(()=>{this.enabled&&!this.paused&&this.resume()},()=>{}))},220)),this.volume(this.level)}}const it=i=>document.getElementById(i),cn=i=>document.getElementById(i),Zt=(i,t)=>it(i).hidden=!t,le=(i,t)=>yn(it(i),t),Ke=(i,t)=>document.body.classList.toggle(i,t),ec=i=>Te(i)**2*(3-2*Te(i)),xu="winter.preview.L.stockings.v1",nc=["亲爱的你","愿你走过最长的夜，也总有一盏灯为你留着。","一位冬夜来客"],br=["to","message","from"],ic={handbook:["冬夜漫游指南","A Winter Companion"],travel:["漫游冬夜","The Winter Walk"],options:["冬夜设置","Christmas Nocturne"],collection:["遗落的圣诞袜","The Lost Stockings"],compose:["写一张玻璃信笺","A Winter Wish"]},c_=["愿每一次出发，都有一条闪着星光的小路。","愿门前的铃声，常常捎来好消息。","愿寄向远方的心意，都有人轻轻拆开。"],xn=$r();function l_(i,t,e,n,s,r,o,a,c){const l=xn.has("review")&&xn.has("gather")&&!Pi,f=xn.has("review")&&xn.has("sky"),h=new vx,u=new a_,d=document.querySelector("dialog"),p=e.camera,g=new URLSearchParams(location.search).get("soundcheck")==="1"?document.createElement("pre"):void 0;if(g){g.setAttribute("aria-label","Audio diagnostics"),g.style.cssText="position:fixed;z-index:20;top:3.5rem;right:.7rem;max-width:92vw;padding:.75rem;background:#10192e;color:#f0dbb1;font:11px/1.45 monospace;pointer-events:none;white-space:pre-wrap",document.body.append(g);const L=()=>{g.textContent=u.diagnostic};window.setInterval(L,650),L()}const m=new Ux(p,i),y=matchMedia("(prefers-reduced-motion: reduce)");let x=y.matches,_=!1,E=!1,M="free",b=0,A=0,w=-1,S=-1,R=-1,I=0,F=0,H="",U=-1;const k=!xn.has("review")&&!xn.has("lit")&&!Pi;function O(L){try{return localStorage.getItem("winter.preview.L."+L)}catch{return null}}function z(L,Y){try{localStorage.setItem("winter.preview.L."+L,String(Y))}catch{}}let W=-1,K=100,rt=!1,vt=xn.has("lit")||k&&O("lamps")==="true";u.tree=O("carol")!=="false";const Lt=Number(O("volume")??42);Number.isFinite(Lt)&&u.volume(Lt/100),cn("volume").value=String(Math.round(u.level*100));let It=O("sound")!=="false";const Wt=nx(()=>{u.enabled&&Le(!1)});function et(){it("withSound").ariaPressed=String(It),le("withSound",It?"♪ 声音开":"♪ 静音")}et();function nt(){it("light").ariaPressed=String(vt),le("light",vt?"熄灯":"点亮"),it("carol").ariaPressed=String(u.tree),le("carol","圣诞树音乐 · "+(u.tree?"开":"关"));const L=typeof AudioContext>"u",Y=!u.enabled||!u.level?"":u.needsGesture?"轻触画面恢复声音。":u.loading?vt&&u.tree?"树下的音乐正在准备…":"声音正在准备…":u.failure==="network"?"音乐未下载完成，轻触音符重试。":u.failure==="decode"?"音乐解码失败，轻触音符重试。":u.failure==="output"?"声音未能播放，轻触音符重试。":"";Zt("soundNotice",!!Y&&M!=="opening"&&u.level>0),le("soundNotice",Y),it("sound").ariaPressed=String(u.enabled),le("sound",L?"无音频":u.enabled?"♪ 聆听":"♪ 静音"),le("music",L?"无音频":u.enabled?"静音":"开启声音"),le("soundStatus",Y||(L?"当前浏览器无法播放声音。":u.enabled?u.level===0?"音量已调至零。":u.resting?"此刻只有风声，漫游音乐会稍后响起。":vt?u.tree?"树下的乐声随脚步渐近、渐远。":"灯火依旧。回到雪地后，风声与乐声会自然交替。":"走进风里，钢琴与弦乐会交替响起。":"声音已关闭，灯光可以独立点亮。"))}u.onStatus=nt,nt(),It&&typeof AudioContext<"u"&&!l&&!Pi&&u.level>0&&u.prepare(vt),it("light").onclick=()=>{M==="free"&&(vt=!vt,k&&z("lamps",vt),K=vt?0:100,vt&&u.relight(),vt&&u.enabled&&u.level&&!u.tree&&ht("灯已点亮。树下音乐已关闭，可在设置中开启。"),Ut(),nt(),o())};const dt=e.optics;let bt=!0,Dt=0,oe="",ve=-1;const D=Vx(p,n.beacons),ut=[0,1,4,3,2],at=()=>ut.find(L=>!Z.includes(L))??-1;let st=!1,Z=[],wt=0;try{const L=JSON.parse(localStorage.getItem(xu)??"[]");Array.isArray(L)&&(Z=Po.map((Y,ct)=>ct).filter(Y=>L.includes(Y)).sort((Y,ct)=>L.indexOf(Y)-L.indexOf(ct)))}catch{}l&&(Z=[0,1,2,3,4]),h.restore(!l&&Z.length===5),!l&&Z.length===5&&O("reunion")==="true"&&h.invite(Z[4]);const ht=(L,Y=2.9)=>{le("toast",L),Zt("toast",!0),wt=Y};function Et(){if(!(l||Pi||f))try{localStorage.setItem(xu,JSON.stringify(Z))}catch{ht("无法使用本地存储，本次进度仅保留到关闭页面。")}}function se(){le("byFoot",Z.length?"继续探索":"自由探索"),le("album","圣诞袜 "+Z.length+"/5"),r(w,F,Z),a(Z),o()}se();const Yt=()=>{e.locked=m.active||t.active||M!=="free"&&M!=="arrival"&&M!=="tour"&&!e.skyHold||d.open||it("mail").open||!it("wish").hidden,e.locked&&e.stop()};if(typeof AudioContext>"u"){for(const L of["music","sound"])it(L).disabled=!0,le(L,"无音频");cn("volume").disabled=!0,it("carol").disabled=!0}let P=0;Zt("arrivals",!l&&!Pi),Zt("withSound",typeof AudioContext<"u");function T(L){Ke("quietMail",L),e.still=x=L,it("reduce").ariaPressed=String(L),it("tour").disabled=L,Fr(it("tour"),"title",L?"请先在设置中关闭减少动态":""),it("cinema").disabled=L,it("byFilm").disabled=L||it("enter").disabled,Fr(it("byFilm"),"title",L?"请先在设置中关闭减少动态":""),L&&M==="tour"&&jt(),L&&M==="ending"&&(U=dn.end)}T(x),y.onchange=()=>T(y.matches),it("reduce").onclick=()=>T(!x);function G(){const L=m.active;t.close(),m.close(),L&&e.settle(),Yt(),le("detail","细看"),Zt("note",!1),Zt("mailAction",!1),w=S=-1,r(-1,0,Z),s(-1,0),F=0,o()}function tt(){if(!m.active||x)return G();t.close(),m.collect(),Zt("note",!1)}it("dismiss").onclick=tt,it("detail").onclick=()=>{if(m.item){t.active?(t.close(),m.item.visible=!0,le("detail","细看")):(t.open(m.item),t.animate(1),m.item.visible=!1,le("detail","回到雪地")),o();return}const L=D.targets.find(Y=>Y.kind+Y.i===H);L&&e.framePrize(L.p.clone().add(w>=0?new j(w===2?-.089:0,.713,.74):S>=0?new j(0,.232,.08):new j))};let ft="";function Q(){const L=ft.split("　·　");it("note").querySelector("em").textContent=Es()?["Hope","Memory"].includes(L[0])?"The Lost Stockings · "+L[0]:["The Guiding Star","Bells of Joy","Letters in the Snow"].includes(ft)?"A Christmas Gift":ft:ft}nl(Q);function Pt(L,Y,ct,qt=!1){const pe=it("note");ft=L,Q(),yn(pe.querySelector("h2"),Y),yn(pe.querySelector("p"),ct),Zt("detail",m.active||e.walking&&R>=0),Zt("note",!0),Zt("reply",qt)}function gt(){it("list").replaceChildren(),ut.forEach((L,Y)=>{const[ct,qt,,pe,$e]=Po[L],zn=document.createElement("button");yn(zn,Z.includes(L)?"✧　"+ct+" · "+qt:"◇　线索 "+(Y+1));const An=document.createElement("span");yn(An,Z.includes(L)?pe:"…"),zn.append(An),zn.onclick=()=>{ve=Z.includes(L)?-1:L,le("clue",Z.includes(L)?Po[L][2]:$e)},it("list").append(zn)}),Zt("help",at()>=0||h.flying),ve=-1,st=!1,le("reset","重置进度"),le("clue",h.flying?"微光正飞往树顶。望远镜旁的山丘也能看见它们。":Z.length===5?"五束微光都落在了最高的枝头。走到树下，抬头看看吧。":"点一行读线索。找到挂在雪地里的袜子，轻触它。")}function Nt(L){L==="travel"&&Ft.map(),L==="collection"&&gt(),Ut();for(const Y of Object.keys(ic))Zt(Y,L===Y);d.classList.toggle("crystal",L==="compose"),le("heading",ic[L][0]),le("sub",ic[L][1]),d.open||d.showModal(),d.scrollTop=0,Yt()}it("back").onclick=()=>d.close(),d.onclose=Yt,d.onclick=L=>{if(L.target===d){const Y=d.getBoundingClientRect();(L.clientX<Y.left||L.clientX>Y.right||L.clientY<Y.top||L.clientY>Y.bottom)&&d.close()}},it("more").onclick=it("helpReturn").onclick=()=>Nt("options"),it("helpBook").onclick=it("book").onclick=()=>Nt("handbook"),it("album").onclick=()=>Nt("collection"),it("map").onclick=()=>Nt("travel"),it("reset").onclick=()=>{if(!st){st=!0,le("reset","确认清空五只袜子？");return}c.cancel(),z("reunion",!1),Z=[],h.restore(!1),G(),Et(),se(),gt(),H=""};function Ut(){Zt("lesson",!1),Dt=0}const pt=matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>0,Tt=new Set,Ft=fx(pt,()=>{he(!0),zt(7)},()=>{ht("可点右上角「指南」重新查看操作。",4.5)});e.onLookGesture=L=>Ft.look(L),it("practice").onclick=()=>{d.close(),G(),Ut(),he(!0),Ft.start(),Jn()};let Vt="",At=0;function Kt(L,Y){!L||Tt.has(L)||Dt||wt||!it("note").hidden||(Tt.add(L),le("lesson",Y),Zt("lesson",!0),Dt=4.9)}function B(){(O("encounter")||P===0)&&Tt.add("fir"),P===0&&!O("encounter")&&Ft.start()}function Mt(L){if(Ft.active||h.flying||c.id>=0||!En()||Dt||wt||!it("note").hidden||e.stick.lengthSq())return;const Y=fn(),ct=e.place,qt=Y?.kind==="post"?"post":ct===7||Y?.kind==="gift"?"gift":ct===15?"glass":Y?.kind==="lens"||ct===11?"lens":Y?.kind==="sock"?"sock":ct===4?"cabin":ct===0?"fir":"";if(qt!==Vt){Vt=qt,At=0;return}if(!qt||Tt.has(qt)||(At+=L)<1.13)return;const pe={fir:"点「为我引路」，沿星屑走到树下。",gift:"轻触绿色礼盒，读 L 写给大家的信。",glass:"轻触玻璃信封，写一张可以分享的祝福。",post:"木屋信箱暂未开放寄信。树下绿盒里有 L 的公开信。",cabin:"窗边是寄信处，在线寄信暂未开放。",lens:"点「透过望远镜」，拖动看星星，"+(pt?"双指调焦。":"滚轮调焦。"),sock:"轻触圣诞袜收藏礼物，在「圣诞袜」里重读。"};Kt(qt,pe[qt])}function yt(L){L=mu(L),le("where",(L===5?"秘密角落":$a[L]?.[0]??"冬夜序曲")+"　·　L")}const kt=it("way");let _t;const lt=kt.querySelector("span"),xt=L=>L===15?"玻璃信笺":L===14?"木屋信箱":L>=9?"雪地线索":L===8?"树顶星":L===7?"树下礼盒":$a[L][0];function zt(L){M!=="free"||dt.active||_||(d.close(),G(),Ut(),Jn(),wt=0,Zt("toast",!1),e.walk(),c.start(L,p.position,e.station(L).p)||ht("往空地走两步，再试一次引路。"))}function re(L){const Y=c.id>=0&&En()&&it("note").hidden;if(kt.hidden===Y&&Zt("way",Y),!Y)return;const ct=c.tick(L,p.position,p.rotation.y);if(ct>=0){Zt("way",!1),e.place=ct,yt(e.place),Ke("gifts",ct===7),Ft.active||ht(ct===3&&h.flying?"回望广场，看五束微光汇入树顶。":ct===8?"抬头，轻触树顶的星光。":ct===7?"到树下了，低头看看礼物。":xt(ct)+" · 环顾四周，轻触物品。");return}if(c.id<0){ht("移到空地，再选一次目的地。");return}const qt=c.facing,$e=(Math.abs(qt)>1.96?"回身 · ":qt>.62?"向左 · ":qt<-.62?"向右 · ":p.rotation.x>.38?"低头 · ":"")+xt(c.id);_t!==$e&&(_t=$e,yn(lt,$e),Fr(kt,"aria-label",$e+"，取消引路"))}kt.onclick=()=>{c.cancel(),Zt("way",!1)},e.onHome=()=>zt(0);function te(L,Y){c.cancel(),wt=0,Zt("toast",!1),Ut(),d.close(),G(),R=-1,n.sway(-1,0),e.go(L,Y),yt(L)}$a.forEach(([L,Y],ct)=>{const qt=document.createElement("button"),pe=document.createElement("span");qt.id="go"+ct,yn(qt,L),pe.textContent=ct===5?"✧":Y,qt.append(pe),qt.onclick=()=>zt(ct),it("places").append(qt)}),it("home").onclick=()=>zt(0);for(const[L,Y]of[["atFir",7],["atPost",14],["atGlass",15]])it(L).onclick=()=>zt(Y);function he(L){bt=L,it("walk").ariaPressed=String(!L&&M!=="tour"),it("journey").ariaPressed=String(L&&M!=="tour"),it("cinema").ariaPressed=String(M==="tour"),le("hint",pt?"摇杆漫步　·　拖动环顾":L?"旅程　·　拖动环顾　·　E 触碰":"探索　·　WASD 移动　·　Shift 快走　·　E 触碰")}he(!0);for(const L of["reverseX","reverseY"]){const Y=ct=>{e[L]=ct,it(L).ariaPressed=String(ct)};Y(O(L)==="true"),it(L).onclick=()=>{Y(!e[L]),z(L,e[L])}}cn("sensitivity").value=O("sensitivity")??(matchMedia("(pointer:coarse)").matches?"74":"100"),e.sensitivity=+cn("sensitivity").value/100,cn("sensitivity").oninput=()=>{e.sensitivity=+cn("sensitivity").value/100,z("sensitivity",+cn("sensitivity").value)},it("journey").onclick=()=>{he(!0),zt(h.flying?3:Z.length===5?8:Z.length?at()+9:7)},it("walk").onclick=()=>{Ft.stop(),c.cancel(),he(!1),d.close(),e.walk(),ht(pt?"拖动环顾　·　左下摇杆漫步":"拖动环顾　·　WASD 漫步")},it("guide").onclick=()=>Nt("collection"),it("help").onclick=()=>{const L=ve>=0?ve:at();L>=0?zt(L+9):h.flying&&zt(3)},it("cinema").onclick=()=>{d.close(),it("tour").click()};let Ae=0;function Jn(){Ae=0,document.body.classList.contains("atRest")&&Ke("atRest",!1)}for(const L of["pointerdown","pointermove","keydown","focusin","pageshow","resize"])window.addEventListener(L,Jn,{passive:!0});it("quick").onclick=()=>{e.quick=!e.quick,it("quick").ariaPressed=String(e.quick),le("quick",e.quick?"快走中":"快走")};const ue=it("pad");let X=0,ot=0,Gt=29;function $t(L){e.stick.set((L.clientX-X)/Gt,(ot-L.clientY)/Gt).clampLength(0,1);const Y=e.stick.length();if(Y>.105){const ct=(Y-.105)/.895;e.stick.setLength(ct*(.65+.35*ct))}else e.stick.set(0,0);ue.firstElementChild.setAttribute("style","transform:translate("+e.stick.x*21+"px,"+-e.stick.y*21+"px)")}let ie,we;function Ze(){const L=ie;ie=we=void 0,e.stopStick(),ue.firstElementChild.removeAttribute("style"),L!==void 0&&al(ue,L)}e.onStop=Ze,ue.onpointerdown=L=>{if(e.locked||e.optics.active||ie!==void 0||L.button!==0)return;const Y=ue.getBoundingClientRect();if(X=Y.left+Y.width/2,ot=Y.top+Y.height/2,Gt=L.pointerType==="touch"?Math.min(Y.width,Y.height)*.382:29,L.pointerType==="touch"&&Math.hypot(X-L.clientX,ot-L.clientY)<11&&(X=L.clientX,ot=L.clientY),!!Sf(ue,L.pointerId)){if(e.walk(),e.cancelTap(),e.locked||!ue.hasPointerCapture(L.pointerId)){al(ue,L.pointerId);return}ie=L.pointerId,$t(L)}},ue.onpointermove=L=>{L.pointerId===ie&&(e.locked||!ue.hasPointerCapture(L.pointerId)||L.pointerType==="mouse"&&!(L.buttons&1)?Ze():$t(L))};const Ce=L=>{L.pointerId===ie&&Ze()};for(const L of["pointerup","pointercancel","lostpointercapture"])window.addEventListener(L,Ce,!0);ue.addEventListener("touchstart",L=>{L.cancelable&&L.preventDefault(),ie!==void 0&&we===void 0&&(we=L.changedTouches[0]?.identifier)},{passive:!1}),ue.addEventListener("touchmove",L=>{L.cancelable&&L.preventDefault()},{passive:!1});const Fe=L=>{ie!==void 0&&Array.from(L.changedTouches).some(Y=>Y.identifier===we)&&Ze()};window.addEventListener("touchend",Fe,{capture:!0,passive:!0}),window.addEventListener("touchcancel",Fe,{capture:!0,passive:!0}),window.addEventListener("resize",()=>{ie!==void 0&&Ze()});const Pe=it("stargaze");function Je(){dt.leave(),W=-1,Tn=!1,Zt("again",!1),Zt("stargaze",!1),oe="—"}it("again").onclick=()=>{dt.viewing&&(W=0,dt.wide=!1,dt.reset(),u.prepareWatch())},it("align").onclick=()=>dt.reset();function In(){const Y=W>=2.24&&W<6.58?`听说，在冬夜的第一颗流星下许愿，会遇见意想不到的惊喜。
不妨闭上眼睛，许个愿吧。`:dt.wide?"自由观星　·　拖动望远镜，双指或滚轮调焦":W<1.91?"拖动观星　·　滚轮或双指调焦":"";Pe.textContent!==$i(Y)&&le("stargaze",Y),Pe.hidden===!!Y&&Zt("stargaze",!!Y)}it("carol").onclick=()=>{u.tree=!u.tree,z("carol",u.tree),nt()};async function Le(L=!0){try{u.enabled||Wt(),u.toggle(),nt(),L&&(It=u.enabled,z("sound",It),et())}catch{ht("声音暂未启动，请轻触右上角音符。")}finally{nt()}}it("music").onclick=()=>{Le()},it("sound").onclick=()=>{u.needsGesture||u.unavailable?u.retry():Le()},cn("volume").oninput=()=>{u.volume(+cn("volume").value/100),nt()},cn("volume").onchange=()=>z("volume",+cn("volume").value);const en=ol(location.hash);if(window.addEventListener("hashchange",()=>{const L=ol(location.hash);(L.has("message")||L.has("winter"))&&location.reload()}),en.has("winter")){for(const L of br)en.delete(L);history.replaceState(null,"",location.pathname+location.search)}let C=en.has("message"),V=!1;function $(L=!1){br.forEach((Y,ct)=>{const qt=cn(Y),pe=L?en.get(Y):null;qt.dataset.defaulted=String(pe===null),qt.value=(pe??$i(nc[ct])).slice(0,qt.maxLength)}),Zt("address",!1),le("copied","")}$(C),nl(()=>br.forEach((L,Y)=>{const ct=cn(L);ct.dataset.defaulted==="true"&&(ct.value=$i(nc[Y]))}));const J=Rf(L=>{n.personalise(L),o()},L=>{n.shine(L),o()},Yt),q=(L,Y=-1)=>{d.close(),G(),Ut(),L==="receive"?J.receive():J.show()};it("broadcastLink").onclick=()=>q("receive"),it("mailAction").onclick=()=>q(S===2?"receive":H==="post0"?"sendNote":"publicTree",n.memorySlot(R));const St=()=>br.map((L,Y)=>cn(L).value.trim()?cn(L).value:$i(nc[Y]));function Ct(){const[L,Y,ct]=St();Ke("miracle",M==="ending"),Ke("instant",x||U>=dn.wish+2),M==="ending"&&(le("poem",`愿你有勇气奔赴远方，
也有一盏灯，值得你归来。`),le("translation",`May you find the courage to fly,
and a light to guide you home.`)),it("recipient").textContent=L,it("words").textContent=Y,it("signed").textContent="— "+ct,le("wishTitle",M==="ending"?"午夜奇迹　·　THE MIDNIGHT MIRACLE":"玻璃信笺　·　A WINTER WISH");const qt=M==="ending";Zt("replay",qt),Zt("linger",qt),Zt("relay",!qt&&C),Zt("editWish",!qt&&!C),Zt("sendGlass",!qt&&!C),le("receipt",""),Zt("backupURL",!1),Zt("wish",!0),Zt("film",!1),Ke("silent",!0),Yt()}function Bt(){C&&(C=!1,$()),G(),Zt("wish",!1),Ke("silent",!1),Nt("compose")}it("relay").onclick=it("letter").onclick=it("editWish").onclick=it("reply").onclick=Bt,le("reply","写玻璃信笺");for(const L of br)cn(L).oninput=()=>{cn(L).dataset.defaulted="false",Zt("address",!1),le("copied","")};it("default").onclick=()=>$(),it("read").onclick=()=>{d.close(),Ct()},it("sendGlass").onclick=it("copy").onclick=async()=>{const L=!it("wish").hidden,Y=cn(L?"backupURL":"address"),ct=L?"receipt":"copied";let qt;try{qt=lx(St())}catch{le(ct,"请检查字数和表情后再复制。");return}try{await navigator.clipboard.writeText(qt),le(ct,(location.origin+"/"===rl?"已复制":"已复制 · 现有公开站兼容版")+" · 请发完整链接，含 # 后的文字。"),Y.hidden=!0}catch{Y.value=qt,Y.hidden=!1,Y.select(),le(ct,"长按下方文字，复制整条链接。")}};function Rt(L){Ke("clear",L),L&&Zt("toast",!1)}function ee(L){Zt("postcards",L),it("spots").setAttribute("aria-expanded",String(L))}it("spots").onclick=()=>{Zt("toast",!1),ee(it("postcards").hidden)};let ae=0;for(const[L,Y,ct]of jv){const qt=document.createElement("button");qt.id="photo"+Y,yn(qt,L),qt.onclick=()=>{ee(!1),Zt("toast",!1);const pe=()=>{c.cancel(),Ft.framed(),e.tripod(An=>il(Y,ct,An)),yt(e.place),Ke("gifts",!1),o()};if(x||!it("splice").animate||!it("splice").getAnimations){pe();return}const $e=it("splice");clearTimeout(ae),$e.getAnimations().forEach(An=>An.cancel()),$e.hidden=!1,$e.style.opacity="0";const zn=$e.animate([{opacity:0},{opacity:1,offset:.42},{opacity:1,offset:.58},{opacity:0}],550);ae=window.setTimeout(()=>{_&&M==="free"&&pe()},270),zn.onfinish=()=>{$e.hidden=!0}},it("postcards").append(qt)}function Qt(){clearTimeout(ae),it("splice").getAnimations?.().forEach(L=>L.cancel()),Zt("splice",!1),ee(!1),e.tripod()}function fe(L){Ft.camera(L),Qt(),Ut(),e.photograph=_=L,G(),Rt(!1),Ke("taking",L),Zt("camera",L)}it("photo").onclick=()=>{fe(!0),Ft.active||ht("按 H 或轻触画面可恢复界面")},it("leave").onclick=()=>fe(!1),it("hide").onclick=()=>Rt(!0),it("still").onclick=()=>{E=!0};function Ie(){E=!1,document.querySelector("canvas").toBlob(L=>{if(!L){ht("保存失败，请稍后重试");return}const Y=document.createElement("a");Y.href=URL.createObjectURL(L),Y.download="Christmas-Nocturne-L.png",Y.click(),ht("已请求下载 "+Y.download+"，请查看浏览器下载列表"),setTimeout(()=>URL.revokeObjectURL(Y.href),1e4)})}function ye(L){L!=="free"&&Ut(),le("skip",L==="arrival"?"跳过运镜":"跳过"),M=L,Zt("title",L==="opening"),Ke("opening",L==="opening");const Y=!["opening","free"].includes(M);Ke("playing",Y),Zt("film",Y),Zt("camera",!Y&&_),nt(),Yt()}function Ue(){c.cancel(),Ft.stop(),d.close(),fe(!1),R=-1,n.sway(-1,0),ye("opening"),e.go(6,0),o()}it("returnTitle").onclick=Ue,l?(le("enter","聆听微光　→"),le("openingLine","五份礼物　·　星光汇聚　·　L")):Pi&&(le("enter","有声试听　·　归鸟　→"),le("openingLine",(ws==="home"?"Hiraeth":"There Was A Time")+"　·　Scott Buckley")),it("withSound").onclick=()=>{It=!It,z("sound",It),et(),!It&&u.enabled?Le(!1):It&&u.level>0&&u.prepare(vt)},it("enter").onclick=()=>Re(0),it("byFoot").onclick=()=>Re(1),it("byFilm").onclick=()=>Re(2);function Re(L){if(M==="opening"){if(P=L,l){!u.enabled&&!it("sound").disabled&&Le(),ye("free"),te(1,0),e.stand(0,23.7,new j(0,4.97,0)),he(!0),Z.length===5&&!h.ready&&h.invite(0);return}if(Pi){!u.enabled&&!it("sound").disabled&&Le(),xe();return}if(It&&!it("sound").disabled&&!u.enabled&&(Le(!1),u.enter(vt,P!==1)),P===2&&!x){V=C,it("tour").click();return}P===1&&!O("encounter")&&z("encounter",!0),he(P===0),ye("arrival"),te(0,P===1?0:5.9)}}function jt(){const L=M;e.skyHold&&(e.skyHold=!1,e.photograph=!1,Zt("lingerTools",!1),e.stop(),p.zoom=1,p.updateProjectionMatrix()),Ke("miracle",!1),ye("free"),Rt(!1),Zt("wish",!1),Ke("silent",!1),L==="tour"&&(Qt(),yt(e.place),he(bt),V&&C&&Ct(),V=!1),L==="arrival"&&(B(),C&&Ct()),L==="arrival"&&J.local&&J.hasLink()&&queueMicrotask(()=>{M==="free"&&!it("mail").hasAttribute("open")&&J.show()}),(L==="ending"||L==="return")&&(U=-1,n.wave.value=-10,e.go(0,0),o()),Yt()}it("resume").onclick=it("exit").onclick=()=>{if(M==="arrival"||M==="tour")return e.walk();jt()};function Be(L){A+=L;const Y=it("splice");if(A<0){Y.style.opacity=String(ec(1+A/.32));return}if(A>=Ar[b].seconds&&(A-=Ar[b++].seconds,b===Ar.length)){jt(),te(0,0);return}const ct=Ar[b].seconds;Y.style.opacity=String(1-ec(Math.min(A,ct-A)/.44)),e.frame(il(b,A/ct,p.aspect))}it("tour").onclick=()=>{x||(c.cancel(),Ft.stop(),Qt(),e.stop(),Rt(!1),G(),Zt("toast",!1),Ke("gifts",!1),b=0,A=-.32,ye("tour"),he(bt),Zt("splice",!0),Be(0))};function xe(){!Pi&&!h.ready||M==="return"||M==="ending"&&it("wish").hidden||(c.cancel(),Ft.stop(),K=100,U=-1,d.close(),Zt("wish",!1),Ke("silent",!1),fe(!1),ye("return"),p.position.distanceTo(e.station(0).p)<.02||x?te(0,0):te(0,3.73))}it("linger").onclick=()=>{M!=="ending"||it("wish").hidden||(e.settle(),e.skyHold=e.photograph=!0,Zt("wish",!1),Zt("lingerTools",!0),Yt())},it("saveSky").onclick=()=>{E=!0},it("veilSky").onclick=()=>Rt(!0),it("backSky").onclick=jt,it("replay").onclick=()=>{M==="ending"&&!it("wish").hidden&&xe()},it("skip").onclick=()=>{M==="return"||M==="ending"?(e.finish(),U=dn.end):M==="tour"?(jt(),te(0,0)):e.finish()},e.onArrive=()=>{yt(e.place),Ke("gifts",e.place===7),M==="arrival"?(jt(),P===1&&e.walk()):M==="return"&&(ye("ending"),U=x?dn.end:0)},e.onControl=()=>{Dt&&Ut(),(M==="arrival"||M==="tour")&&jt(),it("note").hidden||G()},window.addEventListener("keydown",L=>{if(!(it("mail").hasAttribute("open")||d.open||L.ctrlKey||L.metaKey||L.altKey)){if(e.skyHold&&L.key.toLowerCase()==="h"){Rt(!document.body.classList.contains("clear"));return}if(dt.active){(L.key==="Escape"||L.key.toLowerCase()==="e"&&!L.repeat)&&Je();return}L.key.toLowerCase()==="e"&&!L.repeat&&M==="free"&&!e.locked&&!_&&(it("interact").hidden?it("next").hidden||it("next").click():it("interact").click()),L.key==="Escape"&&(document.body.classList.contains("clear")?Rt(!1):M!=="opening"&&(M!=="free"||!it("wish").hidden)?it("exit").click():_?fe(!1):Ft.active?Ft.stop():e.traveling?e.walk():tt()),!m.active&&!t.active&&L.key.toLowerCase()==="h"&&M==="free"&&it("wish").hidden&&Rt(!document.body.classList.contains("clear"))}});const fn=()=>{const L=innerWidth/2,Y=innerHeight/2;if(e.place===15){const ct=D.find(L,Y,!0,qt=>qt.kind==="ball"&&qt.i===n.first+3).hit;if(ct)return ct}if((e.place===7||c.id===7)&&J.local){const ct=D.find(L,Y,!0,qt=>qt.kind==="gift"&&qt.i===2).hit;if(ct)return ct}return D.find(L,Y,!0).hit},En=()=>!dt.active&&!_&&M==="free"&&!e.traveling&&!e.locked;let He=7,Tn=!1;function Ve(){const L=En()&&it("note").hidden&&wt<=0,Y=L?fn():void 0;let ct="";const qt=mu(e.place),pe=at();L&&c.id<0&&h.flying?(He=-3,ct="望向树顶"):L&&c.id<0&&(bt||h.ready)&&!h.flying&&(h.ready?Math.hypot(p.position.x,p.position.z)>5.9?(He=8,ct="为我引路 · 树下"):Y?.kind!=="star"&&(ct="抬头看星光",He=-4):!Y&&pe>=0?(He=qt>0&&qt<=5&&e.place<7&&!Z.includes(qt-1)?8+qt:!Z.length&&qt===0&&e.place!==7?7:9+pe,ct=He===7?"为我引路 · 礼盒":"为我引路 · 线索"):Y&&Y.kind!=="sock"&&pe>=0&&(He=9+pe,ct="为我引路 · 线索")),dt.active&&(ct="放下望远镜");const $e=Y?.kind==="ball"&&Y.i===n.first+3?"写玻璃信笺":Y?.kind==="post"&&uf?"查看信箱":Y?.kind==="gift"&&Y.i===2&&J.local?"打开绿色礼盒":Y?.kind==="ball"&&n.memorySlot(Y.i)>=0?"读金色回忆":Y?.kind==="star"&&h.flying?"":Y?.kind==="sock"&&Z.includes(Y.i)?"重读留言":Y?.label??"",zn=D.targets.find(An=>An.kind==="lens");L&&Y?.kind==="sock"&&Y.i===2&&D.sight(zn)&&!h.flying&&(ct="透过望远镜",He=-2),$e+ct!==oe&&(oe=$e+ct,le("interact",$e),Zt("interact",!!$e),le("next",ct),Zt("next",!!ct))}it("next").onclick=()=>{if(dt.active)return Je();if(En()){if(He===-2){const L=D.targets.find(Y=>Y.kind==="lens");D.sight(L)&&mn(L);return}if(He===-3&&h.flying){Ze(),e.walk(),e.stop(),e.look(Math.atan2(p.position.x,p.position.z),Math.atan2(5.6-p.position.y,Math.hypot(p.position.x,p.position.z))),e.zoom(-3);return}if(He===-4){e.look(Math.atan2(p.position.x,p.position.z),.74);return}He>=0&&zt(He)}},it("interact").onclick=()=>{const L=fn();L&&En()&&mn(L)},e.onPick=(L,Y)=>{if(document.body.classList.contains("clear")){Rt(!1);return}if(!En())return;Ut();const{hit:ct,far:qt}=D.find(L,Y);ct?mn(ct):(G(),qt&&ht(pt?"用左下摇杆走近，或点「漫游」前往。":"按 W 走近，或点「漫游」前往。"))};function mn(L){G(),Ut(),Ft.pick();const{kind:Y,i:ct}=L;if((Y==="gift"&&c.id===7||Y==="ball"&&c.id===15||Y==="post"&&c.id===14)&&c.cancel(),H=Y+ct,I=0,Y==="star"&&h.ready){xe();return}if(Y==="star"&&h.flying){ht("还有几缕微光，在回来的路上。");return}(Y==="sock"||Y==="gift"||Y==="lens")&&(Ze(),e.settle());const qt=Y==="sock"&&Z.length===4&&!Z.includes(ct);if(Y!=="lens"&&!qt&&u.chime(ct+2,Y==="sock"||Y==="gift"),n.sway(-1,0),R=-1,Y==="post"){Pt("Letters to the Winter","寄往冬夜","这里是写信给 L 的地方。在线寄信暂未开放，你可以在树下的绿色礼盒读到 L 的公开信。");return}else if(Y==="lens")e.stop(),dt.begin(p),Tn=!0,W=rt?19:0,rt||u.prepareWatch(),Ke("telescope",!0),Zt("align",!0);else if(Y==="sock"){w=ct,m.begin(r.prizes[ct],ct,!1),Yt(),Z.includes(ct)||(Z.push(ct),(c.id===ct+9||qt)&&c.cancel(),qt&&(h.invite(ct),z("reunion",!0)),Et(),se());const[pe,$e,zn,An]=Po[ct];Pt(ct===0?"Hope　·　The Unfading Light":ct===3?"Memory　·　A Heart in Snow":"The Lost Stockings　·　"+$e,pe+"　"+An,zn)}else if(Y==="gift"){S=ct,m.begin(s.prizes[ct],ct,!0),Yt();const pe=ct===2;Pt(["The Guiding Star","Bells of Joy","Letters in the Snow"][ct],["一枚引路星","一只报喜铃","一封冬夜来信"][ct],pe&&J.local?"这封来信，写给每一位走进冬夜的人。":c_[ct],!pe||!1),Zt("mailAction",pe),le("mailAction","阅读公开信")}else if(R=ct,Y==="star")Pt("North Star","树顶的星星","如果你也想许愿，沿灯光找找五只遗落的圣诞袜。",!0);else if(ct>=n.first){if(ct===n.first&&J.hasLetter(),ct===n.first+3){if(n.memorySlot(ct)>=0){Pt("A Winter Wish","玻璃信笺","写一份可分享的祝福，或读枝头获准公开的回忆。",!0),Zt("mailAction",!0),le("mailAction","读金色回忆");return}Bt();return}if(n.memorySlot(ct)>=0){q("publicTree",n.memorySlot(ct));return}Pt("Treasures of the Fir",["封存星光","初雪","平安铃","金色回忆"][ct-n.first],["有人把一颗星星留在了松枝间。","这一片雪，过了冬天也不会融化。","铃声响起时，愿远行的人平安。","玻璃里有一封很小的信。"][ct-n.first])}else ht(["雪松的低音","铃铛的回声","琥珀色和弦","玻璃上的月光"][ct%4]);o()}if(l||Pi)Ue();else if(f)ye("free"),e.go(0,0),e.set({tilt:.385},!0);else if(xn.has("review")&&xn.has("exhibit"))ye("free"),e.go(15,0);else if(xn.has("review")&&xn.has("hill"))ye("free"),e.go(11,0);else if(xn.has("square")||xn.has("clean")){const L=xn.has("review")&&document.querySelector('meta[name="winter-demo"]')?xn.get("keepsake"):null;ye("free"),e.go(L==="star"?7:L==="heart"?12:L==="lamp"?9:0,0)}else Ue();return{gathering:h,get habitat(){return M==="free"&&!Tn&&!h.flying&&it("note").hidden&&!d.open?u.outside:void 0},preview(L){!xn.has("review")||Z.length!==5||(ye("ending"),U=L,Zt("wish",!1),e.finish(),o())},get cleanView(){return _||M!=="free"||!it("wish").hidden},get visitor(){return Tn&&dt.viewing?W:-1},get lit(){return vt},get lighting(){return K},get filming(){return M==="ending"||M==="return"},get reduced(){return x},get snapshot(){return E},save:Ie,say:ht,get data(){return{phase:M,destination:c.id,waypoints:c.path.map(L=>[L.x,L.z]),pending:h.pending,skyHold:e.skyHold,take:M==="tour"?b:-1,shotTime:A,lit:vt,gather:h.age,crown:h.ready,visitor:Tn?W:-1,optical:dt.viewing,focus:dt.magnification,audio:u.info,display:t.info,reveal:m.info,cameraZoom:p.zoom,speed:e.pace,quick:e.quick,wide:dt.wide,angles:dt.angles,opening:F,mode:M==="tour"?"Cinema":bt?"Journey":"Explore",place:e.place,traveling:e.traveling||dt.active&&!dt.viewing,walking:e.walking,found:Z.length,lastHit:H,memories:n.memoryCount,finalTime:U,reduced:x,music:u.state,volume:u.level}},tick(L,Y){wt>0&&(wt-=L)<=0&&(wt=0,Zt("toast",!1)),Dt>0&&(Dt-=L)<=0&&Ut(),M==="tour"?Be(L):(M!=="ending"||e.skyHold)&&!m.active&&e.update(L,x),!dt.active&&document.body.classList.contains("telescope")&&(Ke("telescope",!1),Zt("align",!1)),Tn&&dt.viewing&&(x||(W+=Y),W>=16.5&&(rt=!0),dt.wide=W>=16.5||x,In());const ct=Tn&&!x&&W>17.5;it("again").hidden===ct&&Zt("again",ct),h.advance(Y,x,M==="free"&&!e.locked&&!dt.active&&it("note").hidden)&&(l||z("reunion",!1),u.gather(),x||ht("五束微光正飞向树顶。山丘上也看得见。")),D.shining!==h.ready&&(D.shining=h.ready),re(L),Ve(),Ft.update(L,e.pace,M==="free"&&!e.traveling&&!e.locked&&!dt.active&&it("note").hidden&&!document.body.classList.contains("clear"),_,u.enabled),Mt(L),!Ft.active&&c.id<0&&En()&&!h.flying&&it("note").hidden&&!Dt&&!wt&&!e.stick.lengthSq()?(Ae+=L,Ae>=5.8&&!document.body.classList.contains("atRest")&&Ke("atRest",!0)):Jn(),document.body.classList.contains("walking")!==(e.walking&&!e.traveling)&&Ke("walking",e.walking&&!e.traveling),m.active&&(F!==1&&!m.leaving&&!t.active&&(I+=L,F=x?1:ec(I/(S>=0?1.54:1.19)),r(w,F,Z),s(S,F)),m.tick(L,x,t.active)&&o(),m.finished&&G());let qt=0;if(R!==-1){I+=L;const An=x?1:Te(I/1.68);n.sway(R,An),qt=Math.sin(Math.PI*An),An>=1&&(n.sway(-1,0),R=-1),o()}const pe=M==="ending";pe&&(U=Math.min(dn.end,U+Y),n.wave.value=(U-.35)*1.72,e.skyHold||e.ending(U),!e.skyHold&&U>=dn.wish&&it("wish").hidden&&Ct());const $e=pe&&U>=dn.name&&U<dn.wish;it("birdName").hidden===$e&&Zt("birdName",$e),K+=Y;const zn=pe?"ending":M==="return"?"hush":Tn?"watch":null;return u.tick(zn,pe?U:Tn?W:zn?0:K,Y,x,vt,Math.hypot(p.position.x,p.position.z),(En()||_||M==="tour")&&!h.flying&&it("note").hidden,Math.hypot(p.position.x-10.8,p.position.z-4.1),e.pace),{pulse:qt,t:tx(U)}}}}const ln=1185834,h_=2367800,sc=6496042,Lr=11768169,Ui=14329184,u_=new si({vertexColors:!0,transparent:!0,depthWrite:!1,side:Ge,forceSinglePass:!0});function nr(i){const t=i.mesh(u_);return t.renderOrder=-2,t}function f_(){const i=new Sn;for(const t of[-.77,.52])i.stroke(ln,[[t,.17],[t+.09,-.07],[t+.26,-.17]],.036,-.06);return i.stroke(ln,[[-1.24,.03],[-.98,-.145],[.92,-.154],[1.4,.06],[1.46,.28],[1.29,.24]],.049,.025),i.stroke(Ui,[[-1.21,.005],[-.96,-.181],[.95,-.183],[1.4,.02],[1.49,.25]],.012,.078),i.oval(4793911,-.81,.68,-.18,.409,.574,.24,.2),i.enamel(ln,[[-.89,1.19],[-1.15,1.4],[-.948,1.38],[-.754,1.46],[-.76,1.24]],-.17),i.stroke(Ui,[[-1.05,1.2],[-.82,1.18]],.023,.05),i.oval(sc,-.165,.813,0,.433,.551,.264,-.27),i.oval(3942704,.082,1.39,.046,.246,.238,.19),i.oval(6175538,.322,1.374,.074,.067),i.enamel(sc,[[-.2,1.48],[-.36,1.737],[-.668,1.567],[-.432,1.913],[-.21,1.983],[.035,1.93],[.29,1.516]],.008),i.oval(Lr,-.66,1.56,.028,.114),i.oval(Lr,.02,1.526,.106,.324,.088,.135,-.056),i.oval(ln,.218,1.423,.185,.022),i.enamel(Lr,[[-.103,1.345],[.136,1.258],[.342,1.32],[.324,1.05],[.18,.884],[.15,.95],[-.082,.877],[-.14,1.182]],.213),i.stroke(sc,[[-.23,.981],[.093,.773],[.408,.83]],.129,.288),i.oval(Lr,.395,.837,.284,.066,.149,.111,.22),i.oval(ln,.522,.88,.248,.116,.101,.114),i.enamel(3611435,[[-1.385,1.003],[-.978,.83],[-.492,.464],[.76,.442],[1.22,.747],[1.009,.187],[.73,.03],[-.962,.04]],.348),i.stroke(Ui,[[-1.382,1.027],[-1,.858],[-.51,.507],[.647,.479],[1.24,.75]],.038,.398),i.stroke(Ui,[[-.953,.124],[.685,.103],[.99,.236]],.018,.4),i.star(Ui,-.145,.289,.388,.144,6),i.stroke(ln,[[.994,.497],[1.072,1.02],[1.252,.964]],.031,.117),i.oval(pn,1.236,.845,.14,.073,.119,.064),nr(i)}function d_(i){const t=new Sn,e=new De;t.oval(ln,0,.32,0,.668,.283,.207,.046),t.oval(ln,.491,.517,0,.182,.462,.163,-.47),t.oval(ln,.786,.943,0,.241,.177,.152,-.254),t.oval(ln,.992,.887,.039,.198,.103,.12,-.219),t.oval(i===2?16166242:ln,1.161,.852,.029,.049),t.oval(Ui,.866,.99,.147,.023),t.oval(ln,.595,1.051,.03,.145,.056,.068,-.59),t.oval(ln,-.661,.409,0,.164,.068,.068,-.66),t.stroke(13145956,[[-.565,.473],[-.32,.56],[.058,.605],[.346,.587]],.011,.14),t.stroke(14921061,[[.711,1.059],[.872,1.092],[1.017,1.007]],.009,.113),t.oval(Lr,-.681,.362,.026,.102,.036,.052,-.64);for(const s of[-1,1]){const r=s>0?.493:.18,o=.075*s;t.stroke(ln,[[.769,1.055],[.665,1.299],[r,1.502],[r-.081,1.75]],.029,o),t.stroke(ln,[[r,1.485],[r-.223,1.551],[r-.33,1.681]],.022,o),t.stroke(11434323,[[.663,1.326],[r-.018,1.512],[r-.094,1.744]],.009,o+.023),t.stroke(ln,[[r+.138,1.408],[r+.112,1.63]],.024,o)}t.stroke(Ui,[[.376,.75],[.621,.608],[.727,.593]],.035,.162),t.oval(Ui,.718,.494,.165,.064),e.add(nr(t));const n=[];for(const s of[-1,1])for(const r of[-1,1]){const o=r>0?ln:h_,a=new Sn,c=new Sn;a.oval(o,0,-.155,0,.087,.259,.071),a.stroke(o,[[0,-.232],[.036,-.433]],.045,0),c.stroke(o,[[.036,.042],[.025,-.22],[.081,-.39]],.037,0),c.oval(o,.113,-.416,0,.08,.049,.051,.37);const l=nr(a),f=nr(c);l.position.set(s*.413,.325,r*.104),f.position.y=-.434,e.add(l),l.add(f),n.push({front:s,side:r,thigh:l,shin:f})}return{root:e,run(s){const r=s*Ee*1.04-i*1.06;e.position.y=.45+i*.155+.128*Math.sin(r*2-.19),e.rotation.z=.056+.073*Math.sin(r*2+.61);for(const{front:o,side:a,thigh:c,shin:l}of n){const f=r+(a<0?Math.PI:0)+o*1.12;c.rotation.z=o*.48+.766*Math.sin(f),l.rotation.z=-o*(.22+.71*Math.max(0,Math.cos(f)))}}}}function p_(i){const t=new De,e=new De;t.rotation.set(ti.pitch,ti.yaw,0,"YXZ"),t.scale.setScalar(64),i.add(t),t.add(e),t.visible=!1;const n=f_(),s=new Sn,r=[0,1,2].map(d_);n.scale.set(.94,.87,.94),n.position.x=-3.12,e.add(n),r.forEach(({root:h},u)=>{h.position.x=-.68+1.94*u,e.add(h)});for(const h of[.011,.083])s.stroke(ln,[[-2.604,.913+h],[-1.68,.677+h],[-.17,.986+h],[.784,.882+h],[1.78,1.136+h],[2.724,1.04+h],[3.744,1.31+h]],.013,-.25);e.add(nr(s));const o=Ne(831),a=new Sn;for(let h=0;h<39;h++){const u=o();a.oval(h%3?Ui:pn,-4.21-2.96*u,-.02-.54*u+(o()-.5)*(.3+.58*u),-.05,.009+o()*.031*(1-u))}const c=nr(a);e.add(c);const l=[0,1].map(()=>{const h=new sn(.063,61e-5,24,1),u=[];for(let p=0;p<h.attributes.uv.count;p++){const v=h.attributes.uv.getX(p)**3;u.push(v,.86*v,.64*v)}h.setAttribute("color",new Jt(u,3));const d=new ne(h,new si({vertexColors:!0,transparent:!0,blending:jn,depthWrite:!1}));return d.renderOrder=-2,d.rotation.z=-.47,t.add(d),d});function f(h,u){if(t.visible=h>=0,!t.visible)return;const d=u?.5:Te((h-5.95)/10.55),p=d*.598-.299;e.visible=u||d>0&&d<1,e.scale.setScalar(.0079+.00265*Math.sin(Math.PI*d)),e.position.set(p,-.036+.048*d+.019*Math.sin(d*5.65),-1-.65*p*p),e.rotation.y=-.28*p,e.rotation.z=.064+.146*Math.cos(d*5.65),n.rotation.z=.048*Math.sin(h*2.76),c.position.y=.052*Math.sin(h*3.11),r.forEach(v=>v.run(h)),l.forEach((v,g)=>{const m=(h+19-(g?16.21:1.14))%19/1.48;v.visible=!u&&m<1,v.visible&&(v.position.copy(new j(-.152+g*.054+.296*m,.113-.153*m,-1.05)),v.material.opacity=.83*Math.sin(m*Math.PI))})}return f}const Cn=11848682,_u=1656135,Hn=6830642,li=2104625,hi=14261065,rc=12594483,m_=new Oi,g_=new ei(1,1),v_=new ei(1,0),x_=new Fn(1,1,1,9),__=new Fn(.07,1,1,8),y_=new j(0,1,0);class hl{pos=[];tints=[];norm=[];indices=[];glow=[];origin=new j;add(t,e,n,s,r=new nn,o=0){const a=this.pos.length/3,c=new j,l=new j,f=new ce(e),{position:h,normal:u}=t.attributes;for(let p=0;p<h.count;p++)c.fromBufferAttribute(h,p).multiply(s).applyQuaternion(r).add(n).add(this.origin),l.fromBufferAttribute(u,p).divide(s).applyQuaternion(r).normalize(),this.pos.push(c.x,c.y,c.z),this.norm.push(l.x,l.y,l.z),this.tints.push(f.r,f.g,f.b),this.glow.push(o);const d=t.index;for(let p=0;p<(d?.count??h.count);p++)this.indices.push(a+(d?d.getX(p):p))}block(t,e,n,s,r,o,a,c=0,l=0,f=0){this.add(m_,t,new j(e,n,s),new j(r,o,a),new nn().setFromEuler(new bn(0,f,c,"YXZ")),l)}oval(t,e,n,s,r,o=r,a=r,c=0,l=0){this.add(r<.066?v_:g_,t,new j(e,n,s),new j(r,o,a),new nn().setFromAxisAngle(new j(0,0,1),c),l)}line(t,e,n,s,r=!1,o=0){const a=n.clone().sub(e);this.add(r?__:x_,t,e.clone().lerp(n,.5),new j(s,a.length(),s),new nn().setFromUnitVectors(y_,a.normalize()),o)}geometry(){const t=new Me;for(const[e,n]of Object.entries({position:this.pos,color:this.tints,normal:this.norm,ember:this.glow}))t.setAttribute(e,new Jt(n,e==="ember"?1:3));return t.setIndex(this.indices),t}}const Pf=`
 uniform float solstice;
 float wake(vec3 p){
  if(solstice>80.)return 1.;
  float at=7.9-.24*(p.z-13.);
  if(p.x>7.8&&p.z<7.5)at=p.y>3.?15.91:p.x<10.?11.36:p.x>11.55?14.03:12.91;
  return smoothstep(at,at+1.76,solstice);
 }`;function M_(i){const t=new Ni({vertexColors:!0});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,i),e.vertexShader=Pf+`attribute float ember;varying float flame;varying vec3 local;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
local=position;flame=ember;if(ember>0.3)flame=mix(-.48,ember,wake(position));`),e.fragmentShader=`varying vec3 local;varying float flame;uniform float paint,aurora;uniform vec3 hue;
`+kn+e.fragmentShader.replace("#include <opaque_fragment>",`
   vec2 u=local.xy+local.z*vec2(.57,.24);
   u.y+=.023*sin(7.*u.x+u.y);
   float wash=filbert(u*vec2(5.7,34.))+.54*filbert(u*vec2(16.,72.));
   outgoingLight*=vec3(.85,.86,.94)+.67*wash*paint+aurora*hue*.21;
   if(flame<0.)outgoingLight*=max(.048,1.+flame*1.971);
   outgoingLight+=diffuseColor.rgb*max(0.,flame);
   #include <opaque_fragment>`)},t}function w_(i,t){const e=Ne(104),n=M_(t),s=new Qn;let r=new hl;function o(){i.add(new ne(r.geometry(),n)),r=new hl}function a(h,u,d,p=1){r.block(li,h,u-.22*p,d,.38*p,.064*p,.38*p),r.block(16033603,h,u,d,.259*p,.395*p,.259*p,0,1.42),r.block(hi,h,u-.17*p,d,.329*p,.026*p,.329*p);for(const v of[-1,1])r.block(hi,h+v*.066*p,u,d+.134*p,.012*p,.285*p,.012*p,v*.48,.39);for(const v of[-1,1])for(const g of[-1,1])r.block(hi,h+.14*v*p,u,d+.14*g*p,.032*p,.42*p,.032*p);r.line(li,new j(h,u+.185*p,d),new j(h,u+.4*p,d),.33*p,!0),r.oval(Cn,h,u+.315*p,d,.2*p,.069*p,.2*p),r.oval(hi,h,u+.4*p,d,.054*p),s.put(new j(h,u,d).add(r.origin),new j(1.85*p,1.85*p,1),new ce)}function c(h,u,d,p){for(let v=0;v<34;v++){const g=v*Ee/34,m=u+Math.cos(g)*p,y=h+Math.sin(g)*p;r.oval(v%2?_u:2253139,y,m,d,p*.234,p*.38,p*.21,g+.54),v%3===0&&r.oval(v%2?rc:hi,y,m,d+p*.18,p*.105)}for(const v of[-1,1])r.oval(rc,h+v*p*.24,u-p,d+p*.28,p*.32,p*.174,p*.1,v*.4),r.block(rc,h+v*p*.21,u-p*1.33,d+p*.26,p*.16,p*.68,p*.037,v*.31)}r.origin.set(10.8,.38,4.1);for(let h=0;h<23;h++){const u=.098+h*.188,d=4.22-Math.max(0,u-2.47)*2.18;if(r.block([7223088,7618616,8208688,6172202][h%4],0,u,0,d,.179,3.65),h<13)for(const p of[-1,1])r.line(Hn,new j(p*2,u,-1.96),new j(p*2,u,1.97),.117),r.oval(10971202,p*2,u,1.967,.095,.095,.021)}r.block(li,0,-.035,0,4.42,.41,3.92),r.block(Hn,0,.09,2.034,1.59,.185,.66),r.block(li,0,1.09,1.844,1.076,2,.112);for(let h=-3;h<4;h++)r.block(h%2?1130564:1855569,h*.128,1.09,1.91,.122,1.826,.066);r.oval(hi,.311,.99,1.997,.074),c(0,1.453,1.99,.226);for(const h of[-1,1]){const u=-h*.738;r.block(li,1.213*h,3.235,0,3.43,.235,4.658,u),r.block(Cn,1.314*h,3.381,0,3.55,.21,4.77,u),r.block(Hn,1.22*h,3.231,2.356,3.45,.175,.125,u);for(let v=0;v<=23;v++){const g=v*.111,m=4.592-.906*g;r.oval(v%4?Cn:10665952,h*g,m,2.338,.128+e()*.091,.084+e()*.108,.172,u),v%3===0&&e(),r.oval(16758840,h*g,m-.31,2.436,.029,.036,.029,0,1.74)}const d=Ne(h===1?9807:1064),p=h===1?[[.32,.22,2],[.81,.34,3],[1.64,.21,1],[1.97,.44,4],[2.44,.28,2]]:[[.18,.17,1],[.61,.39,3],[1.09,.24,2],[1.83,.49,3],[2.37,.18,1]];for(const[v,g,m]of p){let y=v;for(let x=0;x<m;x++){x&&(y+=.061+d()*.054);const _=x===0?1:(.25+d()*.42)*Math.exp(-x*.12),E=g*_*(.88+.22*d()),M=.008+.072*E+.006*d(),b=4.592-.906*y,A=2.443+.028*d(),w=new j(h*y,b-.027,A),S=w.clone().add(new j(E*(h*.028+d()*.095-.06),-E,.028*E));if(r.oval(11783906,w.x,w.y,w.z,M*1.17,M*.96,M*1.34),r.line(x%2?9812949:10472169,w,S,M,!0),E>.15){const R=w.clone().add(new j(-M*.33,0,M*.87));r.line(15070198,R,R.clone().lerp(S,.71),M*.147,!0,.12)}}}for(let v=0;v<32;v++)r.oval(Cn,h*2.53,2.288,-2.27+v*.145,.161,.126+e()*.085,.217)}r.block(6763054,1.44,3.975,-.92,.52,1.798,.61),r.block(li,1.44,4.84,-.92,.682,.16,.728),r.oval(Cn,1.4,4.951,-.969,.436,.127,.43);function l(h,u,d){r.block(li,h,u,1.866,1.06*d,1.255*d,.142),r.block(16756290,h,u,1.94,.934*d,1.096*d,.053,0,1.09);for(const p of[-1,0,1])r.block(Hn,h+p*.452*d,u,1.987,.054*d,1.155*d,.062),r.block(Hn,h,u+p*.54*d,1.988,.956*d,.066*d,.064);r.block(Hn,h,u-.61*d,1.988,1.244*d,.112,.292);for(let p=-4;p<=4;p++)r.oval(Cn,h+p*.124*d,u-.553*d,2.063,.151*d,.068+e()*.045,.108);s.put(new j(h,u,2.17).add(r.origin),new j(2.49*d,2.49*d,1),new ce)}l(1.26,1.255,1),l(-1.26,1.255,1),l(0,3.138,.63),a(.682,1.84,2.05,.79);for(let h=0;h<27;h++){const u=-2.13+h*.162;Math.abs(u)>.87&&r.oval(Cn,u,.084,1.915,.286,.11+e()*.168,.238)}o();for(const[h,[u,d]]of ha.entries()){const p=We(u,d),v=h===1?1.93:1.13+.28*e();r.origin.set(u,p,d),r.block(li,0,v*.5-.24,0,.133,v+.41,.133);for(const g of[.21,v-.36])r.block(hi,0,g,0,.175,.062,.174);h===1&&(r.block(Hn,-.169,1.5,.114,.733,.105,.11),r.oval(Cn,-.22,1.563,.114,.362,.053,.085),c(.015,1.292,.12,.146)),a(0,v,0),r.oval(Cn,0,.022,0,.38,.161,.39)}r.origin.set(12.13,.38,6.71),r.block(Hn,0,.48,0,.116,1.13,.142),r.block(9314870,0,1.189,0,.531,.498,.301,0,.235),r.block(li,0,1.271,.157,.366,.048,.021),r.block(hi,0,1.325,.158,.396,.022,.047),r.block(16768147,0,1.103,.16,.179,.108,.019);for(const h of[-1,1])r.line(Hn,new j(h*.091,1.157,.173),new j(0,1.087,.173),.008),r.block(5580856,h*.16,1.487,0,.358,.06,.443,-h*.327),r.oval(Cn,h*.141,1.532,0,.217,.063,.239,-h*.273);r.oval(Cn,0,.055,0,.266,.139,.24);for(let h=0;h<29;h++){const u=-1.4-h*.196,d=20.38+.39*Math.sin(u*1.9)+.08*(h%2);r.origin.set(u,We(u,d),d),r.oval(4610178,0,.01,0,.085,.044,.05)}o();for(const[h,u,d]of Ul){r.origin.set(h,We(h,u),u);let p=new j(0,-.21,0);for(let v=1;v<=12;v++){const g=new j(p.x+(e()-.52)*.191,d*v/12,p.z+(e()-.52)*.137),m=.135-.0077*v;r.line(9939910,p,g,m);for(let y=0;y<4;y++){const x=p.clone().lerp(g,e());r.oval(3027534,x.x+(e()-.5)*m,x.y,x.z+m*.91,m*.72,.012+e()*.015,m*.22)}if(v>=4){const y=v%2?1:-1,x=g.clone().add(new j(y*(.58+e()*.84),.51+e()*.44,e()-.53));r.line(6186881,g,x,.051,!0);for(let _=0;_<6;_++){const E=g.clone().lerp(x,_/6);r.line(6518939,E,E.clone().add(new j(y*e()*.51,e()*.51,.16)),.021,!0),r.oval(Cn,E.x,E.y+.038,E.z,.196,.046,.087,y*.494)}}p=g}}o(),r.origin.set(-9.95,We(-9.95,6),6),r.block(Hn,0,.773,0,.131,1.96,.136),r.block(Hn,0,1.467,0,1.83,.138,.58),r.block(9515826,0,1.806,0,.78,.68,.55),r.oval(li,0,1.87,.285,.131,.131,.034);for(const h of[-1,1])r.block(li,h*.26,2.157,0,.68,.092,.75,-h*.49),r.block(Cn,h*.289,2.233,0,.68,.089,.78,-h*.49);a(-.684,1.766,.03,.628),r.oval(Cn,0,0,0,.524,.181,.42),o(),r.origin.set(8,We(8,17.65),17.65);for(const h of[-1,0,1])r.line(Hn,new j(h*.67,-.45,h?.36:-.7),new j(0,1.49,0),.068);r.line(hi,new j(-.761,1.376,.116),new j(.264,1.376,.116),.043);for(const h of[-1,1])r.line(hi,new j(.1*h,1.51,0),new j(.139*h,1.754,-.171*h),.041);r.oval(hi,0,1.53,0,.167),a(.68,.526,.45,.91),o(),r.origin.set(-8,.38,17.6);for(let h=0;h<50;h++){const u=(h/49-.5)*4.64,d=1.149*Math.sin(u),p=.775+1.149*Math.cos(u);r.oval(h%3?_u:2716779,d,p,0,.186,.28,.161,-u+.94),h%2===0&&r.oval(16759646,d,p,.175,.041,.041,.04,0,1.46),h%3===0&&r.oval(Cn,d,p+.11,.07,.244,.083,.144)}r.line(Hn,new j(.703,1.654,0),new j(.703,1.35,.386),.041),a(-.926,.384,.495,.746),o();const f=new Se({transparent:!0,depthWrite:!1,blending:jn,uniforms:{solstice:t.solstice},vertexShader:Pf+`varying float lit;varying vec2 v;void main(){lit=wake(instanceMatrix[3].xyz);
   v=position.xy;vec4 p=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);
   p.xy+=position.xy*instanceMatrix[0][0];p.z+=.21;gl_Position=projectionMatrix*p;}`,fragmentShader:"varying float lit;varying vec2 v;void main(){gl_FragColor=vec4(1.,.514,.106,.56*lit*pow(max(0.,1.-2.*length(v)),3.));}"});return i.add(s.mesh(new sn,f)),n}const S_=[[12786984,16115400,13013829],[1142880,15189633,13580077],[5457316,13165307,14460485],[9249852,15970137,16177593],[16764007,12070207,2125920]];function b_(i,t){const[e,n,s]=S_[i],r=new hl,o=i%2?-1:1,a=[1.14,1,.98,1.13,.92][i],c=new xi([[0,-.125],[.014,-.306],[.003,-.446],[.046,-.545],[.17,-.563],[.262,-.536]].map(([u,d])=>new j(o*u,d*a,0)));r.add(new ss(c,24,.125+i%3*.008,18,!1),e,new j,new j(1,1,.77),void 0,.39);const l=c.getPoint(1);r.oval(s,l.x,l.y,0,.144,.13,.109,o*.27,.24),r.oval(s,-.036*o,-.502*a,0,.136,.139,.103,0,.32),r.line(n,new j(0,-.166,0),new j(0,-.03,0),.181,!1,.27);for(let u=0;u<19;u++){const d=u/19*Ee;r.oval(n,.152*Math.sin(d),-.105+.012*Math.sin(d*3),.152*Math.cos(d),.047,.083,.042,d*.04,.33)}for(let u=-2;u<=2;u++){const d=Math.sqrt(.019600000000000003-(u*.048)**2)*.8;r.block(n,u*.048,-.283+Math.abs(u)*.016,d,.031,.031,.016,.785,.67)}r.line(n,new j(-.092,-.119,.124),new j(-.162,-.263,.125),.01),r.oval(n,-.162,-.263,.125,.048),r.add(new qn(.083,.012,6,18),s,new j(0,i===1?-.055:-.015,0),new j(.66,1,1));const f=t.clone();f.customProgramCacheKey=()=>"knit"+i,f.onBeforeCompile=u=>{u.vertexShader=`varying vec3 weave;attribute float ember;varying float warm;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
weave=position;warm=ember;`),u.fragmentShader=`varying vec3 weave;varying float warm;
`+u.fragmentShader.replace("#include <opaque_fragment>",`
    float v=weave.y+.008*sin(weave.x*167.);
    float ribs=cos(weave.x*273.)*cos(v*302.)*(1.-smoothstep(.002,.01,fwidth(v)));
    float stripe=1.-smoothstep(.011,.02,abs(weave.y+.368+.014*sin(weave.x*${(26+i*19).toFixed(1)})));
    outgoingLight=(outgoingLight+warm*diffuseColor.rgb)*(1.+.169*ribs)+vec3(.66,.49,.27)*stripe;
    #include <opaque_fragment>`)};const h=new ne(r.geometry(),f);return h.position.copy(Cs[i]),h}function E_(i,t){const e=Cs.map((s,r)=>{const o=b_(r,t),a=r===0?Px():r===3?Rx():Jo(r);return i.add(o,a),{sock:o,gift:a,p:s}});function n(s,r,o){e.forEach(({sock:a,gift:c,p:l},f)=>{const h=f===s?r:0;a.rotation.z=(f%2?1:-1)*(.121+.24*Math.sin(h*Ee)),a.scale.set(1+.165*h,1-.106*h,1+.1*h),a.position.z=l.z+.065*h,c.visible=f!==s&&o.includes(f),c.position.copy(l).add(new j(.045-(f===2?.144*h:0),.06+.365*h,.192+.626*h)),c.scale.setScalar(.34+.92*h),c.rotation.y=h*Ee+.18*Math.sin(h*Math.PI)})}return Object.assign(n,{prizes:e.map(s=>s.gift)})}const kr=(i,t)=>new j(Math.sin(i)*Math.cos(t),Math.sin(t),-Math.cos(i)*Math.cos(t)),T_=`varying vec3 direction;void main(){
 direction=position;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`,A_=`varying vec3 direction;
 uniform float time,drift;
 varying vec2 current;
 void main(){
 direction=position;
 vec3 n=normalize(position);
 float a=dot(n,vec3(6.1,8.4,-3.7));
 float b=dot(n,vec3(-4.3,5.2,7.6));
 float u=.041*time;
 vec2 w=vec2(sin(a+u)-sin(a),cos(b-.73*u)-cos(b));
 current=drift*(w+ .37*vec2(sin(b+1.21*u)-sin(b),sin(a-.54*u)-sin(a)));
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`,C_=`
varying vec3 direction;
uniform float time;
uniform float strength,sunrise;
varying vec2 current;
${kn}
vec2 turn(vec2 p,vec2 center,float scale,float k){
 vec2 q=(p-center)*vec2(1.,1.14);
 // Use the same signed spiral and support as the underlying painting.
 // Only the interior opens and closes. Neither the horizon nor stars drift.
 float r2=dot(q,q)/(scale*scale);
 float angle=center.x*6.1+center.y*3.4;
 float twist=.39*sin(time*(.054+.024*scale)+angle)+.12*sin(time*.093+angle*2.);
 float f=(k+sign(k)*twist)*exp(-r2);
 return center+mat2(cos(f),-sin(f),sin(f),cos(f))*q*vec2(1.,.87719);
}
void main(){
 vec3 n=normalize(direction);
 vec2 uv=vec2(atan(n.x,-n.z),asin(n.y));
 float h=uv.y,t=time*.057;
 vec2 p=uv;
 p.y+=.005*sin(9.*uv.x+t+uv.y*5.);
 p=turn(p,vec2(-.331,.258),.177,4.75);
 p=turn(p,vec2(.237,.193),.127,-3.84);
 p=turn(p,vec2(.056,.793),.292,-5.);
 p=turn(p,vec2(-.994,.402),.226,-3.91);
 p=turn(p,vec2(.968,.328),.251,4.28);
 p.y+=.043*sin(p.x*7.+p.y*4.)+.019*cos(17.*p.x-p.y*4.)+.011*sin(p.x*21.+9.*p.y);
 // Slide pigment mostly along each ribbon, leaving the broad masses intact.
 p+=current*vec2(.009,.00088);
 vec2 q=p+vec2(.017*sin(p.y*32.),.0016*sin(p.x*61.+p.y*32.));
 float lane=.5+.5*cos(59.*q.y+1.2*sin(9.*q.x+7.*q.y));
 float bank=pow(lane,4.)*(.42+.58*pow(abs(cos(q.x*5.-q.y*4.)),2.));
 vec3 c=mix(vec3(.046,.094,.219),vec3(.097,.183,.365),.52+.39*cos(q.y*23.-q.x*2.));
 c+=vec3(.045,.105,.157)*lane*.67+vec3(.105,.153,.212)*bank;
 #ifndef BARE
 // The filberts travel along the unrolled stream, not screen X.
 // Keep dry bristle ridges behind the moving pigment for a sense of depth.
 float dry=pigmentRow(q*vec2(39.,170.),time*.125)+.68*pigmentRow(q*vec2(82.,375.)+5.25,time*.168);
 c+=vec3(.012,.022,.03)*sin(16.*q.x+q.y*7.-.185*time)*(bank+.47*lane);
 c+=strength*dry*vec3(.164,.198,.284)*(.63+lane*.47);
 float gaps=pigmentRow(q*vec2(11.,79.)+.73,time*.026);
 c+=strength*(.104+.09*lane)*gaps*vec3(.74,.87,1.);
 c+=.023*sin(1082.*p.y+2.*sin(75.*p.x))*(1.-smoothstep(.001,.004,fwidth(p.y)));
 #endif
 c=mix(c,vec3(.018,.032,.097),.43*smoothstep(.45,1.33,h));
 c=mix(vec3(.40,.482,.672),c,smoothstep(-.021,.24,h));
 // A second chart overlaps both flanks. The meridian cut is outside its support.
 float rear=smoothstep(1.24,1.92,abs(uv.x));
 if(rear>0.){
  vec2 z=vec2(atan(-n.x,n.z),h);
  z=turn(z,vec2(-.341,.397),.27,-4.51);
  z=turn(z,vec2(.56,.658),.312,3.74);
  z=turn(z,vec2(1.13,.254),.178,-4.11);
  z.y+=.09*sin(5.2*z.x+2.6*z.y)+.028*cos(11.*z.x-5.*z.y)+.006*sin(23.*z.x+t);
  z+=current*vec2(.007,.001);
  float eddy=.5+.5*cos(39.*z.y+.97*cos(z.x*7.7));
  float dry2=pigmentRow(z*vec2(24.,126.),time*.071)+.69*pigmentRow(z*vec2(59.,226.)+.67,time*.117);
  vec3 blue=mix(vec3(.059,.112,.237),vec3(.174,.315,.52),eddy*(.57+.38*sin(z.y*11.-z.x*2.)));
  blue+=vec3(.165,.214,.273)*dry2*strength;
  blue+=vec3(.03,.068,.095)*cos(19.*z.y-3.*z.x);
  c=mix(c,mix(vec3(.389,.471,.65),blue,smoothstep(-.02,.19,h)),rear);
 }
 vec2 pole=turn(n.xz,vec2(.063,.043),.29,-4.23);
 pole+=current*vec2(.004,.0008);
 float cap=.5+.5*cos(45.*pole.y+sin(15.*pole.x));
 vec3 zenith=vec3(.048,.082,.187)+vec3(.083,.108,.15)*(cap+1.4*pigmentRow(pole*vec2(37.,184.),time*.107));
 if(sunrise>0.){
  // A break in the lower cloud bank. No alteration outside the eastern gap.
  float east=uv.x+.365;
  float edge=h-.123-.058*sunrise-.013*sin(uv.x*15.+.34)-.011*lane;
  float aperture=exp(-east*east*6.9)*exp(-abs(edge)*9.);
  float streak=exp(-abs(edge)*40.)*exp(-east*east*16.);
  float pigment=clamp(.72+.26*lane+bank*.14,.0,1.);
  c=mix(c,vec3(.29,.24,.42)+c*.36,aperture*sunrise);
  c+=sunrise*(vec3(.63,.31,.066)*aperture*pigment+vec3(.46,.31,.075)*streak);
 }
 gl_FragColor=vec4(mix(c,zenith,smoothstep(1.16,1.49,h)),1.);
}`,R_=`
varying vec3 direction;
uniform float time;
uniform float glow,tide;uniform vec3 hue;
void main(){
 vec3 p=normalize(direction);
 float h=asin(p.y),a=atan(p.x,-p.z),t=time*.095;
 float crest=.29+.078*sin(a*7.+t)+.031*sin(a*14.-t*1.4)+.021*cos(27.*a+.87*t);
 crest+=tide*(.115+.06*sin(a*4.5+t*.74));
 float d=(h-crest)/(1.+tide*.94);
 float fiber=a+.24*d+.02*sin(a*14.+t)+.01*sin(a*35.-t);
 float silk=.75+.17*cos(fiber*120.+t)+.085*cos(fiber*398.-t*.79);
 float fringe=exp(-abs(d)*(d<0.?54.:12.));
 float farBand=exp(-abs(h-.58-.09*sin(a*6.-t)) * 16.);
 vec3 col=mix(hue,hue.zyx,.09+.085*sin(a*7.+t+4.*d));
 float fade=glow*(.614+.21*sin(a*9.+t))*(fringe*silk+.4*farBand);
 gl_FragColor=vec4(col,fade*.85);
}`;function P_(i,t,e){const n=Ne(714);function s(r,o,a,c,l,f,h){const u=[];for(let M=0;M<=96;M++){const b=M/96,A=c*(Math.PI*.5+(1-b)*Ee*1.21);u.push(new j(r+a*b*Math.cos(A),o+a*.83*b*Math.sin(A),0))}for(const[M,b]of l)u.push(new j(M,b,0));const d=new xi(u);d.arcLengthDivisions=600;const p=d.getLength(),v=768,g=new Float32Array(8*v),m=d.getSpacedPoints(v-1).map(M=>kr(M.x,M.y)),y=new j;for(let M=0;M<v;M++)m[M].toArray(g,M*4),y.subVectors(m[Math.min(v-1,M+1)],m[Math.max(0,M-1)]).normalize().toArray(g,(M+v)*4);const x=new Hu(g,v,2,ni,mi);x.needsUpdate=!0;const _={channel:x,span:p,pace:.035+.009*Math.cos(r*4.1+o*9)},E=new is(982);for(let M=0;M<f;M++){const b=(M+.5)/f-.5,A=b*2;let w=n()*.022;const S=.52+.47*n(),R=Math.exp(-A*A*10);for(;w<p;){const I=w/p,F=d.getPointAt(I),H=d.getTangentAt(I),U=Te(w/.16)*Te((p-w)/.36),O=(.28+.72*U)*(.035+.021*Math.sin(6*w+1)+.012*Math.sin(15*w))*(A+.064*Math.sin(M*3.3+w*29)+(n()-.5)*.155)+.006*Math.sin(16*w+A*4),z=F.x-H.y*O,W=F.y+H.x*O,K=kr(z,W),rt=109+1.8*Math.sin(5*w+A),vt=kr(z+H.x*.001,W+H.y*.001).sub(K),Lt=.007+n()**1.5*.022,It=.63+.26*Math.cos(w*29+A*3.2)+.19*Math.cos(w*11.4+A*4.7),Wt=.5+.5*Math.cos(w*12+A*5),et=Te((.24+.62*R+.23*Wt)*S*(.68+.66*n())*h),nt=new ce(2248848).lerp(new ce(7780822),Math.min(1,et*1.24));nt.lerp(new ce(16775379),Te((et-.61)*2.25)),E.stroke(K.clone().multiplyScalar(rt),vt,K.clone().negate(),Lt*rt,(.0016+n()*.0044)*rt,nt,{course:[w,O,A,U],bend:(n()-.5)*.87,alpha:(.36+.59*n())*(1-A*A*.9)*U*Te(It+.27)}),w+=Lt*(.59+n()**1.74*1.38)+(It<.27?.019*n():0)}}e.add(E.tiles(65,{segments:2,time:i,flow:_,amount:t,depth:!1},-6))}s(-.331,.258,.121,1,[[-.245,.348],[-.113,.31],[.06,.201],[.164,.176],[.323,.23],[.584,.195],[.882,.42]],28,1),s(.237,.193,.077,-1,[[.33,.135],[.49,.248],[.65,.281],[.78,.367]],16,.74),s(-.994,.402,.215,-1,[[-.82,.25],[-.68,.239],[-.51,.33],[-.36,.49],[.11,.55]],26,.85),s(.968,.328,.188,1,[[1.16,.526],[1.53,.34],[1.65,.25],[1.98,.38]],28,.96),s(.056,.793,.244,-1,[[.24,.635],[.51,.831],[.8,.765],[1.37,.88]],27,1.04),s(-1.63,.665,.185,1,[[-1.37,.829],[-.97,.7],[-.61,.868],[-.31,.72],[.03,.67]],27,.93),s(.68,1.06,.208,1,[[.95,1.26],[1.23,1.16],[1.72,.87]],22,.94),s(2.801,.397,.194,-1,[[3.014,.261],[3.26,.307],[3.45,.424],[3.68,.366],[4.24,.264]],23,1.04),s(-2.582,.658,.211,1,[[-2.33,.744],[-2.03,.501],[-1.76,.447],[-1.46,.288]],22,.91),s(-2.015,.254,.129,-1,[[-1.88,.171],[-1.72,.206],[-1.42,.34]],16,.8),s(1.764,.643,.185,1,[[1.94,.694],[2.26,.48],[2.58,.511],[2.86,.687]],21,.95),s(3.19,1.006,.218,-1,[[3.44,.92],[3.81,1.071],[4.14,1.173]],21,.77)}function L_(i,t,e){const n=Ne(560),s=[[-.499,.245,.0075],[-.261,.157,.006],[-.151,.376,.011],[-.114,.206,.005],[.105,.315,.009],[.352,.335,.0225],[.51,.16,.006],[.58,.255,.006],[-.63,.159,.008],[-.78,.352,.009],[-1.128,.222,.02],[-1.46,.29,.01],[.816,.246,.013],[1.117,.332,.009],[1.47,.29,.018],[.269,.603,.017],[-.289,.626,.008],[-.51,.881,.02],[.584,.942,.011],[.1,1.11,.012],[-.163,.964,.006],[-.741,.65,.007],[.926,.613,.008]];for(let u=0;u<100;u++)s.push([(n()-.5)*5.6,.13+n()*1.29,.0016+n()**3*.006]);s.push([1.626,.452,.017],[1.95,.252,.009],[2.23,.71,.014],[2.38,.327,.021],[2.936,.589,.01],[3.066,.197,.015],[-3.03,.46,.022],[-2.74,.312,.009],[-2.286,.518,.018],[-1.86,.38,.011],[-1.62,.859,.015],[-2.954,.94,.011],[2.523,1.22,.017],[-.865,1.279,.011],[1.06,1.394,.011],[-2.4,1.475,.008],[2.47,.913,.007]);const r=new ea(new sn(2,2),new Se({depthWrite:!1,depthTest:!1,transparent:!0,defines:{BRUSH:i!=="geometry"},uniforms:{time:e},vertexShader:`uniform float time;varying vec2 beat;varying vec2 st;
  void main(){float key=float(gl_InstanceID)*1.618;
   beat=vec2(.5+.5*sin(key*13.),.919+.081*sin(time*(.23+.14*sin(key))+key*5.));
   st=position.xy*(3.6+.147*sin(.215*time+key*7.)); gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,fragmentShader:`uniform float time;varying vec2 beat;varying vec2 st;
  ${kn}
  void main(){
   float a=atan(st.y,st.x);
   float d=length(st)+.025*cos(a*11.)+.019*sin(a*7.);
   float k=smoothstep(.64,2.55,d);
   vec3 c=mix(vec3(1.,.899,.529),vec3(.434,.676,.792),k);
   float alpha=1.-smoothstep(.64,3.28,d);
   #ifdef BRUSH
    float mark=pigmentRow(vec2(a*4.7,d*8.3+.23*sin(a*5.)),time*(.19+.048*beat.x));
    c+=.18*mark;
    alpha+=.55*mark*smoothstep(.66,1.24,d)*(1.-smoothstep(2.,3.3,d));
   #endif
   c=mix(c,c*vec3(.78,1.,1.64),beat.x*beat.x*.67);gl_FragColor=vec4(c*beat.y,clamp(alpha*beat.y,0.,1.));
  }`}),s.length),o=new is,a=new Qe;s.forEach(([u,d,p],v)=>{const g=kr(u,d),m=new j(Math.cos(u),0,Math.sin(u)),y=new j().crossVectors(m,g);if(a.position.copy(g).multiplyScalar(154),a.lookAt(0,0,0),a.scale.setScalar(p*154*3.6),a.updateMatrix(),r.setMatrixAt(v,a.matrix),i==="shader")return;const x=p>.015?720:p>.005?210:25;for(let _=0;_<x;_++){const E=n()*Ee,M=n()*2.73,b=p*153,A=Math.cos(E),w=Math.sin(E),S=g.clone().multiplyScalar(153).addScaledVector(m,b*M*A).addScaledVector(y,b*M*w),R=M<.88?n()<.5?16776145:16766567:M<1.36?n()<.6?16772506:16101192:n()<.6?13821901:7913169,I=m.clone().multiplyScalar(-w).addScaledVector(y,A);o.stroke(S,I,g.clone().negate(),(.2+n()*.61)*b,(.058+n()*.127)*b,new ce(R),{bend:.26+n()*.48,alpha:(.55+n()*.42)*(1-Math.pow(M/2.73,1.3))})}}),r.renderOrder=-9,t.add(r),o.count&&t.add(o.tiles(91,{segments:2,time:e,halo:!0,depth:!1},-8));const c=[],l=Ne(874);for(let u=0;u<2700;u++)c.push(...kr((l()-.5)*Ee,l()*1.38).multiplyScalar(159).toArray());const f=new Me;f.setAttribute("position",new Jt(c,3));const h=new Ss(f,new bl({size:.19,transparent:!0,opacity:.65,color:16772538,depthWrite:!1}));h.renderOrder=-10,t.add(h)}function I_(i="hybrid"){const t={value:0},e={value:0},n={value:1},s={value:1},r={value:0},o={value:0},a={value:new j},c={value:0},l={value:0},f=new De,h=new De,u=new De,d=new De,p=new ne(new Zn(182,96,42),new Se({uniforms:{time:c,strength:s,drift:l,sunrise:r},side:Mn,depthWrite:!1,defines:{BARE:i==="geometry"},vertexShader:A_,fragmentShader:C_}));h.add(p),L_(i,h,c),i!=="shader"&&P_(c,n,u);const v=new ne(new Zn(73,96,32),new Se({side:Mn,transparent:!0,blending:jn,depthWrite:!1,uniforms:{time:t,hue:a,tide:o,glow:e},vertexShader:T_,fragmentShader:R_}));v.renderOrder=-3,d.add(v),f.add(h,u,d);const g=[[.133,.245,.613],[.055,.584,.543],[.139,.673,.392],[.492,.307,.714],[.557,.65,.764]].map(y=>new j(...y));function m(y){const x=y%160/32,_=Math.floor(x),E=x-_;return a.value.lerpVectors(g[_],g[(_+1)%5],E*E*(3-2*E))}return m(0),{mesh:f,far:h,hue:a,sunrise:r,tide:o,colour:m,time:t,ink:c,drift:l,aurora:e,amount:n,strength:s,update(y){h.position.copy(y),u.position.copy(y).multiplyScalar(.84),d.position.copy(y).multiplyScalar(.67),v.visible=e.value>.001}}}function oc(i){const t=Ne(746),e=new As;for(let r=0;r<i;r++){const o=r/i,a=r*2.39996+t()*.7,c=(.14+t()*.22)*(1-o*.53),l=new j(0,o*.88,0),f=Oe(a,c,.13+t()*.19).add(l),h=Oe(a+1.57,(.016+t()*.026)*Math.sqrt(82/i),0),u=new ce().setScalar(.35+t()*.78+o*.41);e.point(l.clone().sub(h),u.clone().multiplyScalar(.45)),e.point(l.clone().add(h),u);const d=e.point(f,u.clone().multiplyScalar(1.6));e.indices.push(d-2,d-1,d)}for(let r=0;r<4;r++)e.triangle(Oe(r*1.57,.125,.05),Oe((r+1)*1.57,.125,.05),new j(0,1,0),new ce(.31,.35,.28));const n=e.geometry(),s=[];for(let r=0;r<i+4;r++)s.push(-1,0,1,0,0,1);return n.setAttribute("uv",new Jt(s,2)),n}function D_(i,t,e){const{light:n,paint:s}=t,r=new is,o=Ne(6294),a=Ne(),c=new Qn,l=new Qn,f=new Qn,h=new Qn,u=new Qn,d=new Qn,p=new Qn,v=new Qn,g=[],m=[],y=[],x=new j(0,1,0),_=[2183494,1525820,2381129,3630412,2640188,2841427],E=()=>new ce(_[Math.floor(a()*_.length)]),M=X=>2.08*Math.max(0,1-X/6.12)**.81+.075;function b(X,ot,Gt,$t){const ie=ot.clone().sub(X),we=ie.length(),Ce=Math.hypot(X.x,X.z)>M(X.y)*.69;if(!Ce&&o()<.38||(c.put(X,new j(we*Gt,we,we*Gt),$t,new nn().setFromUnitVectors(x,ie.clone().normalize())),!Ce||o()<.63))return;const Fe=new j(X.x,.35,X.z).normalize(),Pe=new ce([4555897,7645359,3434616,7709578,2979178][Math.floor(o()*5)]);Pe.multiplyScalar(.44+.6*Math.max(0,Fe.dot(aa))+.24*o());const Je=X.clone().lerp(ot,.79).addScaledVector(Fe,.029);r.stroke(Je,ie,Fe,we*.7,.012+we*.055,Pe,{height:.004,bend:(o()-.5)*1.6})}function A(X,ot,Gt){const $t=new nn().setFromEuler(new bn(a()*.32-.16,ot,a()*.32-.16,"YXZ"));f.put(X,new j(Gt*(.63+a()*.46),Gt*(.22+a()*.27),Gt*1.14),new ce(10337233).multiplyScalar(.69+a()*.49),$t)}l.rod(new j,new j(0,6.04,0),.134,new ce(5322795));for(let X=0;X<20;X++){const ot=1.01+X*.255,Gt=Math.round(13-X*.35);for(let $t=0;$t<Gt;$t++){let ie=function(Le){return Oe(we,Ce*Le,Fe+Ce*(.145*Le**5-Ze*.61*Le)+.23*Le*ot/6)};const we=($t+a()*.36)*Ee/Gt+X*2.4,Ze=.18+a()*.42,Ce=M(ot-.23)*(.83+a()*.26),Fe=ot+(a()-.5)*.19,Pe=a()>.56,Je=Math.round(5+Ce*5);for(let Le=0;Le<Je;Le++){const en=(Le+a()*.45)/Je,C=ie(en),V=Math.min(.38,.12+Ce*.28)*(.75+.46*a());Le%3===0&&l.rod(ie(Le/Je),ie(Math.min(1,(Le+3)/Je)),.008+.024*(1-en),new ce(4469031)),b(C,C.clone().add(Oe(we,V*.65,V*(.3+a()*.6))),1,E());for(const $ of[-1,1]){const J=we+$*(.67+a()*.71),q=V*(1.38-.77*en),St=(a()-.39)*q*.79,Ct=C.clone().add(Oe(J,q,St));b(C,Ct,.94,E().multiplyScalar(.55+en*.42));for(let Bt=0;Bt<3;Bt++){const Rt=C.clone().lerp(Ct,.27+Bt*.22),ee=Rt.clone().add(Oe(J+(Bt%2?-.72:.65)*$,q*(.36+a()*.42),q*(a()*.65-.18)));b(Rt,ee,1.03,E())}if(Pe&&en>.36&&a()<.48)for(let Bt=0;Bt<4;Bt++){const Rt=C.clone().lerp(Ct,.16+Bt*.23);Rt.y+=q*(.36+a()*.1),A(Rt,J,q*(.54-Bt*.06))}}}const In=ie(1);if(m.push(In),b(ie(.83),In.clone().add(Oe(we,.09,.09)),1.1,E()),X<18&&($t+X*2)%3===0){const Le=(.077+a()*.056)*(1-X*.014),en=In.clone().add(Oe(we,.071,-Le-.058));X===0&&en.x<0&&en.z>0&&(en.y+=.117);const C=new ce([12790313,16166466,11867682,15587236,11413302][Math.floor(a()*5)]);h.put(en,new j(Le,Le*(1+a()**4*.45),Le),C);const V=h.items.at(-1).elements[5];u.put(en.clone().add(new j(0,V+.01,0)),new j(.031,.049,.031),new ce(16238201));const $=en.clone().add(new j(0,V+.049,0));g.push($),d.rod(In,$,.004,new ce(14003031))}}}for(const[X,ot,Gt]of[[-.18,2.35,12129577],[.055,3.298,15112504],[-.55,2.95,14005352],[.294,1.34,11084836]]){const $t=Oe(X,M(ot)+.39,ot);h.put($t,new j(.112,.123,.112),new ce(Gt)),u.put($t.clone().add(new j(0,.138,0)),new j(.03,.045,.03),new ce(16107385));const ie=$t.clone().add(new j(0,.179,0)),we=$t.clone().add(Oe(X,-.14,.26)),Ze=m.filter(Ce=>Ce.y>ie.y+.045&&Math.hypot(Ce.x,Ce.z)<Math.hypot($t.x,$t.z)).reduce((Ce,Fe)=>!Ce||Fe.distanceToSquared(we)<Ce.distanceToSquared(we)?Fe:Ce,void 0);if(Ze){ie.y=$t.y+.174;const Ce=ie.clone().add(new j(0,.145,0)),Fe=Ze.clone().lerp(Ce,.58).add(new j(-.029,.046,0));l.rod(Ze,Fe,.021,new ce(4469031)),l.rod(Fe,Ce,.014,new ce(5322795));for(let Pe=0;Pe<8;Pe++){const Je=Pe<3?Ze.clone().lerp(Fe,(Pe+1)/4):Fe.clone().lerp(Ce,(Pe-3)/4),In=new j(Pe%2?.72:-.91,.27+Math.sin(Pe*3.7)*.35,.58).normalize(),Le=.25-.015*Pe;c.put(Je,new j(Le,Le,Le),new ce(_[Pe%_.length]),new nn().setFromUnitVectors(x,In))}d.rod(ie,Ce,.006,new ce(14724446)),d.rod(Ce.clone().add(new j(-.012,-.012,0)),Ce.clone().add(new j(.012,.012,0)),.008,new ce(12355393))}else d.rod(ie,we,.004,new ce(14724446));g.push(ie)}let w;for(let X=0;X<=920;X++){const ot=X/920,Gt=ot*Ee*7.25-1.7,$t=.81+ot*4.97+.125*Math.sin(4*Gt+ot*7),ie=Oe(Gt,M($t)*1.04+.053*Math.sin(Gt*7),$t);w&&d.rod(w,ie,.007,new ce(9925186)),X%2===0&&p.put(ie,new j(.016,.016,.016),new ce(16760153)),X%4===0&&y.push(ie),w=ie}for(let X=0;X<235;X++){const ot=.77+a()*5.12;y.push(Oe(a()*Ee,M(ot)*(.66+a()*.42),ot))}for(const X of y){const ot=.015+a()*.016;v.put(X,new j(ot,ot*1.22,ot),new ce(16767875))}const S=new Map,R=X=>Math.floor(X.x*2)+Math.floor(X.y*2)*32+Math.floor(X.z*2)*1024;for(const X of y){const ot=R(X);S.has(ot)||S.set(ot,[]),S.get(ot).push(X)}const I=[];for(let X=-1;X<=1;X++)for(let ot=-1;ot<=1;ot++)for(let Gt=-1;Gt<=1;Gt++)I.push(X*1024+ot*32+Gt);function F(X){const ot=new Float32Array(X.items.length),Gt=new j;return X.items.forEach(($t,ie)=>{Gt.set(0,.42,0).applyMatrix4($t);let we=0;const Ze=R(Gt);for(const Ce of I){const Fe=S.get(Ze+Ce);if(Fe)for(const Pe of Fe){const Je=Gt.distanceToSquared(Pe);Je<.22&&(we+=.021/(Je+.009)-.09)}}ot[ie]=Math.min(1.6,we)*(.82-.53*Te((Gt.y-2.35)/3.2))}),new cr(ot,1)}const H=F(c),U=[oc(9),oc(15),oc(46)];for(const X of U)X.setAttribute("warmth",H);const k=c.mesh(U[1],new Se({side:Ge,uniforms:t,vertexColors:!0,vertexShader:`attribute float warmth;uniform float light,paint,aurora;uniform vec3 hue;
   varying vec3 c;varying vec2 st;
   void main(){
    st=uv;
    vec4 local=instanceMatrix*vec4(position,1.);
    vec3 n=normalize(mat3(instanceMatrix)*normal);
    float facing=max(0.,dot(n,vec3(.71,.64,-.29)));
    float rim=abs(dot(n,vec3(-.551,.32,.44)));
    float growth=.45+uv.y*.68;
    vec3 needle=instanceColor*color*(vec3(.67,.87,1.02)+vec3(.51,.79,1.34)*facing+rim*.5);
    vec3 pine=mix(vec3(.008,.019,.057),vec3(.058,.218,.24),clamp(.48*color.g+.21*rim+.25*facing,0.,1.));
    float deep=smoothstep(.16,1.,length(local.xz)/max(.18,2.19-local.y*.33));
    c=mix(needle,pine*.61,paint*.57)*growth*(.44+.56*deep);
    c+=hue*.036*aurora*growth;
    c+=light*warmth*vec3(.361,.135,.021)*(.193+needle.g*2.18);
    gl_Position=projectionMatrix*modelViewMatrix*local;
   }`,fragmentShader:`varying vec3 c;varying vec2 st;uniform float paint;
   void main(){
    float raised=1.-abs(st.x);
    float strand=.76+.26*raised+.09*sin(st.x*13.+st.y);
    gl_FragColor=vec4(c*mix(1.,strand,paint),1.);
    #include <colorspace_fragment>
   }`})),O={value:0},z=r.batch({amount:O,segments:2});z.renderOrder=3,i.add(k,z);const W=new ei(1,0),K=new ei(1,1),rt=K.attributes.position;for(let X=0;X<rt.count;X++){const ot=new j().fromBufferAttribute(rt,X);ot.multiplyScalar(1+.12*Math.sin(9*ot.x+3*ot.y)*Math.sin(7*ot.z)),rt.setXYZ(X,ot.x,ot.y,ot.z)}const vt=F(f);K.setAttribute("warmth",vt),W.setAttribute("warmth",vt);const Lt=new Ni;Lt.onBeforeCompile=X=>{Object.assign(X.uniforms,t),X.vertexShader=`attribute float warmth;varying float heat;varying vec3 offset;
`+X.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
heat=warmth;offset=position;`),X.fragmentShader=`varying float heat;varying vec3 offset;uniform float light,paint,aurora;uniform vec3 hue;
`+X.fragmentShader.replace("#include <opaque_fragment>",`
   outgoingLight*=vec3(.84,.88,1.)+hue*.23*aurora+.067*paint*sin(22.*offset.z+6.*offset.x+offset.y*4.);
   outgoingLight+=heat*light*vec3(.623,.262,.067);
   #include <opaque_fragment>`)};const It=f.mesh(W,Lt);i.add(It);const Wt=new Nn({metalness:.58,roughness:.29}),et=new Nn({metalness:.62,roughness:.21});et.onBeforeCompile=X=>{X.uniforms.lit=n,X.uniforms.scenery={value:e},X.uniforms.polarWash=t.aurora,X.uniforms.hue=t.hue,X.fragmentShader=`uniform float lit,polarWash;uniform vec3 hue;uniform samplerCube scenery;
`+X.fragmentShader.replace("#include <opaque_fragment>",`
  vec3 v=normalize(vViewPosition);
  vec3 dir=reflect(-v,normal);
  float fres=pow(1.-max(0.,dot(v,normal)),3.);
  vec3 ray=inverseTransformDirection(dir,viewMatrix);
  vec3 land=textureCube(scenery,ray).rgb;
  vec3 reflected=land*mix(vec3(.77),hue*1.44+.32,polarWash*.58);
  outgoingLight+=diffuseColor.rgb*(.062+.72*reflected)+(.092+fres*.59)*reflected;
  outgoingLight+=vec3(.59,.72,1.)*.69*smoothstep(.936,.999,dot(ray,normalize(vec3(.42,.79,.36))));
  float glint=pow(max(0.,cos(dir.x*14.)),16.)*exp(-abs(dir.y-.3*sin(dir.x*3.))*22.);
  outgoingLight+=lit*vec3(1.,.59,.15)*(glint*1.5+.012);
  #include <opaque_fragment>`)};const nt=h.mesh(new Zn(1,26,18),et),dt=h.items.map(X=>new j().setFromMatrixPosition(X)),bt=dt.length-4;nt.count=bt;const Dt=new Sn;Dt.put(new Fn(.82,1,1,16),hn),Dt.put(new qn(.91,.086,5,16).rotateX(Math.PI/2),pn,0,.31),Dt.put(new qn(.545,.091,6,16).scale(1,.72,1),hn,0,.864);const oe=u.mesh(Dt.mesh().geometry,new Nn({vertexColors:!0,roughness:.27,metalness:.54}));oe.count=bt;const ve=new Se({uniforms:{scenery:{value:e},lit:n,hue:t.hue},transparent:!0,depthWrite:!1,vertexShader:`varying vec3 N,P;void main(){
   N=normalize(normalMatrix*normal);vec4 eye=modelViewMatrix*vec4(position,1.);
   P=eye.xyz;gl_Position=projectionMatrix*eye;}`,fragmentShader:`uniform samplerCube scenery;uniform float lit;uniform vec3 hue;varying vec3 N,P;
   void main(){
    vec3 n=normalize(N),v=normalize(-P),r=reflect(-v,n);
    vec3 sky=textureCube(scenery,r*mat3(viewMatrix)).rgb;
    float dotV=clamp(dot(v,n),0.,1.),rim=pow(1.-dotV,2.6);
    float ling=pow(max(0.,dot(r,normalize(vec3(-.48,.69,.53)))),68.);
    float glint=pow(max(0.,dot(r,normalize(vec3(-.5,.77,.36)))),360.);
    float arc=exp(-pow(abs(dotV-.39)*32.,2.))*smoothstep(.3,.74,n.y-.45*n.x);
    float edge=exp(-pow(abs(dotV-.24)*65.,2.));
    float pool=smoothstep(.4,.9,-n.y);
    vec3 silver=mix(vec3(.48,.61,.86),vec3(.97,.69,.31),pool*.82);
    vec3 light=sky*(1.13+.43*lit)+hue*.086+silver*(.095+rim)+
     vec3(.96,.96,1.)*(.41*ling+glint+.67*arc+.51*edge)+vec3(.52,.25,.038)*pool*lit;
    float a=.11+.2*max(sky.r,sky.b)+.84*rim+.29*edge+.34*arc+.38*ling+.53*glint+.087*pool;
    gl_FragColor=vec4(light,clamp(a,0.,1.));
    #include <colorspace_fragment>
   }`}),D=new Zn(.12,44,28),ut=new Sn;ut.put(new qn(.089,.0017,6,42).rotateX(Math.PI/2),hn,0,-.081),ut.oval(15267327,0,-.085,0,.082,.021,.082),ut.put(new Fn(.026,.032,.027,24),11428649,0,.128);for(const X of[.116,.14])ut.put(new qn(X>.13?.026:.032,.0021,6,28).rotateX(1.57),hn,0,X);for(let X=0;X<16;X++){const ot=X*Ee/16;ut.put(new fr(.004).scale(1,3.6,1),X%2?hn:pn,.029*Math.cos(ot),.125,.029*Math.sin(ot))}ut.put(new qn(.016,.0025,7,28),hn,0,.159);const at=ut.mesh(),st=dt.slice(bt).map((X,ot)=>{const Gt=new De,$t=new ne(D,ve);Gt.position.copy(X),$t.renderOrder=2;const ie=ot===3&&uf?Tf():Jo([0,4,6,5][ot]);return ie.scale.setScalar(.386),ie.position.y=.009,ot===3&&ie.rotation.set(-.09,-.27,.09),Gt.add($t,at.clone(),ie),i.add(Gt),{anchor:Gt,inset:ie}}),Z=[3,1,2],wt=Z.map((X,ot)=>{const{anchor:Gt}=st[X],$t=ot===0?st[3].inset:st[3].inset.clone();return ot&&($t.visible=!1,$t.rotation.z=ot===1?.098:-.108,Gt.add($t)),$t});let ht=0;function Et(X){ht=X;for(let ot=1;ot<Z.length;ot++)wt[ot].visible=X>ot,st[Z[ot]].inset.visible=X<=ot}function se(X){const ot=Z.indexOf(X-bt);return ot<ht?ot:-1}const Yt=Z.map(X=>dt[bt+X]),P=new _e,T=new _e,G=new ce,tt=new ce(16763760);function ft(X,ot){const{x:Gt,y:$t}=g[X],ie=Math.cos(ot),we=Math.sin(ot);return P.makeRotationZ(ot).setPosition(Gt-ie*Gt+we*$t,$t-we*Gt-ie*$t,0)}function Q(X,ot){const{anchor:Gt}=st[X-bt];Gt.position.copy(dt[X]).applyMatrix4(ft(X,ot)),Gt.rotation.z=ot}function Pt(X,ot){const Gt=ot.position.length();for(let $t=0;$t<4;$t++){if(bt+$t===he)continue;const ie=(1-Xt.smoothstep(Gt,4,8))*.031*Math.sin(X*1.18+$t*1.71);Q(bt+$t,ie)}}function gt(X){const{inset:ot}=st[0];ot.userData.decor!==X&&(ot.userData.decor=X,ot.traverse(Gt=>{Gt instanceof ne&&Gt.geometry.dispose()}),ot.clear(),ot.add(Jo(X)))}i.add(l.mesh(new Fn(.36,1,1,5,1,!0),new Nn({roughness:.96})),d.mesh(new Fn(1,1,1,3,1,!0),new Ni),nt,oe,p.mesh(new ei(1,0),Wt));const Nt=new Nn({emissive:16759890,roughness:.42}),Ut=new ei(1,0),pt=new ei(1,1),Tt=v.mesh(Ut,Nt);i.add(Tt);const Ft=new As,Vt=new j(0,6.37,0);function At(X){const ot=X*Ee/10,Gt=X%2?.137:.32;return Vt.clone().add(new j(Gt*Math.sin(ot),Gt*Math.cos(ot),0))}for(let X=0;X<10;X++)for(const ot of[-.098,.098])Ft.triangle(At(X),At(X+1),Vt.clone().add(new j(0,0,ot)),new ce(X%2?16624693:16774839));const Kt=new Nn({vertexColors:!0,emissive:16757044,metalness:.46,side:Ge}),B=new ne(Ft.geometry().translate(0,-6.37,0),Kt);B.position.copy(Vt),i.add(B);const Mt={value:-10},yt={value:8};Nt.onBeforeCompile=X=>{X.uniforms.wave=Mt,X.uniforms.rise=yt,X.vertexShader=`varying float cord;
`+X.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
cord=instanceMatrix[3].y;`),X.fragmentShader=`uniform float wave,rise;varying float cord;
`+X.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance*=smoothstep(cord-.41,cord+.24,rise)*(1.+3.*exp(-abs(wave-cord)*2.)+.64*exp(-abs(rise-cord)*3.));diffuseColor.rgb*=.16+.84*smoothstep(cord-.41,cord+.24,rise);`)};const kt=document.createElement("canvas");kt.width=kt.height=96;const _t=kt.getContext("2d"),lt=_t.createRadialGradient(48,48,0,48,48,48);["#ffe4a7ed","#ffac3f8a","#ff881835","#ff720f0c","#ff730000"].forEach((X,ot)=>lt.addColorStop([0,.12,.31,.65,1][ot],X)),_t.fillStyle=lt,_t.fillRect(0,0,96,96);const xt=new si({map:new fp(kt),transparent:!0,blending:jn,depthWrite:!1}),zt=new Qn;for(const X of y){const ot=.27+a()*.18;zt.put(X.clone().add(new j(0,0,.026)),new j(ot,ot,1),new ce)}zt.put(Vt.clone().add(new j(0,0,.11)),new j(1.48,1.48,1),new ce),xt.onBeforeCompile=X=>{X.uniforms.rise=yt,X.vertexShader=`uniform float rise;
`+X.vertexShader.replace("#include <project_vertex>",`
   vec4 mvPosition=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);
   float h=instanceMatrix[3].y;
   mvPosition.xy+=position.xy*instanceMatrix[0][0]*smoothstep(h-.32,h+.29,rise);
   mvPosition.z+=.02;
   gl_Position=projectionMatrix*mvPosition;`)},i.add(zt.mesh(new sn,xt));const re=new Sn;for(let X=0;X<6;X++){const ot=X*2.4,Gt=.37+.041*X;re.star(16770721,Gt*Math.cos(ot),Gt*Math.sin(ot),0,.018+.012*(X%3),4)}const te=re.mesh(new si({vertexColors:!0,transparent:!0,depthWrite:!1}));i.add(te);let he=-1;function Ae(X,ot){if(ot=Number.isFinite(ot)?Te(ot):1,(ot>=1||X>=g.length)&&(X=-1),he>=0&&he!==X){if(he>=bt){const $t=st[he-bt].anchor;$t.position.copy(dt[he]),$t.rotation.z=0}else nt.setMatrixAt(he,h.items[he]),nt.setColorAt(he,h.colors[he]),nt.instanceMatrix.needsUpdate=!0,nt.instanceColor.needsUpdate=!0;he<bt&&(oe.setMatrixAt(he,u.items[he]),oe.instanceMatrix.needsUpdate=!0)}if(he=X,B.rotation.y=X===-2?Ee*ot:0,B.scale.setScalar(X===-2?1+.24*Math.sin(ot*Math.PI):1),X<0)return;const Gt=.194*Math.sin(ot*Ee*2.05)*Math.sin(Math.PI*ot)**.57*(1-.61*ot);if(X>=bt){Q(X,Gt);return}ft(X,Gt),oe.setMatrixAt(X,T.multiplyMatrices(P,u.items[X])),oe.instanceMatrix.needsUpdate=!0,nt.setMatrixAt(X,T.multiplyMatrices(P,h.items[X])),nt.setColorAt(X,G.copy(h.colors[X]).lerp(tt,.63*Math.sin(ot*Math.PI))),nt.instanceMatrix.needsUpdate=!0,nt.instanceColor.needsUpdate=!0}function Jn(X){const ot=g[X],Gt=dt[X],$t=ot.clone();if(X>=bt){const ie=st[X-bt].anchor;$t.sub(Gt).applyEuler(ie.rotation).add(ie.position)}else $t.applyMatrix4(h.items[X].clone().invert()),nt.getMatrixAt(X,T),$t.applyMatrix4(T);return $t.distanceTo(ot)}function ue(X){k.geometry=U[X],z.visible=s.value>.01,Tt.geometry=X===2?pt:Ut,It.geometry=X===2?K:W,O.value=s.value*(X===2?.58:.92),xt.opacity=n.value*.88,Nt.emissiveIntensity=n.value*3.9;const ot=Xt.smoothstep(yt.value,6.07,6.72);if(Kt.emissiveIntensity=.012+n.value*ot*.63,Kt.color.setScalar(.31+.69*ot),te.visible=yt.value>6.13&&yt.value<7.96,te.visible){const Gt=(yt.value-6.13)/1.83;te.position.set(0,6.37+Gt*.33,.086),te.scale.setScalar(.91+.59*Gt),te.material.opacity=.84*Math.sin(Math.PI*Gt)}et.emissive.setRGB(.016,.001,6e-4).multiplyScalar(n.value)}return{beacons:dt,sway:Ae,ornamentError:Jn,wave:Mt,rise:yt,update:ue,personalise:gt,first:bt,shine:Et,drift:Pt,memorySlot:se,memoryCenters:Yt,get memoryCount(){return ht}}}const yu=new URLSearchParams(location.search);function Lf(i){const t=Math.min(i.getParameter(i.MAX_TEXTURE_SIZE),i.getParameter(i.MAX_RENDERBUFFER_SIZE)),e=i.getParameter(i.MAX_SAMPLES),n=navigator.hardwareConcurrency||4,s=n<=3||t<4096||e<2;let r=yu.get("quality")==="low"?"low":yu.get("quality")==="high"?"high":"auto";return{get tier(){return r},get budget(){return r==="low"||r==="auto"&&s},ceiling:t,samples:e,threads:n,change(){r=r==="auto"?"low":r==="low"?"high":"auto"}}}function ac(i){document.getElementById("broadcastLink");const t=document.getElementById("mail"),e=document.getElementById("broadcastLink");document.body.className="fallback",document.body.innerHTML='<main><div class="language" role="group" aria-label="中文 / English"></div><h1>Christmas <i>Nocturne</i></h1><p></p><div>冬夜之灵　·　L</div><p id="fallbackText"></p><div id="pictures"></div></main>',gf();const n=ol(location.hash);if(n.has("message")?document.querySelector("main p").textContent=[n.get("to")?.slice(0,24),n.get("message")?.slice(0,96)||"愿每一盏灯，都照亮回家的路。",n.get("from")?.slice(0,24)].filter(Boolean).join("　"):yn(document.querySelector("main p"),"愿每一盏灯，都照亮回家的路。"),yn(document.getElementById("fallbackText"),i+" · 静态画廊"),t&&e&&document.querySelector('meta[name="winter-mail"]')){document.body.append(t),document.querySelector("main").append(e);const r=Rf(()=>{},()=>{},()=>{});e.onclick=()=>{r.receive()}}const s=[["广场","winter"],["小径","path"],["木屋","cabin"]];try{const r=JSON.parse(localStorage.getItem("winter.preview.L.stockings.v1")??"[]");Array.isArray(r)&&[0,1,2,3,4].every(o=>r.includes(o))&&s.push(["归鸟","wing"])}catch{}for(const[r,o]of[...s,["重试三维",""]]){const a=document.createElement("button");yn(a,r),a.onclick=()=>{if(!o){location.replace(kl("low"));return}document.body.style.backgroundImage="url(/p8c1-preview/"+o+".jpg)"},document.getElementById("pictures").append(a)}}function U_(i,t){let e=0;const n=document.getElementById("loading");t.addEventListener("webglcontextlost",s=>{s.preventDefault(),n.hidden=!1,yn(n,"正在恢复画面…"),e=window.setTimeout(()=>{i.isContextLost()&&location.replace(kl("light"))},6500)}),t.addEventListener("webglcontextrestored",()=>{clearTimeout(e),n.hidden=!0})}function N_(i,t){const e=pi(new N(i.x,0,i.z)),n=pi(new N(t.x,0,t.z));return $s(e,n,!0)}function F_(i,t,e){const n=Ne(1723+t),s=new N,r=i.reduce((c,l,f)=>c+(f?l.distanceTo(i[f-1]):0),0);let o=0,a=.12;for(let c=1;c<i.length;c++){const l=i[c-1],f=i[c],h=l.distanceTo(f);for(;a<o+h;a+=.33+n()*.32){const u=(a-o)/h;for(let d=0;d<3;d++){const p=l.x+(f.x-l.x)*u,v=l.z+(f.z-l.z)*u,g=d?(n()-.5)*.4:0,m=d?(n()-.5)*.4:0;if(pi(s.set(p+g,0,v+m)),(s.x-p-g)**2+(s.z-v-m)**2>1e-9)continue;const y=.14+n()**3*.27+.14*Math.sin(a*1.8)**2+.28*Math.max(0,1-(r-a)/1.5);e(s.x,We(s.x,s.z)+y,s.z,d===0?.85+n()*.15:n()*.66,a)}}o+=h}}class k_{constructor(t){this.paint=t}paint;id=-1;path=[];origin=new N;elapsed=0;walked=0;facing=0;vertex=1;distance=0;checked=new N;sample=0;replans=0;maxPlanMs=0;start(t,e,n){const s=performance.now(),r=N_(e,n);return!r.length&&t===this.id?(this.elapsed=0,!1):(t===this.id&&this.replans++,this.path=r,this.sample=this.elapsed=this.walked=this.distance=0,this.origin.set(e.x,0,e.z),this.checked.copy(this.origin),this.vertex=1,this.id=this.path.length?t:-1,this.paint(this.path,this.id),this.maxPlanMs=Math.max(this.maxPlanMs,performance.now()-s),this.id>=0)}cancel(){this.id!==-1&&(this.id=-1,this.path=[],this.paint([],this.id))}tick(t,e,n){if(this.id<0)return-1;const s=this.path[this.path.length-1],r=this.id;if(Math.hypot(e.x-s.x,e.z-s.z)<(r===16?1.3:r===7||r===15?.57:.71))return this.cancel(),r;this.elapsed+=t,this.origin.set(e.x,0,e.z);let a=this.path[this.vertex-1],c=this.path[this.vertex];c!==s&&this.origin.distanceTo(c)<.8&&Yr(this.origin,this.path[this.vertex+1])&&(this.distance+=a.distanceTo(c),a=c,c=this.path[++this.vertex]);const l=c.x-a.x,f=c.z-a.z,h=Math.hypot(l,f),u=Math.min(1,Math.max(0,((e.x-a.x)*l+(e.z-a.z)*f)/(h*h||1)));this.walked=this.distance+h*u;const d=Math.atan2(e.x-c.x,e.z-c.z)-n;return this.facing=Math.atan2(Math.sin(d),Math.cos(d)),this.sample+=t,this.sample>=.2&&this.elapsed>.82&&this.origin.distanceToSquared(this.checked)>.04&&(this.sample=0,this.checked.copy(this.origin),(Math.hypot(e.x-a.x-u*l,e.z-a.z-u*f)>1.65||!Yr(this.origin,c))&&this.start(r,e,s)),-1}}const ul=`
 uniform sampler2D sceneDepth;
 bool hidden(){
  float d=texelFetch(sceneDepth,ivec2(gl_FragCoord.xy),0).r;
  return gl_FragCoord.z>d+.000002;
 }`;function z_(i,t){const n=[],s=[],r=Ne(427);for(const f of t)for(let h=0;h<16;h++)n.push(...f.toArray()),s.push(h*2.4,r(),r());const o=new Me;o.setAttribute("position",new Jt(n,3)),o.setAttribute("grain",new Jt(s,3));const a={value:0},c={value:0},l=new Ss(o,new Se({transparent:!0,blending:jn,depthWrite:!1,depthTest:!1,uniforms:{time:a,size:c,sceneDepth:{value:i}},vertexShader:`attribute vec3 grain;uniform float time,size;varying float opacity;
  void main(){
   float a=grain.x+.16*time+grain.z*.14*sin(time*.74+grain.x);
   float r=.15+.054*grain.z;
   vec3 p=position+vec3(r*cos(a),(.26*grain.y-.13)+.054*sin(1.8*a+grain.y*6.+time*.23),r*sin(a)*.61);
   vec4 q=modelViewMatrix*vec4(p,1.);
   float d=length(q.xyz);
   float near=1.-smoothstep(1.5,5.8,d);
   float sw=.54+.45*sin(grain.x+time*(1.13+.42*grain.z));
   opacity=(.46+.54*near)*(.42+.57*sw)*(1.-smoothstep(7.,15.,d));
   gl_PointSize=clamp((.031+.047*grain.y)*size/max(.3,-q.z),3.,44.);
   gl_Position=projectionMatrix*q;
  }`,fragmentShader:ul+`varying float opacity;
   void main(){
    if(opacity<.01||hidden())discard;
    vec2 p=gl_PointCoord-.5;
    float d=dot(p,p);
    float light=.29*exp(-19.*d)+1.5*exp(-177.*d);
    gl_FragColor=vec4(1.,.707,.284,light*opacity);
   }`}));return l.renderOrder=10,l.visible=!1,l.frustumCulled=!1,{mesh:l,update(f,h,u,d){l.visible=d>0&&f.position.length()<16,l.visible&&(o.setDrawRange(0,Math.min(3,d)*16),c.value=h*f.zoom/(2*Math.tan(f.fov*Math.PI/360)),a.value=u)}}}function O_(i,t){const e={value:1},n={value:0},s={value:0},r={value:1},o={value:i},a=Ne(679),c=new Me,l=[],f=[],h=12400;for(let F=0;F<h;F++)F%3===0?l.push((a()-.5)*30,a()*16,a()*36-6):l.push((a()-.5)*55,a()*16,a()*61-18),f.push(a(),a(),a());c.setAttribute("position",new Jt(l,3)),c.setAttribute("grain",new Jt(f,3));const u=new Se({uniforms:{time:s,size:r,sceneDepth:o,flakes:e,morning:n},transparent:!0,depthWrite:!1,depthTest:!1,vertexShader:`attribute vec3 grain;uniform float time,size,flakes,morning;varying float alpha,rim;
  void main(){
   vec3 p=position;
   float k=grain.x*.68+grain.y*.32;
   float speed=.22+k*.55;
   float phase=grain.y*19.+grain.z*3.;
   float h=mod(p.y-speed*time,16.);
   p.y=h-.9;
   p.x+=.165*(16.-h)+.48*sin(phase+.53*time)+.57*cos(p.z*.22+time*.23);
   p.z+=.59*cos(phase+.37*time)+.29*sin(p.x*.54+time*.17);
   vec4 eye=modelViewMatrix*vec4(p,1.);
   float d=max(.01,-eye.z);
   float nearMix=1.-smoothstep(.62,3.7,d);
   float farMix=smoothstep(7.,19.,d);
   float drift=.69+.27*sin(phase*.83+p.x*.19+time*.09);
   alpha=(.49+.47*k)*drift*smoothstep(.29,1.13,d)*(1.-smoothstep(17.,26.,d))
       *smoothstep(0.,.9,h)*(1.-smoothstep(14.5,16.,h))*(1.-.53*farMix);
   gl_Position=projectionMatrix*eye;
   float px=(.006+.022*grain.z*grain.z)*size/d;
   gl_PointSize=clamp(px+farMix*.81,1.22,6.+6.*nearMix);
   alpha*=flakes*smoothstep(.15,1.5,px+farMix);rim=morning*smoothstep(-1.,2.,p.y)*(1.-smoothstep(1.,6.,abs(p.x-.38*p.z+4.)));
  }`,fragmentShader:ul+`
   varying float alpha,rim;
   void main(){
    if(alpha<.01||hidden())discard;
    vec2 q=gl_PointCoord-.5;
    gl_FragColor=vec4(mix(vec3(.892,.927,1.),vec3(1.,.811,.473),rim),alpha*(1.-smoothstep(.025,.25,dot(q,q))));
   }`}),d=new Ss(c,u);d.frustumCulled=!1,d.renderOrder=12;const p=new Me,v=new Float32Array(768*3),g=new Float32Array(768),m=new Float32Array(768),y={value:0},x={value:0},_={value:1},E={value:0};p.setAttribute("offsetM",new un(m,1)),p.setAttribute("position",new un(v,3)),p.setAttribute("seed",new un(g,1));const M=new Ss(p,new Se({uniforms:{sceneDepth:o,time:s,hue:t,size:r,alpha:y,walked:x,mixPath:_,oldWalk:E},transparent:!0,depthTest:!1,depthWrite:!1,blending:jn,vertexShader:`attribute float seed,offsetM;uniform float time,size,alpha,walked,mixPath,oldWalk;varying float a;
  void main(){
   vec3 p=position;
   bool prior=offsetM<=-2.;
   float along=prior?-offsetM-2.:offsetM;
   float gust=sin(time*.63+seed*96.);
   float tide=pow(.5+.5*cos(1.34*along-time*1.75),3.);
   p.y+=.028*gust+.054*tide;
   vec4 v=modelViewMatrix*vec4(p,1.);
   float d=length(v.xyz);
   a=(.59+seed*.41+.115*gust)*(1.-smoothstep(7.,13.,d))*smoothstep(.62,1.74,d);
   gl_Position=projectionMatrix*v;
   float stepM=prior?oldWalk:walked;
   if(along>=0.)a*=alpha*(.69+.72*tide)*(prior?1.-mixPath:mixPath)*smoothstep(stepM-1.,stepM+.6,along);
   gl_PointSize=clamp((.078+seed*.116)*size/max(.1,-v.z),3.,36.);
  }`,fragmentShader:ul+`
   uniform vec3 hue;varying float a;
   void main(){
    if(a<.01||hidden())discard;
    float d=length(gl_PointCoord-.5);
    vec3 gold=mix(vec3(1.,.648,.2),hue,.18);
    gl_FragColor=vec4(gold,a*(1.16*exp(-150.*d*d)+.43*exp(-15.*d*d)));
   }`}));M.renderOrder=11,M.frustumCulled=!1,M.visible=!1;let b=0,A=0,w=[];const S=(F,H,U=!1)=>{const k=U&&y.value>.02?A-b:0;if(k>0){v.copyWithin(384*3,b*3,A*3),g.copyWithin(384,b,A);for(let W=0;W<k;W++)m[384+W]=-2-m[b+W];E.value=x.value}_.value=k>0?0:1;let O=0;const z=Ne(813);w.length&&Cs.forEach((W,K)=>{if(!w.includes(K))for(let rt=0;rt<8;rt++){const vt=rt*2.4+K;v.set([W.x+Math.sin(vt)*.286,W.y-.42+rt*.081,W.z+.12+.13*Math.cos(vt)],3*O),m[O]=-1,g[O++]=.55+.41*z()}}),b=O,F_(F,H,(W,K,rt,vt,Lt)=>{O>=384||(v.set([W,K,rt],3*O),m[O]=Lt,g[O++]=vt)}),A=O,k>0&&(v.copyWithin(O*3,384*3,(384+k)*3),m.copyWithin(O,384,384+k),g.copyWithin(O,384,384+k)),p.setDrawRange(0,O+k);for(const W of Object.values(p.attributes))W.needsUpdate=!0;M.visible=O+k>0},R=new k_((F,H)=>{H>=0&&S(F,H,!0)});function I(F){w=F,S(R.path,R.id)}return{flakes:e,morning:n,mesh:d,trail:M,guide:I,way:R,time:s,configure(F,H,U,k,O){x.value=R.walked,_.value<1&&(_.value=O?1:Math.min(1,_.value+k/.54),_.value===1&&p.setDrawRange(0,A));const z=R.id>=0?1:0;y.value=O?z:Xt.damp(y.value,z,3.5,k),z===0&&y.value<.01&&(p.setDrawRange(0,b),M.visible=b>0),r.value=F*H.zoom/(2*Math.tan(H.fov*Math.PI/360)),c.setDrawRange(0,U?4900:h)}}}function cc(i,t,e){const n=new Nn({color:i,roughness:t?.34:.79,metalness:t?.38:.06,side:Ge});return n.customProgramCacheKey=()=>t?"woven":"paper",n.onBeforeCompile=s=>{s.uniforms.art=e,s.vertexShader=`varying vec3 paper;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
paper=position;`),s.fragmentShader=`varying vec3 paper;uniform float art;
`+kn+s.fragmentShader.replace("#include <color_fragment>",`
   #include <color_fragment>
   vec2 plane=paper.xy+paper.z*vec2(.79,.62);
   float tooth=filbert(plane*vec2(23.,81.));
   float weave=cos(plane.y*680.)*cos(plane.x*390.)*(1.-smoothstep(.002,.012,fwidth(plane.x)));
   diffuseColor.rgb*=1.+.103*weave+.49*tooth*art;
   ${t?"diffuseColor.rgb*=.93+.13*sin(plane.x*164.);":`
    vec2 st=plane*9.;
    st.x+=.5*mod(floor(st.y),2.);
    vec2 cell=abs(fract(st)-.5);
    float foil=1.-smoothstep(.042,.095,pow(sqrt(cell.x)+sqrt(cell.y),2.)*.44);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.91,.56,.22),.46*foil);`}
  `)},n}function B_(i,t){const e=[];for(const[s,r,o,a,c,l]of Fl){let f=function(w,S,R,I,F,H,U){w.push(new Kr(S,R,I,1,.004).translate(F,H,U))};const h=new De;h.position.set(s,-.021,r),h.rotation.y=c,i.add(h);const u=cc(l,!1,t),d=cc(s===-.28?9971505:16761698,!0,t),p=[],v=[],g=[],m=[],y=[],x=o*.82,_=.027,E=a*.934;f(g,o,.044,x,0,.022,0),f(y,o-_*2,.016,x-_*2,0,.052,0),f(p,o+.054,.033,x+.054,0,a+.014,0);for(const w of[-1,1])f(g,o,E,_,0,E/2,w*(x-_)/2),f(g,_,E,x-2*_,w*(o-_)/2,E/2,0),f(y,o-2*_,E-.07,.004,0,E/2+.03,w*(x/2-_)),f(y,.004,E-.07,x-_*2,w*(o/2-_),E/2+.03,0),f(m,o*.135,E,.009,0,E/2,w*(x/2+.002)),f(m,.009,E,o*.135,w*(o/2+.002),E/2,0),f(p,o+.054,a*.17,.018,0,a*.917,w*(x/2+.018)),f(p,.018,a*.17,x+.018,w*(o/2+.018),a*.917,0),f(v,o*.135,a*.17,.009,0,a*.917,w*(x/2+.029)),f(v,.009,a*.17,o*.135,w*(o/2+.029),a*.917,0);f(v,o+.059,.009,o*.135,0,a+.033,0),f(v,o*.135,.009,x+.059,0,a+.034,0);for(const w of[-1,1])for(const S of[!0,!1]){const R=new xi((S?[[0,0,0],[.18,.16,-.03],[.282,.137,.025],[.235,.041,.084],[0,0,0]]:[[0,.01,0],[.112,.049,.16],[.18,.008,.32],[.209,0,.417],[.234,-.162,.479]]).map(([H,U,k])=>new j(H*w*o,a+.044+U*o,k*o))),I=new sn(1,1,4,24),F=I.attributes.position;for(let H=0;H<F.count;H++){const U=Math.floor(H/5)/24,k=H%5/4-.5,O=R.getPoint(U),z=S?new j(.024,.43*Math.sin(U*5),1):new j(1,.032,.06);O.addScaledVector(z,o*k*.11),O.y+=.009*Math.sin(k*Math.PI*2),!S&&U===1&&(O.y+=(.5-Math.abs(k))*.06),F.setXYZ(H,O.x,O.y,O.z)}I.computeVertexNormals(),v.push(I.toNonIndexed())}f(v,.105,.078,.096,0,a+.064,0),h.add(new ne(_s(g),u),new ne(_s(m),d),new ne(_s(y),cc(12554088,!1,t)));const M=new De,b=new De;b.add(new ne(_s(p),u),new ne(_s(v),d)),b.position.set(0,-a,x/2),M.add(b);const A=e.length===0?Lx():e.length===1?Jo(6):Tf();h.add(M,A),e.push({lid:M,prize:A,h:a,w:o})}return Object.assign((s,r)=>e.forEach(({lid:o,prize:a,h:c,w:l},f)=>{const h=s===f?r:0,u=Xt.smoothstep(h,.4,1);o.position.set(0,c+Math.min(1,h*6)*.085,-l*.41),o.rotation.x=-2.37*Xt.smoothstep(h,.08,.97),a.visible=h>0&&u<.44,a.position.set(0,.13+u*(c+.096),.048*u),a.scale.setScalar(.52+u*l*.84),a.rotation.set(-.53,.32*Math.sin(u*6.28),-.11)}),{prizes:e.map(s=>s.prize)})}gf();const ui=$r(),Xe=document.createElement("canvas"),If=ui.get("quality")==="light",Lo=If?null:Xe.getContext("webgl2",{antialias:!1,alpha:!1});if(!Lo)ac(If?"轻量欣赏":"此浏览器未启用 WebGL 2");else if(Lf(Lo).ceiling<1536)ac("可用画幅较小");else{U_(Lo,Xe);try{H_(Lo)}catch(i){console.error(i),ac("三维画面初始化失败")}}function H_(i){const t=Lf(i),e=new Iv({canvas:Xe,context:i}),n=matchMedia("(pointer: coarse)").matches&&navigator.maxTouchPoints>0,s=()=>n&&t.tier==="auto",r=()=>t.budget?0:Math.min(s()?2:4,t.samples);e.info.autoReset=!1,e.setClearAlpha(0),document.body.append(Xe);const o=new Zx(Xe),a=o.camera,c=xt=>document.getElementById(xt),l={value:0},f={value:ui.get("style")==="A"?0:1},h=I_(),u={solstice:{value:100},light:l,paint:f,aurora:h.aurora,hue:h.hue},d=new tr,p=new tr;d.fog=new Sl(6979762,.025);const v=new Xo(12247039,2.08);v.position.set(6,9,-4);const g=new Xo(9026298,1.14);g.position.set(-6,4,3);const m=new bh(16757069,6,5),y=new bh(16760933,4,6);m.position.set(.1,1.1,2.85),y.position.set(-1.6,3.8,2.4),d.add(v,g,m,y,new Qu(13098239,4342122,1.16));let x=+(ui.get("aurora")!=="0"),_=0,E=0;h.aurora.value=x;const M=ui.has("review"),b=Yx(h.far,M&&ui.get("bird")==="B"?"B":"A");document.body.classList.toggle("alternate",M&&ui.get("type")==="B");const A=p_(h.far);d.add(o.optics.tube),p.add(o.optics.aperture);const w=new De;w.add(h.mesh),p.add(w);const S=new El(1,1,es),R=O_(S,h.hue),I=xx(S);p.add(I.mesh);const F=ui.get("sky"),H=F==="still"?0:F==="expressive"?1.68:1;M&&ui.has("sky")&&(R.mesh.visible=!1,c("snow").ariaPressed="false");const U=new ns(1,1,{samples:r(),depthTexture:S});U.texture.colorSpace=Wn;const k=new ne(new sn(2,2),new Se({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{picture:{value:U.texture}},vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D picture;varying vec2 st;
  void main(){vec4 c=texture2D(picture,st);gl_FragColor=sRGBTransferOETF(vec4(c.rgb/max(.001,c.a),c.a));}`}));k.renderOrder=5,k.frustumCulled=!1,p.add(k,R.mesh,R.trail);const O=new Bu(128,{generateMipmaps:!0,minFilter:Ji}),z=hx(U.texture,O.texture),W=new zu(.1,230,O);W.position.set(0,2.74,0);const K=new tr,rt=Sx(d,u),vt=B_(K,f),Lt=E_(d,w_(d,u));Lt(-1,0,[]);const It=D_(K,u,O.texture),Wt=z_(S,It.memoryCenters);p.add(Wt.mesh),vt(-1,0),d.add(K);let et=-1/0,nt=!1,dt=!0,bt=!1,Dt=0,oe=0;const ve=new ux(Xe),D=l_(d,ve,o,It,vt,Lt,()=>{dt=!0},R.guide,R.way);l.value=Number(D.lit);const ut=ox(d),at=ut?null:Gv(d,{incremental:!0}),st=new Ht(12247039),Z=new Ht(16766894),wt=new Ht(6979762),ht=new Ht(4609936),Et=new N(.166,.723,.573),se=new _e;let Yt=0,P=0,T=-2,G=-1,tt=0;function ft(xt=!1){K.visible=!1;const zt=R.trail.visible;if(R.trail.visible=!1,I.mesh.visible=!1,h.update(W.position),k.visible=R.mesh.visible=!1,Wt.mesh.visible=!1,xt){W.coordinateSystem!==e.coordinateSystem&&(W.coordinateSystem=e.coordinateSystem,W.updateCoordinateSystem()),W.updateMatrixWorld();const re=W.children[tt];O.texture.generateMipmaps=!1,e.setRenderTarget(O,tt),e.render(p,re),e.autoClear=!1,O.texture.generateMipmaps=tt===5,e.render(d,re),e.setRenderTarget(null),++tt===6&&(O.texture.needsPMREMUpdate=!0)}else W.update(e,p),e.autoClear=!1,W.update(e,d);e.autoClear=!0,k.visible=K.visible=!0,R.mesh.visible=c("snow").ariaPressed==="true",R.trail.visible=zt,bt=!xt||tt===6,bt&&(dt=!0)}let Q=1,Pt=16,gt=0,Nt=0,Ut=ui.has("redraw"),pt=0,Tt=0,Ft=!0;const Vt=[1,.91,.82,.73],At=ui.has("fixed");function Kt(){const xt=Xe.clientWidth,zt=Xe.clientHeight;if(!xt||!zt)return;a.aspect!==xt/zt&&o.resize(xt/zt);const re=Math.min(devicePixelRatio,t.budget?1:a.aspect<1?1.6:1.25,Math.min(t.ceiling,t.budget?1280:2560)/Math.max(xt,zt));Xe.width===Math.floor(xt*re*Q)&&Xe.height===Math.floor(zt*re*Q)&&U.width===Xe.width&&U.height===Xe.height||(e.setDrawingBufferSize(xt,zt,re*Q),U.setSize(Xe.width,Xe.height),dt=!0)}function B(xt,zt,re){if(!(At||t.tier==="high")){if(s()&&!t.budget){if(Ft||re||!bt){Ft=!1;return}if(!zt){gt=0,pt=0;return}Tt+=xt,Pt=Pt*.9+xt*100,gt=Pt>18.5?gt+1:Math.max(0,gt-1),pt=Pt<14?pt+xt:0;const te=Vt.indexOf(Q),he=gt>=10&&Tt>.65?Math.min(3,te+1):pt>4&&Tt>4?Math.max(0,te-1):te;he!==te&&(Q=Vt[he],gt=pt=Tt=0,Pt=16,Kt(),Ft=!0);return}if(re&&(!zt||Q<1)){Nt=0,gt=0;return}if(!zt){Nt+=xt,gt=0,Nt>.61&&Q!==1&&(Q=1,Kt());return}Nt=0,Pt=Pt*.89+xt*110,gt=Pt>20?gt+1:Math.max(0,gt-1),gt>=10&&Q>.74&&(Q=Q===1?.81:.72,Kt(),gt=0,Pt=16)}}function Mt(){yn(c("quality"),"画质 · "+{auto:"自动",low:"轻盈",high:"精细"}[t.tier]),Q=1,Pt=16,gt=pt=Tt=0,Ft=!0;const xt=r();xt!==U.samples&&(U.dispose(),U.samples=xt),Kt()}c("quality").onclick=()=>{t.change(),Mt()},c("lite").onclick=()=>location.assign(kl("light")),Mt(),window.addEventListener("resize",Kt),window.visualViewport?.addEventListener("resize",Kt),window.addEventListener("pageshow",Kt);function yt(xt,zt,re){const te=c(xt),he=String(zt);te.ariaPressed!==he&&(te.ariaPressed=he),re&&yn(te,re)}function kt(xt){f.value=xt,h.amount.value=xt?1:.77,h.strength.value=xt?1:.68,yt("style",!!xt,xt?"画境 B":"光影 A"),dt=!0}kt(f.value),c("style").onclick=()=>kt(1-f.value),c("sky").onclick=()=>{x=1-x,yt("sky",!!x)},c("snow").onclick=()=>yt("snow",R.mesh.visible=!R.mesh.visible),c("zoom").onclick=()=>o.close(),yt("sky",!!x),document.body.classList.toggle("clear",ui.has("clean"));function _t(xt){if(document.hidden||i.isContextLost())return;const zt=Math.max(0,Math.min((xt-E)*.001,1)),re=Math.min(zt,o.walking&&!o.traveling?.05:.1);E=xt,D.reduced||(_+=re),R.time.value=h.time.value=_;const te=D.reduced||t.budget?0:H;h.ink.value+=re*te,h.drift.value=1;const{pulse:he,t:Ae}=D.tick(re,zt);yt("zoom",o.closeUp,o.closeUp?"全景":"近看");const Jn=(Fe,Pe,Je)=>D.reduced||Math.abs(Fe-Pe)<.002?Pe:Xt.lerp(Fe,Pe,1-Math.exp(-re*Je)),ue=ut?.(a,zt,D.reduced,!!oe);ue&&(u.solstice.value=ue.paintTime,v.color.copy(st).lerp(Z,ue.dawn*.24),v.intensity=1.14+.94*ue.windows+.24*ue.dawn,g.intensity=.73+.41*ue.windows,d.fog.color.copy(wt).lerp(ht,.54*ue.dawn),h.sunrise.value=ue.dawn,h.tide.value=ue.tide,R.flakes.value=ue.flakes,R.morning.value=ue.dawn,ue.s>0&&(nt=!0));const X=ue?ue.rise>0:D.lit,ot=ue?ue.rise:Ae>=0||D.reduced?8:X?Math.min(8,D.lighting*1.26):0;It.rise.value!==ot&&(It.rise.value=ot,nt=!0);const Gt=Ae<0?Number(X)*(.21+.79*Xt.smoothstep(ot,0,6.7)+.29*he):1+.43*Math.sin(Math.min(1,Ae/7)*Math.PI)+.085*Math.sin(Math.min(Ae,8)*2.356),$t=ue?x*ue.glow:Ae<0?x:x*(1+.54*Xt.smoothstep(Ae,4,15));l.value!==Gt&&(nt=!0),(Ae<12&&(h.aurora.value!==$t||G!==Ae)||G<12&&Ae>=12)&&(dt=!0),G=Ae,l.value=Jn(l.value,Gt,6),h.aurora.value=Jn(h.aurora.value,$t,3),m.intensity=l.value*7.4,y.intensity=l.value*3.3,at&&!o.optics.through&&!D.filming&&at.update(a,_,D.habitat,t.budget)&&(dt=!0);const ie=!a.matrixWorld.equals(se)||Yt!==a.zoom||P!==a.fov;if(Yt=a.zoom,P=a.fov,B(re,ie||he>0,D.filming),D.snapshot){const Fe=t.budget?1600:a.aspect<1?2160:2560,Pe=t.budget?155e4:a.aspect<1?254e4:41e5,Je=Xe.clientWidth,In=Xe.clientHeight;e.setPixelRatio(Math.min(t.ceiling/Math.max(Je,In),Fe/Math.max(Je,In),Math.sqrt(Pe/(Je*In)))),U.setSize(Xe.width,Xe.height),dt=!0}x&&_-T>1.6&&(T=_,dt=!0),h.colour(_),ue&&h.hue.value.lerp(Et,ue.tide*.87),Ae>=0&&h.hue.value.lerp(new N(.221,.691,.618),Xt.smoothstep(Ae,4,14)*.82),b(Ae,re,D.reduced,t.budget,!!x),A(D.visitor,D.reduced),R.configure(Xe.height,a,t.budget,re,D.reduced),Wt.update(a,Xe.height,_,o.optics.through||D.filming?0:It.memoryCount),I.update(D.gathering,_,a,Xe.height,t.budget||Q<1,D.reduced,o.optics.through||D.filming),h.update(a.position),e.info.reset(),nt&&(!n||Ae>=0||xt-et>=1e3/60-.8)&&(dt=!0);const we=!o.optics.through&&(dt||ie||Ut);if(k.visible=!o.optics.through,we){const Fe=t.budget||a.position.length()>12.45||Q<1?0:o.current.zoom>.71?2:1;It.drift(D.reduced?0:_,a),It.update(Fe);for(const Pe of rt)Pe.children[2].visible=Pe.position.distanceToSquared(a.position)<(Q<1?163:488);e.setRenderTarget(U),e.render(d,a),e.info.render.calls,e.info.render.triangles,e.setRenderTarget(null),se.copy(a.matrixWorld),dt=!1,et=xt,nt=!1}const Ze=R.mesh.visible;o.optics.through&&(R.mesh.visible=!1);const Ce=R.trail.visible;(o.optics.through||D.filming||D.cleanView)&&(R.trail.visible=!1),e.render(p,a),R.trail.visible=Ce,R.mesh.visible=Ze,ve.draw(e,Xe),z(e,_),D.snapshot&&(D.save(),Kt()),Dt&&n&&!bt&&ft(!0),Dt||(Dt=performance.now(),yn(c("loading"),"拾起星光…"),n||requestAnimationFrame(()=>requestAnimationFrame(()=>ft()))),(bt||n)&&!oe&&(oe=performance.now(),c("enter").disabled=c("byFoot").disabled=!1,c("byFilm").disabled=D.reduced,c("withSound").disabled=typeof AudioContext>"u",c("loading").hidden=!0)}Xe.addEventListener("webglcontextrestored",()=>{dt=!0,tt=0,bt=!1,n||ft()});const lt=()=>{E=performance.now(),Ft=!0,Pt=16,gt=pt=0,document.hidden||(dt=!0,Kt())};document.addEventListener("visibilitychange",lt),window.addEventListener("pageshow",lt),e.setAnimationLoop(_t)}
