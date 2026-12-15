(()=>{var gd=0,Mc=1,_d=2;var ea=1,vd=2,qn=3,si=0,Nt=1,mn=2,fi=0,Yi=1,ta=2,Sc=3,bc=4,yd=5,Ci=100,Md=101,Sd=102,bd=103,wd=104,Td=200,Ad=201,Ed=202,Cd=203,Ka=204,$a=205,Rd=206,Pd=207,Id=208,Ld=209,Dd=210,Ud=211,Fd=212,Bd=213,Nd=214,So=0,bo=1,wo=2,Zi=3,To=4,Ao=5,Eo=6,Co=7,na=0,Od=1,kd=2,ui=0,zd=1,Hd=2,Vd=3,Gd=4,Wd=5,qd=6,Xd=7;var wc=300,nr=301,ir=302,Ro=303,Po=304,ia=306,Vn=1e3,Ei=1001,ja=1002,an=1003,Yd=1004;var ra=1005;var Bt=1006,Io=1007;var Tn=1008,Tc=1008,Fn=1009,Ac=1010,Ec=1011,Gr=1012,Lo=1013,Li=1014,Bn=1015,Wr=1016,Do=1017,Uo=1018,qr=1020,Cc=35902,Rc=35899,Pc=1021,Ic=1022,An=1023,Ur=1026,Xr=1027,Fo=1028,Bo=1029,Lc=1030,No=1031;var Oo=1033,sa=33776,aa=33777,oa=33778,la=33779,ko=35840,zo=35841,Ho=35842,Vo=35843,Go=36196,Wo=37492,qo=37496,Xo=37808,Yo=37809,Zo=37810,Jo=37811,Ko=37812,$o=37813,jo=37814,Qo=37815,el=37816,tl=37817,nl=37818,il=37819,rl=37820,sl=37821,al=36492,ol=36494,ll=36495,cl=36283,fl=36284,ul=36285,dl=36286;var Es=2300,Qa=2301,Ja=2302,hc=2400,pc=2401,mc=2402;var Zd=3200,Jd=3201;var ca=0,Kd=1,di="",jt="srgb",Ji="srgb-linear",Cs="linear",Qe="srgb";var Xi=7680;var xc=519,$d=512,jd=513,Qd=514,Dc=515,eh=516,th=517,nh=518,ih=519,gc=35044;var Uc="300 es",Ln=2e3,Rs=2001;var ai=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},Gt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Gu=1234567,Ts=Math.PI/180,Fr=180/Math.PI;function Yr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Gt[i&255]+Gt[i>>8&255]+Gt[i>>16&255]+Gt[i>>24&255]+"-"+Gt[e&255]+Gt[e>>8&255]+"-"+Gt[e>>16&15|64]+Gt[e>>24&255]+"-"+Gt[t&63|128]+Gt[t>>8&255]+"-"+Gt[t>>16&255]+Gt[t>>24&255]+Gt[n&255]+Gt[n>>8&255]+Gt[n>>16&255]+Gt[n>>24&255]).toLowerCase()}function ze(i,e,t){return Math.max(e,Math.min(t,i))}function Fc(i,e){return(i%e+e)%e}function Pp(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Ip(i,e,t){return i!==e?(t-i)/(e-i):0}function As(i,e,t){return(1-t)*i+t*e}function Lp(i,e,t,n){return As(i,e,1-Math.exp(-t*n))}function Dp(i,e=1){return e-Math.abs(Fc(i,e*2)-e)}function Up(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Fp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Bp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Np(i,e){return i+Math.random()*(e-i)}function Op(i){return i*(.5-Math.random())}function kp(i){i!==void 0&&(Gu=i);let e=Gu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function zp(i){return i*Ts}function Hp(i){return i*Fr}function Vp(i){return(i&i-1)===0&&i!==0}function Gp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Wp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function qp(i,e,t,n,r){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+n)/2),f=a((e+n)/2),u=s((e-n)/2),h=a((e-n)/2),p=s((n-e)/2),x=a((n-e)/2);switch(r){case"XYX":i.set(o*f,l*u,l*h,o*c);break;case"YZY":i.set(l*h,o*f,l*u,o*c);break;case"ZXZ":i.set(l*u,l*h,o*f,o*c);break;case"XZX":i.set(o*f,l*x,l*p,o*c);break;case"YXY":i.set(l*p,o*f,l*x,o*c);break;case"ZYZ":i.set(l*x,l*p,o*f,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Lr(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function $t(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Zr={DEG2RAD:Ts,RAD2DEG:Fr,generateUUID:Yr,clamp:ze,euclideanModulo:Fc,mapLinear:Pp,inverseLerp:Ip,lerp:As,damp:Lp,pingpong:Dp,smoothstep:Up,smootherstep:Fp,randInt:Bp,randFloat:Np,randFloatSpread:Op,seededRandom:kp,degToRad:zp,radToDeg:Hp,isPowerOfTwo:Vp,ceilPowerOfTwo:Gp,floorPowerOfTwo:Wp,setQuaternionFromProperEuler:qp,normalize:$t,denormalize:Lr},qe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ze(this.x,e.x,t.x),this.y=ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ze(this.x,e,t),this.y=ze(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},oi=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],c=n[r+1],f=n[r+2],u=n[r+3],h=s[a+0],p=s[a+1],x=s[a+2],g=s[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=f,e[t+3]=u;return}if(o===1){e[t+0]=h,e[t+1]=p,e[t+2]=x,e[t+3]=g;return}if(u!==g||l!==h||c!==p||f!==x){let m=1-o,d=l*h+c*p+f*x+u*g,T=d>=0?1:-1,A=1-d*d;if(A>Number.EPSILON){let R=Math.sqrt(A),P=Math.atan2(R,d*T);m=Math.sin(m*P)/R,o=Math.sin(o*P)/R}let M=o*T;if(l=l*m+h*M,c=c*m+p*M,f=f*m+x*M,u=u*m+g*M,m===1-o){let R=1/Math.sqrt(l*l+c*c+f*f+u*u);l*=R,c*=R,f*=R,u*=R}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],l=n[r+1],c=n[r+2],f=n[r+3],u=s[a],h=s[a+1],p=s[a+2],x=s[a+3];return e[t]=o*x+f*u+l*p-c*h,e[t+1]=l*x+f*h+c*u-o*p,e[t+2]=c*x+f*p+o*h-l*u,e[t+3]=f*x-o*u-l*h-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),f=o(r/2),u=o(s/2),h=l(n/2),p=l(r/2),x=l(s/2);switch(a){case"XYZ":this._x=h*f*u+c*p*x,this._y=c*p*u-h*f*x,this._z=c*f*x+h*p*u,this._w=c*f*u-h*p*x;break;case"YXZ":this._x=h*f*u+c*p*x,this._y=c*p*u-h*f*x,this._z=c*f*x-h*p*u,this._w=c*f*u+h*p*x;break;case"ZXY":this._x=h*f*u-c*p*x,this._y=c*p*u+h*f*x,this._z=c*f*x+h*p*u,this._w=c*f*u-h*p*x;break;case"ZYX":this._x=h*f*u-c*p*x,this._y=c*p*u+h*f*x,this._z=c*f*x-h*p*u,this._w=c*f*u+h*p*x;break;case"YZX":this._x=h*f*u+c*p*x,this._y=c*p*u+h*f*x,this._z=c*f*x-h*p*u,this._w=c*f*u-h*p*x;break;case"XZY":this._x=h*f*u-c*p*x,this._y=c*p*u-h*f*x,this._z=c*f*x+h*p*u,this._w=c*f*u+h*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],f=t[6],u=t[10],h=n+o+u;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(f-l)*p,this._y=(s-c)*p,this._z=(a-r)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(f-l)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(s-c)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(l+f)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-r)/p,this._x=(s+c)/p,this._y=(l+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ze(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,f=t._w;return this._x=n*f+a*o+r*c-s*l,this._y=r*f+a*l+s*o-n*c,this._z=s*f+a*c+n*l-r*o,this._w=a*f-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),f=Math.atan2(c,o),u=Math.sin((1-t)*f)/c,h=Math.sin(t*f)/c;return this._w=a*u+this._w*h,this._x=n*u+this._x*h,this._y=r*u+this._y*h,this._z=s*u+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Wu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Wu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*n),f=2*(o*t-s*r),u=2*(s*n-a*t);return this.x=t+l*c+a*u-o*f,this.y=n+l*f+o*c-s*u,this.z=r+l*u+s*f-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ze(this.x,e.x,t.x),this.y=ze(this.y,e.y,t.y),this.z=ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ze(this.x,e,t),this.y=ze(this.y,e,t),this.z=ze(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Vl.copy(this).projectOnVector(e),this.sub(Vl)}reflect(e){return this.sub(Vl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Vl=new O,Wu=new oi,He=class i{constructor(e,t,n,r,s,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c)}set(e,t,n,r,s,a,o,l,c){let f=this.elements;return f[0]=e,f[1]=r,f[2]=o,f[3]=t,f[4]=s,f[5]=l,f[6]=n,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],f=n[4],u=n[7],h=n[2],p=n[5],x=n[8],g=r[0],m=r[3],d=r[6],T=r[1],A=r[4],M=r[7],R=r[2],P=r[5],L=r[8];return s[0]=a*g+o*T+l*R,s[3]=a*m+o*A+l*P,s[6]=a*d+o*M+l*L,s[1]=c*g+f*T+u*R,s[4]=c*m+f*A+u*P,s[7]=c*d+f*M+u*L,s[2]=h*g+p*T+x*R,s[5]=h*m+p*A+x*P,s[8]=h*d+p*M+x*L,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8];return t*a*f-t*o*c-n*s*f+n*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],u=f*a-o*c,h=o*l-f*s,p=c*s-a*l,x=t*u+n*h+r*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/x;return e[0]=u*g,e[1]=(r*c-f*n)*g,e[2]=(o*n-r*a)*g,e[3]=h*g,e[4]=(f*t-r*l)*g,e[5]=(r*s-o*t)*g,e[6]=p*g,e[7]=(n*l-c*t)*g,e[8]=(a*t-n*s)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Gl.makeScale(e,t)),this}rotate(e){return this.premultiply(Gl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Gl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Gl=new He;function Bc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ps(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function rh(){let i=Ps("canvas");return i.style.display="block",i}var qu={};function Br(i){i in qu||(qu[i]=!0,console.warn(i))}function sh(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Xu=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yu=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xp(){let i={enabled:!0,workingColorSpace:Ji,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Qe&&(r.r=ri(r.r),r.g=ri(r.g),r.b=ri(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Qe&&(r.r=Dr(r.r),r.g=Dr(r.g),r.b=Dr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===di?Cs:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Br("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Br("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ji]:{primaries:e,whitePoint:n,transfer:Cs,toXYZ:Xu,fromXYZ:Yu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:jt},outputColorSpaceConfig:{drawingBufferColorSpace:jt}},[jt]:{primaries:e,whitePoint:n,transfer:Qe,toXYZ:Xu,fromXYZ:Yu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:jt}}}),i}var Ze=Xp();function ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Dr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var gr,eo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{gr===void 0&&(gr=Ps("canvas")),gr.width=e.width,gr.height=e.height;let r=gr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=gr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ps("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=ri(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ri(t[n]/255)*255):t[n]=ri(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Yp=0,Nr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=Yr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Wl(r[a].image)):s.push(Wl(r[a]))}else s=Wl(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Wl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?eo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Zp=0,ql=new O,Qt=class i extends ai{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ei,r=Ei,s=Bt,a=Tn,o=An,l=Fn,c=i.DEFAULT_ANISOTROPY,f=di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=Yr(),this.name="",this.source=new Nr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new qe(0,0),this.repeat=new qe(1,1),this.center=new qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ql).x}get height(){return this.source.getSize(ql).y}get depth(){return this.source.getSize(ql).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==wc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Vn:e.x=e.x-Math.floor(e.x);break;case Ei:e.x=e.x<0?0:1;break;case ja:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Vn:e.y=e.y-Math.floor(e.y);break;case Ei:e.y=e.y<0?0:1;break;case ja:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Qt.DEFAULT_IMAGE=null;Qt.DEFAULT_MAPPING=wc;Qt.DEFAULT_ANISOTROPY=1;var je=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],f=l[4],u=l[8],h=l[1],p=l[5],x=l[9],g=l[2],m=l[6],d=l[10];if(Math.abs(f-h)<.01&&Math.abs(u-g)<.01&&Math.abs(x-m)<.01){if(Math.abs(f+h)<.1&&Math.abs(u+g)<.1&&Math.abs(x+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(c+1)/2,M=(p+1)/2,R=(d+1)/2,P=(f+h)/4,L=(u+g)/4,I=(x+m)/4;return A>M&&A>R?A<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(A),r=P/n,s=L/n):M>R?M<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),n=P/r,s=I/r):R<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(R),n=L/s,r=I/s),this.set(n,r,s,t),this}let T=Math.sqrt((m-x)*(m-x)+(u-g)*(u-g)+(h-f)*(h-f));return Math.abs(T)<.001&&(T=1),this.x=(m-x)/T,this.y=(u-g)/T,this.z=(h-f)/T,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ze(this.x,e.x,t.x),this.y=ze(this.y,e.y,t.y),this.z=ze(this.z,e.z,t.z),this.w=ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ze(this.x,e,t),this.y=ze(this.y,e,t),this.z=ze(this.z,e,t),this.w=ze(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},to=class extends ai{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new je(0,0,e,t),this.scissorTest=!1,this.viewport=new je(0,0,e,t);let r={width:e,height:t,depth:n.depth},s=new Qt(r);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Bt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Nr(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gn=class extends to{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Is=class extends Qt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=an,this.minFilter=an,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var no=class extends Qt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=an,this.minFilter=an,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Wn=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Rn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Rn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Rn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Rn):Rn.fromBufferAttribute(s,a),Rn.applyMatrix4(e.matrixWorld),this.expandByPoint(Rn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ea.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ea.copy(n.boundingBox)),Ea.applyMatrix4(e.matrixWorld),this.union(Ea)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Rn),Rn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(gs),Ca.subVectors(this.max,gs),_r.subVectors(e.a,gs),vr.subVectors(e.b,gs),yr.subVectors(e.c,gs),yi.subVectors(vr,_r),Mi.subVectors(yr,vr),Vi.subVectors(_r,yr);let t=[0,-yi.z,yi.y,0,-Mi.z,Mi.y,0,-Vi.z,Vi.y,yi.z,0,-yi.x,Mi.z,0,-Mi.x,Vi.z,0,-Vi.x,-yi.y,yi.x,0,-Mi.y,Mi.x,0,-Vi.y,Vi.x,0];return!Xl(t,_r,vr,yr,Ca)||(t=[1,0,0,0,1,0,0,0,1],!Xl(t,_r,vr,yr,Ca))?!1:(Ra.crossVectors(yi,Mi),t=[Ra.x,Ra.y,Ra.z],Xl(t,_r,vr,yr,Ca))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Rn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Rn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Qn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Qn=[new O,new O,new O,new O,new O,new O,new O,new O],Rn=new O,Ea=new Wn,_r=new O,vr=new O,yr=new O,yi=new O,Mi=new O,Vi=new O,gs=new O,Ca=new O,Ra=new O,Gi=new O;function Xl(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Gi.fromArray(i,s);let o=r.x*Math.abs(Gi.x)+r.y*Math.abs(Gi.y)+r.z*Math.abs(Gi.z),l=e.dot(Gi),c=t.dot(Gi),f=n.dot(Gi);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var Jp=new Wn,_s=new O,Yl=new O,li=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Jp.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_s.subVectors(e,this.center);let t=_s.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(_s,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Yl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_s.copy(e.center).add(Yl)),this.expandByPoint(_s.copy(e.center).sub(Yl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ei=new O,Zl=new O,Pa=new O,Si=new O,Jl=new O,Ia=new O,Kl=new O,Ls=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ei)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ei.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ei.copy(this.origin).addScaledVector(this.direction,t),ei.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Zl.copy(e).add(t).multiplyScalar(.5),Pa.copy(t).sub(e).normalize(),Si.copy(this.origin).sub(Zl);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Pa),o=Si.dot(this.direction),l=-Si.dot(Pa),c=Si.lengthSq(),f=Math.abs(1-a*a),u,h,p,x;if(f>0)if(u=a*l-o,h=a*o-l,x=s*f,u>=0)if(h>=-x)if(h<=x){let g=1/f;u*=g,h*=g,p=u*(u+a*h+2*o)+h*(a*u+h+2*l)+c}else h=s,u=Math.max(0,-(a*h+o)),p=-u*u+h*(h+2*l)+c;else h=-s,u=Math.max(0,-(a*h+o)),p=-u*u+h*(h+2*l)+c;else h<=-x?(u=Math.max(0,-(-a*s+o)),h=u>0?-s:Math.min(Math.max(-s,-l),s),p=-u*u+h*(h+2*l)+c):h<=x?(u=0,h=Math.min(Math.max(-s,-l),s),p=h*(h+2*l)+c):(u=Math.max(0,-(a*s+o)),h=u>0?s:Math.min(Math.max(-s,-l),s),p=-u*u+h*(h+2*l)+c);else h=a>0?-s:s,u=Math.max(0,-(a*h+o)),p=-u*u+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Zl).addScaledVector(Pa,h),p}intersectSphere(e,t){ei.subVectors(e.center,this.origin);let n=ei.dot(this.direction),r=ei.dot(ei)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l,c=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),f>=0?(s=(e.min.y-h.y)*f,a=(e.max.y-h.y)*f):(s=(e.max.y-h.y)*f,a=(e.min.y-h.y)*f),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-h.z)*u,l=(e.max.z-h.z)*u):(o=(e.max.z-h.z)*u,l=(e.min.z-h.z)*u),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ei)!==null}intersectTriangle(e,t,n,r,s){Jl.subVectors(t,e),Ia.subVectors(n,e),Kl.crossVectors(Jl,Ia);let a=this.direction.dot(Kl),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Si.subVectors(this.origin,e);let l=o*this.direction.dot(Ia.crossVectors(Si,Ia));if(l<0)return null;let c=o*this.direction.dot(Jl.cross(Si));if(c<0||l+c>a)return null;let f=-o*Si.dot(Kl);return f<0?null:this.at(f/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},nt=class i{constructor(e,t,n,r,s,a,o,l,c,f,u,h,p,x,g,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c,f,u,h,p,x,g,m)}set(e,t,n,r,s,a,o,l,c,f,u,h,p,x,g,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=r,d[1]=s,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=f,d[10]=u,d[14]=h,d[3]=p,d[7]=x,d[11]=g,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Mr.setFromMatrixColumn(e,0).length(),s=1/Mr.setFromMatrixColumn(e,1).length(),a=1/Mr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),f=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let h=a*f,p=a*u,x=o*f,g=o*u;t[0]=l*f,t[4]=-l*u,t[8]=c,t[1]=p+x*c,t[5]=h-g*c,t[9]=-o*l,t[2]=g-h*c,t[6]=x+p*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*f,p=l*u,x=c*f,g=c*u;t[0]=h+g*o,t[4]=x*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*f,t[9]=-o,t[2]=p*o-x,t[6]=g+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*f,p=l*u,x=c*f,g=c*u;t[0]=h-g*o,t[4]=-a*u,t[8]=x+p*o,t[1]=p+x*o,t[5]=a*f,t[9]=g-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*f,p=a*u,x=o*f,g=o*u;t[0]=l*f,t[4]=x*c-p,t[8]=h*c+g,t[1]=l*u,t[5]=g*c+h,t[9]=p*c-x,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,p=a*c,x=o*l,g=o*c;t[0]=l*f,t[4]=g-h*u,t[8]=x*u+p,t[1]=u,t[5]=a*f,t[9]=-o*f,t[2]=-c*f,t[6]=p*u+x,t[10]=h-g*u}else if(e.order==="XZY"){let h=a*l,p=a*c,x=o*l,g=o*c;t[0]=l*f,t[4]=-u,t[8]=c*f,t[1]=h*u+g,t[5]=a*f,t[9]=p*u-x,t[2]=x*u-p,t[6]=o*f,t[10]=g*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Kp,e,$p)}lookAt(e,t,n){let r=this.elements;return un.subVectors(e,t),un.lengthSq()===0&&(un.z=1),un.normalize(),bi.crossVectors(n,un),bi.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),bi.crossVectors(n,un)),bi.normalize(),La.crossVectors(un,bi),r[0]=bi.x,r[4]=La.x,r[8]=un.x,r[1]=bi.y,r[5]=La.y,r[9]=un.y,r[2]=bi.z,r[6]=La.z,r[10]=un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],f=n[1],u=n[5],h=n[9],p=n[13],x=n[2],g=n[6],m=n[10],d=n[14],T=n[3],A=n[7],M=n[11],R=n[15],P=r[0],L=r[4],I=r[8],v=r[12],_=r[1],C=r[5],y=r[9],S=r[13],b=r[2],D=r[6],F=r[10],z=r[14],B=r[3],W=r[7],Z=r[11],J=r[15];return s[0]=a*P+o*_+l*b+c*B,s[4]=a*L+o*C+l*D+c*W,s[8]=a*I+o*y+l*F+c*Z,s[12]=a*v+o*S+l*z+c*J,s[1]=f*P+u*_+h*b+p*B,s[5]=f*L+u*C+h*D+p*W,s[9]=f*I+u*y+h*F+p*Z,s[13]=f*v+u*S+h*z+p*J,s[2]=x*P+g*_+m*b+d*B,s[6]=x*L+g*C+m*D+d*W,s[10]=x*I+g*y+m*F+d*Z,s[14]=x*v+g*S+m*z+d*J,s[3]=T*P+A*_+M*b+R*B,s[7]=T*L+A*C+M*D+R*W,s[11]=T*I+A*y+M*F+R*Z,s[15]=T*v+A*S+M*z+R*J,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],f=e[2],u=e[6],h=e[10],p=e[14],x=e[3],g=e[7],m=e[11],d=e[15];return x*(+s*l*u-r*c*u-s*o*h+n*c*h+r*o*p-n*l*p)+g*(+t*l*p-t*c*h+s*a*h-r*a*p+r*c*f-s*l*f)+m*(+t*c*u-t*o*p-s*a*u+n*a*p+s*o*f-n*c*f)+d*(-r*o*f-t*l*u+t*o*h+r*a*u-n*a*h+n*l*f)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],u=e[9],h=e[10],p=e[11],x=e[12],g=e[13],m=e[14],d=e[15],T=u*m*c-g*h*c+g*l*p-o*m*p-u*l*d+o*h*d,A=x*h*c-f*m*c-x*l*p+a*m*p+f*l*d-a*h*d,M=f*g*c-x*u*c+x*o*p-a*g*p-f*o*d+a*u*d,R=x*u*l-f*g*l-x*o*h+a*g*h+f*o*m-a*u*m,P=t*T+n*A+r*M+s*R;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/P;return e[0]=T*L,e[1]=(g*h*s-u*m*s-g*r*p+n*m*p+u*r*d-n*h*d)*L,e[2]=(o*m*s-g*l*s+g*r*c-n*m*c-o*r*d+n*l*d)*L,e[3]=(u*l*s-o*h*s-u*r*c+n*h*c+o*r*p-n*l*p)*L,e[4]=A*L,e[5]=(f*m*s-x*h*s+x*r*p-t*m*p-f*r*d+t*h*d)*L,e[6]=(x*l*s-a*m*s-x*r*c+t*m*c+a*r*d-t*l*d)*L,e[7]=(a*h*s-f*l*s+f*r*c-t*h*c-a*r*p+t*l*p)*L,e[8]=M*L,e[9]=(x*u*s-f*g*s-x*n*p+t*g*p+f*n*d-t*u*d)*L,e[10]=(a*g*s-x*o*s+x*n*c-t*g*c-a*n*d+t*o*d)*L,e[11]=(f*o*s-a*u*s-f*n*c+t*u*c+a*n*p-t*o*p)*L,e[12]=R*L,e[13]=(f*g*r-x*u*r+x*n*h-t*g*h-f*n*m+t*u*m)*L,e[14]=(x*o*r-a*g*r-x*n*l+t*g*l+a*n*m-t*o*m)*L,e[15]=(a*u*r-f*o*r+f*n*l-t*u*l-a*n*h+t*o*h)*L,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,f=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,f*o+n,f*l-r*a,0,c*l-r*o,f*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,f=a+a,u=o+o,h=s*c,p=s*f,x=s*u,g=a*f,m=a*u,d=o*u,T=l*c,A=l*f,M=l*u,R=n.x,P=n.y,L=n.z;return r[0]=(1-(g+d))*R,r[1]=(p+M)*R,r[2]=(x-A)*R,r[3]=0,r[4]=(p-M)*P,r[5]=(1-(h+d))*P,r[6]=(m+T)*P,r[7]=0,r[8]=(x+A)*L,r[9]=(m-T)*L,r[10]=(1-(h+g))*L,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Mr.set(r[0],r[1],r[2]).length(),a=Mr.set(r[4],r[5],r[6]).length(),o=Mr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Pn.copy(this);let c=1/s,f=1/a,u=1/o;return Pn.elements[0]*=c,Pn.elements[1]*=c,Pn.elements[2]*=c,Pn.elements[4]*=f,Pn.elements[5]*=f,Pn.elements[6]*=f,Pn.elements[8]*=u,Pn.elements[9]*=u,Pn.elements[10]*=u,t.setFromRotationMatrix(Pn),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=Ln,l=!1){let c=this.elements,f=2*s/(t-e),u=2*s/(n-r),h=(t+e)/(t-e),p=(n+r)/(n-r),x,g;if(l)x=s/(a-s),g=a*s/(a-s);else if(o===Ln)x=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(o===Rs)x=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=Ln,l=!1){let c=this.elements,f=2/(t-e),u=2/(n-r),h=-(t+e)/(t-e),p=-(n+r)/(n-r),x,g;if(l)x=1/(a-s),g=a/(a-s);else if(o===Ln)x=-2/(a-s),g=-(a+s)/(a-s);else if(o===Rs)x=-1/(a-s),g=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=x,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Mr=new O,Pn=new nt,Kp=new O(0,0,0),$p=new O(1,1,1),bi=new O,La=new O,un=new O,Zu=new nt,Ju=new oi,hn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],f=r[9],u=r[2],h=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ze(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ze(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-f,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Zu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Zu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ju.setFromEuler(this),this.setFromQuaternion(Ju,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hn.DEFAULT_ORDER="XYZ";var Ds=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},jp=0,Ku=new O,Sr=new oi,ti=new nt,Da=new O,vs=new O,Qp=new O,em=new oi,$u=new O(1,0,0),ju=new O(0,1,0),Qu=new O(0,0,1),ed={type:"added"},tm={type:"removed"},br={type:"childadded",child:null},$l={type:"childremoved",child:null},Et=class i extends ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=Yr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new O,t=new hn,n=new oi,r=new O(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new nt},normalMatrix:{value:new He}}),this.matrix=new nt,this.matrixWorld=new nt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ds,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Sr.setFromAxisAngle(e,t),this.quaternion.multiply(Sr),this}rotateOnWorldAxis(e,t){return Sr.setFromAxisAngle(e,t),this.quaternion.premultiply(Sr),this}rotateX(e){return this.rotateOnAxis($u,e)}rotateY(e){return this.rotateOnAxis(ju,e)}rotateZ(e){return this.rotateOnAxis(Qu,e)}translateOnAxis(e,t){return Ku.copy(e).applyQuaternion(this.quaternion),this.position.add(Ku.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($u,e)}translateY(e){return this.translateOnAxis(ju,e)}translateZ(e){return this.translateOnAxis(Qu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Da.copy(e):Da.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt(vs,Da,this.up):ti.lookAt(Da,vs,this.up),this.quaternion.setFromRotationMatrix(ti),r&&(ti.extractRotation(r.matrixWorld),Sr.setFromRotationMatrix(ti),this.quaternion.premultiply(Sr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ed),br.child=e,this.dispatchEvent(br),br.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(tm),$l.child=e,this.dispatchEvent($l),$l.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(ti),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ed),br.child=e,this.dispatchEvent(br),br.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,e,Qp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,em,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),f=a(e.images),u=a(e.shapes),h=a(e.skeletons),p=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=r,n;function a(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};Et.DEFAULT_UP=new O(0,1,0);Et.DEFAULT_MATRIX_AUTO_UPDATE=!0;Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var In=new O,ni=new O,jl=new O,ii=new O,wr=new O,Tr=new O,td=new O,Ql=new O,ec=new O,tc=new O,nc=new je,ic=new je,rc=new je,Ai=class i{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),In.subVectors(e,t),r.cross(In);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){In.subVectors(r,t),ni.subVectors(n,t),jl.subVectors(e,t);let a=In.dot(In),o=In.dot(ni),l=In.dot(jl),c=ni.dot(ni),f=ni.dot(jl),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let h=1/u,p=(c*l-o*f)*h,x=(a*f-o*l)*h;return s.set(1-p-x,x,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ii)===null?!1:ii.x>=0&&ii.y>=0&&ii.x+ii.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ii.x),l.addScaledVector(a,ii.y),l.addScaledVector(o,ii.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return nc.setScalar(0),ic.setScalar(0),rc.setScalar(0),nc.fromBufferAttribute(e,t),ic.fromBufferAttribute(e,n),rc.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(nc,s.x),a.addScaledVector(ic,s.y),a.addScaledVector(rc,s.z),a}static isFrontFacing(e,t,n,r){return In.subVectors(n,t),ni.subVectors(e,t),In.cross(ni).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return In.subVectors(this.c,this.b),ni.subVectors(this.a,this.b),In.cross(ni).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;wr.subVectors(r,n),Tr.subVectors(s,n),Ql.subVectors(e,n);let l=wr.dot(Ql),c=Tr.dot(Ql);if(l<=0&&c<=0)return t.copy(n);ec.subVectors(e,r);let f=wr.dot(ec),u=Tr.dot(ec);if(f>=0&&u<=f)return t.copy(r);let h=l*u-f*c;if(h<=0&&l>=0&&f<=0)return a=l/(l-f),t.copy(n).addScaledVector(wr,a);tc.subVectors(e,s);let p=wr.dot(tc),x=Tr.dot(tc);if(x>=0&&p<=x)return t.copy(s);let g=p*c-l*x;if(g<=0&&c>=0&&x<=0)return o=c/(c-x),t.copy(n).addScaledVector(Tr,o);let m=f*x-p*u;if(m<=0&&u-f>=0&&p-x>=0)return td.subVectors(s,r),o=(u-f)/(u-f+(p-x)),t.copy(r).addScaledVector(td,o);let d=1/(m+g+h);return a=g*d,o=h*d,t.copy(n).addScaledVector(wr,a).addScaledVector(Tr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ah={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wi={h:0,s:0,l:0},Ua={h:0,s:0,l:0};function sc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var be=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ze.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Ze.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ze.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Ze.workingColorSpace){if(e=Fc(e,1),t=ze(t,0,1),n=ze(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=sc(a,s,e+1/3),this.g=sc(a,s,e),this.b=sc(a,s,e-1/3)}return Ze.colorSpaceToWorking(this,r),this}setStyle(e,t=jt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=jt){let n=ah[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ri(e.r),this.g=ri(e.g),this.b=ri(e.b),this}copyLinearToSRGB(e){return this.r=Dr(e.r),this.g=Dr(e.g),this.b=Dr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=jt){return Ze.workingToColorSpace(Wt.copy(this),e),Math.round(ze(Wt.r*255,0,255))*65536+Math.round(ze(Wt.g*255,0,255))*256+Math.round(ze(Wt.b*255,0,255))}getHexString(e=jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ze.workingColorSpace){Ze.workingToColorSpace(Wt.copy(this),t);let n=Wt.r,r=Wt.g,s=Wt.b,a=Math.max(n,r,s),o=Math.min(n,r,s),l,c,f=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=f<=.5?u/(a+o):u/(2-a-o),a){case n:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-n)/u+2;break;case s:l=(n-r)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=Ze.workingColorSpace){return Ze.workingToColorSpace(Wt.copy(this),t),e.r=Wt.r,e.g=Wt.g,e.b=Wt.b,e}getStyle(e=jt){Ze.workingToColorSpace(Wt.copy(this),e);let t=Wt.r,n=Wt.g,r=Wt.b;return e!==jt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(wi),this.setHSL(wi.h+e,wi.s+t,wi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(wi),e.getHSL(Ua);let n=As(wi.h,Ua.h,t),r=As(wi.s,Ua.s,t),s=As(wi.l,Ua.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Wt=new be;be.NAMES=ah;var nm=0,Un=class extends ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=Yr(),this.name="",this.type="Material",this.blending=Yi,this.side=si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ka,this.blendDst=$a,this.blendEquation=Ci,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new be(0,0,0),this.blendAlpha=0,this.depthFunc=Zi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xi,this.stencilZFail=Xi,this.stencilZPass=Xi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Yi&&(n.blending=this.blending),this.side!==si&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ka&&(n.blendSrc=this.blendSrc),this.blendDst!==$a&&(n.blendDst=this.blendDst),this.blendEquation!==Ci&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Zi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==xc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Xi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Xi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Xi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},en=class extends Un{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=na,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var wt=new O,Fa=new qe,im=0,gt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:im++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=gc,this.updateRanges=[],this.gpuType=Bn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Fa.fromBufferAttribute(this,t),Fa.applyMatrix3(e),this.setXY(t,Fa.x,Fa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix3(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix4(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyNormalMatrix(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.transformDirection(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Lr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=$t(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Lr(t,this.array)),t}setX(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Lr(t,this.array)),t}setY(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Lr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Lr(t,this.array)),t}setW(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=$t(t,this.array),n=$t(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=$t(t,this.array),n=$t(n,this.array),r=$t(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=$t(t,this.array),n=$t(n,this.array),r=$t(r,this.array),s=$t(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==gc&&(e.usage=this.usage),e}};var Us=class extends gt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Fs=class extends gt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var et=class extends gt{constructor(e,t,n){super(new Float32Array(e),t,n)}},rm=0,Mn=new nt,ac=new Et,Ar=new O,dn=new Wn,ys=new Wn,Lt=new O,Ct=class i extends ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=Yr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Bc(e)?Fs:Us)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new He().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Mn.makeRotationFromQuaternion(e),this.applyMatrix4(Mn),this}rotateX(e){return Mn.makeRotationX(e),this.applyMatrix4(Mn),this}rotateY(e){return Mn.makeRotationY(e),this.applyMatrix4(Mn),this}rotateZ(e){return Mn.makeRotationZ(e),this.applyMatrix4(Mn),this}translate(e,t,n){return Mn.makeTranslation(e,t,n),this.applyMatrix4(Mn),this}scale(e,t,n){return Mn.makeScale(e,t,n),this.applyMatrix4(Mn),this}lookAt(e){return ac.lookAt(e),ac.updateMatrix(),this.applyMatrix4(ac.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ar).negate(),this.translate(Ar.x,Ar.y,Ar.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new et(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];dn.setFromBufferAttribute(s),this.morphTargetsRelative?(Lt.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(Lt),Lt.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(Lt)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(dn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];ys.setFromBufferAttribute(o),this.morphTargetsRelative?(Lt.addVectors(dn.min,ys.min),dn.expandByPoint(Lt),Lt.addVectors(dn.max,ys.max),dn.expandByPoint(Lt)):(dn.expandByPoint(ys.min),dn.expandByPoint(ys.max))}dn.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)Lt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Lt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)Lt.fromBufferAttribute(o,c),l&&(Ar.fromBufferAttribute(e,c),Lt.add(Ar)),r=Math.max(r,n.distanceToSquared(Lt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new gt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let I=0;I<n.count;I++)o[I]=new O,l[I]=new O;let c=new O,f=new O,u=new O,h=new qe,p=new qe,x=new qe,g=new O,m=new O;function d(I,v,_){c.fromBufferAttribute(n,I),f.fromBufferAttribute(n,v),u.fromBufferAttribute(n,_),h.fromBufferAttribute(s,I),p.fromBufferAttribute(s,v),x.fromBufferAttribute(s,_),f.sub(c),u.sub(c),p.sub(h),x.sub(h);let C=1/(p.x*x.y-x.x*p.y);isFinite(C)&&(g.copy(f).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(C),m.copy(u).multiplyScalar(p.x).addScaledVector(f,-x.x).multiplyScalar(C),o[I].add(g),o[v].add(g),o[_].add(g),l[I].add(m),l[v].add(m),l[_].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let I=0,v=T.length;I<v;++I){let _=T[I],C=_.start,y=_.count;for(let S=C,b=C+y;S<b;S+=3)d(e.getX(S+0),e.getX(S+1),e.getX(S+2))}let A=new O,M=new O,R=new O,P=new O;function L(I){R.fromBufferAttribute(r,I),P.copy(R);let v=o[I];A.copy(v),A.sub(R.multiplyScalar(R.dot(v))).normalize(),M.crossVectors(P,v);let C=M.dot(l[I])<0?-1:1;a.setXYZW(I,A.x,A.y,A.z,C)}for(let I=0,v=T.length;I<v;++I){let _=T[I],C=_.start,y=_.count;for(let S=C,b=C+y;S<b;S+=3)L(e.getX(S+0)),L(e.getX(S+1)),L(e.getX(S+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new gt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);let r=new O,s=new O,a=new O,o=new O,l=new O,c=new O,f=new O,u=new O;if(e)for(let h=0,p=e.count;h<p;h+=3){let x=e.getX(h+0),g=e.getX(h+1),m=e.getX(h+2);r.fromBufferAttribute(t,x),s.fromBufferAttribute(t,g),a.fromBufferAttribute(t,m),f.subVectors(a,s),u.subVectors(r,s),f.cross(u),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),o.add(f),l.add(f),c.add(f),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,p=t.count;h<p;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),f.subVectors(a,s),u.subVectors(r,s),f.cross(u),n.setXYZ(h+0,f.x,f.y,f.z),n.setXYZ(h+1,f.x,f.y,f.z),n.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Lt.fromBufferAttribute(e,t),Lt.normalize(),e.setXYZ(t,Lt.x,Lt.y,Lt.z)}toNonIndexed(){function e(o,l){let c=o.array,f=o.itemSize,u=o.normalized,h=new c.constructor(l.length*f),p=0,x=0;for(let g=0,m=l.length;g<m;g++){o.isInterleavedBufferAttribute?p=l[g]*o.data.stride+o.offset:p=l[g]*f;for(let d=0;d<f;d++)h[x++]=c[p++]}return new gt(h,f,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,n);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let f=0,u=c.length;f<u;f++){let h=c[f],p=e(h,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let u=0,h=c.length;u<h;u++){let p=c[u];f.push(p.toJSON(e.data))}f.length>0&&(r[l]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let f=r[c];this.setAttribute(c,f.clone(t))}let s=e.morphAttributes;for(let c in s){let f=[],u=s[c];for(let h=0,p=u.length;h<p;h++)f.push(u[h].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,f=a.length;c<f;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},nd=new nt,Wi=new Ls,Ba=new li,id=new O,Na=new O,Oa=new O,ka=new O,oc=new O,za=new O,rd=new O,Ha=new O,st=class extends Et{constructor(e=new Ct,t=new en){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){za.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let f=o[l],u=s[l];f!==0&&(oc.fromBufferAttribute(u,e),a?za.addScaledVector(oc,f):za.addScaledVector(oc.sub(t),f))}t.add(za)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ba.copy(n.boundingSphere),Ba.applyMatrix4(s),Wi.copy(e.ray).recast(e.near),!(Ba.containsPoint(Wi.origin)===!1&&(Wi.intersectSphere(Ba,id)===null||Wi.origin.distanceToSquared(id)>(e.far-e.near)**2))&&(nd.copy(s).invert(),Wi.copy(e.ray).applyMatrix4(nd),!(n.boundingBox!==null&&Wi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Wi)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,f=s.attributes.uv1,u=s.attributes.normal,h=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,g=h.length;x<g;x++){let m=h[x],d=a[m.materialIndex],T=Math.max(m.start,p.start),A=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let M=T,R=A;M<R;M+=3){let P=o.getX(M),L=o.getX(M+1),I=o.getX(M+2);r=Va(this,d,e,n,c,f,u,P,L,I),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let x=Math.max(0,p.start),g=Math.min(o.count,p.start+p.count);for(let m=x,d=g;m<d;m+=3){let T=o.getX(m),A=o.getX(m+1),M=o.getX(m+2);r=Va(this,a,e,n,c,f,u,T,A,M),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,g=h.length;x<g;x++){let m=h[x],d=a[m.materialIndex],T=Math.max(m.start,p.start),A=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let M=T,R=A;M<R;M+=3){let P=M,L=M+1,I=M+2;r=Va(this,d,e,n,c,f,u,P,L,I),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let x=Math.max(0,p.start),g=Math.min(l.count,p.start+p.count);for(let m=x,d=g;m<d;m+=3){let T=m,A=m+1,M=m+2;r=Va(this,a,e,n,c,f,u,T,A,M),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function sm(i,e,t,n,r,s,a,o){let l;if(e.side===Nt?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,e.side===si,o),l===null)return null;Ha.copy(o),Ha.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ha);return c<t.near||c>t.far?null:{distance:c,point:Ha.clone(),object:i}}function Va(i,e,t,n,r,s,a,o,l,c){i.getVertexPosition(o,Na),i.getVertexPosition(l,Oa),i.getVertexPosition(c,ka);let f=sm(i,e,t,n,Na,Oa,ka,rd);if(f){let u=new O;Ai.getBarycoord(rd,Na,Oa,ka,u),r&&(f.uv=Ai.getInterpolatedAttribute(r,o,l,c,u,new qe)),s&&(f.uv1=Ai.getInterpolatedAttribute(s,o,l,c,u,new qe)),a&&(f.normal=Ai.getInterpolatedAttribute(a,o,l,c,u,new O),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new O,materialIndex:0};Ai.getNormal(Na,Oa,ka,h.normal),f.face=h,f.barycoord=u}return f}var Sn=class i extends Ct{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],f=[],u=[],h=0,p=0;x("z","y","x",-1,-1,n,t,e,a,s,0),x("z","y","x",1,-1,n,t,-e,a,s,1),x("x","z","y",1,1,e,n,t,r,a,2),x("x","z","y",1,-1,e,n,-t,r,a,3),x("x","y","z",1,-1,e,t,n,r,s,4),x("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new et(c,3)),this.setAttribute("normal",new et(f,3)),this.setAttribute("uv",new et(u,2));function x(g,m,d,T,A,M,R,P,L,I,v){let _=M/L,C=R/I,y=M/2,S=R/2,b=P/2,D=L+1,F=I+1,z=0,B=0,W=new O;for(let Z=0;Z<F;Z++){let J=Z*C-S;for(let oe=0;oe<D;oe++){let Fe=oe*_-y;W[g]=Fe*T,W[m]=J*A,W[d]=b,c.push(W.x,W.y,W.z),W[g]=0,W[m]=0,W[d]=P>0?1:-1,f.push(W.x,W.y,W.z),u.push(oe/L),u.push(1-Z/I),z+=1}}for(let Z=0;Z<I;Z++)for(let J=0;J<L;J++){let oe=h+J+D*Z,Fe=h+J+D*(Z+1),le=h+(J+1)+D*(Z+1),ye=h+(J+1)+D*Z;l.push(oe,Fe,ye),l.push(Fe,le,ye),B+=6}o.addGroup(p,B,v),p+=B,h+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function rr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function qt(i){let e={};for(let t=0;t<i.length;t++){let n=rr(i[t]);for(let r in n)e[r]=n[r]}return e}function am(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Nc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ze.workingColorSpace}var oh={clone:rr,merge:qt},om=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,on=class extends Un{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=om,this.fragmentShader=lm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=rr(e.uniforms),this.uniformsGroups=am(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Bs=class extends Et{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nt,this.projectionMatrix=new nt,this.projectionMatrixInverse=new nt,this.coordinateSystem=Ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ti=new O,sd=new qe,ad=new qe,At=class extends Bs{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Fr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ts*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Fr*2*Math.atan(Math.tan(Ts*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ti.x,Ti.y).multiplyScalar(-e/Ti.z),Ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ti.x,Ti.y).multiplyScalar(-e/Ti.z)}getViewSize(e,t){return this.getViewBounds(e,sd,ad),t.subVectors(ad,sd)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ts*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Er=-90,Cr=1,io=class extends Et{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new At(Er,Cr,e,t);r.layers=this.layers,this.add(r);let s=new At(Er,Cr,e,t);s.layers=this.layers,this.add(s);let a=new At(Er,Cr,e,t);a.layers=this.layers,this.add(a);let o=new At(Er,Cr,e,t);o.layers=this.layers,this.add(o);let l=new At(Er,Cr,e,t);l.layers=this.layers,this.add(l);let c=new At(Er,Cr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===Ln)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Rs)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,f]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,r),e.render(t,f),e.setRenderTarget(u,h,p),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Ns=class extends Qt{constructor(e=[],t=nr,n,r,s,a,o,l,c,f){super(e,t,n,r,s,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ro=class extends Gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Ns(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Sn(5,5,5),s=new on({name:"CubemapFromEquirect",uniforms:rr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Nt,blending:fi});s.uniforms.tEquirect.value=t;let a=new st(r,s),o=t.minFilter;return t.minFilter===Tn&&(t.minFilter=Bt),new io(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},Dn=class extends Et{constructor(){super(),this.isGroup=!0,this.type="Group"}},cm={type:"move"},Or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,n),d=this._getHandJoint(c,g);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let f=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],h=f.position.distanceTo(u.position),p=.02,x=.005;c.inputState.pinching&&h>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(cm)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Dn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Os=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new be(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ki=class extends Et{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hn,this.environmentIntensity=1,this.environmentRotation=new hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var bn=class extends Qt{constructor(e=null,t=1,n=1,r,s,a,o,l,c=an,f=an,u,h){super(null,a,o,l,c,f,r,s,u,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var kr=class extends gt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Rr=new nt,od=new nt,Ga=[],ld=new Wn,fm=new nt,Ms=new st,Ss=new li,ks=class extends st{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new kr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,fm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Wn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Rr),ld.copy(e.boundingBox).applyMatrix4(Rr),this.boundingBox.union(ld)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new li),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Rr),Ss.copy(e.boundingSphere).applyMatrix4(Rr),this.boundingSphere.union(Ss)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Ms.geometry=this.geometry,Ms.material=this.material,Ms.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ss.copy(this.boundingSphere),Ss.applyMatrix4(n),e.ray.intersectsSphere(Ss)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Rr),od.multiplyMatrices(n,Rr),Ms.matrixWorld=od,Ms.raycast(e,Ga);for(let a=0,o=Ga.length;a<o;a++){let l=Ga[a];l.instanceId=s,l.object=this,t.push(l)}Ga.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new kr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new bn(new Float32Array(r*this.count),r,this.count,Fo,Bn));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},lc=new O,um=new O,dm=new He,Hn=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=lc.subVectors(n,t).cross(um.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(lc),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||dm.getNormalMatrix(e),r=this.coplanarPoint(lc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},qi=new li,hm=new qe(.5,.5),Wa=new O,zr=class{constructor(e=new Hn,t=new Hn,n=new Hn,r=new Hn,s=new Hn,a=new Hn){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ln,n=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],f=s[4],u=s[5],h=s[6],p=s[7],x=s[8],g=s[9],m=s[10],d=s[11],T=s[12],A=s[13],M=s[14],R=s[15];if(r[0].setComponents(c-a,p-f,d-x,R-T).normalize(),r[1].setComponents(c+a,p+f,d+x,R+T).normalize(),r[2].setComponents(c+o,p+u,d+g,R+A).normalize(),r[3].setComponents(c-o,p-u,d-g,R-A).normalize(),n)r[4].setComponents(l,h,m,M).normalize(),r[5].setComponents(c-l,p-h,d-m,R-M).normalize();else if(r[4].setComponents(c-l,p-h,d-m,R-M).normalize(),t===Ln)r[5].setComponents(c+l,p+h,d+m,R+M).normalize();else if(t===Rs)r[5].setComponents(l,h,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),qi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qi)}intersectsSprite(e){qi.center.set(0,0,0);let t=hm.distanceTo(e.center);return qi.radius=.7071067811865476+t,qi.applyMatrix4(e.matrixWorld),this.intersectsSphere(qi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Wa.x=r.normal.x>0?e.max.x:e.min.x,Wa.y=r.normal.y>0?e.max.y:e.min.y,Wa.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Wa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Hr=class extends Un{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new be(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},so=new O,ao=new O,cd=new nt,bs=new Ls,qa=new li,cc=new O,fd=new O,oo=class extends Et{constructor(e=new Ct,t=new Hr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)so.fromBufferAttribute(t,r-1),ao.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=so.distanceTo(ao);e.setAttribute("lineDistance",new et(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qa.copy(n.boundingSphere),qa.applyMatrix4(r),qa.radius+=s,e.ray.intersectsSphere(qa)===!1)return;cd.copy(r).invert(),bs.copy(e.ray).applyMatrix4(cd);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,f=n.index,h=n.attributes.position;if(f!==null){let p=Math.max(0,a.start),x=Math.min(f.count,a.start+a.count);for(let g=p,m=x-1;g<m;g+=c){let d=f.getX(g),T=f.getX(g+1),A=Xa(this,e,bs,l,d,T,g);A&&t.push(A)}if(this.isLineLoop){let g=f.getX(x-1),m=f.getX(p),d=Xa(this,e,bs,l,g,m,x-1);d&&t.push(d)}}else{let p=Math.max(0,a.start),x=Math.min(h.count,a.start+a.count);for(let g=p,m=x-1;g<m;g+=c){let d=Xa(this,e,bs,l,g,g+1,g);d&&t.push(d)}if(this.isLineLoop){let g=Xa(this,e,bs,l,x-1,p,x-1);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Xa(i,e,t,n,r,s,a){let o=i.geometry.attributes.position;if(so.fromBufferAttribute(o,r),ao.fromBufferAttribute(o,s),t.distanceSqToSegment(so,ao,cc,fd)>n)return;cc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(cc);if(!(c<e.near||c>e.far))return{distance:c,point:fd.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var ud=new O,dd=new O,zs=class extends oo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)ud.fromBufferAttribute(t,r),dd.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+ud.distanceTo(dd);e.setAttribute("lineDistance",new et(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Hs=class extends Qt{constructor(e,t,n,r,s,a,o,l,c){super(e,t,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Vs=class extends Qt{constructor(e,t,n=Li,r,s,a,o=an,l=an,c,f=Ur,u=1){if(f!==Ur&&f!==Xr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:u};super(h,r,s,a,o,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Nr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Gs=class extends Qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var ci=class i extends Ct{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let f=[],u=[],h=[],p=[],x=0,g=[],m=n/2,d=0;T(),a===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(f),this.setAttribute("position",new et(u,3)),this.setAttribute("normal",new et(h,3)),this.setAttribute("uv",new et(p,2));function T(){let M=new O,R=new O,P=0,L=(t-e)/n;for(let I=0;I<=s;I++){let v=[],_=I/s,C=_*(t-e)+e;for(let y=0;y<=r;y++){let S=y/r,b=S*l+o,D=Math.sin(b),F=Math.cos(b);R.x=C*D,R.y=-_*n+m,R.z=C*F,u.push(R.x,R.y,R.z),M.set(D,L,F).normalize(),h.push(M.x,M.y,M.z),p.push(S,1-_),v.push(x++)}g.push(v)}for(let I=0;I<r;I++)for(let v=0;v<s;v++){let _=g[v][I],C=g[v+1][I],y=g[v+1][I+1],S=g[v][I+1];(e>0||v!==0)&&(f.push(_,C,S),P+=3),(t>0||v!==s-1)&&(f.push(C,y,S),P+=3)}c.addGroup(d,P,0),d+=P}function A(M){let R=x,P=new qe,L=new O,I=0,v=M===!0?e:t,_=M===!0?1:-1;for(let y=1;y<=r;y++)u.push(0,m*_,0),h.push(0,_,0),p.push(.5,.5),x++;let C=x;for(let y=0;y<=r;y++){let b=y/r*l+o,D=Math.cos(b),F=Math.sin(b);L.x=v*F,L.y=m*_,L.z=v*D,u.push(L.x,L.y,L.z),h.push(0,_,0),P.x=D*.5+.5,P.y=F*.5*_+.5,p.push(P.x,P.y),x++}for(let y=0;y<r;y++){let S=R+y,b=C+y;M===!0?f.push(b,b+1,S):f.push(b+1,b,S),I+=3}c.addGroup(d,I,M===!0?1:2),d+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ws=class i extends ci{constructor(e=1,t=1,n=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},qs=class i extends Ct{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],a=[];o(r),c(n),f(),this.setAttribute("position",new et(s,3)),this.setAttribute("normal",new et(s.slice(),3)),this.setAttribute("uv",new et(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(T){let A=new O,M=new O,R=new O;for(let P=0;P<t.length;P+=3)p(t[P+0],A),p(t[P+1],M),p(t[P+2],R),l(A,M,R,T)}function l(T,A,M,R){let P=R+1,L=[];for(let I=0;I<=P;I++){L[I]=[];let v=T.clone().lerp(M,I/P),_=A.clone().lerp(M,I/P),C=P-I;for(let y=0;y<=C;y++)y===0&&I===P?L[I][y]=v:L[I][y]=v.clone().lerp(_,y/C)}for(let I=0;I<P;I++)for(let v=0;v<2*(P-I)-1;v++){let _=Math.floor(v/2);v%2===0?(h(L[I][_+1]),h(L[I+1][_]),h(L[I][_])):(h(L[I][_+1]),h(L[I+1][_+1]),h(L[I+1][_]))}}function c(T){let A=new O;for(let M=0;M<s.length;M+=3)A.x=s[M+0],A.y=s[M+1],A.z=s[M+2],A.normalize().multiplyScalar(T),s[M+0]=A.x,s[M+1]=A.y,s[M+2]=A.z}function f(){let T=new O;for(let A=0;A<s.length;A+=3){T.x=s[A+0],T.y=s[A+1],T.z=s[A+2];let M=m(T)/2/Math.PI+.5,R=d(T)/Math.PI+.5;a.push(M,1-R)}x(),u()}function u(){for(let T=0;T<a.length;T+=6){let A=a[T+0],M=a[T+2],R=a[T+4],P=Math.max(A,M,R),L=Math.min(A,M,R);P>.9&&L<.1&&(A<.2&&(a[T+0]+=1),M<.2&&(a[T+2]+=1),R<.2&&(a[T+4]+=1))}}function h(T){s.push(T.x,T.y,T.z)}function p(T,A){let M=T*3;A.x=e[M+0],A.y=e[M+1],A.z=e[M+2]}function x(){let T=new O,A=new O,M=new O,R=new O,P=new qe,L=new qe,I=new qe;for(let v=0,_=0;v<s.length;v+=9,_+=6){T.set(s[v+0],s[v+1],s[v+2]),A.set(s[v+3],s[v+4],s[v+5]),M.set(s[v+6],s[v+7],s[v+8]),P.set(a[_+0],a[_+1]),L.set(a[_+2],a[_+3]),I.set(a[_+4],a[_+5]),R.copy(T).add(A).add(M).divideScalar(3);let C=m(R);g(P,_+0,T,C),g(L,_+2,A,C),g(I,_+4,M,C)}}function g(T,A,M,R){R<0&&T.x===1&&(a[A]=T.x-1),M.x===0&&M.z===0&&(a[A]=R/2/Math.PI+.5)}function m(T){return Math.atan2(T.z,-T.x)}function d(T){return Math.atan2(-T.y,Math.sqrt(T.x*T.x+T.z*T.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},$i=class i extends qs{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Xs=class i extends qs{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},wn=class i extends Ct{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,f=l+1,u=e/o,h=t/l,p=[],x=[],g=[],m=[];for(let d=0;d<f;d++){let T=d*h-a;for(let A=0;A<c;A++){let M=A*u-s;x.push(M,-T,0),g.push(0,0,1),m.push(A/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let T=0;T<o;T++){let A=T+c*d,M=T+c*(d+1),R=T+1+c*(d+1),P=T+1+c*d;p.push(A,M,P),p.push(M,R,P)}this.setIndex(p),this.setAttribute("position",new et(x,3)),this.setAttribute("normal",new et(g,3)),this.setAttribute("uv",new et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ys=class i extends Ct{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,f=[],u=new O,h=new O,p=[],x=[],g=[],m=[];for(let d=0;d<=n;d++){let T=[],A=d/n,M=0;d===0&&a===0?M=.5/t:d===n&&l===Math.PI&&(M=-.5/t);for(let R=0;R<=t;R++){let P=R/t;u.x=-e*Math.cos(r+P*s)*Math.sin(a+A*o),u.y=e*Math.cos(a+A*o),u.z=e*Math.sin(r+P*s)*Math.sin(a+A*o),x.push(u.x,u.y,u.z),h.copy(u).normalize(),g.push(h.x,h.y,h.z),m.push(P+M,1-A),T.push(c++)}f.push(T)}for(let d=0;d<n;d++)for(let T=0;T<t;T++){let A=f[d][T+1],M=f[d][T],R=f[d+1][T],P=f[d+1][T+1];(d!==0||a>0)&&p.push(A,M,P),(d!==n-1||l<Math.PI)&&p.push(M,R,P)}this.setIndex(p),this.setAttribute("position",new et(x,3)),this.setAttribute("normal",new et(g,3)),this.setAttribute("uv",new et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Zs=class i extends Ct{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let a=[],o=[],l=[],c=[],f=new O,u=new O,h=new O;for(let p=0;p<=n;p++)for(let x=0;x<=r;x++){let g=x/r*s,m=p/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(g),u.y=(e+t*Math.cos(m))*Math.sin(g),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),f.x=e*Math.cos(g),f.y=e*Math.sin(g),h.subVectors(u,f).normalize(),l.push(h.x,h.y,h.z),c.push(x/r),c.push(p/n)}for(let p=1;p<=n;p++)for(let x=1;x<=r;x++){let g=(r+1)*p+x-1,m=(r+1)*(p-1)+x-1,d=(r+1)*(p-1)+x,T=(r+1)*p+x;a.push(g,m,T),a.push(m,d,T)}this.setIndex(a),this.setAttribute("position",new et(o,3)),this.setAttribute("normal",new et(l,3)),this.setAttribute("uv",new et(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Js=class extends Un{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ca,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ks=class extends Un{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new be(16777215),this.specular=new be(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ca,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=na,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ri=class extends Un{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ca,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=na,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},lo=class extends Un{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},co=class extends Un{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ya(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function pm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ji=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];e:{t:{let a;n:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},fo=class extends ji{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hc,endingEnd:hc}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case pc:s=e,o=2*t-n;break;case mc:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case pc:a=e,l=2*n-t;break;case mc:a=1,l=n+r[1]-r[0];break;default:a=e-1,l=t}let c=(n-t)*.5,f=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*f,this._offsetNext=a*f}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,p=this._weightNext,x=(n-t)/(r-t),g=x*x,m=g*x,d=-h*m+2*h*g-h*x,T=(1+h)*m+(-1.5-2*h)*g+(-.5+h)*x+1,A=(-1-p)*m+(1.5+p)*g+.5*x,M=p*m-p*g;for(let R=0;R!==o;++R)s[R]=d*a[f+R]+T*a[c+R]+A*a[l+R]+M*a[u+R];return s}},uo=class extends ji{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=(n-t)/(r-t),u=1-f;for(let h=0;h!==o;++h)s[h]=a[c+h]*u+a[l+h]*f;return s}},ho=class extends ji{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},pn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ya(t,this.TimeBufferType),this.values=Ya(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ya(e.times,Array),values:Ya(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ho(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new uo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new fo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Es:t=this.InterpolantFactoryMethodDiscrete;break;case Qa:t=this.InterpolantFactoryMethodLinear;break;case Ja:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Es;case this.InterpolantFactoryMethodLinear:return Qa;case this.InterpolantFactoryMethodSmooth:return Ja}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&pm(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ja,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],f=e[o+1];if(c!==f&&(o!==1||c!==e[0]))if(r)l=!0;else{let u=o*n,h=u-n,p=u+n;for(let x=0;x!==n;++x){let g=t[u+x];if(g!==t[h+x]||g!==t[p+x]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,h=a*n;for(let p=0;p!==n;++p)t[h+p]=t[u+p]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};pn.prototype.ValueTypeName="";pn.prototype.TimeBufferType=Float32Array;pn.prototype.ValueBufferType=Float32Array;pn.prototype.DefaultInterpolation=Qa;var Pi=class extends pn{constructor(e,t,n){super(e,t,n)}};Pi.prototype.ValueTypeName="bool";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=Es;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var po=class extends pn{constructor(e,t,n,r){super(e,t,n,r)}};po.prototype.ValueTypeName="color";var mo=class extends pn{constructor(e,t,n,r){super(e,t,n,r)}};mo.prototype.ValueTypeName="number";var xo=class extends ji{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(r-t),c=e*o;for(let f=c+o;c!==f;c+=4)oi.slerpFlat(s,0,a,c-o,a,c,l);return s}},$s=class extends pn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new xo(this.times,this.values,this.getValueSize(),e)}};$s.prototype.ValueTypeName="quaternion";$s.prototype.InterpolantFactoryMethodSmooth=void 0;var Ii=class extends pn{constructor(e,t,n){super(e,t,n)}};Ii.prototype.ValueTypeName="string";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=Es;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var go=class extends pn{constructor(e,t,n,r){super(e,t,n,r)}};go.prototype.ValueTypeName="vector";var _o=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(f){o++,s===!1&&r.onStart!==void 0&&r.onStart(f,a,o),s=!0},this.itemEnd=function(f){a++,r.onProgress!==void 0&&r.onProgress(f,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(f){r.onError!==void 0&&r.onError(f)},this.resolveURL=function(f){return l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,u){return c.push(f,u),this},this.removeHandler=function(f){let u=c.indexOf(f);return u!==-1&&c.splice(u,2),this},this.getHandler=function(f){for(let u=0,h=c.length;u<h;u+=2){let p=c[u],x=c[u+1];if(p.global&&(p.lastIndex=0),p.test(f))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},lh=new _o,vo=class{constructor(e){this.manager=e!==void 0?e:lh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};vo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Vr=class extends Et{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new be(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Qi=class extends Vr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.groundColor=new be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},fc=new nt,hd=new O,pd=new O,yo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qe(512,512),this.mapType=Fn,this.map=null,this.mapPass=null,this.matrix=new nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zr,this._frameExtents=new qe(1,1),this._viewportCount=1,this._viewports=[new je(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;hd.setFromMatrixPosition(e.matrixWorld),t.position.copy(hd),pd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(pd),t.updateMatrixWorld(),fc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(fc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(fc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var md=new nt,ws=new O,uc=new O,_c=class extends yo{constructor(){super(new At(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new qe(4,2),this._viewportCount=6,this._viewports=[new je(2,1,1,1),new je(0,1,1,1),new je(3,1,1,1),new je(1,1,1,1),new je(3,0,1,1),new je(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),ws.setFromMatrixPosition(e.matrixWorld),n.position.copy(ws),uc.copy(n.position),uc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(uc),n.updateMatrixWorld(),r.makeTranslation(-ws.x,-ws.y,-ws.z),md.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(md,n.coordinateSystem,n.reversedDepth)}},er=class extends Vr{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new _c}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},js=class extends Bs{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},vc=class extends yo{constructor(){super(new js(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},tr=class extends Vr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.shadow=new vc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Mo=class extends At{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Oc="\\[\\]\\.:\\/",mm=new RegExp("["+Oc+"]","g"),kc="[^"+Oc+"]",xm="[^"+Oc.replace("\\.","")+"]",gm=/((?:WC+[\/:])*)/.source.replace("WC",kc),_m=/(WCOD+)?/.source.replace("WCOD",xm),vm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",kc),ym=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",kc),Mm=new RegExp("^"+gm+_m+vm+ym+"$"),Sm=["material","materials","bones","map"],yc=class{constructor(e,t,n){let r=n||ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ct=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(mm,"")}static parseTrackName(e){let t=Mm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Sm.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===c){c=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ct.Composite=yc;ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ct.prototype.GetterByBindingType=[ct.prototype._getValue_direct,ct.prototype._getValue_array,ct.prototype._getValue_arrayElement,ct.prototype._getValue_toArray];ct.prototype.SetterByBindingTypeAndVersioning=[[ct.prototype._setValue_direct,ct.prototype._setValue_direct_setNeedsUpdate,ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_array,ct.prototype._setValue_array_setNeedsUpdate,ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_arrayElement,ct.prototype._setValue_arrayElement_setNeedsUpdate,ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_fromArray,ct.prototype._setValue_fromArray_setNeedsUpdate,ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var W_=new Float32Array(1);var xd=new O,Za=new O,Pr=new O,Ir=new O,dc=new O,bm=new O,wm=new O,Qs=class{constructor(e=new O,t=new O){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){xd.subVectors(e,this.start),Za.subVectors(this.end,this.start);let n=Za.dot(Za),s=Za.dot(xd)/n;return t&&(s=ze(s,0,1)),s}closestPointToPoint(e,t,n){let r=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(r).add(this.start)}distanceSqToLine3(e,t=bm,n=wm){let r=10000000000000001e-32,s,a,o=this.start,l=e.start,c=this.end,f=e.end;Pr.subVectors(c,o),Ir.subVectors(f,l),dc.subVectors(o,l);let u=Pr.dot(Pr),h=Ir.dot(Ir),p=Ir.dot(dc);if(u<=r&&h<=r)return t.copy(o),n.copy(l),t.sub(n),t.dot(t);if(u<=r)s=0,a=p/h,a=ze(a,0,1);else{let x=Pr.dot(dc);if(h<=r)a=0,s=ze(-x/u,0,1);else{let g=Pr.dot(Ir),m=u*h-g*g;m!==0?s=ze((g*p-x*h)/m,0,1):s=0,a=(g*s+p)/h,a<0?(a=0,s=ze(-x/u,0,1)):a>1&&(a=1,s=ze((g-x)/u,0,1))}}return t.copy(o).add(Pr.multiplyScalar(s)),n.copy(l).add(Ir.multiplyScalar(a)),t.sub(n),t.dot(t)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function zc(i,e,t,n){let r=Tm(n);switch(t){case Pc:return i*e;case Fo:return i*e/r.components*r.byteLength;case Bo:return i*e/r.components*r.byteLength;case Lc:return i*e*2/r.components*r.byteLength;case No:return i*e*2/r.components*r.byteLength;case Ic:return i*e*3/r.components*r.byteLength;case An:return i*e*4/r.components*r.byteLength;case Oo:return i*e*4/r.components*r.byteLength;case sa:case aa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case oa:case la:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case zo:case Vo:return Math.max(i,16)*Math.max(e,8)/4;case ko:case Ho:return Math.max(i,8)*Math.max(e,8)/2;case Go:case Wo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case qo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Zo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Jo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ko:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case $o:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case jo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Qo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case el:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case tl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case nl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case il:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case rl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case sl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case al:case ol:case ll:return Math.ceil(i/4)*Math.ceil(e/4)*16;case cl:case fl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ul:case dl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Tm(i){switch(i){case Fn:case Ac:return{byteLength:1,components:1};case Gr:case Ec:case Wr:return{byteLength:2,components:1};case Do:case Uo:return{byteLength:2,components:4};case Li:case Lo:case Bn:return{byteLength:4,components:1};case Cc:case Rc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Lh(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Lm(i){let e=new WeakMap;function t(o,l){let c=o.array,f=o.usage,u=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,f),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let f=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,f);else{u.sort((p,x)=>p.start-x.start);let h=0;for(let p=1;p<u.length;p++){let x=u[h],g=u[p];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++h,u[h]=g)}u.length=h+1;for(let p=0,x=u.length;p<x;p++){let g=u[p];i.bufferSubData(c,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var Dm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Um=`#ifdef USE_ALPHAHASH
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
#endif`,Fm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Om=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,km=`#ifdef USE_AOMAP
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
#endif`,zm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hm=`#ifdef USE_BATCHING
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
#endif`,Vm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xm=`#ifdef USE_IRIDESCENCE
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
#endif`,Ym=`#ifdef USE_BUMPMAP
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
#endif`,Zm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$m=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Qm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,e0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,t0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,n0=`#define PI 3.141592653589793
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
} // validated`,i0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,r0=`vec3 transformedNormal = objectNormal;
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
#endif`,s0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,a0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,o0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,l0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,c0="gl_FragColor = linearToOutputTexel( gl_FragColor );",f0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,u0=`#ifdef USE_ENVMAP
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
#endif`,d0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,h0=`#ifdef USE_ENVMAP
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
#endif`,p0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,m0=`#ifdef USE_ENVMAP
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
#endif`,x0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,g0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,v0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,y0=`#ifdef USE_GRADIENTMAP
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
}`,M0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,S0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,b0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,w0=`uniform bool receiveShadow;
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
#endif`,T0=`#ifdef USE_ENVMAP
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
#endif`,A0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,E0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,C0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,R0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,P0=`PhysicalMaterial material;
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
#endif`,I0=`struct PhysicalMaterial {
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
}`,L0=`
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
#endif`,D0=`#if defined( RE_IndirectDiffuse )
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
#endif`,U0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,F0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,B0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,N0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,O0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,k0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,z0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,H0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,V0=`#if defined( USE_POINTS_UV )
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
#endif`,G0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,W0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,q0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,X0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Y0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Z0=`#ifdef USE_MORPHTARGETS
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
#endif`,J0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,K0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,j0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Q0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ex=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,tx=`#ifdef USE_NORMALMAP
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
#endif`,nx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ix=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ax=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ox=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,lx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ux=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,px=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gx=`float getShadowMask() {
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
}`,_x=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vx=`#ifdef USE_SKINNING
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
#endif`,yx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Mx=`#ifdef USE_SKINNING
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
#endif`,Sx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ax=`#ifdef USE_TRANSMISSION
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
#endif`,Ex=`#ifdef USE_TRANSMISSION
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
#endif`,Cx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Px=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ix=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Lx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Dx=`uniform sampler2D t2D;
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
}`,Ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Bx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ox=`#include <common>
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
}`,kx=`#if DEPTH_PACKING == 3200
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
}`,zx=`#define DISTANCE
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
}`,Hx=`#define DISTANCE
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
}`,Vx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Gx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wx=`uniform float scale;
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
}`,qx=`uniform vec3 diffuse;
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
}`,Xx=`#include <common>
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
}`,Yx=`uniform vec3 diffuse;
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
}`,Zx=`#define LAMBERT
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
}`,Jx=`#define LAMBERT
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
}`,Kx=`#define MATCAP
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
}`,$x=`#define MATCAP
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
}`,jx=`#define NORMAL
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
}`,Qx=`#define NORMAL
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
}`,eg=`#define PHONG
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
}`,tg=`#define PHONG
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
}`,ng=`#define STANDARD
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
}`,ig=`#define STANDARD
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
}`,rg=`#define TOON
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
}`,sg=`#define TOON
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
}`,ag=`uniform float size;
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
}`,og=`uniform vec3 diffuse;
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
}`,lg=`#include <common>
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
}`,cg=`uniform vec3 color;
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
}`,fg=`uniform float rotation;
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
}`,ug=`uniform vec3 diffuse;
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
}`,We={alphahash_fragment:Dm,alphahash_pars_fragment:Um,alphamap_fragment:Fm,alphamap_pars_fragment:Bm,alphatest_fragment:Nm,alphatest_pars_fragment:Om,aomap_fragment:km,aomap_pars_fragment:zm,batching_pars_vertex:Hm,batching_vertex:Vm,begin_vertex:Gm,beginnormal_vertex:Wm,bsdfs:qm,iridescence_fragment:Xm,bumpmap_pars_fragment:Ym,clipping_planes_fragment:Zm,clipping_planes_pars_fragment:Jm,clipping_planes_pars_vertex:Km,clipping_planes_vertex:$m,color_fragment:jm,color_pars_fragment:Qm,color_pars_vertex:e0,color_vertex:t0,common:n0,cube_uv_reflection_fragment:i0,defaultnormal_vertex:r0,displacementmap_pars_vertex:s0,displacementmap_vertex:a0,emissivemap_fragment:o0,emissivemap_pars_fragment:l0,colorspace_fragment:c0,colorspace_pars_fragment:f0,envmap_fragment:u0,envmap_common_pars_fragment:d0,envmap_pars_fragment:h0,envmap_pars_vertex:p0,envmap_physical_pars_fragment:T0,envmap_vertex:m0,fog_vertex:x0,fog_pars_vertex:g0,fog_fragment:_0,fog_pars_fragment:v0,gradientmap_pars_fragment:y0,lightmap_pars_fragment:M0,lights_lambert_fragment:S0,lights_lambert_pars_fragment:b0,lights_pars_begin:w0,lights_toon_fragment:A0,lights_toon_pars_fragment:E0,lights_phong_fragment:C0,lights_phong_pars_fragment:R0,lights_physical_fragment:P0,lights_physical_pars_fragment:I0,lights_fragment_begin:L0,lights_fragment_maps:D0,lights_fragment_end:U0,logdepthbuf_fragment:F0,logdepthbuf_pars_fragment:B0,logdepthbuf_pars_vertex:N0,logdepthbuf_vertex:O0,map_fragment:k0,map_pars_fragment:z0,map_particle_fragment:H0,map_particle_pars_fragment:V0,metalnessmap_fragment:G0,metalnessmap_pars_fragment:W0,morphinstance_vertex:q0,morphcolor_vertex:X0,morphnormal_vertex:Y0,morphtarget_pars_vertex:Z0,morphtarget_vertex:J0,normal_fragment_begin:K0,normal_fragment_maps:$0,normal_pars_fragment:j0,normal_pars_vertex:Q0,normal_vertex:ex,normalmap_pars_fragment:tx,clearcoat_normal_fragment_begin:nx,clearcoat_normal_fragment_maps:ix,clearcoat_pars_fragment:rx,iridescence_pars_fragment:sx,opaque_fragment:ax,packing:ox,premultiplied_alpha_fragment:lx,project_vertex:cx,dithering_fragment:fx,dithering_pars_fragment:ux,roughnessmap_fragment:dx,roughnessmap_pars_fragment:hx,shadowmap_pars_fragment:px,shadowmap_pars_vertex:mx,shadowmap_vertex:xx,shadowmask_pars_fragment:gx,skinbase_vertex:_x,skinning_pars_vertex:vx,skinning_vertex:yx,skinnormal_vertex:Mx,specularmap_fragment:Sx,specularmap_pars_fragment:bx,tonemapping_fragment:wx,tonemapping_pars_fragment:Tx,transmission_fragment:Ax,transmission_pars_fragment:Ex,uv_pars_fragment:Cx,uv_pars_vertex:Rx,uv_vertex:Px,worldpos_vertex:Ix,background_vert:Lx,background_frag:Dx,backgroundCube_vert:Ux,backgroundCube_frag:Fx,cube_vert:Bx,cube_frag:Nx,depth_vert:Ox,depth_frag:kx,distanceRGBA_vert:zx,distanceRGBA_frag:Hx,equirect_vert:Vx,equirect_frag:Gx,linedashed_vert:Wx,linedashed_frag:qx,meshbasic_vert:Xx,meshbasic_frag:Yx,meshlambert_vert:Zx,meshlambert_frag:Jx,meshmatcap_vert:Kx,meshmatcap_frag:$x,meshnormal_vert:jx,meshnormal_frag:Qx,meshphong_vert:eg,meshphong_frag:tg,meshphysical_vert:ng,meshphysical_frag:ig,meshtoon_vert:rg,meshtoon_frag:sg,points_vert:ag,points_frag:og,shadow_vert:lg,shadow_frag:cg,sprite_vert:fg,sprite_frag:ug},fe={common:{diffuse:{value:new be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new be(16777215)},opacity:{value:1},center:{value:new qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},Xn={basic:{uniforms:qt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:qt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new be(0)}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:qt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new be(0)},specular:{value:new be(1118481)},shininess:{value:30}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:qt([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:qt([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new be(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:qt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:qt([fe.points,fe.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:qt([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:qt([fe.common,fe.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:qt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:qt([fe.sprite,fe.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distanceRGBA:{uniforms:qt([fe.common,fe.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distanceRGBA_vert,fragmentShader:We.distanceRGBA_frag},shadow:{uniforms:qt([fe.lights,fe.fog,{color:{value:new be(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};Xn.physical={uniforms:qt([Xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new be(0)},specularColor:{value:new be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};var hl={r:0,b:0,g:0},sr=new hn,dg=new nt;function hg(i,e,t,n,r,s,a){let o=new be(0),l=s===!0?0:1,c,f,u=null,h=0,p=null;function x(A){let M=A.isScene===!0?A.background:null;return M&&M.isTexture&&(M=(A.backgroundBlurriness>0?t:e).get(M)),M}function g(A){let M=!1,R=x(A);R===null?d(o,l):R&&R.isColor&&(d(R,1),M=!0);let P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(A,M){let R=x(M);R&&(R.isCubeTexture||R.mapping===ia)?(f===void 0&&(f=new st(new Sn(1,1,1),new on({name:"BackgroundCubeMaterial",uniforms:rr(Xn.backgroundCube.uniforms),vertexShader:Xn.backgroundCube.vertexShader,fragmentShader:Xn.backgroundCube.fragmentShader,side:Nt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(P,L,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(f)),sr.copy(M.backgroundRotation),sr.x*=-1,sr.y*=-1,sr.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(sr.y*=-1,sr.z*=-1),f.material.uniforms.envMap.value=R,f.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(dg.makeRotationFromEuler(sr)),f.material.toneMapped=Ze.getTransfer(R.colorSpace)!==Qe,(u!==R||h!==R.version||p!==i.toneMapping)&&(f.material.needsUpdate=!0,u=R,h=R.version,p=i.toneMapping),f.layers.enableAll(),A.unshift(f,f.geometry,f.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new st(new wn(2,2),new on({name:"BackgroundMaterial",uniforms:rr(Xn.background.uniforms),vertexShader:Xn.background.vertexShader,fragmentShader:Xn.background.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Ze.getTransfer(R.colorSpace)!==Qe,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(u!==R||h!==R.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=R,h=R.version,p=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function d(A,M){A.getRGB(hl,Nc(i)),n.buffers.color.setClear(hl.r,hl.g,hl.b,M,a)}function T(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(A,M=1){o.set(A),l=M,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,d(o,l)},render:g,addToRenderList:m,dispose:T}}function pg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=h(null),s=r,a=!1;function o(_,C,y,S,b){let D=!1,F=u(S,y,C);s!==F&&(s=F,c(s.object)),D=p(_,S,y,b),D&&x(_,S,y,b),b!==null&&e.update(b,i.ELEMENT_ARRAY_BUFFER),(D||a)&&(a=!1,M(_,C,y,S),b!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(b).buffer))}function l(){return i.createVertexArray()}function c(_){return i.bindVertexArray(_)}function f(_){return i.deleteVertexArray(_)}function u(_,C,y){let S=y.wireframe===!0,b=n[_.id];b===void 0&&(b={},n[_.id]=b);let D=b[C.id];D===void 0&&(D={},b[C.id]=D);let F=D[S];return F===void 0&&(F=h(l()),D[S]=F),F}function h(_){let C=[],y=[],S=[];for(let b=0;b<t;b++)C[b]=0,y[b]=0,S[b]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:y,attributeDivisors:S,object:_,attributes:{},index:null}}function p(_,C,y,S){let b=s.attributes,D=C.attributes,F=0,z=y.getAttributes();for(let B in z)if(z[B].location>=0){let Z=b[B],J=D[B];if(J===void 0&&(B==="instanceMatrix"&&_.instanceMatrix&&(J=_.instanceMatrix),B==="instanceColor"&&_.instanceColor&&(J=_.instanceColor)),Z===void 0||Z.attribute!==J||J&&Z.data!==J.data)return!0;F++}return s.attributesNum!==F||s.index!==S}function x(_,C,y,S){let b={},D=C.attributes,F=0,z=y.getAttributes();for(let B in z)if(z[B].location>=0){let Z=D[B];Z===void 0&&(B==="instanceMatrix"&&_.instanceMatrix&&(Z=_.instanceMatrix),B==="instanceColor"&&_.instanceColor&&(Z=_.instanceColor));let J={};J.attribute=Z,Z&&Z.data&&(J.data=Z.data),b[B]=J,F++}s.attributes=b,s.attributesNum=F,s.index=S}function g(){let _=s.newAttributes;for(let C=0,y=_.length;C<y;C++)_[C]=0}function m(_){d(_,0)}function d(_,C){let y=s.newAttributes,S=s.enabledAttributes,b=s.attributeDivisors;y[_]=1,S[_]===0&&(i.enableVertexAttribArray(_),S[_]=1),b[_]!==C&&(i.vertexAttribDivisor(_,C),b[_]=C)}function T(){let _=s.newAttributes,C=s.enabledAttributes;for(let y=0,S=C.length;y<S;y++)C[y]!==_[y]&&(i.disableVertexAttribArray(y),C[y]=0)}function A(_,C,y,S,b,D,F){F===!0?i.vertexAttribIPointer(_,C,y,b,D):i.vertexAttribPointer(_,C,y,S,b,D)}function M(_,C,y,S){g();let b=S.attributes,D=y.getAttributes(),F=C.defaultAttributeValues;for(let z in D){let B=D[z];if(B.location>=0){let W=b[z];if(W===void 0&&(z==="instanceMatrix"&&_.instanceMatrix&&(W=_.instanceMatrix),z==="instanceColor"&&_.instanceColor&&(W=_.instanceColor)),W!==void 0){let Z=W.normalized,J=W.itemSize,oe=e.get(W);if(oe===void 0)continue;let Fe=oe.buffer,le=oe.type,ye=oe.bytesPerElement,Y=le===i.INT||le===i.UNSIGNED_INT||W.gpuType===Lo;if(W.isInterleavedBufferAttribute){let j=W.data,ne=j.stride,we=W.offset;if(j.isInstancedInterleavedBuffer){for(let xe=0;xe<B.locationSize;xe++)d(B.location+xe,j.meshPerAttribute);_.isInstancedMesh!==!0&&S._maxInstanceCount===void 0&&(S._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let xe=0;xe<B.locationSize;xe++)m(B.location+xe);i.bindBuffer(i.ARRAY_BUFFER,Fe);for(let xe=0;xe<B.locationSize;xe++)A(B.location+xe,J/B.locationSize,le,Z,ne*ye,(we+J/B.locationSize*xe)*ye,Y)}else{if(W.isInstancedBufferAttribute){for(let j=0;j<B.locationSize;j++)d(B.location+j,W.meshPerAttribute);_.isInstancedMesh!==!0&&S._maxInstanceCount===void 0&&(S._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let j=0;j<B.locationSize;j++)m(B.location+j);i.bindBuffer(i.ARRAY_BUFFER,Fe);for(let j=0;j<B.locationSize;j++)A(B.location+j,J/B.locationSize,le,Z,J*ye,J/B.locationSize*j*ye,Y)}}else if(F!==void 0){let Z=F[z];if(Z!==void 0)switch(Z.length){case 2:i.vertexAttrib2fv(B.location,Z);break;case 3:i.vertexAttrib3fv(B.location,Z);break;case 4:i.vertexAttrib4fv(B.location,Z);break;default:i.vertexAttrib1fv(B.location,Z)}}}}T()}function R(){I();for(let _ in n){let C=n[_];for(let y in C){let S=C[y];for(let b in S)f(S[b].object),delete S[b];delete C[y]}delete n[_]}}function P(_){if(n[_.id]===void 0)return;let C=n[_.id];for(let y in C){let S=C[y];for(let b in S)f(S[b].object),delete S[b];delete C[y]}delete n[_.id]}function L(_){for(let C in n){let y=n[C];if(y[_.id]===void 0)continue;let S=y[_.id];for(let b in S)f(S[b].object),delete S[b];delete y[_.id]}}function I(){v(),a=!0,s!==r&&(s=r,c(s.object))}function v(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:I,resetDefaultState:v,dispose:R,releaseStatesOfGeometry:P,releaseStatesOfProgram:L,initAttributes:g,enableAttribute:m,disableUnusedAttributes:T}}function mg(i,e,t){let n;function r(c){n=c}function s(c,f){i.drawArrays(n,c,f),t.update(f,n,1)}function a(c,f,u){u!==0&&(i.drawArraysInstanced(n,c,f,u),t.update(f,n,u))}function o(c,f,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,f,0,u);let p=0;for(let x=0;x<u;x++)p+=f[x];t.update(p,n,1)}function l(c,f,u,h){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<c.length;x++)a(c[x],f[x],h[x]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,f,0,h,0,u);let x=0;for(let g=0;g<u;g++)x+=f[g]*h[g];t.update(x,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function xg(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let L=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(L){return!(L!==An&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(L){let I=L===Wr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(L!==Fn&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==Bn&&!I)}function l(L){if(L==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",f=l(c);f!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let u=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=x>0,P=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:T,maxVaryings:A,maxFragmentUniforms:M,vertexTextures:R,maxSamples:P}}function gg(i){let e=this,t=null,n=0,r=!1,s=!1,a=new Hn,o=new He,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let p=u.length!==0||h||n!==0||r;return r=h,n=u.length,p},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,h){t=f(u,h,0)},this.setState=function(u,h,p){let x=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,d=i.get(u);if(!r||x===null||x.length===0||s&&!m)s?f(null):c();else{let T=s?0:n,A=T*4,M=d.clippingState||null;l.value=M,M=f(x,h,A,p);for(let R=0;R!==A;++R)M[R]=t[R];d.clippingState=M,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(u,h,p,x){let g=u!==null?u.length:0,m=null;if(g!==0){if(m=l.value,x!==!0||m===null){let d=p+g*4,T=h.matrixWorldInverse;o.getNormalMatrix(T),(m===null||m.length<d)&&(m=new Float32Array(d));for(let A=0,M=p;A!==g;++A,M+=4)a.copy(u[A]).applyMatrix4(T,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function _g(i){let e=new WeakMap;function t(a,o){return o===Ro?a.mapping=nr:o===Po&&(a.mapping=ir),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Ro||o===Po)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new ro(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",r),t(c.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var Kr=4,ch=[.125,.215,.35,.446,.526,.582],lr=20,Hc=new js,fh=new be,Vc=null,Gc=0,Wc=0,qc=!1,or=(1+Math.sqrt(5))/2,Jr=1/or,uh=[new O(-or,Jr,0),new O(or,Jr,0),new O(-Jr,0,or),new O(Jr,0,or),new O(0,or,-Jr),new O(0,or,Jr),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],vg=new O,xl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:a=256,position:o=vg}=s;Vc=this._renderer.getRenderTarget(),Gc=this._renderer.getActiveCubeFace(),Wc=this._renderer.getActiveMipmapLevel(),qc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,r,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ph(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Vc,Gc,Wc),this._renderer.xr.enabled=qc,e.scissorTest=!1,pl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===nr||e.mapping===ir?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Vc=this._renderer.getRenderTarget(),Gc=this._renderer.getActiveCubeFace(),Wc=this._renderer.getActiveMipmapLevel(),qc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Bt,minFilter:Bt,generateMipmaps:!1,type:Wr,format:An,colorSpace:Ji,depthBuffer:!1},r=dh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=dh(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=yg(s)),this._blurMaterial=Mg(s,e,t)}return r}_compileMaterial(e){let t=new st(this._lodPlanes[0],e);this._renderer.compile(t,Hc)}_sceneToCubeUV(e,t,n,r,s){let l=new At(90,1,t,n),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,p=u.toneMapping;u.getClearColor(fh),u.toneMapping=ui,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));let g=new en({name:"PMREM.Background",side:Nt,depthWrite:!1,depthTest:!1}),m=new st(new Sn,g),d=!1,T=e.background;T?T.isColor&&(g.color.copy(T),e.background=null,d=!0):(g.color.copy(fh),d=!0);for(let A=0;A<6;A++){let M=A%3;M===0?(l.up.set(0,c[A],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+f[A],s.y,s.z)):M===1?(l.up.set(0,0,c[A]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+f[A],s.z)):(l.up.set(0,c[A],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+f[A]));let R=this._cubeSize;pl(r,M*R,A>2?R:0,R,R),u.setRenderTarget(r),d&&u.render(m,l),u.render(e,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=p,u.autoClear=h,e.background=T}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===nr||e.mapping===ir;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=ph()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hh());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new st(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let l=this._cubeSize;pl(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Hc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=uh[(r-s-1)%uh.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,u=new st(this._lodPlanes[r],c),h=c.uniforms,p=this._sizeLods[n]-1,x=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*lr-1),g=s/x,m=isFinite(s)?1+Math.floor(f*g):lr;m>lr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${lr}`);let d=[],T=0;for(let L=0;L<lr;++L){let I=L/g,v=Math.exp(-I*I/2);d.push(v),L===0?T+=v:L<m&&(T+=2*v)}for(let L=0;L<d.length;L++)d[L]=d[L]/T;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=d,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:A}=this;h.dTheta.value=x,h.mipInt.value=A-n;let M=this._sizeLods[r],R=3*M*(r>A-Kr?r-A+Kr:0),P=4*(this._cubeSize-M);pl(t,R,P,3*M,2*M),l.setRenderTarget(t),l.render(u,Hc)}};function yg(i){let e=[],t=[],n=[],r=i,s=i-Kr+1+ch.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);t.push(o);let l=1/o;a>i-Kr?l=ch[a-i+Kr-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),f=-c,u=1+c,h=[f,f,u,f,u,u,f,f,u,u,f,u],p=6,x=6,g=3,m=2,d=1,T=new Float32Array(g*x*p),A=new Float32Array(m*x*p),M=new Float32Array(d*x*p);for(let P=0;P<p;P++){let L=P%3*2/3-1,I=P>2?0:-1,v=[L,I,0,L+2/3,I,0,L+2/3,I+1,0,L,I,0,L+2/3,I+1,0,L,I+1,0];T.set(v,g*x*P),A.set(h,m*x*P);let _=[P,P,P,P,P,P];M.set(_,d*x*P)}let R=new Ct;R.setAttribute("position",new gt(T,g)),R.setAttribute("uv",new gt(A,m)),R.setAttribute("faceIndex",new gt(M,d)),e.push(R),r>Kr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function dh(i,e,t){let n=new Gn(i,e,t);return n.texture.mapping=ia,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function pl(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function Mg(i,e,t){let n=new Float32Array(lr),r=new O(0,1,0);return new on({name:"SphericalGaussianBlur",defines:{n:lr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:tf(),fragmentShader:`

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
		`,blending:fi,depthTest:!1,depthWrite:!1})}function hh(){return new on({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:tf(),fragmentShader:`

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
		`,blending:fi,depthTest:!1,depthWrite:!1})}function ph(){return new on({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:tf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:fi,depthTest:!1,depthWrite:!1})}function tf(){return`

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
	`}function Sg(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Ro||l===Po,f=l===nr||l===ir;if(c||f){let u=e.get(o),h=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return t===null&&(t=new xl(i)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return c&&p&&p.height>0||f&&p&&r(p)?(t===null&&(t=new xl(i)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function r(o){let l=0,c=6;for(let f=0;f<c;f++)o[f]!==void 0&&l++;return l===c}function s(o){let l=o.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function bg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Br("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function wg(i,e,t,n){let r={},s=new WeakMap;function a(u){let h=u.target;h.index!==null&&e.remove(h.index);for(let x in h.attributes)e.remove(h.attributes[x]);h.removeEventListener("dispose",a),delete r[h.id];let p=s.get(h);p&&(e.remove(p),s.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(u,h){return r[h.id]===!0||(h.addEventListener("dispose",a),r[h.id]=!0,t.memory.geometries++),h}function l(u){let h=u.attributes;for(let p in h)e.update(h[p],i.ARRAY_BUFFER)}function c(u){let h=[],p=u.index,x=u.attributes.position,g=0;if(p!==null){let T=p.array;g=p.version;for(let A=0,M=T.length;A<M;A+=3){let R=T[A+0],P=T[A+1],L=T[A+2];h.push(R,P,P,L,L,R)}}else if(x!==void 0){let T=x.array;g=x.version;for(let A=0,M=T.length/3-1;A<M;A+=3){let R=A+0,P=A+1,L=A+2;h.push(R,P,P,L,L,R)}}else return;let m=new(Bc(h)?Fs:Us)(h,1);m.version=g;let d=s.get(u);d&&e.remove(d),s.set(u,m)}function f(u){let h=s.get(u);if(h){let p=u.index;p!==null&&h.version<p.version&&c(u)}else c(u);return s.get(u)}return{get:o,update:l,getWireframeAttribute:f}}function Tg(i,e,t){let n;function r(h){n=h}let s,a;function o(h){s=h.type,a=h.bytesPerElement}function l(h,p){i.drawElements(n,p,s,h*a),t.update(p,n,1)}function c(h,p,x){x!==0&&(i.drawElementsInstanced(n,p,s,h*a,x),t.update(p,n,x))}function f(h,p,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,h,0,x);let m=0;for(let d=0;d<x;d++)m+=p[d];t.update(m,n,1)}function u(h,p,x,g){if(x===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<h.length;d++)c(h[d]/a,p[d],g[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,s,h,0,g,0,x);let d=0;for(let T=0;T<x;T++)d+=p[T]*g[T];t.update(d,n,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=u}function Ag(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Eg(i,e,t){let n=new WeakMap,r=new je;function s(a,o,l){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=f!==void 0?f.length:0,h=n.get(o);if(h===void 0||h.count!==u){let v=function(){L.dispose(),n.delete(o),o.removeEventListener("dispose",v)};h!==void 0&&h.texture.dispose();let p=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],T=o.morphAttributes.color||[],A=0;p===!0&&(A=1),x===!0&&(A=2),g===!0&&(A=3);let M=o.attributes.position.count*A,R=1;M>e.maxTextureSize&&(R=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let P=new Float32Array(M*R*4*u),L=new Is(P,M,R,u);L.type=Bn,L.needsUpdate=!0;let I=A*4;for(let _=0;_<u;_++){let C=m[_],y=d[_],S=T[_],b=M*R*4*_;for(let D=0;D<C.count;D++){let F=D*I;p===!0&&(r.fromBufferAttribute(C,D),P[b+F+0]=r.x,P[b+F+1]=r.y,P[b+F+2]=r.z,P[b+F+3]=0),x===!0&&(r.fromBufferAttribute(y,D),P[b+F+4]=r.x,P[b+F+5]=r.y,P[b+F+6]=r.z,P[b+F+7]=0),g===!0&&(r.fromBufferAttribute(S,D),P[b+F+8]=r.x,P[b+F+9]=r.y,P[b+F+10]=r.z,P[b+F+11]=S.itemSize===4?r.w:1)}}h={count:u,texture:L,size:new qe(M,R)},n.set(o,h),o.addEventListener("dispose",v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let g=0;g<c.length;g++)p+=c[g];let x=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:s}}function Cg(i,e,t,n){let r=new WeakMap;function s(l){let c=n.render.frame,f=l.geometry,u=e.get(l,f);if(r.get(u)!==c&&(e.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let h=l.skeleton;r.get(h)!==c&&(h.update(),r.set(h,c))}return u}function a(){r=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}var Dh=new Qt,mh=new Vs(1,1),Uh=new Is,Fh=new no,Bh=new Ns,xh=[],gh=[],_h=new Float32Array(16),vh=new Float32Array(9),yh=new Float32Array(4);function jr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=xh[r];if(s===void 0&&(s=new Float32Array(r),xh[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function Rt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Pt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function _l(i,e){let t=gh[e];t===void 0&&(t=new Int32Array(e),gh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Rg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Pg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2fv(this.addr,e),Pt(t,e)}}function Ig(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Rt(t,e))return;i.uniform3fv(this.addr,e),Pt(t,e)}}function Lg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4fv(this.addr,e),Pt(t,e)}}function Dg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Pt(t,e)}else{if(Rt(t,n))return;yh.set(n),i.uniformMatrix2fv(this.addr,!1,yh),Pt(t,n)}}function Ug(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Pt(t,e)}else{if(Rt(t,n))return;vh.set(n),i.uniformMatrix3fv(this.addr,!1,vh),Pt(t,n)}}function Fg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Pt(t,e)}else{if(Rt(t,n))return;_h.set(n),i.uniformMatrix4fv(this.addr,!1,_h),Pt(t,n)}}function Bg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ng(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2iv(this.addr,e),Pt(t,e)}}function Og(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;i.uniform3iv(this.addr,e),Pt(t,e)}}function kg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4iv(this.addr,e),Pt(t,e)}}function zg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Hg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2uiv(this.addr,e),Pt(t,e)}}function Vg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;i.uniform3uiv(this.addr,e),Pt(t,e)}}function Gg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4uiv(this.addr,e),Pt(t,e)}}function Wg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(mh.compareFunction=Dc,s=mh):s=Dh,t.setTexture2D(e||s,r)}function qg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Fh,r)}function Xg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Bh,r)}function Yg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Uh,r)}function Zg(i){switch(i){case 5126:return Rg;case 35664:return Pg;case 35665:return Ig;case 35666:return Lg;case 35674:return Dg;case 35675:return Ug;case 35676:return Fg;case 5124:case 35670:return Bg;case 35667:case 35671:return Ng;case 35668:case 35672:return Og;case 35669:case 35673:return kg;case 5125:return zg;case 36294:return Hg;case 36295:return Vg;case 36296:return Gg;case 35678:case 36198:case 36298:case 36306:case 35682:return Wg;case 35679:case 36299:case 36307:return qg;case 35680:case 36300:case 36308:case 36293:return Xg;case 36289:case 36303:case 36311:case 36292:return Yg}}function Jg(i,e){i.uniform1fv(this.addr,e)}function Kg(i,e){let t=jr(e,this.size,2);i.uniform2fv(this.addr,t)}function $g(i,e){let t=jr(e,this.size,3);i.uniform3fv(this.addr,t)}function jg(i,e){let t=jr(e,this.size,4);i.uniform4fv(this.addr,t)}function Qg(i,e){let t=jr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function e1(i,e){let t=jr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function t1(i,e){let t=jr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function n1(i,e){i.uniform1iv(this.addr,e)}function i1(i,e){i.uniform2iv(this.addr,e)}function r1(i,e){i.uniform3iv(this.addr,e)}function s1(i,e){i.uniform4iv(this.addr,e)}function a1(i,e){i.uniform1uiv(this.addr,e)}function o1(i,e){i.uniform2uiv(this.addr,e)}function l1(i,e){i.uniform3uiv(this.addr,e)}function c1(i,e){i.uniform4uiv(this.addr,e)}function f1(i,e,t){let n=this.cache,r=e.length,s=_l(t,r);Rt(n,s)||(i.uniform1iv(this.addr,s),Pt(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||Dh,s[a])}function u1(i,e,t){let n=this.cache,r=e.length,s=_l(t,r);Rt(n,s)||(i.uniform1iv(this.addr,s),Pt(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Fh,s[a])}function d1(i,e,t){let n=this.cache,r=e.length,s=_l(t,r);Rt(n,s)||(i.uniform1iv(this.addr,s),Pt(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Bh,s[a])}function h1(i,e,t){let n=this.cache,r=e.length,s=_l(t,r);Rt(n,s)||(i.uniform1iv(this.addr,s),Pt(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Uh,s[a])}function p1(i){switch(i){case 5126:return Jg;case 35664:return Kg;case 35665:return $g;case 35666:return jg;case 35674:return Qg;case 35675:return e1;case 35676:return t1;case 5124:case 35670:return n1;case 35667:case 35671:return i1;case 35668:case 35672:return r1;case 35669:case 35673:return s1;case 5125:return a1;case 36294:return o1;case 36295:return l1;case 36296:return c1;case 35678:case 36198:case 36298:case 36306:case 35682:return f1;case 35679:case 36299:case 36307:return u1;case 35680:case 36300:case 36308:case 36293:return d1;case 36289:case 36303:case 36311:case 36292:return h1}}var Yc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Zg(t.type)}},Zc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=p1(t.type)}},Jc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},Xc=/(\w+)(\])?(\[|\.)?/g;function Mh(i,e){i.seq.push(e),i.map[e.id]=e}function m1(i,e,t){let n=i.name,r=n.length;for(Xc.lastIndex=0;;){let s=Xc.exec(n),a=Xc.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){Mh(t,c===void 0?new Yc(o,i,e):new Zc(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Jc(o),Mh(t,u)),t=u}}}var $r=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);m1(s,a,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function Sh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var x1=37297,g1=0;function _1(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var bh=new He;function v1(i){Ze._getMatrix(bh,Ze.workingColorSpace,i);let e=`mat3( ${bh.elements.map(t=>t.toFixed(4))} )`;switch(Ze.getTransfer(i)){case Cs:return[e,"LinearTransferOETF"];case Qe:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function wh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+_1(i.getShaderSource(e),o)}else return s}function y1(i,e){let t=v1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function M1(i,e){let t;switch(e){case zd:t="Linear";break;case Hd:t="Reinhard";break;case Vd:t="Cineon";break;case Gd:t="ACESFilmic";break;case qd:t="AgX";break;case Xd:t="Neutral";break;case Wd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ml=new O;function S1(){Ze.getLuminanceCoefficients(ml);let i=ml.x.toFixed(4),e=ml.y.toFixed(4),t=ml.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function b1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fa).join(`
`)}function w1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function T1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function fa(i){return i!==""}function Th(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ah(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var A1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kc(i){return i.replace(A1,C1)}var E1=new Map;function C1(i,e){let t=We[e];if(t===void 0){let n=E1.get(e);if(n!==void 0)t=We[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Kc(t)}var R1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Eh(i){return i.replace(R1,P1)}function P1(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Ch(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function I1(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ea?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===vd?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===qn&&(e="SHADOWMAP_TYPE_VSM"),e}function L1(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case nr:case ir:e="ENVMAP_TYPE_CUBE";break;case ia:e="ENVMAP_TYPE_CUBE_UV";break}return e}function D1(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ir&&(e="ENVMAP_MODE_REFRACTION"),e}function U1(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case na:e="ENVMAP_BLENDING_MULTIPLY";break;case Od:e="ENVMAP_BLENDING_MIX";break;case kd:e="ENVMAP_BLENDING_ADD";break}return e}function F1(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function B1(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=I1(t),c=L1(t),f=D1(t),u=U1(t),h=F1(t),p=b1(t),x=w1(s),g=r.createProgram(),m,d,T=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(fa).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(fa).join(`
`),d.length>0&&(d+=`
`)):(m=[Ch(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fa).join(`
`),d=[Ch(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ui?"#define TONE_MAPPING":"",t.toneMapping!==ui?We.tonemapping_pars_fragment:"",t.toneMapping!==ui?M1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,y1("linearToOutputTexel",t.outputColorSpace),S1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(fa).join(`
`)),a=Kc(a),a=Th(a,t),a=Ah(a,t),o=Kc(o),o=Th(o,t),o=Ah(o,t),a=Eh(a),o=Eh(o),t.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===Uc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Uc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let A=T+m+a,M=T+d+o,R=Sh(r,r.VERTEX_SHADER,A),P=Sh(r,r.FRAGMENT_SHADER,M);r.attachShader(g,R),r.attachShader(g,P),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function L(C){if(i.debug.checkShaderErrors){let y=r.getProgramInfoLog(g)||"",S=r.getShaderInfoLog(R)||"",b=r.getShaderInfoLog(P)||"",D=y.trim(),F=S.trim(),z=b.trim(),B=!0,W=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,g,R,P);else{let Z=wh(r,R,"vertex"),J=wh(r,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+D+`
`+Z+`
`+J)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(F===""||z==="")&&(W=!1);W&&(C.diagnostics={runnable:B,programLog:D,vertexShader:{log:F,prefix:m},fragmentShader:{log:z,prefix:d}})}r.deleteShader(R),r.deleteShader(P),I=new $r(r,g),v=T1(r,g)}let I;this.getUniforms=function(){return I===void 0&&L(this),I};let v;this.getAttributes=function(){return v===void 0&&L(this),v};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=r.getProgramParameter(g,x1)),_},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=g1++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=R,this.fragmentShader=P,this}var N1=0,$c=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new jc(e),t.set(e,n)),n}},jc=class{constructor(e){this.id=N1++,this.code=e,this.usedTimes=0}};function O1(i,e,t,n,r,s,a){let o=new Ds,l=new $c,c=new Set,f=[],u=r.logarithmicDepthBuffer,h=r.vertexTextures,p=r.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(v){return c.add(v),v===0?"uv":`uv${v}`}function m(v,_,C,y,S){let b=y.fog,D=S.geometry,F=v.isMeshStandardMaterial?y.environment:null,z=(v.isMeshStandardMaterial?t:e).get(v.envMap||F),B=z&&z.mapping===ia?z.image.height:null,W=x[v.type];v.precision!==null&&(p=r.getMaxPrecision(v.precision),p!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",p,"instead."));let Z=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,J=Z!==void 0?Z.length:0,oe=0;D.morphAttributes.position!==void 0&&(oe=1),D.morphAttributes.normal!==void 0&&(oe=2),D.morphAttributes.color!==void 0&&(oe=3);let Fe,le,ye,Y;if(W){let $e=Xn[W];Fe=$e.vertexShader,le=$e.fragmentShader}else Fe=v.vertexShader,le=v.fragmentShader,l.update(v),ye=l.getVertexShaderID(v),Y=l.getFragmentShaderID(v);let j=i.getRenderTarget(),ne=i.state.buffers.depth.getReversed(),we=S.isInstancedMesh===!0,xe=S.isBatchedMesh===!0,De=!!v.map,mt=!!v.matcap,N=!!z,Ke=!!v.aoMap,Ne=!!v.lightMap,Ie=!!v.bumpMap,_e=!!v.normalMap,ut=!!v.displacementMap,Se=!!v.emissiveMap,Ge=!!v.metalnessMap,It=!!v.roughnessMap,St=v.anisotropy>0,U=v.clearcoat>0,w=v.dispersion>0,G=v.iridescence>0,$=v.sheen>0,ee=v.transmission>0,K=St&&!!v.anisotropyMap,Ce=U&&!!v.clearcoatMap,ae=U&&!!v.clearcoatNormalMap,Te=U&&!!v.clearcoatRoughnessMap,Ae=G&&!!v.iridescenceMap,re=G&&!!v.iridescenceThicknessMap,he=$&&!!v.sheenColorMap,Ue=$&&!!v.sheenRoughnessMap,Ee=!!v.specularMap,ue=!!v.specularColorMap,Ve=!!v.specularIntensityMap,k=ee&&!!v.transmissionMap,se=ee&&!!v.thicknessMap,ce=!!v.gradientMap,ge=!!v.alphaMap,te=v.alphaTest>0,Q=!!v.alphaHash,Me=!!v.extensions,ke=ui;v.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ke=i.toneMapping);let ot={shaderID:W,shaderType:v.type,shaderName:v.name,vertexShader:Fe,fragmentShader:le,defines:v.defines,customVertexShaderID:ye,customFragmentShaderID:Y,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:p,batching:xe,batchingColor:xe&&S._colorsTexture!==null,instancing:we,instancingColor:we&&S.instanceColor!==null,instancingMorph:we&&S.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Ji,alphaToCoverage:!!v.alphaToCoverage,map:De,matcap:mt,envMap:N,envMapMode:N&&z.mapping,envMapCubeUVHeight:B,aoMap:Ke,lightMap:Ne,bumpMap:Ie,normalMap:_e,displacementMap:h&&ut,emissiveMap:Se,normalMapObjectSpace:_e&&v.normalMapType===Kd,normalMapTangentSpace:_e&&v.normalMapType===ca,metalnessMap:Ge,roughnessMap:It,anisotropy:St,anisotropyMap:K,clearcoat:U,clearcoatMap:Ce,clearcoatNormalMap:ae,clearcoatRoughnessMap:Te,dispersion:w,iridescence:G,iridescenceMap:Ae,iridescenceThicknessMap:re,sheen:$,sheenColorMap:he,sheenRoughnessMap:Ue,specularMap:Ee,specularColorMap:ue,specularIntensityMap:Ve,transmission:ee,transmissionMap:k,thicknessMap:se,gradientMap:ce,opaque:v.transparent===!1&&v.blending===Yi&&v.alphaToCoverage===!1,alphaMap:ge,alphaTest:te,alphaHash:Q,combine:v.combine,mapUv:De&&g(v.map.channel),aoMapUv:Ke&&g(v.aoMap.channel),lightMapUv:Ne&&g(v.lightMap.channel),bumpMapUv:Ie&&g(v.bumpMap.channel),normalMapUv:_e&&g(v.normalMap.channel),displacementMapUv:ut&&g(v.displacementMap.channel),emissiveMapUv:Se&&g(v.emissiveMap.channel),metalnessMapUv:Ge&&g(v.metalnessMap.channel),roughnessMapUv:It&&g(v.roughnessMap.channel),anisotropyMapUv:K&&g(v.anisotropyMap.channel),clearcoatMapUv:Ce&&g(v.clearcoatMap.channel),clearcoatNormalMapUv:ae&&g(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&g(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Ae&&g(v.iridescenceMap.channel),iridescenceThicknessMapUv:re&&g(v.iridescenceThicknessMap.channel),sheenColorMapUv:he&&g(v.sheenColorMap.channel),sheenRoughnessMapUv:Ue&&g(v.sheenRoughnessMap.channel),specularMapUv:Ee&&g(v.specularMap.channel),specularColorMapUv:ue&&g(v.specularColorMap.channel),specularIntensityMapUv:Ve&&g(v.specularIntensityMap.channel),transmissionMapUv:k&&g(v.transmissionMap.channel),thicknessMapUv:se&&g(v.thicknessMap.channel),alphaMapUv:ge&&g(v.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(_e||St),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:S.isPoints===!0&&!!D.attributes.uv&&(De||ge),fog:!!b,useFog:v.fog===!0,fogExp2:!!b&&b.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ne,skinning:S.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:oe,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:ke,decodeVideoTexture:De&&v.map.isVideoTexture===!0&&Ze.getTransfer(v.map.colorSpace)===Qe,decodeVideoTextureEmissive:Se&&v.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(v.emissiveMap.colorSpace)===Qe,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===mn,flipSided:v.side===Nt,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Me&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Me&&v.extensions.multiDraw===!0||xe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ot.vertexUv1s=c.has(1),ot.vertexUv2s=c.has(2),ot.vertexUv3s=c.has(3),c.clear(),ot}function d(v){let _=[];if(v.shaderID?_.push(v.shaderID):(_.push(v.customVertexShaderID),_.push(v.customFragmentShaderID)),v.defines!==void 0)for(let C in v.defines)_.push(C),_.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(T(_,v),A(_,v),_.push(i.outputColorSpace)),_.push(v.customProgramCacheKey),_.join()}function T(v,_){v.push(_.precision),v.push(_.outputColorSpace),v.push(_.envMapMode),v.push(_.envMapCubeUVHeight),v.push(_.mapUv),v.push(_.alphaMapUv),v.push(_.lightMapUv),v.push(_.aoMapUv),v.push(_.bumpMapUv),v.push(_.normalMapUv),v.push(_.displacementMapUv),v.push(_.emissiveMapUv),v.push(_.metalnessMapUv),v.push(_.roughnessMapUv),v.push(_.anisotropyMapUv),v.push(_.clearcoatMapUv),v.push(_.clearcoatNormalMapUv),v.push(_.clearcoatRoughnessMapUv),v.push(_.iridescenceMapUv),v.push(_.iridescenceThicknessMapUv),v.push(_.sheenColorMapUv),v.push(_.sheenRoughnessMapUv),v.push(_.specularMapUv),v.push(_.specularColorMapUv),v.push(_.specularIntensityMapUv),v.push(_.transmissionMapUv),v.push(_.thicknessMapUv),v.push(_.combine),v.push(_.fogExp2),v.push(_.sizeAttenuation),v.push(_.morphTargetsCount),v.push(_.morphAttributeCount),v.push(_.numDirLights),v.push(_.numPointLights),v.push(_.numSpotLights),v.push(_.numSpotLightMaps),v.push(_.numHemiLights),v.push(_.numRectAreaLights),v.push(_.numDirLightShadows),v.push(_.numPointLightShadows),v.push(_.numSpotLightShadows),v.push(_.numSpotLightShadowsWithMaps),v.push(_.numLightProbes),v.push(_.shadowMapType),v.push(_.toneMapping),v.push(_.numClippingPlanes),v.push(_.numClipIntersection),v.push(_.depthPacking)}function A(v,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),_.gradientMap&&o.enable(22),v.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),v.push(o.mask)}function M(v){let _=x[v.type],C;if(_){let y=Xn[_];C=oh.clone(y.uniforms)}else C=v.uniforms;return C}function R(v,_){let C;for(let y=0,S=f.length;y<S;y++){let b=f[y];if(b.cacheKey===_){C=b,++C.usedTimes;break}}return C===void 0&&(C=new B1(i,_,v,s),f.push(C)),C}function P(v){if(--v.usedTimes===0){let _=f.indexOf(v);f[_]=f[f.length-1],f.pop(),v.destroy()}}function L(v){l.remove(v)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:M,acquireProgram:R,releaseProgram:P,releaseShaderCache:L,programs:f,dispose:I}}function k1(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function z1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Rh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ph(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(u,h,p,x,g,m){let d=i[e];return d===void 0?(d={id:u.id,object:u,geometry:h,material:p,groupOrder:x,renderOrder:u.renderOrder,z:g,group:m},i[e]=d):(d.id=u.id,d.object=u,d.geometry=h,d.material=p,d.groupOrder=x,d.renderOrder=u.renderOrder,d.z=g,d.group=m),e++,d}function o(u,h,p,x,g,m){let d=a(u,h,p,x,g,m);p.transmission>0?n.push(d):p.transparent===!0?r.push(d):t.push(d)}function l(u,h,p,x,g,m){let d=a(u,h,p,x,g,m);p.transmission>0?n.unshift(d):p.transparent===!0?r.unshift(d):t.unshift(d)}function c(u,h){t.length>1&&t.sort(u||z1),n.length>1&&n.sort(h||Rh),r.length>1&&r.sort(h||Rh)}function f(){for(let u=e,h=i.length;u<h;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:o,unshift:l,finish:f,sort:c}}function H1(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new Ph,i.set(n,[a])):r>=s.length?(a=new Ph,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function V1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new be};break;case"SpotLight":t={position:new O,direction:new O,color:new be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new be,groundColor:new be};break;case"RectAreaLight":t={color:new be,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function G1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var W1=0;function q1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function X1(i){let e=new V1,t=G1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new O);let r=new O,s=new nt,a=new nt;function o(c){let f=0,u=0,h=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let p=0,x=0,g=0,m=0,d=0,T=0,A=0,M=0,R=0,P=0,L=0;c.sort(q1);for(let v=0,_=c.length;v<_;v++){let C=c[v],y=C.color,S=C.intensity,b=C.distance,D=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)f+=y.r*S,u+=y.g*S,h+=y.b*S;else if(C.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(C.sh.coefficients[F],S);L++}else if(C.isDirectionalLight){let F=e.get(C);if(F.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let z=C.shadow,B=t.get(C);B.shadowIntensity=z.intensity,B.shadowBias=z.bias,B.shadowNormalBias=z.normalBias,B.shadowRadius=z.radius,B.shadowMapSize=z.mapSize,n.directionalShadow[p]=B,n.directionalShadowMap[p]=D,n.directionalShadowMatrix[p]=C.shadow.matrix,T++}n.directional[p]=F,p++}else if(C.isSpotLight){let F=e.get(C);F.position.setFromMatrixPosition(C.matrixWorld),F.color.copy(y).multiplyScalar(S),F.distance=b,F.coneCos=Math.cos(C.angle),F.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),F.decay=C.decay,n.spot[g]=F;let z=C.shadow;if(C.map&&(n.spotLightMap[R]=C.map,R++,z.updateMatrices(C),C.castShadow&&P++),n.spotLightMatrix[g]=z.matrix,C.castShadow){let B=t.get(C);B.shadowIntensity=z.intensity,B.shadowBias=z.bias,B.shadowNormalBias=z.normalBias,B.shadowRadius=z.radius,B.shadowMapSize=z.mapSize,n.spotShadow[g]=B,n.spotShadowMap[g]=D,M++}g++}else if(C.isRectAreaLight){let F=e.get(C);F.color.copy(y).multiplyScalar(S),F.halfWidth.set(C.width*.5,0,0),F.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=F,m++}else if(C.isPointLight){let F=e.get(C);if(F.color.copy(C.color).multiplyScalar(C.intensity),F.distance=C.distance,F.decay=C.decay,C.castShadow){let z=C.shadow,B=t.get(C);B.shadowIntensity=z.intensity,B.shadowBias=z.bias,B.shadowNormalBias=z.normalBias,B.shadowRadius=z.radius,B.shadowMapSize=z.mapSize,B.shadowCameraNear=z.camera.near,B.shadowCameraFar=z.camera.far,n.pointShadow[x]=B,n.pointShadowMap[x]=D,n.pointShadowMatrix[x]=C.shadow.matrix,A++}n.point[x]=F,x++}else if(C.isHemisphereLight){let F=e.get(C);F.skyColor.copy(C.color).multiplyScalar(S),F.groundColor.copy(C.groundColor).multiplyScalar(S),n.hemi[d]=F,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=fe.LTC_FLOAT_1,n.rectAreaLTC2=fe.LTC_FLOAT_2):(n.rectAreaLTC1=fe.LTC_HALF_1,n.rectAreaLTC2=fe.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=u,n.ambient[2]=h;let I=n.hash;(I.directionalLength!==p||I.pointLength!==x||I.spotLength!==g||I.rectAreaLength!==m||I.hemiLength!==d||I.numDirectionalShadows!==T||I.numPointShadows!==A||I.numSpotShadows!==M||I.numSpotMaps!==R||I.numLightProbes!==L)&&(n.directional.length=p,n.spot.length=g,n.rectArea.length=m,n.point.length=x,n.hemi.length=d,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=A,n.pointShadowMap.length=A,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=A,n.spotLightMatrix.length=M+R-P,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=L,I.directionalLength=p,I.pointLength=x,I.spotLength=g,I.rectAreaLength=m,I.hemiLength=d,I.numDirectionalShadows=T,I.numPointShadows=A,I.numSpotShadows=M,I.numSpotMaps=R,I.numLightProbes=L,n.version=W1++)}function l(c,f){let u=0,h=0,p=0,x=0,g=0,m=f.matrixWorldInverse;for(let d=0,T=c.length;d<T;d++){let A=c[d];if(A.isDirectionalLight){let M=n.directional[u];M.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(m),u++}else if(A.isSpotLight){let M=n.spot[p];M.position.setFromMatrixPosition(A.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(m),p++}else if(A.isRectAreaLight){let M=n.rectArea[x];M.position.setFromMatrixPosition(A.matrixWorld),M.position.applyMatrix4(m),a.identity(),s.copy(A.matrixWorld),s.premultiply(m),a.extractRotation(s),M.halfWidth.set(A.width*.5,0,0),M.halfHeight.set(0,A.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),x++}else if(A.isPointLight){let M=n.point[h];M.position.setFromMatrixPosition(A.matrixWorld),M.position.applyMatrix4(m),h++}else if(A.isHemisphereLight){let M=n.hemi[g];M.direction.setFromMatrixPosition(A.matrixWorld),M.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function Ih(i){let e=new X1(i),t=[],n=[];function r(f){c.camera=f,t.length=0,n.length=0}function s(f){t.push(f)}function a(f){n.push(f)}function o(){e.setup(t)}function l(f){e.setupView(t,f)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function Y1(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new Ih(i),e.set(r,[o])):s>=a.length?(o=new Ih(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Z1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,J1=`uniform sampler2D shadow_pass;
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
}`;function K1(i,e,t){let n=new zr,r=new qe,s=new qe,a=new je,o=new lo({depthPacking:Jd}),l=new co,c={},f=t.maxTextureSize,u={[si]:Nt,[Nt]:si,[mn]:mn},h=new on({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qe},radius:{value:4}},vertexShader:Z1,fragmentShader:J1}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let x=new Ct;x.setAttribute("position",new gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new st(x,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ea;let d=this.type;this.render=function(P,L,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||P.length===0)return;let v=i.getRenderTarget(),_=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),y=i.state;y.setBlending(fi),y.buffers.depth.getReversed()===!0?y.buffers.color.setClear(0,0,0,0):y.buffers.color.setClear(1,1,1,1),y.buffers.depth.setTest(!0),y.setScissorTest(!1);let S=d!==qn&&this.type===qn,b=d===qn&&this.type!==qn;for(let D=0,F=P.length;D<F;D++){let z=P[D],B=z.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;r.copy(B.mapSize);let W=B.getFrameExtents();if(r.multiply(W),s.copy(B.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/W.x),r.x=s.x*W.x,B.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/W.y),r.y=s.y*W.y,B.mapSize.y=s.y)),B.map===null||S===!0||b===!0){let J=this.type!==qn?{minFilter:an,magFilter:an}:{};B.map!==null&&B.map.dispose(),B.map=new Gn(r.x,r.y,J),B.map.texture.name=z.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();let Z=B.getViewportCount();for(let J=0;J<Z;J++){let oe=B.getViewport(J);a.set(s.x*oe.x,s.y*oe.y,s.x*oe.z,s.y*oe.w),y.viewport(a),B.updateMatrices(z,J),n=B.getFrustum(),M(L,I,B.camera,z,this.type)}B.isPointLightShadow!==!0&&this.type===qn&&T(B,I),B.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(v,_,C)};function T(P,L){let I=e.update(g);h.defines.VSM_SAMPLES!==P.blurSamples&&(h.defines.VSM_SAMPLES=P.blurSamples,p.defines.VSM_SAMPLES=P.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new Gn(r.x,r.y)),h.uniforms.shadow_pass.value=P.map.texture,h.uniforms.resolution.value=P.mapSize,h.uniforms.radius.value=P.radius,i.setRenderTarget(P.mapPass),i.clear(),i.renderBufferDirect(L,null,I,h,g,null),p.uniforms.shadow_pass.value=P.mapPass.texture,p.uniforms.resolution.value=P.mapSize,p.uniforms.radius.value=P.radius,i.setRenderTarget(P.map),i.clear(),i.renderBufferDirect(L,null,I,p,g,null)}function A(P,L,I,v){let _=null,C=I.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(C!==void 0)_=C;else if(_=I.isPointLight===!0?l:o,i.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){let y=_.uuid,S=L.uuid,b=c[y];b===void 0&&(b={},c[y]=b);let D=b[S];D===void 0&&(D=_.clone(),b[S]=D,L.addEventListener("dispose",R)),_=D}if(_.visible=L.visible,_.wireframe=L.wireframe,v===qn?_.side=L.shadowSide!==null?L.shadowSide:L.side:_.side=L.shadowSide!==null?L.shadowSide:u[L.side],_.alphaMap=L.alphaMap,_.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,_.map=L.map,_.clipShadows=L.clipShadows,_.clippingPlanes=L.clippingPlanes,_.clipIntersection=L.clipIntersection,_.displacementMap=L.displacementMap,_.displacementScale=L.displacementScale,_.displacementBias=L.displacementBias,_.wireframeLinewidth=L.wireframeLinewidth,_.linewidth=L.linewidth,I.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let y=i.properties.get(_);y.light=I}return _}function M(P,L,I,v,_){if(P.visible===!1)return;if(P.layers.test(L.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&_===qn)&&(!P.frustumCulled||n.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,P.matrixWorld);let S=e.update(P),b=P.material;if(Array.isArray(b)){let D=S.groups;for(let F=0,z=D.length;F<z;F++){let B=D[F],W=b[B.materialIndex];if(W&&W.visible){let Z=A(P,W,v,_);P.onBeforeShadow(i,P,L,I,S,Z,B),i.renderBufferDirect(I,null,S,Z,P,B),P.onAfterShadow(i,P,L,I,S,Z,B)}}}else if(b.visible){let D=A(P,b,v,_);P.onBeforeShadow(i,P,L,I,S,D,null),i.renderBufferDirect(I,null,S,D,P,null),P.onAfterShadow(i,P,L,I,S,D,null)}}let y=P.children;for(let S=0,b=y.length;S<b;S++)M(y[S],L,I,v,_)}function R(P){P.target.removeEventListener("dispose",R);for(let I in c){let v=c[I],_=P.target.uuid;_ in v&&(v[_].dispose(),delete v[_])}}}var $1={[So]:bo,[wo]:Eo,[To]:Co,[Zi]:Ao,[bo]:So,[Eo]:wo,[Co]:To,[Ao]:Zi};function j1(i,e){function t(){let k=!1,se=new je,ce=null,ge=new je(0,0,0,0);return{setMask:function(te){ce!==te&&!k&&(i.colorMask(te,te,te,te),ce=te)},setLocked:function(te){k=te},setClear:function(te,Q,Me,ke,ot){ot===!0&&(te*=ke,Q*=ke,Me*=ke),se.set(te,Q,Me,ke),ge.equals(se)===!1&&(i.clearColor(te,Q,Me,ke),ge.copy(se))},reset:function(){k=!1,ce=null,ge.set(-1,0,0,0)}}}function n(){let k=!1,se=!1,ce=null,ge=null,te=null;return{setReversed:function(Q){if(se!==Q){let Me=e.get("EXT_clip_control");Q?Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.ZERO_TO_ONE_EXT):Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.NEGATIVE_ONE_TO_ONE_EXT),se=Q;let ke=te;te=null,this.setClear(ke)}},getReversed:function(){return se},setTest:function(Q){Q?j(i.DEPTH_TEST):ne(i.DEPTH_TEST)},setMask:function(Q){ce!==Q&&!k&&(i.depthMask(Q),ce=Q)},setFunc:function(Q){if(se&&(Q=$1[Q]),ge!==Q){switch(Q){case So:i.depthFunc(i.NEVER);break;case bo:i.depthFunc(i.ALWAYS);break;case wo:i.depthFunc(i.LESS);break;case Zi:i.depthFunc(i.LEQUAL);break;case To:i.depthFunc(i.EQUAL);break;case Ao:i.depthFunc(i.GEQUAL);break;case Eo:i.depthFunc(i.GREATER);break;case Co:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ge=Q}},setLocked:function(Q){k=Q},setClear:function(Q){te!==Q&&(se&&(Q=1-Q),i.clearDepth(Q),te=Q)},reset:function(){k=!1,ce=null,ge=null,te=null,se=!1}}}function r(){let k=!1,se=null,ce=null,ge=null,te=null,Q=null,Me=null,ke=null,ot=null;return{setTest:function($e){k||($e?j(i.STENCIL_TEST):ne(i.STENCIL_TEST))},setMask:function($e){se!==$e&&!k&&(i.stencilMask($e),se=$e)},setFunc:function($e,jn,zn){(ce!==$e||ge!==jn||te!==zn)&&(i.stencilFunc($e,jn,zn),ce=$e,ge=jn,te=zn)},setOp:function($e,jn,zn){(Q!==$e||Me!==jn||ke!==zn)&&(i.stencilOp($e,jn,zn),Q=$e,Me=jn,ke=zn)},setLocked:function($e){k=$e},setClear:function($e){ot!==$e&&(i.clearStencil($e),ot=$e)},reset:function(){k=!1,se=null,ce=null,ge=null,te=null,Q=null,Me=null,ke=null,ot=null}}}let s=new t,a=new n,o=new r,l=new WeakMap,c=new WeakMap,f={},u={},h=new WeakMap,p=[],x=null,g=!1,m=null,d=null,T=null,A=null,M=null,R=null,P=null,L=new be(0,0,0),I=0,v=!1,_=null,C=null,y=null,S=null,b=null,D=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,z=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(B)[1]),F=z>=1):B.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),F=z>=2);let W=null,Z={},J=i.getParameter(i.SCISSOR_BOX),oe=i.getParameter(i.VIEWPORT),Fe=new je().fromArray(J),le=new je().fromArray(oe);function ye(k,se,ce,ge){let te=new Uint8Array(4),Q=i.createTexture();i.bindTexture(k,Q),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Me=0;Me<ce;Me++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(se,0,i.RGBA,1,1,ge,0,i.RGBA,i.UNSIGNED_BYTE,te):i.texImage2D(se+Me,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,te);return Q}let Y={};Y[i.TEXTURE_2D]=ye(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=ye(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=ye(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=ye(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),j(i.DEPTH_TEST),a.setFunc(Zi),Ie(!1),_e(Mc),j(i.CULL_FACE),Ke(fi);function j(k){f[k]!==!0&&(i.enable(k),f[k]=!0)}function ne(k){f[k]!==!1&&(i.disable(k),f[k]=!1)}function we(k,se){return u[k]!==se?(i.bindFramebuffer(k,se),u[k]=se,k===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=se),k===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=se),!0):!1}function xe(k,se){let ce=p,ge=!1;if(k){ce=h.get(se),ce===void 0&&(ce=[],h.set(se,ce));let te=k.textures;if(ce.length!==te.length||ce[0]!==i.COLOR_ATTACHMENT0){for(let Q=0,Me=te.length;Q<Me;Q++)ce[Q]=i.COLOR_ATTACHMENT0+Q;ce.length=te.length,ge=!0}}else ce[0]!==i.BACK&&(ce[0]=i.BACK,ge=!0);ge&&i.drawBuffers(ce)}function De(k){return x!==k?(i.useProgram(k),x=k,!0):!1}let mt={[Ci]:i.FUNC_ADD,[Md]:i.FUNC_SUBTRACT,[Sd]:i.FUNC_REVERSE_SUBTRACT};mt[bd]=i.MIN,mt[wd]=i.MAX;let N={[Td]:i.ZERO,[Ad]:i.ONE,[Ed]:i.SRC_COLOR,[Ka]:i.SRC_ALPHA,[Dd]:i.SRC_ALPHA_SATURATE,[Id]:i.DST_COLOR,[Rd]:i.DST_ALPHA,[Cd]:i.ONE_MINUS_SRC_COLOR,[$a]:i.ONE_MINUS_SRC_ALPHA,[Ld]:i.ONE_MINUS_DST_COLOR,[Pd]:i.ONE_MINUS_DST_ALPHA,[Ud]:i.CONSTANT_COLOR,[Fd]:i.ONE_MINUS_CONSTANT_COLOR,[Bd]:i.CONSTANT_ALPHA,[Nd]:i.ONE_MINUS_CONSTANT_ALPHA};function Ke(k,se,ce,ge,te,Q,Me,ke,ot,$e){if(k===fi){g===!0&&(ne(i.BLEND),g=!1);return}if(g===!1&&(j(i.BLEND),g=!0),k!==yd){if(k!==m||$e!==v){if((d!==Ci||M!==Ci)&&(i.blendEquation(i.FUNC_ADD),d=Ci,M=Ci),$e)switch(k){case Yi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ta:i.blendFunc(i.ONE,i.ONE);break;case Sc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Yi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ta:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Sc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}T=null,A=null,R=null,P=null,L.set(0,0,0),I=0,m=k,v=$e}return}te=te||se,Q=Q||ce,Me=Me||ge,(se!==d||te!==M)&&(i.blendEquationSeparate(mt[se],mt[te]),d=se,M=te),(ce!==T||ge!==A||Q!==R||Me!==P)&&(i.blendFuncSeparate(N[ce],N[ge],N[Q],N[Me]),T=ce,A=ge,R=Q,P=Me),(ke.equals(L)===!1||ot!==I)&&(i.blendColor(ke.r,ke.g,ke.b,ot),L.copy(ke),I=ot),m=k,v=!1}function Ne(k,se){k.side===mn?ne(i.CULL_FACE):j(i.CULL_FACE);let ce=k.side===Nt;se&&(ce=!ce),Ie(ce),k.blending===Yi&&k.transparent===!1?Ke(fi):Ke(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),s.setMask(k.colorWrite);let ge=k.stencilWrite;o.setTest(ge),ge&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Se(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):ne(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ie(k){_!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),_=k)}function _e(k){k!==gd?(j(i.CULL_FACE),k!==C&&(k===Mc?i.cullFace(i.BACK):k===_d?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ne(i.CULL_FACE),C=k}function ut(k){k!==y&&(F&&i.lineWidth(k),y=k)}function Se(k,se,ce){k?(j(i.POLYGON_OFFSET_FILL),(S!==se||b!==ce)&&(i.polygonOffset(se,ce),S=se,b=ce)):ne(i.POLYGON_OFFSET_FILL)}function Ge(k){k?j(i.SCISSOR_TEST):ne(i.SCISSOR_TEST)}function It(k){k===void 0&&(k=i.TEXTURE0+D-1),W!==k&&(i.activeTexture(k),W=k)}function St(k,se,ce){ce===void 0&&(W===null?ce=i.TEXTURE0+D-1:ce=W);let ge=Z[ce];ge===void 0&&(ge={type:void 0,texture:void 0},Z[ce]=ge),(ge.type!==k||ge.texture!==se)&&(W!==ce&&(i.activeTexture(ce),W=ce),i.bindTexture(k,se||Y[k]),ge.type=k,ge.texture=se)}function U(){let k=Z[W];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function w(){try{i.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function G(){try{i.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function $(){try{i.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ee(){try{i.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function K(){try{i.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ce(){try{i.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ae(){try{i.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Te(){try{i.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ae(){try{i.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function re(){try{i.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function he(k){Fe.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),Fe.copy(k))}function Ue(k){le.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),le.copy(k))}function Ee(k,se){let ce=c.get(se);ce===void 0&&(ce=new WeakMap,c.set(se,ce));let ge=ce.get(k);ge===void 0&&(ge=i.getUniformBlockIndex(se,k.name),ce.set(k,ge))}function ue(k,se){let ge=c.get(se).get(k);l.get(se)!==ge&&(i.uniformBlockBinding(se,ge,k.__bindingPointIndex),l.set(se,ge))}function Ve(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},W=null,Z={},u={},h=new WeakMap,p=[],x=null,g=!1,m=null,d=null,T=null,A=null,M=null,R=null,P=null,L=new be(0,0,0),I=0,v=!1,_=null,C=null,y=null,S=null,b=null,Fe.set(0,0,i.canvas.width,i.canvas.height),le.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:j,disable:ne,bindFramebuffer:we,drawBuffers:xe,useProgram:De,setBlending:Ke,setMaterial:Ne,setFlipSided:Ie,setCullFace:_e,setLineWidth:ut,setPolygonOffset:Se,setScissorTest:Ge,activeTexture:It,bindTexture:St,unbindTexture:U,compressedTexImage2D:w,compressedTexImage3D:G,texImage2D:Ae,texImage3D:re,updateUBOMapping:Ee,uniformBlockBinding:ue,texStorage2D:ae,texStorage3D:Te,texSubImage2D:$,texSubImage3D:ee,compressedTexSubImage2D:K,compressedTexSubImage3D:Ce,scissor:he,viewport:Ue,reset:Ve}}function Q1(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new qe,f=new WeakMap,u,h=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(U,w){return p?new OffscreenCanvas(U,w):Ps("canvas")}function g(U,w,G){let $=1,ee=St(U);if((ee.width>G||ee.height>G)&&($=G/Math.max(ee.width,ee.height)),$<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let K=Math.floor($*ee.width),Ce=Math.floor($*ee.height);u===void 0&&(u=x(K,Ce));let ae=w?x(K,Ce):u;return ae.width=K,ae.height=Ce,ae.getContext("2d").drawImage(U,0,0,K,Ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+K+"x"+Ce+")."),ae}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),U;return U}function m(U){return U.generateMipmaps}function d(U){i.generateMipmap(U)}function T(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(U,w,G,$,ee=!1){if(U!==null){if(i[U]!==void 0)return i[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let K=w;if(w===i.RED&&(G===i.FLOAT&&(K=i.R32F),G===i.HALF_FLOAT&&(K=i.R16F),G===i.UNSIGNED_BYTE&&(K=i.R8)),w===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.R8UI),G===i.UNSIGNED_SHORT&&(K=i.R16UI),G===i.UNSIGNED_INT&&(K=i.R32UI),G===i.BYTE&&(K=i.R8I),G===i.SHORT&&(K=i.R16I),G===i.INT&&(K=i.R32I)),w===i.RG&&(G===i.FLOAT&&(K=i.RG32F),G===i.HALF_FLOAT&&(K=i.RG16F),G===i.UNSIGNED_BYTE&&(K=i.RG8)),w===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.RG8UI),G===i.UNSIGNED_SHORT&&(K=i.RG16UI),G===i.UNSIGNED_INT&&(K=i.RG32UI),G===i.BYTE&&(K=i.RG8I),G===i.SHORT&&(K=i.RG16I),G===i.INT&&(K=i.RG32I)),w===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.RGB8UI),G===i.UNSIGNED_SHORT&&(K=i.RGB16UI),G===i.UNSIGNED_INT&&(K=i.RGB32UI),G===i.BYTE&&(K=i.RGB8I),G===i.SHORT&&(K=i.RGB16I),G===i.INT&&(K=i.RGB32I)),w===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),G===i.UNSIGNED_INT&&(K=i.RGBA32UI),G===i.BYTE&&(K=i.RGBA8I),G===i.SHORT&&(K=i.RGBA16I),G===i.INT&&(K=i.RGBA32I)),w===i.RGB&&(G===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),w===i.RGBA){let Ce=ee?Cs:Ze.getTransfer($);G===i.FLOAT&&(K=i.RGBA32F),G===i.HALF_FLOAT&&(K=i.RGBA16F),G===i.UNSIGNED_BYTE&&(K=Ce===Qe?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function M(U,w){let G;return U?w===null||w===Li||w===qr?G=i.DEPTH24_STENCIL8:w===Bn?G=i.DEPTH32F_STENCIL8:w===Gr&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Li||w===qr?G=i.DEPTH_COMPONENT24:w===Bn?G=i.DEPTH_COMPONENT32F:w===Gr&&(G=i.DEPTH_COMPONENT16),G}function R(U,w){return m(U)===!0||U.isFramebufferTexture&&U.minFilter!==an&&U.minFilter!==Bt?Math.log2(Math.max(w.width,w.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?w.mipmaps.length:1}function P(U){let w=U.target;w.removeEventListener("dispose",P),I(w),w.isVideoTexture&&f.delete(w)}function L(U){let w=U.target;w.removeEventListener("dispose",L),_(w)}function I(U){let w=n.get(U);if(w.__webglInit===void 0)return;let G=U.source,$=h.get(G);if($){let ee=$[w.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&v(U),Object.keys($).length===0&&h.delete(G)}n.remove(U)}function v(U){let w=n.get(U);i.deleteTexture(w.__webglTexture);let G=U.source,$=h.get(G);delete $[w.__cacheKey],a.memory.textures--}function _(U){let w=n.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),n.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(w.__webglFramebuffer[$]))for(let ee=0;ee<w.__webglFramebuffer[$].length;ee++)i.deleteFramebuffer(w.__webglFramebuffer[$][ee]);else i.deleteFramebuffer(w.__webglFramebuffer[$]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[$])}else{if(Array.isArray(w.__webglFramebuffer))for(let $=0;$<w.__webglFramebuffer.length;$++)i.deleteFramebuffer(w.__webglFramebuffer[$]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let $=0;$<w.__webglColorRenderbuffer.length;$++)w.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[$]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let G=U.textures;for(let $=0,ee=G.length;$<ee;$++){let K=n.get(G[$]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),a.memory.textures--),n.remove(G[$])}n.remove(U)}let C=0;function y(){C=0}function S(){let U=C;return U>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+r.maxTextures),C+=1,U}function b(U){let w=[];return w.push(U.wrapS),w.push(U.wrapT),w.push(U.wrapR||0),w.push(U.magFilter),w.push(U.minFilter),w.push(U.anisotropy),w.push(U.internalFormat),w.push(U.format),w.push(U.type),w.push(U.generateMipmaps),w.push(U.premultiplyAlpha),w.push(U.flipY),w.push(U.unpackAlignment),w.push(U.colorSpace),w.join()}function D(U,w){let G=n.get(U);if(U.isVideoTexture&&Ge(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&G.__version!==U.version){let $=U.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(G,U,w);return}}else U.isExternalTexture&&(G.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+w)}function F(U,w){let G=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&G.__version!==U.version){Y(G,U,w);return}t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+w)}function z(U,w){let G=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&G.__version!==U.version){Y(G,U,w);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+w)}function B(U,w){let G=n.get(U);if(U.version>0&&G.__version!==U.version){j(G,U,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+w)}let W={[Vn]:i.REPEAT,[Ei]:i.CLAMP_TO_EDGE,[ja]:i.MIRRORED_REPEAT},Z={[an]:i.NEAREST,[Yd]:i.NEAREST_MIPMAP_NEAREST,[ra]:i.NEAREST_MIPMAP_LINEAR,[Bt]:i.LINEAR,[Io]:i.LINEAR_MIPMAP_NEAREST,[Tn]:i.LINEAR_MIPMAP_LINEAR},J={[$d]:i.NEVER,[ih]:i.ALWAYS,[jd]:i.LESS,[Dc]:i.LEQUAL,[Qd]:i.EQUAL,[nh]:i.GEQUAL,[eh]:i.GREATER,[th]:i.NOTEQUAL};function oe(U,w){if(w.type===Bn&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Bt||w.magFilter===Io||w.magFilter===ra||w.magFilter===Tn||w.minFilter===Bt||w.minFilter===Io||w.minFilter===ra||w.minFilter===Tn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(U,i.TEXTURE_WRAP_S,W[w.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,W[w.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,W[w.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,Z[w.magFilter]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,Z[w.minFilter]),w.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,J[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===an||w.minFilter!==ra&&w.minFilter!==Tn||w.type===Bn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");i.texParameterf(U,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Fe(U,w){let G=!1;U.__webglInit===void 0&&(U.__webglInit=!0,w.addEventListener("dispose",P));let $=w.source,ee=h.get($);ee===void 0&&(ee={},h.set($,ee));let K=b(w);if(K!==U.__cacheKey){ee[K]===void 0&&(ee[K]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),ee[K].usedTimes++;let Ce=ee[U.__cacheKey];Ce!==void 0&&(ee[U.__cacheKey].usedTimes--,Ce.usedTimes===0&&v(w)),U.__cacheKey=K,U.__webglTexture=ee[K].texture}return G}function le(U,w,G){return Math.floor(Math.floor(U/G)/w)}function ye(U,w,G,$){let K=U.updateRanges;if(K.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,G,$,w.data);else{K.sort((re,he)=>re.start-he.start);let Ce=0;for(let re=1;re<K.length;re++){let he=K[Ce],Ue=K[re],Ee=he.start+he.count,ue=le(Ue.start,w.width,4),Ve=le(he.start,w.width,4);Ue.start<=Ee+1&&ue===Ve&&le(Ue.start+Ue.count-1,w.width,4)===ue?he.count=Math.max(he.count,Ue.start+Ue.count-he.start):(++Ce,K[Ce]=Ue)}K.length=Ce+1;let ae=i.getParameter(i.UNPACK_ROW_LENGTH),Te=i.getParameter(i.UNPACK_SKIP_PIXELS),Ae=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let re=0,he=K.length;re<he;re++){let Ue=K[re],Ee=Math.floor(Ue.start/4),ue=Math.ceil(Ue.count/4),Ve=Ee%w.width,k=Math.floor(Ee/w.width),se=ue,ce=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ve),i.pixelStorei(i.UNPACK_SKIP_ROWS,k),t.texSubImage2D(i.TEXTURE_2D,0,Ve,k,se,ce,G,$,w.data)}U.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ae),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Te),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ae)}}function Y(U,w,G){let $=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&($=i.TEXTURE_3D);let ee=Fe(U,w),K=w.source;t.bindTexture($,U.__webglTexture,i.TEXTURE0+G);let Ce=n.get(K);if(K.version!==Ce.__version||ee===!0){t.activeTexture(i.TEXTURE0+G);let ae=Ze.getPrimaries(Ze.workingColorSpace),Te=w.colorSpace===di?null:Ze.getPrimaries(w.colorSpace),Ae=w.colorSpace===di||ae===Te?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let re=g(w.image,!1,r.maxTextureSize);re=It(w,re);let he=s.convert(w.format,w.colorSpace),Ue=s.convert(w.type),Ee=A(w.internalFormat,he,Ue,w.colorSpace,w.isVideoTexture);oe($,w);let ue,Ve=w.mipmaps,k=w.isVideoTexture!==!0,se=Ce.__version===void 0||ee===!0,ce=K.dataReady,ge=R(w,re);if(w.isDepthTexture)Ee=M(w.format===Xr,w.type),se&&(k?t.texStorage2D(i.TEXTURE_2D,1,Ee,re.width,re.height):t.texImage2D(i.TEXTURE_2D,0,Ee,re.width,re.height,0,he,Ue,null));else if(w.isDataTexture)if(Ve.length>0){k&&se&&t.texStorage2D(i.TEXTURE_2D,ge,Ee,Ve[0].width,Ve[0].height);for(let te=0,Q=Ve.length;te<Q;te++)ue=Ve[te],k?ce&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,ue.width,ue.height,he,Ue,ue.data):t.texImage2D(i.TEXTURE_2D,te,Ee,ue.width,ue.height,0,he,Ue,ue.data);w.generateMipmaps=!1}else k?(se&&t.texStorage2D(i.TEXTURE_2D,ge,Ee,re.width,re.height),ce&&ye(w,re,he,Ue)):t.texImage2D(i.TEXTURE_2D,0,Ee,re.width,re.height,0,he,Ue,re.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){k&&se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ge,Ee,Ve[0].width,Ve[0].height,re.depth);for(let te=0,Q=Ve.length;te<Q;te++)if(ue=Ve[te],w.format!==An)if(he!==null)if(k){if(ce)if(w.layerUpdates.size>0){let Me=zc(ue.width,ue.height,w.format,w.type);for(let ke of w.layerUpdates){let ot=ue.data.subarray(ke*Me/ue.data.BYTES_PER_ELEMENT,(ke+1)*Me/ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,ke,ue.width,ue.height,1,he,ot)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,ue.width,ue.height,re.depth,he,ue.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,te,Ee,ue.width,ue.height,re.depth,0,ue.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?ce&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,ue.width,ue.height,re.depth,he,Ue,ue.data):t.texImage3D(i.TEXTURE_2D_ARRAY,te,Ee,ue.width,ue.height,re.depth,0,he,Ue,ue.data)}else{k&&se&&t.texStorage2D(i.TEXTURE_2D,ge,Ee,Ve[0].width,Ve[0].height);for(let te=0,Q=Ve.length;te<Q;te++)ue=Ve[te],w.format!==An?he!==null?k?ce&&t.compressedTexSubImage2D(i.TEXTURE_2D,te,0,0,ue.width,ue.height,he,ue.data):t.compressedTexImage2D(i.TEXTURE_2D,te,Ee,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?ce&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,ue.width,ue.height,he,Ue,ue.data):t.texImage2D(i.TEXTURE_2D,te,Ee,ue.width,ue.height,0,he,Ue,ue.data)}else if(w.isDataArrayTexture)if(k){if(se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ge,Ee,re.width,re.height,re.depth),ce)if(w.layerUpdates.size>0){let te=zc(re.width,re.height,w.format,w.type);for(let Q of w.layerUpdates){let Me=re.data.subarray(Q*te/re.data.BYTES_PER_ELEMENT,(Q+1)*te/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,re.width,re.height,1,he,Ue,Me)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,he,Ue,re.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ee,re.width,re.height,re.depth,0,he,Ue,re.data);else if(w.isData3DTexture)k?(se&&t.texStorage3D(i.TEXTURE_3D,ge,Ee,re.width,re.height,re.depth),ce&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,he,Ue,re.data)):t.texImage3D(i.TEXTURE_3D,0,Ee,re.width,re.height,re.depth,0,he,Ue,re.data);else if(w.isFramebufferTexture){if(se)if(k)t.texStorage2D(i.TEXTURE_2D,ge,Ee,re.width,re.height);else{let te=re.width,Q=re.height;for(let Me=0;Me<ge;Me++)t.texImage2D(i.TEXTURE_2D,Me,Ee,te,Q,0,he,Ue,null),te>>=1,Q>>=1}}else if(Ve.length>0){if(k&&se){let te=St(Ve[0]);t.texStorage2D(i.TEXTURE_2D,ge,Ee,te.width,te.height)}for(let te=0,Q=Ve.length;te<Q;te++)ue=Ve[te],k?ce&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,he,Ue,ue):t.texImage2D(i.TEXTURE_2D,te,Ee,he,Ue,ue);w.generateMipmaps=!1}else if(k){if(se){let te=St(re);t.texStorage2D(i.TEXTURE_2D,ge,Ee,te.width,te.height)}ce&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,he,Ue,re)}else t.texImage2D(i.TEXTURE_2D,0,Ee,he,Ue,re);m(w)&&d($),Ce.__version=K.version,w.onUpdate&&w.onUpdate(w)}U.__version=w.version}function j(U,w,G){if(w.image.length!==6)return;let $=Fe(U,w),ee=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+G);let K=n.get(ee);if(ee.version!==K.__version||$===!0){t.activeTexture(i.TEXTURE0+G);let Ce=Ze.getPrimaries(Ze.workingColorSpace),ae=w.colorSpace===di?null:Ze.getPrimaries(w.colorSpace),Te=w.colorSpace===di||Ce===ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let Ae=w.isCompressedTexture||w.image[0].isCompressedTexture,re=w.image[0]&&w.image[0].isDataTexture,he=[];for(let Q=0;Q<6;Q++)!Ae&&!re?he[Q]=g(w.image[Q],!0,r.maxCubemapSize):he[Q]=re?w.image[Q].image:w.image[Q],he[Q]=It(w,he[Q]);let Ue=he[0],Ee=s.convert(w.format,w.colorSpace),ue=s.convert(w.type),Ve=A(w.internalFormat,Ee,ue,w.colorSpace),k=w.isVideoTexture!==!0,se=K.__version===void 0||$===!0,ce=ee.dataReady,ge=R(w,Ue);oe(i.TEXTURE_CUBE_MAP,w);let te;if(Ae){k&&se&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ge,Ve,Ue.width,Ue.height);for(let Q=0;Q<6;Q++){te=he[Q].mipmaps;for(let Me=0;Me<te.length;Me++){let ke=te[Me];w.format!==An?Ee!==null?k?ce&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Me,0,0,ke.width,ke.height,Ee,ke.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Me,Ve,ke.width,ke.height,0,ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Me,0,0,ke.width,ke.height,Ee,ue,ke.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Me,Ve,ke.width,ke.height,0,Ee,ue,ke.data)}}}else{if(te=w.mipmaps,k&&se){te.length>0&&ge++;let Q=St(he[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ge,Ve,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(re){k?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,he[Q].width,he[Q].height,Ee,ue,he[Q].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Ve,he[Q].width,he[Q].height,0,Ee,ue,he[Q].data);for(let Me=0;Me<te.length;Me++){let ot=te[Me].image[Q].image;k?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Me+1,0,0,ot.width,ot.height,Ee,ue,ot.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Me+1,Ve,ot.width,ot.height,0,Ee,ue,ot.data)}}else{k?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Ee,ue,he[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Ve,Ee,ue,he[Q]);for(let Me=0;Me<te.length;Me++){let ke=te[Me];k?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Me+1,0,0,Ee,ue,ke.image[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Me+1,Ve,Ee,ue,ke.image[Q])}}}m(w)&&d(i.TEXTURE_CUBE_MAP),K.__version=ee.version,w.onUpdate&&w.onUpdate(w)}U.__version=w.version}function ne(U,w,G,$,ee,K){let Ce=s.convert(G.format,G.colorSpace),ae=s.convert(G.type),Te=A(G.internalFormat,Ce,ae,G.colorSpace),Ae=n.get(w),re=n.get(G);if(re.__renderTarget=w,!Ae.__hasExternalTextures){let he=Math.max(1,w.width>>K),Ue=Math.max(1,w.height>>K);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,K,Te,he,Ue,w.depth,0,Ce,ae,null):t.texImage2D(ee,K,Te,he,Ue,0,Ce,ae,null)}t.bindFramebuffer(i.FRAMEBUFFER,U),Se(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,ee,re.__webglTexture,0,ut(w)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,ee,re.__webglTexture,K),t.bindFramebuffer(i.FRAMEBUFFER,null)}function we(U,w,G){if(i.bindRenderbuffer(i.RENDERBUFFER,U),w.depthBuffer){let $=w.depthTexture,ee=$&&$.isDepthTexture?$.type:null,K=M(w.stencilBuffer,ee),Ce=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=ut(w);Se(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ae,K,w.width,w.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,ae,K,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,K,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ce,i.RENDERBUFFER,U)}else{let $=w.textures;for(let ee=0;ee<$.length;ee++){let K=$[ee],Ce=s.convert(K.format,K.colorSpace),ae=s.convert(K.type),Te=A(K.internalFormat,Ce,ae,K.colorSpace),Ae=ut(w);G&&Se(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae,Te,w.width,w.height):Se(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae,Te,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Te,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function xe(U,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,U),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=n.get(w.depthTexture);$.__renderTarget=w,(!$.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),D(w.depthTexture,0);let ee=$.__webglTexture,K=ut(w);if(w.depthTexture.format===Ur)Se(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ee,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ee,0);else if(w.depthTexture.format===Xr)Se(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ee,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function De(U){let w=n.get(U),G=U.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==U.depthTexture){let $=U.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),$){let ee=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,$.removeEventListener("dispose",ee)};$.addEventListener("dispose",ee),w.__depthDisposeCallback=ee}w.__boundDepthTexture=$}if(U.depthTexture&&!w.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let $=U.texture.mipmaps;$&&$.length>0?xe(w.__webglFramebuffer[0],U):xe(w.__webglFramebuffer,U)}else if(G){w.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[$]),w.__webglDepthbuffer[$]===void 0)w.__webglDepthbuffer[$]=i.createRenderbuffer(),we(w.__webglDepthbuffer[$],U,!1);else{let ee=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=w.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,K)}}else{let $=U.texture.mipmaps;if($&&$.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),we(w.__webglDepthbuffer,U,!1);else{let ee=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,K)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function mt(U,w,G){let $=n.get(U);w!==void 0&&ne($.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&De(U)}function N(U){let w=U.texture,G=n.get(U),$=n.get(w);U.addEventListener("dispose",L);let ee=U.textures,K=U.isWebGLCubeRenderTarget===!0,Ce=ee.length>1;if(Ce||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=w.version,a.memory.textures++),K){G.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(w.mipmaps&&w.mipmaps.length>0){G.__webglFramebuffer[ae]=[];for(let Te=0;Te<w.mipmaps.length;Te++)G.__webglFramebuffer[ae][Te]=i.createFramebuffer()}else G.__webglFramebuffer[ae]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){G.__webglFramebuffer=[];for(let ae=0;ae<w.mipmaps.length;ae++)G.__webglFramebuffer[ae]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Ce)for(let ae=0,Te=ee.length;ae<Te;ae++){let Ae=n.get(ee[ae]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=i.createTexture(),a.memory.textures++)}if(U.samples>0&&Se(U)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ae=0;ae<ee.length;ae++){let Te=ee[ae];G.__webglColorRenderbuffer[ae]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[ae]);let Ae=s.convert(Te.format,Te.colorSpace),re=s.convert(Te.type),he=A(Te.internalFormat,Ae,re,Te.colorSpace,U.isXRRenderTarget===!0),Ue=ut(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ue,he,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,G.__webglColorRenderbuffer[ae])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),we(G.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),oe(i.TEXTURE_CUBE_MAP,w);for(let ae=0;ae<6;ae++)if(w.mipmaps&&w.mipmaps.length>0)for(let Te=0;Te<w.mipmaps.length;Te++)ne(G.__webglFramebuffer[ae][Te],U,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Te);else ne(G.__webglFramebuffer[ae],U,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);m(w)&&d(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ce){for(let ae=0,Te=ee.length;ae<Te;ae++){let Ae=ee[ae],re=n.get(Ae),he=i.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(he=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(he,re.__webglTexture),oe(he,Ae),ne(G.__webglFramebuffer,U,Ae,i.COLOR_ATTACHMENT0+ae,he,0),m(Ae)&&d(he)}t.unbindTexture()}else{let ae=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(ae=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ae,$.__webglTexture),oe(ae,w),w.mipmaps&&w.mipmaps.length>0)for(let Te=0;Te<w.mipmaps.length;Te++)ne(G.__webglFramebuffer[Te],U,w,i.COLOR_ATTACHMENT0,ae,Te);else ne(G.__webglFramebuffer,U,w,i.COLOR_ATTACHMENT0,ae,0);m(w)&&d(ae),t.unbindTexture()}U.depthBuffer&&De(U)}function Ke(U){let w=U.textures;for(let G=0,$=w.length;G<$;G++){let ee=w[G];if(m(ee)){let K=T(U),Ce=n.get(ee).__webglTexture;t.bindTexture(K,Ce),d(K),t.unbindTexture()}}}let Ne=[],Ie=[];function _e(U){if(U.samples>0){if(Se(U)===!1){let w=U.textures,G=U.width,$=U.height,ee=i.COLOR_BUFFER_BIT,K=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ce=n.get(U),ae=w.length>1;if(ae)for(let Ae=0;Ae<w.length;Ae++)t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer);let Te=U.texture.mipmaps;Te&&Te.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Ae=0;Ae<w.length;Ae++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),ae){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Ae]);let re=n.get(w[Ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,re,0)}i.blitFramebuffer(0,0,G,$,0,0,G,$,ee,i.NEAREST),l===!0&&(Ne.length=0,Ie.length=0,Ne.push(i.COLOR_ATTACHMENT0+Ae),U.depthBuffer&&U.resolveDepthBuffer===!1&&(Ne.push(K),Ie.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ie)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ne))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ae)for(let Ae=0;Ae<w.length;Ae++){t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Ae]);let re=n.get(w[Ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,re,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&l){let w=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function ut(U){return Math.min(r.maxSamples,U.samples)}function Se(U){let w=n.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ge(U){let w=a.render.frame;f.get(U)!==w&&(f.set(U,w),U.update())}function It(U,w){let G=U.colorSpace,$=U.format,ee=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||G!==Ji&&G!==di&&(Ze.getTransfer(G)===Qe?($!==An||ee!==Fn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),w}function St(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=S,this.resetTextureUnits=y,this.setTexture2D=D,this.setTexture2DArray=F,this.setTexture3D=z,this.setTextureCube=B,this.rebindTextures=mt,this.setupRenderTarget=N,this.updateRenderTargetMipmap=Ke,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=ne,this.useMultisampledRTT=Se}function e_(i,e){function t(n,r=di){let s,a=Ze.getTransfer(r);if(n===Fn)return i.UNSIGNED_BYTE;if(n===Do)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Uo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Cc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Rc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ac)return i.BYTE;if(n===Ec)return i.SHORT;if(n===Gr)return i.UNSIGNED_SHORT;if(n===Lo)return i.INT;if(n===Li)return i.UNSIGNED_INT;if(n===Bn)return i.FLOAT;if(n===Wr)return i.HALF_FLOAT;if(n===Pc)return i.ALPHA;if(n===Ic)return i.RGB;if(n===An)return i.RGBA;if(n===Ur)return i.DEPTH_COMPONENT;if(n===Xr)return i.DEPTH_STENCIL;if(n===Fo)return i.RED;if(n===Bo)return i.RED_INTEGER;if(n===Lc)return i.RG;if(n===No)return i.RG_INTEGER;if(n===Oo)return i.RGBA_INTEGER;if(n===sa||n===aa||n===oa||n===la)if(a===Qe)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===sa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===aa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===oa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===la)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===sa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===aa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===oa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===la)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ko||n===zo||n===Ho||n===Vo)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===ko)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===zo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ho)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Vo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Go||n===Wo||n===qo)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Go||n===Wo)return a===Qe?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===qo)return a===Qe?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Xo||n===Yo||n===Zo||n===Jo||n===Ko||n===$o||n===jo||n===Qo||n===el||n===tl||n===nl||n===il||n===rl||n===sl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Xo)return a===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Yo)return a===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Zo)return a===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Jo)return a===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ko)return a===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===$o)return a===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===jo)return a===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Qo)return a===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===el)return a===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===tl)return a===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===nl)return a===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===il)return a===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===rl)return a===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===sl)return a===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===al||n===ol||n===ll)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===al)return a===Qe?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ol)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ll)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===cl||n===fl||n===ul||n===dl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===cl)return s.COMPRESSED_RED_RGTC1_EXT;if(n===fl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ul)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===dl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===qr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var t_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,n_=`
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

}`,Qc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Gs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new on({vertexShader:t_,fragmentShader:n_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new st(new wn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ef=class extends ai{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,f=null,u=null,h=null,p=null,x=null,g=typeof XRWebGLBinding<"u",m=new Qc,d={},T=t.getContextAttributes(),A=null,M=null,R=[],P=[],L=new qe,I=null,v=new At;v.viewport=new je;let _=new At;_.viewport=new je;let C=[v,_],y=new Mo,S=null,b=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let j=R[Y];return j===void 0&&(j=new Or,R[Y]=j),j.getTargetRaySpace()},this.getControllerGrip=function(Y){let j=R[Y];return j===void 0&&(j=new Or,R[Y]=j),j.getGripSpace()},this.getHand=function(Y){let j=R[Y];return j===void 0&&(j=new Or,R[Y]=j),j.getHandSpace()};function D(Y){let j=P.indexOf(Y.inputSource);if(j===-1)return;let ne=R[j];ne!==void 0&&(ne.update(Y.inputSource,Y.frame,c||a),ne.dispatchEvent({type:Y.type,data:Y.inputSource}))}function F(){r.removeEventListener("select",D),r.removeEventListener("selectstart",D),r.removeEventListener("selectend",D),r.removeEventListener("squeeze",D),r.removeEventListener("squeezestart",D),r.removeEventListener("squeezeend",D),r.removeEventListener("end",F),r.removeEventListener("inputsourceschange",z);for(let Y=0;Y<R.length;Y++){let j=P[Y];j!==null&&(P[Y]=null,R[Y].disconnect(j))}S=null,b=null,m.reset();for(let Y in d)delete d[Y];e.setRenderTarget(A),p=null,h=null,u=null,r=null,M=null,ye.stop(),n.isPresenting=!1,e.setPixelRatio(I),e.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(A=e.getRenderTarget(),r.addEventListener("select",D),r.addEventListener("selectstart",D),r.addEventListener("selectend",D),r.addEventListener("squeeze",D),r.addEventListener("squeezestart",D),r.addEventListener("squeezeend",D),r.addEventListener("end",F),r.addEventListener("inputsourceschange",z),T.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(L),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let ne=null,we=null,xe=null;T.depth&&(xe=T.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=T.stencil?Xr:Ur,we=T.stencil?qr:Li);let De={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:s};u=this.getBinding(),h=u.createProjectionLayer(De),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),M=new Gn(h.textureWidth,h.textureHeight,{format:An,type:Fn,depthTexture:new Vs(h.textureWidth,h.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:T.stencil,colorSpace:e.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let ne={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,ne),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Gn(p.framebufferWidth,p.framebufferHeight,{format:An,type:Fn,colorSpace:e.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),ye.setContext(r),ye.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function z(Y){for(let j=0;j<Y.removed.length;j++){let ne=Y.removed[j],we=P.indexOf(ne);we>=0&&(P[we]=null,R[we].disconnect(ne))}for(let j=0;j<Y.added.length;j++){let ne=Y.added[j],we=P.indexOf(ne);if(we===-1){for(let De=0;De<R.length;De++)if(De>=P.length){P.push(ne),we=De;break}else if(P[De]===null){P[De]=ne,we=De;break}if(we===-1)break}let xe=R[we];xe&&xe.connect(ne)}}let B=new O,W=new O;function Z(Y,j,ne){B.setFromMatrixPosition(j.matrixWorld),W.setFromMatrixPosition(ne.matrixWorld);let we=B.distanceTo(W),xe=j.projectionMatrix.elements,De=ne.projectionMatrix.elements,mt=xe[14]/(xe[10]-1),N=xe[14]/(xe[10]+1),Ke=(xe[9]+1)/xe[5],Ne=(xe[9]-1)/xe[5],Ie=(xe[8]-1)/xe[0],_e=(De[8]+1)/De[0],ut=mt*Ie,Se=mt*_e,Ge=we/(-Ie+_e),It=Ge*-Ie;if(j.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(It),Y.translateZ(Ge),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),xe[10]===-1)Y.projectionMatrix.copy(j.projectionMatrix),Y.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let St=mt+Ge,U=N+Ge,w=ut-It,G=Se+(we-It),$=Ke*N/U*St,ee=Ne*N/U*St;Y.projectionMatrix.makePerspective(w,G,$,ee,St,U),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function J(Y,j){j===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(j.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let j=Y.near,ne=Y.far;m.texture!==null&&(m.depthNear>0&&(j=m.depthNear),m.depthFar>0&&(ne=m.depthFar)),y.near=_.near=v.near=j,y.far=_.far=v.far=ne,(S!==y.near||b!==y.far)&&(r.updateRenderState({depthNear:y.near,depthFar:y.far}),S=y.near,b=y.far),y.layers.mask=Y.layers.mask|6,v.layers.mask=y.layers.mask&3,_.layers.mask=y.layers.mask&5;let we=Y.parent,xe=y.cameras;J(y,we);for(let De=0;De<xe.length;De++)J(xe[De],we);xe.length===2?Z(y,v,_):y.projectionMatrix.copy(v.projectionMatrix),oe(Y,y,we)};function oe(Y,j,ne){ne===null?Y.matrix.copy(j.matrixWorld):(Y.matrix.copy(ne.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(j.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(j.projectionMatrix),Y.projectionMatrixInverse.copy(j.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Fr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(Y){l=Y,h!==null&&(h.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(y)},this.getCameraTexture=function(Y){return d[Y]};let Fe=null;function le(Y,j){if(f=j.getViewerPose(c||a),x=j,f!==null){let ne=f.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let we=!1;ne.length!==y.cameras.length&&(y.cameras.length=0,we=!0);for(let N=0;N<ne.length;N++){let Ke=ne[N],Ne=null;if(p!==null)Ne=p.getViewport(Ke);else{let _e=u.getViewSubImage(h,Ke);Ne=_e.viewport,N===0&&(e.setRenderTargetTextures(M,_e.colorTexture,_e.depthStencilTexture),e.setRenderTarget(M))}let Ie=C[N];Ie===void 0&&(Ie=new At,Ie.layers.enable(N),Ie.viewport=new je,C[N]=Ie),Ie.matrix.fromArray(Ke.transform.matrix),Ie.matrix.decompose(Ie.position,Ie.quaternion,Ie.scale),Ie.projectionMatrix.fromArray(Ke.projectionMatrix),Ie.projectionMatrixInverse.copy(Ie.projectionMatrix).invert(),Ie.viewport.set(Ne.x,Ne.y,Ne.width,Ne.height),N===0&&(y.matrix.copy(Ie.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),we===!0&&y.cameras.push(Ie)}let xe=r.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&g){u=n.getBinding();let N=u.getDepthInformation(ne[0]);N&&N.isValid&&N.texture&&m.init(N,r.renderState)}if(xe&&xe.includes("camera-access")&&g){e.state.unbindTexture(),u=n.getBinding();for(let N=0;N<ne.length;N++){let Ke=ne[N].camera;if(Ke){let Ne=d[Ke];Ne||(Ne=new Gs,d[Ke]=Ne);let Ie=u.getCameraImage(Ke);Ne.sourceTexture=Ie}}}}for(let ne=0;ne<R.length;ne++){let we=P[ne],xe=R[ne];we!==null&&xe!==void 0&&xe.update(we,j,c||a)}Fe&&Fe(Y,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),x=null}let ye=new Lh;ye.setAnimationLoop(le),this.setAnimationLoop=function(Y){Fe=Y},this.dispose=function(){}}},ar=new hn,i_=new nt;function r_(i,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Nc(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function r(m,d,T,A,M){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(m,d):d.isMeshToonMaterial?(s(m,d),u(m,d)):d.isMeshPhongMaterial?(s(m,d),f(m,d)):d.isMeshStandardMaterial?(s(m,d),h(m,d),d.isMeshPhysicalMaterial&&p(m,d,M)):d.isMeshMatcapMaterial?(s(m,d),x(m,d)):d.isMeshDepthMaterial?s(m,d):d.isMeshDistanceMaterial?(s(m,d),g(m,d)):d.isMeshNormalMaterial?s(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,T,A):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Nt&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Nt&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let T=e.get(d),A=T.envMap,M=T.envMapRotation;A&&(m.envMap.value=A,ar.copy(M),ar.x*=-1,ar.y*=-1,ar.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(ar.y*=-1,ar.z*=-1),m.envMapRotation.value.setFromMatrix4(i_.makeRotationFromEuler(ar)),m.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,T,A){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*T,m.scale.value=A*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function f(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function h(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,T){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Nt&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,d){d.matcap&&(m.matcap.value=d.matcap)}function g(m,d){let T=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function s_(i,e,t,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,A){let M=A.program;n.uniformBlockBinding(T,M)}function c(T,A){let M=r[T.id];M===void 0&&(x(T),M=f(T),r[T.id]=M,T.addEventListener("dispose",m));let R=A.program;n.updateUBOMapping(T,R);let P=e.render.frame;s[T.id]!==P&&(h(T),s[T.id]=P)}function f(T){let A=u();T.__bindingPointIndex=A;let M=i.createBuffer(),R=T.__size,P=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,R,P),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,A,M),M}function u(){for(let T=0;T<o;T++)if(a.indexOf(T)===-1)return a.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(T){let A=r[T.id],M=T.uniforms,R=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let P=0,L=M.length;P<L;P++){let I=Array.isArray(M[P])?M[P]:[M[P]];for(let v=0,_=I.length;v<_;v++){let C=I[v];if(p(C,P,v,R)===!0){let y=C.__offset,S=Array.isArray(C.value)?C.value:[C.value],b=0;for(let D=0;D<S.length;D++){let F=S[D],z=g(F);typeof F=="number"||typeof F=="boolean"?(C.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,y+b,C.__data)):F.isMatrix3?(C.__data[0]=F.elements[0],C.__data[1]=F.elements[1],C.__data[2]=F.elements[2],C.__data[3]=0,C.__data[4]=F.elements[3],C.__data[5]=F.elements[4],C.__data[6]=F.elements[5],C.__data[7]=0,C.__data[8]=F.elements[6],C.__data[9]=F.elements[7],C.__data[10]=F.elements[8],C.__data[11]=0):(F.toArray(C.__data,b),b+=z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,y,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(T,A,M,R){let P=T.value,L=A+"_"+M;if(R[L]===void 0)return typeof P=="number"||typeof P=="boolean"?R[L]=P:R[L]=P.clone(),!0;{let I=R[L];if(typeof P=="number"||typeof P=="boolean"){if(I!==P)return R[L]=P,!0}else if(I.equals(P)===!1)return I.copy(P),!0}return!1}function x(T){let A=T.uniforms,M=0,R=16;for(let L=0,I=A.length;L<I;L++){let v=Array.isArray(A[L])?A[L]:[A[L]];for(let _=0,C=v.length;_<C;_++){let y=v[_],S=Array.isArray(y.value)?y.value:[y.value];for(let b=0,D=S.length;b<D;b++){let F=S[b],z=g(F),B=M%R,W=B%z.boundary,Z=B+W;M+=W,Z!==0&&R-Z<z.storage&&(M+=R-Z),y.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),y.__offset=M,M+=z.storage}}}let P=M%R;return P>0&&(M+=R-P),T.__size=M,T.__cache={},this}function g(T){let A={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(A.boundary=4,A.storage=4):T.isVector2?(A.boundary=8,A.storage=8):T.isVector3||T.isColor?(A.boundary=16,A.storage=12):T.isVector4?(A.boundary=16,A.storage=16):T.isMatrix3?(A.boundary=48,A.storage=48):T.isMatrix4?(A.boundary=64,A.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),A}function m(T){let A=T.target;A.removeEventListener("dispose",m);let M=a.indexOf(A.__bindingPointIndex);a.splice(M,1),i.deleteBuffer(r[A.id]),delete r[A.id],delete s[A.id]}function d(){for(let T in r)i.deleteBuffer(r[T]);a=[],r={},s={}}return{bind:l,update:c,dispose:d}}var gl=class{constructor(e={}){let{canvas:t=rh(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=new Uint32Array(4),g=new Int32Array(4),m=null,d=null,T=[],A=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,R=!1;this._outputColorSpace=jt;let P=0,L=0,I=null,v=-1,_=null,C=new je,y=new je,S=null,b=new be(0),D=0,F=t.width,z=t.height,B=1,W=null,Z=null,J=new je(0,0,F,z),oe=new je(0,0,F,z),Fe=!1,le=new zr,ye=!1,Y=!1,j=new nt,ne=new O,we=new je,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},De=!1;function mt(){return I===null?B:1}let N=n;function Ke(E,H){return t.getContext(E,H)}try{let E={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ce,!1),t.addEventListener("webglcontextrestored",ge,!1),t.addEventListener("webglcontextcreationerror",te,!1),N===null){let H="webgl2";if(N=Ke(H,E),N===null)throw Ke(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Ne,Ie,_e,ut,Se,Ge,It,St,U,w,G,$,ee,K,Ce,ae,Te,Ae,re,he,Ue,Ee,ue,Ve;function k(){Ne=new bg(N),Ne.init(),Ee=new e_(N,Ne),Ie=new xg(N,Ne,e,Ee),_e=new j1(N,Ne),Ie.reversedDepthBuffer&&h&&_e.buffers.depth.setReversed(!0),ut=new Ag(N),Se=new k1,Ge=new Q1(N,Ne,_e,Se,Ie,Ee,ut),It=new _g(M),St=new Sg(M),U=new Lm(N),ue=new pg(N,U),w=new wg(N,U,ut,ue),G=new Cg(N,w,U,ut),re=new Eg(N,Ie,Ge),ae=new gg(Se),$=new O1(M,It,St,Ne,Ie,ue,ae),ee=new r_(M,Se),K=new H1,Ce=new Y1(Ne),Ae=new hg(M,It,St,_e,G,p,l),Te=new K1(M,G,Ie),Ve=new s_(N,ut,Ie,_e),he=new mg(N,Ne,ut),Ue=new Tg(N,Ne,ut),ut.programs=$.programs,M.capabilities=Ie,M.extensions=Ne,M.properties=Se,M.renderLists=K,M.shadowMap=Te,M.state=_e,M.info=ut}k();let se=new ef(M,N);this.xr=se,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let E=Ne.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Ne.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(E){E!==void 0&&(B=E,this.setSize(F,z,!1))},this.getSize=function(E){return E.set(F,z)},this.setSize=function(E,H,q=!0){if(se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=E,z=H,t.width=Math.floor(E*B),t.height=Math.floor(H*B),q===!0&&(t.style.width=E+"px",t.style.height=H+"px"),this.setViewport(0,0,E,H)},this.getDrawingBufferSize=function(E){return E.set(F*B,z*B).floor()},this.setDrawingBufferSize=function(E,H,q){F=E,z=H,B=q,t.width=Math.floor(E*q),t.height=Math.floor(H*q),this.setViewport(0,0,E,H)},this.getCurrentViewport=function(E){return E.copy(C)},this.getViewport=function(E){return E.copy(J)},this.setViewport=function(E,H,q,X){E.isVector4?J.set(E.x,E.y,E.z,E.w):J.set(E,H,q,X),_e.viewport(C.copy(J).multiplyScalar(B).round())},this.getScissor=function(E){return E.copy(oe)},this.setScissor=function(E,H,q,X){E.isVector4?oe.set(E.x,E.y,E.z,E.w):oe.set(E,H,q,X),_e.scissor(y.copy(oe).multiplyScalar(B).round())},this.getScissorTest=function(){return Fe},this.setScissorTest=function(E){_e.setScissorTest(Fe=E)},this.setOpaqueSort=function(E){W=E},this.setTransparentSort=function(E){Z=E},this.getClearColor=function(E){return E.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor(...arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha(...arguments)},this.clear=function(E=!0,H=!0,q=!0){let X=0;if(E){let V=!1;if(I!==null){let ie=I.texture.format;V=ie===Oo||ie===No||ie===Bo}if(V){let ie=I.texture.type,de=ie===Fn||ie===Li||ie===Gr||ie===qr||ie===Do||ie===Uo,ve=Ae.getClearColor(),me=Ae.getClearAlpha(),Le=ve.r,Be=ve.g,Re=ve.b;de?(x[0]=Le,x[1]=Be,x[2]=Re,x[3]=me,N.clearBufferuiv(N.COLOR,0,x)):(g[0]=Le,g[1]=Be,g[2]=Re,g[3]=me,N.clearBufferiv(N.COLOR,0,g))}else X|=N.COLOR_BUFFER_BIT}H&&(X|=N.DEPTH_BUFFER_BIT),q&&(X|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",ge,!1),t.removeEventListener("webglcontextcreationerror",te,!1),Ae.dispose(),K.dispose(),Ce.dispose(),Se.dispose(),It.dispose(),St.dispose(),G.dispose(),ue.dispose(),Ve.dispose(),$.dispose(),se.dispose(),se.removeEventListener("sessionstart",zn),se.removeEventListener("sessionend",Nu),zi.stop()};function ce(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function ge(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let E=ut.autoReset,H=Te.enabled,q=Te.autoUpdate,X=Te.needsUpdate,V=Te.type;k(),ut.autoReset=E,Te.enabled=H,Te.autoUpdate=q,Te.needsUpdate=X,Te.type=V}function te(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Q(E){let H=E.target;H.removeEventListener("dispose",Q),Me(H)}function Me(E){ke(E),Se.remove(E)}function ke(E){let H=Se.get(E).programs;H!==void 0&&(H.forEach(function(q){$.releaseProgram(q)}),E.isShaderMaterial&&$.releaseShaderCache(E))}this.renderBufferDirect=function(E,H,q,X,V,ie){H===null&&(H=xe);let de=V.isMesh&&V.matrixWorld.determinant()<0,ve=wp(E,H,q,X,V);_e.setMaterial(X,de);let me=q.index,Le=1;if(X.wireframe===!0){if(me=w.getWireframeAttribute(q),me===void 0)return;Le=2}let Be=q.drawRange,Re=q.attributes.position,Xe=Be.start*Le,tt=(Be.start+Be.count)*Le;ie!==null&&(Xe=Math.max(Xe,ie.start*Le),tt=Math.min(tt,(ie.start+ie.count)*Le)),me!==null?(Xe=Math.max(Xe,0),tt=Math.min(tt,me.count)):Re!=null&&(Xe=Math.max(Xe,0),tt=Math.min(tt,Re.count));let xt=tt-Xe;if(xt<0||xt===1/0)return;ue.setup(V,X,ve,q,me);let lt,rt=he;if(me!==null&&(lt=U.get(me),rt=Ue,rt.setIndex(lt)),V.isMesh)X.wireframe===!0?(_e.setLineWidth(X.wireframeLinewidth*mt()),rt.setMode(N.LINES)):rt.setMode(N.TRIANGLES);else if(V.isLine){let Pe=X.linewidth;Pe===void 0&&(Pe=1),_e.setLineWidth(Pe*mt()),V.isLineSegments?rt.setMode(N.LINES):V.isLineLoop?rt.setMode(N.LINE_LOOP):rt.setMode(N.LINE_STRIP)}else V.isPoints?rt.setMode(N.POINTS):V.isSprite&&rt.setMode(N.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)Br("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),rt.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(Ne.get("WEBGL_multi_draw"))rt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Pe=V._multiDrawStarts,dt=V._multiDrawCounts,Je=V._multiDrawCount,cn=me?U.get(me).bytesPerElement:1,xr=Se.get(X).currentProgram.getUniforms();for(let fn=0;fn<Je;fn++)xr.setValue(N,"_gl_DrawID",fn),rt.render(Pe[fn]/cn,dt[fn])}else if(V.isInstancedMesh)rt.renderInstances(Xe,xt,V.count);else if(q.isInstancedBufferGeometry){let Pe=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,dt=Math.min(q.instanceCount,Pe);rt.renderInstances(Xe,xt,dt)}else rt.render(Xe,xt)};function ot(E,H,q){E.transparent===!0&&E.side===mn&&E.forceSinglePass===!1?(E.side=Nt,E.needsUpdate=!0,Aa(E,H,q),E.side=si,E.needsUpdate=!0,Aa(E,H,q),E.side=mn):Aa(E,H,q)}this.compile=function(E,H,q=null){q===null&&(q=E),d=Ce.get(q),d.init(H),A.push(d),q.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(d.pushLight(V),V.castShadow&&d.pushShadow(V))}),E!==q&&E.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(d.pushLight(V),V.castShadow&&d.pushShadow(V))}),d.setupLights();let X=new Set;return E.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let ie=V.material;if(ie)if(Array.isArray(ie))for(let de=0;de<ie.length;de++){let ve=ie[de];ot(ve,q,V),X.add(ve)}else ot(ie,q,V),X.add(ie)}),d=A.pop(),X},this.compileAsync=function(E,H,q=null){let X=this.compile(E,H,q);return new Promise(V=>{function ie(){if(X.forEach(function(de){Se.get(de).currentProgram.isReady()&&X.delete(de)}),X.size===0){V(E);return}setTimeout(ie,10)}Ne.get("KHR_parallel_shader_compile")!==null?ie():setTimeout(ie,10)})};let $e=null;function jn(E){$e&&$e(E)}function zn(){zi.stop()}function Nu(){zi.start()}let zi=new Lh;zi.setAnimationLoop(jn),typeof self<"u"&&zi.setContext(self),this.setAnimationLoop=function(E){$e=E,se.setAnimationLoop(E),E===null?zi.stop():zi.start()},se.addEventListener("sessionstart",zn),se.addEventListener("sessionend",Nu),this.render=function(E,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(se.cameraAutoUpdate===!0&&se.updateCamera(H),H=se.getCamera()),E.isScene===!0&&E.onBeforeRender(M,E,H,I),d=Ce.get(E,A.length),d.init(H),A.push(d),j.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),le.setFromProjectionMatrix(j,Ln,H.reversedDepth),Y=this.localClippingEnabled,ye=ae.init(this.clippingPlanes,Y),m=K.get(E,T.length),m.init(),T.push(m),se.enabled===!0&&se.isPresenting===!0){let ie=M.xr.getDepthSensingMesh();ie!==null&&zl(ie,H,-1/0,M.sortObjects)}zl(E,H,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(W,Z),De=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,De&&Ae.addToRenderList(m,E),this.info.render.frame++,ye===!0&&ae.beginShadows();let q=d.state.shadowsArray;Te.render(q,E,H),ye===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=m.opaque,V=m.transmissive;if(d.setupLights(),H.isArrayCamera){let ie=H.cameras;if(V.length>0)for(let de=0,ve=ie.length;de<ve;de++){let me=ie[de];ku(X,V,E,me)}De&&Ae.render(E);for(let de=0,ve=ie.length;de<ve;de++){let me=ie[de];Ou(m,E,me,me.viewport)}}else V.length>0&&ku(X,V,E,H),De&&Ae.render(E),Ou(m,E,H);I!==null&&L===0&&(Ge.updateMultisampleRenderTarget(I),Ge.updateRenderTargetMipmap(I)),E.isScene===!0&&E.onAfterRender(M,E,H),ue.resetDefaultState(),v=-1,_=null,A.pop(),A.length>0?(d=A[A.length-1],ye===!0&&ae.setGlobalState(M.clippingPlanes,d.state.camera)):d=null,T.pop(),T.length>0?m=T[T.length-1]:m=null};function zl(E,H,q,X){if(E.visible===!1)return;if(E.layers.test(H.layers)){if(E.isGroup)q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(H);else if(E.isLight)d.pushLight(E),E.castShadow&&d.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||le.intersectsSprite(E)){X&&we.setFromMatrixPosition(E.matrixWorld).applyMatrix4(j);let de=G.update(E),ve=E.material;ve.visible&&m.push(E,de,ve,q,we.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||le.intersectsObject(E))){let de=G.update(E),ve=E.material;if(X&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),we.copy(E.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),we.copy(de.boundingSphere.center)),we.applyMatrix4(E.matrixWorld).applyMatrix4(j)),Array.isArray(ve)){let me=de.groups;for(let Le=0,Be=me.length;Le<Be;Le++){let Re=me[Le],Xe=ve[Re.materialIndex];Xe&&Xe.visible&&m.push(E,de,Xe,q,we.z,Re)}}else ve.visible&&m.push(E,de,ve,q,we.z,null)}}let ie=E.children;for(let de=0,ve=ie.length;de<ve;de++)zl(ie[de],H,q,X)}function Ou(E,H,q,X){let V=E.opaque,ie=E.transmissive,de=E.transparent;d.setupLightsView(q),ye===!0&&ae.setGlobalState(M.clippingPlanes,q),X&&_e.viewport(C.copy(X)),V.length>0&&Ta(V,H,q),ie.length>0&&Ta(ie,H,q),de.length>0&&Ta(de,H,q),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function ku(E,H,q,X){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[X.id]===void 0&&(d.state.transmissionRenderTarget[X.id]=new Gn(1,1,{generateMipmaps:!0,type:Ne.has("EXT_color_buffer_half_float")||Ne.has("EXT_color_buffer_float")?Wr:Fn,minFilter:Tn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ze.workingColorSpace}));let ie=d.state.transmissionRenderTarget[X.id],de=X.viewport||C;ie.setSize(de.z*M.transmissionResolutionScale,de.w*M.transmissionResolutionScale);let ve=M.getRenderTarget(),me=M.getActiveCubeFace(),Le=M.getActiveMipmapLevel();M.setRenderTarget(ie),M.getClearColor(b),D=M.getClearAlpha(),D<1&&M.setClearColor(16777215,.5),M.clear(),De&&Ae.render(q);let Be=M.toneMapping;M.toneMapping=ui;let Re=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),d.setupLightsView(X),ye===!0&&ae.setGlobalState(M.clippingPlanes,X),Ta(E,q,X),Ge.updateMultisampleRenderTarget(ie),Ge.updateRenderTargetMipmap(ie),Ne.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let tt=0,xt=H.length;tt<xt;tt++){let lt=H[tt],rt=lt.object,Pe=lt.geometry,dt=lt.material,Je=lt.group;if(dt.side===mn&&rt.layers.test(X.layers)){let cn=dt.side;dt.side=Nt,dt.needsUpdate=!0,zu(rt,q,X,Pe,dt,Je),dt.side=cn,dt.needsUpdate=!0,Xe=!0}}Xe===!0&&(Ge.updateMultisampleRenderTarget(ie),Ge.updateRenderTargetMipmap(ie))}M.setRenderTarget(ve,me,Le),M.setClearColor(b,D),Re!==void 0&&(X.viewport=Re),M.toneMapping=Be}function Ta(E,H,q){let X=H.isScene===!0?H.overrideMaterial:null;for(let V=0,ie=E.length;V<ie;V++){let de=E[V],ve=de.object,me=de.geometry,Le=de.group,Be=de.material;Be.allowOverride===!0&&X!==null&&(Be=X),ve.layers.test(q.layers)&&zu(ve,H,q,me,Be,Le)}}function zu(E,H,q,X,V,ie){E.onBeforeRender(M,H,q,X,V,ie),E.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),V.onBeforeRender(M,H,q,X,E,ie),V.transparent===!0&&V.side===mn&&V.forceSinglePass===!1?(V.side=Nt,V.needsUpdate=!0,M.renderBufferDirect(q,H,X,V,E,ie),V.side=si,V.needsUpdate=!0,M.renderBufferDirect(q,H,X,V,E,ie),V.side=mn):M.renderBufferDirect(q,H,X,V,E,ie),E.onAfterRender(M,H,q,X,V,ie)}function Aa(E,H,q){H.isScene!==!0&&(H=xe);let X=Se.get(E),V=d.state.lights,ie=d.state.shadowsArray,de=V.state.version,ve=$.getParameters(E,V.state,ie,H,q),me=$.getProgramCacheKey(ve),Le=X.programs;X.environment=E.isMeshStandardMaterial?H.environment:null,X.fog=H.fog,X.envMap=(E.isMeshStandardMaterial?St:It).get(E.envMap||X.environment),X.envMapRotation=X.environment!==null&&E.envMap===null?H.environmentRotation:E.envMapRotation,Le===void 0&&(E.addEventListener("dispose",Q),Le=new Map,X.programs=Le);let Be=Le.get(me);if(Be!==void 0){if(X.currentProgram===Be&&X.lightsStateVersion===de)return Vu(E,ve),Be}else ve.uniforms=$.getUniforms(E),E.onBeforeCompile(ve,M),Be=$.acquireProgram(ve,me),Le.set(me,Be),X.uniforms=ve.uniforms;let Re=X.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Re.clippingPlanes=ae.uniform),Vu(E,ve),X.needsLights=Ap(E),X.lightsStateVersion=de,X.needsLights&&(Re.ambientLightColor.value=V.state.ambient,Re.lightProbe.value=V.state.probe,Re.directionalLights.value=V.state.directional,Re.directionalLightShadows.value=V.state.directionalShadow,Re.spotLights.value=V.state.spot,Re.spotLightShadows.value=V.state.spotShadow,Re.rectAreaLights.value=V.state.rectArea,Re.ltc_1.value=V.state.rectAreaLTC1,Re.ltc_2.value=V.state.rectAreaLTC2,Re.pointLights.value=V.state.point,Re.pointLightShadows.value=V.state.pointShadow,Re.hemisphereLights.value=V.state.hemi,Re.directionalShadowMap.value=V.state.directionalShadowMap,Re.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Re.spotShadowMap.value=V.state.spotShadowMap,Re.spotLightMatrix.value=V.state.spotLightMatrix,Re.spotLightMap.value=V.state.spotLightMap,Re.pointShadowMap.value=V.state.pointShadowMap,Re.pointShadowMatrix.value=V.state.pointShadowMatrix),X.currentProgram=Be,X.uniformsList=null,Be}function Hu(E){if(E.uniformsList===null){let H=E.currentProgram.getUniforms();E.uniformsList=$r.seqWithValue(H.seq,E.uniforms)}return E.uniformsList}function Vu(E,H){let q=Se.get(E);q.outputColorSpace=H.outputColorSpace,q.batching=H.batching,q.batchingColor=H.batchingColor,q.instancing=H.instancing,q.instancingColor=H.instancingColor,q.instancingMorph=H.instancingMorph,q.skinning=H.skinning,q.morphTargets=H.morphTargets,q.morphNormals=H.morphNormals,q.morphColors=H.morphColors,q.morphTargetsCount=H.morphTargetsCount,q.numClippingPlanes=H.numClippingPlanes,q.numIntersection=H.numClipIntersection,q.vertexAlphas=H.vertexAlphas,q.vertexTangents=H.vertexTangents,q.toneMapping=H.toneMapping}function wp(E,H,q,X,V){H.isScene!==!0&&(H=xe),Ge.resetTextureUnits();let ie=H.fog,de=X.isMeshStandardMaterial?H.environment:null,ve=I===null?M.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Ji,me=(X.isMeshStandardMaterial?St:It).get(X.envMap||de),Le=X.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Be=!!q.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Re=!!q.morphAttributes.position,Xe=!!q.morphAttributes.normal,tt=!!q.morphAttributes.color,xt=ui;X.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(xt=M.toneMapping);let lt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,rt=lt!==void 0?lt.length:0,Pe=Se.get(X),dt=d.state.lights;if(ye===!0&&(Y===!0||E!==_)){let Kt=E===_&&X.id===v;ae.setState(X,E,Kt)}let Je=!1;X.version===Pe.__version?(Pe.needsLights&&Pe.lightsStateVersion!==dt.state.version||Pe.outputColorSpace!==ve||V.isBatchedMesh&&Pe.batching===!1||!V.isBatchedMesh&&Pe.batching===!0||V.isBatchedMesh&&Pe.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Pe.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Pe.instancing===!1||!V.isInstancedMesh&&Pe.instancing===!0||V.isSkinnedMesh&&Pe.skinning===!1||!V.isSkinnedMesh&&Pe.skinning===!0||V.isInstancedMesh&&Pe.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Pe.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Pe.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Pe.instancingMorph===!1&&V.morphTexture!==null||Pe.envMap!==me||X.fog===!0&&Pe.fog!==ie||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==ae.numPlanes||Pe.numIntersection!==ae.numIntersection)||Pe.vertexAlphas!==Le||Pe.vertexTangents!==Be||Pe.morphTargets!==Re||Pe.morphNormals!==Xe||Pe.morphColors!==tt||Pe.toneMapping!==xt||Pe.morphTargetsCount!==rt)&&(Je=!0):(Je=!0,Pe.__version=X.version);let cn=Pe.currentProgram;Je===!0&&(cn=Aa(X,H,V));let xr=!1,fn=!1,xs=!1,ht=cn.getUniforms(),vn=Pe.uniforms;if(_e.useProgram(cn.program)&&(xr=!0,fn=!0,xs=!0),X.id!==v&&(v=X.id,fn=!0),xr||_!==E){_e.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),ht.setValue(N,"projectionMatrix",E.projectionMatrix),ht.setValue(N,"viewMatrix",E.matrixWorldInverse);let sn=ht.map.cameraPosition;sn!==void 0&&sn.setValue(N,ne.setFromMatrixPosition(E.matrixWorld)),Ie.logarithmicDepthBuffer&&ht.setValue(N,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&ht.setValue(N,"isOrthographic",E.isOrthographicCamera===!0),_!==E&&(_=E,fn=!0,xs=!0)}if(V.isSkinnedMesh){ht.setOptional(N,V,"bindMatrix"),ht.setOptional(N,V,"bindMatrixInverse");let Kt=V.skeleton;Kt&&(Kt.boneTexture===null&&Kt.computeBoneTexture(),ht.setValue(N,"boneTexture",Kt.boneTexture,Ge))}V.isBatchedMesh&&(ht.setOptional(N,V,"batchingTexture"),ht.setValue(N,"batchingTexture",V._matricesTexture,Ge),ht.setOptional(N,V,"batchingIdTexture"),ht.setValue(N,"batchingIdTexture",V._indirectTexture,Ge),ht.setOptional(N,V,"batchingColorTexture"),V._colorsTexture!==null&&ht.setValue(N,"batchingColorTexture",V._colorsTexture,Ge));let yn=q.morphAttributes;if((yn.position!==void 0||yn.normal!==void 0||yn.color!==void 0)&&re.update(V,q,cn),(fn||Pe.receiveShadow!==V.receiveShadow)&&(Pe.receiveShadow=V.receiveShadow,ht.setValue(N,"receiveShadow",V.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(vn.envMap.value=me,vn.flipEnvMap.value=me.isCubeTexture&&me.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&H.environment!==null&&(vn.envMapIntensity.value=H.environmentIntensity),fn&&(ht.setValue(N,"toneMappingExposure",M.toneMappingExposure),Pe.needsLights&&Tp(vn,xs),ie&&X.fog===!0&&ee.refreshFogUniforms(vn,ie),ee.refreshMaterialUniforms(vn,X,B,z,d.state.transmissionRenderTarget[E.id]),$r.upload(N,Hu(Pe),vn,Ge)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&($r.upload(N,Hu(Pe),vn,Ge),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&ht.setValue(N,"center",V.center),ht.setValue(N,"modelViewMatrix",V.modelViewMatrix),ht.setValue(N,"normalMatrix",V.normalMatrix),ht.setValue(N,"modelMatrix",V.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let Kt=X.uniformsGroups;for(let sn=0,Hl=Kt.length;sn<Hl;sn++){let Hi=Kt[sn];Ve.update(Hi,cn),Ve.bind(Hi,cn)}}return cn}function Tp(E,H){E.ambientLightColor.needsUpdate=H,E.lightProbe.needsUpdate=H,E.directionalLights.needsUpdate=H,E.directionalLightShadows.needsUpdate=H,E.pointLights.needsUpdate=H,E.pointLightShadows.needsUpdate=H,E.spotLights.needsUpdate=H,E.spotLightShadows.needsUpdate=H,E.rectAreaLights.needsUpdate=H,E.hemisphereLights.needsUpdate=H}function Ap(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(E,H,q){let X=Se.get(E);X.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Se.get(E.texture).__webglTexture=H,Se.get(E.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:q,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,H){let q=Se.get(E);q.__webglFramebuffer=H,q.__useDefaultFramebuffer=H===void 0};let Ep=N.createFramebuffer();this.setRenderTarget=function(E,H=0,q=0){I=E,P=H,L=q;let X=!0,V=null,ie=!1,de=!1;if(E){let me=Se.get(E);if(me.__useDefaultFramebuffer!==void 0)_e.bindFramebuffer(N.FRAMEBUFFER,null),X=!1;else if(me.__webglFramebuffer===void 0)Ge.setupRenderTarget(E);else if(me.__hasExternalTextures)Ge.rebindTextures(E,Se.get(E.texture).__webglTexture,Se.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Re=E.depthTexture;if(me.__boundDepthTexture!==Re){if(Re!==null&&Se.has(Re)&&(E.width!==Re.image.width||E.height!==Re.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(E)}}let Le=E.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(de=!0);let Be=Se.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Be[H])?V=Be[H][q]:V=Be[H],ie=!0):E.samples>0&&Ge.useMultisampledRTT(E)===!1?V=Se.get(E).__webglMultisampledFramebuffer:Array.isArray(Be)?V=Be[q]:V=Be,C.copy(E.viewport),y.copy(E.scissor),S=E.scissorTest}else C.copy(J).multiplyScalar(B).floor(),y.copy(oe).multiplyScalar(B).floor(),S=Fe;if(q!==0&&(V=Ep),_e.bindFramebuffer(N.FRAMEBUFFER,V)&&X&&_e.drawBuffers(E,V),_e.viewport(C),_e.scissor(y),_e.setScissorTest(S),ie){let me=Se.get(E.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+H,me.__webglTexture,q)}else if(de){let me=H;for(let Le=0;Le<E.textures.length;Le++){let Be=Se.get(E.textures[Le]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Le,Be.__webglTexture,q,me)}}else if(E!==null&&q!==0){let me=Se.get(E.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,me.__webglTexture,q)}v=-1},this.readRenderTargetPixels=function(E,H,q,X,V,ie,de,ve=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let me=Se.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&de!==void 0&&(me=me[de]),me){_e.bindFramebuffer(N.FRAMEBUFFER,me);try{let Le=E.textures[ve],Be=Le.format,Re=Le.type;if(!Ie.textureFormatReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ie.textureTypeReadable(Re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=E.width-X&&q>=0&&q<=E.height-V&&(E.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ve),N.readPixels(H,q,X,V,Ee.convert(Be),Ee.convert(Re),ie))}finally{let Le=I!==null?Se.get(I).__webglFramebuffer:null;_e.bindFramebuffer(N.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(E,H,q,X,V,ie,de,ve=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let me=Se.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&de!==void 0&&(me=me[de]),me)if(H>=0&&H<=E.width-X&&q>=0&&q<=E.height-V){_e.bindFramebuffer(N.FRAMEBUFFER,me);let Le=E.textures[ve],Be=Le.format,Re=Le.type;if(!Ie.textureFormatReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ie.textureTypeReadable(Re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Xe=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Xe),N.bufferData(N.PIXEL_PACK_BUFFER,ie.byteLength,N.STREAM_READ),E.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ve),N.readPixels(H,q,X,V,Ee.convert(Be),Ee.convert(Re),0);let tt=I!==null?Se.get(I).__webglFramebuffer:null;_e.bindFramebuffer(N.FRAMEBUFFER,tt);let xt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await sh(N,xt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Xe),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ie),N.deleteBuffer(Xe),N.deleteSync(xt),ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,H=null,q=0){let X=Math.pow(2,-q),V=Math.floor(E.image.width*X),ie=Math.floor(E.image.height*X),de=H!==null?H.x:0,ve=H!==null?H.y:0;Ge.setTexture2D(E,0),N.copyTexSubImage2D(N.TEXTURE_2D,q,0,0,de,ve,V,ie),_e.unbindTexture()};let Cp=N.createFramebuffer(),Rp=N.createFramebuffer();this.copyTextureToTexture=function(E,H,q=null,X=null,V=0,ie=null){ie===null&&(V!==0?(Br("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ie=V,V=0):ie=0);let de,ve,me,Le,Be,Re,Xe,tt,xt,lt=E.isCompressedTexture?E.mipmaps[ie]:E.image;if(q!==null)de=q.max.x-q.min.x,ve=q.max.y-q.min.y,me=q.isBox3?q.max.z-q.min.z:1,Le=q.min.x,Be=q.min.y,Re=q.isBox3?q.min.z:0;else{let yn=Math.pow(2,-V);de=Math.floor(lt.width*yn),ve=Math.floor(lt.height*yn),E.isDataArrayTexture?me=lt.depth:E.isData3DTexture?me=Math.floor(lt.depth*yn):me=1,Le=0,Be=0,Re=0}X!==null?(Xe=X.x,tt=X.y,xt=X.z):(Xe=0,tt=0,xt=0);let rt=Ee.convert(H.format),Pe=Ee.convert(H.type),dt;H.isData3DTexture?(Ge.setTexture3D(H,0),dt=N.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Ge.setTexture2DArray(H,0),dt=N.TEXTURE_2D_ARRAY):(Ge.setTexture2D(H,0),dt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,H.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,H.unpackAlignment);let Je=N.getParameter(N.UNPACK_ROW_LENGTH),cn=N.getParameter(N.UNPACK_IMAGE_HEIGHT),xr=N.getParameter(N.UNPACK_SKIP_PIXELS),fn=N.getParameter(N.UNPACK_SKIP_ROWS),xs=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,lt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,lt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Le),N.pixelStorei(N.UNPACK_SKIP_ROWS,Be),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Re);let ht=E.isDataArrayTexture||E.isData3DTexture,vn=H.isDataArrayTexture||H.isData3DTexture;if(E.isDepthTexture){let yn=Se.get(E),Kt=Se.get(H),sn=Se.get(yn.__renderTarget),Hl=Se.get(Kt.__renderTarget);_e.bindFramebuffer(N.READ_FRAMEBUFFER,sn.__webglFramebuffer),_e.bindFramebuffer(N.DRAW_FRAMEBUFFER,Hl.__webglFramebuffer);for(let Hi=0;Hi<me;Hi++)ht&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Se.get(E).__webglTexture,V,Re+Hi),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Se.get(H).__webglTexture,ie,xt+Hi)),N.blitFramebuffer(Le,Be,de,ve,Xe,tt,de,ve,N.DEPTH_BUFFER_BIT,N.NEAREST);_e.bindFramebuffer(N.READ_FRAMEBUFFER,null),_e.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(V!==0||E.isRenderTargetTexture||Se.has(E)){let yn=Se.get(E),Kt=Se.get(H);_e.bindFramebuffer(N.READ_FRAMEBUFFER,Cp),_e.bindFramebuffer(N.DRAW_FRAMEBUFFER,Rp);for(let sn=0;sn<me;sn++)ht?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,yn.__webglTexture,V,Re+sn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,yn.__webglTexture,V),vn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Kt.__webglTexture,ie,xt+sn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Kt.__webglTexture,ie),V!==0?N.blitFramebuffer(Le,Be,de,ve,Xe,tt,de,ve,N.COLOR_BUFFER_BIT,N.NEAREST):vn?N.copyTexSubImage3D(dt,ie,Xe,tt,xt+sn,Le,Be,de,ve):N.copyTexSubImage2D(dt,ie,Xe,tt,Le,Be,de,ve);_e.bindFramebuffer(N.READ_FRAMEBUFFER,null),_e.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else vn?E.isDataTexture||E.isData3DTexture?N.texSubImage3D(dt,ie,Xe,tt,xt,de,ve,me,rt,Pe,lt.data):H.isCompressedArrayTexture?N.compressedTexSubImage3D(dt,ie,Xe,tt,xt,de,ve,me,rt,lt.data):N.texSubImage3D(dt,ie,Xe,tt,xt,de,ve,me,rt,Pe,lt):E.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,ie,Xe,tt,de,ve,rt,Pe,lt.data):E.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,ie,Xe,tt,lt.width,lt.height,rt,lt.data):N.texSubImage2D(N.TEXTURE_2D,ie,Xe,tt,de,ve,rt,Pe,lt);N.pixelStorei(N.UNPACK_ROW_LENGTH,Je),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,cn),N.pixelStorei(N.UNPACK_SKIP_PIXELS,xr),N.pixelStorei(N.UNPACK_SKIP_ROWS,fn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,xs),ie===0&&H.generateMipmaps&&N.generateMipmap(dt),_e.unbindTexture()},this.initRenderTarget=function(E){Se.get(E).__webglFramebuffer===void 0&&Ge.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ge.setTextureCube(E,0):E.isData3DTexture?Ge.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ge.setTexture2DArray(E,0):Ge.setTexture2D(E,0),_e.unbindTexture()},this.resetState=function(){P=0,L=0,I=null,_e.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ze._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ze._getUnpackColorSpace()}};var a_=`
 varying vec3 direction;
 void main(){
  direction=position;
  gl_Position=(projectionMatrix*vec4(mat3(viewMatrix)*direction,1.)).xyww;
 }
`,Nh=`
 float hash(vec2 p){
  vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));
  q+=dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
 }
 float value(vec2 p){
  vec2 i=floor(p),f=fract(p);
  f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),
   mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
 }
`,o_=`
 uniform vec3 lightDir, horizon, zenith;
 uniform float day, storm, elapsed;
 varying vec3 direction;
 ${Nh}
 void main(){
  vec3 ray=normalize(direction);
  float glare=max(dot(ray,lightDir),0.);
  float elevation=clamp(ray.y,0.,1.);
  vec3 c=mix(horizon,zenith,pow(elevation,.48));
  vec3 warm=vec3(1.,.72,.4);
  c+=(1.-storm)*day*warm*(.22*pow(glare,4.)+pow(glare,64.)*.9+9.*pow(glare,2900.));
  vec2 sky=ray.xz/(elevation+.15);
  c+=vec3(.86,.95,1.)*step(.998,hash(floor(sky*220.)))*(1.-day)*elevation;
  vec2 uv=sky*1.35+vec2(elapsed*.008,elapsed*.002);
  float clouds=0.,amp=.54;
  for(int i=0;i<5;i++){
   clouds+=amp*value(uv);
   uv=mat2(1.7,-1.15,1.15,1.7)*uv+.71;
   amp*=.49;
  }
  float cover=smoothstep(.35,.68,clouds+.35*storm)*smoothstep(.0,.25,elevation);
  vec3 fluffy=mix(vec3(.023,.037,.061),mix(vec3(1.,.92,.81),vec3(.38,.41,.45),smoothstep(.55,.8,clouds)),day);
  c=mix(c,fluffy*(1.-storm*.64),cover*.87);
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }
`;function l_(i,e){let t=new st(new wn(61,49).rotateX(-Math.PI*.5),new on({transparent:!0,uniforms:e,vertexShader:`
    varying vec3 point;
    void main(){
     point=(modelMatrix*vec4(position,1.)).xyz;
     gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
    }`,fragmentShader:`
    varying vec3 point;
    uniform vec3 lightDir,horizon;
    uniform float day, elapsed;
    ${Nh}
    void main(){
     vec2 uv=point.xz*vec2(.8,2.);
     float ripple=value(uv+elapsed*.45)+.39*value(uv*3.1-elapsed*.31);
     vec3 normal=normalize(vec3(dFdx(ripple)*.48,1.,ripple*.16-.11));
     vec3 view=normalize(cameraPosition-point);
     float fresnel=pow(1.-clamp(dot(view,normal),0.,1.),3.);
     float sparkle=pow(max(0.,dot(reflect(-view,normal),lightDir)),180.);
     vec3 c=mix(vec3(.023,.107,.116)*(.26+day),horizon,.03+fresnel*.87);
     c+=vec3(1.,.93,.74)*sparkle*day*1.7+ripple*.017;
     gl_FragColor=vec4(c,.74+fresnel*.26);
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
    }`}));t.position.set(35,0,45),i.add(t)}function Oh(i,e){let t=new tr(16770751,3.8);t.castShadow=!0,Object.assign(t.shadow.camera,{left:-32,right:32,top:32,bottom:-32,near:1,far:170}),t.shadow.camera.updateProjectionMatrix(),t.shadow.mapSize.set(2048,2048),t.shadow.bias=-15e-5,t.shadow.normalBias=.035;let n=new Qi(16772571,9598298,1.8);i.add(t,t.target,n),i.fog=new Os(15063749,.005);let r={lightDir:{value:new O},day:{value:1},storm:{value:0},elapsed:{value:0},horizon:{value:i.fog.color},zenith:{value:new be}},s=new st(new Ys(1,36,24),new on({uniforms:r,vertexShader:a_,fragmentShader:o_,side:Nt,depthWrite:!1}));s.frustumCulled=!1,s.renderOrder=10,i.add(s),l_(i,r);let a=new Ct,o=new Float32Array(850*6);for(let L=0;L<o.length;L+=6)o[L]=e()*30-15,o[L+1]=e()*19-4,o[L+2]=e()*30-15,o[L+3]=o[L]+.07,o[L+4]=o[L+1]+.58,o[L+5]=o[L+2];let l=new gt(o,3);a.setAttribute("position",l);let c=new zs(a,new Hr({color:12241610,opacity:.35,transparent:!0,depthWrite:!1}));i.add(c);let f=L=>new be(L),u=f(15785928),h=f(13162467),p=f(9017759),x=f(3300484),g=f(594728),m=f(2504789),d=f(4282215),T=f(9747174),A=f(16772559),M=f(16760184),R=f(16774890),P=L=>Math.min(1,Math.max(0,L));return function(I,v,_,C,y){let S=(_-6)*Math.PI/12,b=Math.sin(S),D=P((b+.18)*3.2),F=P((.88-b)*1.25),z=C==="rain"?1:C==="fog"?.67:0,B=r.lightDir.value;if(B.set(Math.cos(S)*.76,Math.max(.16,b),-.62).normalize(),r.elapsed.value=y,r.storm.value=z,r.day.value=D,r.zenith.value.copy(x).lerp(d,z).lerp(g,1-D),i.fog.color.copy(h).lerp(u,F).lerp(p,z).lerp(m,1-D),i.fog.density=C==="fog"?.027:C==="rain"?.013:.0047,t.position.copy(v).addScaledVector(B,77),t.target.position.copy(v),t.color.copy(A).lerp(M,F).lerp(T,1-D),t.intensity=(.55+D*3.05)*(1-z*.78),n.color.copy(R).lerp(T,1-D),n.intensity=.86+D*(.92+z*.36),c.visible=C==="rain",c.visible){c.position.copy(v);for(let W=1;W<o.length;W+=6)o[W]-=I*18,o[W]<-4&&(o[W]+=19),o[W+3]=o[W]+.58;l.needsUpdate=!0}}}function kh({add:i,solid:e,glow:t,box:n,log:r,rock:s,gem:a,rand:o,height:l,obstacles:c}){let{sin:f,cos:u,PI:h}=Math,p=2*h,x=5849133,g=9859147,m=9472896,d=4797226,T=(_,C,y,S=5)=>c.push({x:_,z:C,r:y,high:S});function A(_,C,y=0,S=l(_,C)){let b=u(y),D=f(y);function F(z,B,W,Z,J,oe,Fe,le=0,ye=0,Y=n,j=e){i(Y,j,_+z*b+W*D,S+B,C-z*D+W*b,Z,J,oe,Fe,y,le,ye)}return F.block=(z,B,W,Z)=>T(_+z*b+B*D,C-z*D+B*b,W,Z),F}function M(_,C,y,S,b){_(C,y,S,.09,4,.09,x),_(C,y+1.85,S,1.42,.09,.09,x),_(C,y+.9,S,1.18,1.8,.065,b),_(C,y+.93,S+.055,.52,.52,.04,14137462,0,.785),_(C,y+.93,S+.085,.28,.28,.04,b,0,.785)}function R(_,C,y,S){let b=A(_,C,y);for(let D of[-1,1])for(let F of[-1,1])b.block(D*1.35,F*1.4,1.72);b(0,.15,0,5.75,.95,6.12,m),b(0,1.82,0,5.52,2.52,5.94,S);for(let D of[-1,1]){for(let F=0;F<9;F++)b(0,.7+F*.29,3*D,5.66,.25,.135,S),b(2.76*D,.7+F*.29,0,.13,.25,6,S);for(let F of[-1,1])b(2.69*F,1.83,2.97*D,.26,3.05,.26,x),b(1.7*F,1.94,3.08*D,1.06,1.39,.14,x),b(1.7*F,1.94,3.16*D,.76,1.08,.04,16759648,0,0,n,t),b(1.7*F,1.94,3.21*D,.08,1.09,.06,x),b(1.7*F,1.94,3.21*D,.79,.08,.06,x);for(let F=0;F<9;F++)b(0,3.15+F*.3,3*D,5.54-F*.59,.31,.16,g);b(0,3.07,D*3.1,5.8,.25,.22,x),b(0,4.35,D*3.15,.22,2.73,.19,x);for(let F of[-1,1])b(F*1.14,3.66,D*3.16,1.64,.15,.15,x,0,-F*.7),b(F*.68,2.6,D*3.24,1.48,.21,.21,x,0,-F*.3);b(0,4.38,D*3.23,.85,.85,.14,x,0,h/4),b(0,4.38,D*3.31,.51,.51,.16,S,0,h/4),b(1.62*D,4.2,0,4.57,.29,7.36,d,0,-D*.753);for(let F=0;F<14;F++)b(1.62*D,4.34,-3.45+F*.53,4.64,.18,.49,F%3?d:6177843,0,-D*.753);for(let F of[-1,1])b(1.62*D,4.37,3.65*F,5,.31,.18,x,0,-D*.753)}b(0,5.94,0,.33,.32,8.35,g),b(0,1.25,3.1,1.39,2.39,.26,x),b(0,1.2,3.24,1.06,2.24,.08,g),b(0,.1,3.33,1.68,.22,.48,m),b(.33,1.23,3.34,.08,.08,.08,11635273,0,0,s);for(let D of[.51,1.85])b(0,D,3.31,1.09,.12,.08,4471096);for(let D=0;D<3;D++)b(-1.6,4.88+D*.51,-1.62,.92,.49,.82,m);b(-1.6,6.17,-1.62,1.07,.27,.95,6511701)}R(16,-49,h/2,9924424),R(40,-48,-h/2,10057815),R(22,-60,0,10647894),R(33,-60,0,11571819),R(41,-37,-2.27,9859411);let P=[9208176,9143670,7828328,10129274,8222829];function L(_,C,y,S){for(let b=0;b<y;b++){let D=.42+b*.82,F=Math.round(p*D/.84);for(let z=0;z<F;z++){let B=p*(z+.5*(b%2))/F,W=(b*41+z*97+b*z*79)%173;if(W>(S?164:107)&&b>2)continue;let Z=A(_+f(B)*D,C+u(B)*D,B);Z(0,-.074+W%5*.005,0,p*(D-.26)/F,.19,.775,P[W%5]),S&&[2,5,9].includes(b)&&(Z(0,.037,0,p*D/F,.019,.095,10324835),z%4||Z(0,.052,0,.235,.024,.235,8436142,0,.785,n,t))}}}L(28,-48,8,!1),L(-35,-90,12,!0);for(let _ of[-1,1]){let C=A(28+_*7.5,-37);C.block(0,0,1.13);for(let y=0;y<11;y++)C(0,y*.45,0,2,.43,2,y%2?m:8222830);C(0,4.85,0,2.3,.32,2.3,x);for(let y=0;y<5;y++)C(-1+y*.5,5.14,0,.48,.31,2,g);for(let y of[-1,1])C(y*.76,5.92,0,2.06,.22,3,x,0,-y*.7);M(C,0,2,1.06,3491165)}for(let _ of[-1,1]){let C=A(28+9.35*_,-42.5,-_*h/2);for(let y of[-1,1])for(let S of[-1,1])C(y*1.71,1.27,S*.96,.12,2.6,.12,x);for(let y=0;y<8;y++)C(-1.77+y*.5,2.59,0,.5,.13,2.59,y%2?12296309:9783088,.16);C(0,.99,.47,3.65,.21,1,g);for(let y=-1;y<=1;y++){C.block(y*1.21,.43,.64,1.3),C(y*1.21,.41,.42,1.05,.91,.93,x),C(y*1.21,1.19,.47,.86,.27,.74,g);for(let S=0;S<8;S++)C(y*1.21+o(-.34,.34),1.37,o(.24,.74),.13,.14,.12,_===1?10068912:y?10959908:12362575,.13,.32,s)}}for(let[_,C,y]of[[58,22,1.91],[69,27,-2.82],[72,16,-1.15],[61,12,.46]]){let S=A(_,C,y);for(let b of[-1,1])S(b*.82,1.11,0,3.02,.09,4.32,8479563,0,-b*.95),S(0,1.24,b*2,.17,2.72,.17,x),S.block(0,b*.97,1.52,2.7);S(0,2.35,0,.15,.15,4.85,x),S(0,1,-1.9,1.84,1.63,.18,6767924),M(S,2,1.85,1.6,8662817)}for(let _=0;_<18;_++){let C=_*p/18,y=-35+11.5*f(C),S=-90+11.5*u(C),b=A(y,S,C),D=_%5===0?2:_%3===0?5:7;b.block(0,0,1.16,9),b(0,.3,0,2.42,.7,2.42,m);for(let F=0;F<D;F++){let z=1+F*.83;if(b(0,z,0,1.65,.834,1.65,F%2?7434084:9209460),(F===2||F===5)&&b(0,z,0,1.83,.24,1.83,6183760),F===3){b(0,z,-.84,.87,.87,.12,4999493,0,h/4),b(0,z,-.91,.73,.73,.1,12627318,0,h/4),b(0,z,-.98,.52,.52,.1,4999493,0,h/4),b(0,z,-1.05,.29,.45,.17,9555662,0,0,a,t);for(let B of[-1,1])b(B*.62,z-.42,-.83,.097,3.75,.15,5394249)}}D===7&&(b(0,6.65,0,2.15,.54,2.15,m),(_+1)%5&&(_+1)%3&&b(1.9,7.31,-.32,4.32,.81,1.88,m))}function I(_,C,y){let S=A(_,C);for(let b of[-1,1]){S.block(b*y,0,.78*y/3,10);for(let D=0;D<5;D++)S(b*y,(D+.47)*y*.3,0,y*.38,y*.302,y*.51,D%2?m:8224884);for(let D of[-1,1])S(b*y+D*y*.14,y*.75,y*.26,.13,y*1.4,.15,6643542);S(b*y,y*.73,y*.26,.59,.59,.16,4933698,0,h/4),S(b*y,y*.73,y*.275,.39,.39,.17,9995614,0,h/4),S(b*y,y*.73,y*.3,.19,.31,.16,8698297,0,0,a,t),S(b*y,.25,0,y*.53,.82,y*.66,m),S(b*y,1.5*y,0,y*.58,.55,y*.65,m)}for(let b=0;b<15;b++){let D=(b+.5)*h/15;S(y*u(D),y*(1.5+f(D)),0,y*.41,y*.206,y*.48,b%2?m:7564896,0,D),S(y*u(D),y*(1.5+f(D)),y*.25,.24,.24,.13,8895413,0,D+.8,n,t)}S(0,y*2.52,0,y*.26,y*.38,y*.37,8507602,0,0,a,t)}I(-35,-99,7),I(-.7,-23,3.4);let v=A(-90,40);for(let _=0;_<24;_++){let C=.87+_*(p-1.74)/23,y=8*f(C),S=9*u(C);v.block(y,S,2.18,7),v(y,1.7,S,o(2.7,3.23),o(4.6,6),2.71,6117969,o(0,1),.3,s)}v(0,8,-.4,11.3,3.45,11.63,5591885,0,0,s);for(let _=0;_<19;_++)v(o(-6,6),o(8.9,10.5),o(-6,3),o(3,5),o(2.1,6.3),o(3,5),7499617,o(0,1),o(-.4,.4),s);for(let _ of[-1,1])for(let C=0;C<9;C++)v(_*5.7,o(.15,.55),o(-4.3,2.8),.24,o(.45,1.11),.26,6463390,.4,_*.4,a,t)}var ns=[["start","Wanderpfad",0,0],["village","Grenzwacht",28,-48],["forest","D\xFCsterhain",-55,-25],["camp","Kr\xE4henlager",65,20],["ruins","Tor der Alten",-35,-90],["cave","Erzkluft",-90,40],["lake","Spiegelsee",35,45],["meadow","Sonnenwiese",-20,20]].map(([i,e,t,n])=>({id:i,name:e,x:t,z:n})),{sin:hi,cos:Qr,hypot:_t,abs:pi,max:Ui,min:nf,floor:Di}=Math,Yn=2*Math.PI,Dt=i=>Ui(0,nf(1,i)),es=i=>i*i*(3-2*i),ua=(i,e,t)=>i+(e-i)*t;function ts(i,e){let t=Math.imul(i,1234567)^Math.imul(e,87654321);return t=Math.imul(t^t>>>9,2146121005),((t^t>>>16)>>>0)/4294967296}function xn(i,e,t=0){let n=Di(i),r=Di(e),s=es(i-n),a=es(e-r),o=t?(n+1)%t:n+1,l=t?(r+1)%t:r+1;return ua(ua(ts(n,r),ts(o,r),s),ua(ts(n,l),ts(o,l),s),a)}function Fi(i,e){return _t(i-35,(e-45)*1.32)-22+2.2*hi(i*.31)*Qr(e*.24)}function pt(i,e){let t=Fi(i,e);if(t<-4)return-.72;let n=Ui(pi(i),pi(e)),r=es(Dt((n-112)/102)),a=2.2+5.8*es(Dt(1-_t(i,e)/27))+xn(i/43,e/43)*7+xn(i/18,e/18)*1.6+xn(i/5,e/5)*.28,o=Ui(Dt((23-_t(i-28,e+48))/6),Dt((21-_t(i+20,e-20))/6),Dt((19-_t(i+35,e+90))/5),Dt((15-_t(i-65,e-20))/5),Dt((17-_t(i+90,e-40))/5)),l=ua(a,e<-70?7:i>10?5.4:5,es(o)),c=r*(6+55*xn(i/42+37,e/42)+15*xn(i/13,e/13)+7*xn(i/4,e/4));return ua(-.72,l,es(Dt((t+4)/17)))+c}var c_=[[0,0,3,-14],[3,-14,22,-33],[22,-33,28,-48],[3,-14,-13,-22],[-13,-22,-55,-25],[-13,-22,-31,-54],[-31,-54,-35,-90],[-55,-25,-73,28],[-73,28,-90,40],[28,-48,42,-12],[42,-12,65,20],[0,0,-20,20],[0,0,18,31],[18,31,-20,20]],f_=[[5,-11],[-27,-9],[-46,-28],[-52,-13],[16,29],[-81,0],[53,-76],[-42,-32],[-73,32],[-29,52],[72,-66],[0,78],[-88,72],[56,12],[94,-31],[-59,-24]];function da(i,e){let t=1e5;i+=hi(.37*e)*.55,e+=hi(.4*i)*.45;for(let[n,r,s,a]of c_){let o=s-n,l=a-r,c=i-n,f=e-r,u=Dt((o*c+l*f)/(o*o+l*l));t=nf(t,(c-o*u)**2+(f-l*u)**2)}return Math.sqrt(t)}function u_(){let e=new Uint8Array(1048576);for(let n=0;n<512;n++)for(let r=0;r<512;r++){let s=0;for(let l=4;l<=256;l*=2)s+=xn(r*l/512,n*l/512,l)-.5;let a=Ui(60,nf(255,200+s*40+(ts(r,n)-.5)*75)),o=(n*512+r)*4;e[o]=e[o+1]=e[o+2]=a,e[o+3]=255}let t=new bn(e,512,512);return t.wrapS=t.wrapT=Vn,t.generateMipmaps=!0,t.minFilter=Tc,t.magFilter=Bt,t.needsUpdate=!0,t}function d_(i,e){let t=new be(6844997),n=new be(12887653),r=new be(12362370),s=new be(6446677),a=new be(16448255),o=new be,l=new wn(1,1,428,428).rotateX(-Math.PI/2),c=l.attributes.position,f=l.attributes.uv,u=new Float32Array(c.count*3),h=x=>x+Math.sign(x)*Ui(0,pi(x)-142)*2.1;for(let x=0;x<c.count;x++){let g=h(c.getX(x)*428),m=h(c.getZ(x)*428),d=pt(g,m);c.setXYZ(x,g,d,m),f.setXY(x,g/6,m/6);let T=Fi(g,m),A=ts(g*11,m*11),M=Dt(xn(g/9,m/9)*.74+xn(g/2,m/2)*.28+A*.25-.22);o.copy(t).lerp(n,M*M);let R=_t(g-28,m+48),P=_t(g-65,m-20);if(d<16){let L=Ui(Dt(2.4-da(g,m)*1.35+A*.9-.6),Dt(2.6-T),Dt(11-R),Dt(7-P));o.lerp(r,L).lerp(s,Dt((d-9)/7+A*.24));let I=Dt((10-_t(g+90,m-40))*.32);o.lerp(s,I).multiplyScalar(1-.76*I)}else o.copy(s).lerp(a,Dt((d-40+xn(g/14,m/14)*13+A*7)/17));o.multiplyScalar((.76+A*.42)*(.6+xn(g/29,m/29)*.65)),o.toArray(u,3*x)}l.setAttribute("color",new gt(u,3)),l.computeVertexNormals();let p=new st(l,new Ri({vertexColors:!0,map:e}));return p.receiveShadow=!0,i.add(p),(x,g,m,d)=>{for(let T=Di(g-m);T<=g+m;T++)for(let A=Di(x-m);A<=x+m;A++){let M=((T+214)*429+(A+214))*3,R=1-d*Dt(1-_t(A-x,T-g)/m)**1.45;for(let P=M;P<M+3;P++)u[P]*=R}}}function h_(i){let e=new Map,t=new Et,n=new nt().makeScale(0,0,0);return{add:(o,l,c,f,u,h,p,x,g,m=0,d=0,T=0,A)=>{let M=e.get(o);M||e.set(o,M=new Map);let R=M.get(l);R||M.set(l,R={mat:l,geo:o,entries:[]}),t.position.set(c,f,u),t.scale.set(h,p,x),t.rotation.set(d,m,T,"YXZ"),t.updateMatrix();let P={matrix:t.matrix.clone(),color:new be(g)};A&&A.instances.push([R,R.entries.length,P]),R.entries.push(P)},bake:()=>{for(let o of e.values())for(let l of o.values()){let{geo:c,mat:f,entries:u}=l,h=new ks(c,f,u.length);u.forEach(({matrix:p,color:x},g)=>{h.setMatrixAt(g,p),h.setColorAt(g,x)}),h.receiveShadow=!0,h.castShadow=!f.userData.noShadow,l.mesh=h,i.add(h),l.entries=null}},handle:(o,l,c)=>({position:new O(o,l,c),instances:[],shown:!0,get visible(){return this.shown},set visible(f){if(this.shown!==f){this.shown=f;for(let[{mesh:u},h,p]of this.instances)u.setMatrixAt(h,f?p.matrix:n),u.instanceMatrix.needsUpdate=!0}}})}}function zh(i,e){let t=document.createElement("canvas"),n=t.width=512,r=t.height=i?1024:192,s=t.getContext("2d");function a(l,c,f,u,h,p){s.strokeStyle="rgb("+p+","+p+","+p+")",s.lineWidth=h,s.beginPath(),s.moveTo(l,c),s.lineTo(f,u),s.stroke()}if(i)for(let l=0;l<148;l++){let c=l/148,f=(1-c)*790+16,u=l%2?1:-1,h=(1-c)**.74*205*(.32+e()*.78)+4,p=(e()-.25)*.46,x=Di(100+e()*97+46*c);for(let g=0;g<=h;g+=2){let m=g/h,d=n*.5+u*g,T=f+g*p+17*hi(m*3)*h/170,A=(2+e()*31)*(1.25-m*.75)*(.55+h/340);a(d-u*3,T,d+u*5,T,3+6*(1-m),x),a(d,T,d+u*(A*.6),T+A*(e()*2.2-.84),2+e()*4,x+Di(e()*26))}}else for(let l=0;l<128;l++){let c=n*(.09+e()*.82),f=(52+e()*128)*(1-pi(c/n-.5)),u=(e()-.5)*135,h=Di(153+e()*100);a(c,r,c+u*.36,r-f*.6,2+e()*2,h*.9),a(c+u*.36,r-f*.6,c+u,r-f,1.8,h),l%11===0&&a(c+u,r-f,c+u+2,r-f-10,3.8,253)}let o=new Hs(t);return o.colorSpace=jt,o}function p_(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0,i/4294967296)}function Hh(i){let e=p_(7715),t=(y,S)=>y+(S-y)*e(),n=[],r=[],s=u_(),a=d_(i,s),{add:o,bake:l,handle:c}=h_(i),f=new Ri({map:s}),u=new en,h=new Sn,p=new ci(.28,.5,1,8),x=new $i(1,0),g=new Xs(1),m=new wn(1,1),d=new Ri({map:zh(!0,e),side:mn,alphaTest:.32}),T=new Ri({map:zh(!1,e),side:mn,alphaTest:.16}),A={value:0};T.onBeforeCompile=y=>{y.uniforms.wind=A,y.vertexShader=`uniform float wind;
`+y.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    transformed.x += .048 * uv.y * sin(wind+instanceMatrix[3].x*.98 + instanceMatrix[3].z*.56);
  `).replace("#include <normal_vertex>",`
    transformedNormal=mat3(viewMatrix)*vec3(0.,1.,0.);
    #include <normal_vertex>
  `),y.fragmentShader=y.fragmentShader.replace("#include <normal_fragment_begin>",`
   #include <normal_fragment_begin>
   if (!gl_FrontFacing) normal*=-1.;
  `)},T.userData.noShadow=!0,kh({add:o,solid:f,glow:u,box:h,log:p,rock:x,gem:g,rand:t,height:pt,obstacles:r});function R(y,S,b,D=Di(t(32,99))){let F=c(S,pt(S,b),b);return n.push({x:S,z:b,type:y,quality:D,mesh:F}),F}function P(y,S,b,D){let F=pt(y,S),z=D?R("wood",y,S):null,B=.12+b*.012,W=t(0,Yn),Z=e()<.5?4875582:4413500;z&&(z.tree=!0),Ui(pi(y),pi(S))<139&&r.push({x:y,z:S,r:B,mesh:z,high:b}),o(p,f,y,F+b*.455-.2,S,B*2,b*.95+.5,B*2,6045741,W,0,0,z);let J=D?4:3;for(let oe=0;oe<J;oe++)o(m,d,y,F+b*.53,S,b*t(.39,.55),b*.965,1,Z,W+oe*Math.PI/J,0,0,z)}function L(y,S,b,D){let F=pt(S,b),z=R(y,S,b,D),B=y==="stone"?t(.43,.69):t(.67,.92);r.push({x:S,z:b,r:B*.77,mesh:z}),o(x,f,S,F+B*.24,b,B,B*.79,B*.91,y==="stone"?10065034:5132371,t(0,Yn),.2,.3,z);for(let W=0;W<7;W++){let Z=t(0,Yn),J=t(.2,.8)*B,oe=t(.28,.54)*B;o(y==="stone"?x:g,f,S+J*hi(Z),F+B*(y==="stone"?.17:.78),b+J*Qr(Z),oe*.7,oe,oe*.67,y==="stone"?12170401:y==="copper"?14715716:10267060,Z,.5,.5,z)}}function I(y,S,b){let D=R(y,S,b),F=pt(S,b);for(let z=0;z<9;z++){let B=z*Yn/9,W=S+.25*hi(B),Z=b+.25*Qr(B),J=y==="berries",oe=y==="fiber",Fe=t(.69,1.05);o(J?x:g,f,W,F+.33*Fe,Z,J?.29:.09,.39*Fe,J?.33:.12,oe?12036697:4878639,B,.58,.2,D),o(J?x:g,f,W+.12*hi(B),F+(J?.61:.73)*Fe,Z+.12*Qr(B),.067,oe?.19:.075,.07,J?14696748:oe?16372098:13609692,B,.2,.17,D)}}P(-2.1,-3.3,9,!0),P(6.6,-7.3,11,!0),P(-5,-9,12,!0),P(-3.3,4.7,8,!0),P(5,1.5,9.3,!0),L("stone",1.8,-1.7,66),L("stone",-1.6,-6.9,54),L("stone",4.4,-5.7,81),I("fiber",-1.5,-1.5),I("fiber",2.4,-4.3),I("berries",-2,-4.8),I("herb",4.9,-8.5),I("berries",-4.3,2.1),L("copper",-8,-10,76),L("iron",-8,-12,81);for(let y=0;y<5;y++)L(y%2?"iron":"copper",-87-y*1.6,36+pi(y-2)*.38,91+y*2);for(let y=0;y<38;y++){let S=y*Yn/38;R("water",35+20*Qr(S),45+15*hi(S))}R("water",35,45);function v(y,S){return Fi(y,S)>4&&da(y,S)>2.4&&_t(y,S)>13&&_t(y+20,S-20)>14&&_t(y-28,S+48)>18&&_t(y+35,S+90)>16&&_t(y+90,S-40)>14&&_t(y-65,S-20)>11&&_t(y+55,S+25)>5.5}function _(y,S,b=1.6){return r.some(D=>(D.x-y)**2+(D.z-S)**2<(D.r+b)**2)||f_.some(([D,F])=>(y-D)**2+(S-F)**2<(b+.6)**2)}for(let y=0;y<2450;y++){let S=t(-173,173),b=t(-173,173),D=_t(S+55,b+25)<36;!(b<-12&&b>-105&&S>b*.18&&S<-b*.86)&&v(S,b)&&!_(S,b)&&(D||xn(S/27,b/27)>.46||e()<.1)&&P(S,b,t(5,15),Ui(pi(S),pi(b))<134)}for(let y=0;y<115;y++){let S=t(-84,-29),b=t(-51,0);v(S,b)&&!_(S,b)&&P(S,b,t(8,19),!0)}for(let y=0;y<370;y++){let S=t(-125,125),b=t(-125,125);!v(S,b)||_(S,b)||(y%2===0?L(y%4?"stone":y%8?"iron":"copper",S,b):I(["berries","fiber","herb"][y%3],S,b))}for(let y=0;y<145;y++){let S=t(-140,140),b=t(-140,140),D=t(1,3.8);!v(S,b)||_(S,b,D)||(o(x,f,S,pt(S,b)-.35,b,D,D*.84,D,7960429,t(0,Yn),.37,.22),r.push({x:S,z:b,r:D*.88,high:D}))}for(let{x:y,z:S,r:b,high:D}of r)a(y,S,1.2+b*1.35,.8),D>6&&a(y,S,5,.36);for(let y of n)y.type!=="water"&&a(y.x,y.z,.98,.46);for(let y=0;y<440;y++){let S=t(0,Yn),b=t(19,24),D=35+b*hi(S),F=45+b*.756*Qr(S),z=pt(D,F),B=t(.08,.38);if(y%2&&z>-.5&&z<.51)for(let W=0;W<6;W++){let Z=t(.52,1.2);o(g,f,D+t(-.18,.18),z+Z*.35,F+t(-.18,.18),.042,Z*.62,.035,9672024,t(0,Yn),t(0,.35))}else o(x,f,D,z,F,B,B*.81,B*.79,9339243,S)}for(let y=0;y<83e3;y++){let S=t(-138,138),b=t(-138,138),D=pt(S,b);if(D<.3||_t(S-28,b+48)<15||_t(S+90,b-40)<9||_t(S+35,b+90)<11)continue;let F=da(S,b);if(y%23===0){let z=t(.035,.14);o(x,f,S,D,b,z,z*.52,z*.81,10918789,t(0,Yn))}else if(F>t(.8,2.4)&&e()<.56+xn(S/4,b/4)*.64){let z=t(.17,.61),B=t(0,Yn),W=e()<.32?15059576:10264913;o(m,T,S,D+z*.35,b,z*3.6,z,1,W,B),o(m,T,S,D+z*.35,b,z*3.6,z,1,W,B+1.57)}}l();let C=Oh(i,e);return{nodes:n,obstacles:r,update(y,S,b,D,F){A.value=F*1.6,C(y,S,b,D,F)}}}function Gh(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},a={},o=i[0].morphTargetsRelative,l=new Ct,c=0;for(let f=0;f<i.length;++f){let u=i[f],h=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(u.attributes[p]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p])}if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,f),c+=p}}if(t){let f=0,u=[];for(let h=0;h<i.length;++h){let p=i[h].index;for(let x=0;x<p.count;++x)u.push(p.getX(x)+f);f+=i[h].attributes.position.count}l.setIndex(u)}for(let f in s){let u=Vh(s[f]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,u)}for(let f in a){let u=a[f][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let h=0;h<u;++h){let p=[];for(let g=0;g<a[f].length;++g)p.push(a[f][g][h]);let x=Vh(p);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(x)}}return l}function Vh(i){let e,t,n,r=-1,s=0;for(let c=0;c<i.length;++c){let f=i[c];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=f.itemSize),t!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=f.normalized),n!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=f.gpuType),r!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=f.count*t}let a=new e(s),o=new gt(a,t,n),l=0;for(let c=0;c<i.length;++c){let f=i[c];if(f.isInterleavedBufferAttribute){let u=l/t;for(let h=0,p=f.count;h<p;h++)for(let x=0;x<t;x++){let g=f.getComponent(h,x);o.setComponent(h+u,x,g)}}else a.set(f.array,l);l+=f.count*t}return r!==void 0&&(o.gpuType=r),o}function m_(){let e=new Uint8Array(262144),t=480,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296;for(let s=0;s<256;s++){let a=n()*32;for(let o=0;o<256;o++){let l=4*(s*256+o),c=o*Math.PI/128,f=s*Math.PI/128,u=f+.041*Math.sin(c*2+Math.sin(f*4))+.012*Math.sin(c*5+f*5),h=213+Math.sin(u*36)*12+Math.sin(u*13)*11+n()*53-a;e[l]=e[l+1]=e[l+2]=Math.min(255,h),e[l+3]=255}}let r=new bn(e,256,256);return r.wrapS=r.wrapT=Vn,r.generateMipmaps=!0,r.magFilter=Bt,r.minFilter=Tn,r.needsUpdate=!0,r}var vt=6043942,mi=10974283,Bi=7752496,Ni=7761504,Ot=3487289,is=11700045;function x_(i){let e=[],t=1987,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296;function r(c,f,u,h,p,x=0,g=0,m=0){c.index&&(c=c.toNonIndexed());let d=new be(p).multiplyScalar(.78+n()*.45),{position:T,uv:A}=c.attributes,M=new Float32Array(T.count*3),R=n();c.computeBoundingBox();let P=c.boundingBox.getSize(new O);for(let L=0;L<T.count;L++){let I=T.getX(L),v=T.getY(L),_=T.getZ(L),C=P.y>P.x&&P.y>P.z?v:P.z>P.x?_:I;A.setXY(L,C*.43,R+(I+v+_-C)*.7);let y=1+.12*v/P.y+n()*.08;M[L*3]=d.r*y,M[L*3+1]=d.g*y,M[L*3+2]=d.b*y}c.setAttribute("color",new gt(M,3)),c.rotateZ(x).rotateX(g).rotateY(m).translate(f,u,h),e.push(c)}let s=(c,f,u,h,p,x,g,...m)=>r(new Sn(h,p,x),c,f,u,g,...m),a=(c,f,u,h,p,x,g=h,m=0,d=0)=>r(new ci(g,h,p,10),c,f,u,x,d,m),o=(c,f,u,h,p,x,g)=>r(new $i(1).scale(h,p,x),c,f,u,g,n(),n()*.2),l=[-1,1];if(i==="foundation"){s(0,-.8,0,3.8,1.35,3.8,Ni);for(let c of l){for(let f=0;f<4;f++)for(let u=0;u<6;u++){let h=1.6-u*.64;s(h,-.315-f*.355,c*1.82,.629,.34,.33,Ni,n()*.025),s(c*1.82,-.315-f*.355,h*.86,.33,.34,.54,Ni,n()*.025)}s(0,-.13,c*1.92,4,.21,.16,vt),s(1.92*c,-.13,0,.16,.21,3.84,vt)}for(let c=0;c<16;c++){let f=c*.25-1.875;s(0,-.065,f,3.99,.13,.245,c%2?mi:9658940);for(let u of l)a(u*1.82,.002,f,.017,.007,Ot)}}if(["wall","window","frame"].includes(i)){let c=i==="frame",f=i==="window";for(let u of l){let h=u*1.89;s(h,1.4,0,.22,2.8,.26,vt);for(let p of[.23,2.5])s(h,p,0,.235,.12,.28,Ot);(c||f)&&s(u*.82,1.35,0,.16,2.7,.22,vt);for(let p of l){s(u*1.32,1.98,p*.107,1.46,.13,.074,vt,u*.89);for(let x of[.23,2.5])a(h,x,p*.15,.029,.03,is,.029,Math.PI/2)}}for(let u=0;u<13;u++){let h=.1+u*.2;if(c&&u<11||f&&u>=5&&u<10)for(let p of l)s(p*1.325,h,0,.93,.191,.15,u%2?Bi:mi);else s(0,h,0,3.62,.191,.15,u%2?Bi:mi)}if(s(0,2.685,0,4,.21,.29,vt),c&&s(0,2.24,0,1.7,.16,.245,vt),f){for(let u of[.99,2.03])s(0,u,0,1.96,.122,.29,vt);for(let u=-1;u<=1;u++)a(u*.37,1.48,0,.024,1,Ot)}}if(i==="door"){for(let c=0;c<7;c++)s(.104+c*.208,1.07,0,.2,2.11,.12,mi);for(let c of l){for(let f of[.3,1.83]){s(.73,f,c*.075,1.45,.115,.04,Ot);for(let u=0;u<5;u++)a(.1+u*.31,f,c*.101,.023,.02,is,.023,Math.PI/2)}s(.73,1.065,c*.075,1.94,.124,.038,vt,-.84),s(1.27,1.1,c*.075,.14,.29,.042,Ot),r(new Zs(.079,.014,5,13),1.27,1.07,c*.123,is)}}if(i==="roof"){for(let c of l){s(0,3.38,c*1.08,4.27,.14,2.55,vt,0,c*.532);for(let f=0;f<10;f++)for(let u=0;u<10;u++)s(u*.435-1.957,4.077-f*.129+n()*.008,c*(.17+f*.22+n()*.036),.43,.094,.36,f%2?6113592:6966324,0,c*.46);for(let f=0;f<8;f++){let u=2-f*.245;s(1.926*c,2.76+f*.15,0,.13,.14,u*2,Bi)}s(c*1.96,3.375,0,.18,1.3,.19,vt);for(let f of l)s(2.127*c,3.403,f*1.105,.18,.19,2.82,vt,0,f*.532),s(1.861*c,1.415,f*1.861,.177,2.83,.177,vt),s(2.056*c,3.336,f*.289,.139,.109,.811,vt,0,f*.783),a(2.156*c,3.334,f*.289,.031,.072,is,.031,0,Math.PI/2)}a(0,4.09,0,.156,4.65,vt,.156,0,Math.PI/2);for(let c of l)a(2.195*c,4.09,0,.166,.13,Ot,.166,0,Math.PI/2)}if(i==="stairs"){for(let c=0;c<6;c++){let f=.14+c*.28,u=-.119-c*.165;s(0,u,f,1.82,.126,.31,mi);for(let h of l)s(h*.742,(u-1.46)/2,f,.17,1.46+u,.246,vt)}for(let c of l)s(c*.835,-.535,.84,.105,.17,1.94,Bi,0,.531)}if(i==="bench"){for(let c of l)for(let f of l)s(.704*c,.419,f*.297,.115,.99,.117,vt);for(let c=-1;c<=1;c++)s(0,.957,c*.307,1.88,.113,.295,mi);s(0,.303,0,1.5,.072,.75,Bi);for(let c=0;c<4;c++)a(.132*c-.555,.419,-.097,.071,.51,mi,.071,Math.PI/2);for(let c of l)s(.705*c,1.21,-.347,.09,.63,.1,vt),s(.705*c,.94,0,.096,.217,.974,Ot);s(0,1.44,-.347,1.705,.16,.097,Bi);for(let c=-1;c<=1;c++)s(c*.19,1.32,-.25,.04,.32,.053,mi,c*.094),s(c*.19,1.481,-.25,.15,.071,.06,Ot);s(.26,1.038,.108,.54,.04,.419,12823672,0,0,-.139),s(-.413,1.098,.113,.21,.17,.276,Ot),a(-.421,1.23,.113,.064,.272,Ot,.064,Math.PI/2)}if(i==="chest"){s(0,.357,0,1.245,.72,.76,vt);for(let c=0;c<4;c++)s(0,.132+c*.177,0,1.268,.163,.801,mi);s(0,.79,0,1.28,.157,.82,Bi);for(let c of l){s(c*.46,.427,0,.096,.905,.846,Ot),s(0,.697,c*.417,1.29,.076,.025,Ot);for(let f of l){s(0,.678,f*.441,.157,.26,.034,is),a(0,.654,f*.459,.027,.039,Ot,.025,Math.PI/2);for(let u=0;u<4;u++)a(.46*c,.118+u*.21,f*.437,.019,.035,is,.019,Math.PI/2)}}}if(i==="bed"){s(0,.19,0,1.09,.228,2.126,Bi);for(let c of l){s(c*.492,.25,0,.12,.329,2.18,vt);for(let f of l)s(.47*c,.214,f*1.046,.155,.535,.129,vt)}s(0,.387,0,.926,.211,2.02,12954755),s(0,.509,.351,1.02,.105,1.34,7943985);for(let c of[-.26,-.193,.855])s(0,.566,c,1.031,.02,.036,14923900);o(0,.55,-.713,.485,.127,.266,14993817)}if(i==="fire"){a(0,.002,0,.579,.117,3747109);for(let c=0;c<11;c++){let f=c/11*Math.PI*2;o(Math.sin(f)*.568,.105,Math.cos(f)*.568,.209,.191,.191,Ni)}for(let c=0;c<7;c++){let f=c/7*Math.PI*2;r(new ci(.062,.072,.795,8),Math.sin(f)*.207,.342,Math.cos(f)*.207,vt,0,-.539,f)}}if(i==="forge"){a(0,.33,0,.811,.784,Ni,.779),a(0,.187,0,.835,.112,Ot,.835),a(0,.72,0,.821,.095,Ot,.821),a(0,.79,0,.616,.059,2695969);for(let c=0;c<4;c++)for(let f=0;f<10;f++){let u=1.333+f*.406;s(Math.sin(u)*.626,.853+.216*c,Math.cos(u)*.626,.253,.205,.251,Ni,0,0,u)}a(0,1.775,0,.81,.439,Ni,.37),a(0,2.119,0,.377,.383,Ni,.323),a(0,2.32,0,.416,.106,Ot),a(0,2.374,0,.313,.006,1381396);for(let c=0;c<8;c++){let f=c/8*Math.PI*2;o(Math.sin(f)*.37,.81,Math.cos(f)*.37,.125,.095,.123,3744028)}s(.25,.866,.713,.62,.129,.215,Ot)}return Gh(e,!1)}function Wh(){let i=new Js({map:m_(),roughness:.88,vertexColors:!0}),e=i.clone();Object.assign(e,{transparent:!0,opacity:.1,depthWrite:!1});let t=[14244158,9687741].map(o=>new en({color:o,transparent:!0,opacity:.45,depthWrite:!1})),n=new Map,r=new Ws(1,2,7),s=[16345123,16761397].map(o=>new en({color:o,transparent:!0,opacity:.59,blending:ta,depthWrite:!1,toneMapped:!1}));function a(o,l=!1){n.has(o)||n.set(o,x_(o));let c=new st(n.get(o),l?t[1]:i);if(c.castShadow=c.receiveShadow=!l,!l&&(o==="fire"||o==="forge"))for(let f=0;f<11;f++){let u=new st(r,s[f%2]),h=f===10?0:.18;u.position.set(Math.sin(2.513*f)*h,o==="fire"?.316:1.027,Math.cos(2.513*f)*h),u.scale.set(.159,.3,.147),c.add(u)}return c}return{material:i,faded:e,ghost:t,make:a}}var Xt={foundation:{name:"Fundament",cost:{wood:4,stone:3}},wall:{name:"Holzwand",cost:{wood:3}},frame:{name:"T\xFCrrahmen",cost:{wood:3}},door:{name:"Holzt\xFCr",cost:{wood:2,fiber:1}},window:{name:"Fensterwand",cost:{wood:3}},roof:{name:"Giebeldach",cost:{wood:4,fiber:3}},stairs:{name:"Treppe",cost:{wood:2}},fire:{name:"Lagerfeuer",cost:{wood:2,stone:2}},bench:{name:"Werkbank",cost:{wood:4,stone:1}},forge:{name:"Schmiede",cost:{stone:6,wood:3}},chest:{name:"Lagertruhe",cost:{wood:3,fiber:1}},bed:{name:"Schlafplatz",cost:{wood:2,fiber:3}}},{abs:yt,max:xi,min:rf,hypot:Xh}=Math,fr=[[0,1],[1,0],[0,-1],[-1,0]],sf=Math.PI/2,lf=i=>i==="wall"||i==="frame"||i==="window",af=i=>lf(i)||i==="stairs",pa={fire:[.72,.72],bench:[.94,.5],forge:[.84,.85],chest:[.65,.43],bed:[.55,1.12]},g_={...pa,foundation:[2,2],roof:[2,2],stairs:[.91,.84],frame:[2,.13],wall:[2,.13],window:[2,.13],door:[.74,.06]},gn=(i,e)=>Xh(i.x-e.x,i.z-e.z),qh=i=>Math.sign(i)*Math.floor(yt(i)*4+.5)/4;function kt(i){let[e,t]=fr[i.rot],n=i.type==="stairs"?.84:0,[r,s]=g_[i.type];return{x:i.x+e*n,z:i.z+t*n,w:e?s:r,d:e?r:s}}function rs(i,e,t=0){return yt(i.x-e.x)<i.w+e.w+t&&yt(i.z-e.z)<i.d+e.d+t}function ha(i,e){return Xh(xi(0,yt(i.x-e.x)-i.w),xi(0,yt(i.z-e.z)-i.d))}var __=(i,e)=>yt(i.x-e.x)+yt(i.z-e.z)===2&&(i.x===e.x||i.z===e.z),vl=(i,e)=>yt(i.x-e.x)<=2&&yt(i.z-e.z)<=2,v_=(i,e,t=2)=>({x:i.x+t*fr[e][0],z:i.z+t*fr[e][1],y:i.y,rot:e}),of=(i,e)=>i.reduce((t,n)=>!t||gn(n,e)<gn(t,e)?n:t,null);function Yh(i,e,t=[]){let n=Wh(),r=[],s=new Map,a=new Dn;a.name="Grenzland \xB7 Lager",i.add(a);let o=null,l=0,c=null,f=0,u=new er(16749123,0,6);a.add(u);let h={preview:d,rotate:T,place:A,cancel:M,near:R,remove:L,toggle:P,blocked:v,floor:I,save:C,load:y,update:_,covers:p,list:r,reason:""};function p(S){return r.some(b=>yt(S.x-b.x)<2.65&&yt(S.z-b.z)<2.65&&ha(kt(b),S)<.47)}function x(S,b){b.position.set(S.x,S.y,S.z),b.rotation.y=S.rot*sf,S.type==="door"&&(b.translateX(-.732),S.open&&(b.rotation.y-=sf)),S.type==="stairs"&&(b.scale.y=S.scale??1)}function g(S){let b=n.make(S.type);return x(S,b),a.add(b),r.push(S),s.set(S,b),S}function m(S){a.remove(s.get(S)),s.delete(S),r.splice(r.indexOf(S),1)}function d(S,b,D,F=""){o?.name!==S&&(o&&a.remove(o),o=n.make(S,!0),o.name=S,a.add(o));let z=S==="foundation"?3.25:pa[S]?1.97:2.68,B={x:qh(b.x+D.x*z),z:qh(b.z+D.z*z)},W=r.filter(le=>le.type==="foundation"),Z=of(W,B),J={...B,type:S,rot:l,y:e(B.x,B.z)};function oe(le=F){return x(J,o),o.material=n.ghost[le?0:1],c=le?null:J,{valid:!le,reason:le}}if(S==="foundation"){if(Z&&gn(Z,B)<6.65){let ye=Math.round((B.x-Z.x)/4),Y=Math.round((B.z-Z.z)/4);if(!ye&&!Y)return oe("Fundament bereits belegt");J.x=Z.x+4*ye,J.z=Z.z+4*Y,J.y=Z.y}let le=[];for(let ye of[-2,0,2])for(let Y of[-2,0,2])le.push(e(J.x+ye,J.z+Y));if((!Z||gn(Z,B)>=6.65)&&(J.y=xi(...le)+.52),xi(...le)>J.y-.01||J.y-rf(...le)>1.4)return oe("Der Hang ist zu steil");if(W.some(ye=>rs(kt(J),kt(ye))))return oe("Fundament bereits belegt");if(r.some(ye=>(ye.type==="stairs"||pa[ye.type])&&rs(kt(J),kt(ye))))return oe("Bauplatz belegt")}else if(S==="door"){let le=of(r.filter(ye=>ye.type==="frame"),B);if(!le||gn(b,le)>5.5)return oe("Zuerst einen T\xFCrrahmen bauen");if(Object.assign(J,{x:le.x,z:le.z,y:le.y,rot:(le.rot+l%2*2)%4,open:!1}),r.some(ye=>ye.type==="door"&&gn(ye,J)<.1))return oe("T\xFCrrahmen belegt")}else if(af(S)||S==="roof"){if(!Z||gn(Z,B)>4.4)return oe("Ein Fundament anvisieren");if(S==="roof"){if(Object.assign(J,{x:Z.x,z:Z.z,y:Z.y}),r.some(le=>le.type==="roof"&&gn(le,J)<.1))return oe("Dach bereits vorhanden")}else{let le=fr.map((ne,we)=>v_(Z,we)),ye=ne=>r.some(we=>gn(ne,we)<.1&&(S==="stairs"?we.type==="stairs":lf(we.type))),Y=le.filter(ne=>!ye(ne)),j=of(Y.length?Y:le,B);if(Object.assign(J,le[(j.rot+l)%4]),ye(J))return oe("Kante belegt");if(S==="stairs"&&W.some(ne=>rs(kt(J),kt(ne),-.001)))return oe("Au\xDFenkante w\xE4hlen");if(S==="stairs"){let[ne,we]=fr[J.rot],xe=J.y-e(J.x+ne*1.68,J.z+we*1.68);if(xe<.13||xe>1.55)return oe("Andere Au\xDFenkante w\xE4hlen");J.scale=xe}if(r.some(ne=>(ne.type==="stairs"||pa[ne.type])&&rs(kt(J),kt(ne),-.14)))return oe("Zu wenig Platz an der Kante")}}else{if(Z&&vl(B,Z)){let le=kt(J);if(yt(B.x-Z.x)+le.w>1.91||yt(B.z-Z.z)+le.d>1.91)return oe("Ganz auf das Fundament stellen");J.y=Z.y}else{let le=kt(J),ye=[J.y];for(let Y of[-le.w,le.w])for(let j of[-le.d,le.d])ye.push(e(B.x+Y,B.z+j));if(xi(...ye)-rf(...ye)>.44)return oe("Ebenere Stelle w\xE4hlen");if(J.y=(xi(...ye)+rf(...ye))*.5,W.some(Y=>rs(le,kt(Y))))return oe("Fundament im Weg")}if(r.some(le=>le.type!=="foundation"&&le.type!=="roof"&&rs(kt(J),kt(le),.025)))return oe("Bauplatz belegt");S==="chest"&&(J.storage=[])}if(yt(J.x)>132||yt(J.z)>132||J.y<0)return oe("Au\xDFerhalb des Baugebiets");if(gn(J,b)>6.2)return oe("N\xE4her an den Bauplatz gehen");let Fe=kt(J);if(S!=="roof"&&S!=="stairs"&&ha(Fe,b)<.32)return oe("Einen Schritt zur\xFCckgehen");for(let le of t)if(le.mesh?.visible!==!1&&ha(Fe,le)<le.r+.02)return oe("Ein Hindernis ist im Weg");return oe()}function T(){l=(l+1)%4,c=null}function A(){if(!c)return null;let S=g(c);return M(),S}function M(){o&&a.remove(o),o=null,l=0,c=null}function R(S,b,D){let F=null,z=1/0;for(let B of r){if(D&&B.type!==D)continue;let W=gn(B,S);if(W>3.1)continue;let Z=b?((B.x-S.x)*b.x+(B.z-S.z)*b.z)/(W||1):0,J=W-Z*.86+(B.type==="foundation"?9:B.type==="roof"?6:af(B.type)?4:0);J<z&&(F=B,z=J)}return F}function P(S){return S.type!=="door"||!s.has(S)?!1:(S.open=!S.open,!0)}function L(S){return s.has(S)?S.storage?.length?(h.reason="Truhe zuerst leeren",!1):S.type==="frame"&&r.some(b=>b.type==="door"&&gn(b,S)<.1)?(h.reason="Zuerst die T\xFCr entfernen",!1):S.type==="foundation"&&r.some(b=>b!==S&&(af(b.type)?__(b,S):vl(b,S)))?(h.reason="Aufbauten zuerst entfernen",!1):(m(S),h.reason="",!0):!1}function I(S,b){let D=e(S,b);for(let F of r){let z=S-F.x,B=b-F.z;if(!(yt(z)>2||yt(B)>2)){if(F.type==="foundation"&&(D=xi(D,F.y)),F.type==="stairs"){let[W,Z]=fr[F.rot],J=z*W+B*Z;J>=0&&J<1.68&&yt(z*Z-B*W)<.91&&(D=xi(D,F.y-(F.scale??1)*(.056+.165*Math.floor(J/.28))))}F.type==="bed"&&ha(kt(F),{x:S,z:b})===0&&(D=xi(D,F.y+.49))}}return D}function v(S,b,D){for(let F of r)if(!(yt(F.x-S)>2.35||yt(F.z-b)>2.35||D>F.y+2.81)){if(lf(F.type)||F.type==="door"){let[z,B]=fr[F.rot],W=S-F.x,Z=b-F.z,J=yt(W*B-Z*z);if(yt(W*z+Z*B)>.365||J>2.2||F.type==="frame"&&J<.505||F.type==="door"&&(F.open||J>1))continue;return!0}if(pa[F.type]&&F.type!=="bed"&&F.type!=="fire"&&D<F.y+(F.type==="forge"?2.3:F.type==="bench"?1.1:.88)&&ha(kt(F),{x:S,z:b})<.235)return!0}return!1}function _(S,b,D){f+=S;let F=null,z=32;for(let[B,W]of s){if(B.type==="door"&&(W.rotation.y=Zr.damp(W.rotation.y,(B.rot-(B.open?1:0))*sf,15,S)),B.type==="fire"||B.type==="forge"){for(let J=0;J<W.children.length;J++){let oe=W.children[J],Fe=Math.sin(f*8+J*11)+Math.sin(f*13+J);oe.scale.y=.269+Fe*.086,oe.rotation.z=Fe*.155}let Z=b?gn(B,b):0;Z<z&&(z=Z,F=B)}if(B.type==="roof"&&b&&D){let Z=(vl(b,B)||vl(D.position,B))&&b.y<B.y+2.8;W.material=Z?n.faded:n.material}}u.intensity=F?7+.6*Math.sin(f*9)+.5*Math.cos(f*12):0,F&&u.position.set(F.x,F.y+(F.type==="fire"?.72:1.26),F.z+.19)}function C(){return structuredClone(r)}function y(S=[]){M();for(let b of[...r])m(b);for(let b of structuredClone(S))!Object.hasOwn(Xt,b.type)||!Number.isInteger(b.rot)||b.rot<0||b.rot>3||![b.x,b.y,b.z].every(Number.isFinite)||(b.type==="stairs"&&!(Number.isFinite(b.scale)&&b.scale>=.13&&b.scale<=1.55)&&(b.scale=1),g(b))}return h}function y_(){let e=new Uint8Array(262144),t=5487;function n(){return t=Math.imul(t,16807)>>>0,t/4294967296}let r=new Float32Array(256*256);for(let a=1;a<=32;a*=2){let o=256/a,l=Float32Array.from({length:o*o},n);for(let c=0;c<r.length;c++){let f=c%256/a,u=Math.floor(c/256)/a,h=f|0,p=u|0,x=f-h,g=u-p,m=l[p*o+h]*(1-x)+l[p*o+(h+1)%o]*x,d=l[(p+1)%o*o+h]*(1-x)+l[(p+1)%o*o+(h+1)%o]*x;r[c]+=(m*(1-g)+d*g-.5)*(a===1?116:42)}}for(let a=0;a<r.length;a++){let o=Math.max(80,Math.min(255,215+r[a]));e.set([o,o,o,255],a*4)}let s=new bn(e,256,256);return s.wrapS=s.wrapT=Vn,s.generateMipmaps=!0,s.magFilter=Bt,s.minFilter=Tn,s.needsUpdate=!0,s}var M_=y_(),cf=new Ks({map:M_,vertexColors:!0,specular:2105636,shininess:18}),uf=new en({vertexColors:!0}),Zh=new Map,ff=new Map,{sin:Tt,cos:ln,PI:gi,pow:Jh}=Math,ss=2170138,zt=5256232,Yt=9333065,Ut=11900005,Oi=9672084,_i=4540743,at=(i,e,t=0,n=0,r=0)=>{let s=new Dn;return s.name=e,s.position.set(t,n,r),i?.add(s),s};function En(i,e){return new be(i).multiplyScalar(e)}function ft(i,e=cf){let t=[],n=[],r=[],s=[],a=123;function o(h,p,x,g,m){a=Math.imul(a,16807)>>>0;let d=m*(.87+.28*a/4294967296);s.push(h*1.7+.64*x,p*1.75-.91*x),t.push(h,p,x),n.push(g.r*d,g.g*d,g.b*d)}function l(h,p,x=10,g=1){let m=new be(h),d=t.length/3;for(let A=0;A<p.length;A++){let[M,R,P=R,L=0,I=0,v=1]=p[A];for(let _=0;_<x;_++){let C=2*gi*_/x,y=Tt(C),S=ln(C);if(o(I+R*Math.sign(y)*Jh(Math.abs(y),g),M,L+P*Math.sign(S)*Jh(Math.abs(S),g),m,v),A){let b=d+A*x+_,D=d+A*x+(_+1)%x;r.push(b-x,D-x,b,b,D-x,D)}}}let T=d+(p.length-1)*x;for(let A=2;A<x;A++)r.push(d,d+A,d+A-1,T,T+A-1,T+A)}function c(h,p,x,g,m,d=m,T=m,A=8){l(h,[[-1,.1],[-.65,.76],[0,1],[.65,.76],[1,.1]].map(([M,R])=>[x+M*d,R*m,R*T,g,p,.84+M*.26]),A)}function f(h,p,x,g,m=g,d=6){let T=new be(h),A=new O(...p),M=new O(...x),R=M.clone().sub(A).normalize(),P=new O(0,0,1);Math.abs(R.z)>.94&&P.set(1,0,0),P.cross(R).normalize();let L=R.clone().cross(P),I=t.length/3;for(let[v,_]of[[A,g],[M,m]])for(let C=0;C<d;C++){let y=2*gi*C/d,S=v.clone().addScaledVector(P,_*ln(y)).addScaledVector(L,_*Tt(y));o(S.x,S.y,S.z,T,1)}for(let v=0;v<d;v++){let _=I+v,C=I+(v+1)%d;r.push(_,C,_+d,_+d,C,C+d),v>=2&&r.push(I,_,_-1,I+d,_+d-1,_+d)}}function u(){let h=new Ct;h.setAttribute("position",new et(t,3)),h.setAttribute("color",new et(n,3)),h.setAttribute("uv",new et(s,2)),h.setIndex(r),h.computeVertexNormals();let p=new st(h,e);return p.castShadow=e===cf,p.receiveShadow=e===cf,i.add(p),p}return{loft:l,ball:c,rod:f,finish:u}}var S_={player:["m",3494484,3942172,12420704,"knot"],trader:["f",8863545,4466201,11433300,"long"],hunter:["f",4805690,11698514,12946026,"knot"],smith:["m",7622971,3615008,9659467,"bald"],guard:["m",2639197,3221277,12026979,"short"],traveler:["m",8742201,9010541,11237718,"short"],bandit:["m",7285283,3745567,9462091,"short"]};function b_(i,{skin:e,hair:t,style:n,cloth:r,female:s,type:a}){let{loft:o,ball:l,rod:c,finish:f}=ft(i);o(e,[[-.13,s?.033:.052,.049,-.041,0,.65],[-.105,s?.058:.074,.071,-.025],[-.041,.09,.093,-.012],[-.005,.094,.092,-.008],[.023,.093,.099,-.005],[.069,.093,.1,0],[.102,.08,.088],[.131,.04,.05]],16,.89);for(let u of[-1,1])l(e,.092*u,-.011,0,.018,.036,.019),l(En(e,.62),.101*u,-.01,-.009,.008,.024,.009),l(En(e,.4),u*.039,.001,-.095,.025,.01,.006),l(12823695,u*.039,.001,-.098,.018,.005,.005),l(ss,u*.038,.001,-.102,.006,.006,.003),c(En(t,.58),[u*.013,s?.018:.013,-.106],[u*.066,.021,-.088],s?.005:.008,.005),c(t,[u*.066,.021,-.088],[u*.076,.014,-.079],.005,.002),s&&l(Ut,.099*u,-.048,-.011,.008,.016,.009);if(o(e,[[-.055,.019,.01,-.106,0,.45],[-.043,.017,.017,-.114],[-.017,.01,.012,-.103],[.017,.011,.007,-.098]],8),l(En(e,.56),0,-.078,-.098,.032,.006,.005),l(En(11887432,.76),0,-.085,-.097,.028,.005,.004),!s){for(let u of[-1,1])c(t,[u*.006,-.06,-.104],[u*.051,-.079,-.09],.009,.008),c(t,[u*.082,-.034,-.042],[u*.057,-.103,-.063],.01,.028),c(t,[u*.044,-.08,-.088],[u*.05,-.109,-.067],.01,.018),c(t,[u*.057,-.103,-.063],[u*.02,-.125,-.084],.028,.03);l(t,0,-.125,-.078,.046,a==="smith"?.09:.037,.036)}if(a==="guard"){o(_i,[[-.054,.116,.103,.03],[.033,.12,.124],[.1,.105,.115],[.15,.048,.053],[.179,.009,.009]],12),o(Oi,[[.025,.123,.127],[.047,.123,.129],[.053,.116,.12]],12),c(Oi,[0,-.05,-.136],[0,.049,-.12],.013,.018),c(Ut,[0,.05,-.123],[0,.16,-.04],.012,.01);for(let u of[-1,1])c(_i,[u*.095,.02,-.045],[u*.08,-.09,-.077],.033,.026)}else if(a==="bandit")o(En(r,.44),[[-.15,.129,.107,.04],[.043,.122,.125,.01],[.125,.103,.113,.024],[.16,.045,.054,.03]]),o(r,[[-.165,.08,.106],[-.064,.105,.12],[-.026,.108,.122]],12);else if(n!=="bald"){o(t,[[-.072,.081,.068,.054],[.023,.102,.09,.026],[.08,.105,.115,.008],[.13,.077,.089,.009],[.151,.024,.028,.019]],14);for(let u=0;u<26;u++){let h=u/26*gi*2,p=.094*Tt(h),x=.105*ln(h),g=x<-.058?.067:x<-.015?.026:-.052,m=En(t,.8+.48*Tt(45*u)**2),d=[p+.009*Tt(u),g-.015*Tt(u*.93),x-.006*ln(u*3)],T=[p*.79,.106+.007*ln(u),x*.87+.013];if(c(m,d,T,.006,.029),c(m,T,[.017,.142+.008*Tt(u),.031],.029,.014),x>=-.042&&n==="long"){let A=[p*1.09,-.106,x+.046];c(m,T,[p,.03,x+.022],.027,.03),c(m,[p,.041,x+.022],A,.028,.032),c(m,A,[p*1.15+.021*ln(u),-.308+.064*ln(u*3),x+.126],.032,.007)}}if(n==="knot"&&(l(t,0,.079,.13,.066,.059,.064),c(Yt,[0,.069,.113],[0,.085,.118],.059,.061,10),s))for(let u=0;u<6;u++)l(t,.009*ln(u*3),.038-u*.041,.153+.005*u,.036-u*.003,.043,.039-u*.003)}f()}function w_(i,e,t){let[n,r,s,a,o]=S_[e],l=(t.body??n)==="f",c=t.cloth??r,f=t.hair??s,u=t.skin??a,h=t.style??o,p=at(i,"hips",0,.94),x=at(p,"body");l&&(i.scale.set(.89,.96,.94),x.scale.x=.92),e==="smith"&&i.scale.set(1.13,1.04,1.04);let{loft:g,rod:m,ball:d,finish:T}=ft(x);g(u,[[.53,.08,.079],[.672,.071,.068,-.013]]),g(c,[[-.12,.256,.175,0,0,.55],[-.098,.256,.176],[-.027,.239,.159],[.056,.186,.139]],14,.71),g(c,[[.048,.166,.113],[.15,l?.143:.159,.112],[.262,.172,.13],[.355,.2,.144],[.449,.208,.142],[.512,.212,.118],[.554,.107,.094]],14),g(Yt,[[-.115,.257,.177],[-.105,.257,.178]],14,.71),g(zt,[[.042,.186,.142],[.063,.192,.145],[.124,.176,.139]],14);for(let I of[.053,.115])g(Yt,[[I,.193-(I-.053)*.21,.146],[I+.006,.192-(I-.053)*.21,.145]],14);g(e==="smith"?6634791:5256232,[[.13,.173,.129],[.208,.179,.141],[.35,.217,l?.172:.154,-.011],[.457,.216,.147],[.511,.2,.125]],14);for(let I of[-1,1]){let v=l?.19:.174;for(let C of[-1,1]){let y=C>0?zt:Yt,S=[C*.008,.295,I*v],b=[-C*.068,.398,I*(v-.008)];m(y,[C*.14,.12,.099*I],S,.023),m(y,S,b,.023),m(y,b,[-C*.155,.495,I*.113],.023);for(let D=0;D<3;D++)d(Ut,.14*C*(1-D*.25),.127+D*.046,I*(.122+.019*D),.006)}d(Ut,0,.296,(v+.022)*I,.03,.038,.009),d(_i,0,.296,(v+.03)*I,.019,.025,.006),d(Ut,0,.086,.146*I,.049,.036,.01),d(zt,0,.086,.154*I,.033,.021,.006);let _=.159*I;g(zt,[[-.018,.041,.045,-.09,_],[.011,.052,.052,-.09,_],[.091,.05,.052,-.09,_]],8,.54),g(8804411,[[.041,.053,.054,-.095,_],[.086,.053,.054,-.095,_],[.103,.046,.048,-.095,_]],8,.6),d(Ut,_,.055,-.15,.009)}e==="smith"&&g(zt,[[-.29,.223,.088,-.109],[.02,.196,.059,-.107],[.391,.158,.057,-.12]],10,.63),e==="trader"&&g(c,[[-.52,.252,.212],[-.48,.26,.215],[-.01,.209,.159]],14),g(c,[[.406,.199,.161],[.478,.264,.17],[.57,.196,.137],[.607,.129,.107]],14),g(En(c,.72),[[.504,.233,.158],[.542,.226,.155],[.594,.149,.124]],14);for(let I=0;I<60;I++){let v=2*gi*I/60,_=.224*Tt(v),C=.149*ln(v),y=En(e==="bandit"?4339241:8416855,.36+.64*ln(I*72)**2);m(y,[_*.79,.568+.019*Tt(I*7),C*.87],[_*1.21,.479+.025*Tt(I*2),C*1.29],.037,.003)}d(Ut,.142,.456,-.148,.04,.041,.016),d(3691603,.142,.457,-.161,.025,.025,.012),T();let A=at(x,"cloak",0,.5,.122),M=ft(A),R=e==="guard"?-.92:-.745,P=[[R,.266,.032,.115],[R+.021,.263,.032,.114],[-.489,.221,.038,.076],[-.211,.205,.048,.069],[-.05,.224,.051,.024],[.049,.174,.038,.003]];M.loft(En(c,.85),P,14,.67);for(let I of[-1,1]){for(let v=1;v<P.length;v++){let _=([C,y,S,b])=>[I*y*.91,C,b+S*.61];M.rod(Yt,_(P[v-1]),_(P[v]),.006)}for(let v of[.058,.158]){let _=En(c,.72);M.rod(_,[I*v,R,.131],[I*v*.77,-.489,.105],.017,.012),M.rod(_,[I*v*.77,-.489,.105],[I*v*.7,-.332,.083],.012,.002)}M.rod(Yt,[0,R+.037,.15],[I*.231,R+.037,.133],.005),M.rod(Ut,[0,-.148,.111],[I*.068,-.235,.12],.008),M.rod(Ut,[0,-.339,.119],[I*.068,-.235,.12],.008),M.rod(Yt,[I*.092,-.24,.119],[I*.143,-.18,.103],.006),M.rod(Yt,[I*.092,-.24,.119],[I*.081,-.285,.117],.006)}if(M.rod(Ut,[0,-.196,.125],[0,-.259,.125],.002,.015),M.rod(Ut,[0,-.289,.125],[0,-.259,.125],.002,.015),e==="traveler"||e==="hunter"){M.loft(zt,[[-.364,.135,.091,.149],[-.326,.148,.094,.148],[-.086,.138,.093,.142],[-.065,.128,.088,.137]],12,.55),M.rod(9536105,[-.194,-.042,.164],[.194,-.042,.164],.08);for(let I of[-.102,.102])M.rod(zt,[I,-.029,.164],[I,-.054,.164],.086)}M.finish();let L=ft(at(x,"plate"));L.loft(_i,[[.136,.18,.142],[.208,.19,.153],[.35,.23,.209,-.011],[.45,.213,.196],[.5,.205,.16]],12,.89);for(let I=0;I<3;I++)L.loft(Oi,[[.156+.046*I,.199+.009*I,.176+.013*I],[.19+.046*I,.191+.008*I,.17+.013*I]],12);for(let I of[-1,1])L.rod(Ut,[0,.288,-.221],[I*.153,.422,-.165],.013);L.finish(),b_(at(x,"head",0,.715,-.028),{skin:u,hair:f,cloth:c,style:h,female:l,type:e});for(let I of[-1,1]){let v=at(p,"leg"+I,.11*I),_=ft(v);_.loft(3681832,[[-.47,.077,.073],[-.39,.087,.089],[-.274,.099,.094],[-.108,.103,.112],[.014,.084,.085]]),_.loft(zt,[[-.331,.097,.097],[-.301,.102,.1]]),_.finish();let C=ft(at(v,"shin"+I,0,-.446));C.loft(zt,[[-.441,.067,.079],[-.347,.065,.071],[-.177,.083,.086],[-.088,.089,.09],[-.052,.085,.081]]),C.loft(ss,[[-.494,.084,.144,-.055],[-.458,.089,.151,-.055]],10,.73),C.loft(4796967,[[-.461,.089,.151,-.055],[-.419,.083,.149,-.056],[-.39,.076,.129,-.043],[-.351,.065,.073]],10,.79);for(let[z,B]of[[-.36,.076],[-.327,.074],[-.129,.09],[-.087,.098]])C.loft(Yt,[[z,B,B+.001],[z+.021,B+.002,B+.004]]);C.ball(6703669,0,-.012,-.063,.081,.083,.052),C.rod(zt,[0,-.054,-.088],[0,-.334,-.069],.032,.018),C.finish();let y=at(x,"arm"+I,.238*I,.46),S=ft(y);S.loft(c,[[-.326,.075,.078],[-.191,.08,.084],[-.077,.091,.097],[.01,.084,.099],[.069,.039,.062]]),S.loft(En(c,.84),[[-.322,.08,.086],[-.283,.078,.084]]),S.loft(zt,[[-.122,.096,.112],[-.013,.103,.115],[.062,.081,.099],[.081,.029,.066]]),S.loft(Yt,[[-.127,.099,.114],[-.111,.1,.116]]),S.ball(Ut,I*.102,-.059,0,.01,.021,.022),S.finish();let b=ft(at(y,"mail"+I));for(let z=0;z<3;z++){let B=-.174+z*.059,W=.108+z*.006;b.loft(z===2?Oi:_i,[[B,W,.132],[B+.013,W+.004,.132],[B+.069,W-.008,.119],[B+.126,W*.47,.071]],10,.8),b.loft(Ut,[[B,W+.001,.134],[B+.012,W+.005,.136]],10,.8)}b.finish();let D=at(y,"fore"+I,0,-.314),F=ft(D);F.loft(u,[[-.265,.042,.044],[-.101,.064,.067],[-.037,.067,.07],[.021,.065,.066]]),F.loft(zt,[[-.261,.05,.052],[-.196,.057,.061],[-.068,.073,.077]]);for(let[z,B]of[[-.257,.056],[-.139,.07],[-.09,.076]])F.loft(Yt,[[z,B,B+.003],[z+.019,B+.002,B+.005]]);F.ball(zt,0,-.302,0,.049,.069,.055),F.ball(zt,-I*.032,-.288,-.044,.023,.043,.027),F.finish(),at(D,I===1?"grip":"pull",0,-.31,-.031)}}function T_(i){if(ff.has(i))return ff.get(i).clone();let e=at(null,i),{rod:t,ball:n,loft:r,finish:s}=ft(e);if(i==="bow"){for(let a of[-1,1])t(Yt,[0,0,0],[0,a*.31,.039],.022,.02),t(Yt,[0,a*.31,.039],[0,a*.599,.181],.02,.011),t(Ut,[0,a*.599,.181],[0,a*.66,.17],.013,.005);for(let a of[-1,1]){let o=ft(at(e,"cord"+a,0,a*.619,.18));o.rod(14994082,[0,0,0],[0,1,0],.003),o.finish()}}else if(i==="sword"){n(Ut,0,-.165,0,.033,.048,.033),t(zt,[0,-.16,0],[0,.142,0],.022);for(let a of[-1,1])t(Ut,[0,.124,0],[0,.093,a*.133],.028,.013);r(Oi,[[.139,.014,.042],[.202,.013,.046],[.9,.009,.03],[1.023,.001,.001]],4),t(_i,[0,.155,0],[0,.867,0],.017,.009)}else if(i==="spear")t(Yt,[0,-.74,0],[0,1.19,0],.023,.018),r(Oi,[[1.11,.021,.022],[1.22,.018,.062],[1.48,.002,.001]],4),t(Ut,[0,1.09,0],[0,1.14,0],.026);else if(i==="torch"){t(Yt,[0,-.14,0],[0,.48,0],.019,.038),r(_i,[[.38,.038],[.48,.069],[.516,.064]],8);let a=ft(at(e,"flame",0,.493),uf);a.loft(16751157,[[0,.039],[.055,.061],[.21,.002,.004,.046]],7),a.ball(16772502,0,.066,0,.049,.067,.053),a.finish()}else{if(t(Yt,[0,-.24,0],[0,.552,0],.025,.023),i==="pick")for(let a of[-1,1])t(_i,[0,.48,0],[0,.451,a*.136],.043,.031),t(Oi,[0,.451,a*.136],[0,.389,a*.237],.032,.003);else t(_i,[0,.466,.084],[0,.469,-.11],.042,.059),r(Oi,[[.337,.009,.026,-.175],[.398,.036,.068,-.112],[.52,.038,.073,-.114],[.558,.008,.024,-.168]],8,.61);t(zt,[0,-.129,0],[0,.135,0],.029)}return s(),ff.set(i,e),e.clone()}function A_(i,e){let t=e==="deer",n=e==="alpha",r=t?10378807:n?4801602:6644569,s=t?7881254:n?2565928:4605509,a=t?13936762:11576204,o=t?.89:.648,l=at(i,"hips",0,o),{ball:c,rod:f,loft:u,finish:h}=ft(l);n&&i.scale.setScalar(1.43),u(r,[[-.227,.079,.255,-.137,0,.52],[-.144,.159,.463,-.064,0,.7],[-.016,.186,.543],[.124,.171,.525],[.217,.108,.438],[.235,.051,.365]],14),u(s,[[.113,.134,.459],[.179,.148,.479],[.241,.071,.395]],12),c(a,0,-.094,-.364,.126,.151,.133);let p=t?.426:.16,x=t?-.633:-.704;if(f(r,[0,.011,-.35],[0,p,x],.209,t?.107:.148,10),f(a,[0,-.087,-.421],[0,p-.046,x-.032],.136,.09,9),!t)for(let d=0;d<5;d++){let T=d*.051;f(s,[0,.147,-.387-T],[0,.313,-.262-T],.103,.005);for(let A of[-1,1])f(s,[A*.126,.12,-.374-T],[A*.231,-.087,-.184-T],.078,.005)}h();let g=ft(at(l,"tail",0,.127,.477));t?g.rod(a,[0,0,0],[0,-.142,.1],.051,.019):(g.rod(s,[0,0,0],[0,-.19,.291],.043,.082),g.rod(s,[0,-.19,.291],[0,-.451,.47],.082,.038),g.rod(ss,[0,-.421,.453],[0,-.533,.558],.052,.008)),g.finish();let m=ft(at(l,"head",0,p,x));m.ball(r,0,.017,-.056,.128,.139,.166),m.rod(r,[0,.009,-.114],[0,-.045,-.298],.103,.058,9),m.rod(a,[0,-.086,-.111],[0,-.119,-.265],.074,.039),m.ball(ss,0,-.039,-.307,.056,.043,.039);for(let d of[-1,1])if(m.ball(ss,.086*d,.032,-.157,.034,.023,.023),m.ball(t?7950382:16167231,.095*d,.035,-.171,.014,.014,.014),m.rod(s,[.048*d,.062,-.164],[.116*d,.066,-.117],.024,.018),m.rod(r,[d*.088,.098,-.018],[d*(t?.238:.126),t?.19:.246,.016],.053,.008),m.rod(9595735,[d*.091,.113,-.043],[d*(t?.211:.116),t?.186:.215,.001],.032,.005),t){m.rod(11569755,[d*.065,.123,-.047],[d*.143,.268,-.056],.031,.024),m.rod(11569755,[d*.143,.268,-.056],[d*.26,.426,.11],.024,.018),m.rod(11569755,[d*.26,.426,.11],[d*.215,.538,.193],.019,.002);for(let A=0;A<3;A++)m.rod(11569755,[d*(.14+.052*A),.264+.07*A,-.056+.074*A],[d*(.12+.099*A),.401+.094*A,-.154+.084*A],.018,.002)}else{for(let T=0;T<3;T++)m.rod(a,[d*(.066-T*.011),-.076,-.182-T*.039],[d*(.061-T*.009),-.149,-.184-T*.039],.012,.002);m.rod(s,[d*.072,-.011,-.032],[d*.166,-.163,.086],.084,.008)}m.finish();for(let d=0;d<4;d++){let T=d>=2,A=d%2?1:-1,M=T?.307:-.338,R=o*.5,P=at(l,"leg"+d,A*.113,0,M),L=ft(P);L.ball(r,0,-.038,0,.096,.219,T?.146:.123);let I=T?-.059:.046;L.rod(r,[0,-.084,0],[0,-R,I],.092,.041),L.finish();let v=ft(at(P,"shin"+d,0,-R,I)),_=T?.132:-.019;v.rod(r,[0,0,0],[0,-R*.395,_],.05,.034),v.rod(t?zt:a,[0,-R*.395,_],[0,-R+.048,-I],.035,.029),v.ball(t?ss:a,0,-R+.044,-I-.026,t?.04:.056,.047,t?.069:.082),v.finish()}}function E_(i){let s=at(i,"hips",0,.94),a=at(s,"body");i.scale.set(2.42,1.96,2.1);let o=ft(a);o.loft(3422779,[[-.128,.175,.132],[.007,.22,.166],[.26,.163,.132],[.43,.31,.173],[.58,.266,.165]],8,.75);for(let h=0;h<3;h++){let p=.025+h*.093,x=.205+h*.011;o.loft(6054751,[[p,x,.156],[p+.062,x+.028,.179],[p+.076,x+.027,.176]],8,.64),o.loft(11897429,[[p+.068,x+.03,.182],[p+.08,x+.026,.179]],8,.64)}o.loft(6054751,[[.27,.232,.181],[.426,.365,.249],[.548,.317,.196],[.609,.206,.149]],8,.73),o.rod(11897429,[0,.41,-.184],[0,.41,-.259],.141,.106,8),o.rod(3422779,[0,.41,-.26],[0,.41,-.274],.091,.091,8);let l=ft(a,uf);l.ball(9105885,0,.41,-.279,.062,.074,.036);for(let h of[-1,1]){o.rod(11897429,[h*.112,.39,-.236],[h*.291,.546,-.117],.022),l.rod(9105885,[h*.08,.413,-.247],[h*.262,.55,-.149],.009);let p=ft(at(s,"leg"+h,.171*h));p.loft(3422779,[[-.49,.112,.104],[-.391,.109,.121],[-.183,.148,.153],[-.02,.128,.127]],8,.67),p.loft(6054751,[[-.336,.138,.141],[-.093,.165,.172],[-.047,.138,.155]],8,.75),p.finish();let x=ft(at(s.getObjectByName("leg"+h),"shin"+h,0,-.446));x.loft(3422779,[[-.492,.14,.212,-.056],[-.413,.141,.201,-.047],[-.34,.104,.11],[.01,.106,.111]],8,.64),x.loft(6054751,[[-.371,.114,.132],[-.108,.158,.172],[-.084,.142,.156]],8,.69),x.loft(11897429,[[-.162,.151,.171],[-.139,.159,.175]],8,.69),x.ball(3422779,0,-.022,-.102,.122,.11,.103),x.finish();let g=at(a,"arm"+h,h*.371,.451),m=ft(g);m.rod(3422779,[0,.067,0],[0,-.343,0],.112,.105),m.loft(6054751,[[-.119,.163,.181],[.02,.211,.211],[.139,.179,.172],[.223,.101,.106]],8,.65),m.loft(11897429,[[-.054,.191,.209],[-.031,.202,.216]],8,.65),m.rod(3422779,[h*.05,.15,0],[h*.169,.341,.011],.094,.019,5),m.finish();let d=ft(at(g,"fore"+h,0,-.343));d.loft(3422779,[[-.374,.116,.141],[-.178,.157,.186],[-.084,.171,.194],[.042,.091,.103]],8,.63),d.loft(6054751,[[-.298,.15,.166],[-.092,.18,.209],[-.03,.153,.174]],8,.63),d.loft(11897429,[[-.328,.141,.162],[-.289,.155,.171]],8,.62);for(let T=-1;T<=1;T++)d.rod(6054751,[h*.036,-.338,T*.094],[h*.008,-.511,T*.084],.068,.056,6);d.finish()}o.finish(),l.finish();let c=at(a,"head",0,.689,-.114),f=ft(c),u=ft(c,uf);f.loft(3422779,[[-.164,.082,.118,-.031],[-.034,.147,.16],[.09,.138,.157],[.171,.048,.051]],8,.75);for(let h of[-1,1])f.rod(6054751,[h*.119,.059,-.058],[h*.164,.245,.023],.066,.015),f.rod(11897429,[h*.019,.012,-.168],[h*.134,.073,-.091],.016,.026),u.rod(9105885,[h*.022,-.016,-.163],[h*.101,.011,-.136],.011,.016),f.rod(6054751,[h*.103,-.026,-.109],[h*.041,-.162,-.134],.042,.034);f.rod(11897429,[0,.166,-.065],[0,.026,-.161],.024,.034),f.rod(6054751,[0,.024,-.16],[0,-.128,-.178],.032,.01),f.finish(),u.finish()}function C_(i,e){let t={};i.traverse(R=>{R.name&&(t[R.name]=R)});let{hips:n,head:r,tail:s,body:a,cloak:o,grip:l}=t,c=e==="guardian",f=[-1,1].map(R=>({d:R,leg:t["leg"+R],shin:t["shin"+R],arm:t["arm"+R],fore:t["fore"+R]})),u=s&&[0,1,2,3].map(R=>({leg:t["leg"+R],shin:t["shin"+R],diagonal:R===0||R===3?1:-1})),h=n.position.y,p,x,g,m,d=0,T=new O(0,1,0),A=new O,M=new O;return i.userData.equip=(R,P)=>{if(l){for(let L of["plate","mail-1","mail1"])t[L].visible=!!P;if(R!==p&&(p=R,l.clear(),R&&l.add(T_(R)),x=l.getObjectByName("flame"),R==="bow")){m=[l.getObjectByName("cord1"),l.getObjectByName("cord-1")];for(let L of m)L.scale.y=-L.position.y}}},i.userData.pose=(R,P=0,L=0,I=!1,v=0)=>{let _=Math.max(0,Math.min(.1,R-(g??R)));g=R,d+=_*(c?3.7:5.7+P*7.4);let C=Tt(R*2.7),y=Tt(d),S=ln(d*2),b=e==="player"?.38:.63,D=L>0?Tt(gi*.5*(L<b?L/b:(1-L)/(1-b))):0;if(s){n.position.y=h+.006*C+P*(.028*S+.02)+.117*D,n.rotation.x=.047*y*P-.235*D,r.rotation.x=-.042+.067*C+.055*P*S+.22*D,r.rotation.y=.182*Tt(R*1.25)*(1-P),s.rotation.y=.265*Tt(R*4),s.rotation.x=-.173*P+.09*C;for(let{leg:ne,shin:we,diagonal:xe}of u){let De=Math.max(0,ln(d)*xe);ne.rotation.x=P*(xe*.674*y+.365*De),we.rotation.x=-P*(De*.915+.046)}return}let F=Tt(gi*v),z=p==="bow",B=p==="torch",W=p==="spear",Z=!z&&L>0&&L<b?Tt(gi*L/b):0,J=!z&&L>b?Tt(gi*(L-b)/(1-b)):0,oe=I?1:0,Fe=z?0:oe,le=z?Math.max(oe,D):0,ye=1-Math.max(D,le,Fe),Y=P*(1-F),j=Y*y;n.position.y=h+.005*C+Y*(.049*S-.045)-.31*F-.026*Z,n.rotation.x=-2*gi*v,n.rotation.y=-.093*j+.26*(J-Z),a.rotation.x=-.133*Y-.033-.39*F-(z?0:.22)*D+.184*Z+.016*C,a.rotation.y=.242*j+.59*(J-Z)+.43*le,a.rotation.z=.025*y*Y,r.rotation.x=.066*Y+.012*C+.195*F-.071*D,r.rotation.y=-.13*j+.074*Tt(R*1.5)-.38*(J-Z)-.41*le,o&&(o.rotation.x=-.053-.03*C-.313*Y-.064*S*Y-.088*D),x&&(x.scale.y=1+.184*Tt(R*17)+.105*ln(R*67));for(let{d:ne,leg:we,shin:xe,arm:De,fore:mt}of f){let N=Math.max(0,ln(d)*ne);we.rotation.x=.069+Y*(.718*y*ne+.62*N)+.97*F+.24*Z*ne,xe.rotation.x=-.129-Y*(.184+1.013*N)-1.12*F,we.rotation.z=ne*(c?.101:.062);let Ke=ne===1,Ne=Ke&&(B||W),Ie=Ke&&!z&&!B;if(De.rotation.x=(Ne?.335:-.157)-j*ne*(Ne?.095:.584)*ye+.96*F,De.rotation.z=ne*((c?.29:.153)+.018*C+.112*Y+.19*Fe),mt.rotation.x=(Ne?.816:.337)+.515*Y*ye+.025*C+.37*F,De.rotation.y=0,Ie?(De.rotation.x+=.717*Fe+(W?-.61:1.34)*Z+(W?1.27:1.697)*D-.263*J,De.rotation.z+=(W?.17:.577)*Z,De.rotation.y=.276*J,mt.rotation.x+=.454*Fe+.759*Z-(W?.714:.16)*D):z||(De.rotation.x+=.87*Fe+.35*Z-.25*D,mt.rotation.x+=.591*Fe),le&&(De.rotation.x+=(Ke?1.831:.78)*le,mt.rotation.x+=(Ke?-.337:1.91)*le,De.rotation.y=Ke?-.29*le:-1.19*le),Ke&&l){let _e=De.rotation.x+mt.rotation.x;l.rotation.x=z?-_e:(B?-.3:W?-.77:Fe?-.597:-1.64)-_e+(W?-.486:.067)*D+.588*Z,l.rotation.z=Fe?.911:z?.079:-.059}}if(z){if(A.set(0,0,.18),le){t.pull.getWorldPosition(M),l.worldToLocal(M);let ne=L>b?Math.min(1,(L-b)*10):0;A.lerp(M,le*(1-ne))}for(let ne of m)M.copy(A).sub(ne.position),ne.scale.y=M.length(),ne.quaternion.setFromUnitVectors(T,M.normalize())}},i.userData.equip({guard:"spear",hunter:"bow",bandit:"sword"}[e]??null,e==="guard"),i.userData.pose(0),i}function as(i,e={}){let t=i==="player"?JSON.stringify(e):i,n=Zh.get(i);if(n?.key!==t){let r=at(null,i);i==="guardian"?E_(r):["deer","wolf","alpha"].includes(i)?A_(r,i):w_(r,i,e),n={key:t,model:r},Zh.set(i,n)}return C_(n.model.clone(),i)}var yl=["Kampf","Holzf\xE4llerei","Bergbau","Jagen","Sammeln","Handwerk","Baukunst","Erkundung"],ki={Entspannt:.55,Ausgewogen:1,Herausfordernd:1.55},Oe={};function tn(i,e,t,n,r,s={}){Oe[i]={name:e,icon:t,desc:n,price:r,...s}}tn("wood","Holz","Logs","F\xFCr Griffe, Feuer und den Hausbau.",2);tn("stone","Stein","Mountain","Ein harter, scharfkantiger Brocken.",2);tn("fiber","Pflanzenfasern","Wheat","L\xE4sst sich zu festen Schn\xFCren drehen.",2);tn("herb","Heilkraut","Leaf","Frisch zerkaut lindert es Schmerzen.",5,{heal:22});tn("iron","Eisenerz","Anvil","Dunkle Adern im Fels. Mit Spitzhacke ernten.",7);tn("copper","Kupfererz","Gem","Weiches Metall f\xFCr Beschl\xE4ge. Ben\xF6tigt Spitzhacke.",6);tn("leather","Leder","Proportions","Tierhaut f\xFCr geschmeidige R\xFCstung.",8);tn("meat","Rohes Fleisch","Beef","Am Feuer zu einem Braten garen.",4);tn("berries","Waldbeeren","Cherry","Saftige Fr\xFCchte gegen Hunger und Durst.",3,{food:16,drink:6});tn("water","Quellwasser","Droplet","Ein k\xFChler Schluck aus dem Grenzland.",2,{drink:46});tn("roast","Braten","Drumstick","S\xE4ttigt und gibt neue Kraft.",12,{food:54,heal:24,cost:{meat:1},station:"fire"});tn("relic","Herzsplitter","Diamond","Aus dem Kern des W\xE4chters. Verst\xE4rkt Ausr\xFCstung.",70);function os(i,e,t,n,r,s,a,o,l,c){tn(i,e,t,n,r,{slot:"hand",damage:s,reach:a,dur:o,cost:l,station:c})}os("axe","Steinbeil","Axe","Doppelter Holzertrag. Auch im Kampf n\xFCtzlich.",12,16,2.6,55,{wood:2,stone:2,fiber:1});os("pick","Spitzhacke","Pickaxe","F\xFCr Erzadern und doppelten Steinertrag.",15,14,2.6,60,{wood:2,stone:3,fiber:1});os("spear","Speer","MoveUpRight","Gro\xDFe Reichweite, leicht herzustellen.",17,23,3.8,60,{wood:3,stone:2,fiber:2});os("bow","Bogen","BowArrow","Verbraucht einen Pfeil pro Schuss. Rechts zielen.",30,31,43,80,{wood:4,fiber:4},"bench");tn("arrow","Pfeil","ArrowUpRight","Munition f\xFCr den Bogen.",1,{cost:{wood:1,stone:1,fiber:1},count:8});os("sword","Eisenschwert","Sword","Eine ausgewogene Klinge aus Grenzstahl.",48,36,3,100,{iron:4,wood:1,copper:1},"forge");tn("armor","Lederr\xFCstung","Shield","Verringert erlittenen Schaden.",42,{slot:"body",dur:85,cost:{leather:3,fiber:4},station:"bench"});os("torch","Fackel","Flame","Erhellt die Nacht und spendet W\xE4rme.",7,10,2.4,40,{wood:1,fiber:1});var Kh=Object.keys(Oe).filter(i=>Oe[i].cost),_n=i=>1+Math.floor(i/50);function $h(i,e,t){let n=_n(i.xp[e]);if(i.xp[e]+=t,_n(i.xp[e])>n)return yl[e]+" \xB7 Stufe "+_n(i.xp[e])}var ls=i=>.65+i*.007,ma=i=>i?Math.round(Oe[i.id].damage*ls(i.q)):9,xa=i=>i?Math.round(30*ls(i.q)):0,vi=(i,e)=>i.find(t=>t.id===e)?.n||0,cs=(i,e)=>Object.entries(e).every(([t,n])=>vi(i,t)>=n);function nn(i,e,t=1,n=50,r){let s=Oe[e],a=!s.dur&&i.find(o=>o.id===e);return a?(a.q=Math.round((a.q*a.n+n*t)/(a.n+t)),a.n+=t):(a={id:e,n:t,q:n},s.dur&&(a.max=Math.round(s.dur*ls(n)),a.dur=r??a.max),i.push(a)),a}function fs(i,e,t=1){return!e||e.n<t||!i.includes(e)?!1:((e.n-=t)===0&&i.splice(i.indexOf(e),1),!0)}function ur(i,e){if(!cs(i,e))return!1;for(let[t,n]of Object.entries(e))fs(i,i.find(r=>r.id===t),n);return!0}function df(i,e){let t=0,n=0;for(let[r,s]of Object.entries(e))t+=s*(i.bag.find(a=>a.id===r)?.q||0),n+=s;return Math.min(100,Math.round(t/n)+2*(_n(i.xp[5])-1))}function jh(i,e){let t=Oe[e],n=df(i,t.cost);if(ur(i.bag,t.cost))return nn(i.bag,e,t.count||1,n)}function Qh(i,e){let t=Oe[e.id];if(t.slot){if(!e.dur)return"Zuerst reparieren.";let n=i[t.slot];i[t.slot]=i[t.slot]===e?null:e,n&&n!==e&&(n.equipped=!1),e.equipped=!!i[t.slot]}else if(t.food||t.drink||t.heal){fs(i.bag,e);for(let[n,r]of[["hp",t.heal],["food",t.food],["water",t.drink]])r&&(i[n]=Math.min(100,i[n]+r*ls(e.q)));i.bless=30}else return t.desc}function ep(i,e="hand",t=1){let n=i[e];if(n&&(n.dur=Math.max(0,n.dur-t))===0)return n.equipped=!1,i[e]=null,n}function tp(i,e,t){let n=[];for(let[r,s]of Object.entries({berries:4,water:3,herb:2,wood:2,fiber:2,stone:1}))nn(n,r,s);return{version:1,name:i,look:e,profile:t,bag:n,coins:20,hand:null,body:null,hp:100,stamina:100,food:86,water:85,bless:0,xp:yl.map(()=>0),slots:["axe","pick","spear","bow","torch","herb","berries","water"],time:0,hour:8,weather:"clear",nextWeather:105,found:[],depleted:{},quests:{},events:[],entities:[],bed:null,x:0,z:0,yaw:0,pitch:.115,buildings:[],pin:null}}var Ht={trader:{name:"Mara",role:"H\xE4ndlerin",line:"Die Furt im S\xFCden f\xFChrt zum See. F\xFCr den n\xE4chsten Treck fehlen mir noch Beeren.",want:"berries",amount:4,goods:["berries","water","herb","roast","fiber","leather","torch","arrow"]},smith:{name:"Torven",role:"Schmied",line:"Das beste Eisen liegt im Westen, tief im Stein. Am Amboss hier kannst du deine Funde verarbeiten.",want:"iron",amount:3,goods:["axe","pick","spear","sword","armor","iron","copper"]},hunter:{name:"Edda",role:"J\xE4gerin",line:"Im Wald westlich von hier ziehen die Hirsche. Bringst du mir H\xE4ute f\xFCr die Winterm\xE4ntel?",want:"leather",amount:2,goods:["bow","arrow","spear","meat","leather"]},guard:{name:"Brand",role:"Wache",line:"Die R\xE4uber im S\xFCdosten werden mutiger. F\xFCr unsere Barrikaden brauchen wir gutes Holz.",want:"wood",amount:6},traveler:{name:"Iven",role:"Reisender",line:"Im Nordwesten h\xF6rte ich ein Singen aus den alten Steinen. Ich gehe erst weiter, wenn meine Wunden heilen.",want:"herb",amount:3}},Nn={deer:{name:"Hirsch",hp:40,speed:3.7,dmg:0,range:0},wolf:{name:"Grauwolf",hp:58,speed:3,dmg:12,range:2},alpha:{name:"Der Aschengraue",hp:150,speed:3.6,dmg:22,range:2.6},bandit:{name:"Wegelagerer",hp:80,speed:2.6,dmg:15,range:2.4},guardian:{name:"H\xFCter der Schwelle",hp:220,speed:2.1,dmg:30,range:3.2}},Zn=[{name:"\xDCberfall am Dorf",place:"village",goal:"Vertreibe die beiden Angreifer",reward:"45 Silber und 4 Eisen",type:"bandit",n:2,first:48},{name:"Gefahr in der Wildnis",place:"forest",goal:"Erlege den Aschengrauen",reward:"30 Silber und 5 Leder",type:"alpha",n:1,first:160},{name:"Erwachen der Alten",place:"ruins",goal:"Besiege den H\xFCter \xB7 Der Steinkreis schw\xE4cht ihn",reward:"Herzsplitter und 6 Kupfer",type:"guardian",n:1,first:280}],R_=[["trader",-3,1],["smith",4,-3],["hunter",-4,-4],["guard",1,5],["traveler",5,3],["deer",5,-11],["deer",-27,-9],["deer",-46,-28],["deer",-52,-13],["deer",16,29],["deer",-81,0],["deer",53,-76],["wolf",-42,-32],["wolf",-73,32],["wolf",-29,52],["wolf",72,-66],["wolf",0,78],["wolf",-88,72],["bandit",63,21],["bandit",69,18],["bandit",56,12],["bandit",94,-31],["guardian",-35,-90]];function np(i,e,t,n=-1){return{type:i,x:e,z:t,hx:e,hz:t,event:n,hp:Nn[i]?.hp??100,angle:0,dead:0}}function ip(i){let e=i.s;if(!e.entities.length){let t=i.place("village");for(let[n,r,s]of R_)Ht[n]&&(r+=t.x,s+=t.z),e.entities.push(np(n,r,s));e.events=Zn.map(n=>({active:!1,next:n.first,wins:0}))}i.actors=[];for(let t of e.entities)rp(i,t)}function rp(i,e){let t=as(e.type);i.scene.add(t),t.visible=!e.dead,t.position.set(e.x,i.ground(e.x,e.z),e.z);let n={e,mesh:t,cool:0,swing:0,hit:0,aggro:0};return i.actors.push(n),n}var us=(i,e)=>Math.hypot(i.x-e.x,i.z-e.z);function P_(i){let e=i.s;e.events.forEach((t,n)=>{let r=Zn[n],s=i.place(r.place);if(!t.active&&e.time>=t.next){t.active=!0,t.end=e.time+210,n===2&&(t.studied=!1);for(let o=0;o<r.n;o++){let l=np(r.type,s.x+(o?4:-4),s.z+(n===0?13:1),n);e.entities.push(l),rp(i,l)}i.note(r.name+" \xB7 "+s.name+"  [M]",6),i.sound("event")}if(!t.active)return;let a=!e.entities.some(o=>o.event===n&&!o.dead);if(n===2&&!a&&!t.studied&&us(i.p,s)<=6&&(t.studied=!0,i.xp(7,25),i.note("Die Runen im Kreis entziehen dem H\xFCter Kraft. Seine Treffer sind nun schw\xE4cher.",6),i.sound("event")),a||t.end<=e.time){t.active=!1,t.next=e.time+240;for(let o of i.actors.filter(l=>l.e.event===n))i.scene.remove(o.mesh);i.actors=i.actors.filter(o=>o.e.event!==n),e.entities=e.entities.filter(o=>o.event!==n),a?(t.wins++,e.coins+=[45,30,0][n],nn(e.bag,["iron","leather","copper"][n],[4,5,6][n],92),n===2&&nn(e.bag,"relic",1,100),i.note("Erfolg \xB7 "+r.reward,6),i.sound("event")):i.note("Ereignis verstrichen \xB7 "+r.name)}})}function hf(i,e,t){let n=e.e,r=Nn[n.type],s=i.s;if(!(!r||n.dead)&&(n.hp=Math.max(0,n.hp-t),e.hit=.24,e.aggro=10,i.float(e.mesh.position,"\u2212"+t),i.sound("hit"),i.xp(0,4),n.hp===0)){e.mesh.visible=!1,n.dead=s.time+110;let a=40+Math.floor(Math.random()*60);if(n.type==="bandit")s.coins+=12,nn(s.bag,"iron",2,a),i.note("+12 Silber \xB7 +2 Eisenerz");else if(n.type==="guardian"&&n.event===-1)nn(s.bag,"relic",1,100),i.note("Herzsplitter geborgen \xB7 Ausr\xFCstung veredeln");else if(n.type!=="guardian"){let o=2+Math.floor((_n(s.xp[3])-1)/2);nn(s.bag,"leather",o,a),nn(s.bag,"meat",o,a),i.xp(3,25),i.note("+"+o+" Leder \xB7 +"+o+" Fleisch")}i.xp(0,18)}}function sp(i,e){P_(i);let t=i.s,n=t.events[0].active,r=n?i.actors.filter(l=>Ht[l.e.type]):[],s=n?i.actors.filter(l=>l.e.event===0&&!l.e.dead):[],a=(l,c)=>c.reduce((f,u)=>!f||us(l.e,u.e)<us(l.e,f.e)?u:f,null);i.target=null;let o=1/0;for(let l of i.actors){let{mesh:c,e:f}=l,u=Nn[f.type];if(f.type==="guardian"&&f.event===-1&&t.events[2].active){f.dead=t.time+110,c.visible=!1;continue}if(f.dead){if(t.time<f.dead||f.event>=0)continue;f.dead=0,f.hp=u?.hp??100,f.x=f.hx,f.z=f.hz,l.swing=0,l.aggro=0}let h=i.p.x-f.x,p=i.p.z-f.z,x=Math.hypot(h,p);if(c.visible=x<100,!c.visible&&f.event!==0&&!(n&&!u))continue;let g=f.hx,m=f.hz,d=0;l.cool-=e,l.hit-=e,l.aggro-=e;let T=f.hx*4+f.hz,A=f.type==="deer"&&(x<4||l.aggro>0)&&x<16,M=Math.hypot(f.x-f.hx,f.z-f.hz);M>(f.type==="guardian"?18:32)&&(l.returning=!0,l.aggro=0),M<7&&(l.returning=!1);let R=u?.dmg&&!l.returning&&(x<(l.aggro>0?24:12)||x<18&&f.event>=0)&&i.clearPath?.(c.position,i.p)!==!1;u&&x<o&&(x<8||R||l.aggro>0)&&(i.target=l,o=x);let P=f.type==="guard",L=R?null:P?a(l,s):f.event===0&&!l.returning?a(l,r):null;if(l.returning&&u)d=u.speed*.8;else if(A)g=f.x-h,m=f.z-p,d=u.speed;else if(R||L){let v=L?.e||i.p;g=v.x,m=v.z,R&&(l.aggro=Math.max(l.aggro,2)),us(f,v)>(P?2.3:u.range*.82)?d=P?2.4:u.speed:l.cool<=0&&!l.swing&&(l.swing=.001,l.cool=f.type==="guardian"?2.9:1.9,l.aim=Math.atan2(g-f.x,f.z-m),l.opponent=L)}else if(!u&&n)g=f.hx,m=i.place("village").z-6,d=1.6;else if(u){let v=f.type==="guardian"?2:5;g+=v*Math.cos(T+t.time*.15),m+=v*Math.sin(T+t.time*.15),d=.86}else{f.hp=Math.min(100,f.hp+e*2);let v=t.hour<6||t.hour>=20;g+=Math.sin(T+t.hour*.8)*(v?1:3),m+=Math.cos(T+t.hour*.8)*(v?1:3)+(v?-2:0),d=x>2.7?.9:0,d||(g=i.p.x,m=i.p.z)}if(l.swing){d=0;let v=l.swing;l.swing+=e/(f.type==="guardian"?1.5:1);let _=v<.63&&l.swing>=.63;if(_&&l.opponent&&n){let C=l.opponent;!C.e.dead&&us(f,C.e)<2.8&&i.clearPath?.(c.position,C.mesh.position)!==!1&&(C.hit=.24,P?C.e.hp=Math.min(C.e.hp,Math.max(14,C.e.hp-5)):C.e.hp=Math.max(1,C.e.hp-3),x<15&&i.sound("block"))}else if(_&&!l.opponent&&u&&x<u.range+.4&&!i.roll&&Math.cos(l.aim-Math.atan2(h,-p))>0&&i.clearPath?.(c.position,i.p)!==!1){let C=u.dmg*(1-xa(t.body)/100)*(.7+.3*ki[t.profile]);f.event===2&&t.events[2].studied&&(C*=.65),i.block&&t.stamina>=10?(t.stamina-=10,C*=.16,i.sound("block")):t.body&&i.wear("body"),i.injure(Math.round(C))}l.swing>=1&&(l.swing=0)}let I=l.swing?l.aim:Math.atan2(g-f.x,f.z-m);if(Math.hypot(g-f.x,m-f.z)<.35&&(d=0),l.hit>0&&(d=0),f.angle=I,d)for(let v of[0,1.15,-1.15]){let _=f.x+Math.sin(I+v)*d*e,C=f.z-Math.cos(I+v)*d*e;if(!i.collides(_,C,i.ground(f.x,f.z))){f.x=_,f.z=C;break}}if(x<24||f.event===0)for(let v of i.actors){let _=v.e;if(_===f||_.dead||Math.abs(_.x-f.x)>1.2||Math.abs(_.z-f.z)>1.2)continue;let C=us(f,_);if(C>=1.2)continue;let y=Math.min(e*1.3,(1.2-C)*.5),S=f.x+(C?(f.x-_.x)/C:1)*y,b=f.z+(C?(f.z-_.z)/C:0)*y;i.collides(S,b,i.ground(f.x,f.z))||(f.x=S,f.z=b)}c.position.set(f.x,i.ground(f.x,f.z),f.z),c.rotation.y=-I,c.rotation.x=l.hit>0?.16:0,c.visible&&c.userData.pose(t.time+T,Math.min(1,d/3),l.swing,!1,0)}}var rn=(i,e)=>Math.hypot(i.x-e.x,i.z-e.z),Sl=i=>String(Math.floor(i)).padStart(2,"0")+":"+String(Math.floor(i%1*60)).padStart(2,"0"),On=(i=0,e=0,t=0)=>new O(i,e,t);function ga(i){i.traverse(e=>{if(e.geometry?.dispose(),e.material)for(let t of[e.material].flat())t.dispose()})}var Ml=class{constructor(e,t){this.renderer=e,this.ui=t,this.scene=new Ki,this.cam=new At(58,innerWidth/innerHeight,.055,650),this.world=Hh(this.scene),this.build=Yh(this.scene,pt,this.world.obstacles),this.p=On(),this.forward=On(),this.keys=new Set,this.light=new er(16756060,0,9),this.scene.add(this.light);let n=new Uint8Array(4096*4);for(let s=0;s<4096;s++){let a=Math.hypot((s%64-31.5)/32,((s>>6)-31.5)/32);n.set([18,13,9,Math.round(164*Math.max(0,1-a)**1.4)],s*4)}let r=new bn(n,64,64);r.needsUpdate=!0,this.contact=new st(new wn(1.42,.97).rotateX(-Math.PI/2),new en({map:r,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2})),this.scene.add(this.contact),this.blockers=[],this.spatial=new Map;for(let s of this.world.obstacles){let a=s.r+.4;for(let o=Math.floor((s.x-a)/8);o<=Math.floor((s.x+a)/8);o++)for(let l=Math.floor((s.z-a)/8);l<=Math.floor((s.z+a)/8);l++){let c=o*512+l;this.spatial.has(c)||this.spatial.set(c,[]),this.spatial.get(c).push(s)}}this.dispose=ga,this.bolts=[]}place(e){return ns.find(t=>t.id===e)}sound(e){this.ui.audio.play(e)}note(e,t){this.ui.note(e,t)}float(e,t){this.ui.float(e,t)}xp(e,t){let n=$h(this.s,e,t);n&&this.note(n,4)}ground(e,t){return this.build.floor(e,t)}load(e){if(this.hero)for(let t of[this.hero,...this.actors.map(n=>n.mesh),...this.bolts.map(n=>n.mesh)])this.scene.remove(t),ga(t);this.bolts=[],this.cancel(),this.resetInput(),this.s=e;for(let t of["hand","body"])e[t]=e.bag.find(n=>n.equipped&&Oe[n.id].slot===t)||null;this.hero=as("player",e.look),this.scene.add(this.hero),this.equip(),this.build.load(e.buildings),this.p.set(e.x,this.ground(e.x,e.z),e.z),this.hero.position.copy(this.p),this.hero.rotation.y=-e.yaw,this.jump=this.roll=this.attack=this.delay=this.foot=this.impact=this.lastSave=this.lastPrompt=0,this.rollDir=On(),this.exhausted=!1,this.distance=4.5,this.temp=17,this.target=null,this.focus=null;for(let t of Object.keys(e.depleted))this.world.nodes[t]||delete e.depleted[t];this.world.nodes.forEach((t,n)=>t.mesh.visible=!(e.depleted[n]&&(e.depleted[n]>e.time||rn(this.p,t)<1.3)||this.build.covers(t))),ip(this),this.camera(),this.world.update(0,this.p,e.hour,e.weather,e.time),this.interactions()}snapshot(){return{...this.s,x:this.p.x,z:this.p.z,hand:null,body:null,buildings:this.build.save()}}equip(){this.hero.userData.equip(this.s.hand?.id||null,!!this.s.body),this.light.intensity=this.s.hand?.id==="torch"?16:0}wear(e="hand",t=1){let n=ep(this.s,e,t);n&&(this.equip(),this.note(Oe[n.id].name+" muss repariert werden."))}consume(e){if(!e)return;let t=Qh(this.s,e);t?this.note(t):(this.sound("click"),Oe[e.id].slot?this.equip():this.note(Oe[e.id].name+" verwendet"))}quick(e){let t=this.s,n=t.slots[e],r=t.bag.find(s=>s.id===n&&s.equipped)||t.bag.find(s=>s.id===n&&s.dur!==0);r?this.consume(r):this.note((Oe[n]?.name||"Gegenstand")+" fehlt \xB7 I f\xFCr Inventar")}resetInput(){this.keys.clear(),this.left=this.right=this.block=this.aim=!1,this.held=0}nearby(e,t){return this.spatial.get(Math.floor(e/8)*512+Math.floor(t/8))||[]}clearPath(e,t,n=1.05){let r=Math.max(1,Math.ceil(e.distanceTo(t)/.24));for(let s=1;s<=r;s++){let a=s/r,o=e.x+(t.x-e.x)*a,l=e.z+(t.z-e.z)*a,c=e.y+(t.y-e.y)*a+n;if(this.build.blocked(o,l,c)||pt(o,l)>c)return!1;for(let f of this.nearby(o,l))if(f.mesh?.visible!==!1&&(o-f.x)**2+(l-f.z)**2<f.r**2&&pt(f.x,f.z)+(f.high??.85)>c)return!1}return!0}collides(e,t,n){if(Math.abs(e)>135||Math.abs(t)>135||this.build.blocked(e,t,n))return!0;for(let r of this.nearby(e,t))if(!(Math.abs(e-r.x)>r.r+.28||r.mesh?.visible===!1)&&(e-r.x)**2+(t-r.z)**2<(r.r+.28)**2)return!0;return!1}obscured(e,t,n){for(let r of this.blockers)if((e-r.x)**2+(t-r.z)**2<(r.r+.1)**2&&n<pt(r.x,r.z)+(r.high??1))return!0;return this.build.blocked(e,t,n-.1)}camera(){let{s:e,p:t,cam:n}=this;this.forward.set(Math.sin(e.yaw),0,-Math.cos(e.yaw));let r=this.forward,s=this.aim?.72:.36,a=On(t.x-s*r.z,t.y+1.48,t.z+s*r.x),o=On(-r.x*Math.cos(e.pitch),Math.sin(e.pitch),-r.z*Math.cos(e.pitch)),l=this.aim?2.15:this.distance;this.blockers.length=0;for(let u of this.world.obstacles)Math.abs(t.x-u.x)<l+u.r+1&&Math.abs(t.z-u.z)<l+u.r+1&&u.mesh?.visible!==!1&&this.blockers.push(u);for(let u=.28;u<l;u+=.22){let h=a.x+o.x*u,p=a.z+o.z*u,x=a.y+o.y*u;if(pt(h,p)>x-.2||this.obscured(h,p,x)){l=Math.max(.22,u-.24);break}}this.arm=l,n.position.copy(a).addScaledVector(o,l),n.lookAt(a),n.fov=this.aim?42:58,n.aspect=innerWidth/innerHeight,n.updateProjectionMatrix(),n.updateMatrixWorld(),this.hero.visible=l>1.1,this.contact.position.copy(t),this.contact.position.y+=.043,this.contact.visible=!this.jump&&t.y>0&&this.hero.visible;let c=pt(t.x+.2,t.z)-pt(t.x-.2,t.z),f=pt(t.x,t.z+.2)-pt(t.x,t.z-.2);this.contact.quaternion.setFromUnitVectors(On(0,1,0),On(-c,.4,-f).normalize()),this.light.position.copy(t),this.light.position.y+=1.8}dodge(){this.s.stamina<22||this.roll||this.jump||this.attack||(this.rollDir.copy(this.direction()),this.rollDir.lengthSq()||this.rollDir.copy(this.forward),this.roll=.001,this.s.stamina-=22,this.sound("swing"))}leap(){this.s.stamina>=10&&!this.roll&&this.p.y<=this.ground(this.p.x,this.p.z)+.01&&(this.jump=6.2,this.s.stamina-=10)}direction(){let e=this.keys,t=this.forward,n=e.has("KeyW")-e.has("KeyS"),r=e.has("KeyD")-e.has("KeyA");return On(t.x*n-t.z*r,0,t.z*n+t.x*r).normalize()}move(e){let{p:t,s:n,keys:r}=this,s=this.roll?this.rollDir:this.direction();n.stamina<=2&&(this.exhausted=!0),n.stamina>25&&(this.exhausted=!1);let a=!this.exhausted&&(r.has("ShiftLeft")||r.has("ShiftRight"))&&n.stamina>2&&!this.block&&!this.aim,o=s.lengthSq()>0,l=this.roll?8:(this.block||this.aim?2:a?6.6:3.85)*(Fi(t.x,t.z)<0?.54:1);o&&a&&!this.roll?n.stamina=Math.max(0,n.stamina-Math.max(9,14-(_n(n.xp[7])-1))*e):!this.roll&&!this.attack&&!this.block&&(n.stamina=Math.min(100,n.stamina+e*(n.water<18?7:19)*(n.bless>0?1.4:1)));let c=t.x+s.x*l*e,f=t.z+s.z*l*e;!this.collides(c,t.z,t.y)&&this.ground(c,t.z)<t.y+.65&&(t.x=c),!this.collides(t.x,f,t.y)&&this.ground(t.x,f)<t.y+.65&&(t.z=f),this.jump-=17*e,t.y+=this.jump*e;let u=this.ground(t.x,t.z);t.y<=u&&(t.y=u,this.jump=0),o&&!this.jump&&(this.foot-=e)<=0&&(this.sound("step"),this.foot=a?.27:.4),this.hero.position.copy(t),this.attack||this.block||this.aim||this.buildType||this.left?this.hero.rotation.y=-n.yaw:o&&(this.hero.rotation.y=-Math.atan2(s.x,-s.z)),this.roll&&(this.roll+=e/.5)>=1&&(this.roll=0),this.hero.userData.pose(n.time,o?Math.min(1,l/6):0,this.attack,this.block||this.aim,this.roll)}strike(e=!1){if(this.buildType){this.placePart();return}if(this.roll||this.delay>0||this.block||this.attack)return;let t=this.s,n=e?23:10;if(t.stamina<n)return this.note("Zu ersch\xF6pft");let r=t.hand,s=Oe[r?.id],a=r?.id==="bow";if(a&&!fs(t.bag,t.bag.find(o=>o.id==="arrow")))return this.note("Keine Pfeile \xB7 Tab f\xFCr Handwerk");this.power=Math.round(ma(r)*(e?1.9:1)*(1+Math.min(.6,(_n(t.xp[0])-1)*.045))),this.reach=s?.reach||2.15,this.bow=a,this.duration=e?.85:.48,this.delay=this.duration+.08,this.attack=.001,t.stamina-=n,this.sound("swing"),r&&this.wear("hand",e?2:1)}combat(e){if(this.delay-=e,this.left&&(this.held+=e),this.attack){let t=this.attack;if(this.attack+=e/this.duration,t<.38&&this.attack>=.38)if(this.bow){let n=this.cam.getWorldDirection(On()),r=new st(new Sn(.035,.035,.76),new en({color:16768409}));r.position.copy(this.cam.position).addScaledVector(n,this.arm+.12),r.lookAt(r.position.clone().add(n)),this.scene.add(r),this.bolts.push({mesh:r,dir:n,power:this.power,life:1.15})}else for(let n of this.actors){if(n.e.dead||!Nn[n.e.type])continue;let r=On().subVectors(n.mesh.position,this.p);r.length()<this.reach+.4&&this.clearPath(this.p,n.mesh.position)&&(r.normalize().dot(this.forward)>.25||rn(n.e,this.p)<1)&&hf(this,n,this.power)}this.attack>=1&&(this.attack=0)}this.bolts=this.bolts.filter(t=>{let n=t.mesh.position,r=n.clone(),s=n.clone().addScaledVector(t.dir,38*e),a=new Qs(r,s),o=!this.clearPath(r,s,0);if(!o)for(let l of this.actors){if(l.e.dead||!Nn[l.e.type])continue;let c=l.mesh.position.clone();if(c.y+=l.e.type==="guardian"?1.5:.94,a.closestPointToPoint(c,!0,On()).distanceTo(c)<(l.e.type==="guardian"?1.55:.95)){hf(this,l,t.power),o=!0;break}}return n.copy(s),o||(t.life-=e)<=0||n.y<pt(n.x,n.z)||this.build.blocked(n.x,n.z,n.y)?(this.scene.remove(t.mesh),ga(t.mesh),!1):!0})}injure(e){this.s.hp=Math.max(0,this.s.hp-e),this.impact=.38,this.sound("hurt")}nearStation(e){return this.build.list.some(t=>t.type===e&&rn(t,this.p)<4.4)?!0:(e==="forge"||e==="bench")&&rn(this.p,this.place("village"))<10}survival(e){let t=this.s,n=ki[t.profile];t.time+=e,t.hour=(t.hour+e/45)%24,t.time>=t.nextWeather&&(t.weather=t.weather==="clear"?Math.random()<.54?"fog":"rain":"clear",t.nextWeather=t.time+80+Math.random()*65),this.temp=Math.round(13+9*Math.sin((t.hour-8)*Math.PI/12)-(t.weather==="rain"?7:0)-Math.max(0,this.p.y)*.25+(this.nearStation("fire")?13:0)+(t.hand?.id==="torch"?6:0)+(t.body?4:0)),t.bless=Math.max(0,t.bless-e),t.food=Math.max(0,t.food-n*e*(this.temp<5?.16:.092)),t.water=Math.max(0,t.water-n*e*.132),this.impact>0?this.impact-=e:t.hp>0&&t.food>15&&t.water>15&&this.temp>=4&&(t.hp=Math.min(100,t.hp+e*(t.bless>0?1.6:.31)));for(let[r,s]of Object.entries(t.depleted))if(t.time>=s){let a=this.world.nodes[r];rn(a,this.p)>1.3&&!this.build.covers(a)&&(a.mesh.visible=!0,delete t.depleted[r])}for(let r of ns)!t.found.includes(r.id)&&rn(this.p,r)<11&&(t.found.push(r.id),this.xp(7,25),this.note("Entdeckt \xB7 "+r.name),this.sound("event"));t.pin&&rn(t.pin,this.p)<3&&(t.pin=null,this.note("Wegpunkt erreicht"))}interactions(){let{p:e,build:t}=this,n=1/0;this.focus=null;let r=(a,o)=>{o<n&&(n=o,this.focus=a)};for(let a of this.actors)Ht[a.e.type]&&rn(e,a.e)<3.6&&r({npc:a.e.type,label:Ht[a.e.type].name+" \xB7 Sprechen"},rn(e,a.e)*.5);let s=t.near(e,this.forward);if(s){let a={chest:"Truhe \xF6ffnen",bed:"Rasten bis zum Morgen",fire:"Kochen",forge:"Schmieden",bench:"Herstellen",door:"T\xFCr bewegen"};r({b:s,label:a[s.type]||Xt[s.type].name,onlyRemove:!a[s.type]},a[s.type]?rn(e,s)*.54:4)}this.world.nodes.forEach((a,o)=>{if(!a.mesh.visible)return;let l=rn(a,e);if(l>3.1)return;let c=((a.x-e.x)*this.forward.x+(a.z-e.z)*this.forward.z)/(l||1);r({n:a,j:o,label:Oe[a.type].name+" sammeln \xB7 Q "+a.quality},l-c*1.45)}),Fi(e.x,e.z)<1.5&&r({n:{type:"water",quality:74},label:"Quellwasser sch\xF6pfen"},2.8)}gather(e,t){let n=this.s,r=e.type,s=n.hand?.id;if(["iron","copper"].includes(r)&&s!=="pick")return this.note("R\xFCste eine Spitzhacke aus \xB7 Tab");let a=r==="wood"?1:["stone","iron","copper"].includes(r)?2:4,o=a===1&&s==="axe"||a===2&&s==="pick",l=(r==="wood"?5:r==="stone"?4:r==="herb"?1:3)*(o?2:1)+Math.floor((_n(n.xp[a])-1)/3);nn(n.bag,r,l,Math.round(e.quality)),o&&this.wear(),r!=="water"&&(n.depleted[t]=n.time+85,e.mesh.visible=!1),this.xp(a,r==="water"?2:12),this.sound("gather"),this.note("+"+l+" "+Oe[r].name+" \xB7 Qualit\xE4t "+e.quality)}interact(){this.interactions();let e=this.focus;if(!e)return this.note("N\xE4her an einen Fundort oder eine Person gehen");if(e.n&&this.gather(e.n,e.j),e.npc&&(this.ui.npc=e.npc,this.ui.show("talk")),e.b){let t=e.b;if(t.type==="door"){if(t.open&&Math.abs(t.rot%2?this.p.x-t.x:this.p.z-t.z)<.39&&rn(t,this.p)<1.2)return this.note("Zum Schlie\xDFen einen Schritt zur\xFCcktreten");this.build.toggle(t)}t.type==="chest"&&(this.ui.chest=t,this.ui.show("chest")),["bench","fire","forge"].includes(t.type)&&this.ui.show("craft"),t.type==="bed"&&(this.s.bed={x:t.x,z:t.z},this.s.hour=7,this.s.hp=this.s.stamina=100,this.note("Ausgeruht \xB7 R\xFCckkehrpunkt gesetzt"))}this.interactions()}cancel(){this.buildType=null,this.build.cancel()}preview(){let e=this.buildType;e&&(this.plan=this.build.preview(e,this.p,this.forward,cs(this.s.bag,Xt[e].cost)?"":"Material fehlt"))}placePart(){if(this.preview(),!this.plan.valid)return this.note(this.plan.reason||"Hier ist kein Platz");let e=this.build.place();e&&(e.materials=Object.fromEntries(Object.keys(Xt[e.type].cost).map(t=>[t,this.s.bag.find(n=>n.id===t).q])),this.world.nodes.forEach(t=>{t.mesh.visible&&this.build.covers(t)&&(t.mesh.visible=!1)}),ur(this.s.bag,Xt[this.buildType].cost),this.xp(6,15),this.sound("gather"),this.note(Xt[this.buildType].name+" errichtet"))}dismantle(){let e=this.build.near(this.p,this.forward,this.buildType);if(!e)return this.note("Kein Bauteil in Reichweite");if(e.storage?.length)return this.note("Truhe zuerst leeren");if(this.build.remove(e)===!1||this.build.list.includes(e))return this.note(this.build.reason||"Zuerst verbundene Teile entfernen");e.type==="bed"&&this.s.bed&&rn(e,this.s.bed)<.1&&(this.s.bed=null),this.world.nodes.forEach((n,r)=>{!n.mesh.visible&&!this.s.depleted[r]&&!this.build.covers(n)&&(n.mesh.visible=!0)});let t=Math.min(.95,.6+.05*(_n(this.s.xp[6])-1));for(let[n,r]of Object.entries(Xt[e.type].cost)){let s=e.materials?.[n];nn(this.s.bag,n,Math.max(1,Math.floor(r*t)),Number.isFinite(s)?Math.max(1,Math.min(100,s)):50)}this.note(Xt[e.type].name+" abgebaut"),this.sound("gather")}respawn(){let e=this.s,t=e.bed||{x:0,z:0};if(this.p.set(t.x,this.ground(t.x,t.z),t.z),this.collides(this.p.x,this.p.z,this.p.y))e:for(let n=1;n<40;n++)for(let r=0;r<20;r++){let s=t.x+n*Math.sin(r*Math.PI/10),a=t.z+n*Math.cos(r*Math.PI/10),o=this.ground(s,a);if(!this.collides(s,a,o)){this.p.set(s,o,a);break e}}e.hp=e.stamina=100,e.food=e.water=65,this.jump=this.roll=this.attack=0,this.cancel(),this.camera()}update(e){this.aim=this.right&&this.s.hand?.id==="bow",this.block=this.right&&!this.aim&&!this.roll&&!this.attack&&this.s.stamina>3,this.survival(e),this.forward.set(Math.sin(this.s.yaw),0,-Math.cos(this.s.yaw)),this.move(e),this.camera(),this.combat(e),sp(this,e),this.world.update(e,this.p,this.s.hour,this.s.weather,this.s.time),this.build.update(e,this.p,this.cam),this.preview(),(this.lastPrompt-=e)<=0&&(this.interactions(),this.lastPrompt=.12),(this.lastSave+=e)>25&&(this.ui.save(!1),this.lastSave=0)}render(){this.renderer.render(this.scene,this.cam)}};var bl=class{constructor(){this.volume=.48}start(){if(!this.ctx){let e=this.ctx=new AudioContext;this.bus=e.createGain(),this.bus.connect(e.destination),this.bus.gain.value=this.volume;let t=e.createBuffer(1,e.sampleRate*5,e.sampleRate),n=t.getChannelData(0);for(let s=0;s<n.length;s++)n[s]=Math.random()*2-1;this.buf=t;let r=e.createBufferSource();r.buffer=t,r.loop=!0,this.filter=e.createBiquadFilter(),this.filter.frequency.value=350,this.filter.Q.value=.3,this.wind=e.createGain(),this.wind.gain.value=.18,r.connect(this.filter).connect(this.wind).connect(this.bus),r.start(),this.next=0}this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}set(e){this.volume=e,this.bus&&(this.bus.gain.value=e)}tone(e,t,n,r,s=0,a="sine"){if(!this.ctx||!this.volume)return;let o=this.ctx,l=o.currentTime+s,c=o.createGain(),f;if(a==="noise"){f=o.createBufferSource(),f.buffer=this.buf;let u=o.createBiquadFilter();u.frequency.value=e,f.connect(u).connect(c)}else f=o.createOscillator(),f.type=a,f.frequency.value=e,f.frequency.exponentialRampToValueAtTime(t,l+n),f.connect(c);c.connect(this.bus),c.gain.setValueAtTime(0,l),c.gain.linearRampToValueAtTime(r,l+Math.min(n*.2,.04)),c.gain.exponentialRampToValueAtTime(1e-4,l+n),f.start(l),f.stop(l+n+.01)}ambient(e){if(!this.ctx)return;let t=this.ctx.currentTime,n=e.weather==="rain";if(this.filter.frequency.value=(n?5900:370)+90*Math.sin(t*.5),this.wind.gain.value=n?.14:.24+Math.sin(t*.7)*.07,t>this.next)if(this.next=t+4+Math.random()*9,!n&&e.hour>5&&e.hour<20)for(let r=0;r<3;r++)this.tone(1840+r*100,3100,.18,.025,r*.25);else this.tone(146,138,3,.04)}play(e){e==="click"&&this.tone(530,250,.13,.09),e==="event"&&[196,294,392].forEach((t,n)=>this.tone(t,t,1.8,.11,.24*n)),e==="gather"&&(this.tone(232,122,.24,.21),this.tone(850,850,.24,.28,0,"noise")),e==="step"&&this.tone(460,460,.19,.27,0,"noise"),e==="swing"&&this.tone(1100,1100,.29,.26,0,"noise"),e==="block"&&this.tone(966,810,.46,.21,0,"triangle"),(e==="hit"||e==="hurt")&&(this.tone(157,40,.35,.32,0,"triangle"),this.tone(2200,80,.22,.33,0,"noise"))}};var ds="frontier-saga-0.1";function dr(i=ds){try{return JSON.parse(localStorage.getItem(i))}catch{return null}}function wl(i,e=ds){try{return localStorage.setItem(e,JSON.stringify(i)),!0}catch{return!1}}function ap(i){let e=document.createElement("a");e.href=URL.createObjectURL(new Blob([JSON.stringify(i)],{type:"application/json"})),e.download="Frontier-"+i.name.replace(/[^a-zA-Z0-9äöüÄÖÜß-]/g,"_")+".json",e.click(),setTimeout(()=>URL.revokeObjectURL(e.href),2e3)}function pf(i){let e=l=>{if(!l)throw Error("Ung\xFCltiger Spielstand oder falsche Version.")},t=(l,c=0,f=1e9)=>Number.isFinite(l)&&l>=c&&l<=f,n=l=>t(l?.x,-135,135)&&t(l.z,-135,135),r=(l,c)=>typeof c=="string"&&Object.hasOwn(l,c),s=l=>l===void 0||typeof l=="boolean",a=(l,c)=>Array.isArray(l)&&l.length<=c;e(i?.version===1&&typeof i.name=="string"&&i.name.length<=24&&r(ki,i.profile)),e(n(i)&&t(i.time)&&t(i.hour,0,24)&&t(i.nextWeather)&&t(i.bless)&&t(i.coins)&&t(i.yaw,-1e9)&&t(i.pitch,-1,1.5)),e(["hp","food","water","stamina"].every(l=>t(i[l],0,100))&&["clear","rain","fog"].includes(i.weather)),e(["m","f"].includes(i.look.body)&&["short","long","knot","bald"].includes(i.look.style)&&["skin","hair","cloth"].every(l=>/^#[0-9a-f]{6}$/i.test(i.look[l]))),e(a(i.slots,8)&&i.slots.length===8&&i.slots.every(l=>r(Oe,l))),e(a(i.xp,8)&&i.xp.length===8&&i.xp.every(l=>t(l))&&a(i.found,16)&&i.found.every(l=>typeof l=="string")),e((!i.pin||n(i.pin))&&(!i.bed||n(i.bed))),e(i.quests&&typeof i.quests=="object"&&Object.entries(i.quests).every(([l,c])=>Object.hasOwn(Ht,l)&&[1,2].includes(c))),e(i.depleted&&typeof i.depleted=="object"&&Object.entries(i.depleted).every(([l,c])=>/^\d+$/.test(l)&&t(c)));let o=l=>{let c=new Set;return a(l,5e3)&&l.every(f=>{if(!r(Oe,f.id)||!Number.isInteger(f.n)||!t(f.n,1)||!t(f.q,0,100)||!s(f.equipped))return!1;let u=Oe[f.id];if(!u.dur)return!f.equipped&&f.max===void 0&&f.dur===void 0;if(f.equipped){if(c.has(u.slot)||!f.dur||l!==i.bag)return!1;c.add(u.slot)}return f.n===1&&t(f.max,1,1e3)&&t(f.dur,0,f.max)})};return e(o(i.bag)&&a(i.buildings,4e3)&&i.buildings.every(l=>n(l)&&t(l.y,-10,150)&&Number.isInteger(l.rot)&&t(l.rot,0,3)&&r(Xt,l.type)&&s(l.open)&&(l.scale===void 0||t(l.scale,.1,2))&&(l.type!=="chest"||o(l.storage)))),e(a(i.events,3)&&i.events.length===3&&i.events.every(l=>s(l.active)&&t(l.next)&&t(l.wins)&&(!l.active||t(l.end)))),e(a(i.entities,64)&&i.entities.length>0&&i.entities.every(l=>n(l)&&t(l.hx,-150,150)&&t(l.hz,-150,150)&&t(l.hp)&&t(l.dead)&&Number.isInteger(l.event)&&t(l.event,-1,2)&&(r(Ht,l.type)&&!l.dead&&l.event===-1||r(Nn,l.type)))),i}var mf=[["path",{d:"M7 10H6a4 4 0 0 1-4-4 1 1 0 0 1 1-1h4"}],["path",{d:"M7 5a1 1 0 0 1 1-1h13a1 1 0 0 1 1 1 7 7 0 0 1-7 7H8a1 1 0 0 1-1-1z"}],["path",{d:"M9 12v5"}],["path",{d:"M15 12v5"}],["path",{d:"M5 20a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3 1 1 0 0 1-1 1H6a1 1 0 0 1-1-1"}]];var xf=[["path",{d:"m12 19-7-7 7-7"}],["path",{d:"M19 12H5"}]];var gf=[["path",{d:"M7 7h10v10"}],["path",{d:"M7 17 17 7"}]];var _f=[["path",{d:"m14 12-8.381 8.38a1 1 0 0 1-3.001-3L11 9"}],["path",{d:"M15 15.5a.5.5 0 0 0 .5.5A6.5 6.5 0 0 0 22 9.5a.5.5 0 0 0-.5-.5h-1.672a2 2 0 0 1-1.414-.586l-5.062-5.062a1.205 1.205 0 0 0-1.704 0L9.352 5.648a1.205 1.205 0 0 0 0 1.704l5.062 5.062A2 2 0 0 1 15 13.828z"}]];var vf=[["path",{d:"M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"}],["path",{d:"M8 10h8"}],["path",{d:"M8 18h8"}],["path",{d:"M8 22v-6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v6"}],["path",{d:"M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"}]];var yf=[["path",{d:"M2 4v16"}],["path",{d:"M2 8h18a2 2 0 0 1 2 2v10"}],["path",{d:"M2 17h20"}],["path",{d:"M6 8v9"}]];var Mf=[["path",{d:"M16.4 13.7A6.5 6.5 0 1 0 6.28 6.6c-1.1 3.13-.78 3.9-3.18 6.08A3 3 0 0 0 5 18c4 0 8.4-1.8 11.4-4.3"}],["path",{d:"m18.5 6 1.754 3.5a6.48 6.48 0 0 1-1.854 8.2C15.4 20.2 11 22 7 22a3 3 0 0 1-2.68-1.66L2.4 16.5"}],["circle",{cx:"12.5",cy:"8.5",r:"2.5"}]];var Sf=[["path",{d:"M12 5v16"}],["path",{d:"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z"}]];var bf=[["path",{d:"M17 3h4v4"}],["path",{d:"M18.575 11.082a13 13 0 0 1 1.048 9.027 1.17 1.17 0 0 1-1.914.597L14 17"}],["path",{d:"M7 10 3.29 6.29a1.17 1.17 0 0 1 .6-1.91 13 13 0 0 1 9.03 1.05"}],["path",{d:"M7 14a1.7 1.7 0 0 0-1.207.5l-2.646 2.646A.5.5 0 0 0 3.5 18H5a1 1 0 0 1 1 1v1.5a.5.5 0 0 0 .854.354L9.5 18.207A1.7 1.7 0 0 0 10 17v-2a1 1 0 0 0-1-1z"}],["path",{d:"M9.707 14.293 21 3"}]];var wf=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{d:"m3.3 7 8.7 5 8.7-5"}],["path",{d:"M12 22V12"}]];var Tf=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M12 9v6"}],["path",{d:"M16 15v6"}],["path",{d:"M16 3v6"}],["path",{d:"M3 15h18"}],["path",{d:"M3 9h18"}],["path",{d:"M8 15v6"}],["path",{d:"M8 3v6"}]];var Af=[["path",{d:"M10 5V3"}],["path",{d:"M14 5V3"}],["path",{d:"M15 21v-3a3 3 0 0 0-6 0v3"}],["path",{d:"M18 3v8"}],["path",{d:"M18 5H6"}],["path",{d:"M22 11H2"}],["path",{d:"M22 9v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9"}],["path",{d:"M6 3v8"}]];var Tl=[["path",{d:"M5 21v-6"}],["path",{d:"M12 21V3"}],["path",{d:"M19 21V9"}]];var Ef=[["path",{d:"M20 6 9 17l-5-5"}]];var Cf=[["path",{d:"M2 17a5 5 0 0 0 10 0c0-2.76-2.5-5-5-3-2.5-2-5 .24-5 3"}],["path",{d:"M12 17a5 5 0 0 0 10 0c0-2.76-2.5-5-5-3-2.5-2-5 .24-5 3"}],["path",{d:"M7 14c3.22-2.91 4.29-8.75 5-12 1.66 2.38 4.94 9 5 12"}],["path",{d:"M22 9c-4.29 0-7.14-2.33-10-7 5.71 0 10 4.67 10 7"}]];var Rf=[["path",{d:"m15 18-6-6 6-6"}]];var Pf=[["path",{d:"m9 18 6-6-6-6"}]];var If=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 6v6l4 2"}]];var Lf=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M16 17H7"}],["path",{d:"M17 21H9"}]];var Df=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M16 14v6"}],["path",{d:"M8 14v6"}],["path",{d:"M12 16v6"}]];var Uf=[["path",{d:"M13.744 17.736a6 6 0 1 1-7.48-7.48"}],["path",{d:"M15 6h1v4"}],["path",{d:"m6.134 14.768.866-.5 2 3.464"}],["circle",{cx:"16",cy:"8",r:"6"}]];var Ff=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"}]];var Al=[["path",{d:"M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41L13.7 2.71a2.41 2.41 0 0 0-3.41 0Z"}]];var Bf=[["path",{d:"M10 21H2"}],["path",{d:"M10 3H7a2 2 0 0 0-2 2v16"}],["path",{d:"M14 12h.01"}],["path",{d:"M19 21V5a2 2 0 0 0-1.675-1.974l-6.163-1.013A1 1 0 0 0 10 3v18a1 1 0 0 0 1.124.992z"}],["path",{d:"M22 21h-3"}]];var Nf=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];var Of=[["path",{d:"M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5S5 13 5 15a7 7 0 0 0 7 7"}]];var kf=[["path",{d:"M15.4 15.63a7.875 6 135 1 1 6.23-6.23 4.5 3.43 135 0 0-6.23 6.23"}],["path",{d:"m8.29 12.71-2.6 2.6a2.5 2.5 0 1 0-1.65 4.65A2.5 2.5 0 1 0 8.7 18.3l2.59-2.59"}]];var zf=[["path",{d:"M4 3 2 5v15c0 .6.4 1 1 1h2c.6 0 1-.4 1-1V5Z"}],["path",{d:"M6 8h4"}],["path",{d:"M6 18h4"}],["path",{d:"m12 3-2 2v15c0 .6.4 1 1 1h2c.6 0 1-.4 1-1V5Z"}],["path",{d:"M14 8h4"}],["path",{d:"M14 18h4"}],["path",{d:"m20 3-2 2v15c0 .6.4 1 1 1h2c.6 0 1-.4 1-1V5Z"}]];var Hf=[["path",{d:"M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528"}]];var Vf=[["path",{d:"M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4"}]];var Gf=[["path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"}]];var Wf=[["path",{d:"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0"}],["path",{d:"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0"}],["path",{d:"M16 17h4"}],["path",{d:"M4 13h4"}]];var qf=[["path",{d:"M10.5 3 8 9l4 13 4-13-2.5-6"}],["path",{d:"M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z"}],["path",{d:"M2 9h20"}]];var El=[["path",{d:"M12 3v18"}],["path",{d:"M3 12h18"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}]];var Xf=[["path",{d:"m15 12-9.373 9.373a1 1 0 0 1-3.001-3L12 9"}],["path",{d:"m18 15 4-4"}],["path",{d:"m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172v-.344a2 2 0 0 0-.586-1.414l-1.657-1.657A6 6 0 0 0 12.516 3H9l1.243 1.243A6 6 0 0 1 12 8.485V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5"}]];var Yf=[["path",{d:"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"}]];var Cl=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}]];var Zf=[["path",{d:"M10 18v-7"}],["path",{d:"M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z"}],["path",{d:"M14 18v-7"}],["path",{d:"M18 18v-7"}],["path",{d:"M3 22h18"}],["path",{d:"M6 18v-7"}]];var Rl=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]];var Jf=[["path",{d:"M11 20a10 10 0 0 0 10-10 25.9 25.9 0 0 0-1.04-7.281 1 1 0 0 0-1.755-.325C15.833 5.5 13 5.5 9.8 6.1A7 7 0 0 0 11 20"}],["path",{d:"M2 21a5 5 0 0 1 2.911-4.544C7.613 15.212 8.351 15.24 11 13"}]];var Kf=[["path",{d:"M3 5h1"}],["path",{d:"M3 12h1"}],["path",{d:"M3 19h1"}],["path",{d:"M8 5h1"}],["path",{d:"M8 12h1"}],["path",{d:"M8 19h1"}],["path",{d:"M13 5h8"}],["path",{d:"M13 12h8"}],["path",{d:"M13 19h8"}]];var $f=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]];var jf=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];var Qf=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]];var eu=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];var tu=[["path",{d:"M9.895 2.553a1 1 0 0 0-1.777-.021l-.061.135-6 17A1 1 0 0 0 3 21h18a1 1 0 0 0 .942-1.336l-5-14a1 1 0 0 0-1.717-.296l-1.208 1.993a1 1 0 0 1-1.752-.067z"}]];var nu=[["path",{d:"M13.97 15.76a3 3 0 0 1 1.8-1.8l5.71-2.08a1 1 0 0 0-.1-1.8l-17-7a1 1 0 0 0-1.3 1.3l7 17a1 1 0 0 0 1.86-.04z"}]];var iu=[["path",{d:"M13 5h6v6"}],["path",{d:"M19 5 5 19"}]];var ru=[["path",{d:"M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z"}]];var su=[["path",{d:"m14 13-8.381 8.38a1 1 0 0 1-3.001-3L11 9.999"}],["path",{d:"M15.973 4.027A13 13 0 0 0 5.902 2.373c-1.398.342-1.092 2.158.277 2.601a19.9 19.9 0 0 1 5.822 3.024"}],["path",{d:"M16.001 11.999a19.9 19.9 0 0 1 3.024 5.824c.444 1.369 2.26 1.676 2.603.278A13 13 0 0 0 20 8.069"}],["path",{d:"M18.352 3.352a1.205 1.205 0 0 0-1.704 0l-5.296 5.296a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l5.296-5.296a1.205 1.205 0 0 0 0-1.704z"}]];var au=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];var ou=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];var lu=[["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2"}],["path",{d:"M12 9v11"}],["path",{d:"M2 9h13a2 2 0 0 1 2 2v9"}]];var cu=[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7"}]];var fu=[["path",{d:"M15 12h-5"}],["path",{d:"M15 8h-5"}],["path",{d:"M19 17V5a2 2 0 0 0-2-2H4"}],["path",{d:"M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3"}]];var uu=[["path",{d:"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"}],["circle",{cx:"12",cy:"12",r:"3"}]];var du=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}]];var hu=[["path",{d:"m12.5 17-.5-1-.5 1z"}],["path",{d:"M15 22a1 1 0 0 0 1-1v-1a2 2 0 0 0 1.56-3.25 8 8 0 1 0-11.12 0A2 2 0 0 0 8 20v1a1 1 0 0 0 1 1z"}],["circle",{cx:"15",cy:"12",r:"1"}],["circle",{cx:"9",cy:"12",r:"1"}]];var pu=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];var mu=[["path",{d:"m11 19-6-6"}],["path",{d:"m5 21-2-2"}],["path",{d:"m8 16-4 4"}],["path",{d:"M9.5 17.5 20.414 6.586A2 2 0 0 0 21 5.172V3h-2.172a2 2 0 0 0-1.414.586L6.5 14.5"}]];var xu=[["path",{d:"m13 19 6-6"}],["path",{d:"M14.5 17.5 3.586 6.586A2 2 0 0 1 3 5.172V3h2.172a2 2 0 0 1 1.414.586L17.5 14.5"}],["path",{d:"m14.828 6.172 2.586-2.586A2 2 0 0 1 18.828 3H21v2.172a2 2 0 0 1-.586 1.414l-2.586 2.586"}],["path",{d:"m16 16 4 4"}],["path",{d:"m19 21 2-2"}],["path",{d:"m5 14 4 4"}],["path",{d:"m5 21-2-2"}],["path",{d:"M7.5 16.5 4 20"}]];var gu=[["path",{d:"M3.5 21 14 3"}],["path",{d:"M20.5 21 10 3"}],["path",{d:"M15.5 21 12 15l-3.5 6"}],["path",{d:"M2 21h20"}]];var _u=[["path",{d:"M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0"}]];var vu=[["path",{d:"m17 14 3 3.3a1 1 0 0 1-.7 1.7H4.7a1 1 0 0 1-.7-1.7L7 14h-.3a1 1 0 0 1-.7-1.7L9 9h-.2A1 1 0 0 1 8 7.3L12 3l4 4.3a1 1 0 0 1-.8 1.7H15l3 3.3a1 1 0 0 1-.7 1.7z"}],["path",{d:"M12 22v-3"}]];var yu=[["path",{d:"M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0"}],["path",{d:"M7 16v6"}],["path",{d:"M13 19v3"}],["path",{d:"M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5"}]];var Mu=[["path",{d:"M13.73 4a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"}]];var Su=[["path",{d:"M12 3v12"}],["path",{d:"m17 8-5-5-5 5"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}]];var bu=[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"}],["circle",{cx:"12",cy:"7",r:"4"}]];var wu=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];var Tu=[["path",{d:"M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z"}],["path",{d:"m16.5 14.5 5-5"}],["path",{d:"m16.5 9.5 5 5"}]];var Pl=[["path",{d:"M2 12q2.5 2 5 0t5 0 5 0 5 0"}],["path",{d:"M2 19q2.5 2 5 0t5 0 5 0 5 0"}],["path",{d:"M2 5q2.5 2 5 0t5 0 5 0 5 0"}]];var Au=[["path",{d:"M2 22 16 8"}],["path",{d:"M3.47 12.53 5 11l1.53 1.53a3.5 3.5 0 0 1 0 4.94L5 19l-1.53-1.53a3.5 3.5 0 0 1 0-4.94"}],["path",{d:"M7.47 8.53 9 7l1.53 1.53a3.5 3.5 0 0 1 0 4.94L9 15l-1.53-1.53a3.5 3.5 0 0 1 0-4.94"}],["path",{d:"M11.47 4.53 13 3l1.53 1.53a3.5 3.5 0 0 1 0 4.94L13 11l-1.53-1.53a3.5 3.5 0 0 1 0-4.94"}],["path",{d:"M20 2h2v2a4 4 0 0 1-4 4h-2V6a4 4 0 0 1 4-4"}],["path",{d:"M11.47 17.47 13 19l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L5 19l1.53-1.53a3.5 3.5 0 0 1 4.94 0"}],["path",{d:"M15.47 13.47 17 15l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L9 15l1.53-1.53a3.5 3.5 0 0 1 4.94 0"}],["path",{d:"M19.47 9.47 21 11l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L13 11l1.53-1.53a3.5 3.5 0 0 1 4.94 0"}]];var Eu=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];var Cu=[["path",{d:"M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z"}]];var I_={Logs:Kf,Mountain:tu,Wheat:Au,Leaf:Jf,Anvil:mf,Gem:qf,Proportions:lu,Beef:Mf,Cherry:Cf,Droplet:Of,Drumstick:kf,Diamond:Al,Axe:_f,Pickaxe:su,MoveUpRight:iu,BowArrow:bf,ArrowUpRight:gf,Sword:mu,Shield:du,Flame:Vf,Compass:Ff,Swords:xu,Settings:uu,BookOpen:Sf,Volume2:wu,VolumeX:Tu,Maximize:jf,Minimize:Qf,FolderOpen:Gf,ScrollText:fu,Save:cu,Play:au,ArrowLeft:xf,X:Eu,Map:$f,Backpack:vf,Hammer:Xf,House:Cl,User:bu,ChartNoAxesColumn:Tl,Footprints:Wf,Heart:Yf,Zap:Cu,Thermometer:_u,Clock:If,CloudRain:Df,Sun:pu,Moon:eu,CloudFog:Lf,Coins:Uf,Plus:ou,ChevronRight:Pf,ChevronLeft:Rf,Download:Nf,Upload:Su,Skull:hu,Castle:Af,Trees:yu,Tent:gu,Landmark:Zf,Waves:Pl,Flag:Hf,Bed:yf,Box:wf,DoorOpen:Bf,BrickWall:Tf,Fence:zf,Grid2x2:El,Triangle:Mu,Layers:Rl,TreePine:vu,Check:Ef,Navigation:ru,MousePointer2:nu},Cn=i=>document.getElementById(i);function bt(i,e=20){return'<svg aria-hidden="true" width="'+e+'" height="'+e+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">'+(I_[i]||Al).map(([t,n])=>"<"+t+" "+Object.entries(n).map(([r,s])=>r+'="'+s+'"').join(" ")+"/>").join("")+"</svg>"}var _a=i=>String(i).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;"),Ye=(i,e,t="",n="",r=!1)=>'<button data-act="'+i+'" class="'+n+'" '+(r?"disabled":"")+">"+(t?bt(t):"")+e+"</button>",hs=(i,e,t)=>'<button class="round" title="'+e+'" aria-label="'+e+'" data-act="'+i+'">'+bt(t)+"</button>",L_='<svg class="mark" viewBox="0 0 300 48" fill="none" stroke="currentColor"><path d="M0 29H112L135 8 150 24 165 8 188 29H300M90 33H116L137 14M210 33H184L163 14M112 29H126L150 2 174 29H188M131 23L150 44 169 23"/><path fill="currentColor" d="M150 11L157 24 150 37 143 24Z M93 29l4 -3 4 3 -4 3Z M199 29l4 -3 4 3 -4 3Z"/></svg>';function lp(i,e){return'<section id="title"><header>'+L_+"<h1>Frontier</h1><h2>Exiles &amp; Saga</h2><i>The old world has fallen. Your story begins.</i></header><nav>"+(i?Ye("load","Fortsetzen","Play","prime"):"")+Ye("new","Neues Spiel","Swords",i?"":"prime")+Ye("saves","Spiel laden","FolderOpen")+Ye("settings","Einstellungen","Settings")+Ye("help","Steuerung","BookOpen")+"</nav></section><footer><span>Playable Browser Prototype \u2013 Version 0.1</span><div>"+hs("sound",e?"Ton ausschalten":"Ton einschalten",e?"Volume2":"VolumeX")+hs("full","Vollbild",document.fullscreenElement?"Minimize":"Maximize")+"</div></footer>"}var D_=[["W A S D","Bewegen"],["Maus","Umsehen"],["Umschalt","Sprinten"],["Leertaste","Springen"],["Strg","Ausweichen"],["E","Sammeln / Interagieren"],["Linksklick","Angreifen / Platzieren"],["Links halten, l\xF6sen","Schwerer Angriff"],["Rechts halten","Blocken / Bogen zielen"],["1 \u2013 8","Schnellzugriff"],["I","Inventar"],["C","Charakter"],["K","Fertigkeiten"],["Tab","Handwerk"],["B","Bauen"],["R / X","Drehen / Abbauen"],["M","Karte und Ereignisse"],["Esc","Zur\xFCck / Pause"]],va={bag:["Inventar","Backpack","I"],character:["Charakter","User","C"],skills:["Fertigkeiten","ChartNoAxesColumn","K"],craft:["Handwerk","Hammer","Tab"],build:["Bauen","House","B"],map:["Karte","Map","M"]};function cp(i){return'<div class="controls">'+D_.map(([e,t])=>"<div><kbd>"+e+"</kbd>"+t+"</div>").join("")+"</div><p>Holz, Stein und Fasern findest du direkt am Weg. Sammle mit E, fertige ein Beil mit Tab und setze auf der Karte ein Ziel. Mit dem Mausrad \xE4nderst du die Kameradistanz.</p>"+Ye("back",i?"Welt betreten":"Zur\xFCck",i?"Compass":"ArrowLeft","prime")}var U_=(i,e)=>Object.entries(e).map(([t,n])=>'<span class="'+(vi(i.bag,t)<n?"bad":"")+'">'+Oe[t].name+" "+vi(i.bag,t)+"/"+n+"</span>").join(" \xB7 "),F_={foundation:"Layers",wall:"BrickWall",frame:"Fence",door:"DoorOpen",window:"Grid2x2",roof:"Triangle",stairs:"ChartNoAxesColumn",fire:"Flame",bench:"Hammer",forge:"Anvil",chest:"Box",bed:"Bed"},B_=["Mehr Schaden","Mehr Holz","Mehr Stein und Erz","Mehr Jagdbeute","Mehr Pflanzenertrag","H\xF6here Qualit\xE4t","Mehr Material beim Abbau","Geringere Sprintkosten"],Ft=(i,e)=>'<div class="stat"><span>'+i+"</span><strong>"+e+"</strong></div>",Dl=(i,e="")=>'<div class="meter '+e+'"><b style="width:'+Math.min(100,i)+'%"></b></div>',fp=i=>'<div class="cash">'+bt("Coins")+i.coins+" Silber</div>",Pu=i=>({wood:1,stone:1});function up(i){let e=i.g.s,t=e.bag[i.selection],n=Oe[t?.id],r="<p>W\xE4hle einen Gegenstand.</p>";if(t){let s=n.slot?t.equipped?"Ablegen":"Ausr\xFCsten":n.food||n.heal||n.drink?"Verwenden":"";r='<div class="emblem">'+bt(n.icon,46)+"</div><h3>"+n.name+"</h3><p>"+n.desc+"</p>"+Ft("Qualit\xE4t",t.q+" / 100")+Ft("Verkaufswert",Ul(t)+" Silber")+(n.damage?Ft("Schaden",ma(t))+Ft("Reichweite",n.reach+" m"):"")+(n.slot==="body"?Ft("Schutz",xa(t)+" %"):"")+(n.dur?Ft("Haltbarkeit",t.dur+" / "+t.max):"")+(s?Ye("use",s,"Check","prime",t.dur===0):"")+(n.dur&&t.dur<t.max?Ye("repair","Reparieren \xB7 1 Holz, 1 Stein","Hammer","",!cs(e.bag,Pu(t))):"")+(n.dur&&t.q<100?Ye("upgrade","Veredeln \xB7 1 Herzsplitter","Gem","",!vi(e.bag,"relic")):"")+(s?'<label>Schnellzugriff<select id="slot"><option value="">Platz w\xE4hlen</option>'+e.slots.map((a,o)=>'<option value="'+o+'" '+(t.id===a?"selected":"")+">"+(o+1)+" \xB7 "+Oe[a].name+"</option>").join("")+"</select></label>":"")}return'<div class="split"><div>'+fp(e)+'<div class="grid">'+e.bag.map((s,a)=>'<button data-act="select:'+a+'" class="'+(t===s?"active ":"")+(s.equipped?"equipped":"")+'">'+bt(Oe[s.id].icon,28)+"<span>"+Oe[s.id].name+"</span><small>"+s.n+" \xD7 &nbsp; Q "+s.q+"</small></button>").join("")+"</div></div><aside>"+r+"</aside></div>"}function dp(i){return'<div class="split"><div><h3>'+_a(i.name)+"</h3><p>Grenzg\xE4nger \xB7 "+i.profile+"</p>"+Ft("Gesundheit",Math.ceil(i.hp))+Ft("Ausdauer",Math.ceil(i.stamina))+Ft("S\xE4ttigung",Math.ceil(i.food))+Ft("Wasser",Math.ceil(i.water))+Ft("Orte entdeckt",i.found.length+" / "+ns.length)+Ft("Ereignisse gemeistert",i.events.reduce((e,t)=>e+t.wins,0))+"</div><aside><h3>Ausr\xFCstung</h3>"+Ft("Hand",Oe[i.hand?.id]?.name||"F\xE4uste")+Ft("K\xF6rper",i.body?"Lederr\xFCstung":"Leinenkleidung")+Ft("Schaden",ma(i.hand))+Ft("Schutz",xa(i.body)+" %")+Ye("bag","Inventar","Backpack")+"</aside></div><h3>Auftr\xE4ge</h3>"+Object.entries(i.quests).map(([e,t])=>Ft(Ht[e].name,t===2?"Erledigt":Ht[e].amount+" \xD7 "+Oe[Ht[e].want].name)).join("")+(Object.keys(i.quests).length?"":"<p>Sprich mit den Menschen in Grenzwacht.</p>")}var hp=i=>'<p>Du lernst durch \xDCbung. Alle 50 Erfahrungspunkte steigst du eine Stufe auf.</p><div class="skillgrid">'+yl.map((e,t)=>"<div>"+Ft(e,"Stufe "+_n(i.xp[t]))+Dl(i.xp[t]%50*2)+"<small>"+i.xp[t]%50+" / 50 EP \xB7 "+B_[t]+"</small></div>").join("")+"</div>";function Iu(i,e){let t=i.s;return"<p>"+(e?"Fundament setzen, dann W\xE4nde, Rahmen, T\xFCr und Dach einrasten. R dreht oder wechselt die Kante. Linksklick baut, Esc beendet. X baut den gew\xE4hlten Typ ab. Ein Teil des Materials geht verloren.":"Die Qualit\xE4t der Zutaten und dein Handwerk bestimmen das Ergebnis. In Grenzwacht stehen Werkbank und Schmiede bereit.")+'</p><div class="cards">'+(e?Object.keys(Xt):Kh).map(n=>{let r=e?Xt[n]:Oe[n],s=r.cost,a=cs(t.bag,s),o=!r.station||i.nearStation(r.station);return"<article>"+bt(e?F_[n]:r.icon,28)+"<div><strong>"+(r.count?r.count+" \xD7 ":"")+r.name+"</strong><small>"+U_(t,s)+"</small>"+(e?"":"<small>"+r.desc+"</small>")+"</div>"+Ye((e?"part:":"make:")+n,e?a?"Bauen":"Vorschau":o?"Herstellen"+(a?" \xB7 Q "+df(t,s):""):Xt[r.station].name+" fehlt","","",!e&&(!a||!o))+"</article>"}).join("")+"</div>"+(e?"":Ye("build","Baupl\xE4ne und Stationen","House"))}var Ul=i=>Math.max(1,Math.floor(Oe[i.id].price*(.35+.005*i.q)*(i.max?i.dur/i.max:1)));function pp(i){let e=i.g.s,t=i.npc,n=Ht[t],r=e.quests[t];return'<p class="quote">\u201E'+n.line+"\u201C</p><article>"+bt("ScrollText")+"<div><strong>"+n.amount+" \xD7 "+Oe[n.want].name+" \xB7 25 Silber</strong><small>Im Gep\xE4ck "+vi(e.bag,n.want)+"</small></div>"+Ye("quest",r===2?"Erledigt":r?"Abgeben":"Annehmen","","",r===2||r===1&&vi(e.bag,n.want)<n.amount)+"</article>"+fp(e)+(n.goods?'<div class="trade"><div><h3>Kaufen \xB7 Q 65</h3>'+n.goods.map(s=>Ye("buy:"+s,Oe[s].name+"<b>"+Oe[s].price+"</b>",Oe[s].icon,"",e.coins<Oe[s].price)).join("")+"</div><div><h3>Verkaufen</h3>"+e.bag.map((s,a)=>Ye("sell:"+a,s.n+" \xD7 "+Oe[s.id].name+"<b>"+Ul(s)+"</b>",Oe[s.id].icon,"",s.equipped)).join("")+"</div></div>":"")}function mp(i){return'<p>Ein Klick verschiebt den ganzen Stapel.</p><div class="trade">'+[i.g.s.bag,i.chest.storage].map((e,t)=>"<div><h3>"+(t?"Truhe":"Gep\xE4ck")+"</h3>"+e.map((n,r)=>Ye((t?"out:":"in:")+r,n.n+" \xD7 "+Oe[n.id].name+"<b>Q "+n.q+"</b>",Oe[n.id].icon,"",n.equipped)).join("")+"</div>").join("")+"</div>"}var N_={village:"Castle",start:"Compass",forest:"Trees",camp:"Tent",ruins:"Landmark",lake:"Waves",meadow:"Wheat",cave:"Mountain"},op=i=>50+i/2.7+"%",Il=i=>"left:"+op(i.x)+";top:"+op(i.z),Ru=i=>Math.floor(i/60)+":"+String(Math.floor(i%60)).padStart(2,"0");function xp(i){let e=i.s;return'<div class="maprow"><div id="map"><canvas id="ground" width="420" height="420"></canvas>'+ns.map(t=>'<button data-act="pin:'+t.id+'" style="'+Il(t)+'" class="'+(e.found.includes(t.id)?"seen":"")+'">'+bt(N_[t.id])+"<span>"+t.name+"</span></button>").join("")+'<b style="'+Il(i.p)+";transform:translate(-50%,-50%) rotate("+(e.yaw-.785)+'rad)">'+bt("Navigation",21)+"</b>"+(e.pin?'<i style="'+Il(e.pin)+'">'+bt("Flag")+"</i>":"")+(e.bed?'<i style="'+Il(e.bed)+'">'+bt("Bed")+"</i>":"")+"</div><aside><h3>Grenzland</h3><p>Norden liegt oben. Klicke auf die Karte, um ein Ziel f\xFCr den Kompass zu setzen.</p>"+(e.pin?Ye("unpin","Wegpunkt l\xF6schen","X"):"")+"<h3>Weltereignisse</h3>"+e.events.map((t,n)=>'<div class="incident"><strong>'+Zn[n].name+"</strong><small>"+i.place(Zn[n].place).name+" \xB7 "+(t.active?Ru(t.end-e.time):"in "+Ru(t.next-e.time))+"</small>"+(t.active?"<p>"+Zn[n].goal+" \xB7 "+Zn[n].reward+"</p>":"")+"</div>").join("")+"</aside></div>"}var Ll;function gp(i){let e=Cn("ground").getContext("2d");if(!Ll){Ll=e.createImageData(420,420);for(let n=0;n<420**2;n++){let r=(n%420-210)*270/420,s=(Math.floor(n/420)-210)*270/420,a=pt(r,s),o=Fi(r,s),l=Math.hypot(r+55,s+25)<35+3*Math.sin(s*.34)+3*Math.sin(r*.45)+4*Math.cos(r*.07+s*.08),c=(pt(r-1,s-1)-a)*41+Math.random()*18+Math.floor(a*1.6)%2*6,f=o<0?[42,79,85]:da(r,s)<1.1?[190,161,104]:l?[55,72,48]:[105+a*3,98+a*3,65+a*2];Ll.data.set([...f.map(u=>u+c),255],n*4)}}e.putImageData(Ll,0,0);let t=420/270;e.save(),e.translate(210,210),e.scale(t,t);for(let n of i.world.nodes)n.type==="wood"&&n.mesh.visible&&(e.fillStyle="#19271877",e.beginPath(),e.moveTo(n.x,n.z-2.6),e.lineTo(n.x-1.6,n.z+1.3),e.lineTo(n.x+1.6,n.z+1.3),e.fill());e.fillStyle="#442a1d";for(let n of i.build.list)["foundation","fire","forge","bench"].includes(n.type)&&e.fillRect(n.x-2,n.z-2,4,4);e.restore()}function _p(i){let{s:e,p:t,focus:n,target:r}=i,s=[];function a(d,T,A=""){let M=Math.atan2(Math.sin(d-e.yaw),Math.cos(d-e.yaw));Math.abs(M)<1.48&&s.push('<b class="'+A+'" style="left:'+(50+M*33)+'%">'+T+"</b>")}["N","NO","O","SO","S","SW","W","NW"].forEach((d,T)=>a(T*Math.PI/4,d));let o=e.pin||i.place("village"),l=Math.atan2(o.x-t.x,t.z-o.z),c=Math.atan2(Math.sin(l-e.yaw),Math.cos(l-e.yaw)),f=c<-1.32,u=c>1.32;a(e.yaw+Math.max(-1.32,Math.min(1.32,c)),(f?"\u2039 ":"")+bt(e.pin?"Flag":"Castle",17)+" "+Math.round(rn(t,o))+" m"+(u?" \u203A":""),"poi");let h=[["Drumstick",Math.ceil(e.food)+"%",e.food<18],["Droplet",Math.ceil(e.water)+"%",e.water<18],["Thermometer",i.temp+"\xB0",i.temp<4]],p='<div id="vitals"><strong>'+_a(e.name)+"</strong><div>"+bt("Heart",16)+Dl(e.hp,"red")+Math.ceil(e.hp)+"</div><div>"+bt("Zap",16)+Dl(e.stamina,"green")+Math.ceil(e.stamina)+"</div><div>"+h.map(([d,T,A])=>'<span class="'+(A?"bad":"")+'">'+bt(d,16)+T+"</span>").join("")+"</div></div>",x=(e.food<16||e.water<18||i.temp<4?"<div>Erholung eingeschr\xE4nkt<small>"+(e.food<16?"Iss etwas. ":"")+(e.water<18?"Trinke Wasser. ":"")+(i.temp<4?"Suche W\xE4rme.":"")+"</small></div>":"")+e.events.map((d,T)=>d.active?"<div>"+bt("Diamond",14)+" "+Zn[T].name+" \xB7 "+Ru(d.end-e.time)+"<small>"+i.place(Zn[T].place).name+" \xB7 "+Zn[T].goal+"</small></div>":"").join(""),g=i.buildType?"<strong>"+Xt[i.buildType].name+"</strong> \xB7 "+(i.plan?.valid?"Linksklick zum Bauen":'<span class="bad">'+_a(i.plan?.reason||"Platz suchen")+"</span>")+"<small>R Drehen &nbsp; X Abbauen &nbsp; Esc Beenden</small>":n?(n.onlyRemove?"":"<kbd>E</kbd> ")+n.label+(n.b?" \xB7 X Abbauen":""):"",m=e.slots.map((d,T)=>'<div class="'+(e.hand?.id===d?"selected ":"")+(vi(e.bag,d)?"":"empty")+'"><small>'+(T+1)+"</small>"+bt(Oe[d].icon,24)+"<b>"+(Oe[d].dur?"":vi(e.bag,d))+"</b></div>").join("");return p+'<div id="compass">'+s.join("")+'</div><div id="events">'+bt(e.weather==="rain"?"CloudRain":e.weather==="fog"?"CloudFog":e.hour<6||e.hour>19?"Moon":"Sun",17)+" "+Sl(e.hour)+" &nbsp; \xB7 &nbsp; M Karte"+x+"</div>"+(r&&!r.e.dead?'<div id="target">'+Nn[r.e.type].name+" \xB7 "+r.e.hp+Dl(r.e.hp/Nn[r.e.type].hp*100,"red")+"</div>":"")+'<div id="aim" class="'+(i.held>.4?"charged":"")+'"></div><div id="prompt">'+g+'</div><div id="hot">'+m+'</div><div id="hints">I Inventar &nbsp; Tab Handwerk &nbsp; B Bauen</div>'+(i.impact>0?'<div class="impact"></div>':"")}var ps=Cn("screen"),Sa=Cn("view"),Fl=Cn("file"),kn=new bl,vp={profile:"Ausgewogen",volume:.45,sensitivity:1,detail:"Hoch"},Zt={...vp,...dr(ds+"-settings")};kn.set(Zt.volume);var mr={body:"m",hair:"#39241d",style:"knot",skin:"#bd875f",cloth:"#425353"},O_={hair:["#201b18","#39241d","#8b4930","#c3a16a","#bbb7a9"],skin:["#f3c7a2","#db9d75","#bd875f","#87543a","#543324"],cloth:["#425353","#71423b","#555639","#524639","#333441"]},Bl=(i,e,t,n)=>"<label>"+e+'<select id="'+i+'">'+t.map(([r,s])=>'<option value="'+r+'" '+(n===r?"selected":"")+">"+s+"</option>").join("")+"</select></label>",yp=()=>Bl("profile","\xDCberleben",Object.keys(ki).map(i=>[i,i]),Jt?pe.s.profile:Zt.profile),ya=!1,Ma=!1,Kn,pe,it="title",Jt=!1,ba=!1,Jn,Nl=0,Lu=0,Du=0,Ol=!0,pr=!1,Mt={audio:kn,show:Vt,note:$n,save:ms,selection:0,float(i,e){let t=i.clone();if(t.y+=1.9,t.project(pe.cam),t.z>1)return;let n=document.createElement("span");n.textContent=e,n.style.left=50+50*t.x+"%",n.style.top=50-50*t.y+"%",Cn("floats").append(n),setTimeout(()=>n.remove(),850)}};function $n(i,e=3){let t=document.createElement("div");t.textContent=i,Cn("notes").append(t),Cn("notes").children.length>4&&Cn("notes").firstChild.remove(),setTimeout(()=>t.remove(),e*1e3)}function ms(i=!0){if(!Jt)return;let e=wl(pe.snapshot());(i||!e)&&$n(e?"Spiel lokal gespeichert":"Speicher nicht verf\xFCgbar \xB7 bitte exportieren")}function kl(){Kn||(Kn=new gl({canvas:Sa,alpha:!0,antialias:!0,powerPreference:"high-performance"}),Kn.shadowMap.type=ea),Kn.shadowMap.enabled=Zt.detail!=="Niedrig",Kn.setPixelRatio(Zt.detail==="Niedrig"?.7:Math.min(devicePixelRatio,Zt.detail==="Hoch"?1.5:1)),Kn.setSize(innerWidth,innerHeight,!1),Ol=!0}function Fu(){if(!Jn){let i=new Ki,e=new At(33,1,.05,30);i.add(new Qi(16773078,9733497,1.8));for(let[t,n,r,s]of[[3,5,4,16768437],[-3,3,-2,16639427]]){let a=new tr(s,3);a.position.set(t,n,r),i.add(a)}Jn={scene:i,camera:e}}Jn.model&&(Jn.scene.remove(Jn.model),ga(Jn.model)),Jn.model=as("player",mr),Jn.scene.add(Jn.model)}function k_(){let i=(e,t)=>'<div class="swatch"><span>'+t+"</span>"+O_[e].map((n,r)=>'<button data-act="color:'+e+":"+n+'" aria-label="'+t+" "+(r+1)+'" style="background:'+n+'" class="'+(mr[e]===n?"picked":"")+'"></button>').join("")+"</div>";return'<section class="panel creation"><h2>Deine Figur</h2><label>Name<input id="name" maxlength="24" autocomplete="off" value="Runa"></label>'+Bl("body","K\xF6rper",[["m","Kr\xE4ftig"],["f","Schlank"]],mr.body)+Bl("style","Frisur",[["short","Kurz"],["long","Lang"],["knot","Haarknoten"],["bald","Kahl"]],mr.style)+i("hair","Haarfarbe")+i("skin","Hautton")+i("cloth","Tunika")+yp()+(dr()?"<small>Ein neuer Anfang ersetzt deinen lokalen Spielstand.</small>":"")+Ye("begin","Reise beginnen","Compass","prime")+Ye("back","Zur\xFCck","ArrowLeft")+'</section><div class="rotate">'+hs("left","Links drehen","ChevronLeft")+hs("right","Rechts drehen","ChevronRight")+"</div>"}function z_(){let i=(e,t,n,r)=>"<label>"+t+'<input type="range" min="'+n+'" max="'+r+'" step=".05" id="'+e+'" value="'+Zt[e]+'"></label>';return yp()+Bl("detail","Grafik",["Hoch","Mittel","Niedrig"].map(e=>[e,e]),Zt.detail)+i("sensitivity","Maus",.2,2.4)+i("volume","Lautst\xE4rke",0,1)+"<p>Das Profil ver\xE4ndert Hunger, Durst und erlittenen Schaden. Niedrige Grafik reduziert die Aufl\xF6sung und deaktiviert Schatten.</p>"+Ye("back","Zur\xFCck","ArrowLeft","prime")}function H_(){let i=dr();return(i?"<article>"+bt("Save",26)+"<div><strong>"+_a(i.name)+"</strong><small>"+Sl(i.hour)+" \xB7 "+Math.floor(i.time/60)+" Minuten</small></div>"+Ye("load","Laden")+"</article>":"<p>Noch kein lokaler Spielstand. W\xE4hle eine exportierte JSON-Datei oder beginne ein neues Spiel.</p>")+(Jt?Ye("save","Lokal speichern","Save"):"")+Ye("import","Spielstand importieren","Upload")+(i||Jt?Ye("export",Jt?"Aktuelles Spiel exportieren":"Spielstand exportieren","Download"):"")+Ye("back","Zur\xFCck","ArrowLeft")}function hr(i,e,t=!1){return'<section class="panel '+(t?"wide":"")+'"><header><h2>'+i+"</h2>"+hs("back","Schlie\xDFen","X")+'</header><div class="inside">'+e+"</div></section>"}function V_(){let i=pe?.s;if(va[it]){let e;switch(it){case"bag":e=up(Mt);break;case"character":e=dp(i);break;case"skills":e=hp(i);break;case"craft":e=Iu(pe,!1);break;case"build":e=Iu(pe,!0);break;case"map":e=xp(pe);break}return hr("<nav>"+Object.entries(va).map(([t,[n,r,s]])=>Ye(t,n+" <kbd>"+s+"</kbd>",r,t===it?"active":"")).join("")+"</nav>",e,!0)}switch(it){case"title":return lp(dr(),Zt.volume);case"new":return k_();case"loading":return'<div class="loading">'+bt("Compass",44)+"<h2>Das Grenzland erwacht \u2026</h2></div>";case"settings":return hr("Einstellungen",z_());case"help":return hr("Steuerung",cp(ba),!0);case"saves":return hr("Spielst\xE4nde",H_());case"talk":return hr(Ht[Mt.npc].name+" \xB7 "+Ht[Mt.npc].role,pp(Mt),!0);case"chest":return hr("Lagertruhe",mp(Mt),!0);case"dead":return'<section class="panel"><h2>Gefallen</h2><p>Deine Ausr\xFCstung bleibt erhalten.</p>'+Ye("respawn",i.bed?"Am Schlafplatz erwachen":"Am Wanderpfad erwachen","Heart","prime")+"</section>";case"pause":return hr("Pause",Ye("resume","Weiterspielen","Play","prime")+Ye("save","Spiel speichern","Save")+Ye("saves","Spielst\xE4nde","FolderOpen")+Ye("help","Steuerung","BookOpen")+Ye("settings","Einstellungen","Settings")+Ye("quit","Speichern & Hauptmen\xFC","Compass"))}return""}function wa(i=!0){let e=i?ps.querySelector(".inside")?.scrollTop:0;ps.innerHTML=V_(),e&&(ps.querySelector(".inside").scrollTop=e),it==="map"&&gp(pe)}function Vt(i){let e=it;if(it=i,i==="new")try{kl(),Nl=.25,Fu()}catch(t){console.error(t),it=i="title",$n("WebGL 2 erforderlich. Bitte Hardwarebeschleunigung aktivieren.",8)}ya=!1,i!=="play"?(e==="play"&&(pe.resetInput(),pe.cancel()),Mp()):(ba=!1,Lu=performance.now(),Du=1,Bu()),document.body.dataset.page=i,document.body.classList.toggle("ingame",Jt),Cn("hud").hidden=i!=="play",i==="bag"&&(Mt.selection=0),wa(!1),Ol=!0}function Mp(){document.pointerLockElement&&!Ma&&(Ma=!0,document.exitPointerLock())}function Bu(){if(!(document.pointerLockElement||pr||Ma)){pr=!0;try{Sa.requestPointerLock()?.catch(()=>{pr=!1})}catch{pr=!1}setTimeout(()=>pr=!1,600)}}async function Uu(i,e=!1){Vt("loading"),await new Promise(t=>requestAnimationFrame(()=>requestAnimationFrame(t)));try{kl(),pe||(pe=Mt.g=new Ml(Kn,Mt)),pe.load(i),Jt=!0,pe.render(),ba=e,e&&ms(!1),Vt(i.hp<=0?"dead":e?"help":"pause")}catch(t){console.error(t),Jt=!1,Vt("title"),$n("Welt konnte nicht geladen werden \xB7 "+t.message,8)}}function Sp(){if(!["loading","title","dead"].includes(it)){if(it==="play"&&pe.buildType){pe.cancel();return}if(!Jt)return Vt("title");if(it==="play")return Vt("pause");Vt(!ba&&["settings","help","saves"].includes(it)?"pause":"play")}}function G_(i){let[e,t,n]=i.split(":"),r=pe?.s,s=r?.bag,a=s?.[Mt.selection];if(va[e]||["new","settings","help","saves"].includes(e))return Vt(e);switch(e){case"back":return Sp();case"sound":Zt.volume=Zt.volume?0:.45,kn.set(Zt.volume),wl(Zt,ds+"-settings"),kn.play("event");break;case"full":(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>$n("Vollbild ist hier nicht verf\xFCgbar."));return;case"left":Nl-=.52;return;case"right":Nl+=.52;return;case"color":mr[t]=n,ps.querySelectorAll('[data-act^="color:'+t+':"]').forEach(o=>o.classList.toggle("picked",o.dataset.act===i)),Fu();return;case"begin":return Uu(tp(Cn("name").value.trim()||"Runa",{...mr},Zt.profile),!0);case"resume":return Vt("play");case"quit":ms(!1),Jt=!1,Vt("title");return;case"respawn":return pe.respawn(),Vt("play");case"save":ms();break;case"load":try{return Uu(pf(dr()))}catch{$n("Spielstand ist nicht lesbar.");return}case"import":Fl.value="",Fl.click();return;case"export":ap(Jt?pe.snapshot():dr());return;case"select":Mt.selection=+t;break;case"use":pe.consume(a),Mt.selection=Math.min(Mt.selection,s.length-1);break;case"repair":ur(s,Pu(a))&&(a.dur=a.max,pe.xp(5,6),Mt.selection=s.indexOf(a));break;case"upgrade":ur(s,{relic:1})&&(a.q=Math.min(100,a.q+25),a.max=a.dur=Math.round(Oe[a.id].dur*ls(a.q)),pe.xp(5,20),Mt.selection=s.indexOf(a));break;case"make":{let o=Oe[t];if(o.station&&!pe.nearStation(o.station))return;jh(r,t)&&(pe.xp(5,15),$n(o.name+" hergestellt"),kn.play("gather"));break}case"part":return pe.cancel(),pe.buildType=t,Vt("play");case"pin":{let{x:o,z:l}=pe.place(t);r.pin={x:o,z:l};break}case"unpin":r.pin=null;break;case"quest":{let o=Ht[Mt.npc];r.quests[Mt.npc]?r.quests[Mt.npc]===1&&ur(s,{[o.want]:o.amount})&&(r.coins+=25,r.quests[Mt.npc]=2,$n("Auftrag erf\xFCllt \xB7 +25 Silber"),kn.play("event")):r.quests[Mt.npc]=1;break}case"buy":r.coins>=Oe[t].price&&(r.coins-=Oe[t].price,nn(s,t,1,65));break;case"sell":{let o=s[t];!o.equipped&&fs(s,o)&&(r.coins+=Ul(o));break}case"in":case"out":{let[o,l]=e==="in"?[s,Mt.chest.storage]:[Mt.chest.storage,s],c=o[t];if(c.equipped)return;nn(l,c.id,c.n,c.q,c.dur),o.splice(+t,1);break}}wa()}ps.onclick=i=>{let e=i.target.closest("button");if(e)kn.start(),kn.play("click"),G_(e.dataset.act);else if(i.target.id==="ground"){let t=i.target.getBoundingClientRect();pe.s.pin={x:270*(i.clientX-t.left)/t.width-135,z:270*(i.clientY-t.top)/t.height-135},wa()}};ps.oninput=i=>{let{id:e,value:t}=i.target;if(["body","style"].includes(e)&&(mr[e]=t,Fu()),e==="slot"&&t!==""){let n=pe.s.slots,r=+t,s=pe.s.bag[Mt.selection].id,a=n.indexOf(s);a>=0&&(n[a]=n[r]),n[r]=s,wa()}Object.hasOwn(vp,e)&&(Zt[e]=["volume","sensitivity"].includes(e)?+t:t,e==="profile"&&Jt&&(pe.s.profile=t),e==="volume"&&kn.set(+t),e==="detail"&&Kn&&kl(),wl(Zt,ds+"-settings"))};Fl.onchange=async()=>{let i=Fl.files[0];if(i)try{if(i.size>5e6)throw Error();let e=pf(JSON.parse(await i.text()));await Uu(e),Jt&&ms()}catch{$n("Import fehlgeschlagen \xB7 Passende Frontier-Datei w\xE4hlen.",5)}};document.onfullscreenchange=()=>{it==="title"&&wa()};document.onpointerlockchange=()=>{if(pr=!1,document.pointerLockElement){it!=="play"&&Mp();return}if(Ma){Ma=!1,it==="play"&&Bu();return}if(it==="play"){if(pe.buildType){pe.cancel(),pe.resetInput(),ya=!0,$n("Bauen beendet \xB7 Klicken zum Steuern",8);return}Vt("pause")}};document.onpointerlockerror=()=>pr=!1;window.onresize=()=>{Kn&&kl()};window.onblur=()=>{it==="play"&&Vt("pause")};window.onpagehide=()=>ms(!1);window.onkeydown=i=>{let e=i.code;if(e==="Escape"&&!i.repeat){Sp();return}if(!Jt||ba||["dead","loading"].includes(it)||i.target.matches("input,select"))return;let t={Tab:"craft",KeyB:"build",KeyM:"map",KeyC:"character",KeyK:"skills",KeyI:"bag"}[e];if(t&&(it==="play"||va[it])){i.preventDefault(),i.repeat||(pe.cancel(),Vt(it===t?"play":t));return}it==="play"&&((i.ctrlKey||["Space","ControlLeft","ControlRight"].includes(e))&&i.preventDefault(),pe.keys.add(e),!i.repeat&&(e==="Space"&&pe.leap(),e.startsWith("Control")&&pe.dodge(),e==="KeyE"&&!pe.buildType&&pe.interact(),e==="KeyX"&&pe.dismantle(),e==="KeyR"&&pe.buildType&&pe.build.rotate(),/^Digit[1-8]$/.test(e)&&pe.quick(+e[5]-1)))};window.onkeyup=i=>pe?.keys.delete(i.code);Sa.oncontextmenu=i=>i.preventDefault();Sa.onmousedown=i=>{if(it==="play"){if(kn.start(),Bu(),ya){ya=!1;return}i.button===0&&(pe.left=!0,pe.held=0),i.button===2&&(pe.right=!0)}};window.onmouseup=i=>{it==="play"&&(i.button===0&&pe.left&&(pe.left=!1,pe.strike(pe.held>.4),pe.held=0),i.button===2&&(pe.right=!1))};document.onmousemove=i=>{if(it!=="play"||ya)return;let e=.0024*Zt.sensitivity*(pe.aim?.58:1);pe.s.yaw+=i.movementX*e,pe.s.pitch=Zr.clamp(pe.s.pitch+i.movementY*e,-.6,1.15)};Sa.onwheel=i=>{it==="play"&&(pe.distance=Zr.clamp(pe.distance+Math.sign(i.deltaY)*.45,1.7,7))};function bp(i){requestAnimationFrame(bp);let e=Math.max(0,Math.min(.1,(i-Lu)/1e3));if(Lu=i,it==="new"){let{scene:t,camera:n,model:r}=Jn;n.aspect=innerWidth/innerHeight,n.updateProjectionMatrix(),n.position.set(0,1.16,4.65),n.lookAt(0,.94,0),r.position.x=innerWidth/innerHeight*.55,r.rotation.y=Math.PI+Nl,r.userData.pose(i*.001,0,0,!1,0),Kn.render(t,n)}else if(Jt&&it==="play"){let t=e;for(;t>0;){let n=Math.min(t,.03333);pe.update(n),t-=n}kn.ambient(pe.s),pe.render(),(Du+=e)>.1&&(Cn("hud").innerHTML=_p(pe),Du=0),pe.s.hp<=0&&Vt("dead")}else Jt&&Ol&&(pe.camera(),pe.render(),Ol=!1)}Vt("title");requestAnimationFrame(bp);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

lucide/dist/esm/icons/anvil.mjs:
lucide/dist/esm/icons/arrow-left.mjs:
lucide/dist/esm/icons/arrow-up-right.mjs:
lucide/dist/esm/icons/axe.mjs:
lucide/dist/esm/icons/backpack.mjs:
lucide/dist/esm/icons/bed.mjs:
lucide/dist/esm/icons/beef.mjs:
lucide/dist/esm/icons/book-open.mjs:
lucide/dist/esm/icons/bow-arrow.mjs:
lucide/dist/esm/icons/box.mjs:
lucide/dist/esm/icons/brick-wall.mjs:
lucide/dist/esm/icons/castle.mjs:
lucide/dist/esm/icons/chart-no-axes-column.mjs:
lucide/dist/esm/icons/check.mjs:
lucide/dist/esm/icons/cherry.mjs:
lucide/dist/esm/icons/chevron-left.mjs:
lucide/dist/esm/icons/chevron-right.mjs:
lucide/dist/esm/icons/clock.mjs:
lucide/dist/esm/icons/cloud-fog.mjs:
lucide/dist/esm/icons/cloud-rain.mjs:
lucide/dist/esm/icons/coins.mjs:
lucide/dist/esm/icons/compass.mjs:
lucide/dist/esm/icons/diamond.mjs:
lucide/dist/esm/icons/door-open.mjs:
lucide/dist/esm/icons/download.mjs:
lucide/dist/esm/icons/droplet.mjs:
lucide/dist/esm/icons/drumstick.mjs:
lucide/dist/esm/icons/fence.mjs:
lucide/dist/esm/icons/flag.mjs:
lucide/dist/esm/icons/flame.mjs:
lucide/dist/esm/icons/folder-open.mjs:
lucide/dist/esm/icons/footprints.mjs:
lucide/dist/esm/icons/gem.mjs:
lucide/dist/esm/icons/grid-2x2.mjs:
lucide/dist/esm/icons/hammer.mjs:
lucide/dist/esm/icons/heart.mjs:
lucide/dist/esm/icons/house.mjs:
lucide/dist/esm/icons/landmark.mjs:
lucide/dist/esm/icons/layers.mjs:
lucide/dist/esm/icons/leaf.mjs:
lucide/dist/esm/icons/logs.mjs:
lucide/dist/esm/icons/map.mjs:
lucide/dist/esm/icons/maximize.mjs:
lucide/dist/esm/icons/minimize.mjs:
lucide/dist/esm/icons/moon.mjs:
lucide/dist/esm/icons/mountain.mjs:
lucide/dist/esm/icons/mouse-pointer-2.mjs:
lucide/dist/esm/icons/move-up-right.mjs:
lucide/dist/esm/icons/navigation.mjs:
lucide/dist/esm/icons/pickaxe.mjs:
lucide/dist/esm/icons/play.mjs:
lucide/dist/esm/icons/plus.mjs:
lucide/dist/esm/icons/proportions.mjs:
lucide/dist/esm/icons/save.mjs:
lucide/dist/esm/icons/scroll-text.mjs:
lucide/dist/esm/icons/settings.mjs:
lucide/dist/esm/icons/shield.mjs:
lucide/dist/esm/icons/skull.mjs:
lucide/dist/esm/icons/sun.mjs:
lucide/dist/esm/icons/sword.mjs:
lucide/dist/esm/icons/swords.mjs:
lucide/dist/esm/icons/tent.mjs:
lucide/dist/esm/icons/thermometer.mjs:
lucide/dist/esm/icons/tree-pine.mjs:
lucide/dist/esm/icons/trees.mjs:
lucide/dist/esm/icons/triangle.mjs:
lucide/dist/esm/icons/upload.mjs:
lucide/dist/esm/icons/user.mjs:
lucide/dist/esm/icons/volume-2.mjs:
lucide/dist/esm/icons/volume-x.mjs:
lucide/dist/esm/icons/waves-horizontal.mjs:
lucide/dist/esm/icons/wheat.mjs:
lucide/dist/esm/icons/x.mjs:
lucide/dist/esm/icons/zap.mjs:
lucide/dist/esm/lucide.mjs:
  (**
   * @license lucide v1.91.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)
*/
