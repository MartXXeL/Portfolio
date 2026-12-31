import * as T from 'three';import {escena,girar,reducido,noche} from './comun3d.js';
// Una pila de capas que se separa: cada una es una losa con sus piezas encima y su rótulo grabado.
const redondo=(w,h,r)=>{const s=new T.Shape(),a=w/2-r,b=h/2-r;s.absarc(a,b,r,0,Math.PI/2);s.absarc(-a,b,r,Math.PI/2,Math.PI);s.absarc(-a,-b,r,Math.PI,Math.PI*1.5);s.absarc(a,-b,r,Math.PI*1.5,Math.PI*2);return s};
export const placa=(w,h,d,r=.08,b=.012)=>{const g=new T.ExtrudeGeometry(redondo(w-2*b,h-2*b,Math.max(.001,Math.min(r,w/2-b,h/2-b))),{depth:d-2*b,bevelSize:b,bevelThickness:b,bevelSegments:3,curveSegments:10});g.translate(0,0,-d/2+b);return g};
export function lienzo(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t}
const MONO='"JetBrains Mono",ui-monospace,monospace';
export function kit(G,anim){
 const mat=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.45,metalness:.05,...o});
 const pon=(g,m,x=0,y=0,z=0,p=G)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o};
 const k={T,G,mat,pon,placa,lienzo,anim:f=>anim.push(f),MONO,
  caja:(w,h,d,c,x,y,z,o)=>pon(new T.BoxGeometry(w,h,d),mat(c,o),x,y+h/2,z),
  tumbada:(w,h,d,c,x,y,z,r=.08,o)=>{const q=pon(placa(w,h,d,r),mat(c,o),x,y+d/2,z);q.rotation.x=-Math.PI/2;return q},
  imagen:(tex,w,h,x,y,z,o={})=>pon(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex,transparent:true,toneMapped:false,side:2,...o}),x,y,z),
  // pantalla de pie, algo inclinada
  pantalla:(w,h,c,tex,x,z,giro=0,inc=-.12,y=.04)=>{const q=new T.Group();q.position.set(x,y,z);q.rotation.y=giro;const n=new T.Group();n.position.y=h/2+.02;n.rotation.x=inc;q.add(n);pon(placa(w,h,.07,.07),mat(c),0,0,0,n);const im=pon(new T.PlaneGeometry(w-.1,h-.1),new T.MeshBasicMaterial({map:tex,toneMapped:false}),0,0,.037,n);im.castShadow=false;G.add(q);q.dentro=n;return q},
  burbuja:(w,h,c,x,z,y=.06,lado=1)=>{const s=redondo(w,h,.12);const q=new T.Group();q.position.set(x,y,z);q.add(new T.Mesh(new T.ExtrudeGeometry(s,{depth:.1,bevelSize:.012,bevelThickness:.012,bevelSegments:3}),mat(c)));const t=new T.Shape();t.moveTo(-lado*(w/2-.02),-h/2+.14);t.lineTo(-lado*(w/2+.12),-h/2);t.lineTo(-lado*(w/2-.16),-h/2);const m=new T.Mesh(new T.ExtrudeGeometry(t,{depth:.1,bevelEnabled:false}),mat(c));q.add(m);for(let i=0;i<2;i++){const l=new T.Mesh(new T.BoxGeometry(w*(i?.45:.72),.045,.02),mat('#ffffff',{transparent:true,opacity:.85}));l.position.set(-w*(i?.17:.03)*lado,.07-i*.12,.125);q.add(l)}q.traverse(o=>{if(o.isMesh)o.castShadow=true});q.rotation.x=-.12;q.position.y+=h/2;G.add(q);return q}};return k}
export function iniciar(caja,{capas,alElegir,sep=1.32,zig=1.3,W=4.6,H=3,enc=1}){
 const e=escena(caja,{fov:20,sombras:true,plano:true}),{s,cam,r}=e;const hem=new T.HemisphereLight('#ffffff','#dde3e8',.78);s.add(hem);const d=new T.DirectionalLight('#fff',.5);s.add(d,d.target);d.castShadow=true;d.shadow.mapSize.set(2048,2048);d.shadow.radius=4;d.shadow.normalBias=.03;
 const n=capas.length,pila=new T.Group();s.add(pila);const L=capas.map((c,i)=>{const G=new T.Group(),anim=[];const base=new T.Mesh(placa(W,H,.13,.2,.02),new T.MeshStandardMaterial({color:'#fff',roughness:.6}));base.rotation.x=-Math.PI/2;base.position.y=-.065;base.receiveShadow=base.castShadow=true;G.add(base);
   const canto=new T.Mesh(placa(W+.03,H+.03,.045,.21,.01),new T.MeshStandardMaterial({color:c.color,roughness:.4}));canto.rotation.x=-Math.PI/2;canto.position.y=-.105;G.add(canto);
   const rot=()=>lienzo(1024,668,(x)=>{const nn=noche();x.clearRect(0,0,1024,668);x.strokeStyle=nn?'#ffffff0d':'#1f23280d';x.lineWidth=1.5;for(let a=32;a<1024;a+=32){x.beginPath();x.moveTo(a,14);x.lineTo(a,654);x.stroke()}for(let a=28;a<668;a+=32){x.beginPath();x.moveTo(14,a);x.lineTo(1010,a);x.stroke()}x.fillStyle=nn?'#e6edf3':'#1f2328';x.font=`700 44px ${MONO}`;let a=38;if(c.img&&c.img.width){const k=62/Math.max(c.img.width,c.img.height);x.drawImage(c.img,a,606-c.img.height*k/2,c.img.width*k,c.img.height*k);a+=c.img.width*k+20}x.fillText(c.nombre,a,622)});
   const pl=new T.Mesh(new T.PlaneGeometry(W-.06,H-.06),new T.MeshBasicMaterial({map:rot(),transparent:true,toneMapped:false,depthWrite:false}));pl.rotation.x=-Math.PI/2;pl.position.y=.004;G.add(pl);
   c.pinta(kit(G,anim));G.userData.i=i;pila.add(G);const mats=[];G.traverse(o=>{if(o.isMesh)mats.push([o.material,o.material.opacity,o.material.transparent])});return{G,anim,base,pl,rot,mats,y:0,x:0,op:1}});
 // paquetes que bajan de capa en capa
 const pq=[];for(let i=0;i<4;i++){const m=new T.Mesh(placa(.2,.2,.2,.04,.02),new T.MeshStandardMaterial({color:'#2da44e',emissive:'#1a7f37',emissiveIntensity:.5}));pila.add(m);pq.push(m)}
 const hilo=new T.Mesh(new T.CylinderGeometry(.018,.018,1,8),new T.MeshBasicMaterial({color:'#2da44e',transparent:true,opacity:.45}));pila.add(hilo);
 const tono=()=>{const q=noche();hem.intensity=q?.62:.78;hem.groundColor.set(q?'#0d1117':'#c9d1d9');for(const l of L){l.base.material.color.set(q?'#1c2229':'#ffffff');l.pl.material.map.dispose();l.pl.material.map=l.rot()}};tono();addEventListener('noche',tono);document.fonts?.ready.then(tono);
 // el logo de cada capa se graba en la losa en cuanto carga
 for(const c of capas)if(c.logo){const i=new Image();i.onload=()=>{c.img=i;tono()};i.src=`img/logos/${c.logo}.svg`}
 let sel=-1,abre=1,ab=reducido()?1:0;const ray=new T.Raycaster();
 const elige=i=>{sel=i===sel?-1:i;alElegir&&alElegir(sel);if(!e.vivo)e.cuadro(1,0)};
 const g=girar(e.c,{yaw:-.5,pitch:.46,min:.1,max:1.25,auto:0,toque:ev=>{const b=e.c.getBoundingClientRect();ray.setFromCamera(new T.Vector2((ev.clientX-b.left)/b.width*2-1,1-(ev.clientY-b.top)/b.height*2),cam);const q=ray.intersectObjects(L.map(l=>l.G),true)[0];if(q){let o=q.object;while(o.userData.i===undefined)o=o.parent;elige(o.userData.i)}}});
 e.cuadro=(dt,t)=>{const f=reducido()?1:1-Math.pow(.015,dt);ab+=(abre-ab)*f*.6;g.paso(dt);const S=.62+(sep-.62)*ab;
  L.forEach((l,i)=>{const extra=sel<0?0:i<sel?.55:i>sel?-.55:0;const ty=((n-1)/2-i)*S+extra*ab;l.y+=(ty-l.y)*f;l.x+=(((i%2?1:-1)*zig*ab)-l.x)*f;const o=sel<0||i===sel?1:.2;l.op+=(o-l.op)*f;l.G.position.set(l.x,l.y,0);for(const[m,op,tr]of l.mats){m.opacity=op*l.op;const q=tr||l.op<.99;if(m.transparent!==q){m.transparent=q;m.needsUpdate=true}}if(l.op>.5)for(const a of l.anim)a(reducido()?.6:t,dt)});
  const y0=L[0].y,y1=L[n-1].y,px=0,pz=-H/2+.3;hilo.position.set(px,(y0+y1)/2,pz);hilo.scale.y=y0-y1;pq.forEach((m,i)=>{const u=((reducido()?.3:t*.09)+i/4)%1,q=u*(n-1),a=Math.floor(q),z=q-a,v=z<.45?0:((z-.45)/.55);const w=v*v*(3-2*v);m.position.set(px,L[a].y+(L[Math.min(n-1,a+1)].y-L[a].y)*w+.16,pz);m.rotation.y=w*Math.PI;m.material.opacity=sel<0?1:.25;m.material.transparent=sel>=0});
  const an=e.W/e.H,alto=(n-1)*S+3.1,anch=5+2*zig*ab+.6;const dv=alto/2/Math.tan(10*Math.PI/180)*1.02,dh=anch/2/Math.tan(10*Math.PI/180)/an*1.02;const di=Math.max(dv,dh)*enc;cam.far=300;cam.near=1;cam.updateProjectionMatrix();const cp=Math.cos(g.pitch);cam.position.set(Math.sin(g.yaw)*di*cp,Math.sin(g.pitch)*di,Math.cos(g.yaw)*di*cp);cam.lookAt(0,.1,0);
  d.position.set(-6,14,9);const q=alto*.75;Object.assign(d.shadow.camera,{left:-7,right:7,top:q,bottom:-q,near:1,far:44});d.shadow.camera.updateProjectionMatrix();r.render(s,cam)};
 e.mide();return{elige,abre:v=>{abre=v;if(!e.vivo)e.cuadro(1,0)},get sel(){return sel}}}
