import * as T from 'three';
const {sin,cos,sqrt,max,min,abs,PI,pow}=Math,cl=(v,a=0,b=1)=>min(b,max(a,v)),mix=(a,b,t)=>a+(b-a)*t,sm=(a,b,v)=>{const t=cl((v-a)/(b-a));return t*t*(3-2*t)};
const L=2.21,RX=[1.36,-1.30],RR=.312,ARC=.375,SILL=.215;
// curva por puntos, con suavizado monótono sencillo
const curva=P=>x=>{if(x<=P[0][0])return P[0][1];for(let i=1;i<P.length;i++)if(x<=P[i][0]){const t=(x-P[i-1][0])/(P[i][0]-P[i-1][0]);return mix(P[i-1][1],P[i][1],t*t*(3-2*t)*.35+t*.65)}return P.at(-1)[1]};
const techo=curva([[-2.21,.80],[-2.12,.875],[-1.95,.905],[-1.35,.935],[-.6,.93],[.7,.915],[1.2,.875],[1.8,.80],[2.08,.745],[2.21,.70]]);
const ancho=x=>{const a=abs(x);let w=.842-.045*pow(cl((a-.6)/1.6),2);const r=.13,e=L-a;if(e<r)w-=r-sqrt(max(0,r*r-(r-e)*(r-e)));return w};
const bajo=x=>{let y=SILL+.05*sm(1.75,2.21,x)+.07*sm(1.7,2.21,-x);for(const c of RX){const d=abs(x-c);if(d<ARC)y=max(y,RR-.005+sqrt(ARC*ARC-d*d))}return y};
// media anchura del costado a cada altura: hombro marcado y panza suave
const lado=(x,y)=>ancho(x)*(1-.05*pow(cl((.52-y)/.4),2)-.045*pow(cl((y-.62)/.32),2));
export function crearCoche(){
 const G=new T.Group(),cuerpo=new T.Group();G.add(cuerpo);
 const pintura=new T.MeshPhysicalMaterial({color:'#59616b',metalness:.42,roughness:.36,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:1.2,side:2});
 const goma=new T.MeshStandardMaterial({color:'#17191c',roughness:.75,side:2}),plas=new T.MeshStandardMaterial({color:'#2b2f34',roughness:.5,metalness:.1,side:2}),cromo=new T.MeshPhysicalMaterial({color:'#f2f4f6',metalness:1,roughness:.12,side:2}),negro=new T.MeshStandardMaterial({color:'#08090a',roughness:.9,side:2});
 const vidrio=new T.MeshPhysicalMaterial({color:'#0e1518',metalness:.2,roughness:.04,clearcoat:1,transparent:true,opacity:.8,side:2,envMapIntensity:1.6});
 const M=(g,m,x=0,y=0,z=0,p=cuerpo)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);p.add(o);return o};
 const malla=(nu,nv,f)=>{const g=new T.BufferGeometry(),p=[],I=[];for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++)p.push(...f(i/nu,j/nv));for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const a=i*(nv+1)+j,b=a+nv+1;I.push(a,b,a+1,b,b+1,a+1)}g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(I);g.computeVertexNormals();return g};
 // --- carrocería inferior: estaciones a lo largo, sección de lado a lado
 const est=[];for(let i=0;i<=300;i++)est.push(-L+2*L*i/300);for(const c of RX)for(const s of[-1,1])est.push(c+s*(ARC-.0005),c+s*(ARC+.0005));for(let i=1;i<10;i++)for(const s of[-1,1])est.push(s*(L-.13*(1-cos(i/10*PI/2))));est.sort((a,b)=>a-b);
 const NJ=50,sec=(x,j)=>{const b=bajo(x),t=techo(x),r=.05,ys=t-r;if(j<=20){const y=mix(b,ys,j/20);return[y,lado(x,y)]}
  const w=lado(x,ys);if(j<=26){const a=(j-20)/6*PI/2;return[ys+r*sin(a),w-r*(1-cos(a))]}const q=(j-26)/(NJ-26);return[t+.022*(1-pow(1-q,2)),(w-r)*(1-q)]};
 for(const s of[-1,1]){const g=malla(est.length-1,NJ,(u,v)=>{const x=est[Math.round(u*(est.length-1))],[y,z]=sec(x,Math.round(v*NJ));return[x,y,z*s]});if(s>0)g.index.array.reverse(),g.computeVertexNormals();M(g,pintura)}
 for(const s of[-1,1])M(malla(1,NJ,(u,v)=>{const[y,z]=sec(s*L,Math.round(v*NJ));return[s*L,y,z*(u*2-1)]}),pintura);
 M(new T.BoxGeometry(3.9,.12,1.3),negro,0,.27,0);for(const c of RX){M(malla(40,1,(u,v)=>[c+cos(u*PI)*(ARC+.006),RR-.02+sin(u*PI)*(ARC+.006),(v*2-1)*.8]),negro);for(const s of[-1,1]){const h=M(new T.CircleGeometry(ARC+.02,40,0,PI),negro,c,RR-.12,s*.6);h.scale.y=1.3}}
 // --- habitáculo: planta de esquinas redondas que se estrecha al subir
 const Y0=.915,Y1=1.385,xf=t=>mix(.80,.17,pow(t,.96)),xr=t=>mix(-1.42,-.86,pow(t,.9)),wz=t=>mix(.742,.575,pow(t,1.12));
 const pl=(u,xa,xb,w,r)=>{const lx=xa-xb-2*r,lz=2*w-2*r,q=PI*r/2,per=2*lx+2*lz+4*q;let d=(u%1)*per;const cx=(xa+xb)/2;
  const seg=[[lz,0],[q,1],[lx,2],[q,3],[lz,4],[q,5],[lx,6],[q,7]];for(const[l,k]of seg){if(d<=l){const f=d/l;const a=f*PI/2;switch(k){case 0:return[xa,-w+r+lz*f];case 1:return[xa-r+r*cos(a),w-r+r*sin(a)];case 2:return[xa-r-lx*f,w];case 3:return[xb+r-r*sin(a),w-r+r*cos(a)];case 4:return[xb,w-r-lz*f];case 5:return[xb+r-r*cos(a),-w+r-r*sin(a)];case 6:return[xb+r+lx*f,-w];case 7:return[xa-r+r*sin(a),-w+r-r*cos(a)]}}d-=l}return[xa,-w+r]};
 const cab=malla(240,34,(u,v)=>{const j=v*34;let t,y,enc=0;if(j<=22){t=j/22*.93;y=mix(Y0,Y1,t)}else if(j<=28){const a=(j-22)/6*PI/2;t=.93+.05*sin(a);y=mix(Y0,Y1,.93)+(Y1-Y0)*.07*sin(a)*1.0;enc=.05*(1-cos(a))}else{const q=(j-28)/6;t=.98;y=Y1+.022*(1-pow(1-q,2));enc=.05+q*.53}
  const xa=xf(t)-enc*(j>28?.85:1),xb=xr(t)+enc*(j>28?.85:1),w=max(.002,wz(t)-enc);const r=min(.07,w*.98,(xa-xb)/2*.9);const[x,z]=pl(u,xa,xb,w,r);const bom=j>28?1:1+.0;return[x+(x>-.3?1:-1)*0,y,z*bom]});M(cab,pintura);
 // --- cristales sobre la superficie del habitáculo
 const cr=(f,off,m)=>M(malla(18,12,(u,v)=>f(u,v,off)),m);
 const frente=(s,ha,t0,t1)=>(u,v,o)=>{const g=o>.004?0:.018,t=mix(t0-g*.8,t1+g*.8,v),z=(u*2-1)*(wz(t)-ha+g);const b=.028*(1-pow(z/wz(t),2));return[(s>0?xf(t)+b+o:xr(t)-b*.8-o),mix(Y0,Y1,t)+o*.5,z]};
 for(const[s,ha,a,b]of[[1,.085,.06,.9],[-1,.10,.1,.88]]){const f=frente(s,ha,a,b);cr(f,.004,goma);cr(f,.0075,vidrio)}
 const lat=(s,A,B,C,D,t0=.075,t1=.86)=>(u,v,o)=>{const g=o>.004?0:.013,t=mix(t0-g,t1+g,v),x=mix(mix(A,B,v)+g,mix(C,D,v)-g,u);return[x,mix(Y0,Y1,t),s*(wz(t)+o)]};
 for(const s of[-1,1]){for(const v of[[.60,.11,-.16,-.16],[-.225,-.225,-.86,-.70],[-.905,-.745,-1.13,-.79]]){const f=lat(s,...v);cr(f,.003,goma);cr(f,.006,vidrio)}
  // retrovisor, tirador, moldura, juntas de puerta
  const re=M(new T.BoxGeometry(.13,.115,.17,4,4,4),plas,.60,.985,s*.835);re.geometry.translate(0,0,0);re.rotation.y=s*.18;M(new T.PlaneGeometry(.145,.09),cromo,.533,.985,s*.835).rotation.y=-PI/2+s*.18;
  for(const x of[-.10,-.98]){M(new T.BoxGeometry(.17,.028,.03),plas,x,.755,s*(lado(x,.755)+.012));}
  const tira=(x0,x1,y0,y1,o,m,n=30)=>M(malla(n,3,(u,v)=>{const x=mix(x0,x1,u),y=mix(y0,y1,v);return[x,y,s*(lado(x,y)+o*(v===0||v===1?.1:1))]}),m);
  tira(-.90,.955,.475,.535,.02,plas);tira(-2.10,-1.70,.475,.535,.02,plas,10);tira(1.75,2.10,.475,.535,.02,plas,10);
  tira(-.90,.955,.527,.535,.022,cromo);tira(-.915,.97,SILL,.30,.006,plas);
  const junta=P=>{const pt=[];for(let i=1;i<P.length;i++)for(let k=0;k<12;k++){const x=mix(P[i-1][0],P[i][0],k/12),y=mix(P[i-1][1],P[i][1],k/12);pt.push(new T.Vector3(x,y,s*(lado(x,y)+.0005)))}M(new T.TubeGeometry(new T.CatmullRomCurve3(pt),pt.length*2,.0042,5),negro)};
  junta([[.80,.905],[.83,.60],[.80,.31]]);junta([[-.19,.905],[-.19,.31]]);junta([[-1.12,.905],[-1.06,.76],[-.93,.62],[-.90,.31]]);junta([[.80,.31],[-.90,.31]]);junta([[1.05,.86],[1.9,.765]].map(p=>[p[0],p[1]-.03]));
  // aletas marcadas
  for(const c of RX){const pt=[];for(let i=0;i<=40;i++){const a=mix(.02,PI-.02,i/40),x=c+cos(a)*(ARC+.004),y=RR+sin(a)*(ARC+.004);pt.push(new T.Vector3(x,y,s*(lado(x,y)+.002)))}M(new T.TubeGeometry(new T.CatmullRomCurve3(pt),70,.013,8),pintura)}
 }
 // --- paragolpes: una U que abraza la esquina
 const bump=(s,y,h,g,m,sal,fin)=>{const pt=[];for(let i=0;i<=20;i++)pt.push([mix(fin,L-.13,i/20),1]);const N=[];const E=sal;for(const[x]of pt)N.push([x,ancho(x)*.985+E*.6]);for(let i=1;i<=12;i++){const a=i/12*PI/2;N.push([L-.13+(.13+E)*sin(a),ancho(L-.13)*.985-.13+(.13+E*.6)*cos(a)])}const mitad=N.map(p=>[...p]);const todo=[...mitad,...mitad.map(([x,z])=>[x,-z]).reverse()];
  // comba del frente
  return M(malla(todo.length-1,14,(u,v)=>{const[x,z]=todo[Math.round(u*(todo.length-1))],a=v*2*PI,e=.35;const px=Math.sign(cos(a))*pow(abs(cos(a)),e)*g,py=Math.sign(sin(a))*pow(abs(sin(a)),e)*h/2;const fr=sm(L-.13,L+E,x);return[s*(x+px*fr+.03*fr*(1-pow(z/.8,2))),y+py,z+px*(1-fr)*Math.sign(z)]}),m)};
 for(const s of[1,-1]){bump(s,.445,.20,.05,plas,.055,1.80);bump(s,.505,.022,.054,cromo,.055,1.80);bump(s,.30,.13,.03,plas,.02,1.82)}
 // --- morro: parrilla ancha de lamas y faros rectangulares
 const caja=(w,h,d,r=.02)=>{const q=new T.Shape(),a=w/2-r,b=h/2-r;q.absarc(a,b,r,0,PI/2);q.absarc(-a,b,r,PI/2,PI);q.absarc(-a,-b,r,PI,1.5*PI);q.absarc(a,-b,r,1.5*PI,2*PI);const g=new T.ExtrudeGeometry(q,{depth:d,bevelSize:.006,bevelThickness:.006,bevelSegments:3,curveSegments:8});g.rotateY(PI/2);return g};
 M(caja(.74,.165,.02,.018),cromo,L-.012,.632,0);M(caja(.70,.13,.02,.01),negro,L+.004,.632,0);for(let i=0;i<5;i++)M(new T.BoxGeometry(.014,.007,.69),cromo,L+.026,.584+i*.024,0);
 const faroM=new T.MeshPhysicalMaterial({color:'#dfe7ec',metalness:.1,roughness:.12,clearcoat:1,emissive:'#fff3cf',emissiveIntensity:0}),ambar=new T.MeshPhysicalMaterial({side:2,color:'#f08a1c',roughness:.25,clearcoat:1,emissive:'#ff7a00',emissiveIntensity:.05}),rojo=new T.MeshPhysicalMaterial({color:'#b3120f',roughness:.2,clearcoat:1,emissive:'#ff1208',emissiveIntensity:.12}),blanco=new T.MeshPhysicalMaterial({color:'#e9ecee',roughness:.2,clearcoat:1});
 for(const s of[-1,1]){M(caja(.285,.16,.02,.018),plas,L-.014,.632,s*.535);M(caja(.262,.138,.018,.012),faroM,L+.002,.632,s*.535);for(const d of[-.066,.066]){const o=M(new T.TorusGeometry(.052,.006,8,32),cromo,L+.027,.632,s*(.535+d));o.rotation.y=PI/2}
  const pi=M(malla(10,2,(u,v)=>{const a=u*PI/2*.92;return[L-.13+.137*sin(PI/2-a),.565+v*.135,s*(ancho(L-.13)-.13+.137*cos(PI/2-a)-.004)]}),ambar);
  M(caja(.40,.165,.02,.015),plas,-L-.02,.70,s*.535);const R0=.535;M(caja(.17,.145,.02,.008),rojo,-L-.028,.70,s*(R0+.105));M(caja(.10,.145,.02,.008),ambar,-L-.028,.70,s*(R0-.035));M(caja(.085,.145,.02,.008),blanco,-L-.028,.70,s*(R0-.135));for(let i=0;i<4;i++)M(new T.BoxGeometry(.008,.006,.38),negro,-L-.034,.648+i*.034,s*R0);
  M(new T.CylinderGeometry(.022,.022,.12,18),cromo,-L-.02,.245,-.45).rotation.z=PI/2}
 // matrícula propia
 const cv=document.createElement('canvas');cv.width=512;cv.height=112;const x=cv.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,512,112);x.fillStyle='#1a7f37';x.fillRect(0,0,52,112);x.fillStyle='#111';x.font='700 78px "JetBrains Mono",monospace';x.textAlign='center';x.fillText('MartXXeL',282,83);const tp=new T.CanvasTexture(cv);tp.colorSpace=T.SRGBColorSpace;tp.anisotropy=8;const mat=new T.MeshStandardMaterial({map:tp,roughness:.5});
 const p1=M(new T.PlaneGeometry(.5,.11),mat,L+.142,.445,0);p1.rotation.y=PI/2;const p2=M(new T.PlaneGeometry(.5,.11),mat,-L-.045,.70,0);p2.rotation.y=-PI/2;
 // juntas de capó y maletero, limpias, antena
 const enc=(x,z)=>techo(x)+.022*(1-pow(cl(abs(z)/(lado(x,techo(x)-.05)-.05)),2))+.0022;const lin=P=>{const q=[];for(let i=1;i<P.length;i++)for(let k=0;k<14;k++){const a=mix(P[i-1][0],P[i][0],k/14),z=mix(P[i-1][1],P[i][1],k/14);q.push(new T.Vector3(a,enc(a,z),z))}M(new T.TubeGeometry(new T.CatmullRomCurve3(q),q.length*2,.004,5),negro)};
 for(const s of[-1,1]){lin([[.90,s*.70],[1.4,s*.70],[1.8,s*.68],[2.17,s*.64]]);lin([[-1.50,s*.68],[-1.8,s*.68],[-2.15,s*.65]]);lin([[1.0,s*.26],[1.5,s*.245],[2.17,s*.23]])}
 for(const s of[-.12,.42]){const g=new T.TubeGeometry(new T.LineCurve3(new T.Vector3(.835,.945,s),new T.Vector3(.70,1.03,s-.42)),2,.006,5);M(g,goma)}
 M(new T.CylinderGeometry(.002,.003,.5,6),cromo,-1.72,1.16,.6).rotation.z=.12;
 // interior
 const cuero=new T.MeshStandardMaterial({color:'#4a3b30',roughness:.8});for(const[a,z]of[[-.1,.36],[-.1,-.36]]){M(new T.BoxGeometry(.5,.14,.48),cuero,a+.1,.66,z);const r=M(new T.BoxGeometry(.13,.62,.47),cuero,a-.2,.93,z);r.rotation.z=.2;M(new T.BoxGeometry(.09,.15,.25),cuero,a-.29,1.27,z).rotation.z=.2}M(new T.BoxGeometry(.5,.14,1.2),cuero,-.75,.68,0);M(new T.BoxGeometry(.13,.5,1.2),cuero,-1.0,.92,0).rotation.z=.25;M(new T.BoxGeometry(.3,.14,1.36),plas,.62,.90,0);const vo=M(new T.TorusGeometry(.18,.014,10,40),goma,.36,.96,.36);vo.rotation.set(0,PI/2,0);vo.rotation.x=0;
 // --- ruedas
 const ruedas=[];const perf=[[.17,-.09],[.27,-.10],[.302,-.092],[RR,-.07],[RR,.07],[.302,.092],[.27,.10],[.19,.095],[.185,.06]].map(p=>new T.Vector2(...p));const neu=new T.LatheGeometry(perf,56);const lla=new T.LatheGeometry([[0,.062],[.045,.064],[.055,.05],[.13,.058],[.165,.062],[.178,.09],[.192,.094],[.196,.07]].map(p=>new T.Vector2(...p)),56);const alu=new T.MeshPhysicalMaterial({color:'#c9ced4',metalness:.9,roughness:.3,clearcoat:.4,side:2});
 for(const c of RX)for(const s of[-1,1]){const w=new T.Group();w.position.set(c,RR,s*.735);const q=new T.Group();q.rotation.x=s*PI/2;w.add(q);M(neu,goma,0,0,0,q);M(lla,alu,0,0,0,q);for(let i=0;i<15;i++){const a=i*PI*2/15;const o=M(new T.CylinderGeometry(.0125,.0125,.012,14),negro,cos(a)*.142,.058,sin(a)*.142,q)}for(let i=0;i<5;i++){const a=i*PI*2/5;M(new T.CylinderGeometry(.008,.008,.02,6),cromo,cos(a)*.075,.062,sin(a)*.075,q)}M(new T.CylinderGeometry(.028,.03,.014,24),cromo,0,.068,0,q);cuerpo.add(w);ruedas.push(w)}
 Object.entries({pintura,goma,plas,cromo,negro,vidrio,alu,faro:faroM,ambar,rojo,blanco}).forEach(([n,m])=>{m.name=n});mat.name='blanco';cuero.name='plas';
 // sombra en el suelo
 const cs=document.createElement('canvas');cs.width=512;cs.height=256;const k=cs.getContext('2d');k.filter='blur(16px)';k.fillStyle='rgba(20,26,34,.62)';k.fillRect(62,72,388,112);k.filter='blur(7px)';k.fillStyle='rgba(10,12,16,.5)';for(const a of[118,358])for(const b of[62,158])k.fillRect(a,b,52,34);const so=new T.Mesh(new T.PlaneGeometry(5.9,2.95),new T.MeshBasicMaterial({map:new T.CanvasTexture(cs),transparent:true,depthWrite:false}));so.rotation.x=-PI/2;so.position.y=.002;G.add(so);
 cuerpo.traverse(o=>{if(o.isMesh)o.castShadow=o.receiveShadow=false});
 return{grupo:G,cuerpo,ruedas,pintura,faros:v=>{faroM.emissiveIntensity=v*2.4;rojo.emissiveIntensity=.12+v*.9},sombra:so}}
