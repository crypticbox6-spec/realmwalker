(()=>{function nf(i,t,e){let n=[];if(t?.roads?.length){for(let s of t.roads)/FREEWAY|PRIVATE|RAMP|INTERSTATE|HIGHWAY/i.test(s.road)||n.push(s.points[0].map(r=>[r.x,r.y]));return n}for(let s of i.values()){let r=s.layers?.transportation;if(r){if(!s.walkLines){s.walkLines=[];for(let o=0;o<r.length;o++){let a=r.feature(o),c=a.properties;if(!(a.type!==2||!["minor","residential","tertiary","secondary","primary","path","pedestrian","living_street","unclassified","service"].includes(c.class))&&!(["no","private","restricted"].includes(c.access)||c.foot==="no"||c.ramp||c.service==="driveway"||c.subclass==="driveway"||c.brunnel==="tunnel"))for(let l of a.loadGeometry())s.walkLines.push(l.map(h=>[s.i+h.x/a.extent,s.j+h.y/a.extent]))}}n.push(...s.walkLines)}}return n}function Oc(i,t,e,n){let s=i.m,r=(u,v)=>Math.hypot(u[0]-v[0],u[1]-v[1])*s,o=[i.x,i.y],a=[t.gx,t.gy],c=new Map;function l(u){let v=Math.round(u[0]*1e5)+","+Math.round(u[1]*1e5);return c.has(v)||c.set(v,{p:u,edges:[],cost:1/0}),c.get(v)}function h(u,v){if(u===v)return;let S=r(u.p,v.p);u.edges.push([v,S]),v.edges.push([u,S])}let f=1/0,d=null,p=[];for(let u of nf(e,n,i))for(let v=1;v<u.length;v++){let S=u[v-1],_=u[v],E=_[0]-S[0],b=_[1]-S[1],A=E*E+b*b;if(!A||Math.min(r(S,o),r(_,o))>650+Math.sqrt(A)*s)continue;let P=N=>Math.min(1,Math.max(0,((N[0]-S[0])*E+(N[1]-S[1])*b)/A)),M=N=>[S[0]+N*E,S[1]+N*b],y=P(o),T=P(a),D=r(M(y),o),k=r(M(T),a),O=[[0,l(S)],[1,l(_)]];if(D<f&&(f=D,d=l(M(y)),O.push([y,d])),k<=60){let N=l(M(T));O.push([T,N]),p.push([N,k])}O.sort((N,U)=>N[0]-U[0]);for(let N=1;N<O.length;N++)h(O[N-1][1],O[N][1])}if(!d||f>65||!p.length)return null;d.cost=0;let g=[d];for(;g.length;){g.sort((v,S)=>S.cost-v.cost);let u=g.pop();if(!u.done){u.done=!0;for(let[v,S]of u.edges)u.cost+S<v.cost&&(v.cost=u.cost+S,v.prev=u,g.push(v))}}let x=p.filter(([u])=>u.done).sort(([u,v],[S,_])=>u.cost+v-S.cost-_)[0];if(!x)return null;let m=[];for(let u=x[0];u;u=u.prev)m.push(u.p);return{path:m.reverse(),meters:x[0].cost+f}}var rh=0,Hl=1,oh=2;var Gl=1,ah=2,jn=3,hi=0,nn=1,Fe=2,pi=0,qi=1,Wl=2,Xl=3,ql=4,lh=5,Ai=100,ch=101,hh=102,uh=103,fh=104,dh=200,ph=201,mh=202,gh=203,yo=204,vo=205,xh=206,_h=207,yh=208,vh=209,Mh=210,Sh=211,bh=212,wh=213,Th=214,Ko=0,jo=1,Qo=2,Yi=3,ta=4,ea=5,na=6,ia=7,Yl=0,Eh=1,Ah=2,mi=0,Ch=1,Rh=2,Ih=3,Ph=4,Lh=5,Dh=6,Uh=7;var Zl=300,rs=301,os=302,sa=303,ra=304,Cr=306,Mo=1e3,Ei=1001,So=1002,An=1003,Fh=1004;var Rr=1005;var Bn=1006,oa=1007;var Di=1008;var Gn=1009,Jl=1010,$l=1011,ks=1012,aa=1013,Ui=1014,Qn=1015,Vs=1016,la=1017,ca=1018,Hs=1020,Kl=35902,jl=35899,Ql=1021,tc=1022,In=1023,Ps=1026,Gs=1027,ec=1028,ha=1029,nc=1030,ua=1031;var fa=1033,Ir=33776,Pr=33777,Lr=33778,Dr=33779,da=35840,pa=35841,ma=35842,ga=35843,xa=36196,_a=37492,ya=37496,va=37808,Ma=37809,Sa=37810,ba=37811,wa=37812,Ta=37813,Ea=37814,Aa=37815,Ca=37816,Ra=37817,Ia=37818,Pa=37819,La=37820,Da=37821,Ua=36492,Fa=36494,Na=36495,Oa=36283,Ba=36284,za=36285,ka=36286;var fr=2300,bo=2301,_o=2302,Ul=2400,Fl=2401,Nl=2402;var Nh=3200,Oh=3201;var ic=0,Bh=1,gi="",We="srgb",Zi="srgb-linear",dr="linear",me="srgb";var Xi=7680;var Ol=519,zh=512,kh=513,Vh=514,sc=515,Hh=516,Gh=517,Wh=518,Xh=519,Bl=35044,rc=35048;var oc="300 es",On=2e3,pr=2001;var ui=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ye=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ol=Math.PI/180,wo=180/Math.PI;function Ur(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ye[i&255]+Ye[i>>8&255]+Ye[i>>16&255]+Ye[i>>24&255]+"-"+Ye[t&255]+Ye[t>>8&255]+"-"+Ye[t>>16&15|64]+Ye[t>>24&255]+"-"+Ye[e&63|128]+Ye[e>>8&255]+"-"+Ye[e>>16&255]+Ye[e>>24&255]+Ye[n&255]+Ye[n>>8&255]+Ye[n>>16&255]+Ye[n>>24&255]).toLowerCase()}function ce(i,t,e){return Math.max(t,Math.min(e,i))}function sf(i,t){return(i%t+t)%t}function al(i,t,e){return(1-e)*i+e*t}function sr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function an(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Xt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},zn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],d=r[o+0],p=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=d,t[e+1]=p,t[e+2]=g,t[e+3]=x;return}if(f!==x||c!==d||l!==p||h!==g){let m=1-a,u=c*d+l*p+h*g+f*x,v=u>=0?1:-1,S=1-u*u;if(S>Number.EPSILON){let E=Math.sqrt(S),b=Math.atan2(E,u*v);m=Math.sin(m*b)/E,a=Math.sin(a*b)/E}let _=a*v;if(c=c*m+d*_,l=l*m+p*_,h=h*m+g*_,f=f*m+x*_,m===1-a){let E=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=E,l*=E,h*=E,f*=E}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[o],d=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+h*f+c*p-l*d,t[e+1]=c*g+h*d+l*f-a*p,t[e+2]=l*g+h*p+a*d-c*f,t[e+3]=h*g-a*f-c*d-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),f=a(r/2),d=c(n/2),p=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*f+l*p*g,this._y=l*p*f-d*h*g,this._z=l*h*g+d*p*f,this._w=l*h*f-d*p*g;break;case"YXZ":this._x=d*h*f+l*p*g,this._y=l*p*f-d*h*g,this._z=l*h*g-d*p*f,this._w=l*h*f+d*p*g;break;case"ZXY":this._x=d*h*f-l*p*g,this._y=l*p*f+d*h*g,this._z=l*h*g+d*p*f,this._w=l*h*f-d*p*g;break;case"ZYX":this._x=d*h*f-l*p*g,this._y=l*p*f+d*h*g,this._z=l*h*g-d*p*f,this._w=l*h*f+d*p*g;break;case"YZX":this._x=d*h*f+l*p*g,this._y=l*p*f+d*h*g,this._z=l*h*g-d*p*f,this._w=l*h*f-d*p*g;break;case"XZY":this._x=d*h*f-l*p*g,this._y=l*p*f-d*h*g,this._z=l*h*g+d*p*f,this._w=l*h*f+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],d=n+a+f;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(n>a&&n>f){let p=2*Math.sqrt(1+n-a-f);this._w=(h-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>f){let p=2*Math.sqrt(1+a-n-f);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+f-n-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ce(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*f+this._w*d,this._x=n*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Bc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Bc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+c*l+o*f-a*h,this.y=n+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ll.copy(this).projectOnVector(t),this.sub(ll)}reflect(t){return this.sub(ll.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ll=new F,Bc=new zn,ie=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],f=n[7],d=n[2],p=n[5],g=n[8],x=s[0],m=s[3],u=s[6],v=s[1],S=s[4],_=s[7],E=s[2],b=s[5],A=s[8];return r[0]=o*x+a*v+c*E,r[3]=o*m+a*S+c*b,r[6]=o*u+a*_+c*A,r[1]=l*x+h*v+f*E,r[4]=l*m+h*S+f*b,r[7]=l*u+h*_+f*A,r[2]=d*x+p*v+g*E,r[5]=d*m+p*S+g*b,r[8]=d*u+p*_+g*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*o-a*l,d=a*c-h*r,p=l*r-o*c,g=e*f+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=f*x,t[1]=(s*l-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=d*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=p*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(cl.makeScale(t,e)),this}rotate(t){return this.premultiply(cl.makeRotation(-t)),this}translate(t,e){return this.premultiply(cl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},cl=new ie;function ac(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function mr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function qh(){let i=mr("canvas");return i.style.display="block",i}var zc={};function Ls(i){i in zc||(zc[i]=!0,console.warn(i))}function Yh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var kc=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vc=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rf(){let i={enabled:!0,workingColorSpace:Zi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===me&&(s.r=ci(s.r),s.g=ci(s.g),s.b=ci(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===me&&(s.r=Is(s.r),s.g=Is(s.g),s.b=Is(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gi?dr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ls("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ls("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Zi]:{primaries:t,whitePoint:n,transfer:dr,toXYZ:kc,fromXYZ:Vc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:We},outputColorSpaceConfig:{drawingBufferColorSpace:We}},[We]:{primaries:t,whitePoint:n,transfer:me,toXYZ:kc,fromXYZ:Vc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:We}}}),i}var ue=rf();function ci(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Is(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var _s,To=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{_s===void 0&&(_s=mr("canvas")),_s.width=t.width,_s.height=t.height;let s=_s.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=_s}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=mr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ci(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ci(e[n]/255)*255):e[n]=ci(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},of=0,Ds=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:of++}),this.uuid=Ur(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(hl(s[o].image)):r.push(hl(s[o]))}else r=hl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function hl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?To.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var af=0,ul=new F,ln=class i extends ui{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ei,s=Ei,r=Bn,o=Di,a=In,c=Gn,l=i.DEFAULT_ANISOTROPY,h=gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:af++}),this.uuid=Ur(),this.name="",this.source=new Ds(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Xt(0,0),this.repeat=new Xt(1,1),this.center=new Xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ul).x}get height(){return this.source.getSize(ul).y}get depth(){return this.source.getSize(ul).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Zl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Mo:t.x=t.x-Math.floor(t.x);break;case Ei:t.x=t.x<0?0:1;break;case So:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Mo:t.y=t.y-Math.floor(t.y);break;case Ei:t.y=t.y<0?0:1;break;case So:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=Zl;ln.DEFAULT_ANISOTROPY=1;var pe=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],f=c[8],d=c[1],p=c[5],g=c[9],x=c[2],m=c[6],u=c[10];if(Math.abs(h-d)<.01&&Math.abs(f-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(l+1)/2,_=(p+1)/2,E=(u+1)/2,b=(h+d)/4,A=(f+x)/4,P=(g+m)/4;return S>_&&S>E?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=b/n,r=A/n):_>E?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=b/s,r=P/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=A/r,s=P/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-g)*(m-g)+(f-x)*(f-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(f-x)/v,this.z=(d-h)/v,this.w=Math.acos((l+p+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this.w=ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this.w=ce(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Eo=class extends ui{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new pe(0,0,t,e),this.scissorTest=!1,this.viewport=new pe(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new ln(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Bn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ds(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jn=class extends Eo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},gr=class extends ln{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ao=class extends ln{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ci=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Un.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Un.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Un.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Un):Un.fromBufferAttribute(r,o),Un.applyMatrix4(t.matrixWorld),this.expandByPoint(Un);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),jr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),jr.copy(n.boundingBox)),jr.applyMatrix4(t.matrixWorld),this.union(jr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Un),Un.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(rr),Qr.subVectors(this.max,rr),ys.subVectors(t.a,rr),vs.subVectors(t.b,rr),Ms.subVectors(t.c,rr),yi.subVectors(vs,ys),vi.subVectors(Ms,vs),Vi.subVectors(ys,Ms);let e=[0,-yi.z,yi.y,0,-vi.z,vi.y,0,-Vi.z,Vi.y,yi.z,0,-yi.x,vi.z,0,-vi.x,Vi.z,0,-Vi.x,-yi.y,yi.x,0,-vi.y,vi.x,0,-Vi.y,Vi.x,0];return!fl(e,ys,vs,Ms,Qr)||(e=[1,0,0,0,1,0,0,0,1],!fl(e,ys,vs,Ms,Qr))?!1:(to.crossVectors(yi,vi),e=[to.x,to.y,to.z],fl(e,ys,vs,Ms,Qr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Un).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Un).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(si),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},si=[new F,new F,new F,new F,new F,new F,new F,new F],Un=new F,jr=new Ci,ys=new F,vs=new F,Ms=new F,yi=new F,vi=new F,Vi=new F,rr=new F,Qr=new F,to=new F,Hi=new F;function fl(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Hi.fromArray(i,r);let a=s.x*Math.abs(Hi.x)+s.y*Math.abs(Hi.y)+s.z*Math.abs(Hi.z),c=t.dot(Hi),l=e.dot(Hi),h=n.dot(Hi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var lf=new Ci,or=new F,dl=new F,Us=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):lf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;or.subVectors(t,this.center);let e=or.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(or,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(dl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(or.copy(t.center).add(dl)),this.expandByPoint(or.copy(t.center).sub(dl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ri=new F,pl=new F,eo=new F,Mi=new F,ml=new F,no=new F,gl=new F,Co=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ri)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ri.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ri.copy(this.origin).addScaledVector(this.direction,e),ri.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){pl.copy(t).add(e).multiplyScalar(.5),eo.copy(e).sub(t).normalize(),Mi.copy(this.origin).sub(pl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(eo),a=Mi.dot(this.direction),c=-Mi.dot(eo),l=Mi.lengthSq(),h=Math.abs(1-o*o),f,d,p,g;if(h>0)if(f=o*c-a,d=o*a-c,g=r*h,f>=0)if(d>=-g)if(d<=g){let x=1/h;f*=x,d*=x,p=f*(f+o*d+2*a)+d*(o*f+d+2*c)+l}else d=r,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*c)+l;else d=-r,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*c)+l;else d<=-g?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-c),r),p=-f*f+d*(d+2*c)+l):d<=g?(f=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-c),r),p=-f*f+d*(d+2*c)+l);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(pl).addScaledVector(eo,d),p}intersectSphere(t,e){ri.subVectors(t.center,this.origin);let n=ri.dot(this.direction),s=ri.dot(ri)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-d.z)*f,c=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,c=(t.min.z-d.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ri)!==null}intersectTriangle(t,e,n,s,r){ml.subVectors(e,t),no.subVectors(n,t),gl.crossVectors(ml,no);let o=this.direction.dot(gl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Mi.subVectors(this.origin,t);let c=a*this.direction.dot(no.crossVectors(Mi,no));if(c<0)return null;let l=a*this.direction.dot(ml.cross(Mi));if(l<0||c+l>o)return null;let h=-a*Mi.dot(gl);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ye=class i{constructor(t,e,n,s,r,o,a,c,l,h,f,d,p,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,f,d,p,g,x,m)}set(t,e,n,s,r,o,a,c,l,h,f,d,p,g,x,m){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=c,u[2]=l,u[6]=h,u[10]=f,u[14]=d,u[3]=p,u[7]=g,u[11]=x,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ss.setFromMatrixColumn(t,0).length(),r=1/Ss.setFromMatrixColumn(t,1).length(),o=1/Ss.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=o*h,p=o*f,g=a*h,x=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=p+g*l,e[5]=d-x*l,e[9]=-a*c,e[2]=x-d*l,e[6]=g+p*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,p=c*f,g=l*h,x=l*f;e[0]=d+x*a,e[4]=g*a-p,e[8]=o*l,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=p*a-g,e[6]=x+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,p=c*f,g=l*h,x=l*f;e[0]=d-x*a,e[4]=-o*f,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,p=o*f,g=a*h,x=a*f;e[0]=c*h,e[4]=g*l-p,e[8]=d*l+x,e[1]=c*f,e[5]=x*l+d,e[9]=p*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,p=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=x-d*f,e[8]=g*f+p,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=p*f+g,e[10]=d-x*f}else if(t.order==="XZY"){let d=o*c,p=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=d*f+x,e[5]=o*h,e[9]=p*f-g,e[2]=g*f-p,e[6]=a*h,e[10]=x*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(cf,t,hf)}lookAt(t,e,n){let s=this.elements;return gn.subVectors(t,e),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),Si.crossVectors(n,gn),Si.lengthSq()===0&&(Math.abs(n.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),Si.crossVectors(n,gn)),Si.normalize(),io.crossVectors(gn,Si),s[0]=Si.x,s[4]=io.x,s[8]=gn.x,s[1]=Si.y,s[5]=io.y,s[9]=gn.y,s[2]=Si.z,s[6]=io.z,s[10]=gn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],f=n[5],d=n[9],p=n[13],g=n[2],x=n[6],m=n[10],u=n[14],v=n[3],S=n[7],_=n[11],E=n[15],b=s[0],A=s[4],P=s[8],M=s[12],y=s[1],T=s[5],D=s[9],k=s[13],O=s[2],N=s[6],U=s[10],z=s[14],B=s[3],K=s[7],$=s[11],et=s[15];return r[0]=o*b+a*y+c*O+l*B,r[4]=o*A+a*T+c*N+l*K,r[8]=o*P+a*D+c*U+l*$,r[12]=o*M+a*k+c*z+l*et,r[1]=h*b+f*y+d*O+p*B,r[5]=h*A+f*T+d*N+p*K,r[9]=h*P+f*D+d*U+p*$,r[13]=h*M+f*k+d*z+p*et,r[2]=g*b+x*y+m*O+u*B,r[6]=g*A+x*T+m*N+u*K,r[10]=g*P+x*D+m*U+u*$,r[14]=g*M+x*k+m*z+u*et,r[3]=v*b+S*y+_*O+E*B,r[7]=v*A+S*T+_*N+E*K,r[11]=v*P+S*D+_*U+E*$,r[15]=v*M+S*k+_*z+E*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],d=t[10],p=t[14],g=t[3],x=t[7],m=t[11],u=t[15];return g*(+r*c*f-s*l*f-r*a*d+n*l*d+s*a*p-n*c*p)+x*(+e*c*p-e*l*d+r*o*d-s*o*p+s*l*h-r*c*h)+m*(+e*l*f-e*a*p-r*o*f+n*o*p+r*a*h-n*l*h)+u*(-s*a*h-e*c*f+e*a*d+s*o*f-n*o*d+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],d=t[10],p=t[11],g=t[12],x=t[13],m=t[14],u=t[15],v=f*m*l-x*d*l+x*c*p-a*m*p-f*c*u+a*d*u,S=g*d*l-h*m*l-g*c*p+o*m*p+h*c*u-o*d*u,_=h*x*l-g*f*l+g*a*p-o*x*p-h*a*u+o*f*u,E=g*f*c-h*x*c-g*a*d+o*x*d+h*a*m-o*f*m,b=e*v+n*S+s*_+r*E;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/b;return t[0]=v*A,t[1]=(x*d*r-f*m*r-x*s*p+n*m*p+f*s*u-n*d*u)*A,t[2]=(a*m*r-x*c*r+x*s*l-n*m*l-a*s*u+n*c*u)*A,t[3]=(f*c*r-a*d*r-f*s*l+n*d*l+a*s*p-n*c*p)*A,t[4]=S*A,t[5]=(h*m*r-g*d*r+g*s*p-e*m*p-h*s*u+e*d*u)*A,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*u-e*c*u)*A,t[7]=(o*d*r-h*c*r+h*s*l-e*d*l-o*s*p+e*c*p)*A,t[8]=_*A,t[9]=(g*f*r-h*x*r-g*n*p+e*x*p+h*n*u-e*f*u)*A,t[10]=(o*x*r-g*a*r+g*n*l-e*x*l-o*n*u+e*a*u)*A,t[11]=(h*a*r-o*f*r-h*n*l+e*f*l+o*n*p-e*a*p)*A,t[12]=E*A,t[13]=(h*x*s-g*f*s+g*n*d-e*x*d-h*n*m+e*f*m)*A,t[14]=(g*a*s-o*x*s-g*n*c+e*x*c+o*n*m-e*a*m)*A,t[15]=(o*f*s-h*a*s+h*n*c-e*f*c-o*n*d+e*a*d)*A,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,f=a+a,d=r*l,p=r*h,g=r*f,x=o*h,m=o*f,u=a*f,v=c*l,S=c*h,_=c*f,E=n.x,b=n.y,A=n.z;return s[0]=(1-(x+u))*E,s[1]=(p+_)*E,s[2]=(g-S)*E,s[3]=0,s[4]=(p-_)*b,s[5]=(1-(d+u))*b,s[6]=(m+v)*b,s[7]=0,s[8]=(g+S)*A,s[9]=(m-v)*A,s[10]=(1-(d+x))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ss.set(s[0],s[1],s[2]).length(),o=Ss.set(s[4],s[5],s[6]).length(),a=Ss.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Fn.copy(this);let l=1/r,h=1/o,f=1/a;return Fn.elements[0]*=l,Fn.elements[1]*=l,Fn.elements[2]*=l,Fn.elements[4]*=h,Fn.elements[5]*=h,Fn.elements[6]*=h,Fn.elements[8]*=f,Fn.elements[9]*=f,Fn.elements[10]*=f,e.setFromRotationMatrix(Fn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=On,c=!1){let l=this.elements,h=2*r/(e-t),f=2*r/(n-s),d=(e+t)/(e-t),p=(n+s)/(n-s),g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===On)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===pr)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=f,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=On,c=!1){let l=this.elements,h=2/(e-t),f=2/(n-s),d=-(e+t)/(e-t),p=-(n+s)/(n-s),g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===On)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===pr)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=f,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ss=new F,Fn=new ye,cf=new F(0,0,0),hf=new F(1,1,1),Si=new F,io=new F,gn=new F,Hc=new ye,Gc=new zn,_n=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ce(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ce(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ce(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Hc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Hc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Gc.setFromEuler(this),this.setFromQuaternion(Gc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_n.DEFAULT_ORDER="XYZ";var xr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},uf=0,Wc=new F,bs=new zn,oi=new ye,so=new F,ar=new F,ff=new F,df=new zn,Xc=new F(1,0,0),qc=new F(0,1,0),Yc=new F(0,0,1),Zc={type:"added"},pf={type:"removed"},ws={type:"childadded",child:null},xl={type:"childremoved",child:null},Je=class i extends ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:uf++}),this.uuid=Ur(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new _n,n=new zn,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ye},normalMatrix:{value:new ie}}),this.matrix=new ye,this.matrixWorld=new ye,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.multiply(bs),this}rotateOnWorldAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.premultiply(bs),this}rotateX(t){return this.rotateOnAxis(Xc,t)}rotateY(t){return this.rotateOnAxis(qc,t)}rotateZ(t){return this.rotateOnAxis(Yc,t)}translateOnAxis(t,e){return Wc.copy(t).applyQuaternion(this.quaternion),this.position.add(Wc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Xc,t)}translateY(t){return this.translateOnAxis(qc,t)}translateZ(t){return this.translateOnAxis(Yc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?so.copy(t):so.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(ar,so,this.up):oi.lookAt(so,ar,this.up),this.quaternion.setFromRotationMatrix(oi),s&&(oi.extractRotation(s.matrixWorld),bs.setFromRotationMatrix(oi),this.quaternion.premultiply(bs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Zc),ws.child=t,this.dispatchEvent(ws),ws.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(pf),xl.child=t,this.dispatchEvent(xl),xl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),oi.multiply(t.parent.matrixWorld)),t.applyMatrix4(oi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Zc),ws.child=t,this.dispatchEvent(ws),ws.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,t,ff),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,df,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),f=o(t.shapes),d=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Je.DEFAULT_UP=new F(0,1,0);Je.DEFAULT_MATRIX_AUTO_UPDATE=!0;Je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Nn=new F,ai=new F,_l=new F,li=new F,Ts=new F,Es=new F,Jc=new F,yl=new F,vl=new F,Ml=new F,Sl=new pe,bl=new pe,wl=new pe,Ti=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Nn.subVectors(t,e),s.cross(Nn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Nn.subVectors(s,e),ai.subVectors(n,e),_l.subVectors(t,e);let o=Nn.dot(Nn),a=Nn.dot(ai),c=Nn.dot(_l),l=ai.dot(ai),h=ai.dot(_l),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,p=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,li)===null?!1:li.x>=0&&li.y>=0&&li.x+li.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,li)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,li.x),c.addScaledVector(o,li.y),c.addScaledVector(a,li.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Sl.setScalar(0),bl.setScalar(0),wl.setScalar(0),Sl.fromBufferAttribute(t,e),bl.fromBufferAttribute(t,n),wl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Sl,r.x),o.addScaledVector(bl,r.y),o.addScaledVector(wl,r.z),o}static isFrontFacing(t,e,n,s){return Nn.subVectors(n,e),ai.subVectors(t,e),Nn.cross(ai).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Nn.subVectors(this.c,this.b),ai.subVectors(this.a,this.b),Nn.cross(ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Ts.subVectors(s,n),Es.subVectors(r,n),yl.subVectors(t,n);let c=Ts.dot(yl),l=Es.dot(yl);if(c<=0&&l<=0)return e.copy(n);vl.subVectors(t,s);let h=Ts.dot(vl),f=Es.dot(vl);if(h>=0&&f<=h)return e.copy(s);let d=c*f-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Ts,o);Ml.subVectors(t,r);let p=Ts.dot(Ml),g=Es.dot(Ml);if(g>=0&&p<=g)return e.copy(r);let x=p*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Es,a);let m=h*g-p*f;if(m<=0&&f-h>=0&&p-g>=0)return Jc.subVectors(r,s),a=(f-h)/(f-h+(p-g)),e.copy(s).addScaledVector(Jc,a);let u=1/(m+x+d);return o=x*u,a=d*u,e.copy(n).addScaledVector(Ts,o).addScaledVector(Es,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Zh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bi={h:0,s:0,l:0},ro={h:0,s:0,l:0};function Tl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var se=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=We){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,ue.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ue.workingColorSpace){if(t=sf(t,1),e=ce(e,0,1),n=ce(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Tl(o,r,t+1/3),this.g=Tl(o,r,t),this.b=Tl(o,r,t-1/3)}return ue.colorSpaceToWorking(this,s),this}setStyle(t,e=We){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=We){let n=Zh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ci(t.r),this.g=ci(t.g),this.b=ci(t.b),this}copyLinearToSRGB(t){return this.r=Is(t.r),this.g=Is(t.g),this.b=Is(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=We){return ue.workingToColorSpace(Ze.copy(this),t),Math.round(ce(Ze.r*255,0,255))*65536+Math.round(ce(Ze.g*255,0,255))*256+Math.round(ce(Ze.b*255,0,255))}getHexString(t=We){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.workingToColorSpace(Ze.copy(this),e);let n=Ze.r,s=Ze.g,r=Ze.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ue.workingColorSpace){return ue.workingToColorSpace(Ze.copy(this),e),t.r=Ze.r,t.g=Ze.g,t.b=Ze.b,t}getStyle(t=We){ue.workingToColorSpace(Ze.copy(this),t);let e=Ze.r,n=Ze.g,s=Ze.b;return t!==We?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(bi),this.setHSL(bi.h+t,bi.s+e,bi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(bi),t.getHSL(ro);let n=al(bi.h,ro.h,e),s=al(bi.s,ro.s,e),r=al(bi.l,ro.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ze=new se;se.NAMES=Zh;var mf=0,Ri=class extends ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mf++}),this.uuid=Ur(),this.name="",this.type="Material",this.blending=qi,this.side=hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yo,this.blendDst=vo,this.blendEquation=Ai,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new se(0,0,0),this.blendAlpha=0,this.depthFunc=Yi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ol,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xi,this.stencilZFail=Xi,this.stencilZPass=Xi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==qi&&(n.blending=this.blending),this.side!==hi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==yo&&(n.blendSrc=this.blendSrc),this.blendDst!==vo&&(n.blendDst=this.blendDst),this.blendEquation!==Ai&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Yi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ol&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Xi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Xi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Xi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ue=class extends Ri{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=Yl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ie=new F,oo=new Xt,gf=0,en=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Bl,this.updateRanges=[],this.gpuType=Qn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)oo.fromBufferAttribute(this,e),oo.applyMatrix3(t),this.setXY(e,oo.x,oo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix3(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=sr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=an(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=sr(e,this.array)),e}setX(t,e){return this.normalized&&(e=an(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=sr(e,this.array)),e}setY(t,e){return this.normalized&&(e=an(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=sr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=an(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=sr(e,this.array)),e}setW(t,e){return this.normalized&&(e=an(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=an(e,this.array),n=an(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=an(e,this.array),n=an(n,this.array),s=an(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=an(e,this.array),n=an(n,this.array),s=an(s,this.array),r=an(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Bl&&(t.usage=this.usage),t}};var _r=class extends en{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var yr=class extends en{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ne=class extends en{constructor(t,e,n){super(new Float32Array(t),e,n)}},xf=0,En=new ye,El=new Je,As=new F,xn=new Ci,lr=new Ci,ke=new F,xe=class i extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xf++}),this.uuid=Ur(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ac(t)?yr:_r)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ie().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return En.makeRotationFromQuaternion(t),this.applyMatrix4(En),this}rotateX(t){return En.makeRotationX(t),this.applyMatrix4(En),this}rotateY(t){return En.makeRotationY(t),this.applyMatrix4(En),this}rotateZ(t){return En.makeRotationZ(t),this.applyMatrix4(En),this}translate(t,e,n){return En.makeTranslation(t,e,n),this.applyMatrix4(En),this}scale(t,e,n){return En.makeScale(t,e,n),this.applyMatrix4(En),this}lookAt(t){return El.lookAt(t),El.updateMatrix(),this.applyMatrix4(El.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(As).negate(),this.translate(As.x,As.y,As.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ne(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];xn.setFromBufferAttribute(r),this.morphTargetsRelative?(ke.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint(ke),ke.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(ke)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Us);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(xn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];lr.setFromBufferAttribute(a),this.morphTargetsRelative?(ke.addVectors(xn.min,lr.min),xn.expandByPoint(ke),ke.addVectors(xn.max,lr.max),xn.expandByPoint(ke)):(xn.expandByPoint(lr.min),xn.expandByPoint(lr.max))}xn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)ke.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ke));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)ke.fromBufferAttribute(a,l),c&&(As.fromBufferAttribute(t,l),ke.add(As)),s=Math.max(s,n.distanceToSquared(ke))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new en(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let P=0;P<n.count;P++)a[P]=new F,c[P]=new F;let l=new F,h=new F,f=new F,d=new Xt,p=new Xt,g=new Xt,x=new F,m=new F;function u(P,M,y){l.fromBufferAttribute(n,P),h.fromBufferAttribute(n,M),f.fromBufferAttribute(n,y),d.fromBufferAttribute(r,P),p.fromBufferAttribute(r,M),g.fromBufferAttribute(r,y),h.sub(l),f.sub(l),p.sub(d),g.sub(d);let T=1/(p.x*g.y-g.x*p.y);isFinite(T)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(f,-p.y).multiplyScalar(T),m.copy(f).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(T),a[P].add(x),a[M].add(x),a[y].add(x),c[P].add(m),c[M].add(m),c[y].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let P=0,M=v.length;P<M;++P){let y=v[P],T=y.start,D=y.count;for(let k=T,O=T+D;k<O;k+=3)u(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let S=new F,_=new F,E=new F,b=new F;function A(P){E.fromBufferAttribute(s,P),b.copy(E);let M=a[P];S.copy(M),S.sub(E.multiplyScalar(E.dot(M))).normalize(),_.crossVectors(b,M);let T=_.dot(c[P])<0?-1:1;o.setXYZW(P,S.x,S.y,S.z,T)}for(let P=0,M=v.length;P<M;++P){let y=v[P],T=y.start,D=y.count;for(let k=T,O=T+D;k<O;k+=3)A(t.getX(k+0)),A(t.getX(k+1)),A(t.getX(k+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new en(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new F,r=new F,o=new F,a=new F,c=new F,l=new F,h=new F,f=new F;if(t)for(let d=0,p=t.count;d<p;d+=3){let g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ke.fromBufferAttribute(t,e),ke.normalize(),t.setXYZ(e,ke.x,ke.y,ke.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,f=a.normalized,d=new l.constructor(c.length*h),p=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?p=c[x]*a.data.stride+a.offset:p=c[x]*h;for(let u=0;u<h;u++)d[g++]=l[p++]}return new en(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){let d=l[h],p=t(d,n);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,d=l.length;f<d;f++){let p=l[f];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let d=0,p=f.length;d<p;d++)h.push(f[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},$c=new ye,Gi=new Co,ao=new Us,Kc=new F,lo=new F,co=new F,ho=new F,Al=new F,uo=new F,jc=new F,fo=new F,de=class extends Je{constructor(t=new xe,e=new Ue){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){uo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],f=r[c];h!==0&&(Al.fromBufferAttribute(f,t),o?uo.addScaledVector(Al,h):uo.addScaledVector(Al.sub(e),h))}e.add(uo)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ao.copy(n.boundingSphere),ao.applyMatrix4(r),Gi.copy(t.ray).recast(t.near),!(ao.containsPoint(Gi.origin)===!1&&(Gi.intersectSphere(ao,Kc)===null||Gi.origin.distanceToSquared(Kc)>(t.far-t.near)**2))&&($c.copy(r).invert(),Gi.copy(t.ray).applyMatrix4($c),!(n.boundingBox!==null&&Gi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Gi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],u=o[m.materialIndex],v=Math.max(m.start,p.start),S=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let _=v,E=S;_<E;_+=3){let b=a.getX(_),A=a.getX(_+1),P=a.getX(_+2);s=po(this,u,t,n,l,h,f,b,A,P),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=g,u=x;m<u;m+=3){let v=a.getX(m),S=a.getX(m+1),_=a.getX(m+2);s=po(this,o,t,n,l,h,f,v,S,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],u=o[m.materialIndex],v=Math.max(m.start,p.start),S=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let _=v,E=S;_<E;_+=3){let b=_,A=_+1,P=_+2;s=po(this,u,t,n,l,h,f,b,A,P),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let m=g,u=x;m<u;m+=3){let v=m,S=m+1,_=m+2;s=po(this,o,t,n,l,h,f,v,S,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function _f(i,t,e,n,s,r,o,a){let c;if(t.side===nn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===hi,a),c===null)return null;fo.copy(a),fo.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(fo);return l<e.near||l>e.far?null:{distance:l,point:fo.clone(),object:i}}function po(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,lo),i.getVertexPosition(c,co),i.getVertexPosition(l,ho);let h=_f(i,t,e,n,lo,co,ho,jc);if(h){let f=new F;Ti.getBarycoord(jc,lo,co,ho,f),s&&(h.uv=Ti.getInterpolatedAttribute(s,a,c,l,f,new Xt)),r&&(h.uv1=Ti.getInterpolatedAttribute(r,a,c,l,f,new Xt)),o&&(h.normal=Ti.getInterpolatedAttribute(o,a,c,l,f,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new F,materialIndex:0};Ti.getNormal(lo,co,ho,d.normal),h.face=d,h.barycoord=f}return h}var $n=class i extends xe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],f=[],d=0,p=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ne(l,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(f,2));function g(x,m,u,v,S,_,E,b,A,P,M){let y=_/A,T=E/P,D=_/2,k=E/2,O=b/2,N=A+1,U=P+1,z=0,B=0,K=new F;for(let $=0;$<U;$++){let et=$*T-k;for(let pt=0;pt<N;pt++){let bt=pt*y-D;K[x]=bt*v,K[m]=et*S,K[u]=O,l.push(K.x,K.y,K.z),K[x]=0,K[m]=0,K[u]=b>0?1:-1,h.push(K.x,K.y,K.z),f.push(pt/A),f.push(1-$/P),z+=1}}for(let $=0;$<P;$++)for(let et=0;et<A;et++){let pt=d+et+N*$,bt=d+et+N*($+1),Bt=d+(et+1)+N*($+1),It=d+(et+1)+N*$;c.push(pt,bt,It),c.push(bt,Bt,It),B+=6}a.addGroup(p,B,M),p+=B,d+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function as(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function $e(i){let t={};for(let e=0;e<i.length;e++){let n=as(i[e]);for(let s in n)t[s]=n[s]}return t}function yf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function lc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}var Jh={clone:as,merge:$e},vf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,kn=class extends Ri{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vf,this.fragmentShader=Mf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=as(t.uniforms),this.uniformsGroups=yf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},vr=class extends Je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ye,this.projectionMatrix=new ye,this.projectionMatrixInverse=new ye,this.coordinateSystem=On,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},wi=new F,Qc=new Xt,th=new Xt,De=class extends vr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=wo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ol*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return wo*2*Math.atan(Math.tan(ol*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(wi.x,wi.y).multiplyScalar(-t/wi.z),wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(wi.x,wi.y).multiplyScalar(-t/wi.z)}getViewSize(t,e){return this.getViewBounds(t,Qc,th),e.subVectors(th,Qc)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ol*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Cs=-90,Rs=1,Ro=class extends Je{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new De(Cs,Rs,t,e);s.layers=this.layers,this.add(s);let r=new De(Cs,Rs,t,e);r.layers=this.layers,this.add(r);let o=new De(Cs,Rs,t,e);o.layers=this.layers,this.add(o);let a=new De(Cs,Rs,t,e);a.layers=this.layers,this.add(a);let c=new De(Cs,Rs,t,e);c.layers=this.layers,this.add(c);let l=new De(Cs,Rs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===On)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===pr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,d,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Mr=class extends ln{constructor(t=[],e=rs,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Io=class extends Jn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Mr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new $n(5,5,5),r=new kn({name:"CubemapFromEquirect",uniforms:as(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:pi});r.uniforms.tEquirect.value=e;let o=new de(s,r),a=e.minFilter;return e.minFilter===Di&&(e.minFilter=Bn),new Ro(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},ae=class extends Je{constructor(){super(),this.isGroup=!0,this.type="Group"}},Sf={type:"move"},Fs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),u=this._getHandJoint(l,x);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=h.position.distanceTo(f.position),p=.02,g=.005;l.inputState.pinching&&d>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Sf)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ae;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var Ji=class extends Je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _n,this.environmentIntensity=1,this.environmentRotation=new _n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Cl=new F,bf=new F,wf=new ie,Zn=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Cl.subVectors(n,e).cross(bf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Cl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||wf.getNormalMatrix(t),s=this.coplanarPoint(Cl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Wi=new Us,Tf=new Xt(.5,.5),mo=new F,Ns=class{constructor(t=new Zn,e=new Zn,n=new Zn,s=new Zn,r=new Zn,o=new Zn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=On,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],f=r[5],d=r[6],p=r[7],g=r[8],x=r[9],m=r[10],u=r[11],v=r[12],S=r[13],_=r[14],E=r[15];if(s[0].setComponents(l-o,p-h,u-g,E-v).normalize(),s[1].setComponents(l+o,p+h,u+g,E+v).normalize(),s[2].setComponents(l+a,p+f,u+x,E+S).normalize(),s[3].setComponents(l-a,p-f,u-x,E-S).normalize(),n)s[4].setComponents(c,d,m,_).normalize(),s[5].setComponents(l-c,p-d,u-m,E-_).normalize();else if(s[4].setComponents(l-c,p-d,u-m,E-_).normalize(),e===On)s[5].setComponents(l+c,p+d,u+m,E+_).normalize();else if(e===pr)s[5].setComponents(c,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Wi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Wi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Wi)}intersectsSprite(t){Wi.center.set(0,0,0);let e=Tf.distanceTo(t.center);return Wi.radius=.7071067811865476+e,Wi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Wi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(mo.x=s.normal.x>0?t.max.x:t.min.x,mo.y=s.normal.y>0?t.max.y:t.min.y,mo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(mo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var $i=class extends ln{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Sr=class extends ln{constructor(t,e,n=Ui,s,r,o,a=An,c=An,l,h=Ps,f=1){if(h!==Ps&&h!==Gs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ds(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},br=class extends ln{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Kn=class i extends xe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new F,h=new Xt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let p=n+f/e*s;l.x=t*Math.cos(p),l.y=t*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ne(o,3)),this.setAttribute("normal",new ne(a,3)),this.setAttribute("uv",new ne(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Xe=class i extends xe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],p=[],g=0,x=[],m=n/2,u=0;v(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new ne(f,3)),this.setAttribute("normal",new ne(d,3)),this.setAttribute("uv",new ne(p,2));function v(){let _=new F,E=new F,b=0,A=(e-t)/n;for(let P=0;P<=r;P++){let M=[],y=P/r,T=y*(e-t)+t;for(let D=0;D<=s;D++){let k=D/s,O=k*c+a,N=Math.sin(O),U=Math.cos(O);E.x=T*N,E.y=-y*n+m,E.z=T*U,f.push(E.x,E.y,E.z),_.set(N,A,U).normalize(),d.push(_.x,_.y,_.z),p.push(k,1-y),M.push(g++)}x.push(M)}for(let P=0;P<s;P++)for(let M=0;M<r;M++){let y=x[M][P],T=x[M+1][P],D=x[M+1][P+1],k=x[M][P+1];(t>0||M!==0)&&(h.push(y,T,k),b+=3),(e>0||M!==r-1)&&(h.push(T,D,k),b+=3)}l.addGroup(u,b,0),u+=b}function S(_){let E=g,b=new Xt,A=new F,P=0,M=_===!0?t:e,y=_===!0?1:-1;for(let D=1;D<=s;D++)f.push(0,m*y,0),d.push(0,y,0),p.push(.5,.5),g++;let T=g;for(let D=0;D<=s;D++){let O=D/s*c+a,N=Math.cos(O),U=Math.sin(O);A.x=M*U,A.y=m*y,A.z=M*N,f.push(A.x,A.y,A.z),d.push(0,y,0),b.x=N*.5+.5,b.y=U*.5*y+.5,p.push(b.x,b.y),g++}for(let D=0;D<s;D++){let k=E+D,O=T+D;_===!0?h.push(O,O+1,k):h.push(O+1,O,k),P+=3}l.addGroup(u,P,_===!0?1:2),u+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Vn=class i extends Xe{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Os=class i extends xe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new ne(r,3)),this.setAttribute("normal",new ne(r.slice(),3)),this.setAttribute("uv",new ne(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let S=new F,_=new F,E=new F;for(let b=0;b<e.length;b+=3)p(e[b+0],S),p(e[b+1],_),p(e[b+2],E),c(S,_,E,v)}function c(v,S,_,E){let b=E+1,A=[];for(let P=0;P<=b;P++){A[P]=[];let M=v.clone().lerp(_,P/b),y=S.clone().lerp(_,P/b),T=b-P;for(let D=0;D<=T;D++)D===0&&P===b?A[P][D]=M:A[P][D]=M.clone().lerp(y,D/T)}for(let P=0;P<b;P++)for(let M=0;M<2*(b-P)-1;M++){let y=Math.floor(M/2);M%2===0?(d(A[P][y+1]),d(A[P+1][y]),d(A[P][y])):(d(A[P][y+1]),d(A[P+1][y+1]),d(A[P+1][y]))}}function l(v){let S=new F;for(let _=0;_<r.length;_+=3)S.x=r[_+0],S.y=r[_+1],S.z=r[_+2],S.normalize().multiplyScalar(v),r[_+0]=S.x,r[_+1]=S.y,r[_+2]=S.z}function h(){let v=new F;for(let S=0;S<r.length;S+=3){v.x=r[S+0],v.y=r[S+1],v.z=r[S+2];let _=m(v)/2/Math.PI+.5,E=u(v)/Math.PI+.5;o.push(_,1-E)}g(),f()}function f(){for(let v=0;v<o.length;v+=6){let S=o[v+0],_=o[v+2],E=o[v+4],b=Math.max(S,_,E),A=Math.min(S,_,E);b>.9&&A<.1&&(S<.2&&(o[v+0]+=1),_<.2&&(o[v+2]+=1),E<.2&&(o[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function p(v,S){let _=v*3;S.x=t[_+0],S.y=t[_+1],S.z=t[_+2]}function g(){let v=new F,S=new F,_=new F,E=new F,b=new Xt,A=new Xt,P=new Xt;for(let M=0,y=0;M<r.length;M+=9,y+=6){v.set(r[M+0],r[M+1],r[M+2]),S.set(r[M+3],r[M+4],r[M+5]),_.set(r[M+6],r[M+7],r[M+8]),b.set(o[y+0],o[y+1]),A.set(o[y+2],o[y+3]),P.set(o[y+4],o[y+5]),E.copy(v).add(S).add(_).divideScalar(3);let T=m(E);x(b,y+0,v,T),x(A,y+2,S,T),x(P,y+4,_,T)}}function x(v,S,_,E){E<0&&v.x===1&&(o[S]=v.x-1),_.x===0&&_.z===0&&(o[S]=E/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function u(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},wr=class i extends Os{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Cn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,p=(o-h)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Xt:new F);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new F,s=[],r=[],o=[],a=new F,c=new ye;for(let p=0;p<=t;p++){let g=p/t;s[p]=this.getTangentAt(g,new F)}r[0]=new F,o[0]=new F;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ce(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(ce(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Tr=class extends Cn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Xt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,p=l-this.aY;c=d*h-p*f+this.aX,l=d*f+p*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Po=class extends Tr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function cc(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,f){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,p=(a-o)/h-(c-o)/(h+f)+(c-a)/f;d*=h,p*=h,s(o,a,d,p)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var go=new F,Rl=new cc,Il=new cc,Pl=new cc,fi=class extends Cn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new F){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(go.subVectors(s[0],s[1]).add(s[0]),l=go);let f=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(go.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=go),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(f),p),x=Math.pow(f.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Rl.initNonuniformCatmullRom(l.x,f.x,d.x,h.x,g,x,m),Il.initNonuniformCatmullRom(l.y,f.y,d.y,h.y,g,x,m),Pl.initNonuniformCatmullRom(l.z,f.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Rl.initCatmullRom(l.x,f.x,d.x,h.x,this.tension),Il.initCatmullRom(l.y,f.y,d.y,h.y,this.tension),Pl.initCatmullRom(l.z,f.z,d.z,h.z,this.tension));return n.set(Rl.calc(c),Il.calc(c),Pl.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function eh(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Ef(i,t){let e=1-i;return e*e*t}function Af(i,t){return 2*(1-i)*i*t}function Cf(i,t){return i*i*t}function hr(i,t,e,n){return Ef(i,t)+Af(i,e)+Cf(i,n)}function Rf(i,t){let e=1-i;return e*e*e*t}function If(i,t){let e=1-i;return 3*e*e*i*t}function Pf(i,t){return 3*(1-i)*i*i*t}function Lf(i,t){return i*i*i*t}function ur(i,t,e,n,s){return Rf(i,t)+If(i,e)+Pf(i,n)+Lf(i,s)}var Lo=class extends Cn{constructor(t=new Xt,e=new Xt,n=new Xt,s=new Xt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Xt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ur(t,s.x,r.x,o.x,a.x),ur(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Do=class extends Cn{constructor(t=new F,e=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ur(t,s.x,r.x,o.x,a.x),ur(t,s.y,r.y,o.y,a.y),ur(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Uo=class extends Cn{constructor(t=new Xt,e=new Xt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Xt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Xt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fo=class extends Cn{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},No=class extends Cn{constructor(t=new Xt,e=new Xt,n=new Xt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Xt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(hr(t,s.x,r.x,o.x),hr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Er=class extends Cn{constructor(t=new F,e=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(hr(t,s.x,r.x,o.x),hr(t,s.y,r.y,o.y),hr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Oo=class extends Cn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Xt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(eh(a,c.x,l.x,h.x,f.x),eh(a,c.y,l.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Xt().fromArray(s))}return this}},Df=Object.freeze({__proto__:null,ArcCurve:Po,CatmullRomCurve3:fi,CubicBezierCurve:Lo,CubicBezierCurve3:Do,EllipseCurve:Tr,LineCurve:Uo,LineCurve3:Fo,QuadraticBezierCurve:No,QuadraticBezierCurve3:Er,SplineCurve:Oo});var Ki=class i extends Os{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var ji=class i extends Os{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},di=class i extends xe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,f=t/a,d=e/c,p=[],g=[],x=[],m=[];for(let u=0;u<h;u++){let v=u*d-o;for(let S=0;S<l;S++){let _=S*f-r;g.push(_,-v,0),x.push(0,0,1),m.push(S/a),m.push(1-u/c)}}for(let u=0;u<c;u++)for(let v=0;v<a;v++){let S=v+l*u,_=v+l*(u+1),E=v+1+l*(u+1),b=v+1+l*u;p.push(S,_,b),p.push(_,E,b)}this.setIndex(p),this.setAttribute("position",new ne(g,3)),this.setAttribute("normal",new ne(x,3)),this.setAttribute("uv",new ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Ii=class i extends xe{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],f=t,d=(e-t)/s,p=new F,g=new Xt;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let u=r+m/n*o;p.x=f*Math.cos(u),p.y=f*Math.sin(u),c.push(p.x,p.y,p.z),l.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,h.push(g.x,g.y)}f+=d}for(let x=0;x<s;x++){let m=x*(n+1);for(let u=0;u<n;u++){let v=u+m,S=v,_=v+n+1,E=v+n+2,b=v+1;a.push(S,_,b),a.push(_,E,b)}}this.setIndex(a),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(l,3)),this.setAttribute("uv",new ne(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Qi=class i extends xe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],f=new F,d=new F,p=[],g=[],x=[],m=[];for(let u=0;u<=n;u++){let v=[],S=u/n,_=0;u===0&&o===0?_=.5/e:u===n&&c===Math.PI&&(_=-.5/e);for(let E=0;E<=e;E++){let b=E/e;f.x=-t*Math.cos(s+b*r)*Math.sin(o+S*a),f.y=t*Math.cos(o+S*a),f.z=t*Math.sin(s+b*r)*Math.sin(o+S*a),g.push(f.x,f.y,f.z),d.copy(f).normalize(),x.push(d.x,d.y,d.z),m.push(b+_,1-S),v.push(l++)}h.push(v)}for(let u=0;u<n;u++)for(let v=0;v<e;v++){let S=h[u][v+1],_=h[u][v],E=h[u+1][v],b=h[u+1][v+1];(u!==0||o>0)&&p.push(S,_,b),(u!==n-1||c<Math.PI)&&p.push(_,E,b)}this.setIndex(p),this.setAttribute("position",new ne(g,3)),this.setAttribute("normal",new ne(x,3)),this.setAttribute("uv",new ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Rn=class i extends xe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new F,f=new F,d=new F;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){let x=g/s*r,m=p/n*Math.PI*2;f.x=(t+e*Math.cos(m))*Math.cos(x),f.y=(t+e*Math.cos(m))*Math.sin(x),f.z=e*Math.sin(m),a.push(f.x,f.y,f.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(f,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){let x=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,u=(s+1)*(p-1)+g,v=(s+1)*p+g;o.push(x,m,v),o.push(m,u,v)}this.setIndex(o),this.setAttribute("position",new ne(a,3)),this.setAttribute("normal",new ne(c,3)),this.setAttribute("uv",new ne(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ts=class i extends xe{constructor(t=new Er(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new F,c=new F,l=new Xt,h=new F,f=[],d=[],p=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new ne(f,3)),this.setAttribute("normal",new ne(d,3)),this.setAttribute("uv",new ne(p,2));function x(){for(let S=0;S<e;S++)m(S);m(r===!1?e:0),v(),u()}function m(S){h=t.getPointAt(S/e,h);let _=o.normals[S],E=o.binormals[S];for(let b=0;b<=s;b++){let A=b/s*Math.PI*2,P=Math.sin(A),M=-Math.cos(A);c.x=M*_.x+P*E.x,c.y=M*_.y+P*E.y,c.z=M*_.z+P*E.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,f.push(a.x,a.y,a.z)}}function u(){for(let S=1;S<=e;S++)for(let _=1;_<=s;_++){let E=(s+1)*(S-1)+(_-1),b=(s+1)*S+(_-1),A=(s+1)*S+_,P=(s+1)*(S-1)+_;g.push(E,b,P),g.push(b,A,P)}}function v(){for(let S=0;S<=e;S++)for(let _=0;_<=s;_++)l.x=S/e,l.y=_/s,p.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Df[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Hn=class extends Ri{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ic,this.normalScale=new Xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Bo=class extends Ri{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},zo=class extends Ri{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function xo(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Uf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var es=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ko=class extends es{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ul,endingEnd:Ul}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Fl:r=t,a=2*e-n;break;case Nl:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Fl:o=t,c=2*n-e;break;case Nl:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,u=-d*m+2*d*x-d*g,v=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,S=(-1-p)*m+(1.5+p)*x+.5*g,_=p*m-p*x;for(let E=0;E!==a;++E)r[E]=u*o[h+E]+v*o[l+E]+S*o[c+E]+_*o[f+E];return r}},Vo=class extends es{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),f=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*f+o[c+d]*h;return r}},Ho=class extends es{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},yn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=xo(e,this.TimeBufferType),this.values=xo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:xo(t.times,Array),values:xo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ho(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Vo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ko(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case fr:e=this.InterpolantFactoryMethodDiscrete;break;case bo:e=this.InterpolantFactoryMethodLinear;break;case _o:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fr;case this.InterpolantFactoryMethodLinear:return bo;case this.InterpolantFactoryMethodSmooth:return _o}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Uf(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===_o,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let f=a*n,d=f-n,p=f+n;for(let g=0;g!==n;++g){let x=e[f+g];if(x!==e[d+g]||x!==e[p+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*n,d=o*n;for(let p=0;p!==n;++p)e[d+p]=e[f+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};yn.prototype.ValueTypeName="";yn.prototype.TimeBufferType=Float32Array;yn.prototype.ValueBufferType=Float32Array;yn.prototype.DefaultInterpolation=bo;var Pi=class extends yn{constructor(t,e,n){super(t,e,n)}};Pi.prototype.ValueTypeName="bool";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=fr;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var Go=class extends yn{constructor(t,e,n,s){super(t,e,n,s)}};Go.prototype.ValueTypeName="color";var Wo=class extends yn{constructor(t,e,n,s){super(t,e,n,s)}};Wo.prototype.ValueTypeName="number";var Xo=class extends es{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)zn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Ar=class extends yn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Xo(this.times,this.values,this.getValueSize(),t)}};Ar.prototype.ValueTypeName="quaternion";Ar.prototype.InterpolantFactoryMethodSmooth=void 0;var Li=class extends yn{constructor(t,e,n){super(t,e,n)}};Li.prototype.ValueTypeName="string";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=fr;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var qo=class extends yn{constructor(t,e,n,s){super(t,e,n,s)}};qo.prototype.ValueTypeName="vector";var Yo=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=l.length;f<d;f+=2){let p=l[f],g=l[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},$h=new Yo,Zo=class{constructor(t){this.manager=t!==void 0?t:$h,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Zo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Bs=class extends Je{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new se(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ns=class extends Bs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new se(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ll=new ye,nh=new F,ih=new F,Jo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xt(512,512),this.mapType=Gn,this.map=null,this.mapPass=null,this.matrix=new ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ns,this._frameExtents=new Xt(1,1),this._viewportCount=1,this._viewports=[new pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;nh.setFromMatrixPosition(t.matrixWorld),e.position.copy(nh),ih.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ih),e.updateMatrixWorld(),Ll.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ll,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ll)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var sh=new ye,cr=new F,Dl=new F,zl=class extends Jo{constructor(){super(new De(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Xt(4,2),this._viewportCount=6,this._viewports=[new pe(2,1,1,1),new pe(0,1,1,1),new pe(3,1,1,1),new pe(1,1,1,1),new pe(3,0,1,1),new pe(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),cr.setFromMatrixPosition(t.matrixWorld),n.position.copy(cr),Dl.copy(n.position),Dl.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Dl),n.updateMatrixWorld(),s.makeTranslation(-cr.x,-cr.y,-cr.z),sh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sh,n.coordinateSystem,n.reversedDepth)}},zs=class extends Bs{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new zl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},is=class extends vr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},kl=class extends Jo{constructor(){super(new is(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ss=class extends Bs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.target=new Je,this.shadow=new kl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var $o=class extends De{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var hc="\\[\\]\\.:\\/",Ff=new RegExp("["+hc+"]","g"),uc="[^"+hc+"]",Nf="[^"+hc.replace("\\.","")+"]",Of=/((?:WC+[\/:])*)/.source.replace("WC",uc),Bf=/(WCOD+)?/.source.replace("WCOD",Nf),zf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",uc),kf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",uc),Vf=new RegExp("^"+Of+Bf+zf+kf+"$"),Hf=["material","materials","bones","map"],Vl=class{constructor(t,e,n){let s=n||Se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Se=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ff,"")}static parseTrackName(t){let e=Vf.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Hf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Se.Composite=Vl;Se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Se.prototype.GetterByBindingType=[Se.prototype._getValue_direct,Se.prototype._getValue_array,Se.prototype._getValue_arrayElement,Se.prototype._getValue_toArray];Se.prototype.SetterByBindingTypeAndVersioning=[[Se.prototype._setValue_direct,Se.prototype._setValue_direct_setNeedsUpdate,Se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_array,Se.prototype._setValue_array_setNeedsUpdate,Se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_arrayElement,Se.prototype._setValue_arrayElement_setNeedsUpdate,Se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_fromArray,Se.prototype._setValue_fromArray_setNeedsUpdate,Se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var sx=new Float32Array(1);function fc(i,t,e,n){let s=Gf(n);switch(e){case Ql:return i*t;case ec:return i*t/s.components*s.byteLength;case ha:return i*t/s.components*s.byteLength;case nc:return i*t*2/s.components*s.byteLength;case ua:return i*t*2/s.components*s.byteLength;case tc:return i*t*3/s.components*s.byteLength;case In:return i*t*4/s.components*s.byteLength;case fa:return i*t*4/s.components*s.byteLength;case Ir:case Pr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Lr:case Dr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case pa:case ga:return Math.max(i,16)*Math.max(t,8)/4;case da:case ma:return Math.max(i,8)*Math.max(t,8)/2;case xa:case _a:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ya:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case va:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ma:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Sa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ba:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case wa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ta:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ea:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Aa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ca:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ra:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ia:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Pa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case La:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Da:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ua:case Fa:case Na:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Oa:case Ba:return Math.ceil(i/4)*Math.ceil(t/4)*8;case za:case ka:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Gf(i){switch(i){case Gn:case Jl:return{byteLength:1,components:1};case ks:case $l:case Vs:return{byteLength:2,components:1};case la:case ca:return{byteLength:2,components:4};case Ui:case aa:case Qn:return{byteLength:4,components:1};case Kl:case jl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function vu(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Xf(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,f=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){let h=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,h);else{f.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<f.length;p++){let g=f[d],x=f[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,f[d]=x)}f.length=d+1;for(let p=0,g=f.length;p<g;p++){let x=f[p];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var qf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yf=`#ifdef USE_ALPHAHASH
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
#endif`,Zf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$f=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jf=`#ifdef USE_AOMAP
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
#endif`,Qf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,td=`#ifdef USE_BATCHING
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
#endif`,ed=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,nd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,id=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rd=`#ifdef USE_IRIDESCENCE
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
#endif`,od=`#ifdef USE_BUMPMAP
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
#endif`,ad=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ld=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ud=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,fd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,dd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,pd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,md=`#define PI 3.141592653589793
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
} // validated`,gd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,xd=`vec3 transformedNormal = objectNormal;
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
#endif`,_d=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Md=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sd="gl_FragColor = linearToOutputTexel( gl_FragColor );",bd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wd=`#ifdef USE_ENVMAP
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
#endif`,Td=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ed=`#ifdef USE_ENVMAP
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
#endif`,Ad=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cd=`#ifdef USE_ENVMAP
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
#endif`,Rd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Id=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ld=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Dd=`#ifdef USE_GRADIENTMAP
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
}`,Ud=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Nd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Od=`uniform bool receiveShadow;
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
#endif`,Bd=`#ifdef USE_ENVMAP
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
#endif`,zd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gd=`PhysicalMaterial material;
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
#endif`,Wd=`struct PhysicalMaterial {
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
}`,Xd=`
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
#endif`,qd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Yd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$d=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ep=`#if defined( USE_POINTS_UV )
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
#endif`,np=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ip=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,op=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ap=`#ifdef USE_MORPHTARGETS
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
#endif`,lp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,up=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,pp=`#ifdef USE_NORMALMAP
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
#endif`,mp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_p=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Mp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Sp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ep=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ap=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ip=`float getShadowMask() {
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
}`,Pp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Lp=`#ifdef USE_SKINNING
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
#endif`,Dp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Up=`#ifdef USE_SKINNING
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
#endif`,Fp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Np=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Op=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Bp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zp=`#ifdef USE_TRANSMISSION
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
#endif`,kp=`#ifdef USE_TRANSMISSION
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
#endif`,Vp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Xp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qp=`uniform sampler2D t2D;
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
}`,Yp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Jp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$p=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kp=`#include <common>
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
}`,jp=`#if DEPTH_PACKING == 3200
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
}`,Qp=`#define DISTANCE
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
}`,tm=`#define DISTANCE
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
}`,em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,im=`uniform float scale;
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
}`,sm=`uniform vec3 diffuse;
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
}`,rm=`#include <common>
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
}`,om=`uniform vec3 diffuse;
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
}`,am=`#define LAMBERT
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
}`,lm=`#define LAMBERT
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
}`,cm=`#define MATCAP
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
}`,hm=`#define MATCAP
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
}`,um=`#define NORMAL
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
}`,fm=`#define NORMAL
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
}`,dm=`#define PHONG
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
}`,pm=`#define PHONG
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
}`,mm=`#define STANDARD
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
}`,gm=`#define STANDARD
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
}`,xm=`#define TOON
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
}`,_m=`#define TOON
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
}`,ym=`uniform float size;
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
}`,vm=`uniform vec3 diffuse;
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
}`,Mm=`#include <common>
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
}`,Sm=`uniform vec3 color;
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
}`,bm=`uniform float rotation;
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
}`,wm=`uniform vec3 diffuse;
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
}`,re={alphahash_fragment:qf,alphahash_pars_fragment:Yf,alphamap_fragment:Zf,alphamap_pars_fragment:Jf,alphatest_fragment:$f,alphatest_pars_fragment:Kf,aomap_fragment:jf,aomap_pars_fragment:Qf,batching_pars_vertex:td,batching_vertex:ed,begin_vertex:nd,beginnormal_vertex:id,bsdfs:sd,iridescence_fragment:rd,bumpmap_pars_fragment:od,clipping_planes_fragment:ad,clipping_planes_pars_fragment:ld,clipping_planes_pars_vertex:cd,clipping_planes_vertex:hd,color_fragment:ud,color_pars_fragment:fd,color_pars_vertex:dd,color_vertex:pd,common:md,cube_uv_reflection_fragment:gd,defaultnormal_vertex:xd,displacementmap_pars_vertex:_d,displacementmap_vertex:yd,emissivemap_fragment:vd,emissivemap_pars_fragment:Md,colorspace_fragment:Sd,colorspace_pars_fragment:bd,envmap_fragment:wd,envmap_common_pars_fragment:Td,envmap_pars_fragment:Ed,envmap_pars_vertex:Ad,envmap_physical_pars_fragment:Bd,envmap_vertex:Cd,fog_vertex:Rd,fog_pars_vertex:Id,fog_fragment:Pd,fog_pars_fragment:Ld,gradientmap_pars_fragment:Dd,lightmap_pars_fragment:Ud,lights_lambert_fragment:Fd,lights_lambert_pars_fragment:Nd,lights_pars_begin:Od,lights_toon_fragment:zd,lights_toon_pars_fragment:kd,lights_phong_fragment:Vd,lights_phong_pars_fragment:Hd,lights_physical_fragment:Gd,lights_physical_pars_fragment:Wd,lights_fragment_begin:Xd,lights_fragment_maps:qd,lights_fragment_end:Yd,logdepthbuf_fragment:Zd,logdepthbuf_pars_fragment:Jd,logdepthbuf_pars_vertex:$d,logdepthbuf_vertex:Kd,map_fragment:jd,map_pars_fragment:Qd,map_particle_fragment:tp,map_particle_pars_fragment:ep,metalnessmap_fragment:np,metalnessmap_pars_fragment:ip,morphinstance_vertex:sp,morphcolor_vertex:rp,morphnormal_vertex:op,morphtarget_pars_vertex:ap,morphtarget_vertex:lp,normal_fragment_begin:cp,normal_fragment_maps:hp,normal_pars_fragment:up,normal_pars_vertex:fp,normal_vertex:dp,normalmap_pars_fragment:pp,clearcoat_normal_fragment_begin:mp,clearcoat_normal_fragment_maps:gp,clearcoat_pars_fragment:xp,iridescence_pars_fragment:_p,opaque_fragment:yp,packing:vp,premultiplied_alpha_fragment:Mp,project_vertex:Sp,dithering_fragment:bp,dithering_pars_fragment:wp,roughnessmap_fragment:Tp,roughnessmap_pars_fragment:Ep,shadowmap_pars_fragment:Ap,shadowmap_pars_vertex:Cp,shadowmap_vertex:Rp,shadowmask_pars_fragment:Ip,skinbase_vertex:Pp,skinning_pars_vertex:Lp,skinning_vertex:Dp,skinnormal_vertex:Up,specularmap_fragment:Fp,specularmap_pars_fragment:Np,tonemapping_fragment:Op,tonemapping_pars_fragment:Bp,transmission_fragment:zp,transmission_pars_fragment:kp,uv_pars_fragment:Vp,uv_pars_vertex:Hp,uv_vertex:Gp,worldpos_vertex:Wp,background_vert:Xp,background_frag:qp,backgroundCube_vert:Yp,backgroundCube_frag:Zp,cube_vert:Jp,cube_frag:$p,depth_vert:Kp,depth_frag:jp,distanceRGBA_vert:Qp,distanceRGBA_frag:tm,equirect_vert:em,equirect_frag:nm,linedashed_vert:im,linedashed_frag:sm,meshbasic_vert:rm,meshbasic_frag:om,meshlambert_vert:am,meshlambert_frag:lm,meshmatcap_vert:cm,meshmatcap_frag:hm,meshnormal_vert:um,meshnormal_frag:fm,meshphong_vert:dm,meshphong_frag:pm,meshphysical_vert:mm,meshphysical_frag:gm,meshtoon_vert:xm,meshtoon_frag:_m,points_vert:ym,points_frag:vm,shadow_vert:Mm,shadow_frag:Sm,sprite_vert:bm,sprite_frag:wm},Ut={common:{diffuse:{value:new se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new Xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new se(16777215)},opacity:{value:1},center:{value:new Xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},ti={basic:{uniforms:$e([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:re.meshbasic_vert,fragmentShader:re.meshbasic_frag},lambert:{uniforms:$e([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new se(0)}}]),vertexShader:re.meshlambert_vert,fragmentShader:re.meshlambert_frag},phong:{uniforms:$e([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new se(0)},specular:{value:new se(1118481)},shininess:{value:30}}]),vertexShader:re.meshphong_vert,fragmentShader:re.meshphong_frag},standard:{uniforms:$e([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag},toon:{uniforms:$e([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new se(0)}}]),vertexShader:re.meshtoon_vert,fragmentShader:re.meshtoon_frag},matcap:{uniforms:$e([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:re.meshmatcap_vert,fragmentShader:re.meshmatcap_frag},points:{uniforms:$e([Ut.points,Ut.fog]),vertexShader:re.points_vert,fragmentShader:re.points_frag},dashed:{uniforms:$e([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:re.linedashed_vert,fragmentShader:re.linedashed_frag},depth:{uniforms:$e([Ut.common,Ut.displacementmap]),vertexShader:re.depth_vert,fragmentShader:re.depth_frag},normal:{uniforms:$e([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:re.meshnormal_vert,fragmentShader:re.meshnormal_frag},sprite:{uniforms:$e([Ut.sprite,Ut.fog]),vertexShader:re.sprite_vert,fragmentShader:re.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:re.background_vert,fragmentShader:re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:re.backgroundCube_vert,fragmentShader:re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:re.cube_vert,fragmentShader:re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:re.equirect_vert,fragmentShader:re.equirect_frag},distanceRGBA:{uniforms:$e([Ut.common,Ut.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:re.distanceRGBA_vert,fragmentShader:re.distanceRGBA_frag},shadow:{uniforms:$e([Ut.lights,Ut.fog,{color:{value:new se(0)},opacity:{value:1}}]),vertexShader:re.shadow_vert,fragmentShader:re.shadow_frag}};ti.physical={uniforms:$e([ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new Xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new Xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new se(0)},specularColor:{value:new se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new Xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag};var Va={r:0,b:0,g:0},ls=new _n,Tm=new ye;function Em(i,t,e,n,s,r,o){let a=new se(0),c=r===!0?0:1,l,h,f=null,d=0,p=null;function g(S){let _=S.isScene===!0?S.background:null;return _&&_.isTexture&&(_=(S.backgroundBlurriness>0?e:t).get(_)),_}function x(S){let _=!1,E=g(S);E===null?u(a,c):E&&E.isColor&&(u(E,1),_=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(S,_){let E=g(_);E&&(E.isCubeTexture||E.mapping===Cr)?(h===void 0&&(h=new de(new $n(1,1,1),new kn({name:"BackgroundCubeMaterial",uniforms:as(ti.backgroundCube.uniforms),vertexShader:ti.backgroundCube.vertexShader,fragmentShader:ti.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,A,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ls.copy(_.backgroundRotation),ls.x*=-1,ls.y*=-1,ls.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(ls.y*=-1,ls.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Tm.makeRotationFromEuler(ls)),h.material.toneMapped=ue.getTransfer(E.colorSpace)!==me,(f!==E||d!==E.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,f=E,d=E.version,p=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new de(new di(2,2),new kn({name:"BackgroundMaterial",uniforms:as(ti.background.uniforms),vertexShader:ti.background.vertexShader,fragmentShader:ti.background.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ue.getTransfer(E.colorSpace)!==me,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(f!==E||d!==E.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,f=E,d=E.version,p=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function u(S,_){S.getRGB(Va,lc(i)),n.buffers.color.setClear(Va.r,Va.g,Va.b,_,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,_=1){a.set(S),c=_,u(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,u(a,c)},render:x,addToRenderList:m,dispose:v}}function Am(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(y,T,D,k,O){let N=!1,U=f(k,D,T);r!==U&&(r=U,l(r.object)),N=p(y,k,D,O),N&&g(y,k,D,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,_(y,T,D,k),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function f(y,T,D){let k=D.wireframe===!0,O=n[y.id];O===void 0&&(O={},n[y.id]=O);let N=O[T.id];N===void 0&&(N={},O[T.id]=N);let U=N[k];return U===void 0&&(U=d(c()),N[k]=U),U}function d(y){let T=[],D=[],k=[];for(let O=0;O<e;O++)T[O]=0,D[O]=0,k[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:D,attributeDivisors:k,object:y,attributes:{},index:null}}function p(y,T,D,k){let O=r.attributes,N=T.attributes,U=0,z=D.getAttributes();for(let B in z)if(z[B].location>=0){let $=O[B],et=N[B];if(et===void 0&&(B==="instanceMatrix"&&y.instanceMatrix&&(et=y.instanceMatrix),B==="instanceColor"&&y.instanceColor&&(et=y.instanceColor)),$===void 0||$.attribute!==et||et&&$.data!==et.data)return!0;U++}return r.attributesNum!==U||r.index!==k}function g(y,T,D,k){let O={},N=T.attributes,U=0,z=D.getAttributes();for(let B in z)if(z[B].location>=0){let $=N[B];$===void 0&&(B==="instanceMatrix"&&y.instanceMatrix&&($=y.instanceMatrix),B==="instanceColor"&&y.instanceColor&&($=y.instanceColor));let et={};et.attribute=$,$&&$.data&&(et.data=$.data),O[B]=et,U++}r.attributes=O,r.attributesNum=U,r.index=k}function x(){let y=r.newAttributes;for(let T=0,D=y.length;T<D;T++)y[T]=0}function m(y){u(y,0)}function u(y,T){let D=r.newAttributes,k=r.enabledAttributes,O=r.attributeDivisors;D[y]=1,k[y]===0&&(i.enableVertexAttribArray(y),k[y]=1),O[y]!==T&&(i.vertexAttribDivisor(y,T),O[y]=T)}function v(){let y=r.newAttributes,T=r.enabledAttributes;for(let D=0,k=T.length;D<k;D++)T[D]!==y[D]&&(i.disableVertexAttribArray(D),T[D]=0)}function S(y,T,D,k,O,N,U){U===!0?i.vertexAttribIPointer(y,T,D,O,N):i.vertexAttribPointer(y,T,D,k,O,N)}function _(y,T,D,k){x();let O=k.attributes,N=D.getAttributes(),U=T.defaultAttributeValues;for(let z in N){let B=N[z];if(B.location>=0){let K=O[z];if(K===void 0&&(z==="instanceMatrix"&&y.instanceMatrix&&(K=y.instanceMatrix),z==="instanceColor"&&y.instanceColor&&(K=y.instanceColor)),K!==void 0){let $=K.normalized,et=K.itemSize,pt=t.get(K);if(pt===void 0)continue;let bt=pt.buffer,Bt=pt.type,It=pt.bytesPerElement,st=Bt===i.INT||Bt===i.UNSIGNED_INT||K.gpuType===aa;if(K.isInterleavedBufferAttribute){let ct=K.data,Tt=ct.stride,Pt=K.offset;if(ct.isInstancedInterleavedBuffer){for(let vt=0;vt<B.locationSize;vt++)u(B.location+vt,ct.meshPerAttribute);y.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let vt=0;vt<B.locationSize;vt++)m(B.location+vt);i.bindBuffer(i.ARRAY_BUFFER,bt);for(let vt=0;vt<B.locationSize;vt++)S(B.location+vt,et/B.locationSize,Bt,$,Tt*It,(Pt+et/B.locationSize*vt)*It,st)}else{if(K.isInstancedBufferAttribute){for(let ct=0;ct<B.locationSize;ct++)u(B.location+ct,K.meshPerAttribute);y.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ct=0;ct<B.locationSize;ct++)m(B.location+ct);i.bindBuffer(i.ARRAY_BUFFER,bt);for(let ct=0;ct<B.locationSize;ct++)S(B.location+ct,et/B.locationSize,Bt,$,et*It,et/B.locationSize*ct*It,st)}}else if(U!==void 0){let $=U[z];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(B.location,$);break;case 3:i.vertexAttrib3fv(B.location,$);break;case 4:i.vertexAttrib4fv(B.location,$);break;default:i.vertexAttrib1fv(B.location,$)}}}}v()}function E(){P();for(let y in n){let T=n[y];for(let D in T){let k=T[D];for(let O in k)h(k[O].object),delete k[O];delete T[D]}delete n[y]}}function b(y){if(n[y.id]===void 0)return;let T=n[y.id];for(let D in T){let k=T[D];for(let O in k)h(k[O].object),delete k[O];delete T[D]}delete n[y.id]}function A(y){for(let T in n){let D=n[T];if(D[y.id]===void 0)continue;let k=D[y.id];for(let O in k)h(k[O].object),delete k[O];delete D[y.id]}}function P(){M(),o=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:M,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function Cm(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,f){f!==0&&(i.drawArraysInstanced(n,l,h,f),e.update(h,n,f))}function a(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let p=0;for(let g=0;g<f;g++)p+=h[g];e.update(p,n,1)}function c(l,h,f,d){if(f===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,f);let g=0;for(let x=0;x<f;x++)g+=h[x]*d[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Rm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==In&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let P=A===Vs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Gn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Qn&&!P)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:_,vertexTextures:E,maxSamples:b}}function Im(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Zn,a=new ie,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let p=f.length!==0||d||n!==0||s;return s=d,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,p){let g=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,u=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let v=r?0:n,S=v*4,_=u.clippingState||null;c.value=_,_=h(g,d,S,p);for(let E=0;E!==S;++E)_[E]=e[E];u.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,d,p,g){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let u=p+x*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<u)&&(m=new Float32Array(u));for(let S=0,_=p;S!==x;++S,_+=4)o.copy(f[S]).applyMatrix4(v,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function Pm(i){let t=new WeakMap;function e(o,a){return a===sa?o.mapping=rs:a===ra&&(o.mapping=os),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===sa||a===ra)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Io(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Xs=4,Kh=[.125,.215,.35,.446,.526,.582],us=20,dc=new is,jh=new se,pc=null,mc=0,gc=0,xc=!1,hs=(1+Math.sqrt(5))/2,Ws=1/hs,Qh=[new F(-hs,Ws,0),new F(hs,Ws,0),new F(-Ws,0,hs),new F(Ws,0,hs),new F(0,hs,-Ws),new F(0,hs,Ws),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],Lm=new F,Wa=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Lm}=r;pc=this._renderer.getRenderTarget(),mc=this._renderer.getActiveCubeFace(),gc=this._renderer.getActiveMipmapLevel(),xc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=eu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(pc,mc,gc),this._renderer.xr.enabled=xc,t.scissorTest=!1,Ha(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===rs||t.mapping===os?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),pc=this._renderer.getRenderTarget(),mc=this._renderer.getActiveCubeFace(),gc=this._renderer.getActiveMipmapLevel(),xc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Bn,minFilter:Bn,generateMipmaps:!1,type:Vs,format:In,colorSpace:Zi,depthBuffer:!1},s=tu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=tu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Dm(r)),this._blurMaterial=Um(r,t,e)}return s}_compileMaterial(t){let e=new de(this._lodPlanes[0],t);this._renderer.compile(e,dc)}_sceneToCubeUV(t,e,n,s,r){let c=new De(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,p=f.toneMapping;f.getClearColor(jh),f.toneMapping=mi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let x=new Ue({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1}),m=new de(new $n,x),u=!1,v=t.background;v?v.isColor&&(x.color.copy(v),t.background=null,u=!0):(x.color.copy(jh),u=!0);for(let S=0;S<6;S++){let _=S%3;_===0?(c.up.set(0,l[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[S],r.y,r.z)):_===1?(c.up.set(0,0,l[S]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[S],r.z)):(c.up.set(0,l[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[S]));let E=this._cubeSize;Ha(s,_*E,S>2?E:0,E,E),f.setRenderTarget(s),u&&f.render(m,c),f.render(t,c)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=p,f.autoClear=d,t.background=v}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===rs||t.mapping===os;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=nu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=eu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new de(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Ha(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,dc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Qh[(s-r-1)%Qh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new de(this._lodPlanes[s],l),d=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*us-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):us;m>us&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${us}`);let u=[],v=0;for(let A=0;A<us;++A){let P=A/x,M=Math.exp(-P*P/2);u.push(M),A===0?v+=M:A<m&&(v+=2*M)}for(let A=0;A<u.length;A++)u[A]=u[A]/v;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=u,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:S}=this;d.dTheta.value=g,d.mipInt.value=S-n;let _=this._sizeLods[s],E=3*_*(s>S-Xs?s-S+Xs:0),b=4*(this._cubeSize-_);Ha(e,E,b,3*_,2*_),c.setRenderTarget(e),c.render(f,dc)}};function Dm(i){let t=[],e=[],n=[],s=i,r=i-Xs+1+Kh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Xs?c=Kh[o-i+Xs-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,f=1+l,d=[h,h,f,h,f,f,h,h,f,f,h,f],p=6,g=6,x=3,m=2,u=1,v=new Float32Array(x*g*p),S=new Float32Array(m*g*p),_=new Float32Array(u*g*p);for(let b=0;b<p;b++){let A=b%3*2/3-1,P=b>2?0:-1,M=[A,P,0,A+2/3,P,0,A+2/3,P+1,0,A,P,0,A+2/3,P+1,0,A,P+1,0];v.set(M,x*g*b),S.set(d,m*g*b);let y=[b,b,b,b,b,b];_.set(y,u*g*b)}let E=new xe;E.setAttribute("position",new en(v,x)),E.setAttribute("uv",new en(S,m)),E.setAttribute("faceIndex",new en(_,u)),t.push(E),s>Xs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function tu(i,t,e){let n=new Jn(i,t,e);return n.texture.mapping=Cr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ha(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Um(i,t,e){let n=new Float32Array(us),s=new F(0,1,0);return new kn({name:"SphericalGaussianBlur",defines:{n:us,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ac(),fragmentShader:`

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
		`,blending:pi,depthTest:!1,depthWrite:!1})}function eu(){return new kn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ac(),fragmentShader:`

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
		`,blending:pi,depthTest:!1,depthWrite:!1})}function nu(){return new kn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ac(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:pi,depthTest:!1,depthWrite:!1})}function Ac(){return`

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
	`}function Fm(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===sa||c===ra,h=c===rs||c===os;if(l||h){let f=t.get(a),d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Wa(i)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let p=a.image;return l&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new Wa(i)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Nm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ls("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Om(i,t,e,n){let s={},r=new WeakMap;function o(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let p=r.get(d);p&&(t.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(f,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(f){let d=f.attributes;for(let p in d)t.update(d[p],i.ARRAY_BUFFER)}function l(f){let d=[],p=f.index,g=f.attributes.position,x=0;if(p!==null){let v=p.array;x=p.version;for(let S=0,_=v.length;S<_;S+=3){let E=v[S+0],b=v[S+1],A=v[S+2];d.push(E,b,b,A,A,E)}}else if(g!==void 0){let v=g.array;x=g.version;for(let S=0,_=v.length/3-1;S<_;S+=3){let E=S+0,b=S+1,A=S+2;d.push(E,b,b,A,A,E)}}else return;let m=new(ac(d)?yr:_r)(d,1);m.version=x;let u=r.get(f);u&&t.remove(u),r.set(f,m)}function h(f){let d=r.get(f);if(d){let p=f.index;p!==null&&d.version<p.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function Bm(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,p){i.drawElements(n,p,r,d*o),e.update(p,n,1)}function l(d,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,d*o,g),e.update(p,n,g))}function h(d,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let m=0;for(let u=0;u<g;u++)m+=p[u];e.update(m,n,1)}function f(d,p,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<d.length;u++)l(d[u]/o,p[u],x[u]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,x,0,g);let u=0;for(let v=0;v<g;v++)u+=p[v]*x[v];e.update(u,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function zm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function km(i,t,e){let n=new WeakMap,s=new pe;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==f){let M=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],S=0;p===!0&&(S=1),g===!0&&(S=2),x===!0&&(S=3);let _=a.attributes.position.count*S,E=1;_>t.maxTextureSize&&(E=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let b=new Float32Array(_*E*4*f),A=new gr(b,_,E,f);A.type=Qn,A.needsUpdate=!0;let P=S*4;for(let y=0;y<f;y++){let T=m[y],D=u[y],k=v[y],O=_*E*4*y;for(let N=0;N<T.count;N++){let U=N*P;p===!0&&(s.fromBufferAttribute(T,N),b[O+U+0]=s.x,b[O+U+1]=s.y,b[O+U+2]=s.z,b[O+U+3]=0),g===!0&&(s.fromBufferAttribute(D,N),b[O+U+4]=s.x,b[O+U+5]=s.y,b[O+U+6]=s.z,b[O+U+7]=0),x===!0&&(s.fromBufferAttribute(k,N),b[O+U+8]=s.x,b[O+U+9]=s.y,b[O+U+10]=s.z,b[O+U+11]=k.itemSize===4?s.w:1)}}d={count:f,texture:A,size:new Xt(_,E)},n.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let x=0;x<l.length;x++)p+=l[x];let g=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Vm(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,f=t.get(c,h);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return f}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Mu=new ln,iu=new Sr(1,1),Su=new gr,bu=new Ao,wu=new Mr,su=[],ru=[],ou=new Float32Array(16),au=new Float32Array(9),lu=new Float32Array(4);function Ys(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=su[s];if(r===void 0&&(r=new Float32Array(s),su[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ne(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Oe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function qa(i,t){let e=ru[t];e===void 0&&(e=new Int32Array(t),ru[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Hm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Gm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2fv(this.addr,t),Oe(e,t)}}function Wm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ne(e,t))return;i.uniform3fv(this.addr,t),Oe(e,t)}}function Xm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4fv(this.addr,t),Oe(e,t)}}function qm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Oe(e,t)}else{if(Ne(e,n))return;lu.set(n),i.uniformMatrix2fv(this.addr,!1,lu),Oe(e,n)}}function Ym(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Oe(e,t)}else{if(Ne(e,n))return;au.set(n),i.uniformMatrix3fv(this.addr,!1,au),Oe(e,n)}}function Zm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Oe(e,t)}else{if(Ne(e,n))return;ou.set(n),i.uniformMatrix4fv(this.addr,!1,ou),Oe(e,n)}}function Jm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function $m(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2iv(this.addr,t),Oe(e,t)}}function Km(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3iv(this.addr,t),Oe(e,t)}}function jm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4iv(this.addr,t),Oe(e,t)}}function Qm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function t0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2uiv(this.addr,t),Oe(e,t)}}function e0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3uiv(this.addr,t),Oe(e,t)}}function n0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4uiv(this.addr,t),Oe(e,t)}}function i0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(iu.compareFunction=sc,r=iu):r=Mu,e.setTexture2D(t||r,s)}function s0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||bu,s)}function r0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||wu,s)}function o0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Su,s)}function a0(i){switch(i){case 5126:return Hm;case 35664:return Gm;case 35665:return Wm;case 35666:return Xm;case 35674:return qm;case 35675:return Ym;case 35676:return Zm;case 5124:case 35670:return Jm;case 35667:case 35671:return $m;case 35668:case 35672:return Km;case 35669:case 35673:return jm;case 5125:return Qm;case 36294:return t0;case 36295:return e0;case 36296:return n0;case 35678:case 36198:case 36298:case 36306:case 35682:return i0;case 35679:case 36299:case 36307:return s0;case 35680:case 36300:case 36308:case 36293:return r0;case 36289:case 36303:case 36311:case 36292:return o0}}function l0(i,t){i.uniform1fv(this.addr,t)}function c0(i,t){let e=Ys(t,this.size,2);i.uniform2fv(this.addr,e)}function h0(i,t){let e=Ys(t,this.size,3);i.uniform3fv(this.addr,e)}function u0(i,t){let e=Ys(t,this.size,4);i.uniform4fv(this.addr,e)}function f0(i,t){let e=Ys(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function d0(i,t){let e=Ys(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function p0(i,t){let e=Ys(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function m0(i,t){i.uniform1iv(this.addr,t)}function g0(i,t){i.uniform2iv(this.addr,t)}function x0(i,t){i.uniform3iv(this.addr,t)}function _0(i,t){i.uniform4iv(this.addr,t)}function y0(i,t){i.uniform1uiv(this.addr,t)}function v0(i,t){i.uniform2uiv(this.addr,t)}function M0(i,t){i.uniform3uiv(this.addr,t)}function S0(i,t){i.uniform4uiv(this.addr,t)}function b0(i,t,e){let n=this.cache,s=t.length,r=qa(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Mu,r[o])}function w0(i,t,e){let n=this.cache,s=t.length,r=qa(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||bu,r[o])}function T0(i,t,e){let n=this.cache,s=t.length,r=qa(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||wu,r[o])}function E0(i,t,e){let n=this.cache,s=t.length,r=qa(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Su,r[o])}function A0(i){switch(i){case 5126:return l0;case 35664:return c0;case 35665:return h0;case 35666:return u0;case 35674:return f0;case 35675:return d0;case 35676:return p0;case 5124:case 35670:return m0;case 35667:case 35671:return g0;case 35668:case 35672:return x0;case 35669:case 35673:return _0;case 5125:return y0;case 36294:return v0;case 36295:return M0;case 36296:return S0;case 35678:case 36198:case 36298:case 36306:case 35682:return b0;case 35679:case 36299:case 36307:return w0;case 35680:case 36300:case 36308:case 36293:return T0;case 36289:case 36303:case 36311:case 36292:return E0}}var yc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=a0(e.type)}},vc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=A0(e.type)}},Mc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},_c=/(\w+)(\])?(\[|\.)?/g;function cu(i,t){i.seq.push(t),i.map[t.id]=t}function C0(i,t,e){let n=i.name,s=n.length;for(_c.lastIndex=0;;){let r=_c.exec(n),o=_c.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){cu(e,l===void 0?new yc(a,i,t):new vc(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Mc(a),cu(e,f)),e=f}}}var qs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);C0(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function hu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var R0=37297,I0=0;function P0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var uu=new ie;function L0(i){ue._getMatrix(uu,ue.workingColorSpace,i);let t=`mat3( ${uu.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(i)){case dr:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function fu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+P0(i.getShaderSource(t),a)}else return r}function D0(i,t){let e=L0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function U0(i,t){let e;switch(t){case Ch:e="Linear";break;case Rh:e="Reinhard";break;case Ih:e="Cineon";break;case Ph:e="ACESFilmic";break;case Dh:e="AgX";break;case Uh:e="Neutral";break;case Lh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ga=new F;function F0(){ue.getLuminanceCoefficients(Ga);let i=Ga.x.toFixed(4),t=Ga.y.toFixed(4),e=Ga.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function N0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fr).join(`
`)}function O0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function B0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Fr(i){return i!==""}function du(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function pu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var z0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sc(i){return i.replace(z0,V0)}var k0=new Map;function V0(i,t){let e=re[t];if(e===void 0){let n=k0.get(t);if(n!==void 0)e=re[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Sc(e)}var H0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mu(i){return i.replace(H0,G0)}function G0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function gu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function W0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Gl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===ah?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===jn&&(t="SHADOWMAP_TYPE_VSM"),t}function X0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case rs:case os:t="ENVMAP_TYPE_CUBE";break;case Cr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function q0(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===os&&(t="ENVMAP_MODE_REFRACTION"),t}function Y0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Yl:t="ENVMAP_BLENDING_MULTIPLY";break;case Eh:t="ENVMAP_BLENDING_MIX";break;case Ah:t="ENVMAP_BLENDING_ADD";break}return t}function Z0(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function J0(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=W0(e),l=X0(e),h=q0(e),f=Y0(e),d=Z0(e),p=N0(e),g=O0(r),x=s.createProgram(),m,u,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Fr).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Fr).join(`
`),u.length>0&&(u+=`
`)):(m=[gu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fr).join(`
`),u=[gu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==mi?"#define TONE_MAPPING":"",e.toneMapping!==mi?re.tonemapping_pars_fragment:"",e.toneMapping!==mi?U0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",re.colorspace_pars_fragment,D0("linearToOutputTexel",e.outputColorSpace),F0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Fr).join(`
`)),o=Sc(o),o=du(o,e),o=pu(o,e),a=Sc(a),a=du(a,e),a=pu(a,e),o=mu(o),a=mu(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",e.glslVersion===oc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===oc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let S=v+m+o,_=v+u+a,E=hu(s,s.VERTEX_SHADER,S),b=hu(s,s.FRAGMENT_SHADER,_);s.attachShader(x,E),s.attachShader(x,b),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(T){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(x)||"",k=s.getShaderInfoLog(E)||"",O=s.getShaderInfoLog(b)||"",N=D.trim(),U=k.trim(),z=O.trim(),B=!0,K=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,E,b);else{let $=fu(s,E,"vertex"),et=fu(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+N+`
`+$+`
`+et)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(U===""||z==="")&&(K=!1);K&&(T.diagnostics={runnable:B,programLog:N,vertexShader:{log:U,prefix:m},fragmentShader:{log:z,prefix:u}})}s.deleteShader(E),s.deleteShader(b),P=new qs(s,x),M=B0(s,x)}let P;this.getUniforms=function(){return P===void 0&&A(this),P};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(x,R0)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=I0++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=b,this}var $0=0,bc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new wc(t),e.set(t,n)),n}},wc=class{constructor(t){this.id=$0++,this.code=t,this.usedTimes=0}};function K0(i,t,e,n,s,r,o){let a=new xr,c=new bc,l=new Set,h=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,y,T,D,k){let O=D.fog,N=k.geometry,U=M.isMeshStandardMaterial?D.environment:null,z=(M.isMeshStandardMaterial?e:t).get(M.envMap||U),B=z&&z.mapping===Cr?z.image.height:null,K=g[M.type];M.precision!==null&&(p=s.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));let $=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,et=$!==void 0?$.length:0,pt=0;N.morphAttributes.position!==void 0&&(pt=1),N.morphAttributes.normal!==void 0&&(pt=2),N.morphAttributes.color!==void 0&&(pt=3);let bt,Bt,It,st;if(K){let ut=ti[K];bt=ut.vertexShader,Bt=ut.fragmentShader}else bt=M.vertexShader,Bt=M.fragmentShader,c.update(M),It=c.getVertexShaderID(M),st=c.getFragmentShaderID(M);let ct=i.getRenderTarget(),Tt=i.state.buffers.depth.getReversed(),Pt=k.isInstancedMesh===!0,vt=k.isBatchedMesh===!0,Et=!!M.map,rt=!!M.matcap,I=!!z,gt=!!M.aoMap,mt=!!M.lightMap,_t=!!M.bumpMap,ft=!!M.normalMap,Jt=!!M.displacementMap,xt=!!M.emissiveMap,Nt=!!M.metalnessMap,qt=!!M.roughnessMap,wt=M.anisotropy>0,L=M.clearcoat>0,w=M.dispersion>0,W=M.iridescence>0,tt=M.sheen>0,lt=M.transmission>0,Q=wt&&!!M.anisotropyMap,Rt=L&&!!M.clearcoatMap,Mt=L&&!!M.clearcoatNormalMap,At=L&&!!M.clearcoatRoughnessMap,Ft=W&&!!M.iridescenceMap,dt=W&&!!M.iridescenceThicknessMap,Ct=tt&&!!M.sheenColorMap,Yt=tt&&!!M.sheenRoughnessMap,zt=!!M.specularMap,yt=!!M.specularColorMap,V=!!M.specularIntensityMap,R=lt&&!!M.transmissionMap,H=lt&&!!M.thicknessMap,Z=!!M.gradientMap,it=!!M.alphaMap,Y=M.alphaTest>0,G=!!M.alphaHash,ot=!!M.extensions,X=mi;M.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(X=i.toneMapping);let j={shaderID:K,shaderType:M.type,shaderName:M.name,vertexShader:bt,fragmentShader:Bt,defines:M.defines,customVertexShaderID:It,customFragmentShaderID:st,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:vt,batchingColor:vt&&k._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&k.instanceColor!==null,instancingMorph:Pt&&k.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ct===null?i.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:Zi,alphaToCoverage:!!M.alphaToCoverage,map:Et,matcap:rt,envMap:I,envMapMode:I&&z.mapping,envMapCubeUVHeight:B,aoMap:gt,lightMap:mt,bumpMap:_t,normalMap:ft,displacementMap:d&&Jt,emissiveMap:xt,normalMapObjectSpace:ft&&M.normalMapType===Bh,normalMapTangentSpace:ft&&M.normalMapType===ic,metalnessMap:Nt,roughnessMap:qt,anisotropy:wt,anisotropyMap:Q,clearcoat:L,clearcoatMap:Rt,clearcoatNormalMap:Mt,clearcoatRoughnessMap:At,dispersion:w,iridescence:W,iridescenceMap:Ft,iridescenceThicknessMap:dt,sheen:tt,sheenColorMap:Ct,sheenRoughnessMap:Yt,specularMap:zt,specularColorMap:yt,specularIntensityMap:V,transmission:lt,transmissionMap:R,thicknessMap:H,gradientMap:Z,opaque:M.transparent===!1&&M.blending===qi&&M.alphaToCoverage===!1,alphaMap:it,alphaTest:Y,alphaHash:G,combine:M.combine,mapUv:Et&&x(M.map.channel),aoMapUv:gt&&x(M.aoMap.channel),lightMapUv:mt&&x(M.lightMap.channel),bumpMapUv:_t&&x(M.bumpMap.channel),normalMapUv:ft&&x(M.normalMap.channel),displacementMapUv:Jt&&x(M.displacementMap.channel),emissiveMapUv:xt&&x(M.emissiveMap.channel),metalnessMapUv:Nt&&x(M.metalnessMap.channel),roughnessMapUv:qt&&x(M.roughnessMap.channel),anisotropyMapUv:Q&&x(M.anisotropyMap.channel),clearcoatMapUv:Rt&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:Mt&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:At&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ft&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:Yt&&x(M.sheenRoughnessMap.channel),specularMapUv:zt&&x(M.specularMap.channel),specularColorMapUv:yt&&x(M.specularColorMap.channel),specularIntensityMapUv:V&&x(M.specularIntensityMap.channel),transmissionMapUv:R&&x(M.transmissionMap.channel),thicknessMapUv:H&&x(M.thicknessMap.channel),alphaMapUv:it&&x(M.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(ft||wt),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!N.attributes.uv&&(Et||it),fog:!!O,useFog:M.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Tt,skinning:k.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:pt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:X,decodeVideoTexture:Et&&M.map.isVideoTexture===!0&&ue.getTransfer(M.map.colorSpace)===me,decodeVideoTextureEmissive:xt&&M.emissiveMap.isVideoTexture===!0&&ue.getTransfer(M.emissiveMap.colorSpace)===me,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Fe,flipSided:M.side===nn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:ot&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ot&&M.extensions.multiDraw===!0||vt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return j.vertexUv1s=l.has(1),j.vertexUv2s=l.has(2),j.vertexUv3s=l.has(3),l.clear(),j}function u(M){let y=[];if(M.shaderID?y.push(M.shaderID):(y.push(M.customVertexShaderID),y.push(M.customFragmentShaderID)),M.defines!==void 0)for(let T in M.defines)y.push(T),y.push(M.defines[T]);return M.isRawShaderMaterial===!1&&(v(y,M),S(y,M),y.push(i.outputColorSpace)),y.push(M.customProgramCacheKey),y.join()}function v(M,y){M.push(y.precision),M.push(y.outputColorSpace),M.push(y.envMapMode),M.push(y.envMapCubeUVHeight),M.push(y.mapUv),M.push(y.alphaMapUv),M.push(y.lightMapUv),M.push(y.aoMapUv),M.push(y.bumpMapUv),M.push(y.normalMapUv),M.push(y.displacementMapUv),M.push(y.emissiveMapUv),M.push(y.metalnessMapUv),M.push(y.roughnessMapUv),M.push(y.anisotropyMapUv),M.push(y.clearcoatMapUv),M.push(y.clearcoatNormalMapUv),M.push(y.clearcoatRoughnessMapUv),M.push(y.iridescenceMapUv),M.push(y.iridescenceThicknessMapUv),M.push(y.sheenColorMapUv),M.push(y.sheenRoughnessMapUv),M.push(y.specularMapUv),M.push(y.specularColorMapUv),M.push(y.specularIntensityMapUv),M.push(y.transmissionMapUv),M.push(y.thicknessMapUv),M.push(y.combine),M.push(y.fogExp2),M.push(y.sizeAttenuation),M.push(y.morphTargetsCount),M.push(y.morphAttributeCount),M.push(y.numDirLights),M.push(y.numPointLights),M.push(y.numSpotLights),M.push(y.numSpotLightMaps),M.push(y.numHemiLights),M.push(y.numRectAreaLights),M.push(y.numDirLightShadows),M.push(y.numPointLightShadows),M.push(y.numSpotLightShadows),M.push(y.numSpotLightShadowsWithMaps),M.push(y.numLightProbes),M.push(y.shadowMapType),M.push(y.toneMapping),M.push(y.numClippingPlanes),M.push(y.numClipIntersection),M.push(y.depthPacking)}function S(M,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),M.push(a.mask)}function _(M){let y=g[M.type],T;if(y){let D=ti[y];T=Jh.clone(D.uniforms)}else T=M.uniforms;return T}function E(M,y){let T;for(let D=0,k=h.length;D<k;D++){let O=h[D];if(O.cacheKey===y){T=O,++T.usedTimes;break}}return T===void 0&&(T=new J0(i,y,M,r),h.push(T)),T}function b(M){if(--M.usedTimes===0){let y=h.indexOf(M);h[y]=h[h.length-1],h.pop(),M.destroy()}}function A(M){c.remove(M)}function P(){c.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:_,acquireProgram:E,releaseProgram:b,releaseShaderCache:A,programs:h,dispose:P}}function j0(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Q0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function xu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function _u(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,d,p,g,x,m){let u=i[t];return u===void 0?(u={id:f.id,object:f,geometry:d,material:p,groupOrder:g,renderOrder:f.renderOrder,z:x,group:m},i[t]=u):(u.id=f.id,u.object=f,u.geometry=d,u.material=p,u.groupOrder=g,u.renderOrder=f.renderOrder,u.z=x,u.group=m),t++,u}function a(f,d,p,g,x,m){let u=o(f,d,p,g,x,m);p.transmission>0?n.push(u):p.transparent===!0?s.push(u):e.push(u)}function c(f,d,p,g,x,m){let u=o(f,d,p,g,x,m);p.transmission>0?n.unshift(u):p.transparent===!0?s.unshift(u):e.unshift(u)}function l(f,d){e.length>1&&e.sort(f||Q0),n.length>1&&n.sort(d||xu),s.length>1&&s.sort(d||xu)}function h(){for(let f=t,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function tg(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new _u,i.set(n,[o])):s>=r.length?(o=new _u,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function eg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new se};break;case"SpotLight":e={position:new F,direction:new F,color:new se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new se,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new se,groundColor:new se};break;case"RectAreaLight":e={color:new se,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function ng(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var ig=0;function sg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function rg(i){let t=new eg,e=ng(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new F);let s=new F,r=new ye,o=new ye;function a(l){let h=0,f=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let p=0,g=0,x=0,m=0,u=0,v=0,S=0,_=0,E=0,b=0,A=0;l.sort(sg);for(let M=0,y=l.length;M<y;M++){let T=l[M],D=T.color,k=T.intensity,O=T.distance,N=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)h+=D.r*k,f+=D.g*k,d+=D.b*k;else if(T.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(T.sh.coefficients[U],k);A++}else if(T.isDirectionalLight){let U=t.get(T);if(U.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let z=T.shadow,B=e.get(T);B.shadowIntensity=z.intensity,B.shadowBias=z.bias,B.shadowNormalBias=z.normalBias,B.shadowRadius=z.radius,B.shadowMapSize=z.mapSize,n.directionalShadow[p]=B,n.directionalShadowMap[p]=N,n.directionalShadowMatrix[p]=T.shadow.matrix,v++}n.directional[p]=U,p++}else if(T.isSpotLight){let U=t.get(T);U.position.setFromMatrixPosition(T.matrixWorld),U.color.copy(D).multiplyScalar(k),U.distance=O,U.coneCos=Math.cos(T.angle),U.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),U.decay=T.decay,n.spot[x]=U;let z=T.shadow;if(T.map&&(n.spotLightMap[E]=T.map,E++,z.updateMatrices(T),T.castShadow&&b++),n.spotLightMatrix[x]=z.matrix,T.castShadow){let B=e.get(T);B.shadowIntensity=z.intensity,B.shadowBias=z.bias,B.shadowNormalBias=z.normalBias,B.shadowRadius=z.radius,B.shadowMapSize=z.mapSize,n.spotShadow[x]=B,n.spotShadowMap[x]=N,_++}x++}else if(T.isRectAreaLight){let U=t.get(T);U.color.copy(D).multiplyScalar(k),U.halfWidth.set(T.width*.5,0,0),U.halfHeight.set(0,T.height*.5,0),n.rectArea[m]=U,m++}else if(T.isPointLight){let U=t.get(T);if(U.color.copy(T.color).multiplyScalar(T.intensity),U.distance=T.distance,U.decay=T.decay,T.castShadow){let z=T.shadow,B=e.get(T);B.shadowIntensity=z.intensity,B.shadowBias=z.bias,B.shadowNormalBias=z.normalBias,B.shadowRadius=z.radius,B.shadowMapSize=z.mapSize,B.shadowCameraNear=z.camera.near,B.shadowCameraFar=z.camera.far,n.pointShadow[g]=B,n.pointShadowMap[g]=N,n.pointShadowMatrix[g]=T.shadow.matrix,S++}n.point[g]=U,g++}else if(T.isHemisphereLight){let U=t.get(T);U.skyColor.copy(T.color).multiplyScalar(k),U.groundColor.copy(T.groundColor).multiplyScalar(k),n.hemi[u]=U,u++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ut.LTC_FLOAT_1,n.rectAreaLTC2=Ut.LTC_FLOAT_2):(n.rectAreaLTC1=Ut.LTC_HALF_1,n.rectAreaLTC2=Ut.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let P=n.hash;(P.directionalLength!==p||P.pointLength!==g||P.spotLength!==x||P.rectAreaLength!==m||P.hemiLength!==u||P.numDirectionalShadows!==v||P.numPointShadows!==S||P.numSpotShadows!==_||P.numSpotMaps!==E||P.numLightProbes!==A)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=u,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=_+E-b,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=A,P.directionalLength=p,P.pointLength=g,P.spotLength=x,P.rectAreaLength=m,P.hemiLength=u,P.numDirectionalShadows=v,P.numPointShadows=S,P.numSpotShadows=_,P.numSpotMaps=E,P.numLightProbes=A,n.version=ig++)}function c(l,h){let f=0,d=0,p=0,g=0,x=0,m=h.matrixWorldInverse;for(let u=0,v=l.length;u<v;u++){let S=l[u];if(S.isDirectionalLight){let _=n.directional[f];_.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(S.isSpotLight){let _=n.spot[p];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),p++}else if(S.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(S.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(S.width*.5,0,0),_.halfHeight.set(0,S.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(m),d++}else if(S.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(S.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function yu(i){let t=new rg(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function og(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new yu(i),t.set(s,[a])):r>=o.length?(a=new yu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var ag=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lg=`uniform sampler2D shadow_pass;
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
}`;function cg(i,t,e){let n=new Ns,s=new Xt,r=new Xt,o=new pe,a=new Bo({depthPacking:Oh}),c=new zo,l={},h=e.maxTextureSize,f={[hi]:nn,[nn]:hi,[Fe]:Fe},d=new kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xt},radius:{value:4}},vertexShader:ag,fragmentShader:lg}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new xe;g.setAttribute("position",new en(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new de(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gl;let u=this.type;this.render=function(b,A,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;let M=i.getRenderTarget(),y=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),D=i.state;D.setBlending(pi),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let k=u!==jn&&this.type===jn,O=u===jn&&this.type!==jn;for(let N=0,U=b.length;N<U;N++){let z=b[N],B=z.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let K=B.getFrameExtents();if(s.multiply(K),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,B.mapSize.y=r.y)),B.map===null||k===!0||O===!0){let et=this.type!==jn?{minFilter:An,magFilter:An}:{};B.map!==null&&B.map.dispose(),B.map=new Jn(s.x,s.y,et),B.map.texture.name=z.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();let $=B.getViewportCount();for(let et=0;et<$;et++){let pt=B.getViewport(et);o.set(r.x*pt.x,r.y*pt.y,r.x*pt.z,r.y*pt.w),D.viewport(o),B.updateMatrices(z,et),n=B.getFrustum(),_(A,P,B.camera,z,this.type)}B.isPointLightShadow!==!0&&this.type===jn&&v(B,P),B.needsUpdate=!1}u=this.type,m.needsUpdate=!1,i.setRenderTarget(M,y,T)};function v(b,A){let P=t.update(x);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Jn(s.x,s.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(A,null,P,d,x,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(A,null,P,p,x,null)}function S(b,A,P,M){let y=null,T=P.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(T!==void 0)y=T;else if(y=P.isPointLight===!0?c:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let D=y.uuid,k=A.uuid,O=l[D];O===void 0&&(O={},l[D]=O);let N=O[k];N===void 0&&(N=y.clone(),O[k]=N,A.addEventListener("dispose",E)),y=N}if(y.visible=A.visible,y.wireframe=A.wireframe,M===jn?y.side=A.shadowSide!==null?A.shadowSide:A.side:y.side=A.shadowSide!==null?A.shadowSide:f[A.side],y.alphaMap=A.alphaMap,y.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,y.map=A.map,y.clipShadows=A.clipShadows,y.clippingPlanes=A.clippingPlanes,y.clipIntersection=A.clipIntersection,y.displacementMap=A.displacementMap,y.displacementScale=A.displacementScale,y.displacementBias=A.displacementBias,y.wireframeLinewidth=A.wireframeLinewidth,y.linewidth=A.linewidth,P.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let D=i.properties.get(y);D.light=P}return y}function _(b,A,P,M,y){if(b.visible===!1)return;if(b.layers.test(A.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&y===jn)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,b.matrixWorld);let k=t.update(b),O=b.material;if(Array.isArray(O)){let N=k.groups;for(let U=0,z=N.length;U<z;U++){let B=N[U],K=O[B.materialIndex];if(K&&K.visible){let $=S(b,K,M,y);b.onBeforeShadow(i,b,A,P,k,$,B),i.renderBufferDirect(P,null,k,$,b,B),b.onAfterShadow(i,b,A,P,k,$,B)}}}else if(O.visible){let N=S(b,O,M,y);b.onBeforeShadow(i,b,A,P,k,N,null),i.renderBufferDirect(P,null,k,N,b,null),b.onAfterShadow(i,b,A,P,k,N,null)}}let D=b.children;for(let k=0,O=D.length;k<O;k++)_(D[k],A,P,M,y)}function E(b){b.target.removeEventListener("dispose",E);for(let P in l){let M=l[P],y=b.target.uuid;y in M&&(M[y].dispose(),delete M[y])}}}var hg={[Ko]:jo,[Qo]:na,[ta]:ia,[Yi]:ea,[jo]:Ko,[na]:Qo,[ia]:ta,[ea]:Yi};function ug(i,t){function e(){let R=!1,H=new pe,Z=null,it=new pe(0,0,0,0);return{setMask:function(Y){Z!==Y&&!R&&(i.colorMask(Y,Y,Y,Y),Z=Y)},setLocked:function(Y){R=Y},setClear:function(Y,G,ot,X,j){j===!0&&(Y*=X,G*=X,ot*=X),H.set(Y,G,ot,X),it.equals(H)===!1&&(i.clearColor(Y,G,ot,X),it.copy(H))},reset:function(){R=!1,Z=null,it.set(-1,0,0,0)}}}function n(){let R=!1,H=!1,Z=null,it=null,Y=null;return{setReversed:function(G){if(H!==G){let ot=t.get("EXT_clip_control");G?ot.clipControlEXT(ot.LOWER_LEFT_EXT,ot.ZERO_TO_ONE_EXT):ot.clipControlEXT(ot.LOWER_LEFT_EXT,ot.NEGATIVE_ONE_TO_ONE_EXT),H=G;let X=Y;Y=null,this.setClear(X)}},getReversed:function(){return H},setTest:function(G){G?ct(i.DEPTH_TEST):Tt(i.DEPTH_TEST)},setMask:function(G){Z!==G&&!R&&(i.depthMask(G),Z=G)},setFunc:function(G){if(H&&(G=hg[G]),it!==G){switch(G){case Ko:i.depthFunc(i.NEVER);break;case jo:i.depthFunc(i.ALWAYS);break;case Qo:i.depthFunc(i.LESS);break;case Yi:i.depthFunc(i.LEQUAL);break;case ta:i.depthFunc(i.EQUAL);break;case ea:i.depthFunc(i.GEQUAL);break;case na:i.depthFunc(i.GREATER);break;case ia:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}it=G}},setLocked:function(G){R=G},setClear:function(G){Y!==G&&(H&&(G=1-G),i.clearDepth(G),Y=G)},reset:function(){R=!1,Z=null,it=null,Y=null,H=!1}}}function s(){let R=!1,H=null,Z=null,it=null,Y=null,G=null,ot=null,X=null,j=null;return{setTest:function(ut){R||(ut?ct(i.STENCIL_TEST):Tt(i.STENCIL_TEST))},setMask:function(ut){H!==ut&&!R&&(i.stencilMask(ut),H=ut)},setFunc:function(ut,Lt,Dt){(Z!==ut||it!==Lt||Y!==Dt)&&(i.stencilFunc(ut,Lt,Dt),Z=ut,it=Lt,Y=Dt)},setOp:function(ut,Lt,Dt){(G!==ut||ot!==Lt||X!==Dt)&&(i.stencilOp(ut,Lt,Dt),G=ut,ot=Lt,X=Dt)},setLocked:function(ut){R=ut},setClear:function(ut){j!==ut&&(i.clearStencil(ut),j=ut)},reset:function(){R=!1,H=null,Z=null,it=null,Y=null,G=null,ot=null,X=null,j=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},f={},d=new WeakMap,p=[],g=null,x=!1,m=null,u=null,v=null,S=null,_=null,E=null,b=null,A=new se(0,0,0),P=0,M=!1,y=null,T=null,D=null,k=null,O=null,N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,z=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(B)[1]),U=z>=1):B.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),U=z>=2);let K=null,$={},et=i.getParameter(i.SCISSOR_BOX),pt=i.getParameter(i.VIEWPORT),bt=new pe().fromArray(et),Bt=new pe().fromArray(pt);function It(R,H,Z,it){let Y=new Uint8Array(4),G=i.createTexture();i.bindTexture(R,G),i.texParameteri(R,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(R,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ot=0;ot<Z;ot++)R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY?i.texImage3D(H,0,i.RGBA,1,1,it,0,i.RGBA,i.UNSIGNED_BYTE,Y):i.texImage2D(H+ot,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Y);return G}let st={};st[i.TEXTURE_2D]=It(i.TEXTURE_2D,i.TEXTURE_2D,1),st[i.TEXTURE_CUBE_MAP]=It(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),st[i.TEXTURE_2D_ARRAY]=It(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),st[i.TEXTURE_3D]=It(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ct(i.DEPTH_TEST),o.setFunc(Yi),_t(!1),ft(Hl),ct(i.CULL_FACE),gt(pi);function ct(R){h[R]!==!0&&(i.enable(R),h[R]=!0)}function Tt(R){h[R]!==!1&&(i.disable(R),h[R]=!1)}function Pt(R,H){return f[R]!==H?(i.bindFramebuffer(R,H),f[R]=H,R===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=H),R===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=H),!0):!1}function vt(R,H){let Z=p,it=!1;if(R){Z=d.get(H),Z===void 0&&(Z=[],d.set(H,Z));let Y=R.textures;if(Z.length!==Y.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let G=0,ot=Y.length;G<ot;G++)Z[G]=i.COLOR_ATTACHMENT0+G;Z.length=Y.length,it=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,it=!0);it&&i.drawBuffers(Z)}function Et(R){return g!==R?(i.useProgram(R),g=R,!0):!1}let rt={[Ai]:i.FUNC_ADD,[ch]:i.FUNC_SUBTRACT,[hh]:i.FUNC_REVERSE_SUBTRACT};rt[uh]=i.MIN,rt[fh]=i.MAX;let I={[dh]:i.ZERO,[ph]:i.ONE,[mh]:i.SRC_COLOR,[yo]:i.SRC_ALPHA,[Mh]:i.SRC_ALPHA_SATURATE,[yh]:i.DST_COLOR,[xh]:i.DST_ALPHA,[gh]:i.ONE_MINUS_SRC_COLOR,[vo]:i.ONE_MINUS_SRC_ALPHA,[vh]:i.ONE_MINUS_DST_COLOR,[_h]:i.ONE_MINUS_DST_ALPHA,[Sh]:i.CONSTANT_COLOR,[bh]:i.ONE_MINUS_CONSTANT_COLOR,[wh]:i.CONSTANT_ALPHA,[Th]:i.ONE_MINUS_CONSTANT_ALPHA};function gt(R,H,Z,it,Y,G,ot,X,j,ut){if(R===pi){x===!0&&(Tt(i.BLEND),x=!1);return}if(x===!1&&(ct(i.BLEND),x=!0),R!==lh){if(R!==m||ut!==M){if((u!==Ai||_!==Ai)&&(i.blendEquation(i.FUNC_ADD),u=Ai,_=Ai),ut)switch(R){case qi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wl:i.blendFunc(i.ONE,i.ONE);break;case Xl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ql:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}else switch(R){case qi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Xl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ql:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}v=null,S=null,E=null,b=null,A.set(0,0,0),P=0,m=R,M=ut}return}Y=Y||H,G=G||Z,ot=ot||it,(H!==u||Y!==_)&&(i.blendEquationSeparate(rt[H],rt[Y]),u=H,_=Y),(Z!==v||it!==S||G!==E||ot!==b)&&(i.blendFuncSeparate(I[Z],I[it],I[G],I[ot]),v=Z,S=it,E=G,b=ot),(X.equals(A)===!1||j!==P)&&(i.blendColor(X.r,X.g,X.b,j),A.copy(X),P=j),m=R,M=!1}function mt(R,H){R.side===Fe?Tt(i.CULL_FACE):ct(i.CULL_FACE);let Z=R.side===nn;H&&(Z=!Z),_t(Z),R.blending===qi&&R.transparent===!1?gt(pi):gt(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),o.setFunc(R.depthFunc),o.setTest(R.depthTest),o.setMask(R.depthWrite),r.setMask(R.colorWrite);let it=R.stencilWrite;a.setTest(it),it&&(a.setMask(R.stencilWriteMask),a.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),a.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),xt(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?ct(i.SAMPLE_ALPHA_TO_COVERAGE):Tt(i.SAMPLE_ALPHA_TO_COVERAGE)}function _t(R){y!==R&&(R?i.frontFace(i.CW):i.frontFace(i.CCW),y=R)}function ft(R){R!==rh?(ct(i.CULL_FACE),R!==T&&(R===Hl?i.cullFace(i.BACK):R===oh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Tt(i.CULL_FACE),T=R}function Jt(R){R!==D&&(U&&i.lineWidth(R),D=R)}function xt(R,H,Z){R?(ct(i.POLYGON_OFFSET_FILL),(k!==H||O!==Z)&&(i.polygonOffset(H,Z),k=H,O=Z)):Tt(i.POLYGON_OFFSET_FILL)}function Nt(R){R?ct(i.SCISSOR_TEST):Tt(i.SCISSOR_TEST)}function qt(R){R===void 0&&(R=i.TEXTURE0+N-1),K!==R&&(i.activeTexture(R),K=R)}function wt(R,H,Z){Z===void 0&&(K===null?Z=i.TEXTURE0+N-1:Z=K);let it=$[Z];it===void 0&&(it={type:void 0,texture:void 0},$[Z]=it),(it.type!==R||it.texture!==H)&&(K!==Z&&(i.activeTexture(Z),K=Z),i.bindTexture(R,H||st[R]),it.type=R,it.texture=H)}function L(){let R=$[K];R!==void 0&&R.type!==void 0&&(i.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function w(){try{i.compressedTexImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function W(){try{i.compressedTexImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function tt(){try{i.texSubImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function lt(){try{i.texSubImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Q(){try{i.compressedTexSubImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Rt(){try{i.compressedTexSubImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Mt(){try{i.texStorage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function At(){try{i.texStorage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Ft(){try{i.texImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function dt(){try{i.texImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Ct(R){bt.equals(R)===!1&&(i.scissor(R.x,R.y,R.z,R.w),bt.copy(R))}function Yt(R){Bt.equals(R)===!1&&(i.viewport(R.x,R.y,R.z,R.w),Bt.copy(R))}function zt(R,H){let Z=l.get(H);Z===void 0&&(Z=new WeakMap,l.set(H,Z));let it=Z.get(R);it===void 0&&(it=i.getUniformBlockIndex(H,R.name),Z.set(R,it))}function yt(R,H){let it=l.get(H).get(R);c.get(H)!==it&&(i.uniformBlockBinding(H,it,R.__bindingPointIndex),c.set(H,it))}function V(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},K=null,$={},f={},d=new WeakMap,p=[],g=null,x=!1,m=null,u=null,v=null,S=null,_=null,E=null,b=null,A=new se(0,0,0),P=0,M=!1,y=null,T=null,D=null,k=null,O=null,bt.set(0,0,i.canvas.width,i.canvas.height),Bt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ct,disable:Tt,bindFramebuffer:Pt,drawBuffers:vt,useProgram:Et,setBlending:gt,setMaterial:mt,setFlipSided:_t,setCullFace:ft,setLineWidth:Jt,setPolygonOffset:xt,setScissorTest:Nt,activeTexture:qt,bindTexture:wt,unbindTexture:L,compressedTexImage2D:w,compressedTexImage3D:W,texImage2D:Ft,texImage3D:dt,updateUBOMapping:zt,uniformBlockBinding:yt,texStorage2D:Mt,texStorage3D:At,texSubImage2D:tt,texSubImage3D:lt,compressedTexSubImage2D:Q,compressedTexSubImage3D:Rt,scissor:Ct,viewport:Yt,reset:V}}function fg(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Xt,h=new WeakMap,f,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,w){return p?new OffscreenCanvas(L,w):mr("canvas")}function x(L,w,W){let tt=1,lt=wt(L);if((lt.width>W||lt.height>W)&&(tt=W/Math.max(lt.width,lt.height)),tt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let Q=Math.floor(tt*lt.width),Rt=Math.floor(tt*lt.height);f===void 0&&(f=g(Q,Rt));let Mt=w?g(Q,Rt):f;return Mt.width=Q,Mt.height=Rt,Mt.getContext("2d").drawImage(L,0,0,Q,Rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+Q+"x"+Rt+")."),Mt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),L;return L}function m(L){return L.generateMipmaps}function u(L){i.generateMipmap(L)}function v(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(L,w,W,tt,lt=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Q=w;if(w===i.RED&&(W===i.FLOAT&&(Q=i.R32F),W===i.HALF_FLOAT&&(Q=i.R16F),W===i.UNSIGNED_BYTE&&(Q=i.R8)),w===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.R8UI),W===i.UNSIGNED_SHORT&&(Q=i.R16UI),W===i.UNSIGNED_INT&&(Q=i.R32UI),W===i.BYTE&&(Q=i.R8I),W===i.SHORT&&(Q=i.R16I),W===i.INT&&(Q=i.R32I)),w===i.RG&&(W===i.FLOAT&&(Q=i.RG32F),W===i.HALF_FLOAT&&(Q=i.RG16F),W===i.UNSIGNED_BYTE&&(Q=i.RG8)),w===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RG8UI),W===i.UNSIGNED_SHORT&&(Q=i.RG16UI),W===i.UNSIGNED_INT&&(Q=i.RG32UI),W===i.BYTE&&(Q=i.RG8I),W===i.SHORT&&(Q=i.RG16I),W===i.INT&&(Q=i.RG32I)),w===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),W===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),W===i.UNSIGNED_INT&&(Q=i.RGB32UI),W===i.BYTE&&(Q=i.RGB8I),W===i.SHORT&&(Q=i.RGB16I),W===i.INT&&(Q=i.RGB32I)),w===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),W===i.UNSIGNED_INT&&(Q=i.RGBA32UI),W===i.BYTE&&(Q=i.RGBA8I),W===i.SHORT&&(Q=i.RGBA16I),W===i.INT&&(Q=i.RGBA32I)),w===i.RGB&&(W===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),w===i.RGBA){let Rt=lt?dr:ue.getTransfer(tt);W===i.FLOAT&&(Q=i.RGBA32F),W===i.HALF_FLOAT&&(Q=i.RGBA16F),W===i.UNSIGNED_BYTE&&(Q=Rt===me?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function _(L,w){let W;return L?w===null||w===Ui||w===Hs?W=i.DEPTH24_STENCIL8:w===Qn?W=i.DEPTH32F_STENCIL8:w===ks&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ui||w===Hs?W=i.DEPTH_COMPONENT24:w===Qn?W=i.DEPTH_COMPONENT32F:w===ks&&(W=i.DEPTH_COMPONENT16),W}function E(L,w){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==An&&L.minFilter!==Bn?Math.log2(Math.max(w.width,w.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?w.mipmaps.length:1}function b(L){let w=L.target;w.removeEventListener("dispose",b),P(w),w.isVideoTexture&&h.delete(w)}function A(L){let w=L.target;w.removeEventListener("dispose",A),y(w)}function P(L){let w=n.get(L);if(w.__webglInit===void 0)return;let W=L.source,tt=d.get(W);if(tt){let lt=tt[w.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&M(L),Object.keys(tt).length===0&&d.delete(W)}n.remove(L)}function M(L){let w=n.get(L);i.deleteTexture(w.__webglTexture);let W=L.source,tt=d.get(W);delete tt[w.__cacheKey],o.memory.textures--}function y(L){let w=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(w.__webglFramebuffer[tt]))for(let lt=0;lt<w.__webglFramebuffer[tt].length;lt++)i.deleteFramebuffer(w.__webglFramebuffer[tt][lt]);else i.deleteFramebuffer(w.__webglFramebuffer[tt]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[tt])}else{if(Array.isArray(w.__webglFramebuffer))for(let tt=0;tt<w.__webglFramebuffer.length;tt++)i.deleteFramebuffer(w.__webglFramebuffer[tt]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let tt=0;tt<w.__webglColorRenderbuffer.length;tt++)w.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[tt]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let W=L.textures;for(let tt=0,lt=W.length;tt<lt;tt++){let Q=n.get(W[tt]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),o.memory.textures--),n.remove(W[tt])}n.remove(L)}let T=0;function D(){T=0}function k(){let L=T;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),T+=1,L}function O(L){let w=[];return w.push(L.wrapS),w.push(L.wrapT),w.push(L.wrapR||0),w.push(L.magFilter),w.push(L.minFilter),w.push(L.anisotropy),w.push(L.internalFormat),w.push(L.format),w.push(L.type),w.push(L.generateMipmaps),w.push(L.premultiplyAlpha),w.push(L.flipY),w.push(L.unpackAlignment),w.push(L.colorSpace),w.join()}function N(L,w){let W=n.get(L);if(L.isVideoTexture&&Nt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&W.__version!==L.version){let tt=L.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{st(W,L,w);return}}else L.isExternalTexture&&(W.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+w)}function U(L,w){let W=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&W.__version!==L.version){st(W,L,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+w)}function z(L,w){let W=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&W.__version!==L.version){st(W,L,w);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+w)}function B(L,w){let W=n.get(L);if(L.version>0&&W.__version!==L.version){ct(W,L,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+w)}let K={[Mo]:i.REPEAT,[Ei]:i.CLAMP_TO_EDGE,[So]:i.MIRRORED_REPEAT},$={[An]:i.NEAREST,[Fh]:i.NEAREST_MIPMAP_NEAREST,[Rr]:i.NEAREST_MIPMAP_LINEAR,[Bn]:i.LINEAR,[oa]:i.LINEAR_MIPMAP_NEAREST,[Di]:i.LINEAR_MIPMAP_LINEAR},et={[zh]:i.NEVER,[Xh]:i.ALWAYS,[kh]:i.LESS,[sc]:i.LEQUAL,[Vh]:i.EQUAL,[Wh]:i.GEQUAL,[Hh]:i.GREATER,[Gh]:i.NOTEQUAL};function pt(L,w){if(w.type===Qn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Bn||w.magFilter===oa||w.magFilter===Rr||w.magFilter===Di||w.minFilter===Bn||w.minFilter===oa||w.minFilter===Rr||w.minFilter===Di)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,K[w.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,K[w.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,K[w.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,$[w.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,$[w.minFilter]),w.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,et[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===An||w.minFilter!==Rr&&w.minFilter!==Di||w.type===Qn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function bt(L,w){let W=!1;L.__webglInit===void 0&&(L.__webglInit=!0,w.addEventListener("dispose",b));let tt=w.source,lt=d.get(tt);lt===void 0&&(lt={},d.set(tt,lt));let Q=O(w);if(Q!==L.__cacheKey){lt[Q]===void 0&&(lt[Q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),lt[Q].usedTimes++;let Rt=lt[L.__cacheKey];Rt!==void 0&&(lt[L.__cacheKey].usedTimes--,Rt.usedTimes===0&&M(w)),L.__cacheKey=Q,L.__webglTexture=lt[Q].texture}return W}function Bt(L,w,W){return Math.floor(Math.floor(L/W)/w)}function It(L,w,W,tt){let Q=L.updateRanges;if(Q.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,W,tt,w.data);else{Q.sort((dt,Ct)=>dt.start-Ct.start);let Rt=0;for(let dt=1;dt<Q.length;dt++){let Ct=Q[Rt],Yt=Q[dt],zt=Ct.start+Ct.count,yt=Bt(Yt.start,w.width,4),V=Bt(Ct.start,w.width,4);Yt.start<=zt+1&&yt===V&&Bt(Yt.start+Yt.count-1,w.width,4)===yt?Ct.count=Math.max(Ct.count,Yt.start+Yt.count-Ct.start):(++Rt,Q[Rt]=Yt)}Q.length=Rt+1;let Mt=i.getParameter(i.UNPACK_ROW_LENGTH),At=i.getParameter(i.UNPACK_SKIP_PIXELS),Ft=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let dt=0,Ct=Q.length;dt<Ct;dt++){let Yt=Q[dt],zt=Math.floor(Yt.start/4),yt=Math.ceil(Yt.count/4),V=zt%w.width,R=Math.floor(zt/w.width),H=yt,Z=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,V),i.pixelStorei(i.UNPACK_SKIP_ROWS,R),e.texSubImage2D(i.TEXTURE_2D,0,V,R,H,Z,W,tt,w.data)}L.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Mt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,At),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ft)}}function st(L,w,W){let tt=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(tt=i.TEXTURE_3D);let lt=bt(L,w),Q=w.source;e.bindTexture(tt,L.__webglTexture,i.TEXTURE0+W);let Rt=n.get(Q);if(Q.version!==Rt.__version||lt===!0){e.activeTexture(i.TEXTURE0+W);let Mt=ue.getPrimaries(ue.workingColorSpace),At=w.colorSpace===gi?null:ue.getPrimaries(w.colorSpace),Ft=w.colorSpace===gi||Mt===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft);let dt=x(w.image,!1,s.maxTextureSize);dt=qt(w,dt);let Ct=r.convert(w.format,w.colorSpace),Yt=r.convert(w.type),zt=S(w.internalFormat,Ct,Yt,w.colorSpace,w.isVideoTexture);pt(tt,w);let yt,V=w.mipmaps,R=w.isVideoTexture!==!0,H=Rt.__version===void 0||lt===!0,Z=Q.dataReady,it=E(w,dt);if(w.isDepthTexture)zt=_(w.format===Gs,w.type),H&&(R?e.texStorage2D(i.TEXTURE_2D,1,zt,dt.width,dt.height):e.texImage2D(i.TEXTURE_2D,0,zt,dt.width,dt.height,0,Ct,Yt,null));else if(w.isDataTexture)if(V.length>0){R&&H&&e.texStorage2D(i.TEXTURE_2D,it,zt,V[0].width,V[0].height);for(let Y=0,G=V.length;Y<G;Y++)yt=V[Y],R?Z&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,yt.width,yt.height,Ct,Yt,yt.data):e.texImage2D(i.TEXTURE_2D,Y,zt,yt.width,yt.height,0,Ct,Yt,yt.data);w.generateMipmaps=!1}else R?(H&&e.texStorage2D(i.TEXTURE_2D,it,zt,dt.width,dt.height),Z&&It(w,dt,Ct,Yt)):e.texImage2D(i.TEXTURE_2D,0,zt,dt.width,dt.height,0,Ct,Yt,dt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){R&&H&&e.texStorage3D(i.TEXTURE_2D_ARRAY,it,zt,V[0].width,V[0].height,dt.depth);for(let Y=0,G=V.length;Y<G;Y++)if(yt=V[Y],w.format!==In)if(Ct!==null)if(R){if(Z)if(w.layerUpdates.size>0){let ot=fc(yt.width,yt.height,w.format,w.type);for(let X of w.layerUpdates){let j=yt.data.subarray(X*ot/yt.data.BYTES_PER_ELEMENT,(X+1)*ot/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,X,yt.width,yt.height,1,Ct,j)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,yt.width,yt.height,dt.depth,Ct,yt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Y,zt,yt.width,yt.height,dt.depth,0,yt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else R?Z&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,yt.width,yt.height,dt.depth,Ct,Yt,yt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Y,zt,yt.width,yt.height,dt.depth,0,Ct,Yt,yt.data)}else{R&&H&&e.texStorage2D(i.TEXTURE_2D,it,zt,V[0].width,V[0].height);for(let Y=0,G=V.length;Y<G;Y++)yt=V[Y],w.format!==In?Ct!==null?R?Z&&e.compressedTexSubImage2D(i.TEXTURE_2D,Y,0,0,yt.width,yt.height,Ct,yt.data):e.compressedTexImage2D(i.TEXTURE_2D,Y,zt,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):R?Z&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,yt.width,yt.height,Ct,Yt,yt.data):e.texImage2D(i.TEXTURE_2D,Y,zt,yt.width,yt.height,0,Ct,Yt,yt.data)}else if(w.isDataArrayTexture)if(R){if(H&&e.texStorage3D(i.TEXTURE_2D_ARRAY,it,zt,dt.width,dt.height,dt.depth),Z)if(w.layerUpdates.size>0){let Y=fc(dt.width,dt.height,w.format,w.type);for(let G of w.layerUpdates){let ot=dt.data.subarray(G*Y/dt.data.BYTES_PER_ELEMENT,(G+1)*Y/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,G,dt.width,dt.height,1,Ct,Yt,ot)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,Ct,Yt,dt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,zt,dt.width,dt.height,dt.depth,0,Ct,Yt,dt.data);else if(w.isData3DTexture)R?(H&&e.texStorage3D(i.TEXTURE_3D,it,zt,dt.width,dt.height,dt.depth),Z&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,Ct,Yt,dt.data)):e.texImage3D(i.TEXTURE_3D,0,zt,dt.width,dt.height,dt.depth,0,Ct,Yt,dt.data);else if(w.isFramebufferTexture){if(H)if(R)e.texStorage2D(i.TEXTURE_2D,it,zt,dt.width,dt.height);else{let Y=dt.width,G=dt.height;for(let ot=0;ot<it;ot++)e.texImage2D(i.TEXTURE_2D,ot,zt,Y,G,0,Ct,Yt,null),Y>>=1,G>>=1}}else if(V.length>0){if(R&&H){let Y=wt(V[0]);e.texStorage2D(i.TEXTURE_2D,it,zt,Y.width,Y.height)}for(let Y=0,G=V.length;Y<G;Y++)yt=V[Y],R?Z&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,Ct,Yt,yt):e.texImage2D(i.TEXTURE_2D,Y,zt,Ct,Yt,yt);w.generateMipmaps=!1}else if(R){if(H){let Y=wt(dt);e.texStorage2D(i.TEXTURE_2D,it,zt,Y.width,Y.height)}Z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ct,Yt,dt)}else e.texImage2D(i.TEXTURE_2D,0,zt,Ct,Yt,dt);m(w)&&u(tt),Rt.__version=Q.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function ct(L,w,W){if(w.image.length!==6)return;let tt=bt(L,w),lt=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+W);let Q=n.get(lt);if(lt.version!==Q.__version||tt===!0){e.activeTexture(i.TEXTURE0+W);let Rt=ue.getPrimaries(ue.workingColorSpace),Mt=w.colorSpace===gi?null:ue.getPrimaries(w.colorSpace),At=w.colorSpace===gi||Rt===Mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);let Ft=w.isCompressedTexture||w.image[0].isCompressedTexture,dt=w.image[0]&&w.image[0].isDataTexture,Ct=[];for(let G=0;G<6;G++)!Ft&&!dt?Ct[G]=x(w.image[G],!0,s.maxCubemapSize):Ct[G]=dt?w.image[G].image:w.image[G],Ct[G]=qt(w,Ct[G]);let Yt=Ct[0],zt=r.convert(w.format,w.colorSpace),yt=r.convert(w.type),V=S(w.internalFormat,zt,yt,w.colorSpace),R=w.isVideoTexture!==!0,H=Q.__version===void 0||tt===!0,Z=lt.dataReady,it=E(w,Yt);pt(i.TEXTURE_CUBE_MAP,w);let Y;if(Ft){R&&H&&e.texStorage2D(i.TEXTURE_CUBE_MAP,it,V,Yt.width,Yt.height);for(let G=0;G<6;G++){Y=Ct[G].mipmaps;for(let ot=0;ot<Y.length;ot++){let X=Y[ot];w.format!==In?zt!==null?R?Z&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+G,ot,0,0,X.width,X.height,zt,X.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+G,ot,V,X.width,X.height,0,X.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):R?Z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+G,ot,0,0,X.width,X.height,zt,yt,X.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+G,ot,V,X.width,X.height,0,zt,yt,X.data)}}}else{if(Y=w.mipmaps,R&&H){Y.length>0&&it++;let G=wt(Ct[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,it,V,G.width,G.height)}for(let G=0;G<6;G++)if(dt){R?Z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+G,0,0,0,Ct[G].width,Ct[G].height,zt,yt,Ct[G].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+G,0,V,Ct[G].width,Ct[G].height,0,zt,yt,Ct[G].data);for(let ot=0;ot<Y.length;ot++){let j=Y[ot].image[G].image;R?Z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+G,ot+1,0,0,j.width,j.height,zt,yt,j.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+G,ot+1,V,j.width,j.height,0,zt,yt,j.data)}}else{R?Z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+G,0,0,0,zt,yt,Ct[G]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+G,0,V,zt,yt,Ct[G]);for(let ot=0;ot<Y.length;ot++){let X=Y[ot];R?Z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+G,ot+1,0,0,zt,yt,X.image[G]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+G,ot+1,V,zt,yt,X.image[G])}}}m(w)&&u(i.TEXTURE_CUBE_MAP),Q.__version=lt.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function Tt(L,w,W,tt,lt,Q){let Rt=r.convert(W.format,W.colorSpace),Mt=r.convert(W.type),At=S(W.internalFormat,Rt,Mt,W.colorSpace),Ft=n.get(w),dt=n.get(W);if(dt.__renderTarget=w,!Ft.__hasExternalTextures){let Ct=Math.max(1,w.width>>Q),Yt=Math.max(1,w.height>>Q);lt===i.TEXTURE_3D||lt===i.TEXTURE_2D_ARRAY?e.texImage3D(lt,Q,At,Ct,Yt,w.depth,0,Rt,Mt,null):e.texImage2D(lt,Q,At,Ct,Yt,0,Rt,Mt,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),xt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,lt,dt.__webglTexture,0,Jt(w)):(lt===i.TEXTURE_2D||lt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,lt,dt.__webglTexture,Q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Pt(L,w,W){if(i.bindRenderbuffer(i.RENDERBUFFER,L),w.depthBuffer){let tt=w.depthTexture,lt=tt&&tt.isDepthTexture?tt.type:null,Q=_(w.stencilBuffer,lt),Rt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=Jt(w);xt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Mt,Q,w.width,w.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Mt,Q,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Q,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Rt,i.RENDERBUFFER,L)}else{let tt=w.textures;for(let lt=0;lt<tt.length;lt++){let Q=tt[lt],Rt=r.convert(Q.format,Q.colorSpace),Mt=r.convert(Q.type),At=S(Q.internalFormat,Rt,Mt,Q.colorSpace),Ft=Jt(w);W&&xt(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft,At,w.width,w.height):xt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ft,At,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,At,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function vt(L,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let tt=n.get(w.depthTexture);tt.__renderTarget=w,(!tt.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),N(w.depthTexture,0);let lt=tt.__webglTexture,Q=Jt(w);if(w.depthTexture.format===Ps)xt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,lt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,lt,0);else if(w.depthTexture.format===Gs)xt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,lt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,lt,0);else throw new Error("Unknown depthTexture format")}function Et(L){let w=n.get(L),W=L.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==L.depthTexture){let tt=L.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),tt){let lt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,tt.removeEventListener("dispose",lt)};tt.addEventListener("dispose",lt),w.__depthDisposeCallback=lt}w.__boundDepthTexture=tt}if(L.depthTexture&&!w.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");let tt=L.texture.mipmaps;tt&&tt.length>0?vt(w.__webglFramebuffer[0],L):vt(w.__webglFramebuffer,L)}else if(W){w.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[tt]),w.__webglDepthbuffer[tt]===void 0)w.__webglDepthbuffer[tt]=i.createRenderbuffer(),Pt(w.__webglDepthbuffer[tt],L,!1);else{let lt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=w.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,Q)}}else{let tt=L.texture.mipmaps;if(tt&&tt.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Pt(w.__webglDepthbuffer,L,!1);else{let lt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,Q)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function rt(L,w,W){let tt=n.get(L);w!==void 0&&Tt(tt.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&Et(L)}function I(L){let w=L.texture,W=n.get(L),tt=n.get(w);L.addEventListener("dispose",A);let lt=L.textures,Q=L.isWebGLCubeRenderTarget===!0,Rt=lt.length>1;if(Rt||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=w.version,o.memory.textures++),Q){W.__webglFramebuffer=[];for(let Mt=0;Mt<6;Mt++)if(w.mipmaps&&w.mipmaps.length>0){W.__webglFramebuffer[Mt]=[];for(let At=0;At<w.mipmaps.length;At++)W.__webglFramebuffer[Mt][At]=i.createFramebuffer()}else W.__webglFramebuffer[Mt]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){W.__webglFramebuffer=[];for(let Mt=0;Mt<w.mipmaps.length;Mt++)W.__webglFramebuffer[Mt]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Rt)for(let Mt=0,At=lt.length;Mt<At;Mt++){let Ft=n.get(lt[Mt]);Ft.__webglTexture===void 0&&(Ft.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&xt(L)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Mt=0;Mt<lt.length;Mt++){let At=lt[Mt];W.__webglColorRenderbuffer[Mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[Mt]);let Ft=r.convert(At.format,At.colorSpace),dt=r.convert(At.type),Ct=S(At.internalFormat,Ft,dt,At.colorSpace,L.isXRRenderTarget===!0),Yt=Jt(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,Yt,Ct,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,W.__webglColorRenderbuffer[Mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Pt(W.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),pt(i.TEXTURE_CUBE_MAP,w);for(let Mt=0;Mt<6;Mt++)if(w.mipmaps&&w.mipmaps.length>0)for(let At=0;At<w.mipmaps.length;At++)Tt(W.__webglFramebuffer[Mt][At],L,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,At);else Tt(W.__webglFramebuffer[Mt],L,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0);m(w)&&u(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Rt){for(let Mt=0,At=lt.length;Mt<At;Mt++){let Ft=lt[Mt],dt=n.get(Ft),Ct=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Ct=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Ct,dt.__webglTexture),pt(Ct,Ft),Tt(W.__webglFramebuffer,L,Ft,i.COLOR_ATTACHMENT0+Mt,Ct,0),m(Ft)&&u(Ct)}e.unbindTexture()}else{let Mt=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Mt=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Mt,tt.__webglTexture),pt(Mt,w),w.mipmaps&&w.mipmaps.length>0)for(let At=0;At<w.mipmaps.length;At++)Tt(W.__webglFramebuffer[At],L,w,i.COLOR_ATTACHMENT0,Mt,At);else Tt(W.__webglFramebuffer,L,w,i.COLOR_ATTACHMENT0,Mt,0);m(w)&&u(Mt),e.unbindTexture()}L.depthBuffer&&Et(L)}function gt(L){let w=L.textures;for(let W=0,tt=w.length;W<tt;W++){let lt=w[W];if(m(lt)){let Q=v(L),Rt=n.get(lt).__webglTexture;e.bindTexture(Q,Rt),u(Q),e.unbindTexture()}}}let mt=[],_t=[];function ft(L){if(L.samples>0){if(xt(L)===!1){let w=L.textures,W=L.width,tt=L.height,lt=i.COLOR_BUFFER_BIT,Q=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=n.get(L),Mt=w.length>1;if(Mt)for(let Ft=0;Ft<w.length;Ft++)e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer);let At=L.texture.mipmaps;At&&At.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Ft=0;Ft<w.length;Ft++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(lt|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(lt|=i.STENCIL_BUFFER_BIT)),Mt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[Ft]);let dt=n.get(w[Ft]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,dt,0)}i.blitFramebuffer(0,0,W,tt,0,0,W,tt,lt,i.NEAREST),c===!0&&(mt.length=0,_t.length=0,mt.push(i.COLOR_ATTACHMENT0+Ft),L.depthBuffer&&L.resolveDepthBuffer===!1&&(mt.push(Q),_t.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,_t)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,mt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Mt)for(let Ft=0;Ft<w.length;Ft++){e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[Ft]);let dt=n.get(w[Ft]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.TEXTURE_2D,dt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){let w=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Jt(L){return Math.min(s.maxSamples,L.samples)}function xt(L){let w=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Nt(L){let w=o.render.frame;h.get(L)!==w&&(h.set(L,w),L.update())}function qt(L,w){let W=L.colorSpace,tt=L.format,lt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||W!==Zi&&W!==gi&&(ue.getTransfer(W)===me?(tt!==In||lt!==Gn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),w}function wt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=D,this.setTexture2D=N,this.setTexture2DArray=U,this.setTexture3D=z,this.setTextureCube=B,this.rebindTextures=rt,this.setupRenderTarget=I,this.updateRenderTargetMipmap=gt,this.updateMultisampleRenderTarget=ft,this.setupDepthRenderbuffer=Et,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=xt}function dg(i,t){function e(n,s=gi){let r,o=ue.getTransfer(s);if(n===Gn)return i.UNSIGNED_BYTE;if(n===la)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ca)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Kl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===jl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Jl)return i.BYTE;if(n===$l)return i.SHORT;if(n===ks)return i.UNSIGNED_SHORT;if(n===aa)return i.INT;if(n===Ui)return i.UNSIGNED_INT;if(n===Qn)return i.FLOAT;if(n===Vs)return i.HALF_FLOAT;if(n===Ql)return i.ALPHA;if(n===tc)return i.RGB;if(n===In)return i.RGBA;if(n===Ps)return i.DEPTH_COMPONENT;if(n===Gs)return i.DEPTH_STENCIL;if(n===ec)return i.RED;if(n===ha)return i.RED_INTEGER;if(n===nc)return i.RG;if(n===ua)return i.RG_INTEGER;if(n===fa)return i.RGBA_INTEGER;if(n===Ir||n===Pr||n===Lr||n===Dr)if(o===me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ir)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ir)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Pr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Lr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Dr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===da||n===pa||n===ma||n===ga)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===da)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===pa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ma)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ga)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===xa||n===_a||n===ya)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===xa||n===_a)return o===me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ya)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===va||n===Ma||n===Sa||n===ba||n===wa||n===Ta||n===Ea||n===Aa||n===Ca||n===Ra||n===Ia||n===Pa||n===La||n===Da)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===va)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ma)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Sa)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ba)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wa)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ta)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ea)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Aa)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ca)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ra)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ia)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Pa)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===La)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Da)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ua||n===Fa||n===Na)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ua)return o===me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Fa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Na)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Oa||n===Ba||n===za||n===ka)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Oa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ba)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===za)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ka)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Hs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var pg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mg=`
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

}`,Tc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new br(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new kn({vertexShader:pg,fragmentShader:mg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new de(new di(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ec=class extends ui{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,d=null,p=null,g=null,x=typeof XRWebGLBinding<"u",m=new Tc,u={},v=e.getContextAttributes(),S=null,_=null,E=[],b=[],A=new Xt,P=null,M=new De;M.viewport=new pe;let y=new De;y.viewport=new pe;let T=[M,y],D=new $o,k=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(st){let ct=E[st];return ct===void 0&&(ct=new Fs,E[st]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function(st){let ct=E[st];return ct===void 0&&(ct=new Fs,E[st]=ct),ct.getGripSpace()},this.getHand=function(st){let ct=E[st];return ct===void 0&&(ct=new Fs,E[st]=ct),ct.getHandSpace()};function N(st){let ct=b.indexOf(st.inputSource);if(ct===-1)return;let Tt=E[ct];Tt!==void 0&&(Tt.update(st.inputSource,st.frame,l||o),Tt.dispatchEvent({type:st.type,data:st.inputSource}))}function U(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",z);for(let st=0;st<E.length;st++){let ct=b[st];ct!==null&&(b[st]=null,E[st].disconnect(ct))}k=null,O=null,m.reset();for(let st in u)delete u[st];t.setRenderTarget(S),p=null,d=null,f=null,s=null,_=null,It.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(st){r=st,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(st){a=st,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(st){l=st},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(st){if(s=st,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",U),s.addEventListener("inputsourceschange",z),v.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Tt=null,Pt=null,vt=null;v.depth&&(vt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Tt=v.stencil?Gs:Ps,Pt=v.stencil?Hs:Ui);let Et={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(Et),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new Jn(d.textureWidth,d.textureHeight,{format:In,type:Gn,depthTexture:new Sr(d.textureWidth,d.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,Tt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let Tt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,Tt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new Jn(p.framebufferWidth,p.framebufferHeight,{format:In,type:Gn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),It.setContext(s),It.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function z(st){for(let ct=0;ct<st.removed.length;ct++){let Tt=st.removed[ct],Pt=b.indexOf(Tt);Pt>=0&&(b[Pt]=null,E[Pt].disconnect(Tt))}for(let ct=0;ct<st.added.length;ct++){let Tt=st.added[ct],Pt=b.indexOf(Tt);if(Pt===-1){for(let Et=0;Et<E.length;Et++)if(Et>=b.length){b.push(Tt),Pt=Et;break}else if(b[Et]===null){b[Et]=Tt,Pt=Et;break}if(Pt===-1)break}let vt=E[Pt];vt&&vt.connect(Tt)}}let B=new F,K=new F;function $(st,ct,Tt){B.setFromMatrixPosition(ct.matrixWorld),K.setFromMatrixPosition(Tt.matrixWorld);let Pt=B.distanceTo(K),vt=ct.projectionMatrix.elements,Et=Tt.projectionMatrix.elements,rt=vt[14]/(vt[10]-1),I=vt[14]/(vt[10]+1),gt=(vt[9]+1)/vt[5],mt=(vt[9]-1)/vt[5],_t=(vt[8]-1)/vt[0],ft=(Et[8]+1)/Et[0],Jt=rt*_t,xt=rt*ft,Nt=Pt/(-_t+ft),qt=Nt*-_t;if(ct.matrixWorld.decompose(st.position,st.quaternion,st.scale),st.translateX(qt),st.translateZ(Nt),st.matrixWorld.compose(st.position,st.quaternion,st.scale),st.matrixWorldInverse.copy(st.matrixWorld).invert(),vt[10]===-1)st.projectionMatrix.copy(ct.projectionMatrix),st.projectionMatrixInverse.copy(ct.projectionMatrixInverse);else{let wt=rt+Nt,L=I+Nt,w=Jt-qt,W=xt+(Pt-qt),tt=gt*I/L*wt,lt=mt*I/L*wt;st.projectionMatrix.makePerspective(w,W,tt,lt,wt,L),st.projectionMatrixInverse.copy(st.projectionMatrix).invert()}}function et(st,ct){ct===null?st.matrixWorld.copy(st.matrix):st.matrixWorld.multiplyMatrices(ct.matrixWorld,st.matrix),st.matrixWorldInverse.copy(st.matrixWorld).invert()}this.updateCamera=function(st){if(s===null)return;let ct=st.near,Tt=st.far;m.texture!==null&&(m.depthNear>0&&(ct=m.depthNear),m.depthFar>0&&(Tt=m.depthFar)),D.near=y.near=M.near=ct,D.far=y.far=M.far=Tt,(k!==D.near||O!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),k=D.near,O=D.far),D.layers.mask=st.layers.mask|6,M.layers.mask=D.layers.mask&3,y.layers.mask=D.layers.mask&5;let Pt=st.parent,vt=D.cameras;et(D,Pt);for(let Et=0;Et<vt.length;Et++)et(vt[Et],Pt);vt.length===2?$(D,M,y):D.projectionMatrix.copy(M.projectionMatrix),pt(st,D,Pt)};function pt(st,ct,Tt){Tt===null?st.matrix.copy(ct.matrixWorld):(st.matrix.copy(Tt.matrixWorld),st.matrix.invert(),st.matrix.multiply(ct.matrixWorld)),st.matrix.decompose(st.position,st.quaternion,st.scale),st.updateMatrixWorld(!0),st.projectionMatrix.copy(ct.projectionMatrix),st.projectionMatrixInverse.copy(ct.projectionMatrixInverse),st.isPerspectiveCamera&&(st.fov=wo*2*Math.atan(1/st.projectionMatrix.elements[5]),st.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(st){c=st,d!==null&&(d.fixedFoveation=st),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=st)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(st){return u[st]};let bt=null;function Bt(st,ct){if(h=ct.getViewerPose(l||o),g=ct,h!==null){let Tt=h.views;p!==null&&(t.setRenderTargetFramebuffer(_,p.framebuffer),t.setRenderTarget(_));let Pt=!1;Tt.length!==D.cameras.length&&(D.cameras.length=0,Pt=!0);for(let I=0;I<Tt.length;I++){let gt=Tt[I],mt=null;if(p!==null)mt=p.getViewport(gt);else{let ft=f.getViewSubImage(d,gt);mt=ft.viewport,I===0&&(t.setRenderTargetTextures(_,ft.colorTexture,ft.depthStencilTexture),t.setRenderTarget(_))}let _t=T[I];_t===void 0&&(_t=new De,_t.layers.enable(I),_t.viewport=new pe,T[I]=_t),_t.matrix.fromArray(gt.transform.matrix),_t.matrix.decompose(_t.position,_t.quaternion,_t.scale),_t.projectionMatrix.fromArray(gt.projectionMatrix),_t.projectionMatrixInverse.copy(_t.projectionMatrix).invert(),_t.viewport.set(mt.x,mt.y,mt.width,mt.height),I===0&&(D.matrix.copy(_t.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Pt===!0&&D.cameras.push(_t)}let vt=s.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let I=f.getDepthInformation(Tt[0]);I&&I.isValid&&I.texture&&m.init(I,s.renderState)}if(vt&&vt.includes("camera-access")&&x){t.state.unbindTexture(),f=n.getBinding();for(let I=0;I<Tt.length;I++){let gt=Tt[I].camera;if(gt){let mt=u[gt];mt||(mt=new br,u[gt]=mt);let _t=f.getCameraImage(gt);mt.sourceTexture=_t}}}}for(let Tt=0;Tt<E.length;Tt++){let Pt=b[Tt],vt=E[Tt];Pt!==null&&vt!==void 0&&vt.update(Pt,ct,l||o)}bt&&bt(st,ct),ct.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ct}),g=null}let It=new vu;It.setAnimationLoop(Bt),this.setAnimationLoop=function(st){bt=st},this.dispose=function(){}}},cs=new _n,gg=new ye;function xg(i,t){function e(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function n(m,u){u.color.getRGB(m.fogColor.value,lc(i)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function s(m,u,v,S,_){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(m,u):u.isMeshToonMaterial?(r(m,u),f(m,u)):u.isMeshPhongMaterial?(r(m,u),h(m,u)):u.isMeshStandardMaterial?(r(m,u),d(m,u),u.isMeshPhysicalMaterial&&p(m,u,_)):u.isMeshMatcapMaterial?(r(m,u),g(m,u)):u.isMeshDepthMaterial?r(m,u):u.isMeshDistanceMaterial?(r(m,u),x(m,u)):u.isMeshNormalMaterial?r(m,u):u.isLineBasicMaterial?(o(m,u),u.isLineDashedMaterial&&a(m,u)):u.isPointsMaterial?c(m,u,v,S):u.isSpriteMaterial?l(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,e(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===nn&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,e(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===nn&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,e(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,e(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);let v=t.get(u),S=v.envMap,_=v.envMapRotation;S&&(m.envMap.value=S,cs.copy(_),cs.x*=-1,cs.y*=-1,cs.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(cs.y*=-1,cs.z*=-1),m.envMapRotation.value.setFromMatrix4(gg.makeRotationFromEuler(cs)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,m.aoMapTransform))}function o(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform))}function a(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function c(m,u,v,S){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*v,m.scale.value=S*.5,u.map&&(m.map.value=u.map,e(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function l(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function h(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function f(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function d(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function p(m,u,v){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===nn&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,u){u.matcap&&(m.matcap.value=u.matcap)}function x(m,u){let v=t.get(u).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function _g(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,S){let _=S.program;n.uniformBlockBinding(v,_)}function l(v,S){let _=s[v.id];_===void 0&&(g(v),_=h(v),s[v.id]=_,v.addEventListener("dispose",m));let E=S.program;n.updateUBOMapping(v,E);let b=t.render.frame;r[v.id]!==b&&(d(v),r[v.id]=b)}function h(v){let S=f();v.__bindingPointIndex=S;let _=i.createBuffer(),E=v.__size,b=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,E,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,_),_}function f(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let S=s[v.id],_=v.uniforms,E=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let b=0,A=_.length;b<A;b++){let P=Array.isArray(_[b])?_[b]:[_[b]];for(let M=0,y=P.length;M<y;M++){let T=P[M];if(p(T,b,M,E)===!0){let D=T.__offset,k=Array.isArray(T.value)?T.value:[T.value],O=0;for(let N=0;N<k.length;N++){let U=k[N],z=x(U);typeof U=="number"||typeof U=="boolean"?(T.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,D+O,T.__data)):U.isMatrix3?(T.__data[0]=U.elements[0],T.__data[1]=U.elements[1],T.__data[2]=U.elements[2],T.__data[3]=0,T.__data[4]=U.elements[3],T.__data[5]=U.elements[4],T.__data[6]=U.elements[5],T.__data[7]=0,T.__data[8]=U.elements[6],T.__data[9]=U.elements[7],T.__data[10]=U.elements[8],T.__data[11]=0):(U.toArray(T.__data,O),O+=z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(v,S,_,E){let b=v.value,A=S+"_"+_;if(E[A]===void 0)return typeof b=="number"||typeof b=="boolean"?E[A]=b:E[A]=b.clone(),!0;{let P=E[A];if(typeof b=="number"||typeof b=="boolean"){if(P!==b)return E[A]=b,!0}else if(P.equals(b)===!1)return P.copy(b),!0}return!1}function g(v){let S=v.uniforms,_=0,E=16;for(let A=0,P=S.length;A<P;A++){let M=Array.isArray(S[A])?S[A]:[S[A]];for(let y=0,T=M.length;y<T;y++){let D=M[y],k=Array.isArray(D.value)?D.value:[D.value];for(let O=0,N=k.length;O<N;O++){let U=k[O],z=x(U),B=_%E,K=B%z.boundary,$=B+K;_+=K,$!==0&&E-$<z.storage&&(_+=E-$),D.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=_,_+=z.storage}}}let b=_%E;return b>0&&(_+=E-b),v.__size=_,v.__cache={},this}function x(v){let S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=48,S.storage=48):v.isMatrix4?(S.boundary=64,S.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),S}function m(v){let S=v.target;S.removeEventListener("dispose",m);let _=o.indexOf(S.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function u(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:c,update:l,dispose:u}}var Xa=class{constructor(t={}){let{canvas:e=qh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,u=null,v=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,E=!1;this._outputColorSpace=We;let b=0,A=0,P=null,M=-1,y=null,T=new pe,D=new pe,k=null,O=new se(0),N=0,U=e.width,z=e.height,B=1,K=null,$=null,et=new pe(0,0,U,z),pt=new pe(0,0,U,z),bt=!1,Bt=new Ns,It=!1,st=!1,ct=new ye,Tt=new F,Pt=new pe,vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Et=!1;function rt(){return P===null?B:1}let I=n;function gt(C,q){return e.getContext(C,q)}try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",Z,!1),e.addEventListener("webglcontextrestored",it,!1),e.addEventListener("webglcontextcreationerror",Y,!1),I===null){let q="webgl2";if(I=gt(q,C),I===null)throw gt(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let mt,_t,ft,Jt,xt,Nt,qt,wt,L,w,W,tt,lt,Q,Rt,Mt,At,Ft,dt,Ct,Yt,zt,yt,V;function R(){mt=new Nm(I),mt.init(),zt=new dg(I,mt),_t=new Rm(I,mt,t,zt),ft=new ug(I,mt),_t.reversedDepthBuffer&&d&&ft.buffers.depth.setReversed(!0),Jt=new zm(I),xt=new j0,Nt=new fg(I,mt,ft,xt,_t,zt,Jt),qt=new Pm(_),wt=new Fm(_),L=new Xf(I),yt=new Am(I,L),w=new Om(I,L,Jt,yt),W=new Vm(I,w,L,Jt),dt=new km(I,_t,Nt),Mt=new Im(xt),tt=new K0(_,qt,wt,mt,_t,yt,Mt),lt=new xg(_,xt),Q=new tg,Rt=new og(mt),Ft=new Em(_,qt,wt,ft,W,p,c),At=new cg(_,W,_t),V=new _g(I,Jt,_t,ft),Ct=new Cm(I,mt,Jt),Yt=new Bm(I,mt,Jt),Jt.programs=tt.programs,_.capabilities=_t,_.extensions=mt,_.properties=xt,_.renderLists=Q,_.shadowMap=At,_.state=ft,_.info=Jt}R();let H=new Ec(_,I);this.xr=H,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let C=mt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=mt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(C){C!==void 0&&(B=C,this.setSize(U,z,!1))},this.getSize=function(C){return C.set(U,z)},this.setSize=function(C,q,nt=!0){if(H.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=C,z=q,e.width=Math.floor(C*B),e.height=Math.floor(q*B),nt===!0&&(e.style.width=C+"px",e.style.height=q+"px"),this.setViewport(0,0,C,q)},this.getDrawingBufferSize=function(C){return C.set(U*B,z*B).floor()},this.setDrawingBufferSize=function(C,q,nt){U=C,z=q,B=nt,e.width=Math.floor(C*nt),e.height=Math.floor(q*nt),this.setViewport(0,0,C,q)},this.getCurrentViewport=function(C){return C.copy(T)},this.getViewport=function(C){return C.copy(et)},this.setViewport=function(C,q,nt,at){C.isVector4?et.set(C.x,C.y,C.z,C.w):et.set(C,q,nt,at),ft.viewport(T.copy(et).multiplyScalar(B).round())},this.getScissor=function(C){return C.copy(pt)},this.setScissor=function(C,q,nt,at){C.isVector4?pt.set(C.x,C.y,C.z,C.w):pt.set(C,q,nt,at),ft.scissor(D.copy(pt).multiplyScalar(B).round())},this.getScissorTest=function(){return bt},this.setScissorTest=function(C){ft.setScissorTest(bt=C)},this.setOpaqueSort=function(C){K=C},this.setTransparentSort=function(C){$=C},this.getClearColor=function(C){return C.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor(...arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha(...arguments)},this.clear=function(C=!0,q=!0,nt=!0){let at=0;if(C){let J=!1;if(P!==null){let St=P.texture.format;J=St===fa||St===ua||St===ha}if(J){let St=P.texture.type,Ot=St===Gn||St===Ui||St===ks||St===Hs||St===la||St===ca,Gt=Ft.getClearColor(),Vt=Ft.getClearAlpha(),Qt=Gt.r,te=Gt.g,$t=Gt.b;Ot?(g[0]=Qt,g[1]=te,g[2]=$t,g[3]=Vt,I.clearBufferuiv(I.COLOR,0,g)):(x[0]=Qt,x[1]=te,x[2]=$t,x[3]=Vt,I.clearBufferiv(I.COLOR,0,x))}else at|=I.COLOR_BUFFER_BIT}q&&(at|=I.DEPTH_BUFFER_BIT),nt&&(at|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(at)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Z,!1),e.removeEventListener("webglcontextrestored",it,!1),e.removeEventListener("webglcontextcreationerror",Y,!1),Ft.dispose(),Q.dispose(),Rt.dispose(),xt.dispose(),qt.dispose(),wt.dispose(),W.dispose(),yt.dispose(),V.dispose(),tt.dispose(),H.dispose(),H.removeEventListener("sessionstart",Dt),H.removeEventListener("sessionend",kt),Ht.stop()};function Z(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function it(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let C=Jt.autoReset,q=At.enabled,nt=At.autoUpdate,at=At.needsUpdate,J=At.type;R(),Jt.autoReset=C,At.enabled=q,At.autoUpdate=nt,At.needsUpdate=at,At.type=J}function Y(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function G(C){let q=C.target;q.removeEventListener("dispose",G),ot(q)}function ot(C){X(C),xt.remove(C)}function X(C){let q=xt.get(C).programs;q!==void 0&&(q.forEach(function(nt){tt.releaseProgram(nt)}),C.isShaderMaterial&&tt.releaseShaderCache(C))}this.renderBufferDirect=function(C,q,nt,at,J,St){q===null&&(q=vt);let Ot=J.isMesh&&J.matrixWorld.determinant()<0,Gt=dn(C,q,nt,at,J);ft.setMaterial(at,Ot);let Vt=nt.index,Qt=1;if(at.wireframe===!0){if(Vt=w.getWireframeAttribute(nt),Vt===void 0)return;Qt=2}let te=nt.drawRange,$t=nt.attributes.position,he=te.start*Qt,ge=(te.start+te.count)*Qt;St!==null&&(he=Math.max(he,St.start*Qt),ge=Math.min(ge,(St.start+St.count)*Qt)),Vt!==null?(he=Math.max(he,0),ge=Math.min(ge,Vt.count)):$t!=null&&(he=Math.max(he,0),ge=Math.min(ge,$t.count));let Re=ge-he;if(Re<0||Re===1/0)return;yt.setup(J,at,Gt,nt,Vt);let Me,_e=Ct;if(Vt!==null&&(Me=L.get(Vt),_e=Yt,_e.setIndex(Me)),J.isMesh)at.wireframe===!0?(ft.setLineWidth(at.wireframeLinewidth*rt()),_e.setMode(I.LINES)):_e.setMode(I.TRIANGLES);else if(J.isLine){let Kt=at.linewidth;Kt===void 0&&(Kt=1),ft.setLineWidth(Kt*rt()),J.isLineSegments?_e.setMode(I.LINES):J.isLineLoop?_e.setMode(I.LINE_LOOP):_e.setMode(I.LINE_STRIP)}else J.isPoints?_e.setMode(I.POINTS):J.isSprite&&_e.setMode(I.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)Ls("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),_e.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(mt.get("WEBGL_multi_draw"))_e.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Kt=J._multiDrawStarts,Ae=J._multiDrawCounts,fe=J._multiDrawCount,pn=Vt?L.get(Vt).bytesPerElement:1,xs=xt.get(at).currentProgram.getUniforms();for(let mn=0;mn<fe;mn++)xs.setValue(I,"_gl_DrawID",mn),_e.render(Kt[mn]/pn,Ae[mn])}else if(J.isInstancedMesh)_e.renderInstances(he,Re,J.count);else if(nt.isInstancedBufferGeometry){let Kt=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,Ae=Math.min(nt.instanceCount,Kt);_e.renderInstances(he,Re,Ae)}else _e.render(he,Re)};function j(C,q,nt){C.transparent===!0&&C.side===Fe&&C.forceSinglePass===!1?(C.side=nn,C.needsUpdate=!0,Ee(C,q,nt),C.side=hi,C.needsUpdate=!0,Ee(C,q,nt),C.side=Fe):Ee(C,q,nt)}this.compile=function(C,q,nt=null){nt===null&&(nt=C),u=Rt.get(nt),u.init(q),S.push(u),nt.traverseVisible(function(J){J.isLight&&J.layers.test(q.layers)&&(u.pushLight(J),J.castShadow&&u.pushShadow(J))}),C!==nt&&C.traverseVisible(function(J){J.isLight&&J.layers.test(q.layers)&&(u.pushLight(J),J.castShadow&&u.pushShadow(J))}),u.setupLights();let at=new Set;return C.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let St=J.material;if(St)if(Array.isArray(St))for(let Ot=0;Ot<St.length;Ot++){let Gt=St[Ot];j(Gt,nt,J),at.add(Gt)}else j(St,nt,J),at.add(St)}),u=S.pop(),at},this.compileAsync=function(C,q,nt=null){let at=this.compile(C,q,nt);return new Promise(J=>{function St(){if(at.forEach(function(Ot){xt.get(Ot).currentProgram.isReady()&&at.delete(Ot)}),at.size===0){J(C);return}setTimeout(St,10)}mt.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let ut=null;function Lt(C){ut&&ut(C)}function Dt(){Ht.stop()}function kt(){Ht.start()}let Ht=new vu;Ht.setAnimationLoop(Lt),typeof self<"u"&&Ht.setContext(self),this.setAnimationLoop=function(C){ut=C,H.setAnimationLoop(C),C===null?Ht.stop():Ht.start()},H.addEventListener("sessionstart",Dt),H.addEventListener("sessionend",kt),this.render=function(C,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),H.enabled===!0&&H.isPresenting===!0&&(H.cameraAutoUpdate===!0&&H.updateCamera(q),q=H.getCamera()),C.isScene===!0&&C.onBeforeRender(_,C,q,P),u=Rt.get(C,S.length),u.init(q),S.push(u),ct.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),Bt.setFromProjectionMatrix(ct,On,q.reversedDepth),st=this.localClippingEnabled,It=Mt.init(this.clippingPlanes,st),m=Q.get(C,v.length),m.init(),v.push(m),H.enabled===!0&&H.isPresenting===!0){let St=_.xr.getDepthSensingMesh();St!==null&&ee(St,q,-1/0,_.sortObjects)}ee(C,q,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(K,$),Et=H.enabled===!1||H.isPresenting===!1||H.hasDepthSensing()===!1,Et&&Ft.addToRenderList(m,C),this.info.render.frame++,It===!0&&Mt.beginShadows();let nt=u.state.shadowsArray;At.render(nt,C,q),It===!0&&Mt.endShadows(),this.info.autoReset===!0&&this.info.reset();let at=m.opaque,J=m.transmissive;if(u.setupLights(),q.isArrayCamera){let St=q.cameras;if(J.length>0)for(let Ot=0,Gt=St.length;Ot<Gt;Ot++){let Vt=St[Ot];oe(at,J,C,Vt)}Et&&Ft.render(C);for(let Ot=0,Gt=St.length;Ot<Gt;Ot++){let Vt=St[Ot];le(m,C,Vt,Vt.viewport)}}else J.length>0&&oe(at,J,C,q),Et&&Ft.render(C),le(m,C,q);P!==null&&A===0&&(Nt.updateMultisampleRenderTarget(P),Nt.updateRenderTargetMipmap(P)),C.isScene===!0&&C.onAfterRender(_,C,q),yt.resetDefaultState(),M=-1,y=null,S.pop(),S.length>0?(u=S[S.length-1],It===!0&&Mt.setGlobalState(_.clippingPlanes,u.state.camera)):u=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function ee(C,q,nt,at){if(C.visible===!1)return;if(C.layers.test(q.layers)){if(C.isGroup)nt=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(q);else if(C.isLight)u.pushLight(C),C.castShadow&&u.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Bt.intersectsSprite(C)){at&&Pt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(ct);let Ot=W.update(C),Gt=C.material;Gt.visible&&m.push(C,Ot,Gt,nt,Pt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Bt.intersectsObject(C))){let Ot=W.update(C),Gt=C.material;if(at&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Pt.copy(C.boundingSphere.center)):(Ot.boundingSphere===null&&Ot.computeBoundingSphere(),Pt.copy(Ot.boundingSphere.center)),Pt.applyMatrix4(C.matrixWorld).applyMatrix4(ct)),Array.isArray(Gt)){let Vt=Ot.groups;for(let Qt=0,te=Vt.length;Qt<te;Qt++){let $t=Vt[Qt],he=Gt[$t.materialIndex];he&&he.visible&&m.push(C,Ot,he,nt,Pt.z,$t)}}else Gt.visible&&m.push(C,Ot,Gt,nt,Pt.z,null)}}let St=C.children;for(let Ot=0,Gt=St.length;Ot<Gt;Ot++)ee(St[Ot],q,nt,at)}function le(C,q,nt,at){let J=C.opaque,St=C.transmissive,Ot=C.transparent;u.setupLightsView(nt),It===!0&&Mt.setGlobalState(_.clippingPlanes,nt),at&&ft.viewport(T.copy(at)),J.length>0&&Te(J,q,nt),St.length>0&&Te(St,q,nt),Ot.length>0&&Te(Ot,q,nt),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function oe(C,q,nt,at){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[at.id]===void 0&&(u.state.transmissionRenderTarget[at.id]=new Jn(1,1,{generateMipmaps:!0,type:mt.has("EXT_color_buffer_half_float")||mt.has("EXT_color_buffer_float")?Vs:Gn,minFilter:Di,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ue.workingColorSpace}));let St=u.state.transmissionRenderTarget[at.id],Ot=at.viewport||T;St.setSize(Ot.z*_.transmissionResolutionScale,Ot.w*_.transmissionResolutionScale);let Gt=_.getRenderTarget(),Vt=_.getActiveCubeFace(),Qt=_.getActiveMipmapLevel();_.setRenderTarget(St),_.getClearColor(O),N=_.getClearAlpha(),N<1&&_.setClearColor(16777215,.5),_.clear(),Et&&Ft.render(nt);let te=_.toneMapping;_.toneMapping=mi;let $t=at.viewport;if(at.viewport!==void 0&&(at.viewport=void 0),u.setupLightsView(at),It===!0&&Mt.setGlobalState(_.clippingPlanes,at),Te(C,nt,at),Nt.updateMultisampleRenderTarget(St),Nt.updateRenderTargetMipmap(St),mt.has("WEBGL_multisampled_render_to_texture")===!1){let he=!1;for(let ge=0,Re=q.length;ge<Re;ge++){let Me=q[ge],_e=Me.object,Kt=Me.geometry,Ae=Me.material,fe=Me.group;if(Ae.side===Fe&&_e.layers.test(at.layers)){let pn=Ae.side;Ae.side=nn,Ae.needsUpdate=!0,we(_e,nt,at,Kt,Ae,fe),Ae.side=pn,Ae.needsUpdate=!0,he=!0}}he===!0&&(Nt.updateMultisampleRenderTarget(St),Nt.updateRenderTargetMipmap(St))}_.setRenderTarget(Gt,Vt,Qt),_.setClearColor(O,N),$t!==void 0&&(at.viewport=$t),_.toneMapping=te}function Te(C,q,nt){let at=q.isScene===!0?q.overrideMaterial:null;for(let J=0,St=C.length;J<St;J++){let Ot=C[J],Gt=Ot.object,Vt=Ot.geometry,Qt=Ot.group,te=Ot.material;te.allowOverride===!0&&at!==null&&(te=at),Gt.layers.test(nt.layers)&&we(Gt,q,nt,Vt,te,Qt)}}function we(C,q,nt,at,J,St){C.onBeforeRender(_,q,nt,at,J,St),C.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),J.onBeforeRender(_,q,nt,at,C,St),J.transparent===!0&&J.side===Fe&&J.forceSinglePass===!1?(J.side=nn,J.needsUpdate=!0,_.renderBufferDirect(nt,q,at,J,C,St),J.side=hi,J.needsUpdate=!0,_.renderBufferDirect(nt,q,at,J,C,St),J.side=Fe):_.renderBufferDirect(nt,q,at,J,C,St),C.onAfterRender(_,q,nt,at,J,St)}function Ee(C,q,nt){q.isScene!==!0&&(q=vt);let at=xt.get(C),J=u.state.lights,St=u.state.shadowsArray,Ot=J.state.version,Gt=tt.getParameters(C,J.state,St,q,nt),Vt=tt.getProgramCacheKey(Gt),Qt=at.programs;at.environment=C.isMeshStandardMaterial?q.environment:null,at.fog=q.fog,at.envMap=(C.isMeshStandardMaterial?wt:qt).get(C.envMap||at.environment),at.envMapRotation=at.environment!==null&&C.envMap===null?q.environmentRotation:C.envMapRotation,Qt===void 0&&(C.addEventListener("dispose",G),Qt=new Map,at.programs=Qt);let te=Qt.get(Vt);if(te!==void 0){if(at.currentProgram===te&&at.lightsStateVersion===Ot)return fn(C,Gt),te}else Gt.uniforms=tt.getUniforms(C),C.onBeforeCompile(Gt,_),te=tt.acquireProgram(Gt,Vt),Qt.set(Vt,te),at.uniforms=Gt.uniforms;let $t=at.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&($t.clippingPlanes=Mt.uniform),fn(C,Gt),at.needsLights=ju(C),at.lightsStateVersion=Ot,at.needsLights&&($t.ambientLightColor.value=J.state.ambient,$t.lightProbe.value=J.state.probe,$t.directionalLights.value=J.state.directional,$t.directionalLightShadows.value=J.state.directionalShadow,$t.spotLights.value=J.state.spot,$t.spotLightShadows.value=J.state.spotShadow,$t.rectAreaLights.value=J.state.rectArea,$t.ltc_1.value=J.state.rectAreaLTC1,$t.ltc_2.value=J.state.rectAreaLTC2,$t.pointLights.value=J.state.point,$t.pointLightShadows.value=J.state.pointShadow,$t.hemisphereLights.value=J.state.hemi,$t.directionalShadowMap.value=J.state.directionalShadowMap,$t.directionalShadowMatrix.value=J.state.directionalShadowMatrix,$t.spotShadowMap.value=J.state.spotShadowMap,$t.spotLightMatrix.value=J.state.spotLightMatrix,$t.spotLightMap.value=J.state.spotLightMap,$t.pointShadowMap.value=J.state.pointShadowMap,$t.pointShadowMatrix.value=J.state.pointShadowMatrix),at.currentProgram=te,at.uniformsList=null,te}function ze(C){if(C.uniformsList===null){let q=C.currentProgram.getUniforms();C.uniformsList=qs.seqWithValue(q.seq,C.uniforms)}return C.uniformsList}function fn(C,q){let nt=xt.get(C);nt.outputColorSpace=q.outputColorSpace,nt.batching=q.batching,nt.batchingColor=q.batchingColor,nt.instancing=q.instancing,nt.instancingColor=q.instancingColor,nt.instancingMorph=q.instancingMorph,nt.skinning=q.skinning,nt.morphTargets=q.morphTargets,nt.morphNormals=q.morphNormals,nt.morphColors=q.morphColors,nt.morphTargetsCount=q.morphTargetsCount,nt.numClippingPlanes=q.numClippingPlanes,nt.numIntersection=q.numClipIntersection,nt.vertexAlphas=q.vertexAlphas,nt.vertexTangents=q.vertexTangents,nt.toneMapping=q.toneMapping}function dn(C,q,nt,at,J){q.isScene!==!0&&(q=vt),Nt.resetTextureUnits();let St=q.fog,Ot=at.isMeshStandardMaterial?q.environment:null,Gt=P===null?_.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Zi,Vt=(at.isMeshStandardMaterial?wt:qt).get(at.envMap||Ot),Qt=at.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,te=!!nt.attributes.tangent&&(!!at.normalMap||at.anisotropy>0),$t=!!nt.morphAttributes.position,he=!!nt.morphAttributes.normal,ge=!!nt.morphAttributes.color,Re=mi;at.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Re=_.toneMapping);let Me=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,_e=Me!==void 0?Me.length:0,Kt=xt.get(at),Ae=u.state.lights;if(It===!0&&(st===!0||C!==y)){let tn=C===y&&at.id===M;Mt.setState(at,C,tn)}let fe=!1;at.version===Kt.__version?(Kt.needsLights&&Kt.lightsStateVersion!==Ae.state.version||Kt.outputColorSpace!==Gt||J.isBatchedMesh&&Kt.batching===!1||!J.isBatchedMesh&&Kt.batching===!0||J.isBatchedMesh&&Kt.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&Kt.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&Kt.instancing===!1||!J.isInstancedMesh&&Kt.instancing===!0||J.isSkinnedMesh&&Kt.skinning===!1||!J.isSkinnedMesh&&Kt.skinning===!0||J.isInstancedMesh&&Kt.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Kt.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Kt.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Kt.instancingMorph===!1&&J.morphTexture!==null||Kt.envMap!==Vt||at.fog===!0&&Kt.fog!==St||Kt.numClippingPlanes!==void 0&&(Kt.numClippingPlanes!==Mt.numPlanes||Kt.numIntersection!==Mt.numIntersection)||Kt.vertexAlphas!==Qt||Kt.vertexTangents!==te||Kt.morphTargets!==$t||Kt.morphNormals!==he||Kt.morphColors!==ge||Kt.toneMapping!==Re||Kt.morphTargetsCount!==_e)&&(fe=!0):(fe=!0,Kt.__version=at.version);let pn=Kt.currentProgram;fe===!0&&(pn=Ee(at,q,J));let xs=!1,mn=!1,ir=!1,Ce=pn.getUniforms(),wn=Kt.uniforms;if(ft.useProgram(pn.program)&&(xs=!0,mn=!0,ir=!0),at.id!==M&&(M=at.id,mn=!0),xs||y!==C){ft.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Ce.setValue(I,"projectionMatrix",C.projectionMatrix),Ce.setValue(I,"viewMatrix",C.matrixWorldInverse);let on=Ce.map.cameraPosition;on!==void 0&&on.setValue(I,Tt.setFromMatrixPosition(C.matrixWorld)),_t.logarithmicDepthBuffer&&Ce.setValue(I,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(at.isMeshPhongMaterial||at.isMeshToonMaterial||at.isMeshLambertMaterial||at.isMeshBasicMaterial||at.isMeshStandardMaterial||at.isShaderMaterial)&&Ce.setValue(I,"isOrthographic",C.isOrthographicCamera===!0),y!==C&&(y=C,mn=!0,ir=!0)}if(J.isSkinnedMesh){Ce.setOptional(I,J,"bindMatrix"),Ce.setOptional(I,J,"bindMatrixInverse");let tn=J.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),Ce.setValue(I,"boneTexture",tn.boneTexture,Nt))}J.isBatchedMesh&&(Ce.setOptional(I,J,"batchingTexture"),Ce.setValue(I,"batchingTexture",J._matricesTexture,Nt),Ce.setOptional(I,J,"batchingIdTexture"),Ce.setValue(I,"batchingIdTexture",J._indirectTexture,Nt),Ce.setOptional(I,J,"batchingColorTexture"),J._colorsTexture!==null&&Ce.setValue(I,"batchingColorTexture",J._colorsTexture,Nt));let Tn=nt.morphAttributes;if((Tn.position!==void 0||Tn.normal!==void 0||Tn.color!==void 0)&&dt.update(J,nt,pn),(mn||Kt.receiveShadow!==J.receiveShadow)&&(Kt.receiveShadow=J.receiveShadow,Ce.setValue(I,"receiveShadow",J.receiveShadow)),at.isMeshGouraudMaterial&&at.envMap!==null&&(wn.envMap.value=Vt,wn.flipEnvMap.value=Vt.isCubeTexture&&Vt.isRenderTargetTexture===!1?-1:1),at.isMeshStandardMaterial&&at.envMap===null&&q.environment!==null&&(wn.envMapIntensity.value=q.environmentIntensity),mn&&(Ce.setValue(I,"toneMappingExposure",_.toneMappingExposure),Kt.needsLights&&Ku(wn,ir),St&&at.fog===!0&&lt.refreshFogUniforms(wn,St),lt.refreshMaterialUniforms(wn,at,B,z,u.state.transmissionRenderTarget[C.id]),qs.upload(I,ze(Kt),wn,Nt)),at.isShaderMaterial&&at.uniformsNeedUpdate===!0&&(qs.upload(I,ze(Kt),wn,Nt),at.uniformsNeedUpdate=!1),at.isSpriteMaterial&&Ce.setValue(I,"center",J.center),Ce.setValue(I,"modelViewMatrix",J.modelViewMatrix),Ce.setValue(I,"normalMatrix",J.normalMatrix),Ce.setValue(I,"modelMatrix",J.matrixWorld),at.isShaderMaterial||at.isRawShaderMaterial){let tn=at.uniformsGroups;for(let on=0,rl=tn.length;on<rl;on++){let ki=tn[on];V.update(ki,pn),V.bind(ki,pn)}}return pn}function Ku(C,q){C.ambientLightColor.needsUpdate=q,C.lightProbe.needsUpdate=q,C.directionalLights.needsUpdate=q,C.directionalLightShadows.needsUpdate=q,C.pointLights.needsUpdate=q,C.pointLightShadows.needsUpdate=q,C.spotLights.needsUpdate=q,C.spotLightShadows.needsUpdate=q,C.rectAreaLights.needsUpdate=q,C.hemisphereLights.needsUpdate=q}function ju(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(C,q,nt){let at=xt.get(C);at.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,at.__autoAllocateDepthBuffer===!1&&(at.__useRenderToTexture=!1),xt.get(C.texture).__webglTexture=q,xt.get(C.depthTexture).__webglTexture=at.__autoAllocateDepthBuffer?void 0:nt,at.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,q){let nt=xt.get(C);nt.__webglFramebuffer=q,nt.__useDefaultFramebuffer=q===void 0};let Qu=I.createFramebuffer();this.setRenderTarget=function(C,q=0,nt=0){P=C,b=q,A=nt;let at=!0,J=null,St=!1,Ot=!1;if(C){let Vt=xt.get(C);if(Vt.__useDefaultFramebuffer!==void 0)ft.bindFramebuffer(I.FRAMEBUFFER,null),at=!1;else if(Vt.__webglFramebuffer===void 0)Nt.setupRenderTarget(C);else if(Vt.__hasExternalTextures)Nt.rebindTextures(C,xt.get(C.texture).__webglTexture,xt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let $t=C.depthTexture;if(Vt.__boundDepthTexture!==$t){if($t!==null&&xt.has($t)&&(C.width!==$t.image.width||C.height!==$t.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Nt.setupDepthRenderbuffer(C)}}let Qt=C.texture;(Qt.isData3DTexture||Qt.isDataArrayTexture||Qt.isCompressedArrayTexture)&&(Ot=!0);let te=xt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(te[q])?J=te[q][nt]:J=te[q],St=!0):C.samples>0&&Nt.useMultisampledRTT(C)===!1?J=xt.get(C).__webglMultisampledFramebuffer:Array.isArray(te)?J=te[nt]:J=te,T.copy(C.viewport),D.copy(C.scissor),k=C.scissorTest}else T.copy(et).multiplyScalar(B).floor(),D.copy(pt).multiplyScalar(B).floor(),k=bt;if(nt!==0&&(J=Qu),ft.bindFramebuffer(I.FRAMEBUFFER,J)&&at&&ft.drawBuffers(C,J),ft.viewport(T),ft.scissor(D),ft.setScissorTest(k),St){let Vt=xt.get(C.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+q,Vt.__webglTexture,nt)}else if(Ot){let Vt=q;for(let Qt=0;Qt<C.textures.length;Qt++){let te=xt.get(C.textures[Qt]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Qt,te.__webglTexture,nt,Vt)}}else if(C!==null&&nt!==0){let Vt=xt.get(C.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Vt.__webglTexture,nt)}M=-1},this.readRenderTargetPixels=function(C,q,nt,at,J,St,Ot,Gt=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Vt=xt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ot!==void 0&&(Vt=Vt[Ot]),Vt){ft.bindFramebuffer(I.FRAMEBUFFER,Vt);try{let Qt=C.textures[Gt],te=Qt.format,$t=Qt.type;if(!_t.textureFormatReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!_t.textureTypeReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=C.width-at&&nt>=0&&nt<=C.height-J&&(C.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Gt),I.readPixels(q,nt,at,J,zt.convert(te),zt.convert($t),St))}finally{let Qt=P!==null?xt.get(P).__webglFramebuffer:null;ft.bindFramebuffer(I.FRAMEBUFFER,Qt)}}},this.readRenderTargetPixelsAsync=async function(C,q,nt,at,J,St,Ot,Gt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Vt=xt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ot!==void 0&&(Vt=Vt[Ot]),Vt)if(q>=0&&q<=C.width-at&&nt>=0&&nt<=C.height-J){ft.bindFramebuffer(I.FRAMEBUFFER,Vt);let Qt=C.textures[Gt],te=Qt.format,$t=Qt.type;if(!_t.textureFormatReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!_t.textureTypeReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let he=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,he),I.bufferData(I.PIXEL_PACK_BUFFER,St.byteLength,I.STREAM_READ),C.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Gt),I.readPixels(q,nt,at,J,zt.convert(te),zt.convert($t),0);let ge=P!==null?xt.get(P).__webglFramebuffer:null;ft.bindFramebuffer(I.FRAMEBUFFER,ge);let Re=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Yh(I,Re,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,he),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,St),I.deleteBuffer(he),I.deleteSync(Re),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,q=null,nt=0){let at=Math.pow(2,-nt),J=Math.floor(C.image.width*at),St=Math.floor(C.image.height*at),Ot=q!==null?q.x:0,Gt=q!==null?q.y:0;Nt.setTexture2D(C,0),I.copyTexSubImage2D(I.TEXTURE_2D,nt,0,0,Ot,Gt,J,St),ft.unbindTexture()};let tf=I.createFramebuffer(),ef=I.createFramebuffer();this.copyTextureToTexture=function(C,q,nt=null,at=null,J=0,St=null){St===null&&(J!==0?(Ls("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),St=J,J=0):St=0);let Ot,Gt,Vt,Qt,te,$t,he,ge,Re,Me=C.isCompressedTexture?C.mipmaps[St]:C.image;if(nt!==null)Ot=nt.max.x-nt.min.x,Gt=nt.max.y-nt.min.y,Vt=nt.isBox3?nt.max.z-nt.min.z:1,Qt=nt.min.x,te=nt.min.y,$t=nt.isBox3?nt.min.z:0;else{let Tn=Math.pow(2,-J);Ot=Math.floor(Me.width*Tn),Gt=Math.floor(Me.height*Tn),C.isDataArrayTexture?Vt=Me.depth:C.isData3DTexture?Vt=Math.floor(Me.depth*Tn):Vt=1,Qt=0,te=0,$t=0}at!==null?(he=at.x,ge=at.y,Re=at.z):(he=0,ge=0,Re=0);let _e=zt.convert(q.format),Kt=zt.convert(q.type),Ae;q.isData3DTexture?(Nt.setTexture3D(q,0),Ae=I.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(Nt.setTexture2DArray(q,0),Ae=I.TEXTURE_2D_ARRAY):(Nt.setTexture2D(q,0),Ae=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,q.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,q.unpackAlignment);let fe=I.getParameter(I.UNPACK_ROW_LENGTH),pn=I.getParameter(I.UNPACK_IMAGE_HEIGHT),xs=I.getParameter(I.UNPACK_SKIP_PIXELS),mn=I.getParameter(I.UNPACK_SKIP_ROWS),ir=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Me.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Me.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Qt),I.pixelStorei(I.UNPACK_SKIP_ROWS,te),I.pixelStorei(I.UNPACK_SKIP_IMAGES,$t);let Ce=C.isDataArrayTexture||C.isData3DTexture,wn=q.isDataArrayTexture||q.isData3DTexture;if(C.isDepthTexture){let Tn=xt.get(C),tn=xt.get(q),on=xt.get(Tn.__renderTarget),rl=xt.get(tn.__renderTarget);ft.bindFramebuffer(I.READ_FRAMEBUFFER,on.__webglFramebuffer),ft.bindFramebuffer(I.DRAW_FRAMEBUFFER,rl.__webglFramebuffer);for(let ki=0;ki<Vt;ki++)Ce&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,xt.get(C).__webglTexture,J,$t+ki),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,xt.get(q).__webglTexture,St,Re+ki)),I.blitFramebuffer(Qt,te,Ot,Gt,he,ge,Ot,Gt,I.DEPTH_BUFFER_BIT,I.NEAREST);ft.bindFramebuffer(I.READ_FRAMEBUFFER,null),ft.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(J!==0||C.isRenderTargetTexture||xt.has(C)){let Tn=xt.get(C),tn=xt.get(q);ft.bindFramebuffer(I.READ_FRAMEBUFFER,tf),ft.bindFramebuffer(I.DRAW_FRAMEBUFFER,ef);for(let on=0;on<Vt;on++)Ce?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Tn.__webglTexture,J,$t+on):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Tn.__webglTexture,J),wn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,tn.__webglTexture,St,Re+on):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,tn.__webglTexture,St),J!==0?I.blitFramebuffer(Qt,te,Ot,Gt,he,ge,Ot,Gt,I.COLOR_BUFFER_BIT,I.NEAREST):wn?I.copyTexSubImage3D(Ae,St,he,ge,Re+on,Qt,te,Ot,Gt):I.copyTexSubImage2D(Ae,St,he,ge,Qt,te,Ot,Gt);ft.bindFramebuffer(I.READ_FRAMEBUFFER,null),ft.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else wn?C.isDataTexture||C.isData3DTexture?I.texSubImage3D(Ae,St,he,ge,Re,Ot,Gt,Vt,_e,Kt,Me.data):q.isCompressedArrayTexture?I.compressedTexSubImage3D(Ae,St,he,ge,Re,Ot,Gt,Vt,_e,Me.data):I.texSubImage3D(Ae,St,he,ge,Re,Ot,Gt,Vt,_e,Kt,Me):C.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,St,he,ge,Ot,Gt,_e,Kt,Me.data):C.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,St,he,ge,Me.width,Me.height,_e,Me.data):I.texSubImage2D(I.TEXTURE_2D,St,he,ge,Ot,Gt,_e,Kt,Me);I.pixelStorei(I.UNPACK_ROW_LENGTH,fe),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,pn),I.pixelStorei(I.UNPACK_SKIP_PIXELS,xs),I.pixelStorei(I.UNPACK_SKIP_ROWS,mn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,ir),St===0&&q.generateMipmaps&&I.generateMipmap(Ae),ft.unbindTexture()},this.initRenderTarget=function(C){xt.get(C).__webglFramebuffer===void 0&&Nt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Nt.setTextureCube(C,0):C.isData3DTexture?Nt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Nt.setTexture2DArray(C,0):Nt.setTexture2D(C,0),ft.unbindTexture()},this.resetState=function(){b=0,A=0,P=null,ft.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}};var Za=i=>Math.max(0,Math.min(1,i)),Ya=i=>Za(i)**2*(3-2*Za(i)),Tu=(i,t,e)=>new F(i,t,e);function Eu(i){let t=new ae;t.visible=!1,i.add(t);let e=new xe,n=new Float32Array(18e3),s=new Float32Array(18e3);for(let[y,T]of[["position",n],["color",s]])e.setAttribute(y,new en(T,3).setUsage(rc));let r=new Ue({vertexColors:!0,side:Fe,transparent:!0,depthWrite:!1}),o=new de(e,r);o.frustumCulled=!1,o.renderOrder=5,t.add(o);let a=document.createElement("canvas");a.width=a.height=256;let c=a.getContext("2d"),l=c.createRadialGradient(128,128,0,128,128,128);for(let[y,T]of[[0,"#4d0906e0"],[.32,"#ac1f00ec"],[.56,"#ff5400fa"],[.63,"#ffc431"],[.68,"#ff5800f5"],[.78,"#f32a05a0"],[1,"#d5290000"]])l.addColorStop(y,T);c.fillStyle=l,c.fillRect(0,0,256,256);let h=new $i(a);h.colorSpace=We;let f=new de(new di(1,1),new Ue({map:h,transparent:!0,depthWrite:!1}));f.rotation.x=-Math.PI/2,t.add(f);let d=new ae,p=new de(new Ki(1,2),new Ue({color:16773515}));d.add(p);for(let y=0;y<4;y++){let T=new de(new Rn(1.08,.095,6,24),new Ue({color:y%2?16733955:16759048}));T.rotation.x=y*.72,T.rotation.y=.25*y,d.add(T)}t.add(d);let g=0,[x,m,u,v,S]=[16721411,16744968,16768834,16776929,16730180].map(y=>new se(y));function _(y,T,D,k){n[g]=y,s[g++]=k.r,n[g]=T,s[g++]=k.g,n[g]=D,s[g++]=k.b}function E(y,T,D,k,O,N){let U=y-k,z=y+k,B=y+N*.33,K=y+N;_(U,T,D,m),_(z,T,D,m),_(B,T+O*.59,D,x),_(U+k*.43,T+O*.29,D,m),_(z-k*.42,T+O*.28,D,x),_(K,T+O,D,x),_(U+k*.18,T,D+.003,u),_(z-k*.18,T,D+.003,u),_(B,T+O*.61,D+.003,m),_(U+k*.54,T,D+.006,v),_(z-k*.54,T,D+.006,u),_(B,T+O*.4,D+.006,u)}function b(y,T,D,k,O){_(y-k,T,D,O),_(y+k,T,D,O),_(y,T+k*3,D,m)}function A(y,T,D){let{x:k,y:O,z:N}=y;f.position.set(k,.012,N),f.scale.setScalar(T*3.02);for(let U=0;U<58;U++){let z=U*Math.PI/29,B=Math.sin(U*163+D*6),K=(D*1.13+U*.613)%1,$=T*(.92+.066*Math.sin(4*z+D*5)+B*.054),et=Math.cos(z)*$,pt=Math.sin(z)*$,bt=(.21+.085*B+.084*Math.sin(D*11+3*U)+.16*(1-K))*(pt>0?.69:1.14);E(k+et,.018,N+pt,.091*T,T*bt,.085*T*Math.cos(7*D+U)),b(k+et+.092*Math.sin(D*5+U),.04+K*T*.78,N+pt,T*.022*(1-K),u)}}function P(y,T){for(let D=0;D<4;D++){let k=(y-765-D*150)/225;if(k<0||k>1)continue;let O=D%2?-1:1;for(let N=-1;N<=1;N++)for(let U=0;U<13;U++){let z=U/13;if(z>k*1.75||z<k*1.8-.85)continue;let B=It=>[T.x+.12+O*(It-.5)*.87+.05*N,1.59-It*.77+N*.092+.15*Math.sin(It*Math.PI)],[K,$]=B(z),[et,pt]=B(z+1/13),bt=.039*Math.sin((z+.04)*Math.PI),Bt=T.z+.1;_(K-bt,$,Bt,S),_(K+bt,$,Bt,v),_(et+bt,pt,Bt,v),_(K-bt,$,Bt,S),_(et+bt,pt,Bt,v),_(et-bt,pt,Bt,x)}}}function M(y,T,D,k,O){let N=D===10,U=Za((y-755)/435),z=O.clone().add(Tu(0,.96,0));if(y<545||y>1540)return;N&&(d.visible=!0,d.position.copy(k).lerp(z,U),d.position.y+=.46*Math.sin(U*Math.PI),d.scale.setScalar(.21*Ya((y-545)/185)*Ya((1350-y)/155)),d.rotation.set(T*7,T*11,T*4));for(let K=0;K<86;K++){let $=K*2.4+T*6,et=N?Za(U-K*.0035):((y-600)*.0027+100-K*.618)%1;if(!N&&(y<615+et*370||y>1140+et*370))continue;let pt=k.clone().lerp(z,et),bt=(N?.22*Math.exp(-K*.025):.058+.305*et)*Ya((y-545)/160)*Ya((1540-y)/350),Bt=bt*Math.sin(15*K),It=pt.x+Math.cos($)*Bt,st=pt.y+Math.sin($)*Bt+(N?.46*Math.sin(et*Math.PI):0);E(It,st-bt*.32,pt.z,.058+bt*.26,.075+bt*1.21,.095*Math.sin($)),N&&K<9&&b(It,st,pt.z+.12,.064,v)}let B=(y-(N?1150:985))/(N?350:540);if(B>0&&B<1)for(let K=0;K<26;K++){let $=K*2.4;b(z.x+.64*Math.cos($)*B,z.y+.67*Math.sin($)*B,z.z+.33,.047*(1-B),v)}}return{root:t,draw(y,T,D,k,O=1,N=0,U,z){if(t.visible=!0,d.visible=!1,g=0,f.material.opacity=r.opacity=O,A(D,k,y*.001),N>500&&z)if(T===9)P(N,z.position);else{let B=T===8?U.mouth.getWorldPosition(new F):U.root.localToWorld(Tu(.35,1.19,.34));M(N,y*.001,T,B,z.position)}e.setDrawRange(0,g/3),e.attributes.position.needsUpdate=!0,e.attributes.color.needsUpdate=!0}}}function Cu(){let i=[],t=[];function e(a,c,l,h,f){let d=new se(a).toArray();i.push(...c,...l,...h),t.push(...d,...d,...d),f&&(i.push(...h,...f,...c),t.push(...d,...d,...d))}let n=[6500380,10901292,15973222,12547386,6895638,5055256,9192220,14127427],s=[9916697,16165681,16773543,15706937,11494947,7354385,14126116,16766070];function r(a,c,l,h){let f=(d,p)=>[l*Math.cos(d*Math.PI/4),l*Math.sin(d*Math.PI/4),p];for(let d=0;d<8;d++)e(h[d],f(d,a),f(d+1,a),f(d+1,c),f(d,c))}r(-.331,.402,.014,n),r(-.317,-.243,.022,s);for(let a of[-.226,.154,.18,.368,.394])r(a,a+.014,.018,s);for(let a of[-1,1])for(let c of[-1,1]){let l=[0,0,-.48],h=[0,.036*a,-.338],f=[0,.018*a,-.304],d=[.076*c,0,-.269],p=[.057*c,.009*a,-.295];e(c*a>0?8629702:15006463,l,h,p),e(c*a>0?3232107:5406113,h,f,p),e(16187391,l,p,d),e(2374481,d,p,f),e(16764770,l,[.009*c,.033*a,-.34],h),e(1310687,h,[c*.012,a*.031,-.329],f)}for(let a=0;a<3;a++){let c=a*2*Math.PI/3+.19,l=(f,d)=>[f*Math.cos(c),f*Math.sin(c),d],h=[[.184,.014],[.244,.054],[.262,.055],[.306,.059],[.333,.062]];for(let f=1;f<h.length;f++){let[d,p]=h[f-1],[g,x]=h[f],m=v=>l(.011,v),u=(v,S)=>l(S,v+.064*(S-.014)/.048);e([0,2143139,13238260,616290,5502668][f],m(d),u(d,p),u(g,x),m(g))}}let o=new xe;return o.setAttribute("position",new ne(i,3)),o.setAttribute("color",new ne(t,3)),new de(o,new Ue({vertexColors:!0,side:Fe}))}function Cc(){let i=new Vn(.021,.64,8,1,!0);i.rotateX(Math.PI/2);let t=[];for(let n=0;n<i.attributes.position.count;n++){let s=i.attributes.position.getZ(n)<0?1:0;t.push(1,1,1,s)}i.setAttribute("color",new ne(t,4));let e=new de(i,new Ue({color:7995359,vertexColors:!0,transparent:!0,depthWrite:!1}));return e.position.z=.715,e}var Js=new F,Au=new F,Nr=new F,yg=new ye;function Ja(i,t){Nr.copy(t).normalize().negate(),Js.set(-Nr.y,Nr.x,0),Js.lengthSq()<1e-7&&Js.set(1,0,0),Js.normalize(),Au.crossVectors(Nr,Js),i.quaternion.setFromRotationMatrix(yg.makeBasis(Js,Au,Nr))}function Ru(i){let t=new Ji,e=new De(43,1,.04,28),n=new ae,s=new ae;t.add(n,s,new ns(16770498,14130040,1.6));let r=new ss(16769206,2.25);r.position.set(-3,5,4),t.add(r);let o=new zs(16753731,2.6,4);t.add(o);let a=new Map,c=new $n,l=new Xe(1,1,1,20),h=document.createElement("canvas");h.width=256,h.height=128;let f=h.getContext("2d");f.fillStyle="#fff1d3",f.fillRect(0,0,256,128);let d=47,p=()=>(d=d*16807%2147483647)/2147483647;for(let z=0;z<370;z++){let B=p()*256,K=p()*128;f.strokeStyle="rgba(65,24,4,"+p()*.35+")",f.beginPath(),f.moveTo(B-64,K),f.quadraticCurveTo(B,K+p()*8-4,B+p()*100,K),f.stroke()}let g=new $i(h);g.colorSpace=We;function x(z,B,K,$,et,pt,bt,Bt,It,st=""){let ct=K+st;a.has(ct)||a.set(ct,st==="glow"?new Ue({color:K}):new Hn({color:K,map:st==="wood"?g:null,roughness:st==="metal"?.37:.88,metalness:st==="metal"?.32:0}));let Tt=new de(B,a.get(ct));return Tt.position.set($,et,pt),Tt.scale.set(bt,Bt,It),z.add(Tt),Tt}let m=(z,...B)=>x(z,c,...B),u=(z,...B)=>x(z,l,...B);function v(z,B,K,$){let et=new ae;return z.add(et),et.position.set(B,K,$),et}let S=15707977,_=3681840,E=8930339,b=4859163,A=v(n,.76,0,0);for(let z=0;z<8;z++)m(A,z%3===0?10705195:E,-.095-z*.19,1.2,0,2.4,.187,.088,"wood").rotation.z=Math.PI/2;for(let z of[.25,1.35,2.16]){m(A,_,-.76,z,.06,1.5,.097,.052,"metal");for(let B=0;B<6;B++)u(A,S,-.12-B*.255,z,.095,.022,.025,.022,"metal").rotation.x=Math.PI/2}for(let z of[-1,1]){for(let $=0;$<14;$++)for(let et=0;et<6;et++){let bt=$%2*.28;m(n,[6837841,7758684,5457738,9007719][(et+$*3)%4],z*(1.32+.71*et-bt),$*.325+.158,-.23,.71-.013,.309,.38+p()*.09)}m(n,b,z*.858,1.25,.055,2.5,.21,.27,"wood").rotation.z=Math.PI/2;for(let $ of[.14,2.34])m(n,E,z*.858,$,.07,.26,.26,.32,"wood");let B=v(n,z*1.14,1.66,.18);m(B,16764776,0,0,0,.194,.305,.19,"glow");for(let $ of[-1,1])m(B,_,0,$*.167,0,.245,.04,.23),m(B,_,$*.092,0,.097,.022,.32,.023);x(B,new Xe(.04,.183,.13,4),_,0,.25,0,1,1,1).rotation.y=.785;let K=new zs(16750629,1.15,1.6);K.position.set(0,0,.21),B.add(K)}m(n,b,0,2.59,-.01,2.3,.4,.37,"wood"),m(n,E,0,3.6,-.18,3,1.8,.32,"wood"),m(n,4798259,0,-.06,2,12,.11,4);for(let z=0;z<8;z++)for(let B=-4;B<=4;B++)m(n,z%2?7758939:6707284,B*.73+z%2*.36,-.045,z*.46+.23,.717,.09,.447);m(A,_,-.76,1.76,.055,.51,.51,.045).rotation.z=.785,m(A,16757575,-.76,1.76,.081,.418,.418,.018,"glow").rotation.z=.785;for(let z of[-.785,.785])m(A,_,-.76,1.76,.1,.025,.465,.02).rotation.z=z;m(A,_,-1.29,.98,.075,.13,.27,.05),x(A,new Rn(.08,.018,8,24),S,-1.29,.952,.14,1,1,1,"metal"),u(A,S,-1.29,1.04,.113,.036,.08,.036,"metal").rotation.x=Math.PI/2,u(s,E,-.29,.447,-.07,.247,.075,.247,"wood");for(let z of[-1,1])m(s,b,z*.58,.35,.74,.13,.7,.48,"wood"),m(s,b,-.29+z*.153,.21,-.07,.065,.44,.08,"wood");for(let z=0;z<5;z++)m(s,z%2?9783329:8535584,0,.748,.443+z*.16,1.88,.095,.157,"wood");m(s,b,0,.645,1.08,1.76,.139,.082,"wood");let P=v(s,.25,.8,.765),M=v(P,0,.246,-.165);P.rotation.y=-.29,m(P,b,0,.117,0,.535,.235,.348,"wood"),m(M,E,0,.051,.165,.54,.11,.35,"wood"),m(M,E,0,.121,.165,.515,.041,.26,"wood");for(let z of[-1,1])m(P,S,z*.202,.12,0,.037,.24,.362,"metal"),m(M,S,z*.202,.071,.165,.039,.149,.358,"metal"),m(P,S,0,.119+z*.105,0,.55,.028,.37,"metal");m(M,S,0,.009,.35,.102,.133,.027,"metal"),m(M,_,0,0,.366,.024,.055,.012);let y=v(P,0,.24,0);for(let z=0;z<24;z++)u(y,16767572,(p()-.5)*.416,p()*.046,(p()-.5)*.227,.038,.016,.038,"glow").rotation.z=p()-.5;let T=Array.from({length:17},()=>m(y,16771473,0,0,0,.014,.014,.014,"glow")),D=v(s,0,0,0);u(D,9986105,0,0,0,.077,.224,.077,"wood");for(let z of[-.092,.094])u(D,_,0,z,0,.08,.019,.08,"metal");u(D,15050576,0,.112,0,.079,.009,.079,"metal"),u(D,16767632,0,.117,0,.069,.004,.069),x(D,new Rn(.058,.012,9,22),S,-.085,0,0,1,1,1,"metal");let k=new F(-.5,.913,.486);function O(z,B){if(D.position.copy(k),D.rotation.set(0,0,0),!B.seated||window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)return;let K=z-Number(B.seated);if(K<5e3)return;let $=K%5e3;if($>=3080)return;let et=(ct,Tt)=>{let Pt=Math.min(1,Math.max(0,($-ct)/(Tt-ct)));return Pt*Pt*(3-2*Pt)},pt=et(0,425)-et(2610,3080),bt=et(425,1210)-et(1840,2610),Bt=et(1050,1490)-et(1610,2080),It=i.sipTarget(pt,bt,Bt);D.rotation.set(-.83*Bt,.87*bt,0,"YXZ");let st=new F(0,.116,-.079).applyQuaternion(D.quaternion);D.position.lerp(It.sub(st),bt),D.position.y+=.065*Math.sin(Math.PI*bt),i.gripMug(D.localToWorld(new F(-.137,0,0)),pt)}let N=x(t,new Kn(1,28),2167315,0,.004,0,.33,.2,1);N.rotation.x=-Math.PI/2,N.material.transparent=!0,N.material.opacity=.47;let U=new F;return(z,B,K)=>{let $=z.dataset,et=$.at?B-Number($.at):-1,pt=(I,gt)=>{let mt=Math.max(0,Math.min(1,(et-I)/(gt-I)));return mt*mt*(3-2*mt)},bt=et>=2380||!!$.seated,Bt=$.seated?1:pt(3380,4090),It=pt(1320,2380),st=pt(2380,3390),ct=Math.max(...[280,545,810].map(I=>Math.max(0,1-Math.abs(et-I)/125))),Tt=pt(0,201)-pt(850,1120),Pt=i.root,vt=Pt.parent;t.add(Pt),Pt.visible=!0,i.pose(B*.001,bt?!$.seated&&et<3380:et>1320,!1,0,!1,0,"",null,{sit:Bt,lift:Tt,knock:ct}),n.visible=!bt,s.visible=bt,e.aspect=z.width/z.height,e.updateProjectionMatrix();let Et=Math.max(1,.61/e.aspect);if(!bt)A.rotation.y=-1.53*pt(942,1640),Pt.position.set(-.27+.32*It,0,.591-1.46*It),Pt.rotation.y=2.94+.2*It,e.position.set(-.57*(1-It),1.49,4.39*Et*(1-It)+.27),e.lookAt(0,1.13+.25*It,-1),o.position.set(.2,1.9,-.5),o.intensity=2;else{let I=$.seated?1:st;Pt.position.set(-1.32+1.03*I,-.385*Bt,-.42+.39*I),Pt.rotation.y=1.2-.89*pt(3030,3460),$.seated&&(Pt.rotation.y=.31),O(B,$);let gt=$.empty?1:$.opened?Math.min(1,Math.max(0,(B-Number($.opened))/625)):0;M.rotation.x=-1.94*(1-(1-gt)**3),y.visible=!$.empty&&gt>.04,T.forEach((mt,_t)=>{let ft=(_t*.227+B*66e-5)%1;mt.position.set(.19*Math.cos(_t*4+ft),ft*.46,.13*Math.sin(_t*3)),mt.rotation.z=ft*6,mt.scale.setScalar(.021*Math.sin(ft*Math.PI))}),o.position.set(.24,1.28,1),o.intensity=.24+($.empty?0:1.13*gt)+.06*Math.sin(B*.006),e.position.set(0,1.73,3.52*Et+.32*(1-Bt)),e.lookAt(0,.97,0)}N.position.set(Pt.position.x,.004,Pt.position.z),K.render(t,e);let rt=z.nextElementSibling;if(rt&&(!$.at||$.seated||!rt.style.left)){U.copy(Pt.position),U.y+=globalThis.wardenGear?.().head==="wizardHat"?1.98:1.84,U.project(e);let I=(U.x+1)*z.clientWidth/2,gt=(1-U.y)*z.clientHeight/2,mt=Math.round(I)+"px",_t=Math.round(gt-7)+"px";rt.style.left!==mt&&(rt.style.left=mt),rt.style.top!==_t&&(rt.style.top=_t)}vt.add(Pt),Pt.position.set(0,0,0)}}var Or=2*Math.PI,Fi=(...i)=>new F(...i);function Pn(i,t,e,n=0,s=0,r=0){let o=new de(t,new Hn({color:e,flatShading:!0,roughness:.85}));return i.add(o),o.position.set(n,s,r),o}function Ke(i,t,e,n,s,r,o,a,c=0){let l=Pn(i,new wr(1,c),t,e,n,s);return l.scale.set(r,o,a),l.rotation.y=e*6+n,l}function Ve(i,t,e,n,s,r=s){let o=Fi(...e),a=Fi(...n),c=Pn(i,new Xe(r,s,o.distanceTo(a),9),t);return c.position.lerpVectors(o,a,.5),c.quaternion.setFromUnitVectors(Fi(0,1,0),a.sub(o).normalize()),c}function Iu(i){let t={};for(let e of["wood","mining","fishing"]){let n=t[e]=new ae;i.add(n),n.visible=!1,Ve(n,8864546,[0,-.16,0],[0,.79,0],.029,.021);for(let s of[-.14,.13,.65,.75])Ve(n,15706171,[0,s,0],[0,s+.04,0],.033);if(e==="fishing")Ve(n,13867346,[0,.79,0],[0,1.55,.06],.019,.009),Ke(n,12288042,0,.16,.07,.06,.079,.068);else if(e==="mining")for(let s of[-1,1])Ve(n,4608099,[0,.72,0],[0,.68,s*.22],.067,.049),Ve(n,13099245,[0,.68,s*.22],[0,.53,s*.41],.049,.002);else Ve(n,5465209,[0,.72,-.095],[0,.72,.21],.07,.165).scale.x=.39,Ve(n,13954555,[0,.72,.21],[0,.72,.28],.165,.17).scale.x=.28}return t}function Pu(i,t){let e=new ae,n=new ae,s=new ae,r=new ae;i.add(e),e.add(n,s,r),e.visible=!1;let o=7684129;Ve(n,o,[0,0,0],[0,1.73,0],.33,.175);for(let b=0;b<9;b++){let A=b*Or/9,P=Math.cos(A),M=Math.sin(A);Ve(n,6764318,[P*.6,.02,M*.6],[P*.15,.42,M*.15],.06,.155),Ve(n,b%2?9261614:6107933,[P*.29,.12,M*.29],[P*.16,1.52,M*.16],.055,.038),Ve(n,o,[0,1.12+b*.051,0],[P*.85,1.93,M*.79],.151,.068);for(let y=0;y<3;y++){let T=[.89,.64,.35][y];Ke(n,[[4810274,5863717,4945198],[6921010,8693047,8034349],[10400312,11322435,9549110]][y][b%3],P*T,1.94+.32*y+.081*Math.sin(b*4),M*T,.52,.42,.48,1)}}let a=[n];function c(b){if(a[b])return a[b];let A=a[b]=new ae;e.add(A);let[P,M,y,T]=[[],[5845790,1064499,2125906,6007401],[7360559,9861911,14137634,16770162],[6301986,10490903,15087381,16745510],[3290739,542351,1216472,7924991],[4268373,6693292,11420651,15768319]][b];for(let N=0;N<6;N++){let U=N*Or/6;Ve(A,P,[.55*Math.cos(U),0,.55*Math.sin(U)],[0,.48,0],.045,.21)}if(Ve(A,P,[0,0,0],[0,1.6,0],.31,.17),b===1){for(let N=0;N<5;N++){let U=1.4+.38*N,z=1.12-N*.175,B=Pn(A,new Vn(z,1.19,11),[M,y,M,y,T][N],0,U,0);B.rotation.y=N*.63;for(let K=0;K<7;K++){let $=K*Or/7+N,et=Pn(A,new Vn(z*.34,.63,6),N===4?T:y,z*.65*Math.cos($),U-.26,z*.65*Math.sin($));et.rotation.z=.35*Math.cos($)}}return A}let D=b===2,k=b===4,O=b===5;for(let N=0;N<12;N++){let U=N*2.4,z=Math.cos(U),B=Math.sin(U),K=k?1.05-N*.075:D?.83:.99-N*.055,$=k?1.39+N*.153:D?2.22+.13*Math.sin(N):1.78+N*.094,et=[z*K*.46,$-.34,B*K*.46];Ve(A,P,[0,1.16,0],et,.148,.102),Ve(A,P,et,[z*K,$,B*K],.104,.047);let pt=k?.63-N*.017:.57;if(Ke(A,N%3?y:M,z*K,$,B*K,pt,k?.19:.38,pt,1),Ke(A,N%2?y:T,z*K,$+.2,B*K,pt*.83,k?.123:.27,pt*.8),D)for(let bt=0;bt<3;bt++){let Bt=U+bt*.15;Ke(A,[M,y,T][bt],Math.cos(Bt)*1.22,1.8+.15*Math.cos(N+bt),Math.sin(Bt)*1.22,.135,.59+.29*Math.cos(Bt*5),.15)}if(O){let bt=Pn(A,new ji(.1),T,z*(K+.48),$+.25,B*(K+.48));bt.material.emissive.setHex(12800767),bt.scale.y=1.7}}return Ke(A,T,0,D?2.6:3,0,D?.94:.55,.35,D?.94:.55,1),A}let l=[s];function h(b){if(l[b])return l[b];let A=l[b]=new ae;e.add(A);let P=[0,11257322,16755979,1828060,11291132,16729867][b];for(let M=0;M<9;M++){let y=M*2.4,T=M?.42+M*.055:0,D=Math.cos(y)*T,k=Math.sin(y)*T,O=M?1.04+.58*Math.cos(M*5+b):2.15,N=new ae;A.add(N),N.position.set(D,0,k),N.rotation.z=-D*.46,N.rotation.x=k*.46;let U=M?.21+.095*(M%3):.44,z=Pn(N,new Xe(U*.82,U,O,5+b),P,0,O*.5,0);z.material.color.multiplyScalar(.48+M%3*.23),z.material.metalness=.27,z.material.roughness=.27;let B=Pn(N,new Vn(U*.82,.38,5+b),P,0,O+.19,0);B.material.color.lerp(new se(16777215),.26),b>=3&&B.material.emissive.setHex(P).multiplyScalar(.32),Ke(A,4470861,D,.11,k,U*1.65,.27,U*1.65)}return A}function f(b,A,P,M,y,T){let k=[0,.19,.27,.31,.49,.59,.62,.79,.87,.93,1],O=[1.23,1,.87,.9,.68,.58,.59,.38,.27,.19,.024],N=[3682366,5720152,14124610,6313316,8869186,16760673,11100216,13926200,15705683,16766329],U=[],z=[],B=k.map((et,pt)=>Array.from({length:10},(bt,Bt)=>{let It=Bt*Or/10+T,st=P*O[pt]*(1+.13*Math.sin(Bt*21+T)+.035*Math.sin(Bt+pt)),ct=pt&&pt<10?.038*Math.cos(It*3+T)+.022*Math.sin(It+pt*.33):0;return[st*Math.cos(It)+y*et,M*(et+ct),st*Math.sin(It)*.82]}));for(let et=0;et<k.length-1;et++)for(let pt=0;pt<10;pt++){let bt=(pt+1)%10,Bt=new se(N[et]).multiplyScalar(.81+.21*Math.cos(pt*2+T));for(let It of[B[et][pt],B[et+1][pt],B[et][bt],B[et][bt],B[et+1][pt],B[et+1][bt]])U.push(...It),z.push(Bt.r,Bt.g,Bt.b)}let K=new xe;K.setAttribute("position",new ne(U,3)),K.setAttribute("color",new ne(z,3)),K.computeVertexNormals();let $=Pn(s,K,16777215,b,0,A);$.material.vertexColors=!0,$.material.roughness=.44,$.material.metalness=.16}for(let b of[[0,-.25,.49,2.21,.11,3],[-.59,-.25,.33,1.46,-.13,4],[.64,-.22,.39,1.77,.13,2],[-.34,.29,.39,1.15,-.08,5],[.33,.34,.3,1.36,.04,9],[.78,.41,.24,.7,.12,6],[-.84,.22,.23,.86,-.12,7],[.05,.65,.24,.65,.06,5]])f(...b);for(let b=0;b<29;b++){let A=b*2.4,P=.86+.26*Math.sin(b*7);Ke(s,[6314344,5326935,7757912,13074500][b%4],1.14*P*Math.cos(A),.075,P*.77*Math.sin(A),.12+.14*(b%3),.12+.06*(b%3),.21)}let d=Pn(r,new Xe(1.6,1.6,.03,64),4634056,0,.014,0);d.scale.z=.79;for(let b=0;b<30;b++){let A=b*Or/30,P=Math.cos(A)*1.58,M=Math.sin(A)*1.23;if(Ke(r,b%2?8946290:6119505,P,.023,M,.24,.08+.09*Math.abs(P),.22),M<-.45||P>1.4)for(let y=-1;y<=1;y++)Ve(r,7639857,[P,0,M],[P+.14*y,.42+.16*Math.sin(b+y),M+.04],.042,.003)}let p=[0,1,2].map(()=>{let b=Pn(r,new Rn(1,.024,5,40),11140095,0,.064,0);return b.rotation.x=Math.PI/2,b.material.transparent=!0,b.material.depthWrite=!1,b}),g=Ke(r,16732454,0,.1,0,.093,.132,.093),x=new ae;r.add(x),Ke(x,10077884,0,0,0,.29,.121,.09,1),Ke(x,15041889,0,0,.077,.24,.031,.02),Ke(x,1316134,.17,.03,.064,.026,.026,.026),Ve(x,5669252,[-.36,0,0],[-.22,0,0],.14,.035).scale.z=.28,Ke(x,1644320,.17,.03,-.064,.026,.026,.026),Ke(x,16758634,0,0,-.077,.24,.031,.02);let m=[x,x.clone(),x.clone(),x.clone(),x.clone()];r.add(...m.slice(1));for(let b of m)for(let A of b.children)A.material=A.material.clone();let u=[[10077884,15041889],[8624704,2637337],[14476525,16737877],[16205606,16756803],[2449820,16764731],[11816689,9698047]],v=new ae;r.add(v),v.position.y=.087;for(let b=0;b<7;b++){let A=Pn(v,new Kn(.16+b*.05,32),4915022);A.rotation.x=-Math.PI/2,A.material.emissive.setHex(3471144),A.material.transparent=!0,A.material.opacity=.14-b*.016,A.material.depthWrite=!1}let S=Ve(r,16774346,[0,0,0],[0,1,0],.005),_=Array.from({length:14},()=>Ke(e,16763002,0,0,0,.044,.023,.025)),E=Pn(e,new Kn(1,32),2694417,0,-.012,0);return E.rotation.x=-Math.PI/2,E.material.transparent=!0,E.material.opacity=.32,(b,A,P,M,y={})=>{let T=y.phase,D=b==="fishing",k=b==="wood",O=$=>Math.min(1,Math.max(0,$)),N=Number(y.tier)||0,U=k?c(N):D?r:h(N);e.visible=!0,r.visible=D;for(let $ of[a,l])for(let et of $)et&&(et.visible=et===U);e.position.set(.23,0,0);let z=D?245:405,B=O((P-z)/410),K=M?O((P-z-60)/465):0;if(U.rotation.z=.05*Math.sin(B*13)*(1-B)-K*K*1.34,U.scale.setScalar(1-K**3*.97),E.scale.setScalar(D?1.63:(k?.85:1.21)*(1-K)),_.forEach(($,et)=>{$.visible=B>0&&B<1&&(!D||T==="reeling"),$.visible&&($.material.color.setHex(D?11272191:k?16760952:16750134),$.position.set((D?0:k?-.08:-.24)+Math.cos(et*2.4)*B,(D?.08:k?.86:.77)+B*(1.9+et%4*.45)-3.6*B*B,(D?0:k?.26:.89)+Math.sin(et*2.4)*B),$.rotation.z=B*12+et)}),D){let $=T==="bite",et=T==="reeling",pt=T==="waiting",bt=Number(y.stock??3),Bt=pt?Math.sin(Math.PI*O(P/385)):0,It=et?O(P/1e3):0,st=$?O(P/190):0,ct=r.worldToLocal(t.root.localToWorld(Fi(0,1.31,-.25))),Tt=t.tools.fishing.localToWorld(Fi(0,1.55,.06)),Pt=r.worldToLocal(Tt);if(g.visible=S.visible=pt||$||et&&It<.68,g.position.set(-.35*Bt,.18+.022*Math.sin(A*.007)+.82*Bt-st*.116,.94*Bt),et){g.position.set(0,.13,0).lerp(ct,It);let vt=Math.sin(It*Math.PI);g.position.add(Fi(-.53*vt,1.16*vt,.9*vt))}g.material.color.setHex($?4849479:16729114),g.material.emissive.setHex($?2681658:4788224),v.visible=$,v.scale.setScalar(.86+.08*Math.sin(A*.009)),p.forEach((vt,Et)=>{vt.visible=$||pt||et,vt.material.color.setHex($?7864149:10086907),vt.material.emissive.setHex($?3800898:1192771);let rt=(A/($?960:1800)+Et/3)%1;vt.scale.setScalar(.09+rt*($?.48:.76)),vt.material.opacity=1-rt**3}),S.position.lerpVectors(g.position,Pt,.5),S.scale.y=Pt.distanceTo(g.position),S.quaternion.setFromUnitVectors(Fi(0,1,0),Pt.sub(g.position).normalize()),m.forEach((vt,Et)=>{let rt=et&&Et===bt,I=Number(y.types?.[Et])||0;if(vt.userData.type!==I){vt.userData.type=I;let[Nt,qt]=u[I];for(let wt of[0,1,3,5])vt.children[wt].material.color.setHex(wt?qt:Nt);vt.children[0].scale.y=[.121,.154,.113,.18,.144,.135][I]}if(vt.visible=Et<bt||rt&&It<1,!vt.visible)return;let gt=A*.00145+Et*2.2,mt=bt>=4,_t=Et%2?1:-1,ft=mt?[-.64,-.64,.64,.64,0][Et]:[-.67,.63,-.03][Et],Jt=mt?Et===4:Et===2,xt=Jt?.99+.1*Math.cos(gt):mt?_t*.56+.29*Math.sin(gt):.78*Math.sin(gt);vt.position.set(xt,.112,ft+.09*Math.cos(gt)),vt.rotation.set(0,Jt?.4*Math.sin(gt):Math.PI*(.5-.5*Math.tanh(5*Math.cos(gt))),0),vt.scale.setScalar(mt?.76:.88),$&&Et===bt-1&&vt.position.lerp(Fi(-.27,.107,-.16),O(P/370)),rt&&(vt.position.set(-.27,.108,-.16).lerp(ct,It),vt.position.x-=.53*Math.sin(It*Math.PI),vt.position.z+=.9*Math.sin(It*Math.PI),vt.position.y+=1.16*Math.sin(It*Math.PI),vt.rotation.set(0,Math.PI,1.13-2.5*It),vt.scale.setScalar(1-O((It-.72)/.28)))})}return e}}var vg=new Qi(1,12,9),Lu=new Vn(1,1,9),Br=new Xe(1,1,1,10),Rc=new Map;function ei(i,t,e,n,s,r,o,a,c){Rc.has(e)||Rc.set(e,new Hn({color:e,roughness:.78,side:Fe}));let l=new de(t,Rc.get(e));return i.add(l),l.position.set(n,s,r),l.scale.set(o,a,c),l}var jt=(i,...t)=>ei(i,vg,...t);function He(i,t,e,n){let s=new ae;return i.add(s),s.position.set(t,e,n),s}function ve(i,t,e,n,s,r=!1){let o=new F(...e),a=new F(...n),c=a.clone().sub(o),l=ei(i,r?Lu:Br,t,...o.lerp(a,.5).toArray(),s,c.length(),s);return l.quaternion.setFromUnitVectors(new F(0,1,0),c.normalize()),l}function Mg(){let i=new ae,t=He(i,0,.68,-.12),e=He(t,0,.19,.17),n=He(e,0,.53,.16),s=He(n,0,-.065,.105),r=11674904,o=8066080,a=3478569,c=16768916,l=15106098,h=[],f=[],d=[];function p(u,v,S,_,E,b){let A=new F(...S),P=new F(..._),M=P.clone().sub(A),y=A.lerp(P,.5),T=ei(u,new Xe(b,E,M.length(),8),v,...y.toArray(),1,1,1);return T.quaternion.setFromUnitVectors(new F(0,1,0),M.normalize()),T}function g(u,v,S,_){ve(u,a,v,S,_,!0)}jt(t,o,0,.01,-.025,.326,.362,.536),jt(t,r,0,.1,.14,.309,.332,.333),p(e,r,[0,-.12,0],[0,.5,.13],.26,.13);for(let u=0;u<8;u++){let v=u/7;jt(e,u%2?l:16757321,0,-.19+.66*v,.295-.028*v,.19-.105*v,.068,.06),g(e,[0,v*.55,-.208+.218*v],[0,.135+.55*v,-.415+.191*v],.081-.03*v)}for(let u=0;u<5;u++){let v=-.03-u*.098;g(t,[0,.32-u*.025,v],[0,.49-u*.037,v-.13],.072)}jt(n,r,0,.023,0,.202,.162,.232),p(n,r,[0,.026,.096],[0,-.017,.488],.141,.094).scale.x=1.1,jt(n,o,0,-.019,.46,.125,.086,.116),jt(s,o,0,-.065,.179,.115,.045,.244),jt(s,16733988,0,-.041,.197,.094,.021,.211);let x=He(s,0,.01,.432);for(let u of[-1,1]){let v=[u*.157,.105,-.038],S=[u*.295,.23,-.24];p(n,c,v,S,.077,.043),ve(n,c,S,[u*.273,.421,-.476],.047,!0);for(let M=0;M<3;M++)g(n,[u*.113,.047-.05*M,-.04],[u*(.36-.04*M),.114-.102*M,-.218],.065);let _=He(n,u*.148,.049,.155);_.rotation.y=u*.52,_.rotation.z=u*.34,jt(_,a,0,0,0,.073,.046,.018),jt(_,16764710,0,-.006,.014,.061,.032,.022),jt(_,2230546,0,-.006,.03,.007,.023,.006),ve(_,o,[-u*.084,.026,.02],[u*.106,.055,-.025],.03),jt(n,a,u*.059,.025,.526,.021,.019,.029);for(let M=0;M<5;M++){let y=.202+.066*M,T=u*(.116-.005*M);ve(n,c,[T,-.054,y],[T,-(M===3?.167:.125),y+.01],M===3?.023:.016,!0)}let E=He(t,u*.22,.079,.182);d.push({s:u,arm:E}),p(E,r,[0,0,0],[u*.128,-.267,-.11],.108,.071),p(E,o,[u*.128,-.267,-.11],[u*.096,-.545,.13],.072,.043),g(E,[u*.129,-.21,-.095],[u*.212,-.18,-.295],.071),jt(E,r,u*.094,-.551,.146,.081,.069,.092);let b=He(i,u*.247,.444,-.185);jt(b,r,0,.007,0,.177,.255,.196),p(b,o,[0,-.055,.089],[u*.08,-.221,-.134],.136,.076),p(b,r,[u*.08,-.221,-.134],[u*.079,-.38,.05],.071,.068),jt(b,o,u*.076,-.376,.095,.136,.078,.173);for(let M=-1;M<=1;M++)ve(b,c,[u*.076+M*.068,-.369,.195],[u*.076+M*.084,-.416,.349-.045*Math.abs(M)],.045,!0),ve(E,c,[u*.094+M*.04,-.556,.199],[u*.094+M*.048,-.664,.256],.026,!0);let A=He(t,u*.198,.263,-.112);h.push({s:u,wing:A});let P=[[0,0,0],[u*.337,.365,-.13],[u*.61,.886,-.264],[u*.93,.65,-.36],[u*1.075,.345,-.42],[u*.91,.363,-.455],[u*.863,.016,-.564],[u*.68,.108,-.56],[u*.597,-.209,-.565],[u*.46,-.064,-.507],[u*.26,-.283,-.48],[0,-.14,-.17]];for(let M=2;M<P.length;M++){let y=new xe().setFromPoints([P[1],P[M],P[(M+1)%P.length]].map(T=>new F(...T)));y.computeVertexNormals(),ei(A,y,M%2?13515041:10164004,0,0,0,1,1,1)}for(let M of[0,2,4,6,8,10])p(A,a,P[1],P[M],M<3?.058:.035,.012);p(A,o,P[2],P[3],.034,.024),p(A,o,P[3],P[4],.026,.013),ve(A,c,P[2],[u*.606,1.013,-.277],.041,!0)}let m=t;for(let u=0;u<10;u++){let v=He(m,0,u?0:-.07,u?-.155:-.37),S=.155-u*.013;p(v,u%2?o:r,[0,0,0],[0,0,-.16],S,S-.013),g(v,[0,S*.78,-.045],[0,S*1.64,-.139],S*.38),m=v,f.push(v)}return ve(m,a,[0,0,-.09],[0,.018,-.391],.086,!0),{root:i,height:1.93,mouth:x,pose(u,v=0,S=!1,_=0,E=0){t.rotation.x=.034*Math.sin(2*u)+.19*v,e.rotation.x=-.16+.043*Math.sin(2*u+.5)+.45*E+.34*v,n.rotation.x=.24+.46*E+.25*v+(S?.68:0),n.rotation.y=.12*Math.sin(u*1.1),s.rotation.x=.085+.07*Math.sin(3*u)+.54*E+.38*v;for(let{s:b,wing:A}of h)A.rotation.z=b*(.115*Math.sin(2.35*u)-.086-.21*v);for(let{s:b,arm:A}of d)A.rotation.x=-.11-.86*v+.055*b*Math.sin(u*2);f.forEach((b,A)=>{b.rotation.y=-.34+.043*Math.sin(u*2-.43*A),b.rotation.x=A<4?-.117:.112})}}}function Du(i){if(i===8)return Mg();let t=new ae,e=i===5,n=i===4,s=i===6,r=i===8,o=i===9,a=i===10,c=e||o,l=c||r,h=e?6912134:n?7443255:s?7357487:r?10956576:o?4733257:10036530,f=e?2699843:n?4086046:s?2366505:r?5773603:o?2300973:4004651,d=e?13489364:n?10401099:s?12088654:r?15244099:o?10389137:15423540,p=1380122,g=16772540,x=16758578,m=5583134,u=5858421,v=e||r,S=He(t,0,v?.67:.96,0),_=He(S,0,v?.37:.59,v?.56:l?.16:.06),E=[],b=[],A=[],P;if(v){jt(S,h,0,0,-.06,.285,.323,.655),jt(S,f,0,.115,-.065,.243,.248,.617),jt(S,h,0,.135,.325,.329,.42,.35),jt(S,d,0,.078,.455,.244,.36,.246),P=He(S,0,.105,-.553),ve(P,f,[0,0,0],[0,-.28,-.5],.11),jt(P,h,0,-.172,-.314,.134,.155,.38).rotation.x=-.54,ve(P,d,[0,-.28,-.5],[0,-.22,r?-1.15:-.83],.126,!0);for(let T=0;T<7;T++){let D=-.39+T*.135;ve(S,f,[0,.25,D],[0,.4+T*.027,D-.18],.112,!0)}}else if(jt(S,n||s?m:f,0,-.07,0,.265,.353,.205),jt(S,s?3360085:h,0,.165,0,o||a?.422:.325,.329,.225),jt(S,s?2569027:d,0,.16,.15,.214,.261,.094),ei(S,Br,m,0,-.06,0,.292,.122,.246),ei(S,Br,f,0,-.222,0,.302,.205,.249),jt(S,x,0,-.065,.248,.068,.064,.024),ve(S,m,[-.229,.34,.225],[.221,.006,.251],.041),s&&(jt(S,9312297,0,.385,0,.325,.088,.257),jt(_,f,0,.025,-.04,.289,.32,.273),jt(_,9773369,0,-.09,.15,.215,.112,.129)),o||a)for(let T=-2;T<=2;T++)ve(S,f,[T*.13,.36,.035],[T*.197,.55,-.1],.139,!0);jt(_,s?d:h,0,.03,0,n?.33:s?.209:.269,.246,.244);for(let T of[-1,1]){if(!s){let k=[T*.156,.134,0],O=[T*(n?.576:.248),n?.259:.473,-.066];ve(_,f,k,O,.137,!0),ve(_,n?12682069:d,[T*.176,.142,.064],[O[0]*.94,O[1]*.94,.014],.079,!0),n&&jt(_,x,T*.353,.122,.011,.032,.048,.03)}(a||r)&&(ve(_,g,[T*.184,.17,-.07],[T*.35,.385,-.15],.08),ve(_,g,[T*.35,.385,-.15],[T*.32,.64,-.23],.08,!0)),c&&(ve(_,d,[T*.127,-.005,.091],[T*.35,-.197,.054],.137,!0),ve(_,h,[T*.146,.058,.051],[T*.331,-.056,.024],.14,!0));let D=He(_,T*.11,.056,.213);D.rotation.y=T*.31,D.rotation.z=T*.21,jt(D,p,0,0,0,.084,.052,.027),jt(D,s?g:x,0,0,.018,.064,.037,.022),jt(D,p,-T*.008,0,.037,.017,.032,.009),jt(D,g,-.012,.014,.047,.007,.007,.005),jt(D,f,0,.05,-.004,.112,.032,.045).rotation.z=T*.17,s||ve(_,g,[T*.104,-.146,l?.333:.23],[T*.14,-.041,l?.346:.264],.031,!0);for(let k of v?[!1,!0]:[!1]){let O=T*(v?.173:.157),U=He(t,O,v?.708:.763,v?k?-.465:.371:0);E.push({leg:U,s:T,back:k});let z=k?.132:v?-.036:.046;jt(U,v?h:f,0,-.148,z*.5,.123,.241,.136),ve(U,v?h:m,[0,-.26,z],[0,-.52,k?-.063:0],v?.073:.091),ve(U,v?d:f,[0,-.45,k?-.04:0],[0,-.68,0],v?.061:.102),jt(U,v?d:p,0,v?-.64:-.685,.046,.109,.082,.156),v||ei(U,Br,x,0,-.476,0,.108,.027,.108)}if(!v){let k=He(S,T*(o||a?.356:.294),.274,0);if(b.push({arm:k,s:T}),jt(k,h,0,-.135,0,.136,.229,.122),jt(k,s?u:f,0,.017,0,.162,.121,.168),ve(k,m,[0,-.258,0],[0,-.476,.132],.105),jt(k,s?p:h,0,-.515,.16,.112,.127,.12),(n||s)&&T===1){let O=He(k,.02,-.514,.16);if(O.name=n?"oak-club":"moon-dagger",O.rotation.set(.68,0,-.61),ve(O,m,[0,-.19,0],[0,.33,0],.037),jt(O,x,0,-.18,0,.054,.045,.054),n){jt(O,9654572,0,.492,0,.125,.336,.13);for(let N of[.346,.638])ei(O,Br,u,0,N,0,.127,.054,.132);for(let N of[-1,1])jt(O,x,N*.082,.635,.092,.026,.024,.027)}else jt(O,x,0,.115,0,.155,.036,.04),ei(O,Lu,14021119,0,.388,0,.085,.565,.033),jt(O,4290958,0,.191,.032,.024,.061,.01)}if(a||o)for(let O=-1;O<=1;O++)ve(k,g,[O*.058,-.566,.178],[O*.062,-.702,.231],.026,!0)}if(r||a){let k=He(S,T*.196,.235,-.148);A.push({wing:k,s:T});let O=[[0,0,0],[T*.268,.58,-.17],[T*.8,.72,-.35],[T*.683,.25,-.37],[T*.507,.311,-.41],[T*.39,.016,-.4],[T*.22,.105,-.32],[0,-.151,-.2]],N=new xe;N.setAttribute("position",new ne(O.flat(),3)),N.setIndex([0,1,7,1,2,3,1,3,4,1,4,5,1,5,6,1,6,7]),N.computeVertexNormals(),ei(k,N,r?14177572:6562117,0,0,0,1,1,1);for(let U of[0,2,3,5,7])ve(k,f,O[1],O[U],U<3?.042:.026,!0)}}l?(jt(_,p,0,-.122,.234,.159,.073,.148),jt(_,d,0,-.061,.246,.16,.086,.172),jt(_,p,0,-.021,.386,.082,.055,.051),jt(_,d,0,-.169,.227,.127,.041,.119)):s||(jt(_,d,0,-.1,.135,.199,.125,.121),jt(_,f,0,-.012,.228,.075,.064,.07),jt(_,p,0,-.129,.254,.092,.013,.01));let y=n?.82:o?1.08:1;return t.scale.setScalar(y),{root:t,height:(v?1.5:1.87)*y,pose(T,D=0,k=!1,O=0,N=0){S.rotation.x=.034*Math.sin(T*2.7)+D*.29,_.rotation.y=.18*Math.sin(T*1.5),_.rotation.x=k?.49:.05*Math.cos(T*3)-D*.24,P&&(P.rotation.y=.4*Math.sin(T*3));for(let{arm:U,s:z}of b)if(U.rotation.z=z*(.21+.06*Math.sin(T*2)),U.rotation.x=-.15+.08*z*Math.cos(T*2)-D*1.24,(n||s)&&z===1){U.rotation.x-=n?O*1.64:O*.42,U.rotation.z+=s?O*1.2:0,U.rotation.y=s?-D*1.24:0;let B=U.children.find(K=>K.name);B.rotation.x=.68+D*(n?2.55:1.56),B.rotation.z=-.61+D*(s?1.61:.38)}for(let{leg:U,s:z,back:B}of E)U.rotation.x=(B?-1:1)*z*D*.61;for(let{wing:U,s:z}of A)U.rotation.z=z*(.27*Math.sin(T*2.8)-.15)}}}var zr=new F;function Ln(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;zr.copy(t),zr[n]=0,zr.normalize();let l=.5*o/(o+a),h=1-zr.angleTo(i)/c;return Math.sign(zr[e])===1?h*l:a/(o+a)+l+l*(1-h)}var $a=class i extends $n{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new F,l=new F,h=new F(t,e,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,d=this.attributes.normal.array,p=this.attributes.uv.array,g=f.length/6,x=new F,m=.5/o;for(let u=0,v=0;u<f.length;u+=3,v+=2)switch(c.fromArray(f,u),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),f[u+0]=h.x*Math.sign(c.x)+l.x*r,f[u+1]=h.y*Math.sign(c.y)+l.y*r,f[u+2]=h.z*Math.sign(c.z)+l.z*r,d[u+0]=l.x,d[u+1]=l.y,d[u+2]=l.z,Math.floor(u/g)){case 0:x.set(1,0,0),p[v+0]=Ln(x,l,"z","y",r,n),p[v+1]=1-Ln(x,l,"y","z",r,e);break;case 1:x.set(-1,0,0),p[v+0]=1-Ln(x,l,"z","y",r,n),p[v+1]=1-Ln(x,l,"y","z",r,e);break;case 2:x.set(0,1,0),p[v+0]=1-Ln(x,l,"x","z",r,t),p[v+1]=Ln(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),p[v+0]=1-Ln(x,l,"x","z",r,t),p[v+1]=1-Ln(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),p[v+0]=1-Ln(x,l,"x","y",r,t),p[v+1]=1-Ln(x,l,"y","x",r,e);break;case 5:x.set(0,0,-1),p[v+0]=Ln(x,l,"x","y",r,t),p[v+1]=1-Ln(x,l,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function Ic(i=!1){let t=new ae,e=[],n=new Map,s=5713950,r=6584710,o=14852935,a=10819865,c=2234658,l=13865312;function h(V,R,H,Z){let it=new ae;return V.add(it),it.position.set(R,H,Z),it}function f(V,R,H,Z,it,Y){n.has(H)||n.set(H,new Hn({color:H,roughness:.72,metalness:H===r||H===o?.32:0,side:Fe}));let G=new de(R,n.get(H));return V.add(G),G.position.set(Z,it,Y),G}function d(V,R,H,Z,it,Y,G,ot){let X=f(V,new Qi(1,14,10),R,H,Z,it);return X.scale.set(Y,G,ot),X}function p(V,R,H,Z,it,Y,G,ot,X=.02){return f(V,new $a(Y,G,ot,2,X),R,H,Z,it)}function g(V,R,H,Z,it,Y,G,ot,X=1){let j=f(V,new Xe(Y,G,ot,16),R,H,Z,it);return j.scale.z=X,j}function x(V,R,H,Z=0,it=0){let Y=[],G=[];H.forEach(([j,ut,Lt,Dt=0],kt)=>{for(let Ht=0;Ht<24;Ht++){let ee=Math.PI*2*Ht/24;if(Y.push(Z+ut*Math.sin(ee),j,it+Dt+Lt*Math.cos(ee)),kt){let le=(kt-1)*24+Ht,oe=(kt-1)*24+(Ht+1)%24;G.push(le,oe,le+24,oe,oe+24,le+24)}}});let X=new xe;return X.setAttribute("position",new ne(Y,3)),X.setIndex(G),X.computeVertexNormals(),f(V,X,R,0,0,0)}function m(V,R,H,Z){return f(V,new ts(new fi(Z.map(it=>new F(...it))),10,H,6,!1),R,0,0,0)}let u=1517366,v=2320243,S=2627605,_=12020014,E=h(t,0,.955,0),b=h(E,0,0,0);x(E,v,[[-.105,.169,.107],[-.06,.165,.105],[.07,.137,.089],[.18,.133,.086],[.32,.174,.114],[.406,.182,.101],[.438,.15,.08],[.464,.058,.063]]),x(E,u,[[-.111,.17,.109],[-.088,.171,.11],[-.077,.169,.11]]),g(E,s,0,.084,0,.144,.151,.059,.697),p(E,o,0,.084,.108,.071,.046,.012,.005),p(E,c,0,.084,.116,.049,.027,.006),g(E,l,0,.505,0,.057,.065,.14,.95);let A=h(E,0,.14,-.132),P=new di(1,1,18,14),M=P.attributes.position;for(let V=0;V<M.count;V++){let R=M.getX(V),H=.5-M.getY(V);M.setXYZ(V,R*(.227+.096*H)+.027*H*H,-H*(.46-.1*R+.022*Math.cos(10*R)),-.009-.17*H-.019*Math.cos(17*R)*H)}P.computeVertexNormals(),f(A,P,a,0,0,0),p(E,6698531,0,.295,-.152,.257,.297,.134,.043),p(E,9982503,0,.366,-.211,.254,.122,.052),g(E,8548424,0,.444,-.166,.047,.047,.31).rotation.z=Math.PI/2,p(E,s,-.138,.06,.044,.079,.102,.089),p(E,_,-.14,.089,.085,.082,.04,.025);for(let V of[-1,1]){p(E,s,V*.078,.293,-.24,.024,.209,.016),p(E,o,V*.078,.26,-.248,.034,.032,.01),g(E,s,V*.078,.444,-.166,.049,.049,.019).rotation.z=Math.PI/2,m(b,s,.014,[[V*.119,.394,-.14],[V*.12,.44,.025],[V*.108,.32,.098],[V*.103,.189,.076],[V*.135,.13,-.044]]),p(b,o,V*.11,.348,.097,.041,.029,.014);let R=h(t,V*.082,.941,0),H=h(R,0,-.438,.008);x(R,u,[[-.464,.049,.05,.01],[-.411,.055,.059,.011],[-.347,.063,.071],[-.22,.074,.088],[-.108,.085,.094],[.006,.076,.087],[.048,.041,.041]]),g(R,s,0,-.237,0,.076,.074,.029,1.19),d(H,u,0,0,.007,.057,.068,.063),x(H,s,[[-.443,.052,.066],[-.365,.044,.049],[-.29,.046,.058,-.008],[-.155,.064,.07,-.012],[-.066,.058,.06],[-.047,.055,.054]]),g(H,_,0,-.085,0,.063,.066,.044,1.09),g(H,o,0,-.099,0,.067,.067,.008,1.1),g(H,_,0,-.349,0,.051,.052,.023,1.16),p(H,3744546,0,-.449,.044,.119,.102,.236,.04),p(H,1644316,0,-.487,.05,.125,.028,.252,.012),p(H,o,V*.063,-.092,.015,.012,.023,.03);let Z=h(E,V*.183,.39,0);Z.rotation.z=V*.116,x(Z,u,[[-.31,.039,.044],[-.22,.047,.058],[-.115,.055,.061],[-.032,.061,.069],[.02,.056,.067],[.052,.018,.017]]),x(Z,v,[[-.119,.061,.069],[-.028,.073,.077],[.018,.063,.074],[.05,.047,.045],[.067,.004,.004]]),g(Z,o,0,-.11,0,.067,.065,.016,1.12);let it=h(Z,0,-.303,0);it.rotation.x=-.18,d(it,u,0,0,0,.044,.043,.047),x(it,l,[[-.252,.029,.032],[-.142,.037,.04],[-.06,.047,.054],[.004,.038,.039]]),x(it,s,[[-.24,.034,.039],[-.19,.039,.042],[-.09,.051,.053]]),g(it,_,0,-.105,0,.052,.05,.025),g(it,o,0,-.223,0,.038,.036,.011,1.1);let Y=h(it,0,0,0),G=h(it,0,-.291,0);d(Y,s,0,-.273,0,.035,.059,.048),d(Y,s,-V*.017,-.268,.041,.021,.033,.017);for(let ot=-1;ot<=2;ot++)d(Y,l,0,-.317,.017*ot-.009,.021,.024,.009);p(G,s,0,0,0,.092,.096,.112,.029),d(G,s,-V*.042,.006,.013,.025,.041,.036);for(let ot=0;ot<4;ot++)d(G,l,0,-.043,.024*(ot-1.5),.036,.016,.014);G.visible=!1,e.push({hip:R,knee:H,arm:Z,elbow:it,s:V,fist:G,openHand:Y})}let y=h(E,0,0,0);d(y,a,0,.456,0,.161,.054,.132).rotation.z=-.12,d(y,13379870,0,.487,.012,.13,.041,.112).rotation.z=.13,d(y,o,-.082,.45,.104,.023,.023,.013);let T=h(E,0,.64,.015),D={},k={};function O(V){let R=D[V]=h(T,0,0,0),H=V==="Female",Z=V==="Male";x(R,l,[...H?[[-.128,.009,.02,.045],[-.121,.032,.039,.045],[-.105,.051,.055,.032],[-.084,.067,.071,.022],[-.056,.081,.086,.012],[-.029,.094,.098,.003]]:Z?[[-.146,.029,.032,.032],[-.14,.047,.052,.039],[-.124,.074,.072,.022],[-.105,.085,.082,.011],[-.073,.086,.09,.009],[-.034,.098,.1,.002]]:[[-.134,.018,.027,.061],[-.125,.041,.045,.047],[-.101,.068,.062,.026],[-.066,.084,.085,.01],[-.023,.096,.102]],[.016,.095,.105],[.053,.097,.111],[.095,.087,.1],[.124,.071,.074],[.142,.02,.022],[.143,0,0]]),x(R,14851692,H?[[-.048,.01,.007,.105],[-.04,.013,.011,.11],[-.029,.009,.009,.106],[.014,.006,.006,.102]]:[[-.052,.014,.011,.103],[-.042,.017,.013,.111],[-.029,.012,.013,.11],[.024,.009,.008,.101]]);let Y=H?.097:Z?.099:.096;m(R,8469555,H?.003:.0024,[[-.026,-.069,Y-.004],[0,-.075,Y+.001],[.026,-.069,Y-.004]]),d(R,13005656,0,-.079,Y-.001,H?.019:.016,H?.005:.003,.004);for(let G of[-1,1]){let ot=h(R,G*.039,H?-.005:-.003,.095);ot.rotation.y=G*.39,ot.rotation.z=G*(H?.045:.09),ot.scale.y=H?1.21:Z?.89:1,d(ot,16775656,0,0,.002,.025,.011,.006),d(ot,1458232,0,0,.007,.011,.011,.003),d(ot,1053986,0,0,.009,.006,.008,.002),d(ot,16777215,.004,.004,.011,.003,.003,.001),m(ot,c,H?.003:.0025,[[-G*.025,.001,.006],[0,.012,.009],[G*.027,.004,.005]]),H&&m(ot,c,.0018,[[G*.017,.009,.009],[G*.026,.007,.006],[G*.032,.011,.004]]),m(ot,S,H?.0028:Z?.0059:.0043,H?[[-G*.024,.021,.009],[G*.005,.028,.008],[G*.029,.021,.005]]:[[-G*.024,.021,.009],[G*.008,.034,.01],[G*.029,.034,.003]])}}for(let V of i?["Nonbinary"]:["Male","Female","Nonbinary"])O(V);if(!i)for(let V of["Stubble","Goatee","Trimmed","Full"]){let R=k[V]=h(T,0,0,0),H=V==="Stubble",Z=V==="Full",it=V==="Goatee",Y=it?.044:H?.094:Z?.101:.097,G=Z?-.206:it?-.175:H?-.152:-.165,ot=[],X=[],j=36;for(let Dt=0;Dt<=8;Dt++){let kt=Dt/8;for(let Ht=0;Ht<=j;Ht++){let ee=(Ht/j-.5)*Math.PI,le=Math.abs(Math.sin(ee)),oe=Math.cos(ee),we=(it?-.092:-.09+.072*Math.pow(le,2.1))*(1-kt)+(G+(it?.031:Z?.074:.023)*le*le)*kt,Ee=Math.pow(kt,Z?4:9),ze=Y*Math.sin(ee)*(1-(Z?.5:.28)*Ee),fn=it?.084+oe*.02-.018*Ee:.009+oe*(H?.093:.096)+oe*kt*(Z?.04:.009)-Ee*(Z?.028:.03);if(ot.push(ze,we,fn),Ht&&Dt){let dn=ot.length/3-1;X.push(dn-j-2,dn-1,dn,dn-j-2,dn,dn-j-1)}}}let ut=new xe;ut.setAttribute("position",new ne(ot,3)),ut.setIndex(X),ut.computeVertexNormals();let Lt=f(R,ut,H?3153948:3547419,0,0,0);H&&(Lt.material.transparent=!0,Lt.material.opacity=.49,Lt.material.depthWrite=!1);for(let Dt of[-1,1]){let kt=d(R,H?3153948:S,Dt*.019,-.061,.101,.023,H?.004:.007,.009);kt.rotation.z=-Dt*.28,H||m(R,S,.006,[[Dt*.034,-.067,.097],[Dt*.039,-.081,.098],[Dt*.033,-.106,.098]])}}let N=h(T,0,0,0),U=h(N,0,0,0);d(U,S,0,.069,-.024,.116,.121,.125),d(U,3547419,0,.01,-.064,.106,.119,.074);for(let V of[-1,1])d(T,l,.096*V,-.021,.003,.018,.035,.023),d(T,11231812,.106*V,-.022,.01,.009,.021,.013),d(U,S,V*.093,.022,.043,.016,.059,.023);let z=h(N,0,0,0);for(let V=0;V<16;V++){let R=V<10?-1:1,H=V<10?V/10:(V-10)/6,Z=new ts(new fi([new F(.034,.141,-.064+H*.078),new F(.028+R*.046,.162-H*H*.025,.052-H*.08),new F(R*(.052+H*.039),.118,.111-.093*H),new F(R*(.078+H*.048),.024+H*.042,.093-.13*H)]),10,1,9,!1),it=Z.attributes.position;for(let Y=0;Y<=10;Y++){let G=new F;for(let ot=0;ot<9;ot++)G.add(new F().fromBufferAttribute(it,Y*10+ot));G.multiplyScalar(1/9);for(let ot=0;ot<=9;ot++){let X=Y*10+ot,j=new F().fromBufferAttribute(it,X).sub(G).multiplyScalar(.001+.031*Math.abs(Math.sin(Math.PI*(Y+1)/11))**.65).add(G);it.setXYZ(X,j.x,j.y,j.z)}}Z.computeVertexNormals(),f(z,Z,[3285019,5648675,4465429,6765607][V%4],0,0,0)}let B=h(T,0,0,0),K=h(E,0,0,0);x(B,r,[[.04,.128,.144],[.092,.125,.14],[.141,.106,.117],[.177,.071,.083],[.194,.04,.048],[.202,0,0]]),x(B,3162187,[[-.099,.087,.044,-.067],[-.05,.114,.067,-.058],[.068,.12,.074,-.056]]),m(B,o,.006,[[0,.059,.144],[0,.157,.109],[0,.204,0],[0,.157,-.109],[0,.059,-.144]]);for(let V of[-1,1])d(B,o,.126*V,.029,.039,.008,.02,.02),d(B,10819866,.132*V,.029,.039,.006,.012,.012);g(B,o,0,.054,0,.137,.137,.021,1.12),p(B,o,0,.022,.134,.016,.082,.019);for(let V of[-1,1])p(B,r,V*.111,-.012,.024,.029,.137,.129);x(K,r,[[.134,.149,.105],[.259,.169,.132],[.34,.19,.139],[.408,.167,.113],[.438,.119,.09]]),g(K,o,0,.148,0,.161,.158,.021,.71),d(K,o,0,.33,.14,.05,.074,.012),d(K,10819866,0,.33,.151,.031,.051,.009);let $={woodHelm:h(T,0,0,0),wizardHat:h(T,0,0,0),leatherHelm:h(T,0,0,0)},{woodHelm:et,wizardHat:pt,leatherHelm:bt}=$;x(et,11958070,[[.042,.129,.145],[.14,.11,.126],[.192,.067,.083],[.208,0,0]]);for(let V=0;V<12;V++){let R=V*Math.PI/6;m(et,6436381,.004,[[.129*Math.sin(R),.044,.145*Math.cos(R)],[.11*Math.sin(R),.14,.126*Math.cos(R)],[.064*Math.sin(R),.194,.081*Math.cos(R)]])}g(et,7880985,0,.058,0,.132,.135,.032,1.13),g(et,o,0,.074,0,.134,.134,.005,1.13),p(et,o,0,.058,.153,.041,.041,.014,.004).rotation.z=Math.PI/4,d(et,11219986,0,.058,.16,.013,.014,.005),x(bt,8995108,[[.037,.129,.145],[.101,.124,.139],[.15,.104,.119],[.185,.063,.075],[.201,0,0]]),g(bt,4793624,0,.057,0,.132,.134,.034,1.13);for(let V of[-1,1])p(et,9852716,V*.113,-.014,.012,.032,.143,.118,.012),p(bt,6894107,V*.111,-.013,.02,.032,.142,.129,.016),m(bt,14853483,.0025,[[V*.054,.065,.133],[V*.048,.139,.112],[V*.026,.19,.054],[0,.202,0]]);for(let V=-3;V<=3;V++)d(bt,o,.133*Math.sin(V*.44),.057,.151*Math.cos(V*.44),.008,.008,.008);let Bt=4731259;g(pt,Bt,0,.078,0,.212,.22,.019,.98),g(pt,2957405,0,.068,0,.222,.219,.008,.98),x(pt,Bt,[[.07,.151,.157],[.18,.111,.121],[.255,.074,.078,-.018],[.31,.043,.045,-.048],[.34,0,0,-.087]]),g(pt,14520616,0,.115,0,.133,.145,.037,1.07),p(pt,o,0,.114,.15,.055,.055,.014,.007).rotation.z=Math.PI/4,d(pt,4514804,0,.114,.162,.018,.024,.009);for(let V of Object.values($))d(V,3942439,0,.005,-.074,.105,.116,.055);let It=h(N,0,.06,-.112);if(d(It,S,0,.043,-.05,.062,.068,.073),g(It,o,0,.012,-.082,.044,.044,.022),x(It,S,[[-.192,.004,.006,-.146],[-.12,.044,.032,-.131],[-.03,.047,.048,-.101],[.02,.037,.038,-.078]]),i){let V=e.find(R=>R.s===-1).elbow;for(let R=0;R<4;R++)d(V,l,0,-.349,(R-1.5)*.024,.012,.037-Math.abs(R-1)*.005,.011).rotation.x=(1.5-R)*.15;x(T,11576715,[[-.257,.001,.001,.128],[-.196,.05,.036,.104],[-.137,.07,.059,.063],[-.094,.087,.078,.026],[-.052,.088,.082,.005]]);for(let R of[-1,1])d(T,15195588,R*.026,-.061,.103,.035,.011,.015).rotation.z=-R*.35,m(T,15195588,.007,[[R*.015,.025,.107],[R*.047,.034,.094],[R*.073,.028,.079]]),m(T,o,.0028,Array.from({length:21},(H,Z)=>[R*(.041+.031*Math.cos(Z*Math.PI/10)),-.006+.026*Math.sin(Z*Math.PI/10),.116-.012*Math.cos(Z*Math.PI/10)]));m(T,o,.0025,[[-.01,0,.128],[0,.005,.131],[.01,0,.128]]),g(T,2507832,0,.116,0,.125,.16,.104,1.1),g(T,o,0,.079,0,.157,.16,.012,1.1),x(T,3104328,[[.149,.139,.152],[.162,.153,.169],[.188,.151,.165,-.008],[.22,.126,.133,-.022],[.235,.075,.091,-.026],[.24,0,0,-.03]]),d(T,o,0,.12,.163,.023,.033,.009),d(T,2144133,0,.12,.171,.014,.022,.008)}let st=new Map,ct=[3285019,5648675,4465429,6765607];function Tt(V){if(!V||V.userData.batched)return;let R=new Map;for(let H of V.children){R.has(H.material)||R.set(H.material,{v:[],n:[],ix:[]});let{v:Z,n:it,ix:Y}=R.get(H.material),G=Z.length/3;H.updateMatrix();let ot=H.geometry.applyMatrix4(H.matrix);for(let X of ot.attributes.position.array)Z.push(X);for(let X of ot.attributes.normal.array)it.push(X);for(let X of ot.index.array)Y.push(X+G);ot.dispose()}V.clear();for(let[H,{v:Z,n:it,ix:Y}]of R){let G=new xe;G.setAttribute("position",new ne(Z,3)),G.setAttribute("normal",new ne(it,3)),G.setIndex(Y),V.add(new de(G,H))}V.userData.batched=!0}function Pt(V){let R=["Swept","Ponytail","Crop"].includes(V);U.visible=R,z.visible=V==="Swept"&&!i,It.visible=V==="Ponytail";for(let[X,j]of st)j.visible=X===V;if(R||V==="Bald"||st.has(V))return;let H=h(N,0,0,0);st.set(V,H);function Z(X,j,ut=0){let Lt=new fi(X.map(Ht=>new F(...Ht))),Dt=new ts(Lt,16,j,7,!1),kt=Dt.attributes.position;for(let Ht=0;Ht<=16;Ht++){let ee=Lt.getPointAt(Ht/16),le=.04+.96*Math.sin(Math.PI*Ht/16)**.43;for(let oe=0;oe<=7;oe++){let Te=Ht*8+oe,we=new F().fromBufferAttribute(kt,Te).sub(ee).multiplyScalar(le).add(ee);kt.setXYZ(Te,we.x,we.y,we.z)}}Dt.computeVertexNormals(),f(H,Dt,ct[ut%4],0,0,0)}function it(X,j,ut){let Lt=new fi(X.map(Ht=>new F(...Ht))),Dt=Ht=>Lt.getPointAt(Math.min(Ht,1));for(let Ht=0;Ht<ut;Ht++){let ee=Dt(Ht/ut),le=Dt((Ht+1)/ut).sub(ee).normalize(),oe=j*(1-Ht/ut*.44);for(let Te of[-1,1]){let we=d(H,Te>0?4465429:5648675,ee.x+Te*oe*.37,ee.y,ee.z,oe*.75,oe*1.18,oe*.77);we.quaternion.setFromUnitVectors(new F(0,1,0),le),we.rotateZ(Te*.64)}}let kt=Dt(1);d(H,o,kt.x,kt.y,kt.z,j*.7,j*.42,j*.72),d(H,S,kt.x,kt.y-j*.95,kt.z,j*.55,j*.95,j*.53)}if(V==="Mohawk"){for(let X=0;X<13;X++){let j=-.79+X*.218,ut=.053+.092*Math.cos(j),Lt=-.109*Math.sin(j),Dt=.114-.053*X/12,kt=d(H,ct[X%4],0,ut+Dt*.4*Math.cos(j),Lt-Dt*.41*Math.sin(j),.032,Dt,.032);kt.rotation.x=-j-.21}return}let Y=V==="Fade",G=x(H,S,[[.054,.105,.12],[.085,.107,.122],[.119,.095,.107],[.148,.071,.081],[.164,.046,.056],[.17,0,0]]),ot=G.geometry.attributes.position;for(let X=0;X<24;X++){let j=(1-Math.cos(X*Math.PI/12))/2;ot.setY(X,.06-.154*j**1.7),ot.setY(X+24,.088-.087*j**1.6)}if(G.geometry.computeVertexNormals(),d(H,S,0,.007,-.071,.092,.103,.051),Y){for(let X=0;X<15;X++){let j=.012*(X-7),ut=.175-.052*(j/.09)**2;Z([[j,.076,.087],[j,ut-.02,.069],[j,ut,.015],[j,ut-.025,-.065],[j,.081,-.088]],.014,X)}return}if(V==="Comb Over"||V==="Slick Back"){let X=V==="Comb Over";for(let j=0;j<13;j++){let ut=j/12,Lt=(ut-.5)*.2,Dt=Math.sqrt(1-(Lt/.115)**2);Z(X?[[.066,.127,.067-ut*.134],[.021,.169,.118-ut*.176],[-.064,.154,.111-ut*.184],[-.113,.075,.065-ut*.15],[-.083,-.024,-.06-ut*.034]]:[[Lt,.045,.104*Dt],[Lt,.118,.096*Dt],[Lt*.91,.056+.13*Dt,-.012],[Lt*.92,.076,-.136*Dt],[Lt*.65,-.069,-.101*Dt]],.021,j)}return}if(V==="Split"||V==="Long Straight")for(let X of[-1,1])for(let j=0;j<6;j++){let ut=j/6;Z([[X*.005,.157,.06-ut*.11],[X*.048,.164,.106-ut*.143],[X*.099,.106,.096-ut*.142],[X*.114,.018,.069-ut*.122],[X*.105,-.062,.055-ut*.16]],.023,j)}if(V==="Curly"||V==="Long Curls")for(let X=0;X<4;X++)for(let j=0;j<14;j++){let ut=2*Math.PI*(j+X*.39)/14,Lt=.98-X*.186,Dt=.017+.067*Math.cos(ut)+X*.042,kt=.115*Math.sin(ut)*Lt,Ht=.129*Math.cos(ut)*Lt-.008,ee=.032+.009*Math.sin(17*j+X);d(H,ct[(j+X)%4],kt,Dt,Ht,ee,ee*1.04,ee),Z([[kt-.015,Dt+.025,Ht],[kt+.025,Dt+.019,Ht+.023],[kt+.016,Dt-.016,Ht+.03],[kt-.014,Dt-.018,Ht+.028],[kt-.013,Dt+.003,Ht+.035]],.007,j+2)}if(V==="Long Straight"||V==="Long Curls")for(let X of[-1,1])for(let j=0;j<9;j++){let ut=j/8,Lt=[];for(let Dt=0;Dt<16;Dt++){let kt=Dt/15,Ht=V==="Long Curls"?.021*Math.min(1,4*kt):.003,ee=kt*16+j*1.71,le=j<4;Lt.push([X*((.102+.031*kt)*(1-Math.max(0,ut-.5)*1.86)+Ht*Math.sin(ee)),.086-kt*(.503-.066*Math.cos(j*4)),le?.062+.101*Math.min(1,kt*1.8)+Ht*Math.cos(ee):-.065-.083*Math.min(1,kt*2)-.043*ut+Ht*Math.cos(ee)])}Z(Lt,.027,j)}if(V==="Long Braid"||V==="Braided"){for(let X=0;X<9;X++){let j=(X-4)*.022,ut=Math.sqrt(1-(j/.11)**2),Lt=[[j,.059,.098*ut],[j,.122,.095*ut],[j,.061+.119*ut,-.012],[j,.067,-.131*ut],[j*.68,-.065,-.105]];V==="Braided"?it(Lt,.012,24):Z(Lt,.022,X)}if(V==="Long Braid")it([[0,-.029,-.12],[-.083,-.076,-.081],[-.119,-.112,.03],[-.125,-.168,.137],[-.096,-.358,.169],[-.063,-.466,.15]],.038,23);else for(let X of[-1,1])it([[X*.096,.073,.039],[X*.111,-.073,.045],[X*.135,-.176,.14],[X*.119,-.304,.155]],.023,18)}}let vt=[];function Et(V,R,H,Z=1){let it=n.get(H);if(!it)return;let Y;V.traverse(G=>{G.material===it&&(Y||(Y=it.clone(),vt.push({material:Y,key:R,shade:Z,original:it})),G.material=Y)})}if(!i){for(let{hip:V,knee:R,elbow:H}of e)Et(V,"trousers",u),Et(R,"boots",s),Et(R,"boots",3744546,.57),Et(H,"gloves",s);Et(E,"belt",s),Et(A,"cape",a),Et(K,"armor",r),Et(B,"helm",r),Et(B,"helm",3162187,.36),Et(et,"woodHelm",11958070),Et(et,"woodHelm",9852716,.62),Et(bt,"leatherHelm",8995108),Et(bt,"leatherHelm",6894107,.61),Et(pt,"wizardHat",Bt),Et(pt,"wizardHat",2957405,.51),Et(E,"pack",6698531),Et(E,"pack",9982503,1.65),Et(E,"trim",o),Et(E,"tunic",v),Et(E,"scarf",a),Et(E,"scarf",13379870,1.35)}let rt={Honey:l,Ivory:16764844,Bronze:11890246,Umber:8931116,Ebony:5648419},I={Chestnut:4794651,Black:2169633,Copper:12075798,Gold:14986325,Silver:13881285},gt={Teal:v,Crimson:9316662,Sage:4617543,Violet:6571142,Cobalt:2510481},mt=[S,3547419,3285019,5648675,4465429,6765607],_t="";function ft(V){let R=[V.gender,V.beard,V.tint,V.hair,V.skin,V.coat,V.cut,V.role,V.body,JSON.stringify(V.colors)].join("/");if(R===_t)return;_t=R;let H=i?"Nonbinary":V.gender||"Male";for(let[X,j]of Object.entries(D))j.visible=X===H;for(let[X,j]of Object.entries(k))j.visible=H==="Male"&&X===V.beard;let Z=V.gender==="Female",it=V.gender==="Nonbinary";E.scale.x=Z?.88:it?.94:1,T.scale.set(Z?1.05:it?1.03:1,Z?.95:1,1),Pt(i?"Crop":V.cut||"Swept"),Tt(st.get(V.cut)),n.get(v).color.setHex(gt[V.coat]||v);let Y=i?4486484:{Mage:7750597,Archer:3768648,Warrior:11869720}[V.role]||a;n.get(a).color.setHex(Y),n.get(13379870).color.setHex(Y).multiplyScalar(1.35);for(let{material:X,key:j,shade:ut,original:Lt}of vt){let Dt=V.colors?.[j]||j==="armor"&&[null,null,"#9fbcc9","#edaa37","#27cde6","#ae63f0","#ff6438"][V.body];/^#[a-f0-9]{6}$/i.test(Dt)?X.color.set(Dt).multiplyScalar(ut):X.color.copy(Lt.color)}let G=rt[V.skin]||l;for(let[X,j]of[[l,1],[14851692,1.12],[11231812,.67]])n.get(X).color.setHex(G).multiplyScalar(j);let ot=V.hair==="Custom"&&/^#[a-f0-9]{6}$/i.test(V.tint)?parseInt(V.tint.slice(1),16):I[V.hair]||I.Chestnut;i||n.get(3153948).color.setHex(ot).multiplyScalar(.43),mt.forEach((X,j)=>n.get(X).color.setHex(ot).multiplyScalar([.54,.65,.75,1.15,1,1.35][j]))}let Jt=e.find(V=>V.s===-1).elbow,xt=h(Jt,0,-.275,.01),Nt=h(xt,0,0,0),qt=h(xt,0,0,0),wt=h(xt,0,0,0);g(Nt,s,0,0,0,.021,.021,.245),p(Nt,o,0,.106,0,.24,.033,.044),d(Nt,o,0,-.119,0,.036,.039,.036),x(Nt,12643327,[[.114,.049,.021],[.209,.048,.02],[.739,.03,.014],[.857,0,0]]),p(Nt,3699374,0,.356,.019,.013,.467,.006),d(Nt,3187691,0,.11,.028,.025,.025,.011),g(qt,7618856,0,.092,0,.029,.018,1.56);for(let V of[-.644,.22,.769,.857])g(qt,o,0,V,0,.039,.039,.049);for(let V of[-1,1])m(qt,o,.016,[[0,.81,0],[.107*V,.909,0],[.088*V,1.03,0]]);d(qt,4973823,0,.964,0,.08,.11,.08),m(wt,10048293,.024,[[0,-.625,-.21],[0,-.459,-.045],[0,0,.046],[0,.459,-.045],[0,.625,-.21]]);for(let V of[-1,1])d(wt,o,0,V*.616,-.202,.029,.04,.033),g(wt,o,0,V*.121,.039,.029,.029,.065);let w=m(wt,16773075,.005,[[0,-.625,-.21],[0,0,-.21],[0,.625,-.21]]),W=Iu(xt);E.add(W.wood);let tt=new F(0,-1,0);function lt(V,R,H,Z,it){let Y=H.length(),G=H.clone().normalize(),ot=new F(Z*.84,-1,-.28);ot.addScaledVector(G,-ot.dot(G)).normalize();let X=(Y*Y+.303**2-it**2)/(2*Y),j=G.multiplyScalar(X).addScaledVector(ot,Math.sqrt(Math.max(0,.303**2-X*X))),ut=H.sub(j).normalize();V.quaternion.setFromUnitVectors(tt,j.normalize()),R.quaternion.setFromUnitVectors(tt,ut.applyQuaternion(V.quaternion.clone().invert()))}let Q=0,Rt=[-1,1].map(()=>f(wt,new Xe(.005,.005,1,6),16773075,0,0,0)),Mt=new F,At=new F,Ft=new zn;function dt(V){let R=(Lt,Dt)=>{let kt=Math.max(0,Math.min(1,(V-Lt)/(Dt-Lt)));return kt*kt*(3-2*kt)},H=R(0,285)-R(495,946),Z=R(25,261)-R(267,320),it=R(280,357)-R(357,520);Nt.visible=qt.visible=!1,xt.visible=wt.visible=!0,T.rotation.x-=.6*H,E.rotation.x-=.1*H,Mt.set(-.18+.047*H,.22+.48*H-.038*it,.393-.029*H),Ft.setFromEuler(new _n(-1.01*H+.08*it,0,.19));let[Y,G]=e;lt(Y.arm,Y.elbow,Mt.clone().sub(Y.arm.position),-1,.275),xt.quaternion.copy(Y.arm.quaternion).multiply(Y.elbow.quaternion).invert().multiply(Ft),At.set(.025*Z,0,-.21-.168*Z),w.visible=!1,Rt.forEach((Lt,Dt)=>{let kt=new F(0,Dt?.625:-.625,-.21);Lt.visible=!0,Lt.position.lerpVectors(At,kt,.5),Lt.scale.y=kt.distanceTo(At),Lt.quaternion.setFromUnitVectors(tt,kt.sub(At).normalize())});let ot=At.applyQuaternion(Ft).add(Mt).sub(G.arm.position),X=G.arm.quaternion.clone(),j=G.elbow.quaternion.clone();lt(G.arm,G.elbow,ot,1,.306);let ut=R(0,176)-R(301,640);G.arm.quaternion.slerp(X,1-ut),G.elbow.quaternion.slerp(j,1-ut)}function Ct(V,R,H){return E.rotation.y-=.19*(V-R),E.rotation.x+=.08*(V-R)-.07*H,T.rotation.y+=.58*R-.18*(V-R),T.rotation.x+=(.23-.175*Q)*(V-R)-.27*H,T.localToWorld(new F(0,-.073,.108))}function Yt(V,R){let{arm:H,elbow:Z}=e[0],it=H.quaternion.clone(),Y=Z.quaternion.clone(),G=E.worldToLocal(V).sub(H.position);lt(H,Z,G,-1,.306),H.quaternion.slerp(it,1-R),Z.quaternion.slerp(Y,1-R)}function zt(V){let R=(oe,Te)=>Math.max(0,Math.min(1,(V-oe)/(Te-oe))),H=(oe,Te)=>{let we=R(oe,Te);return we*we*(3-2*we)},Z=H(0,235),it=R(224,405)**1.82,Y=H(505,810),G=H(176,423),ot=H(403,477)-H(477,588),X=Z-G,j=G-Y;E.rotation.y=-.32-.9*X+.53*j+.077*ot,E.rotation.x=.04-.08*X+.129*j+.026*ot,E.position.y=.955-.024*X-.033*j,T.rotation.y=-E.rotation.y*.72+.1,T.rotation.x=-E.rotation.x*.6,A.rotation.x=.08+.23*j;let ut=it-Y,Lt=Z-it,Dt=-.68-.75*Lt+.32*ut+.058*ot,kt=.47-.27*Lt-.46*ut-.078*ot,Ht=new F(Math.sin(Dt)*Math.cos(kt),Math.sin(kt),Math.cos(Dt)*Math.cos(kt)),ee=new F(Math.cos(Dt),0,-Math.sin(Dt)),le=W.wood;le.quaternion.setFromRotationMatrix(new ye().makeBasis(Ht.clone().cross(ee),Ht,ee)),le.rotateY(.98*(1-Z+Y)+.22*Lt),le.position.set(-.023-.042*Lt+.024*ut,.169+.091*Lt+.012*ut,.323-.028*Lt+.053*ut);for(let{arm:oe,elbow:Te,s:we,hip:Ee,knee:ze}of e){Ee.rotation.z=we*.145,Ee.rotation.x=-.17+we*.14-.102*j,ze.rotation.x=.27+.13*j;let fn=le.position.clone().addScaledVector(Ht,-we*.088).sub(oe.position);lt(oe,Te,fn,we,.278)}}function yt(V,R,H,Z){let it=(Lt,Dt)=>{let kt=Math.min(1,Math.max(0,(V-Lt)/(Dt-Lt)));return kt*kt*(3-2*kt)},Y=it(0,155)-it(155,310),G=it(110,350)-it(425,710),ot=it(170,353)-it(408,628),X=it(217,359)-it(384,560),j=.014*Math.sin(Z*3.9);E.rotation.y=.1+R*(.51*Y-.61*ot)-.1*ot,E.rotation.x=.085+.14*ot-.12*Y,E.position.y=.925-.048*Y+.018*ot+j*.4,T.rotation.y=-.87*E.rotation.y,T.rotation.x=.055-.65*E.rotation.x,A.rotation.x=.09+.34*G+.12*Y;let ut=E.quaternion.clone().invert();for(let{s:Lt,hip:Dt,knee:kt,arm:Ht,elbow:ee,fist:le,openHand:oe}of e){let Te=Lt===R;oe.visible=!1,le.visible=!0,Dt.rotation.z=Lt*(.14+.075*G);let we=Lt*R*(.46*G-.09*Y);kt.rotation.x=.36+.22*Y+.27*(Te?G:0),Dt.rotation.x=-kt.rotation.x*.5+we;let Ee=new F(Lt*.151,.485+j,.255+(Lt===-1?.055:0));Te?(Ee.x+=Lt*.112*Y,Ee.y-=.086*Y,Ee.z-=.108*Y,Ee.lerp(new F(Lt*.023,Math.min(.59,Math.max(.155,H*.71/.84-E.position.y)),.745),X)):(Ee.y+=.022*ot,Ee.z-=.037*ot);let ze=Ee.applyQuaternion(ut).sub(Ht.position).clampLength(.13,.594);lt(Ht,ee,ze,Lt,.296)}return{step:G,wind:Y}}return{root:t,punch:yt,tools:W,volleyAim:dt,sipTarget:Ct,gripMug:Yt,pose(V,R,H=!1,Z=0,it=!1,Y=0,G="",ot=null,X=null,j=1e4){for(let[kt,Ht]of Object.entries(W))Ht.visible=kt===G;let ut=this.gear||(i?{hair:"Silver",skin:"Bronze",coat:"Violet"}:globalThis.wardenGear?.()||{});ft(ut),Nt.visible=ut.weapon==="sword",qt.visible=ut.weapon==="staff",wt.visible=ut.weapon==="bow",w.visible=!0;for(let kt of Rt)kt.visible=!1;xt.visible=!X&&(!!ut.weapon||!!G),G&&(Nt.visible=wt.visible=qt.visible=!1);for(let[kt,Ht]of Object.entries($))Ht.visible=ut.head===kt;B.visible=ut.head===1||ut.head===!0,N.visible=!ut.head,K.visible=!!ut?.body,b.visible=!K.visible;let Lt=V*8.4,Dt=R?1:0;for(let{hip:kt,knee:Ht,arm:ee,elbow:le,s:oe,fist:Te,openHand:we}of e){we.visible=!0,Te.visible=!1,kt.rotation.z=0,ee.rotation.set(0,0,oe*.116),le.rotation.set(0,0,0);let Ee=oe*Math.sin(Lt);if(kt.rotation.x=Dt*(-.4*Ee-.1),Ht.rotation.x=Dt*(.12+.62*Math.max(0,oe*Math.cos(Lt))),ee.rotation.x=.09+Dt*.39*Ee,le.rotation.x=-.21-Dt*.28*(1-Ee),!i&&Z&&(ee.rotation.x-=Z*(it?1.05:oe===1?1.63:.65),le.rotation.x-=Z*(it?.9:.22)),oe===-1&&xt.visible&&(ee.rotation.x=-.41-Z*1.05,le.rotation.x=-.59+.25*Z,xt.rotation.set(-ee.rotation.x-le.rotation.x+(Nt.visible?.66:0)+Y*1.22,0,.23-Y*1.57)),G&&oe===-1&&(ee.rotation.x=-.83-Z*.72-Y*.96,le.rotation.x=-.55,xt.rotation.set(-ee.rotation.x-le.rotation.x+(G==="fishing"?.92+Z*.39-Y*.61:.24+Z*1.37-Y*.9),0,.09)),ot){let{lift:ze,drive:fn,tool:dn}=ot;oe===-1?(ee.rotation.x=-.83-1.4*ze-.47*fn,le.rotation.x=-.55-.6*ze+.38*fn,xt.rotation.set(dn-ee.rotation.x-le.rotation.x-ot.lean,0,.09)):(ee.rotation.x=-.14-.61*ze+.55*fn,le.rotation.x=-.34-.39*ze)}if(X){let{sit:ze,lift:fn,knock:dn}=X;kt.rotation.x-=ze*1.45,Ht.rotation.x+=ze*1.6,ee.rotation.x-=.64*ze,le.rotation.x-=.92*ze,oe===-1&&(ee.rotation.x-=fn*1.19+dn*.33,le.rotation.x-=fn*1.65-dn*.99)}i&&oe===-1&&(ee.rotation.z=H?-.116:-1.88,le.rotation.z=H?0:-1.12+.35*Math.sin(V*6))}Q=X?.sit&&k[ut.beard]?.visible?X.sit:0,y.scale.set(1,1-.18*Q,1-.16*Q),y.position.set(0,.061*Q,-.005*Q),T.position.set(0,.64+.021*Q,.015+.018*Q),E.position.y=.955+(R?-.018+.019*Math.cos(Lt*2):.004*Math.sin(V*2.3)),E.rotation.y=ot?.turn??.086*Dt*Math.sin(Lt),E.rotation.x=X?.sit*.11||ot?.lean||0,T.rotation.x=-E.rotation.x*.58,A.rotation.x=(R?.26:.036)+.045*Math.sin(R?Lt:V*2),T.rotation.y=.085*Math.sin(V*1.4)-E.rotation.y*.5,G==="wood"&&zt(j)}}}function Uu(){let i=document.getElementById("figure");if(!i?.getContext)return null;let t=document.createElement("canvas");if(!t?.getContext)return null;let e;try{e=new Xa({canvas:t,alpha:!0,antialias:!0,powerPreference:"low-power"})}catch{return null}let n=new Ji,s=Ic(),r=new is(-1.23,1.23,1.23,-1.23,.1,30);n.add(s.root,new ns(16774620,12756625,1.74));for(let[rt,I,gt,mt,_t]of[[-4,6,3,16768940,2.8],[3,4,-4,16772312,2.6]]){let ft=new ss(mt,_t);ft.position.set(rt,I,gt),n.add(ft)}let o=0,a=0,c=0,l=!1,h=document.getElementById("mentor"),f=document.getElementById("mentorMap"),d=document.getElementById("portrait"),p=null,g="",x=0,m=null;function u(rt,I,gt,mt,_t,ft){if(s.root.visible=rt===s,p&&(p.root.visible=rt===p),rt.root.rotation.y=I,r.position.set(0,gt+mt,6),r.lookAt(0,gt,0),r.zoom=_t,r.updateProjectionMatrix(),e.render(n,r),ft){let Jt=ft.getContext("2d");Jt.clearRect(0,0,ft.width,ft.height),Jt.drawImage(t,0,0,ft.width,ft.height)}}let v=Eu(n),S=new F,_=new Map,E=new De(55,.75,.1,40);function b(rt){if(!_.has(rt)){let I=Du(rt);n.add(I.root),I.root.visible=!1,_.set(rt,I)}return _.get(rt)}let A=new de(new Kn(1,36),new Ue({color:2299911,transparent:!0,opacity:.36,depthWrite:!1}));A.rotation.x=-Math.PI/2,A.scale.set(.66,.36,1),A.visible=!1,n.add(A);let P=null,M=0,y=new de(new Ki(.1,1),new Ue({color:16770454}));y.visible=!1,n.add(y);let T=new ae,D=new ae,k=new ae,O=new ae,N=(rt,I=1)=>new Ue({color:rt,transparent:!0,opacity:I,side:Fe,depthWrite:!1});function U(rt,I,gt){let mt=new de(I,gt);return rt.add(mt),mt}for(let rt=0;rt<4;rt++){let I=U(T,new Rn(.12+.057*rt,.018,6,32,Math.PI*1.65),N(rt%2?9894911:16187391,.91-rt*.13));I.position.z=rt*.12,I.rotation.z=rt*2.1}let z=Cu(),B=Cc();D.add(z,B);let K=new F,$=U(n,new Ii(.36,.392,44),N(16767585));$.visible=!1,U(k,new Ii(.73,.81,48,1,0,2.23),N(16767606,.88)),U(k,new Ii(.81,.84,48,1,0,2.23),N(16776417));for(let rt=0;rt<16;rt++)U(O,new ji(.031),N(rt%2?16764248:16773555));for(let rt of[T,D,k,O])n.add(rt),rt.visible=!1;let et=new ae;n.add(et),et.visible=!1;let pt=[-1,0,1].map(rt=>{let I=new ae,gt=Cc();I.add(z.clone(),gt);let mt=U(et,new Ii(.12,.151,24),N(12255213));return et.add(I),{lane:rt,shaft:I,streak:gt,flash:mt}});function bt(rt,I,gt){et.visible=!0;let mt=I*.68;for(let{lane:_t,shaft:ft,streak:Jt,flash:xt}of pt){let qt=1180+_t*75,wt=(rt-288)/(qt-288),L=.77*_t,w=1.99+.16*(1-Math.abs(_t)),W=.17+_t*.24,tt=.31+.08*Math.abs(_t);if(ft.visible=wt>=0&&wt<=1,ft.visible){let Q=4*wt*(1-wt),Rt=new F(W+.31+4*(1-2*wt)*L,mt-1.37+4*(1-2*wt)*w,tt-2.2).normalize();Ja(ft,Rt),ft.position.set(-.31+(W+.31)*wt+L*Q,1.37+(mt-1.37)*wt+w*Q,2.2+(tt-2.2)*wt),ft.position.addScaledVector(Rt,-.44),Jt.material.color.setHex(gt?16759862:7995359),Jt.scale.set(gt?1.55:1,gt?1.55:1,1)}let lt=(rt-qt)/235;xt.visible=lt>=0&&lt<1,xt.visible&&(xt.position.set(W,mt,tt+.31),xt.scale.setScalar(.5+1.45*lt),xt.material.opacity=1-lt,xt.material.color.setHex(gt?16764248:9699303))}}let Bt,It;function st(rt,I){It||(It=Pu(n,s));let gt=rt.dataset.job,mt=gt==="fishing",_t=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;P!==rt&&(P=rt,M=I);let ft=_t?1e4:I-Number(rt.dataset.at||-1e4),Jt=Math.max(0,1-Math.abs(ft-245)/185),xt=Math.max(0,1-Math.abs(ft-115)/115);p&&(p.root.visible=!1);let Nt=s.root,qt=gt==="mining",wt=(At,Ft)=>{let dt=Math.max(0,Math.min(1,(ft-At)/(Ft-At)));return dt*dt*(3-2*dt)},L=wt(0,235)-wt(245,413),w=wt(255,410)-wt(460,720),W=.24-1*wt(0,250)+2.66*wt(273,425)-.2*wt(425,510)-1.46*wt(510,720),tt=qt?{lift:L,drive:w,tool:W,lean:-.12*L+.34*w,turn:-.15*L+.14*w}:null,lt=mt&&rt.dataset.phase==="reeling",Q=mt&&rt.dataset.phase!=="waiting";s.pose(I*.001,!1,!1,Q?0:Jt,!1,lt?Math.max(0,1-Math.abs(ft-330)/330):Q?0:xt,gt,tt,null,ft),Nt.visible=!0,Nt.scale.setScalar(.93),Nt.rotation.y=qt?2.36:2.71,Nt.position.set(-.69+(Q?0:Jt*.16),0,mt?1.83:1.78-Jt*(gt==="wood"?.46:.18)),gt==="wood"&&(Nt.position.set(-.686,0,.927),Nt.rotation.y=2.055),qt&&Nt.position.set(-.77,0,1.47);let Rt=It(gt,I,ft,rt.dataset.done,rt.dataset),Mt=_t?0:Math.max(0,1-(I-M)/690)**3;E.position.set(0,(mt?3:gt==="wood"?2.55:2.13)+Mt,(qt?5.06:4.52)+Mt*4),E.lookAt(0,mt?.56:gt==="wood"?1.16:1.08,0),gt==="wood"&&ft>=405&&ft<545&&(E.position.y+=.029*Math.sin((ft-405)*.063)*(1-(ft-405)/140)),e.render(n,E),vt(rt),Rt.visible=!1,Nt.position.set(0,0,0),Nt.scale.setScalar(1)}let ct=[];function Tt(rt,I,gt,mt,_t,ft){let{members:Jt,self:xt,index:Nt,event:qt}=rt.squad,wt=Jt.length-1,L=s.root;for(let w=0;w<Jt.length;w++){let W=Jt[w],tt=W.id===xt,lt=s;tt||(ct[w]||(ct[w]=Ic(),n.add(ct[w].root)),lt=ct[w],lt.gear={role:W.role,weapon:W.weapon==="punch"?"":W.weapon,body:W.role==="Warrior"?1:0,head:W.role==="Warrior"?1:W.role==="Mage"?"wizardHat":W.role==="Archer"?"leatherHelm":0,coat:W.role==="Mage"?"Violet":"Crimson",skin:"Bronze",colors:{cape:["#ca6643","#245caf","#8c38ae","#327346","#e2a632"][w]}});let Q=lt.root,Rt=qt?.actor===w,Mt=Rt?mt:0,At=(w-wt/2)*.68,Ft=2.32-.19*Math.abs(At),dt=Rt&&(qt.motion==="taunt"||qt.motion==="brace");lt.pose(I*.001+w*.37,!1,!1,Mt,dt,W.weapon==="sword"?Mt:0),Rt&&qt.motion==="volley"&&gt<130&&lt.volleyAim(gt+820);let Ct=Rt&&!dt&&["punch","sword"].includes(qt.motion)?_t:0,Yt=qt?.target===w?Math.max(0,1-Math.abs(gt-(qt.special?1090:740))/210):0;if(Q.visible=!0,Q.scale.setScalar(.53),Q.rotation.set(0,Math.PI+Math.atan2(At-.12,Ft),0),Q.position.set(At*(1-Ct*.69),0,Ft-Ct*1.35+Yt*.21),!W.hp&&(!qt?.losses[w]||gt>850)&&(Q.rotation.x=-1.38,Q.position.y=.12),qt?.target===w&&(L=Q),Rt){let zt=Math.min(1,Math.max(0,(gt-135)/230));(D.visible||T.visible)&&((D.visible?D:T).position.set(At*(1-zt)+.17*zt,.7+.65*zt+.24*Math.sin(Math.PI*zt),Ft*(1-zt)+.42*zt),D.visible&&Ja(D,K.set(.17-At,.65,.42-Ft))),k.visible&&(k.position.x=At*.31),dt&&(y.visible=gt>0&&gt<620,y.position.set(At,1.06,Ft),y.material.color.setHex(qt.motion==="taunt"?16733217:5562111),y.scale.setScalar(.85+mt*.8))}}return qt?.target>=0&&(y.visible=!1,ft.rotation.y+=L.position.x*.28),L}function Pt(rt,I){if(rt.dataset.job)return st(rt,I);P!==rt.dataset.fight&&(P=rt.dataset.fight,M=I);let gt=+rt.dataset.kind,mt=gt>=8,_t=b(gt),ft=_t.root.scale.x;mt&&_t.root.scale.setScalar(ft*(rt.squad?2.16:2));let Jt=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,xt=Jt?1:Math.min(1,(I-M)/820),Nt=Jt?0:I-Number(rt.dataset.at||-1e4),qt=rt.dataset.motion==="volley"&&!Jt,wt=qt?Nt-820:Nt,L=(X,j)=>Math.max(0,1-Math.abs(wt-X)/j),w=rt.dataset.motion,W=!rt.squad&&(w==="punch"||!w&&rt.dataset.unarmed==="1"),tt=+rt.dataset.kind==5||+rt.dataset.kind==8,lt=W&&!Jt&&wt>=355&&wt<535,Q=lt?Math.sin(Math.PI*(wt-355)/180):0,Rt=mt&&!!rt.dataset.special&&!Jt,Mt=Rt&&gt===8?Math.min(1,Math.max(0,(wt-490)/215),Math.max(0,(1510-wt)/349)):0,At=Rt&&gt===9,Ft=W?Q:L(330,317),dt=rt.dataset.reply?At?L(1035,530):Rt?L(799,316):L(742,246):0,Ct=qt||["staff","bow","cast"].includes(w),Yt=w==="brace",zt=Ct||Yt?0:Ft,yt=_t.root,V=s.root;if(p&&(p.root.visible=!1),s.pose(I*.001,!1,!1,Ft,Yt,w==="sword"?L(379,185):0),qt&&Nt<946&&s.volleyAim(Nt),V.visible=!0,V.scale.setScalar(.84),V.rotation.y=2.74,V.position.set(-.58+zt*.47,0,2.45-zt*1.44+dt*.17),W){let X=rt.dataset.hand==="1"?1:-1,{step:j,wind:ut}=s.punch(Jt||!w?0:wt,X,_t.height,I*.001);V.rotation.y=2.82-.24*j,V.position.set(-.58+(tt?.125:.35)*j-.032*ut,-.025*ut+.035*Math.sin(Math.PI*j),2.45-(tt?1.04:1.68)*j+.072*ut+dt*.17)}if(mt){let X=W?Math.min(1,Math.max(0,(2.45-V.position.z)/1.68)):zt;if(V.position.z+=X*(gt===8?.54:.25),V.position.x-=.14*X,Rt){let j=At?[845,995,1145,1295].reduce((ut,Lt)=>ut+L(Lt,74),0):L(gt===8?1150:1190,215);V.position.z+=.13*j}}if(_t.pose(I*.001,dt*(mt?gt===8?.24:.78:1),!1,Rt?wt+2:rt.dataset.reply?L(570,155):0,Mt),yt.visible=!0,yt.rotation.y=-.31,yt.position.set(.17-dt*(mt?.22:.46),dt*.13,dt*(mt?gt===8?.17:Rt&&!At?.4:1:1.37)-Ft*.16),At&&wt>720&&wt<1460&&(yt.rotation.y+=.32*Math.sin((wt-765)*Math.PI/150)),A.visible=!mt,A.position.set(yt.position.x,.008,yt.position.z),y.visible=!!(rt.dataset.at&&wt>322&&wt<485&&!Yt),y.visible){let X=Math.min(1,wt/360);y.position.set(-.48+.62*X,.99+.24*Math.sin(Math.PI*X),2.2-1.97*X),y.scale.setScalar(.5+1.6*L(366,80)),y.material.color.setHex(Ct?8776447:16768884)}if(W&&(y.visible=lt,lt)){let X=(wt-355)/180;y.position.set(tt?-.12:.12,Math.min(1.28,Math.max(.925,_t.height*.71)),tt?.84:.21),y.scale.setScalar(1.62*(1-X)**2),y.material.color.setHex(16770735)}let R=Math.min(1,Math.max(0,(wt-135)/230)),H=wt>135&&wt<365;T.visible=w==="staff"&&H;let Z=!!rt.dataset.empowered;if(qt&&bt(Nt,_t.height,Z),B.material.color.setHex(Z?16759862:7995359),B.scale.set(Z?1.55:1,Z?1.55:1,1),Z&&y.visible&&y.material.color.setHex(16760359),$.visible=Z&&wt>=332&&wt<622,$.visible){let X=(wt-332)/290;$.position.set(.16,1,.36),$.scale.setScalar(.22+X*1.88),$.material.opacity=1-X}D.visible=w==="bow"&&H,k.visible=w==="sword"&&wt>115&&wt<425,(w==="staff"?T:D).position.set(-.31+.49*R,1.08+.13*Math.sin(R*Math.PI),1.88-1.86*R),D.visible&&Ja(D,K.set(.49,.13*Math.PI*Math.cos(R*Math.PI),-1.86)),T.rotation.z=R*9,T.scale.setScalar(.48+R*.98),k.position.set(.04,1.04,.68),k.rotation.set(.37,.35,-.8-2*R);let Y=rt.dataset.down?Math.min(1,Math.max(0,(wt-450)/490)):0,G=Math.min(1,Math.max(0,(wt-930)/354))*(rt.dataset.down?1:0);if(Y){let X=Y*Y*(3-2*Y);yt.rotation.z=-1.49*X,yt.position.x-=_t.height*.41*X,yt.position.y+=.27*X,yt.position.z-=.29*X,A.material.opacity=.36*(1-G),O.visible=!0,O.children.forEach((j,ut)=>{j.position.set(.2+Math.cos(ut*2.4)*(.3+.6*G),.15+ut%5*.08+G*(.8+ut%4*.26),Math.sin(ut*2.4)*.36),j.scale.setScalar((1-G)*X)}),G&&yt.traverse(j=>{j.material&&(j.userData.solid=j.material,j.userData.ghost||(j.userData.ghost=j.material.clone(),j.userData.ghost.transparent=!0),j.material=j.userData.ghost,j.material.opacity=1-G)})}let ot=1-Math.pow(1-xt,3);if(mt){let X=rt.squad?Tt(rt,I,wt,Ft,zt,yt):V,j=rt.squad?gt===9?7.25:8.12:gt===8?7.12:gt===10?7.24:6.04;E.position.set(0,(rt.squad?3.4:2.73)+2*(1-ot),j+6*(1-ot)),E.lookAt(rt.squad?0:gt===8?.29:0,rt.squad?1.72:1.86,0),v.draw(Jt?0:I,gt,yt.position,1.34,1-G,Rt?wt:0,_t,X)}else E.position.set(0,2.08+2*(1-ot),4.5+6*(1-ot)),E.lookAt(0,.55,0);if(rt.squad&&E.setViewOffset(540,720,gt===8?28:0,gt===8?83:gt===9?26:52,540,720),e.render(n,E),rt.squad&&E.clearViewOffset(),vt(rt),G&&yt.traverse(X=>{X.userData.solid&&(X.material=X.userData.solid)}),v.root.visible=!1,rt.squad){for(let X of ct)X&&(X.root.visible=!1);V.rotation.x=0}yt.scale.setScalar(ft),yt.rotation.z=0,A.material.opacity=.36,et.visible=$.visible=T.visible=D.visible=k.visible=O.visible=!1,A.visible=y.visible=yt.visible=!1,yt.position.set(0,0,0),V.position.set(0,0,0),V.scale.setScalar(1)}function vt(rt){let I=rt.getContext("2d");I.clearRect(0,0,rt.width,rt.height),I.drawImage(t,0,0,rt.width,rt.height)}let Et=rt=>{requestAnimationFrame(Et);let I=document.getElementById("sheet").open,gt=I&&document.getElementById("modelPreview"),mt=I&&document.getElementById("mentorFace"),_t=I&&!gt&&!mt&&document.getElementById("innStage"),ft=I&&document.getElementById("arena"),Jt=document.querySelectorAll(I?"canvas.bossView":"#creatures canvas"),xt=_t?3:ft?2:+!!(gt||mt||Jt.length&&I),Nt=document.documentElement.classList.contains("waiting");if(document.hidden)return;let qt=h&&!h.hidden&&!I;if(rt-c<(xt||rt<a?33:qt||Jt.length?65:110)&&l===xt)return;if(c=rt,_t){Bt||(Bt=Ru(s));let W=_t.clientWidth/Math.max(1,_t.clientHeight),tt=Math.max(1,Math.min(960,Math.round(W*900))),lt=Math.min(900,Math.round(tt/(W||1)));(l!==3||_t.width!==tt||_t.height!==lt)&&(l=3,_t.width=tt,_t.height=lt,e.setSize(tt,lt,!1)),Bt(_t,rt,e),vt(_t);return}if(xt!==l||!i.dataset.ready){l=xt,i.dataset.ready="1",i.width=i.height=256;let W=ft?540:xt?420:256;e.setSize(W,ft?720:W,!1)}if(ft){Pt(ft,rt);return}for(let W of Jt){let tt=+W.dataset.kind,lt=b(tt),Q=W.classList.contains("defeated");lt.root.visible=!0,lt.pose(rt*.001,0,Q),tt>=8&&!Q&&v.draw(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches?0:rt,tt,S,.81),u(lt,-.44+.09*Math.sin(rt*.002),lt.height*.52,I?.82:1.36,tt===4||tt===5?1.26:tt===8?.805:tt>=9?.9:1.1,W),v.root.visible=!1,lt.root.visible=!1}if(qt||mt){if(p||(p=Ic(!0),n.add(p.root)),p.pose(rt*.001,!1,!!mt),mt){mt!==m&&(m=mt,x=rt);let W=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches?1:1-Math.pow(1-Math.min(1,(rt-x)/640),3);u(p,0,.94+.62*W,.13,1.25+2.55*W,mt);return}u(p,.44*Number(h.dataset?.side||1),.93,1.36,.94,f)}let wt=JSON.stringify(globalThis.wardenGear?.());if(Nt&&!xt&&wt===g)return;s.pose(rt*.001,!xt&&rt<a),g!==wt&&d&&(u(s,-.26,1.61,.1,4.05,d),g=wt,d.parentElement.classList.add("painted"));let L=gt?Number(gt.dataset.yaw||0):0,w=gt?.dataset?.focus==="face";u(s,xt?L:Math.PI-o,w?1.57:.93,w?.16:xt?.52:3.37,w?3.84:1,gt||i)};return requestAnimationFrame(Et),{turn(rt){o=rt,c=0},stride(){a=performance.now()+1800}}}function Wn(i,t){this.x=i,this.y=t}Wn.prototype={clone(){return new Wn(this.x,this.y)},add(i){return this.clone()._add(i)},sub(i){return this.clone()._sub(i)},multByPoint(i){return this.clone()._multByPoint(i)},divByPoint(i){return this.clone()._divByPoint(i)},mult(i){return this.clone()._mult(i)},div(i){return this.clone()._div(i)},rotate(i){return this.clone()._rotate(i)},rotateAround(i,t){return this.clone()._rotateAround(i,t)},matMult(i){return this.clone()._matMult(i)},unit(){return this.clone()._unit()},perp(){return this.clone()._perp()},round(){return this.clone()._round()},mag(){return Math.sqrt(this.x*this.x+this.y*this.y)},equals(i){return this.x===i.x&&this.y===i.y},dist(i){return Math.sqrt(this.distSqr(i))},distSqr(i){let t=i.x-this.x,e=i.y-this.y;return t*t+e*e},angle(){return Math.atan2(this.y,this.x)},angleTo(i){return Math.atan2(this.y-i.y,this.x-i.x)},angleWith(i){return this.angleWithSep(i.x,i.y)},angleWithSep(i,t){return Math.atan2(this.x*t-this.y*i,this.x*i+this.y*t)},_matMult(i){let t=i[0]*this.x+i[1]*this.y,e=i[2]*this.x+i[3]*this.y;return this.x=t,this.y=e,this},_add(i){return this.x+=i.x,this.y+=i.y,this},_sub(i){return this.x-=i.x,this.y-=i.y,this},_mult(i){return this.x*=i,this.y*=i,this},_div(i){return this.x/=i,this.y/=i,this},_multByPoint(i){return this.x*=i.x,this.y*=i.y,this},_divByPoint(i){return this.x/=i.x,this.y/=i.y,this},_unit(){return this._div(this.mag()),this},_perp(){let i=this.y;return this.y=this.x,this.x=-i,this},_rotate(i){let t=Math.cos(i),e=Math.sin(i),n=t*this.x-e*this.y,s=e*this.x+t*this.y;return this.x=n,this.y=s,this},_rotateAround(i,t){let e=Math.cos(i),n=Math.sin(i),s=t.x+e*(this.x-t.x)-n*(this.y-t.y),r=t.y+n*(this.x-t.x)+e*(this.y-t.y);return this.x=s,this.y=r,this},_round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},constructor:Wn};Wn.convert=function(i){if(i instanceof Wn)return i;if(Array.isArray(i))return new Wn(+i[0],+i[1]);if(i.x!==void 0&&i.y!==void 0)return new Wn(+i.x,+i.y);throw new Error("Expected [x, y] or {x, y} point format")};var Ka=class{constructor(t,e,n,s,r){for(this.properties=Object.create(null),this.extent=n,this.type=0,this.id=void 0,this._pbf=t,this._geometry=-1,this._keys=s,this._values=r;t.pos<e;){let o=t.readVarint();if(o===8)this.id=t.readVarint();else if(o===18){let a=t.readVarint()+t.pos;for(;t.pos<a;){let c=s[t.readVarint()],l=r[t.readVarint()];this.properties[c]=l}}else o===24?this.type=t.readVarint():(o===34&&(this._geometry=t.pos),t.skip(o))}}loadGeometry(){if(this._geometry<0)throw new Error("feature has no geometry");let t=this._pbf;t.pos=this._geometry;let e=t.readVarint()+t.pos,n=[],s,r=1,o=0,a=0,c=0;for(;t.pos<e;){if(o<=0){let l=t.readVarint();if(r=l&7,o=l>>3,o===0)continue}if(o--,r===1)a+=t.readSVarint(),c+=t.readSVarint(),s&&n.push(s),s=[new Wn(a,c)];else if(r===2)a+=t.readSVarint(),c+=t.readSVarint(),s&&s.push(new Wn(a,c));else if(r===7)s&&s.push(s[0].clone());else throw new Error(`unknown command ${r}`)}return s&&n.push(s),n}bbox(){if(this._geometry<0)throw new Error("feature has no geometry");let t=this._pbf;t.pos=this._geometry;let e=t.readVarint()+t.pos,n=1,s=0,r=0,o=0,a=1/0,c=-1/0,l=1/0,h=-1/0;for(;t.pos<e;){if(s<=0){let f=t.readVarint();if(n=f&7,s=f>>3,s===0)continue}if(s--,n===1||n===2)r+=t.readSVarint(),o+=t.readSVarint(),r<a&&(a=r),r>c&&(c=r),o<l&&(l=o),o>h&&(h=o);else if(n!==7)throw new Error(`unknown command ${n}`)}return[a,l,c,h]}toGeoJSON(t,e,n){let s=this.extent*Math.pow(2,n),r=this.extent*t,o=this.extent*e,a=this.loadGeometry();function c(d){return[(d.x+r)*360/s-180,360/Math.PI*Math.atan(Math.exp((1-(d.y+o)*2/s)*Math.PI))-90]}function l(d){return d.map(c)}let h;if(this.type===1){let d=[];for(let g of a)d.push(g[0]);let p=l(d);h=d.length===1?{type:"Point",coordinates:p[0]}:{type:"MultiPoint",coordinates:p}}else if(this.type===2){let d=a.map(l);h=d.length===1?{type:"LineString",coordinates:d[0]}:{type:"MultiLineString",coordinates:d}}else if(this.type===3){let d=Sg(a),p=[];for(let g of d)p.push(g.map(l));h=p.length===1?{type:"Polygon",coordinates:p[0]}:{type:"MultiPolygon",coordinates:p}}else throw new Error("unknown feature type");let f={type:"Feature",geometry:h,properties:this.properties};return this.id!=null&&(f.id=this.id),f}};Ka.types=["Unknown","Point","LineString","Polygon"];function Sg(i){let t=i.length;if(t<=1)return[i];let e=[],n,s;for(let r=0;r<t;r++){let o=bg(i[r]);o!==0&&(s===void 0&&(s=o<0),s===o<0?(n&&e.push(n),n=[i[r]]):n&&n.push(i[r]))}return n&&e.push(n),e}function bg(i){let t=0;for(let e=0,n=i.length,s=n-1,r,o;e<n;s=e++)r=i[e],o=i[s],t+=(o.x-r.x)*(r.y+o.y);return t}var Pc=class{constructor(t,e){for(this.version=1,this.name="",this.extent=4096,this.length=0,this._pbf=t,this._keys=[],this._values=[],this._features=[],e===void 0&&(e=t.length);t.pos<e;){let n=t.readVarint();n===10?this.name=t.readString():n===18?(this._features.push(t.pos),t.skip(n)):n===26?this._keys.push(t.readString()):n===34?this._values.push(wg(t)):n===40?this.extent=t.readVarint():n===120?this.version=t.readVarint():t.skip(n)}this.length=this._features.length}feature(t){if(t<0||t>=this._features.length)throw new Error("feature index out of bounds");this._pbf.pos=this._features[t];let e=this._pbf.readVarint()+this._pbf.pos;return new Ka(this._pbf,e,this.extent,this._keys,this._values)}};function wg(i){let t=null,e=i.readVarint()+i.pos;for(;i.pos<e;){let n=i.readVarint();t=n===10?i.readString():n===21?i.readFloat():n===25?i.readDouble():n===32?i.readVarint(!0):n===40?i.readVarint():n===48?i.readSVarint():n===56?i.readBoolean():(i.skip(n),null)}if(t==null)throw new Error("unknown feature value");return t}var $s=class{constructor(t,e=t.length){let n=Object.create(null);for(;t.pos<e;){let s=t.readVarint();if(s===26){let r=new Pc(t,t.readVarint()+t.pos);r.length&&(n[r.name]=r)}else t.skip(s)}this.layers=n}};var Tg=12,Eg=32,Nu=new TextDecoder,Ag=0,Cg=1,Fu=2,Rg=5,js=class{constructor(t){this.buf=ArrayBuffer.isView(t)?t:new Uint8Array(t),this.dataView=new DataView(this.buf.buffer,this.buf.byteOffset,this.buf.byteLength),this.pos=0,this.type=0,this._valueStart=-1,this.length=this.buf.length}readFields(t,e,n=this.length){let s;for(;s=this.nextField(n);)t(s,e,this);return e}readMessage(t,e){return this.readFields(t,e,this.readVarint()+this.pos)}readFixed32(){let t=this.dataView.getUint32(this.pos,!0);return this.pos+=4,t}readSFixed32(){let t=this.dataView.getInt32(this.pos,!0);return this.pos+=4,t}readFixed64(){let t=this.dataView.getUint32(this.pos,!0)+this.dataView.getUint32(this.pos+4,!0)*4294967296;return this.pos+=8,t}readSFixed64(){let t=this.dataView.getUint32(this.pos,!0)+this.dataView.getInt32(this.pos+4,!0)*4294967296;return this.pos+=8,t}readFloat(){let t=this.dataView.getFloat32(this.pos,!0);return this.pos+=4,t}readDouble(){let t=this.dataView.getFloat64(this.pos,!0);return this.pos+=8,t}readVarint(t){let e=this.buf,n=e[this.pos++];if(n<128)return n;let s=n&127,r;return r=e[this.pos++],s|=(r&127)<<7,r<128||(r=e[this.pos++],s|=(r&127)<<14,r<128)||(r=e[this.pos++],s|=(r&127)<<21,r<128)?s:(r=e[this.pos],s|=(r&15)<<28,Ig(s,t,this))}readSVarint(){let t=this.readVarint();return t<4294967296?t>>>1^-(t&1):t%2===1?(t+1)/-2:t/2}readBoolean(){return!!this.readVarint()}readString(){let t=this.readVarint()+this.pos,e=this.pos;return this.pos=t,t-e>=(this.buf[e]<128?Tg:Eg)?Nu.decode(this.buf.subarray(e,t)):Pg(this.buf,e,t)}readBytes(){let t=this.readVarint()+this.pos,e=this.buf.subarray(this.pos,t);return this.pos=t,e}readPackedVarint(t=[],e){let n=this.readPackedEnd(),s=this.buf,r=this.pos;for(;r<n;){let o=s[r];if(o<128){t.push(o),r++;continue}let a=s[r+1];if(a<128){t.push(o&127|a<<7),r+=2;continue}this.pos=r,t.push(this.readVarint(e)),r=this.pos}return this.pos=r,t}readPackedSVarint(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readSVarint());return t}readPackedBoolean(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readBoolean());return t}readPackedFloat(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readFloat());return t}readPackedDouble(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readDouble());return t}readPackedFixed32(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readFixed32());return t}readPackedSFixed32(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readSFixed32());return t}readPackedFixed64(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readFixed64());return t}readPackedSFixed64(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readSFixed64());return t}readPackedEnd(){return this.type===Fu?this.readVarint()+this.pos:this.pos+1}nextField(t=this.length){if(this.pos===this._valueStart&&this.skip(this.type),this.pos>=t)return 0;let e=this.readVarint();return this.type=e&7,this._valueStart=this.pos,e>>>3}skip(t){let e=t&7;if(e===Ag)for(;this.buf[this.pos++]>127;);else if(e===Fu)this.pos=this.readVarint()+this.pos;else if(e===Rg)this.pos+=4;else if(e===Cg)this.pos+=8;else throw new Error(`Unimplemented type: ${e}`)}};function Ig(i,t,e){let n=e.buf,s,r;if(r=n[e.pos++],s=(r&112)>>4,r<128||(r=n[e.pos++],s|=(r&127)<<3,r<128)||(r=n[e.pos++],s|=(r&127)<<10,r<128)||(r=n[e.pos++],s|=(r&127)<<17,r<128)||(r=n[e.pos++],s|=(r&127)<<24,r<128)||(r=n[e.pos++],s|=(r&1)<<31,r<128))return Ks(i,s,t);throw new Error("Expected varint not more than 10 bytes")}function Ks(i,t,e){return e?t*4294967296+(i>>>0):(t>>>0)*4294967296+(i>>>0)}function Pg(i,t,e){let n="";for(let s=t;s<e;s++){let r=i[s];if(r>127){let o=i[s+1]^128,a=i[s+2]^128;if(r>=194&&r<224&&o<64&&s+1<e)r=(r&31)<<6|o,s++;else if((r&240)===224&&o<64&&a<64&&s+2<e&&(r=(r&15)<<12|o<<6|a)>=2048&&(r<55296||r>57343))s+=2;else return Nu.decode(i.subarray(t,e))}n+=String.fromCharCode(r)}return n}var Pe=i=>document.getElementById(i),be=Pe("world"),ht=be.getContext("2d"),ii=new Image,hn=16384,Yn=Math.PI/180,ps=0,Ni=null,Wt=null,Bi=1.65,Qs=0,fs,Hr=[],ms="",tr="",ja=0,qe=new Map,Zr=Uu(),Zt=null,rn=0,un=!1,gs=0,Qe="follow",xi=null,cn=null,nr=0,Oi=0,Gr=null,Wr={x:0,y:0};function Lg(){cn||(cn={...Zt},nr=gs,sl()),un||(Wt=cn),Oi||(Oi=performance.now()),Be()}function ku(i){i||(cn=null),Wr.x=Wr.y=Oi=0,Gr=null}function Dg(i){if(!Zt||!cn||!Oi)return!1;let t=Le((i-Oi)/1e3,0,.05);Oi=i;let e=5.4,n=Math.exp(-e*t),s={...cn},r=!1;for(let a of["x","y"]){let c=Zt[a]-cn[a];if(Math.abs(c)*Zt.m<.008){s[a]=Zt[a],Wr[a]=0;continue}r=!0;let l=Le(Wr[a]/c,0,e)*c,h=e*c-l;s[a]=Zt[a]-(c+h*t)*n,Wr[a]=(l+h*e*t)*n}s.m=r?40075016686e-3/hn/Math.cosh(Math.PI*(1-2*s.y/hn)):Zt.m,cn=r?s:Zt,un||(Wt=cn);let o=((gs-nr)%360+540)%360-180;return Math.abs(o)>.08?nr+=o*(1-Math.exp(-t*7)):nr+=o,un||sl(),!r&&Math.abs(o)<=.08&&(Oi=0),!!Oi}function sl(){Qe==="follow"&&(rn=-nr*Yn)}function Ug(i){Wt&&(Qe!=="scout"&&(Qe="turn"),rn=i===0?0:rn-i*Math.PI/4,je())}function Vu(i){Wt&&(Qe=i,i==="follow"?(sl(),Kr()):je())}var Le=(i,t,e)=>Math.min(e,Math.max(t,i));function Hu(i,t){return{x:(t/360+.5)*hn,y:(1-Math.asinh(Math.tan(i*Yn))/Math.PI)*hn/2,m:40075016686e-3*Math.cos(i*Yn)/hn}}async function Xr(i,t,e=14e3){let n=new AbortController,s=setTimeout(()=>n.abort(),e);try{let r=await fetch(i,{signal:n.signal,referrerPolicy:"no-referrer",credentials:"omit"});if(!r.ok)throw Error("Map unavailable");return await r[t]()}finally{clearTimeout(s)}}async function Gu(i,t,e=ps,n=null,s=!1){if(ps=e,Ni=Number.isFinite(n)?n:null,Math.abs(i)>85){Zt=null,ku(!1),ms="Outside map coverage",Wt={x:0,y:0,m:1e3},je();return}if(!s){Zt=Hu(i,t),xi||(xi=Zt);let a=Math.hypot(Zt.x-xi.x,Zt.y-xi.y)*Zt.m;if(Ni!==null&&Ni>=0&&Ni<=360&&e<=25?(gs=Ni,xi=Zt):a>Math.max(4,e)&&e<=25&&(a<60&&(gs=Math.atan2(Zt.x-xi.x,xi.y-Zt.y)/Yn),xi=Zt),Lg(),un)return}let r=s?Wt:Zt,o=Qs;if(Gr=r,Ng(i,t),qe.size||(ms="Drawing local map\u2026",je()),Date.now()<ja)return je();try{if(!fs){let l=await Xr("https://tiles.openfreemap.org/planet","json");if(o!==Qs)return;if(fs=l.tiles[0],!fs.startsWith("https://tiles.openfreemap.org/"))throw Error()}if(r!==Gr)return;let a=[],c=320/r.m;for(let l=Math.floor(r.x-c);l<=r.x+c;l++)for(let h=Math.floor(r.y-c);h<=r.y+c;h++){let f=l+","+h;if(a.push(f),qe.has(f))continue;let d=fs.replace("{z}",14).replace("{x}",(l+hn)%hn).replace("{y}",h),p={i:l,j:h};if(!Wu(i,t)&&t>=-161&&t<=-66&&i>=18&&i<=66){let g="https://tiles.arcgis.com/tiles/P3ePLMYs2RVChkJx/arcgis/rest/services/Microsoft_Building_Footprints/VectorTileServer/tile/14/"+h+"/"+l+".pbf";p.extra=Xr(g,"arrayBuffer").then(x=>{Qs!==o||qe.get(f)!==p||(p.microsoft=new $s(new js(new Uint8Array(x))).layers.MSBFLow,p.layers&&je())}).catch(()=>{p.unavailable=!0})}qe.set(f,p),p.ready=Xr(d,"arrayBuffer").then(g=>{p.layers=new $s(new js(new Uint8Array(g))).layers}).catch(g=>{throw qe.get(f)===p&&qe.delete(f),g})}for(let[l,h]of qe)!a.includes(l)&&!Fg(h)&&qe.delete(l);await Promise.all(a.map(l=>qe.get(l).ready)),o===Qs&&r===Gr&&(ms="",je()),await Promise.all(a.map(l=>qe.get(l)?.extra))}catch{if(o!==Qs||r!==Gr)return;ms="Map unavailable \xB7 tap to retry",ja=Date.now()+12e3,fs=null,je()}}function Fg(i){if(!Wt)return!1;let{x:t,y:e,m:n}=Wt;return(i.i-t)*n<320&&(i.i+1-t)*n>-320&&(i.j-e)*n<320&&(i.j+1-e)*n>-320}var Ge=null,Wu=(i,t)=>i>=42.25&&i<=42.52&&t>=-123.09&&t<=-122.75;function Ng(i,t){if(!Wu(i,t)){Ge=null;return}let e=Math.round(t*200)/200,n=Math.round(i*200)/200;if(Ge?.x===e&&Ge.y===n)return;let s=Ge,r=Ge={x:e,y:n};if(s&&Math.abs(s.x-e)+Math.abs(s.y-n)<.0051)for(let a of["roads","roofs"])s[a]&&s[a+"Fresh"]&&(r[a]=s[a]);let o=[e-.007,n-.006,e+.007,n+.006].map(a=>a.toFixed(3)).join(",");for(let a of["roofs","roads"]){let c=a==="roads"?"Transportation/RoadCenterlineType/FeatureServer/10":"Property/Building_Footprints/MapServer/4",l=a==="roads"?"lst_label,st_fullna,roadclass,status":"OBJECTID",h="https://jcportal.jacksoncountyor.gov/server/rest/services/"+c+"/query?geometry="+o+"&geometryType=esriGeometryEnvelope&inSR=4326&outSR=4326&returnGeometry=true&outFields="+l+"&f=geojson";r[a+"Ready"]=(async()=>{let f=[];for(let d=0;d<6;d++){let p=await Xr(h+"&resultOffset="+d*2e3+"&resultRecordCount=2000","json",45e3);if(Ge!==r)return;if(!p.features)throw Error("County data unavailable");for(let{properties:g,geometry:x}of p.features)if(!(!x||g?.status&&g.status!=="Current"))for(let m of x.type.startsWith("Multi")?x.coordinates:[x.coordinates]){let u=(a==="roads"?[m]:m).map(_=>_.map(([E,b])=>Hu(b,E))),v=u[0].map(_=>_.x),S=u[0].map(_=>_.y);f.push({points:u,name:g?.lst_label||g?.st_fullna,road:g?.roadclass,l:Math.min(...v),r:Math.max(...v),t:Math.min(...S),b:Math.max(...S)})}if(!p.exceededTransferLimit&&p.features.length<2e3)break}Ge===r&&f.length&&(r[a]=f,r[a+"Fresh"]=!0,je())})().catch(()=>{r[a+"Failed"]=!0})}}function Og(i,t,e,n){if(!Ge)return;let{x:s,y:r,m:o}=i;for(let a of["roofs","roads"]){if(!Ge[a])continue;let c=Ge[a].filter(l=>(l.l-s)*o<230&&(l.r-s)*o>-230&&(l.t-r)*o<200&&(l.b-r)*o>-350);if(c.length){if(a==="roofs")n.length=0;else{let l=t.filter(h=>h[2]);t.length=0,t.push(...l),e.length=0}for(let l of c){let h=l.points.map(f=>f.map(d=>[(d.x-s)*o,(d.y-r)*o]));if(a==="roads"){let f=h[0];t.push([f,/PRIMARY|FREEWAY/.test(l.road)?10:/ALLEY|PRIVATE/.test(l.road)?4:7,!1]),l.name&&e.push([f,l.name])}else{let f=Math.abs(Xu(h[0]));n.push({lines:h,k:f>1150?2:f>315?1:0,l:(l.l-s)*o,r:(l.r-s)*o,t:(l.t-r)*o,base:(l.b-r)*o,bounds:[-1e6,-1e6,1e6,1e6]})}}}}}function Bg(){let i=[],t=[],e=[],n=[];if(Wt){let{x:s,y:r,m:o}=Wt;for(let a of[!1,!0])for(let c of qe.values())if(c.layers)for(let l of a?["building"]:["landcover","landuse","water","waterway","transportation","transportation_name","building"]){let h=a?c.microsoft:c.layers[l];if(h)for(let f=0;f<h.length;f++){let d=(h.decoded??=[])[f]??={f:h.feature(f)},p=d.f,g=p.properties,x=g.class,m=d.box??=p.bbox(),u=o/p.extent,v=(c.i-s)*o,S=(c.j-r)*o;if(v+m[0]*u>210||v+m[2]*u<-210||S+m[1]*u>180||S+m[3]*u<-310)continue;let _=d.paths??=p.loadGeometry();if(l==="building"){let b;for(let A of _){let P=Xu(A.map(U=>[U.x,U.y]));if(P===0)continue;let M=A.map(U=>[v+U.x*u,S+U.y*u]);if(P<0){b&&b.lines.push(M);continue}b=null;let y=1/0,T=-1/0,D=1/0,k=-1/0;for(let[U,z]of M)y=Math.min(y,U),T=Math.max(T,U),D=Math.min(D,z),k=Math.max(k,z);if(y>210||T<-210||D>180||k<-310||T<=v||y>=v+o||k<=S||D>=S+o||a&&n.some(U=>{if(U.ms||U.r<=y||U.l>=T||U.t>=k||U.base<=D)return!1;let z=Math.min(T,U.r)-Math.max(y,U.l),B=Math.min(k,U.base)-Math.max(D,U.t);return z*B>.25*Math.min((T-y)*(k-D),(U.r-U.l)*(U.base-U.t))}))continue;let O=P*u*u,N=O>1150||g.render_height>=22?2:O>315||g.render_height>=15?1:0;b={ms:a,lines:[M],k:N,l:y,r:T,t:D,base:k,bounds:[v,S,v+o,S+o]},n.push(b)}continue}let E=_.filter(b=>{if(!b.length)return!1;let A=1/0,P=-1/0,M=1/0,y=-1/0;for(let T of b)A=Math.min(A,T.x),P=Math.max(P,T.x),M=Math.min(M,T.y),y=Math.max(y,T.y);return v+A*u<210&&v+P*u>-210&&S+M*u<190&&S+y*u>-360}).map(b=>b.map(A=>[v+A.x*u,S+A.y*u]));if(l==="transportation_name"){if(g.name&&p.type===2)for(let b of E)e.push([b,g.name])}else if(l==="transportation"||l==="waterway"){if(p.type!==2||["rail","transit","ferry","aerialway"].includes(x)||g.brunnel==="tunnel")continue;for(let b of E)i.push([b,l==="waterway"?4:["path","track","service"].includes(x)?3:["motorway","trunk","primary"].includes(x)?11:7,l==="waterway"])}else l==="water"?t.push([E,"#438b93"]):x==="park"||g.subclass==="park"?t.push([E,"#276244"]):["wood","forest","grass","meadow","cemetery"].includes(x)&&t.push([E,"#547433"])}}}return Wt&&Og(Wt,i,e,n),{roads:i,areas:t,labels:e,roofs:n}}function Xu(i){let t=0;for(let e=1;e<i.length;e++)t+=i[e][0]*i[e-1][1]-i[e][1]*i[e-1][0];return-t/2}function zg(i,t,[e,n],[s,r]){let o=s-e,a=r-n,c=Le(((i-e)*o+(t-n)*a)/(o*o+a*a||1),0,1);return Math.hypot(i-e-c*o,t-n-c*a)}var Ou=998,kr=()=>(Ou=Math.imul(Ou,1664525)+1013904223>>>0)/4294967296,Qa=document.createElement("canvas");Qa.width=Qa.height=384;var Bu=Qa.getContext("2d");for(let i=0;i<36e3;i++)Bu.fillStyle=kr()<.5?"#42271228":"#fff7b832",Bu.fillRect(kr()*384,kr()*384,kr()*3+1,kr()*2+1);var tl=new Image;tl.onload=()=>Be();tl.src="camp.svg";var er=new Image;er.onload=()=>Be();er.src="icons.webp";var qr=new Image;qr.onload=()=>Be();qr.src="tiers.webp";var Yr=new Image;Yr.onload=()=>Be();Yr.src="skills.webp";var zi=null;function kg(){if(zi)return;let i=Math.cos(rn),t=Math.sin(rn);zi=[["inn",-23,-18,"dragon"],["inn",0,-51,"werewolf"],["inn",23,-18,"demon"],["inn",0,-23],["tree",-22,7],["rock",22,7],["fish",0,25]].map(([e,n,s,r])=>({kind:e,id:"test-"+(r||e),label:r?"Test boss":"Test site",testBoss:!!r,test:!0,cx:Zt.x,cy:Zt.y,axisX:i/Zt.m,axisY:-t/Zt.m,gx:Zt.x+(i*n+t*s)/Zt.m,gy:Zt.y+(i*s-t*n)/Zt.m}))}var Xn=[],Vg=0;function Hg(i){if(!Zt)return!1;let t=Date.now();Xn=Xn.filter(r=>r.expires>t&&Sn(r)<95);let e=gs*Yn+(i==="tree"?-.98:1.3)+(Math.random()-.5)*.5,n=(13+Math.random()*4)/Zt.m,s={kind:i,id:"wild-"+ ++Vg,gx:Zt.x+n*Math.sin(e),gy:Zt.y-n*Math.cos(e),expires:t+48e4};return Xn.length>=4&&Xn.shift(),Xn.push(s),Be(),!0}function qu(i){return Sn(i)<=65&&(i.test?zi?.includes(i)&&(i.kind==="tree"||i.kind==="rock"):Xn.includes(i)&&Date.now()<i.expires)}function Gg(i){if(!qu(i))return!1;sn?.id===i.id&&Jr();let t=i.test?zi:Xn;return t.splice(t.indexOf(i),1),vn=vn.filter(e=>e!==i),Be(),!0}var vn=[],Mn=[],_i=null,el=null,Dc=null,Uc=null;function Wg(i){if(i.test){let a=i.offset===-17?17:-17,c=zi.find(l=>l.kind==="fish");return{gx:c.gx+a*i.axisX,gy:c.gy+a*i.axisY,offset:a}}let t=Zt.m,e=36+Math.random()*24,n=null,s=1/0,r=(a,c)=>{let l=Math.hypot(a-i.gx,c-i.gy)*t;if(l<.01)return;let h=Math.abs(l-e)+Math.random()*Math.min(4,l*.1);h<s&&(s=h,n={gx:a,gy:c})},o=new Set(i.waterPath?[i.waterPath]:[]);for(let a of qe.values())for(let c of a.sites||[])c.id===i.id&&c.kind==="fish"&&o.add(c.path);for(let a of o)for(let c=0;c<a.length;c++){let[l,h]=a[c];if(r(l,h),!c)continue;let[f,d]=a[c-1],p=l-f,g=h-d,x=p*p+g*g;if(!x)continue;let m=((i.gx-f)*p+(i.gy-d)*g)/x,u=(e/t)**2-(f+m*p-i.gx)**2-(d+m*g-i.gy)**2;if(u<0)continue;let v=Math.sqrt(u/x);for(let S of[m-v,m+v])S>=0&&S<=1&&r(f+S*p,d+S*g)}return n}function Xg(i){let t=Wg(i);return vn=vn.filter(e=>e.id!==i.id),Mn=Mn.filter(e=>e.site.id!==i.id),sn?.id===i.id&&Jr(),qn?.id===i.id&&Kr(),Be(),t}function Yu(i){let t=window.poolRecord?.(i);if(!t)return i;if(!t.left&&Date.now()<t.refill)return null;if(!t.point)return i;let{gx:e,gy:n}=t.point;return{...i,...t.point,x:(e-Wt.x)*Wt.m,y:(n-Wt.y)*Wt.m}}function qg(){let i=[],t=[],{x:e,y:n,m:s}=Wt;for(let a of qe.values())if(a.layers){if(!a.sites){a.sites=[];for(let c of["poi","waterway","water","landcover","landuse","park"]){let l=a.layers[c];for(let h=0;h<(l?.length||0);h++){let f=l.feature(h),d=f.properties,p=d.class,g=c==="poi"&&["shop","grocery"].includes(p)&&!["massage","beauty"].includes(d.subclass)?"inn":p==="park"||d.subclass==="park"||c==="park"&&["national_park","nature_reserve"].includes(p)?"forest":c==="water"&&["river","lake","pond","reservoir","ocean","water"].includes(p)||c==="waterway"&&["river","canal","stream"].includes(p)?"fish":null;if(!g)continue;let x=f.loadGeometry().map(m=>m.map(u=>[a.i+u.x/f.extent,a.j+u.y/f.extent]));for(let m of x){if(!m.length)continue;let[u,v]=m[0],S=g+"-"+(f.id||u.toFixed(5)+"-"+v.toFixed(5));a.sites.push({kind:g,id:S,path:m,poly:f.type===3,label:d.name||""})}}}}for(let{kind:c,id:l,path:h,poly:f,label:d}of a.sites){let[p,g]=h[0],x=Math.hypot(p-e,g-n);if(c==="forest"&&f&&Zu(e,n,h))p=e,g=n;else for(let u=1;u<h.length;u++){let[v,S]=h[u-1],_=h[u][0]-v,E=h[u][1]-S,b=Le(((e-v)*_+(n-S)*E)/(_*_+E*E||1),0,1),A=Math.hypot(v+b*_-e,S+b*E-n);A<x&&(x=A,p=v+b*_,g=S+b*E)}let m={kind:c,id:l,gx:p,gy:g,label:d,x:(p-e)*s,y:(g-n)*s};c==="fish"&&(m.waterPath=h,m=Yu(m),!m)||(c==="inn"?i.push(m):Math.hypot(m.x,m.y)<320&&t.push(m))}}let r=[];for(let a of i.sort((c,l)=>c.id.localeCompare(l.id)))r.some(c=>c.id===a.id||Math.hypot(c.x-a.x,c.y-a.y)<135)||r.push(a);let o=r.filter(a=>Math.hypot(a.x,a.y)<370);for(let a of t.sort((c,l)=>Math.hypot(c.x,c.y)-Math.hypot(l.x,l.y)))o.some(c=>c.kind===a.kind&&(c.id===a.id||Math.hypot(c.x-a.x,c.y-a.y)<100))||o.push(a);return o}var Vr=new Map;async function Yg(i,t){if(!Zt||!fs)throw Error("Map loading");let e=Zt,n=16093.44+150,s=n/e.m,r=[],o=new Map;for(let p=Math.floor(e.x-s);p<=e.x+s;p++)for(let g=Math.max(0,Math.floor(e.y-s));g<hn&&g<=e.y+s;g++){let x=Math.hypot(Math.max(0,Math.abs(p+.5-e.x)-.5),Math.max(0,Math.abs(g+.5-e.y)-.5));x<=s&&r.push({i:p,j:g,d:x})}r.sort((p,g)=>p.d-g.d);let a=0,c=0,l=0;function h(p){Math.hypot(p.gx-e.x,p.gy-e.y)*e.m<=n&&o.set(p.id,p)}for(let p of vn)p.kind==="inn"&&!p.test&&h(p);function f(){let p=[],g=new Map;for(let x of[...o.values()].sort((m,u)=>m.id.localeCompare(u.id))){let m=x.gx*e.m/135,u=x.gy*e.m/135,v=Math.floor(m),S=Math.floor(u),_=!1;for(let b=v-1;b<=v+1;b++)for(let A=S-1;A<=S+1;A++)g.get(b+","+A)?.some(P=>Math.hypot(m-P.x,u-P.y)<1)&&(_=!0);if(_)continue;let E=v+","+S;g.has(E)||g.set(E,[]),g.get(E).push({x:m,y:u}),p.push(x)}t(p.concat((zi||[]).filter(x=>x.testBoss)),a,r.length,c)}f();async function d(){for(;i()&&l<r.length;){let{i:p,j:g}=r[l++],x=p+","+g;try{let m=Vr.get(x);if(!m){let u=fs.replace("{z}",14).replace("{x}",(p+hn)%hn).replace("{y}",g),S=(qe.get(x)?.layers||new $s(new js(new Uint8Array(await Xr(u,"arrayBuffer")))).layers).poi;m=[];for(let _=0;_<(S?.length||0);_++){let E=S.feature(_),b=E.properties;if(!["shop","grocery"].includes(b.class)||["massage","beauty"].includes(b.subclass))continue;let A=E.loadGeometry()[0]?.[0];if(!A)continue;let P=p+A.x/E.extent,M=g+A.y/E.extent;m.push({kind:"inn",gx:P,gy:M,id:"inn-"+(E.id||P.toFixed(5)+"-"+M.toFixed(5)),label:b.name||""})}Vr.size>=800&&Vr.delete(Vr.keys().next().value),Vr.set(x,m)}m.forEach(h)}catch{c++}a++,i()&&(a===r.length||a%16===0)&&f()}}await Promise.all([d(),d(),d()])}function Sn(i){return Zt?Math.hypot(i.gx-Zt.x,i.gy-Zt.y)*Zt.m:1/0}function Zg(i,t,e,n,s,r,o){if(!Zt||!["fight","fish","tree","rock"].includes(i))return[];let a=(i==="fish"||i==="rock"?-1:1)*Math.min(r*.235,o*.24,125)/s,c=-Math.min(o*.105,r*.23,120)/s,l=t[0]+a*e+c*n,h=t[1]-a*n+c*e;return[{kind:i==="fight"?"enemy":i,training:!0,id:"lesson-"+i,x:l,y:h,gx:Wt.x+l/Wt.m,gy:Wt.y+h/Wt.m}]}function Jg(){let i=Pe("lessonPin"),t=Mn.find(n=>n.site.training);if(!i||(i.hidden=!t,!t))return;let e=t.site.kind;i.dataset.stage=e==="enemy"?"fight":e,i.setAttribute("aria-label",{enemy:"Fight the goblin",tree:"Chop the oak",fish:"Go fishing",rock:"Mine iron"}[e]),i.style.left=t.x+"px",i.style.top=t.y+"px",i.style.width=Math.max(58,(t.radius||0)*2+6)+"px"}function $g(i,t,e,n){let s=window.trainingStage?.(),r=Pe("creatures"),o=0,a=Pe("encounter");a.style.visibility="hidden";function c(h,f){h<0||h>t||f<32||f>e||(a.style.left=h+"px",a.style.top=f+"px",a.style.visibility="visible")}Mn=[];let l=vn.slice().sort((h,f)=>Sn(h)-Sn(f));if(!s&&el&&Zt&&(!_i||Sn(_i)>28)){let h=16/Zt.m,f=Dc%2?-1:1;_i={kind:"enemy",gx:Zt.x+h*Math.sin(gs*Yn+f*.95),gy:Zt.y-h*Math.cos(gs*Yn+f*.95)}}for(let h of!s&&_i?[...l,{..._i,x:(_i.gx-Wt.x)*Wt.m,y:(_i.gy-Wt.y)*Wt.m}]:l){let[f,d]=i([h.x,h.y]);if(f<-20||f>t+20||d<0||d>e+40)continue;let p=h.kind==="inn"&&window.bossFor?.(h.id),g=h.kind==="enemy"||p&&Uc===h.id,x=h.kind==="tree"||h.kind==="rock",m=h.kind==="enemy"?el:p?p.icon:h.kind==="inn"?7:h.kind==="fish"?12:11,u=h.kind==="camp"?h.lure?"#ca9dff":"#ffb345":h.kind==="rock"?"#ffb259":p||h.kind==="enemy"?"#ff624d":m===7?"#ffd073":m===12?"#73e0ff":"#a6ff8d";if((p||h.kind==="enemy")&&Zr){let E=p?2*Le(n*14,58,194):Le(n*10,58,156),b=r.children[o];b||(b=document.createElement("canvas"),b.width=b.height=256,r.appendChild(b)),o++,b.dataset.kind=m,b.style.left=f+"px",b.style.top=d+"px",b.style.width=E+"px",g&&c(f,d-E*.85-4);let A=E*.36;ht.save(),p&&(ht.globalAlpha=.24),ht.beginPath(),ht.ellipse(f,d,A,A*.34,0,0,Math.PI*2),ht.fillStyle="#36160f66",ht.fill(),ht.lineWidth=2,ht.strokeStyle=p?"#ffb13a":"#fff3d5",ht.stroke(),ht.restore(),Mn.push({x:f,y:d-E*.37,site:h,radius:Math.max(28,E*.4)});continue}let v=d-(h.kind==="camp"?61:h.kind==="inn"?Le(n*13,44,125):34),S=x&&window.nodeTier?.(h);if(!S&&x&&ii.naturalWidth&&h.kind==="tree"){let E=ii.naturalWidth/2,b=ii.naturalHeight/2;ht.drawImage(ii,E,b,E,b,f-30,d-42,60,60),v=d-62}for(;Mn.some(E=>Math.hypot(E.x-f,E.y-v)<46);)v-=48;let _=p?24:20;if(g&&c(f,v-_-4),ht.save(),ht.lineWidth=2,ht.strokeStyle=u,ht.fillStyle="#20130c",ht.beginPath(),ht.moveTo(f,d),ht.lineTo(f,v),ht.stroke(),ht.beginPath(),ht.arc(f,d,3,0,Math.PI*2),ht.fill(),ht.stroke(),ht.shadowBlur=7,ht.shadowColor="#170d0a",ht.beginPath(),ht.arc(f,v,_,0,Math.PI*2),ht.fill(),ht.stroke(),ht.shadowBlur=0,ht.clip(),S&&qr.naturalWidth){let E=qr.naturalWidth/5;ht.drawImage(qr,(S-1)*E,(h.kind==="tree"?3:2)*E,E,E,f-_,v-_,_*2,_*2)}else if(h.kind==="camp"&&tl.naturalWidth)ht.drawImage(tl,f-_,v-_,_*2,_*2);else if(x&&Yr.naturalWidth){let E=Yr.naturalWidth/3,b=h.kind==="tree"?3:8;ht.drawImage(Yr,b%3*E,Math.floor(b/3)*E,E,E,f-_+1,v-_+1,2*_-2,2*_-2)}else if(er.naturalWidth){let E=er.naturalWidth/4,b=er.naturalHeight/4;ht.drawImage(er,m%4*E,Math.floor(m/4)*b,E,b,f-_+2,v-_+2,_*2-4,_*2-4)}ht.restore(),Mn.push({x:f,y:v,site:h}),x&&Mn.push({x:f,y:d-12,site:h,radius:h.kind==="tree"?34:27})}if(Zr)for(;r.children.length>o;)r.lastChild.remove();s&&Jg(),window.onSites?.(l,un)}var qn=null,sn=null,ds=null,nl="",il=0;function Kg(i,t,e){if(!Zt||!Wt)return;clearTimeout(il),qn=null;let n={...i,name:t};if(e){sn=n,nl="",ds=null,Vu("follow");return}let s=Wt,r=performance.now();qn=n,un=!0,clearTimeout($r);let o=()=>{if(qn!==n||!Zt)return;let a=performance.now()-r;if(a>=3550){Kr();return}let c=a>3100,l=Math.min(1,(c?a-3100:a)/450),h=l*l*(3-2*l),f=c?{x:i.gx,y:i.gy}:s,d=c?cn:{x:i.gx,y:i.gy};Wt={x:f.x+(d.x-f.x)*h,y:f.y+(d.y-f.y)*h,m:Zt.m},je(),il=setTimeout(o,a>=450&&!c?Math.max(1,3100-a):33)};o()}function Jr(){sn=null,ds=null,nl="",Pe("trail").hidden=!0,Be()}function jg(){if(sn)return sn.kind==="camp"?window.currentCamp?.():vn.find(i=>i.id===sn.id)||sn}function Qg(i,t,e){let n=qn||sn;if(!n||!Zt||sn&&(sn.expires&&Date.now()>=sn.expires||["tree","rock"].includes(sn.kind)&&!Xn.some(p=>p.id===sn.id)&&!zi?.some(p=>p.id===sn.id))&&(Jr(),!qn))return;let s=([p,g])=>[(p-Wt.x)*Wt.m,(g-Wt.y)*Wt.m],r=s([n.gx,n.gy]),o=Mn.find(p=>p.site.id===n.id),[a,c]=i(r),l=o?.x??a,h=o?.y??c,f=Sn(n)<=65;if(ht.save(),qn)Pe("place").textContent=n.name+" \xB7 "+Math.round(Sn(n))+" m";else{let p=[Zt.x,Zt.y,Ge?.roads?.length,...[...qe.values()].map(x=>x.layers?x.i+","+x.j:"")].join("/");Sn(n)>12&&p!==nl&&!un&&(nl=p,ds=Oc(Zt,n,qe,Ge));let g=[l,h];if(Sn(n)>12&&ds){let x=ds.path.map(m=>i(s(m)));g=x.find(m=>Math.hypot(m[0]-t/2,m[1]-e*.575)>45)||x.at(-1),ht.lineJoin="round",ht.lineCap="round",ht.beginPath(),x.forEach(([m,u],v)=>ht[v?"lineTo":"moveTo"](m,u));for(let[m,u]of[[9,"#173547"],[5,"#66ffec"],[2,"#f9fff7"]])ht.lineWidth=m,ht.strokeStyle=u,ht.stroke();for(let m of[x[0],x.at(-1)])ht.beginPath(),ht.arc(...m,5,0,Math.PI*2),ht.fillStyle="#fff",ht.fill(),ht.lineWidth=2,ht.strokeStyle="#173547",ht.stroke()}Pe("trail").hidden=!1,Pe("trailTitle").textContent=n.name,Pe("trailNote").textContent=f?"Within reach \xB7 Tap to open":ds?"Trail \xB7 ~"+Math.round(ds.meters)+" m":Math.round(Sn(n))+" m \xB7 Bearing only",Pe("arrow").style.transform="rotate("+Math.atan2(g[0]-t/2,e*.575-g[1])+"rad)",!o&&a>=0&&a<t&&c>0&&c<e&&Mn.push({x:a,y:c,site:n})}let d=qn?33:28;ht.beginPath(),ht.arc(l,h,d,0,Math.PI*2),ht.lineWidth=7,ht.strokeStyle="#3d230b",ht.stroke(),ht.lineWidth=4,ht.strokeStyle="#ffe567",ht.shadowBlur=12,ht.shadowColor="#ffbb33",ht.stroke(),ht.restore()}function je(){let i=be.clientWidth,t=be.clientHeight,e=Math.min(devicePixelRatio,2);if(!i||!t)return;let n=Math.round(i*e),s=Math.round(t*e);if(be.width!==n&&(be.width=n),be.height!==s&&(be.height=s),ht.setTransform(e,0,0,e,0,0),ht.clearRect(0,0,i,t),!Wt){Pe("home").hidden=!0,Pe("place").textContent=ms||"Finding GPS\u2026",vn=[],Mn=[],Hr=[];return}let{roads:r,areas:o,labels:a,roofs:c}=Bg(),l=Math.cos(rn),h=Math.sin(rn),f=([O,N])=>[O*l-N*h,O*h+N*l],d=Math.min(i,t*.72)/112*Bi,p=t*.575,g=0,x=!1;Xn=Xn.filter(O=>Date.now()<O.expires&&Sn(O)<95),Zt&&ps<=25&&!window.trainingStage?.()&&kg();let m=Xn.concat((zi||[]).filter(O=>!O.testBoss||window.bossFor?.(O.id)).map(O=>O.kind==="fish"?Yu(O):O).filter(Boolean).filter(O=>Sn(O)<370));for(let O of m)O.x=(O.gx-Wt.x)*Wt.m,O.y=(O.gy-Wt.y)*Wt.m;let u=window.trainingStage?.();vn=u?[]:qg().concat(m);let v=window.currentCamp?.();!u&&v&&vn.push({...v,x:(v.gx-Wt.x)*Wt.m,y:(v.gy-Wt.y)*Wt.m});let S=O=>x?1:1/(1-Le((O+g)*d*72e-5,-.85,.23)),_=O=>{let[N,U]=f(O);return[i/2+N*d*S(U),p+U*d*(x?1:.71)*S(U)]},E=cn?[(cn.x-Wt.x)*Wt.m,(cn.y-Wt.y)*Wt.m]:[0,0];u&&(vn=Zg(u,E,l,h,d,i,t));let[b,A]=_(E);nx(b,A,d*S(f(E)[1]));function P(O){O.forEach((N,U)=>ht[U?"lineTo":"moveTo"](..._(N)))}let M=ht.createLinearGradient(0,0,i,t);M.addColorStop(0,"#607733"),M.addColorStop(.55,"#a9a850"),M.addColorStop(1,"#667632"),ht.fillStyle=M,ht.fillRect(0,0,i,t);for(let[O,N]of o)ht.beginPath(),O.forEach(P),ht.fillStyle=N,ht.fill("evenodd");ht.lineCap="round",ht.lineJoin="round";for(let[O,N]of[[2.3,"#70522799"],[1,"#ad7948"],[0,"#e5b975"],[-2,"#dbab65"],[-4,"#d5a663"]])for(let[U,z,B]of r)z+O<=0||(ht.beginPath(),P(U),ht.lineWidth=(z+O)*d*.88,ht.strokeStyle=B?"#438b93":N,ht.stroke());ht.globalAlpha=.43,ht.fillStyle=ht.createPattern(Qa,"repeat"),ht.fillRect(0,0,i,t),ht.globalAlpha=1,Hr=[];for(let{lines:O,k:N}of c){let U=O.map(z=>z.map(_));ht.beginPath();for(let z of U)z.forEach(([B,K],$)=>ht[$?"lineTo":"moveTo"](B,K)),ht.closePath();ht.fillStyle=N===2?"#ab947e99":"#f5ddad84",ht.fill("evenodd"),ht.strokeStyle="#765b416b",ht.lineWidth=1.3,ht.stroke(),Hr.push({shapes:U,k:N===2?2:0})}for(let O of vn.filter(N=>N.kind==="inn"&&!N.testBoss)){let[N,U]=_([O.x,O.y]),z=Le(18*d*S(f([O.x,O.y])[1]),56,180);if(!(N<-z||N>i+z||U<0||U>t+z)&&ii.naturalWidth){ht.save(),Math.abs(N-b)<z*.52&&A>U-z*.8&&A<U+z*.4&&(ht.globalAlpha=.42);let B=ii.naturalWidth/2,K=ii.naturalHeight/2;ht.drawImage(ii,B,0,B,K,N-z*.5,U-z*.78,z,z),ht.restore(),Hr.push({x:N,y:U-z*.29,r:z,site:O})}}ps&&Math.abs(b)<i*2&&Math.abs(A)<t*2&&(ht.beginPath(),ht.ellipse(b,A,ps*d,ps*d*(x?1:.71),0,0,Math.PI*2),ht.fillStyle="#14acff25",ht.fill(),ht.strokeStyle="#97eeff",ht.lineWidth=1.5,ht.stroke());let y=tr;tr="";let T=1/0,D=new Map;for(let[O,N]of a)for(let U=1;U<O.length;U++){let z=O[U-1],B=O[U],K=zg(0,0,z,B),$=Math.atan2(B[1]-z[1],B[0]-z[0]),et=Ni===null?0:Math.abs(Math.cos($-Ni*Yn))*4,pt=K+et-(N===y?1.5:0);K<32&&pt<T&&(T=pt,tr=N);let[bt,Bt]=_(z),[It,st]=_(B),ct=It-bt,Tt=st-Bt,Pt=Math.hypot(ct,Tt);if(Pt<10)continue;let vt=Le(((i*.5-bt)*ct+(t*.45-Bt)*Tt)/(Pt*Pt),0,1),Et=bt+vt*ct,rt=Bt+vt*Tt,I=Math.hypot(Et-i/2,rt-t*.45)-Math.min(Pt,100)/4;Et<36||Et>i-36||rt<t*.22||rt>t*.73||Math.hypot(Et-b,rt-A)<26||(!D.has(N)||I<D.get(N).rank)&&D.set(N,{px:Et,py:rt,rank:I,theta:Math.atan2(Tt,ct)})}ht.save(),ht.textAlign="center",ht.textBaseline="middle",ht.font="bold 12px Georgia",ht.fillStyle="#38230e",ht.strokeStyle="#ffeecc",ht.lineWidth=3;let k=[];for(let[O,{px:N,py:U,theta:z}]of[...D].sort((B,K)=>B[1].rank-K[1].rank))k.some(([B,K])=>Math.hypot(N-B,U-K)<88)||k.length>=5||(ht.save(),ht.translate(N,U),ht.rotate(z+(Math.cos(z)<0?Math.PI:0)),ht.strokeText(O,0,0,i*.39),ht.fillText(O,0,0,i*.39),ht.restore(),k.push([N,U]));ht.restore(),Pe("place").textContent=(un?"Scouting \xB7 ":"")+(tr||ms||"Local map"),Pe("place").title=tr,Pe("county").hidden=!Ge,$g(_,i,t,d),ex(b,A,d*S(f(E)[1]),i),Qg(_,i,t)}function Zu(i,t,e){let n=!1;for(let s=0,r=e.length-1;s<e.length;r=s++){let[o,a]=e[s],[c,l]=e[r];a>t!=l>t&&i<(c-o)*(t-a)/(l-a)+o&&(n=!n)}return n}var bn=new Map,Ju=0,ni=!1,Dn=null,Lc=0,$r=0;function Fc(){let[i,t]=[...bn.values()];return t?{x:(i.x+t.x)/2,y:(i.y+t.y)/2,d:Math.hypot(i.x-t.x,i.y-t.y),angle:Math.atan2(t.y-i.y,t.x-i.x)}:{x:i.x,y:i.y,d:0,angle:0}}function zu({x:i,y:t}){let e=Math.min(be.clientWidth,be.clientHeight*.72)/112*Bi,n=i-be.clientWidth/2,r=(t-be.clientHeight*.575)/.71,o=r/(1+72e-5*r),a=Math.abs(o)>0&&o>=-.85/72e-5&&o<=.23/72e-5?o:r*(1-Le(o*72e-5,-.85,.23)),c=n*(1-Le(a*72e-5,-.85,.23)),l=Math.cos(rn),h=Math.sin(rn);return[(c*l+a*h)/e,(-c*h+a*l)/e]}function Be(){Lc||(Lc=requestAnimationFrame(i=>{Lc=0;let t=Dg(i);je(),t&&Be()}))}function Nc(){if(!Wt)return;let i=Math.atan(Math.sinh(Math.PI*(1-2*Wt.y/hn)))/Yn,t=(Wt.x/hn-.5)*360;Gu(i,t,ps,Ni,!0)}function tx(i,t){let e=Wt.x+(i[0]-t[0])/Wt.m,n=Wt.y+(i[1]-t[1])/Wt.m;Number.isFinite(e+n)&&(un=!0,Wt={x:Le(e,0,hn-1e-5),y:Le(n,28,hn-28),m:Wt.m},clearTimeout($r),$r=setTimeout(Nc,260),Be())}function $u(i){let t=be.getBoundingClientRect();return{x:i.clientX-t.left,y:i.clientY-t.top}}be.onpointerdown=i=>{if(window.trainingStage?.()){ni=!1;return}if(qn){Kr(),ni=!0;return}if(!(!Wt||bn.size>=2)){bn.size||(ni=!1,Ju=performance.now());try{be.setPointerCapture(i.pointerId)}catch{}bn.set(i.pointerId,$u(i)),Dn=Fc(),bn.size===2&&(ni=!0)}};be.onpointermove=i=>{if(!Wt||!bn.has(i.pointerId))return;bn.set(i.pointerId,$u(i));let t=Fc();if(!ni&&Math.hypot(t.x-Dn.x,t.y-Dn.y)<4)return;if(bn.size===1&&performance.now()-Ju>340&&!ni&&(Qe="scout"),bn.size===1&&Qe!=="scout"){let n=t.x-Dn.x;if(!ni&&Math.abs(n)<4)return;ni=!0,Qe="turn",rn+=n*Math.PI*2/be.clientWidth,Dn=t,Be();return}ni=!0;let e=zu(Dn);if(t.d>5&&Dn.d>5){let n=Math.atan2(Math.sin(t.angle-Dn.angle),Math.cos(t.angle-Dn.angle));Math.abs(n)>5e-4&&Qe!=="scout"&&(Qe="turn"),rn+=n,Bi=Le(Bi*t.d/Dn.d,.95,12)}bn.size===2&&!un?Be():tx(e,zu(t)),Dn=t};be.onpointerup=be.onpointercancel=be.onlostpointercapture=i=>{bn.delete(i.pointerId)&&bn.size&&(Dn=Fc())};be.onwheel=i=>{window.trainingStage?.()||Wt&&(i.preventDefault(),i.shiftKey?(Qe!=="scout"&&(Qe="turn"),rn+=Math.sign(i.deltaY)*Math.PI/10):Bi=Le(Bi*Math.exp(-i.deltaY*.0015),.95,12),Be())};function Kr(){qn=null,clearTimeout(il),Zt&&(clearTimeout($r),un=!1,Qe==="scout"&&(Qe="turn"),Wt=cn,sl(),je(),Nc())}function ex(i,t,e,n){let s=Pe("mentor");if(!s?.style?.setProperty)return;let r=Le(e*9,42,156),o=Le(e*9.7,28,204),a=Math.max(42,.48*(o+r)+8),c=[[-a,0],[a,0],[-a*.83,r*.65],[a*.83,r*.65]],l=([d,p])=>i+d>r*.4&&i+d<n-r*.4&&!Mn.some(g=>Math.hypot(g.x-i-d,g.y-t-p+r*.37)<(g.radius||22)+r*.35),[h,f]=c.find(l)||c[0];s.style.setProperty("--guideX",o*.5+h+"px"),s.style.setProperty("--guideY",o*.8+f+"px"),s.style.setProperty("--guideSize",r+"px"),s.dataset.side=h<0?"1":"-1"}function nx(i,t,e){let n=Pe("player");if(!n.style)return;n.style.left=i+"px",n.style.top=t+"px",n.style.width=Le(e*9.7,28,204)+"px",n.hidden=i<-32||t<-32||i>be.clientWidth+32||t>be.clientHeight+64,Zr?.turn(rn+nr*Yn),Pe("needle").style.transform="rotate("+rn+"rad)",Pe("home").hidden=!un&&Qe==="follow";let s=(Math.round(-rn/Yn)%360+360)%360;Pe("compass").title=["N","NE","E","SE","S","SW","W","NW"][Math.round(s/45)%8]+" "+s+"\xB0",be.parentElement.classList.toggle("scouting",un)}be.onclick=i=>{if(ni)return;let t=Mn.slice().reverse().find(n=>Math.hypot(i.offsetX-n.x,i.offsetY-n.y)<(n.radius||27));if(window.trainingStage?.()){t?.site.training&&window.trainAt(t.site.kind==="enemy"?"fight":t.site.kind);return}if(t?.site.kind==="enemy")return window.battle();if(t)return window.visitSite?.(t.site);let e=Hr.slice().reverse().find(({x:n,y:s,r,shapes:o})=>o?o.reduce((a,c)=>a!==Zu(i.offsetX,i.offsetY,c),!1):Math.hypot(i.offsetX-n,i.offsetY-s)<r*.48);if(e?.site)return window.visitSite(e.site);e&&window.inspectSite(e.k)};window.realm={locate:Gu,home:Kr,mark:Kg,stopTrack:Jr,targetHere:jg,drainFishingSpot:Xg,findResource:Hg,accessible:qu,collect:Gg,model:!!Zr,stride(){Zr?.stride()},rotate:Ug,cameraMode:Vu,campSpot(){if(!Zt)return null;let i=t=>Math.round(t*256)/256;return{gx:i(Zt.x),gy:i(Zt.y)}},foe(i,t,e){(el!==i||t!==Dc||Uc!==e)&&(Uc=e,Dc=t,el=i,_i=null,Be())},range:Sn,portalSites:Yg,sites:()=>vn.slice(),repaint:Be,details(){return Ge?[Ge.roofs?"County buildings":"Regional buildings",Ge.roads?"County streets":"OpenStreetMap streets"].join(" \xB7 "):"Regional map"},retry(){Ge=null,ja=0,Nc()},clear(i="GPS paused",t=!1){qn=null,clearTimeout(il),t||Jr(),Qs++,clearTimeout($r),Zt=null,ku(t||i!=="GPS paused"),_i=null,xi=null,un=!1,Qe==="scout"&&(Qe="turn"),bn.clear(),Ge=null,qe.clear(),Wt=null,ms=i,tr="",ja=0,je()},zoom(i){Bi=Le(Bi*i,.95,12),je()}};ii.onload=je;ii.src="realm.webp";window.addEventListener("resize",Be);window.visualViewport?.addEventListener("resize",Be);typeof ResizeObserver<"u"&&new ResizeObserver(Be).observe(be);je();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
/*
three/LICENSE
The MIT License

Copyright © 2010-2025 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.

@mapbox/point-geometry/LICENSE
Copyright (c) 2024, Mapbox

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.

@mapbox/vector-tile/LICENSE.txt
Copyright (c) 2024, Mapbox

All rights reserved.

Redistribution and use in source and binary forms, with or without modification,
are permitted provided that the following conditions are met:

    * Redistributions of source code must retain the above copyright notice,
      this list of conditions and the following disclaimer.
    * Redistributions in binary form must reproduce the above copyright notice,
      this list of conditions and the following disclaimer in the documentation
      and/or other materials provided with the distribution.
    * Neither the name of Mapbox nor the names of its contributors
      may be used to endorse or promote products derived from this software
      without specific prior written permission.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS
"AS IS" AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT
LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR
A PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT OWNER OR
CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL,
EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO,
PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR
PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF
LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING
NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS
SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.

pbf/LICENSE
Copyright (c) 2026, Mapbox
All rights reserved.

Redistribution and use in source and binary forms, with or without
modification, are permitted provided that the following conditions are met:

* Redistributions of source code must retain the above copyright notice, this
  list of conditions and the following disclaimer.

* Redistributions in binary form must reproduce the above copyright notice,
  this list of conditions and the following disclaimer in the documentation
  and/or other materials provided with the distribution.

* Neither the name of pbf nor the names of its
  contributors may be used to endorse or promote products derived from
  this software without specific prior written permission.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE
DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE
FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL
DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR
SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER
CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY,
OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE
OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.

*/
