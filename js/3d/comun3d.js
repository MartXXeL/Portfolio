import * as T from 'three';
export const reducido=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
export const noche=()=>document.documentElement.dataset.noche==='1';
// Un lienzo 3D que solo trabaja a la vista, se adapta a su hueco y gira con el dedo o el ratón.
export function escena(caja,{fov=30,alfa=true,sombras=false,exposicion=1,plano=false}={}){
 const r=new T.WebGLRenderer({antialias:true,alpha:alfa,powerPreference:'high-performance'});r.toneMapping=plano?T.NoToneMapping:T.ACESFilmicToneMapping;r.toneMappingExposure=exposicion;if(sombras){r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap}
 const c=r.domElement;c.setAttribute('aria-hidden','true');caja.prepend(c);const s=new T.Scene(),cam=new T.PerspectiveCamera(fov,1,.1,100);const o={r,s,cam,c,W:0,H:0,cuadro:null,alMedir:null,vivo:false};
 const mide=()=>{const w=caja.clientWidth,h=caja.clientHeight;if(!w||!h||(w===o.W&&h===o.H))return;o.W=w;o.H=h;r.setPixelRatio(Math.min(devicePixelRatio||1,2));r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();o.alMedir&&o.alMedir(w,h);if(!o.vivo&&o.cuadro)o.cuadro(0,o.t||0)};
 let ant=0;const vuelta=t=>{if(!o.vivo)return;requestAnimationFrame(vuelta);const d=Math.min(.05,Math.max(0,(t-ant)/1000||.016));ant=t;o.t=(o.t||0)+d;o.cuadro&&o.cuadro(d,o.t)};
 new ResizeObserver(mide).observe(caja);
 new IntersectionObserver(e=>{const v=e.at(-1).isIntersecting&&!document.hidden;if(v&&!o.vivo){o.vivo=true;ant=performance.now();requestAnimationFrame(vuelta)}else if(!v)o.vivo=false},{rootMargin:'80px'}).observe(caja);
 document.addEventListener('visibilitychange',()=>{const b=caja.getBoundingClientRect();if(document.hidden)o.vivo=false;else if(b.bottom>0&&b.top<innerHeight&&!o.vivo){o.vivo=true;ant=performance.now();requestAnimationFrame(vuelta)}});
 o.mide=mide;return o}
export function girar(c,{yaw=0,pitch=.2,min=0,max=1.2,auto=.12,toque}={}){
 const g={yaw,pitch,vy:0,vp:0,quieto:0,tomado:false,auto};let px,py,x0,y0;c.style.touchAction='pan-y';c.style.cursor='grab';
 c.addEventListener('pointerdown',e=>{g.tomado=true;px=x0=e.clientX;py=y0=e.clientY;try{c.setPointerCapture(e.pointerId)}catch{}c.style.cursor='grabbing'});
 c.addEventListener('pointermove',e=>{if(!g.tomado)return;const dx=e.clientX-px,dy=e.clientY-py;px=e.clientX;py=e.clientY;g.vy=dx*.0085;g.vp=e.pointerType==='touch'?0:dy*.005;g.yaw+=g.vy;g.pitch=Math.min(max,Math.max(min,g.pitch+g.vp));g.quieto=0;g.usado=true});
 const f=e=>{if(!g.tomado)return;g.tomado=false;c.style.cursor='grab';if(toque&&e.type==='pointerup'&&Math.hypot(e.clientX-x0,e.clientY-y0)<6)toque(e)};c.addEventListener('pointerup',f);c.addEventListener('pointercancel',f);
 g.paso=d=>{if(g.tomado){g.vy*=.8;return}g.quieto+=d;g.yaw+=g.vy;g.vy*=Math.pow(.05,d);g.vp=0;if(!reducido()&&g.quieto>1.2)g.yaw+=g.auto*d*Math.min(1,(g.quieto-1.2))};return g}
