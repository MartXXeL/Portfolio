"""Genera index.html. Uso: python herramientas/generar.py"""
import re,sys
from pathlib import Path
AQUI=Path(__file__).resolve().parent; RAIZ=AQUI.parent; sys.path.insert(0,str(AQUI))
import piezas
from piezas import *
from piezas import NOMBRES

# Capturas de la app en el móvil: se enseñan las que haya en img/akormus
CAP=[(f,t) for f,t in [('mesa','La mesa, desde tu silla'),('sala','La sala en línea, con sus modos'),('bar','Un bar por dentro: se toca una silla para sentarse'),('frases','318 frases de mus, con buscador'),('datos','Cifras calculadas con el motor de la app'),('consejos','Consejos de experto, con ejemplos en la mesa')] if (RAIZ/f'img/akormus/{f}.webp').exists()]
VID='<figure><video src="media/akormus.mp4" poster="img/akormus/mesa.webp" muted loop playsinline autoplay aria-label="Partida de Akormus en el emulador"></video><figcaption>Una partida contra la máquina</figcaption></figure>' if (RAIZ/'media/akormus.mp4').exists() else ''
MOVILES='<section class="bloque"><h2>La app por dentro</h2><p>Pantallas reales de la app en mi móvil.</p><div class="moviles" tabindex="0" aria-label="Capturas de la app">'+VID+''.join(f'<figure><img src="img/akormus/{f}.webp" alt="{t}" width="640" height="1276" loading="lazy"><figcaption>{t}</figcaption></figure>' for f,t in CAP)+'</div></section>' if CAP else ''

amb={k:v for k,v in vars(piezas).items() if not k.startswith('_')}; amb['MOVILES']=MOVILES
exec((AQUI/'contenido.py').read_text(encoding='utf-8'),amb)
P=dict(amb['P'])
ORDEN=['telescraperra','albaranes','cursiva','kaminoko','akormus']; NOM=dict(NOMBRES)
BREVE={
 'telescraperra':('Un aviso llega a Telegram, una IA lo clasifica y un navegador autónomo monta el cupón con el importe acordado. Un proyecto para aprender, y el más complejo que he hecho.',['Python','Playwright','Camoufox','Telegram','Gemini','SQLite']),
 'albaranes':('Una aplicación de SharePoint que convierte un formulario en los cinco documentos de un envío, con QR y códigos de barras.',['TypeScript','SharePoint Framework','Python']),
 'cursiva':('Mi proyecto de emprendimiento: un cuaderno de caligrafía y su web, con el libro en 3D y una prueba que mide tu letra.',['JavaScript','Three.js','SVG']),
 'kaminoko':('La renovación de la web de un hotel de Urdaibai que se quedaba corta: agua, niebla y aves de la ría en un tema propio.',['WordPress','PHP','WebGL']),
 'akormus':('Una app Android para aprender y jugar al mus, con un motor de probabilidades y una máquina que juega en pareja.',['Kotlin','Jetpack Compose','Firebase'])}
FOTO={'telescraperra':'img/p-telescraperra.webp','albaranes':'img/p-albaranes.webp','cursiva':'img/p-cursiva.webp','kaminoko':'img/v-kaminoko.webp','akormus':'img/p-akormus.webp'}
for i,k in enumerate(ORDEN):
    n=ORDEN[(i+1)%5]; P[k]=P[k].replace(f'%SIGUE_{k}%',f'<nav class="sigue" aria-label="Más proyectos"><div class="ancho"><a href="#proyectos">Todos los proyectos</a><a href="#{n}">Siguiente: {NOM[n]}</a></div></nav>')
piezas_html=''.join(f'<a class="pieza" href="#{k}"><div class="txt"><h3>{NOM[k]}</h3><p>{BREVE[k][0]}</p><span class="con">{chips(BREVE[k][1])}</span><span class="abre">Ver el proyecto</span></div><div class="marcofoto"><img class="foto{" llena" if k=="kaminoko" else ""}" src="{FOTO[k]}" alt="" loading="lazy" width="900" height="700"></div></a>' for k in ORDEN)
ICON=re.findall(r"\['([^']+)', '#",(RAIZ/'js/iconos.js').read_text(encoding='utf-8'))
html=f'''<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<title>Martxel Asteinza</title>
<meta name="description" content="Martxel Asteinza, estudiante de Ingeniería Informática en Deusto. Cinco proyectos con modelos 3D, demos y toda la explicación técnica.">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#ffffff">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='7' fill='%231f2328'/%3E%3Cpath d='M7 10l6 6-6 6M16 23h9' fill='none' stroke='%234ac26b' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E">
<link rel="preload" href="fonts/jetbrains-mono-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="css/site.css"><link rel="stylesheet" href="css/demos.css">
<script type="importmap">{{"imports":{{"three":"./lib/three.module.min.js"}}}}</script>
</head>
<body>
<a class="salto" href="#proyectos">Ir a los proyectos</a>
<header class="barra"><div class="ancho"><a class="casa" href="#inicio"><i>martxel@github</i><u style="text-decoration:none">:~$</u></a><nav aria-label="Principal"><a href="#proyectos">Proyectos</a><a href="#sobre-mi">Sobre mí</a><a href="#contacto">Contacto</a><button class="mando" type="button" id="faros" aria-pressed="false"><svg width="20" height="16" viewBox="0 0 20 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M11 2c4 0 7 2.6 7 6s-3 6-7 6c-1.300-3.800-1.300-8.200 0-12zM1 3l6 1M1 8h5.500M1 13l6-1"/></svg><span>Encender los faros</span></button></nav></div></header>
<main>
<div data-vista="inicio">
<section class="portada" id="inicio"><div class="primera"><div class="ancho"><p class="orden"><i>martxel@github</i>:~$ <b>cat ~/.profile</b></p><h1 tabindex="-1">Martxel Asteinza</h1><p class="lema">Estudiante de Ingeniería Informática en la Universidad de Deusto. Hago programas enteros: el motor, la interfaz y las pruebas que demuestran que funcionan.</p></div>
<div class="tres" id="coche" role="img" aria-label="Un coche de los ochenta dibujado con letras, en 3D, que se puede girar"></div></div>
<div class="ancho"><div class="bajo"><p class="pista">Arrastra el coche para girarlo: es un modelo 3D hecho solo con letras.</p></div>
<div class="datos"><dl class="quien5"><div><dt>nombre</dt><dd>Martxel Asteinza Ansola</dd></div><div><dt>estudio</dt><dd>Ingeniería Informática, Universidad de Deusto</dd></div><div><dt>base</dt><dd>Gernika, Bizkaia</dd></div><div><dt>uptime</dt><dd>en GitHub desde septiembre de 2024</dd></div><div><dt>shell</dt><dd>{chips(['Python','Java','Kotlin','TypeScript','PostgreSQL'])}</dd></div><div><dt>correo</dt><dd><a href="mailto:{CORREO}">{CORREO}</a></dd></div></dl>
<div><p style="font-size:19px">Aquí hay cinco proyectos, de una automatización con IA a una app de mus. En la portada, lo justo de cada uno. Dentro, todo: modelos 3D, demos que se tocan, decisiones y lo que falta.</p><p class="acciones"><a class="boton lleno" href="#proyectos">Ver los proyectos</a><a class="boton" href="https://github.com/MartXXeL">{img("github")}GitHub</a><a class="boton" href="{LINKEDIN}">{img("linkedin")}LinkedIn</a></p></div></div></div></section>
<section class="franja" id="proyectos"><div class="ancho"><h2>Proyectos</h2><div class="piezas">{piezas_html}</div></div></section>
<section class="franja"><div class="ancho"><div class="cabecera"><div><h2>Con lo que trabajo</h2><p>Son de gelatina. Cógelas, estíralas y lánzalas.</p></div><div class="mandos"><button class="mando" type="button" id="salta">Que salten</button><button class="mando" type="button" id="tira">Volver a tirarlas</button></div></div><div id="jalea"><canvas aria-hidden="true"></canvas><ul>{''.join(f'<li>{n}</li>' for n in ICON)}</ul></div><p class="solo">{', '.join(ICON)}.</p></div></section>
<section class="franja mio" id="sobre-mi"><div class="ancho"><h2>Sobre mí</h2><p class="entrada">Soy de Gernika. Me gusta llevar un proyecto entero: entender el problema, escribir el motor, dibujar la interfaz y medir si funciona. Lo combino con unas prácticas en empresa, donde trabajo con datos y desarrollo herramientas internas.</p>
<h3>Cómo trabajo</h3>{dec([('Comprobar el resultado, no la intención','Telescraperra lee el cupón después de cada clic. Albaranes descodifica sus propios códigos. Si algo se puede verificar, se verifica.'),('Medir antes de opinar','La máquina de Akormus mejora porque cada versión juega cientos de partidas contra la anterior, no porque me lo parezca.'),('Quitar piezas','Albaranes acabó sin servidor y Kamiñoko sin librerías. Lo que no está no se rompe ni hay que mantenerlo.'),('Decir lo que falta','Cada proyecto lleva escrito qué está hecho, qué está probado y qué no. También en esta página.')])}
<h3>Con más detalle</h3><dl class="saber"><div><dt>Lenguajes</dt><dd>{chips(['Python','Java','Kotlin','TypeScript','JavaScript','PHP','C','C++','SQL'])}</dd></div><div><dt>Interfaz y 3D</dt><dd>{chips(['Jetpack Compose','Three.js','WebGL','SVG','SharePoint Framework','WordPress'])}</dd></div><div><dt>Servidor y datos</dt><dd>{chips(['Spring Boot','Flask','Django','PostgreSQL','SQL Server','SQLite','Firebase','Power BI','Microsoft Fabric'])}</dd></div><div><dt>Automatización</dt><dd>{chips(['Playwright','Camoufox','Telegram','Gemini','Pydantic'])}</dd></div><div><dt>Calidad</dt><dd>{chips(['pytest','Vitest','JUnit','GitHub Actions'])}</dd></div></dl></div></section>
<section class="franja fin" id="contacto"><div class="ancho"><h2>¿Hablamos?</h2><p class="acciones"><button class="boton lleno" type="button" data-cajon>Mándame un mensaje</button><a class="boton" href="{LINKEDIN}">{img("linkedin")}LinkedIn</a><a class="boton" href="https://github.com/MartXXeL">{img("github")}GitHub</a></p><p class="correo"><a href="mailto:{CORREO}">{img("gmail")}{CORREO}</a></p></div></section>
</div>
{''.join(P[k] for k in ORDEN)}
</main>
<footer><div class="ancho">Martxel Asteinza, Gernika. Modelos 3D hechos por código para esta página. Naipes: Basquetteur y Germarquezm, <a href="https://commons.wikimedia.org/wiki/Category:Castilian_pattern">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/deed.es">CC BY-SA 3.0</a>. Paño de ambientCG e iconos de Simple Icons, CC0. Otros logos: Font Awesome (CC BY 4.0), Devicon (MIT) y el del proyecto Camoufox. Letras: JetBrains Mono y Mona Sans, licencia OFL. Three.js, licencia MIT. Las marcas citadas son de sus dueños.</div></footer>
{CAJON}
<dialog id="visor" aria-label="Documento ampliado"><button class="mando" type="button">Cerrar</button><img alt="" width="1240" height="1754"></dialog>
<script src="lib/qrcode.js"></script><script src="lib/letra.js"></script><script src="js/demos.js"></script><script type="module" src="js/site.js"></script>
</body></html>'''
(RAIZ/'index.html').write_text(html,encoding='utf-8'); print(len(html),'caracteres,',len(CAP),'capturas')
