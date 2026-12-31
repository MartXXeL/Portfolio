// El coche del perfil de GitHub, ahora con volumen: es un modelo 3D, pero solo se ven letras.
import * as T from 'three';
import { crearCoche } from './coche.js';
import { escena, girar, reducido, noche } from './comun3d.js';

const RAMPA = ' .`:-=+*cs#%@';

// Cada pieza se pinta con su cantidad de tinta (0 papel, 1 negro), como en un dibujo a plumilla.
const tinta = (base, sombra, extra = '') => new T.ShaderMaterial({
  side: T.DoubleSide, uniforms: { b: { value: base }, s: { value: sombra } },
  vertexShader: 'varying vec3 n,p;void main(){vec4 w=modelMatrix*vec4(position,1.);p=w.xyz;n=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}',
  fragmentShader: `varying vec3 n,p;uniform float b,s;void main(){vec3 N=normalize(n);if(dot(N,cameraPosition-p)<0.)N=-N;float l=dot(N,normalize(vec3(.22,.9,.38)))*.5+.5;float t=b+(1.-l)*s;${extra}gl_FragColor=vec4(clamp(t,0.,1.),0.,0.,1.);}`,
});

export function iniciar(caja) {
  const e = escena(caja, { fov: 14 }), { r, s, cam } = e; r.setClearColor(0, 0); r.toneMapping = T.NoToneMapping;
  const co = crearCoche(); s.add(co.grupo); co.sombra.visible = false;
  const TONOS = {
    pintura: tinta(-.12, .92, 't+=smoothstep(.72,.25,p.y)*.30;t+=smoothstep(.030,.0,abs(p.y-.775))*.12;'), vidrio: tinta(.62, .3, 't+=.22*sin((p.x+p.y*1.4+p.z*.5)*5.);'),
    goma: tinta(.95, .2), plas: tinta(.5, .5), cromo: tinta(-.05, .5), negro: tinta(1, 0), alu: tinta(-.05, .75), faro: tinta(.02, .1), ambar: tinta(.3, .3), rojo: tinta(.62, .3), blanco: tinta(.02, .2),
  };
  co.cuerpo.traverse(o => { if (o.isMesh) o.material = TONOS[o.material.name] || TONOS.negro; });
  // los haces de los faros van en el canal verde
  const haz = new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneFactor, side: T.DoubleSide, uniforms: { f: { value: 0 } },
    vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 u;uniform float f;void main(){gl_FragColor=vec4(0.,pow(u.y,1.25)*.42*f,0.,0.);}' });
  for (const z of [-1, 1]) { const g = new T.ConeGeometry(.62, 2.7, 40, 1, true); g.translate(0, -1.35, 0); g.rotateZ(Math.PI / 2); const m = new T.Mesh(g, haz); m.position.set(2.24, .63, z * .535); m.rotation.z = -.07; co.grupo.add(m); }

  const rt = new T.WebGLRenderTarget(4, 4, { samples: 4 }), N = RAMPA.length, at = document.createElement('canvas'); at.width = N * 48; at.height = 84;
  const x = at.getContext('2d'), ta = new T.CanvasTexture(at); ta.minFilter = T.LinearFilter; ta.generateMipmaps = false;
  const pinta = () => { x.clearRect(0, 0, at.width, 84); x.fillStyle = '#fff'; x.font = '600 72px "JetBrains Mono",ui-monospace,monospace'; x.textAlign = 'center'; x.textBaseline = 'middle'; [...RAMPA].forEach((c, i) => x.fillText(c, i * 48 + 24, 45)); ta.needsUpdate = true; }; pinta(); document.fonts?.ready.then(pinta);
  const U = { esc: { value: rt.texture }, gl: { value: ta }, celdas: { value: new T.Vector2(90, 30) }, p: { value: 0 }, n: { value: N }, tinta: { value: new T.Color() }, verde: { value: new T.Color() }, luz: { value: new T.Color() } };
  const post = new T.ShaderMaterial({ uniforms: U, transparent: true, blending: T.NoBlending, depthTest: false, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader: `varying vec2 v;uniform sampler2D esc,gl;uniform vec2 celdas;uniform float p,n;uniform vec3 tinta,verde,luz;
    vec4 lee(vec2 o){vec2 q=.25/celdas;return(texture2D(esc,o+q)+texture2D(esc,o-q)+texture2D(esc,o+vec2(q.x,-q.y))+texture2D(esc,o+vec2(-q.x,q.y)))*.25;}
    void main(){
      vec2 c=floor(v*celdas),f=fract(v*celdas),o=(c+.5)/celdas,d=1./celdas;vec4 k=lee(o);
      float t=k.a>.02?k.r/k.a:0.;
      // el borde del coche siempre lleva letra, para que la silueta no se pierda
      float borde=1.-min(min(lee(o+vec2(d.x,0.)).a,lee(o-vec2(d.x,0.)).a),min(lee(o+vec2(0.,d.y)).a,lee(o-vec2(0.,d.y)).a));
      t=max(t,borde*.42)*smoothstep(.12,.6,k.a);float h=k.g*(1.-k.a);
      float idx=floor(clamp(max(t,h),0.,1.)*(n-1.)+.5);float g=texture2D(gl,vec2((idx+f.x)/n,f.y)).a;
      float fila=celdas.y-1.-c.y,orden=(fila*celdas.x+c.x)/(celdas.x*celdas.y),cur=step(abs(orden-p),.55/(celdas.x*celdas.y))*step(p,.995);
      float ver=max(step(orden,p),step(.999,p));
      gl_FragColor=mix(vec4(mix(tinta,luz,step(t,h)*step(.01,h))*g,g)*ver,vec4(verde,1.),cur);
    }` });
  const s2 = new T.Scene(), c2 = new T.Camera(); s2.add(new T.Mesh(new T.PlaneGeometry(2, 2), post));
  const g = girar(e.c, { yaw: 1.3, pitch: .13, min: .02, max: 1.2, auto: .2 }), est = { p: reducido() ? 1 : 0, luz: 0 };
  e.alMedir = (w, h) => { const d = r.getPixelRatio(), cw = w < 560 ? 5 : w < 1000 ? 8 : 9.4; rt.setSize(w * d, h * d); U.celdas.value.set(Math.round(w / cw), Math.round(h / (cw * 1.72))); };
  const tono = () => { const n = noche(); U.tinta.value.set(n ? '#e6edf3' : '#1f2328'); U.verde.value.set(n ? '#3fb950' : '#1a7f37'); U.luz.value.set('#f2cc60'); }; tono(); addEventListener('noche', tono);
  e.cuadro = d => {
    if (est.p < 1) { est.p = Math.min(1, est.p + d / 3.6); g.quieto = 0; }
    g.paso(d); est.luz += ((noche() ? 1 : 0) - est.luz) * (1 - Math.pow(.01, d)); haz.uniforms.f.value = est.luz;
    const di = Math.max(8.8, 24.6 * e.H / e.W), cp = Math.cos(g.pitch); cam.position.set(Math.cos(g.yaw) * di * cp, .62 + Math.sin(g.pitch) * di, Math.sin(g.yaw) * di * cp); cam.lookAt(0, .66, 0);
    U.p.value = est.p; r.setRenderTarget(rt); r.clear(); r.render(s, cam); r.setRenderTarget(null); r.render(s2, c2);
  };
  e.mide(); return { est, g, e };
}
