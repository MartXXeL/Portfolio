import * as T from 'three';import {LIGAS,crearEmblema,luces,plato,encuadre} from './emblemas.js';import {escena,girar,reducido} from './comun3d.js';
export function iniciar(caja){const e=escena(caja,{fov:24,sombras:true,exposicion:1.2}),{s,cam,r}=e;s.environment=new T.PMREMGenerator(r).fromScene(plato(),.02).texture;luces(s);
 const cache={},P=new T.Group();s.add(P);let act=null,n=3,giro=0;const g=girar(e.c,{yaw:0,pitch:0,min:-.5,max:.6,auto:0});
 const pon=i=>{n=i;const l=LIGAS[i];if(act)P.remove(act);act=cache[l]||(cache[l]=crearEmblema(l));P.add(act);giro=reducido()?0:-Math.PI*1.1;g.yaw=0;g.pitch=0;g.vy=0;if(!e.vivo)e.cuadro(1,0)};
 const cy=new T.Vector2(0,9);e.cuadro=(d,t)=>{g.paso(d);giro*=Math.pow(.02,d);if(!g.tomado&&g.quieto>.6){g.yaw=Math.atan2(Math.sin(g.yaw),Math.cos(g.yaw))*Math.pow(.12,d);g.pitch*=Math.pow(.12,d)}
  const v=reducido()?0:1;P.rotation.y=g.yaw+giro+Math.sin(t*.8)*.26*v;P.rotation.x=g.pitch+Math.sin(t*.6)*.05*v;P.position.y=Math.sin(t*1.5)*.03*v;const q=encuadre(n);cy.x+=(q.y-cy.x)*.12;cy.y+=(q.d*1.13-cy.y)*.12;const an=e.W/e.H,k=an<1?1/an:1;cam.position.set(0,cy.x,cy.y*k);cam.lookAt(0,cy.x,0);
  if(act)for(const[a,l]of[['alaD',1],['alaI',-1]]){const o=act.getObjectByName(a);if(o)o.rotation.y=l*(.12+.13*Math.sin(t*2.2))*v}r.render(s,cam)};pon(3);e.mide();return{pon}}
