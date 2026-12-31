import * as T from 'three';
export const LIGAS=['HIERRO','BRONCE','PLATA','ORO','PLATINO','ESMERALDA','DIAMANTE','MAESTRO','GRAN_MAESTRO','ASPIRANTE'];
const C={ // metal, campo claro, campo oscuro, cinta, ribete, gema
 HIERRO:['#7d838c','#4a4f57','#15171a','#3b3027','#9aa1aa','#ff7a2a',.55],
 BRONCE:['#c07a45','#8a3d22','#32110a','#6d2018','#e0a066','#ffb067',.34],
 PLATA:['#d5dbe3','#3f6f96','#0f2436','#1f4260','#eef3f8','#a9d4ff',.2],
 ORO:['#ffae24','#a32a1c','#3d0a08','#8a1f15','#ffd06a','#e5251d',.2],
 PLATINO:['#a9e6e0','#1c7f7a','#06302f','#0f4a50','#d9fffb','#5fe8dc',.16],
 ESMERALDA:['#ffb540','#0c7a45','#022816','#08492a','#fff0b0','#12d472',.18],
 DIAMANTE:['#c9ddff','#2a5fc4','#081a44','#122f74','#ffffff','#8ec4ff',.12],
 MAESTRO:['#ffad48','#6f2ba3','#1d0630','#3f1361','#ffe9b8','#b45cff',.18],
 GRAN_MAESTRO:['#ff9a30','#9c1710','#250303','#5c0b07','#ffe0a0','#ff2f1f',.17],
 ASPIRANTE:['#ffba3c','#1477c9','#04203f','#0a3f78','#fff6d0','#38b6ff',.12]};
export const colores=C;
const escudo=(w,h,cy=0)=>{const s=new T.Shape();s.moveTo(-w/2,cy+h*.4);s.quadraticCurveTo(-w*.25,cy+h*.43,0,cy+h*.52);s.quadraticCurveTo(w*.25,cy+h*.43,w/2,cy+h*.4);s.lineTo(w/2,cy-h*.04);s.quadraticCurveTo(w*.47,cy-h*.36,0,cy-h*.52);s.quadraticCurveTo(-w*.47,cy-h*.36,-w/2,cy-h*.04);s.closePath();return s};
const ext=(s,d,b=.03,seg=4,curve=24)=>new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:b>0,bevelSize:b,bevelThickness:b,bevelSegments:seg,curveSegments:curve,bevelOffset:-b});
const lathe=(p,n=48)=>new T.LatheGeometry(p.map(a=>new T.Vector2(a[0],a[1])),n);
const suave=(p,n=60)=>new T.SplineCurve(p.map(a=>new T.Vector2(a[0],a[1]))).getPoints(n).map(v=>[Math.max(0,v.x),v.y]);
export function crearEmblema(liga,{cinta=true}={}){
 const n=LIGAS.indexOf(liga),[cm,ca,co,cc,cr,cg,ru]=C[liga],G=new T.Group();
 const metal=new T.MeshPhysicalMaterial({color:cm,metalness:1,roughness:ru,clearcoat:n>2?.5:.1,clearcoatRoughness:.2,envMapIntensity:1.25});
 const rib=new T.MeshPhysicalMaterial({color:cr,metalness:1,roughness:Math.max(.1,ru*.7),envMapIntensity:1.4});
 const osc=new T.MeshStandardMaterial({color:new T.Color(cm).multiplyScalar(.35),metalness:1,roughness:.5});
 const gema=c=>new T.MeshPhysicalMaterial({color:c,metalness:.72,roughness:.06,clearcoat:.6,clearcoatRoughness:0,flatShading:true,envMapIntensity:2.2,emissive:c,emissiveIntensity:.3});
 const add=(g,m,x=0,y=0,z=0,p=G)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o};
 const W=2,H=2.36;
 // --- campo esmaltado, con luz pintada y un estampado grabado
 const cv=document.createElement('canvas');cv.width=cv.height=1024;const x=cv.getContext('2d');
 let g=x.createRadialGradient(440,360,40,512,512,640);g.addColorStop(0,ca);g.addColorStop(1,co);x.fillStyle=g;x.fillRect(0,0,1024,1024);
 x.translate(512,500);x.strokeStyle=cr;x.globalAlpha=.16;x.lineWidth=2;for(let i=0;i<72;i++){x.save();x.rotate(i*Math.PI/36);x.beginPath();x.moveTo(150,0);x.bezierCurveTo(300,70,420,-70,760,0);x.stroke();x.restore()}
 const tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;tx.repeat.set(1/2.4,1/2.4);tx.offset.set(.5,.5);tx.anisotropy=8;
 add(ext(escudo(W*.86,H*.87),.1,0),new T.MeshPhysicalMaterial({map:tx,metalness:.35,roughness:.3,clearcoat:1,clearcoatRoughness:.08}),0,0,0);
 // --- marco en dos molduras
 const aro=(a,b,d,bev,m,z)=>{const s=escudo(W*a,H*a);s.holes.push(escudo(W*b,H*b));return add(ext(s,d,bev,6,32),m,0,0,z)};
 aro(1,.8,.1,.092,metal,.0);aro(.835,.785,.2,.022,rib,.05);if(n>2)aro(1.035,.985,.1,.022,rib,-.03);
 add(ext(escudo(W*.98,H*.98),.05,.02),osc,0,0,-.09);
 // remaches o piedras del marco
 const rem=[[-.445,.35],[.445,.35],[-.455,.02],[.455,.02],[-.33,-.27],[.33,-.27]];
 for(const [a,b] of rem){if(n<2)add(new T.SphereGeometry(.05,20,14),rib,a*W,b*H,.2).scale.z=.7;
  else if(n>3){const p=add(new T.OctahedronGeometry(.062,0),gema(cg),a*W,b*H,.215);p.scale.set(.8,1.15,.6);add(new T.TorusGeometry(.066,.014,8,24),rib,a*W,b*H,.2)}}
 // --- palos de la baraja, de bulto
 const P={
  oros(r,m=metal,r2=rib,gem){const q=new T.Group();add(lathe(suave([[0,-.09],[r*.8,-.09],[r,-.03],[r,.03],[r*.82,.09],[r*.72,.06],[0,.06]],80),72),m,0,0,0,q).rotation.x=Math.PI/2;
   add(new T.TorusGeometry(r*.93,.035,10,72),r2,0,0,.05,q);for(let i=0;i<40;i++){const a=i*Math.PI/20;add(new T.SphereGeometry(.018,8,6),r2,Math.cos(a)*r*.84,Math.sin(a)*r*.84,.085,q)}
   for(let i=0;i<8;i++){const s=new T.Shape();s.moveTo(0,r*.17);s.quadraticCurveTo(r*.2,r*.42,0,r*.72);s.quadraticCurveTo(-r*.2,r*.42,0,r*.17);const f=add(ext(s,.03,.025),i%2?m:r2,0,0,.07,q);f.rotation.z=i*Math.PI/4}
   if(gem){const p=add(brillante(r*.3),gema(gem),0,0,.13,q);p.rotation.x=Math.PI/2}else add(new T.SphereGeometry(r*.17,32,20),r2,0,0,.08,q).scale.z=.6;return q},
  copas(s,m=metal,r2=rib,gem='#c8201a'){const q=new T.Group();add(lathe(suave([[0,-.5],[.3,-.5],[.31,-.46],[.2,-.42],[.07,-.33],[.055,-.22],[.1,-.17],[.055,-.12],[.09,-.05],[.27,.06],[.35,.24],[.345,.44],[.375,.5],[.35,.5],[.31,.44],[.31,.26],[.2,.1],[0,.06]],110),64),m,0,0,0,q);
   for(const [y,r,t] of [[.4,.352,.018],[.2,.338,.014],[-.17,.1,.025],[-.47,.3,.016]])add(new T.TorusGeometry(r,t,10,64),r2,0,y,0,q).rotation.x=Math.PI/2;
   for(let i=0;i<8;i++){const a=i*Math.PI/4+.39;const o=add(new T.OctahedronGeometry(.05),gema(gem),Math.cos(a)*.35,.3,Math.sin(a)*.35,q);o.scale.set(.9,1.2,.9)}
   for(const l of [-1,1]){const c=new T.CatmullRomCurve3([[.33,.36],[.52,.38],[.55,.2],[.42,.06],[.26,.08]].map(p=>new T.Vector3(l*p[0],p[1],0)));add(new T.TubeGeometry(c,40,.026,10),r2,0,0,0,q)}q.scale.setScalar(s);q.rotation.x=.16;return q},
  espadas(s,m=metal,r2=rib,gem){const q=new T.Group();const sh=new T.Shape();sh.moveTo(-.07,-.16);sh.lineTo(-.06,.6);sh.lineTo(0,.78);sh.lineTo(.06,.6);sh.lineTo(.07,-.16);
   const bl=new T.CylinderGeometry(.062,.078,.8,4,1);bl.rotateY(Math.PI/4);bl.scale(1.25,1,.5);const acero=new T.MeshPhysicalMaterial({color:'#ffffff',metalness:1,roughness:.2,flatShading:true,envMapIntensity:1.5});
   add(bl,acero,0,.26,0,q);const pt=new T.ConeGeometry(.062,.2,4);pt.rotateY(Math.PI/4);pt.scale(1.25,1,.5);add(pt,acero,0,.76,0,q);
   const c=new T.CatmullRomCurve3([[-.3,-.07],[-.24,-.13],[-.1,-.16],[0,-.15],[.1,-.16],[.24,-.13],[.3,-.07]].map(p=>new T.Vector3(p[0],p[1],0)));add(new T.TubeGeometry(c,40,.035,12),r2,0,0,0,q);
   for(const l of [-1,1])add(new T.SphereGeometry(.055,20,14),r2,l*.3,-.07,0,q);add(new T.CylinderGeometry(.036,.042,.27,16),new T.MeshStandardMaterial({color:cc,roughness:.6}),0,-.31,0,q);
   for(let i=0;i<6;i++)add(new T.TorusGeometry(.041,.008,6,20),r2,0,-.21-i*.04,0,q).rotation.x=Math.PI/2-.3;add(new T.SphereGeometry(.07,24,16),r2,0,-.49,0,q);
   if(gem)add(new T.OctahedronGeometry(.075),gema(gem),0,-.15,.05,q);q.scale.setScalar(s);return q},
  bastos(s,m=metal,r2=rib){const q=new T.Group();const pts=suave([[0,-.62],[.07,-.6],[.075,-.4],[.1,-.1],[.15,.2],[.19,.45],[.16,.6],[.08,.67],[0,.68]],60);const g=lathe(pts,40),p=g.attributes.position;
   for(let i=0;i<p.count;i++){const y=p.getY(i),a=Math.atan2(p.getZ(i),p.getX(i)),k=1+.07*Math.sin(a*5+y*9)+.05*Math.sin(y*17+a*2);p.setX(i,p.getX(i)*k+.05*Math.sin(y*3));p.setZ(i,p.getZ(i)*k)}g.computeVertexNormals();
   add(g,new T.MeshStandardMaterial({color:'#8a5a33',roughness:.62,metalness:.15}),0,0,0,q);
   for(const [a,y,r] of [[.6,.42,.06],[2.6,.3,.055],[1.6,.12,.05],[.9,-.08,.042],[2.3,.52,.05],[1.4,.36,.045]]){const R=.13+.1*y;const o=add(new T.ConeGeometry(r*.75,r*2.2,10),r2,Math.cos(a)*R+.05*Math.sin(y*3),y,Math.sin(a)*R,q);o.lookAt(new T.Vector3(Math.cos(a)*9,y,Math.sin(a)*9));o.rotateX(Math.PI/2)}
   for(const y of [-.44,-.52,.22])add(new T.TorusGeometry(y>0?.165:.088,.02,10,32),r2,y>0?.03:-.05,y,0,q).rotation.x=Math.PI/2;q.scale.setScalar(s);return q}};
 function brillante(r){const k=[[0,-r*.95],[r*.5,-r*.45],[r,0],[r,r*.06],[r*.62,r*.36],[0,r*.36]];const g=new T.LatheGeometry(k.map(a=>new T.Vector2(a[0],a[1])),8);g.computeVertexNormals();return g.toNonIndexed()}
 const centro=new T.Group();centro.position.set(0,.08,.26);G.add(centro);centro.name='centro';
 const pon=(o,a=0,b=0,z=0,rz=0)=>{o.position.set(a,b,z);o.rotation.z=rz;centro.add(o);return o};
 const piedra=(r,c,lad=8)=>{const q=new T.Group();const k=[[0,-r*.5],[r*.9,-.02],[r,.03],[r*.8,r*.24],[r*.58,r*.36],[0,r*.36]];const g=new T.LatheGeometry(k.map(a=>new T.Vector2(a[0],a[1])),lad).toNonIndexed();g.computeVertexNormals();const m=add(g,gema(c),0,0,0,q);m.rotation.set(Math.PI/2,Math.PI/lad,0,'XYZ');
  add(new T.TorusGeometry(r*1.02,.035,12,lad*8),rib,0,0,-.01,q);for(let i=0;i<lad;i++){const a=(i+.5)*2*Math.PI/lad;const u=add(new T.CapsuleGeometry(.03,.07,6,12),rib,Math.cos(a)*r*1.0,Math.sin(a)*r*1.0,.06,q);u.rotation.z=a+Math.PI/2}return q};
 const s=1.18;
 if(liga==='HIERRO')pon(P.bastos(1.12),0,.02,.02,-.32);
 if(liga==='BRONCE')pon(P.copas(1.2),0,.0,.12);
 if(liga==='PLATA')pon(P.espadas(1.18),0,-.1,.04);
 if(liga==='ORO')pon(P.oros(.56),0,.04,.04);
 if(liga==='PLATINO'){pon(P.oros(.3),0,.5,.02);pon(P.copas(.66),.46,-.02,.08);pon(P.espadas(.68),-.46,-.06,.02);pon(P.bastos(.58),0,-.52,.04,-.3);pon(piedra(.17,cg),0,0,.06)}
 if(liga==='ESMERALDA'){const p=pon(piedra(.52,cg,8),0,.02,.02);p.scale.set(.86,1.12,1)}
 if(liga==='DIAMANTE'){pon(piedra(.55,cg,12),0,.02,.02)}
 if(liga==='MAESTRO'){pon(P.oros(.6,metal,rib,cg),0,.04,.04)}
 if(liga==='GRAN_MAESTRO'){pon(P.espadas(1.12),.02,.02,.02,.62).position.x=-.02;pon(P.espadas(1.12),0,.02,.09,-.62);pon(piedra(.2,cg),0,-.03,.17)}
 if(liga==='ASPIRANTE'){for(let i=0;i<16;i++){const a=i*Math.PI/8,sh=new T.Shape(),L=i%2?.62:.8;sh.moveTo(-.06,.4);sh.lineTo(0,L);sh.lineTo(.06,.4);const o=add(ext(sh,.03,.015),i%2?metal:rib,0,0,-.03,centro);o.rotation.z=a}pon(P.oros(.5,metal,rib,cg),0,0,.06)}
 // --- alas de tres filas de plumas
 if(n>=2){const tam=.78+.065*(n-2);for(const l of [-1,1]){const A=new T.Group();A.position.set(l*.72,.12,-.16);A.name='ala'+(l>0?'D':'I');G.add(A);
  const fila=(num,L0,L1,a0,a1,an,z,m)=>{for(let i=0;i<num;i++){const f=i/(num-1),L=(L0+(L1-L0)*Math.pow(f,.8))*tam,w=an*tam,sh=new T.Shape();sh.moveTo(0,0);sh.bezierCurveTo(w*.9,L*.2,w*1.05,L*.7,w*.12,L);sh.bezierCurveTo(-w*.35,L*.75,-w*.55,L*.25,0,0);
    const g=ext(sh,.018,.016,3,14),p=g.attributes.position;for(let j=0;j<p.count;j++){const y=p.getY(j)/L;p.setZ(j,p.getZ(j)-y*y*.16);p.setX(j,p.getX(j)+y*y*.12*L)}g.computeVertexNormals();
    const o=add(g,m,0,0,z+i*.012,A);const a=a0+(a1-a0)*f;o.scale.x=1;o.rotation.z=-a;}
   };
  fila(8,.75,1.5,2.0,.42,.17,0,metal);fila(7,.5,.95,1.9,.4,.15,.11,rib);fila(5,.3,.5,1.7,.45,.13,.2,metal);if(l<0){A.scale.x=-1}
 }}
 // --- laurel
 if(n>=1&&n<=4){const ver=new T.MeshPhysicalMaterial({color:n===1?'#7d7a35':n===3?'#3f8a3c':'#5f9c6a',roughness:.42,metalness:.35,clearcoat:.4,side:2});for(const l of [-1,1])for(let k=0;k<10;k++){const a=-Math.PI/2+l*(.3+k*.215),R=1.2,y0=Math.sin(a)*R*1.05-.02,x0=Math.cos(a)*R;
  for(const d of [-1,1]){const sh=new T.Shape();sh.moveTo(0,0);sh.quadraticCurveTo(.1,.16,0,.34);sh.quadraticCurveTo(-.1,.16,0,0);const g=ext(sh,.012,.01,2,10),p=g.attributes.position;for(let j=0;j<p.count;j++){const yy=p.getY(j);p.setZ(j,p.getZ(j)+Math.abs(p.getX(j))*.5-yy*yy*.5)}g.computeVertexNormals();const o=add(g,ver,x0,y0,d>0?-.02:-.08);o.rotation.z=a+(l>0?0:Math.PI)+(d*.55)*1-(l>0?0:0);if(l<0)o.rotation.z=a-Math.PI+d*.55;}
  if(k%3===1)add(new T.SphereGeometry(.035,14,10),rib,x0*.97,y0,.03)}}
 // --- corona
 if(n>=3){const K=new T.Group(),r=.36+.028*(n-3);K.position.set(0,H*.5+.12,.02);K.rotation.x=.24;K.name='corona';G.add(K);const oro=n===6?metal:new T.MeshPhysicalMaterial({color:'#ffb52c',metalness:1,roughness:.16,envMapIntensity:1.4,side:2});
  add(new T.CylinderGeometry(r,r*.95,.16,64,1,true),oro,0,0,0,K);for(const y of [-.08,.08])add(new T.TorusGeometry(y>0?r:r*.95,.024,10,64),oro,0,y,0,K).rotation.x=Math.PI/2;
  const np=n>=7?10:8;for(let i=0;i<np;i++){const a=i*2*Math.PI/np+Math.PI/2,h=i%2?.2:.34,sh=new T.Shape();sh.moveTo(-r*.3,0);sh.quadraticCurveTo(-.03,h*.3,-.02,h);sh.lineTo(.02,h);sh.quadraticCurveTo(.03,h*.3,r*.3,0);const o=add(ext(sh,.02,.012,2,10),oro,Math.cos(a)*r,.08,Math.sin(a)*r,K);o.rotation.y=-a+Math.PI/2;o.rotateX(.18);
   add(new T.SphereGeometry(i%2?.038:.055,18,12),oro,Math.cos(a)*(r+h*.18),.1+h,Math.sin(a)*(r+h*.18),K);add(new T.OctahedronGeometry(.05),gema(i%2?cg:'#f4f7ff'),Math.cos(a)*r*1.02,0,Math.sin(a)*r*1.02,K)}
  add(new T.SphereGeometry(r*.93,32,16,0,Math.PI*2,0,Math.PI/2),new T.MeshStandardMaterial({color:cc,roughness:.85}),0,.02,0,K).scale.y=.6;
  if(n>=7){for(let i=0;i<4;i++){const c=new T.CatmullRomCurve3([[r,.1],[r*1.02,.4],[r*.5,.6],[0,.55]].map(p=>new T.Vector3(p[0],p[1],0)));add(new T.TubeGeometry(c,30,.028,10),oro,0,0,0,K).rotation.y=i*Math.PI/2+Math.PI/4}add(new T.SphereGeometry(.08,24,16),oro,0,.62,0,K);add(new T.OctahedronGeometry(.07),gema(cg),0,.75,0,K)}}
 // --- cinta con vuelo
 if(cinta){const tela=new T.MeshPhysicalMaterial({color:cc,roughness:.55,metalness:.1,sheen:.25,sheenColor:new T.Color(cr),sheenRoughness:.5,side:2});const w=2.3,h=.46;
  const curva=(g)=>{const p=g.attributes.position;for(let i=0;i<p.count;i++){const X=p.getX(i),u=X/(w/2);p.setY(i,p.getY(i)-.16*(1-u*u)+.08);p.setZ(i,p.getZ(i)+.2*(1-u*u))}g.computeVertexNormals();return g};
  const B=new T.Group();B.position.set(0,-H*.44,.2);B.name='cinta';G.add(B);add(curva(new T.BoxGeometry(w,h,.05,60,1,1)),tela,0,0,0,B);for(const y of [-1,1])add(curva(new T.BoxGeometry(w,.035,.075,60,1,1).translate(0,y*(h/2-.045),0)),rib,0,0,0,B);
  for(const l of [-1,1]){const sh=new T.Shape();sh.moveTo(0,h*.5);sh.lineTo(l*.52,h*.42);sh.lineTo(l*.36,-.02);sh.lineTo(l*.54,-h*.5);sh.lineTo(0,-h*.44);sh.closePath();const c2=tela.clone();c2.color.multiplyScalar(.7);const o=add(ext(sh,.03,.01,2),c2,l*.93,-.0,-.16,B);o.rotation.y=l*.12;
   const d=new T.Shape();d.moveTo(l*1.14,-h*.5+.08);d.lineTo(l*.93,-h*.44);d.lineTo(l*.93,-h*.5+.12);const c3=tela.clone();c3.color.multiplyScalar(.35);add(ext(d,.1,0),c3,0,0,-.12,B)}}
 return G}
export function luces(scene){const k=new T.DirectionalLight('#fff0d8',1.15);k.position.set(-2.5,4.5,5);k.castShadow=true;k.shadow.mapSize.set(2048,2048);Object.assign(k.shadow.camera,{left:-3,right:3,top:3,bottom:-3,near:1,far:14});k.shadow.radius=5;k.shadow.bias=-.0008;k.shadow.normalBias=.02;scene.add(k);const r=new T.DirectionalLight('#9cc4ff',.7);r.position.set(4,1,-2);scene.add(r)}
// Un plató: sala oscura con paneles de luz, para que el metal tenga blancos y negros.
export function plato(claro=.16){const s=new T.Scene();const caja=new T.Mesh(new T.SphereGeometry(10,32,16),new T.ShaderMaterial({side:T.BackSide,vertexShader:'varying vec3 v;void main(){v=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec3 v;void main(){float h=v.y*.5+.5;vec3 c=mix(vec3(.05,.045,.05),vec3(.30,.33,.38),smoothstep(.2,1.,h))*${(claro/.16).toFixed(2)};gl_FragColor=vec4(c,1.);}`}));s.add(caja);
 const luz=(w,h,x,y,z,i,c='#ffffff')=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),side:2}));m.position.set(x,y,z);m.lookAt(0,0,0);s.add(m)};
 luz(5,3,-4,6,4,7,'#fff4e4');luz(2,7,-7,1,3,4);luz(1.2,7,7,1,3,5,'#dbe9ff');luz(6,1.2,0,-5,5,1.6,'#ffe6c8');luz(3,.8,2,4,7,5);luz(8,2,0,3,-8,3,'#cfe0ff');luz(5,3.4,1.6,3.2,8,2.1,'#fff6ea');luz(1.1,5,-1.6,-2,9,1.5);return s}
// Encuadre: las ligas bajas llevan menos adornos y se ven más de cerca.
export const encuadre=n=>({y:[-.06,-.04,-.06,.17,.17,.17,.17,.24,.24,.24][n],d:[7.7,8.1,8.4,9.1,9.2,9.4,9.5,10.3,10.4,10.6][n]});
