"""Piezas de HTML que comparten los proyectos y los bloques interactivos."""
from html import escape as h

LOGOS={'Python':'python','Playwright':'playwright','Camoufox':'camoufox','Telegram':'telegram','Gemini':'gemini','SQLite':'sqlite','GitHub Actions':'githubactions','Kotlin':'kotlin','Jetpack Compose':'compose','Firebase':'firebase','TypeScript':'typescript','SharePoint Framework':'microsoft','Vitest':'vitest','WordPress':'wordpress','WooCommerce':'woocommerce','PHP':'php','JavaScript':'javascript','WebGL':'webgl','Three.js':'threejs','SVG':'svg','Java':'java','C':'c','C++':'cpp','Spring Boot':'springboot','Flask':'flask','Django':'django','PostgreSQL':'postgresql','SQL Server':'sqlserver','Power BI':'powerbi','Microsoft Fabric':'microsoft','pytest':'pytest','JUnit':'junit','GitHub':'github','LinkedIn':'linkedin','Gmail':'gmail','Pydantic':'pydantic','HTML':'html5'}
def img(f,alt=''): return f'<img class="logo{" oscuro" if f=="github" else ""}" src="img/logos/{f}.svg" alt="{alt}" width="24" height="24">'
def chips(L): return '<span class="chips">'+''.join(f'<span class="chip">{img(LOGOS[n]) if n in LOGOS else ""}{n}</span>' for n in L)+'</span>'

def flujo(L): return f'<ol class="flujo" style="--n:{len(L)}">'+''.join(f'<li style="--j:{j}"><i></i><b>{b}</b><span>{s}</span></li>' for j,(b,s) in enumerate(L))+'</ol>'
def dec(L): return '<div class="decisiones">'+''.join(f'<div><h4>{a}</h4><p>{b}</p></div>' for a,b in L)+'</div>'
def etapas(L): return '<ol class="etapas">'+''.join(f'<li><b>{a}</b><span>{b}</span></li>' for a,b in L)+'</ol>'
def cifras(L): return '<dl class="cifras">'+''.join(f'<div><dt>{a}</dt><dd>{b}</dd></div>' for a,b in L)+'</dl>'
def bloque(t,p,x=''): return f'<section class="bloque"><h2>{t}</h2>'+(f'<p>{p}</p>' if p else '')+x+'</section>'
def dos(a,b): return f'<div class="bloque dos"><div><h2>{a[0]}</h2><p>{a[1]}</p></div><div><h2>{b[0]}</h2><p>{b[1]}</p></div></div>'
def video(f,alt,cap,ar='16/9'): return f'<figure class="marco" style="--ar:{ar}"><div class="pantalla"><video src="media/{f}.mp4" poster="img/v-{f}.webp" muted loop playsinline preload="none" aria-label="{h(alt)}"></video><button class="parar" type="button" aria-label="Pausar el vídeo"><svg viewBox="0 0 18 18"><path d="M3 2h4v14H3zM11 2h4v14h-4z"/></svg></button></div><figcaption>{cap}</figcaption></figure>'

NOMBRES=[]
# el avatar se pide a GitHub: si lo cambio allí, cambia aquí
YO='<img class="yo" src="https://avatars.githubusercontent.com/u/181946082?s=96" alt="" width="24" height="24" onerror="this.remove()">'
def pj(id,nom,res,ficha,media,cuerpo):
    NOMBRES.append((id,nom)); f=''.join(f'<div><dt>{k}</dt><dd>{chips(v) if isinstance(v,list) else v}</dd></div>' for k,v in ficha)
    return id,f'''<article class="pj" data-vista="{id}" data-titulo="{nom}" hidden>
<div class="ancho"><header class="cabeza"><p class="orden">{YO}<i>MartXXeL@github</i>:~$ <b>cd {id} &amp;&amp; cat LEEME.md</b></p><h1 tabindex="-1">{nom}</h1><p class="resumen">{res}</p><dl class="ficha">{f}</dl>
{media}</header>
<div class="cuerpo">{cuerpo}</div></div>
%SIGUE_{id}%</article>'''

def capas(id,titulo,texto,L):
    li=''.join(f'<li style="--k:{c}"><button type="button" aria-expanded="false"{" class=con" if l else ""}>{img(l[0]) if l else ""}<span>{n}</span></button><p>{t}</p></li>' for n,c,t,*l in L)
    return f'<section class="bloque" id="capas-{id}"><h2>{titulo}</h2><p>{texto}</p><div class="capas"><div class="escena tres" role="img" aria-label="Modelo 3D de las {len(L)} capas, una encima de otra"></div><div><ol class="lista">{li}</ol><button class="mando junta" type="button">Juntar las capas</button></div></div></section>'

DIDACTICO='<p class="didactico"><b>Hecho con fines didácticos y para aprender.</b> Lo empecé porque me pareció un gran reto: que los avisos de un tipster lleguen solos a una casa de apuestas, con el importe que toca y sin tener que hacer nada. Lo que me llevo es todo lo que hay por medio.</p>'

PELI='''<section class="bloque" style="margin-top:0"><h2>De un mensaje de Telegram al cupón montado</h2><p>Elige qué llega al grupo y mira el recorrido completo: la IA lo clasifica, se abre el navegador, el ratón inicia sesión, busca el partido, marca la cuota y escribe el importe acordado.</p>
<div class="peli" id="peli"><div class="casos" role="group" aria-label="Mensaje que llega">'''+''.join(f'<button class="mando" type="button" aria-pressed="{str(i==0).lower()}">{t}</button>' for i,t in enumerate(['Una apuesta simple','Una combinada','Un mensaje que no lo es']))+'''</div>
<ol class="tramos">'''+''.join(f'<li class="tramo">{t}</li>' for t in ['Llega','Clasifica','Entra','Busca','Comprueba','Importe','Decides'])+'''</ol>
<div class="set" data-foco="chat"><div class="chat"><div class="titulo">Grupo de avisos</div><ol></ol></div><div class="json"><div class="titulo">Respuesta del clasificador</div><pre><code></code></pre></div>
<div class="ventana"><div class="titulo"><i></i><i></i><i></i><span class="url"></span></div><div class="pagina"></div><canvas class="rastro" aria-hidden="true"></canvas><div class="raton" hidden aria-hidden="true"><svg viewBox="0 0 26 30"><path d="M2 2v21l5.6-5.2 3.7 8.6 4.4-1.9-3.7-8.4h7.7z" fill="#1f2328" stroke="#fff" stroke-width="2" stroke-linejoin="round"/></svg></div></div></div>
<div class="pieles"><p class="dice" aria-live="polite"></p><div class="mandos"><button class="mando pausa" type="button">Pausar</button><button class="mando otra" type="button">Repetir</button></div></div></div>
<p class="nota">Maqueta con equipos, saldo y casa de apuestas inventados. No se conecta a nada ni usa dinero. Está aquí para explicar cómo funciona: el proyecto es didáctico.</p></section>'''

CAPAS_T=capas('telescraperra','La arquitectura, capa a capa','Gira el modelo y toca una capa para abrirla. Los paquetes verdes hacen el mismo camino que un aviso: entran por arriba y salen por abajo.',[
 ('Telegram','#2aabee','Telethon escucha solo los grupos elegidos y guarda texto e imágenes. Cada grupo tiene su propia regla de importe: fija o proporcional al aviso.','telegram'),
 ('Clasificador con IA','#8250df','Un modelo de visión lee el mensaje o la captura y responde con un esquema de Pydantic. Lo que no encaja en el esquema no pasa.','gemini'),
 ('Cola asíncrona','#bf8700','Dos colas de asyncio: una reparte las peticiones a la IA y otra maneja el navegador, con un solo cupón a la vez para que nada se pise.','python'),
 ('Navegador','#1f6feb','Playwright con Camoufox. Inicia sesión y no la da por buena hasta ver el saldo, cierra los avisos de la web y busca el partido.','camoufox'),
 ('Selector de cuotas','#cf222e','Unas 95 KB de JavaScript propio que recorren una página virtualizada, entienden listas, matrices, pestañas y tablas, y llegan a la casilla exacta.','javascript'),
 ('Verificación','#1a7f37','Se lee el cupón después de cada clic. Al final, una segunda lectura con IA de la captura confirma que están esas líneas y solo esas.','playwright'),
 ('Panel: decides tú','#57606a','Servidor web propio con cola, capturas e historial cifrado. Por defecto nada se envía sin que una persona pulse el botón.','html5')])

RED='''<section class="bloque"><h2>Dentro del clasificador</h2><p>El modelo es Gemini, y no lo he entrenado yo. Mi trabajo está alrededor: qué se le pregunta, en qué formato tiene que contestar y qué pasa cuando no está seguro. Así viaja un mensaje.</p><div class="mandos" id="red-casos" style="margin-top:22px"><button class="mando" type="button" aria-pressed="true">Texto</button><button class="mando" type="button" aria-pressed="false">Captura con texto</button><button class="mando" type="button" aria-pressed="false">No es una apuesta</button></div>
<div class="red tres" id="red" role="img" aria-label="Red neuronal en 3D: entran las palabras y los trozos de imagen y salen seis campos">'''+''.join(f'<div data-et="{p}" class="{c}"><span>{t}</span></div>' for p,t,c in [('4,1.95,0','apuesta',''),('4,1.17,0','deporte',''),('4,.39,0','partido',''),('4,-.39,0','mercado',''),('4,-1.17,0','importe',''),('4,-1.95,0','descartar',''),('-4,2.72,0','palabras','izq'),('-4,-.62,0','imagen','izq')])+'''</div><p class="nota">Dibujo simplificado: un modelo real tiene miles de millones de parámetros. Lo que sí es exacto es la idea: entran palabras y trozos de imagen, y sale siempre el mismo formulario.</p></section>'''

DOCS='''<section class="bloque" id="documentos"><h2>Lo que sale: cinco documentos por envío</h2><p>Cada albarán se genera en cinco copias, una por destinatario, y la aplicación las deja listas para ver, abrir o descargar. Se elige orientación e idioma antes de generar.</p>
<div class="copias5" role="group" aria-label="Copia">'''+''.join(f'<button class="mando" type="button">Copia {i+1}<small>{t}</small></button>' for i,t in enumerate(['Destinatario, archivo','Destinatario, gestión','Transportista','Remitente, entrega','Remitente, archivo']))+'''</div>
<div class="opciones"><div class="mandos" role="group" aria-label="Orientación"><button class="mando" type="button" data-giro="p">Vertical</button><button class="mando" type="button" data-giro="l">Horizontal</button></div><div class="mandos" role="group" aria-label="Idioma"><button class="mando" type="button" data-idioma="en">Inglés</button><button class="mando" type="button" data-idioma="it">Italiano</button></div></div>
<div class="mesa5" data-giro="p"></div><div class="pieces"><p class="quien" aria-live="polite"></p><div class="mandos"><button class="mando" type="button" id="ampliar">Ampliar</button><a class="mando" id="pdf" download>Descargar el PDF</a></div></div>
<p class="nota">Documentos generados con el programa real y datos ficticios: empresa, cliente, piezas y códigos son inventados. El QR y los códigos de barras se pueden leer.</p></section>'''

CAPAS_A=capas('albaranes','La arquitectura, capa a capa','Todo ocurre en el navegador de quien lo usa. SharePoint pone la página, los permisos y el almacén.',[
 ('Formulario','#1f6feb','Datos fijos bloqueados, catálogo de artículos y ayuda visual en cada campo. Interfaz en tres idiomas.','microsoft'),
 ('Validación','#bf8700','Cada regla devuelve un código, el campo afectado y un mensaje claro. Distingue errores de avisos.','typescript'),
 ('Cálculo','#8250df','Fechas en la zona horaria de la planta, contenedores, totales y división en varios documentos cuando no caben las líneas.'),
 ('QR y Code 39','#57606a','Codificadores propios en TypeScript. Se dibujan en vectorial, con el módulo en milímetros exactos para que el lector no falle.'),
 ('Cinco PDF','#cf222e','pdf-lib coloca cada casilla en su sitio y encoge la letra solo si hace falta. Con los mismos datos salen siempre los mismos bytes.'),
 ('Biblioteca y lista','#1a7f37','Los PDF van a una biblioteca del sitio y los datos a una lista, con la sesión de quien está usando la página.','microsoft')])

CAPAS_K=capas('kaminoko','La portada, separada en capas','Lo que parece una sola imagen son seis cosas distintas. Tócalas para ver qué hace cada una.',[
 ('Texto en tres idiomas','#57606a','Castellano, euskera e inglés con selector propio, sin plugin. Los titulares entran línea a línea y todo se lee aunque no haya JavaScript.'),
 ('Niebla y aves','#8c959f','Una bandada de verdad: cada ave sigue a sus vecinas y esquiva el cursor. La niebla es la de la marisma por la mañana.'),
 ('Agua en WebGL','#1f6feb','Un shader escrito a mano deforma el vídeo con cada gota. Es el mismo de la demo de arriba.','webgl'),
 ('Vídeo de la costa','#0a3069','Vídeo aéreo del hotel. En el móvil se cambia por un bucle de 140 KB.'),
 ('Tema de WordPress','#8250df','Plantillas en PHP desde cero, con color, letra y espacio definidos en un solo sitio.','wordpress'),
 ('Reservas, sin tocar','#1a7f37','WooCommerce sigue llevando habitaciones, disponibilidad y cobros. Si el calendario está activo, aparece en la ficha; si no, hay una solicitud por correo.','woocommerce')])

LIBRO='<section class="bloque"><h2>Hojea el cuaderno</h2><p>Páginas reales del cuaderno en un libro que se puede girar. Toca una página para pasarla.</p><div class="libro tres" id="libro" role="img" aria-label="Libro en 3D con las páginas de La Cursiva"></div><div class="mandos" style="justify-content:center;align-items:center;margin-top:8px"><button class="mando" type="button" id="antes">Anterior</button><span id="pagina" aria-live="polite" style="min-width:13em;text-align:center">Cubierta</span><button class="mando" type="button" id="luego">Siguiente</button></div></section>'

LIGAS=['Hierro','Bronce','Plata','Oro','Platino','Esmeralda','Diamante','Maestro','Gran Maestro','Aspirante']
def cap(f,alt): return f'<img src="img/akormus/{f}.webp" alt="{alt}" width="760" height="{ALTO[f]}" loading="lazy">'
ALTO={'mesa':1379,'sala':1388,'bar':1345,'datos':1376,'frases':1372,'consejos':1376}
def cosas(L): return '<dl class="cosas">'+''.join(f'<div><dt>{a}</dt><dd>{b}</dd></div>' for a,b in L)+'</dl>'
PARTIDA='<div class="aparta" id="partida"><div class="pantallas">'+cap('mesa','Una mano en la mesa: los rivales pasan a la grande y te toca hablar')+'</div><div><h2>Una partida como en el bar</h2><p>Tú y tu compañero contra dos rivales, en una mesa vista desde tu silla: naipes españoles, piedras de metal y bocadillos. Tu compañero te pregunta antes de pasar y cumple lo que le pides.</p>'+cosas([
 ('Partida a 40','Un juego suelto, una vaca al mejor de tres o de cinco, o al mejor de tres vacas.'),
 ('Finales de partida','Las dos parejas empiezan entre 27 y 35 tantos: todo es presión.'),
 ('A remar','Sales con 8 a 12 tantos contra 27 a 31. Hay que remontar.'),
 ('Txapelketa','Ocho parejas a eliminatoria, cada ronda más fuerte, hasta el título de Txapeldun.'),
 ('Reglas de la casa','El pedrete y la una real, para quien las juegue en su mesa.')])+'</div></div>'
LINEA='<section class="bloque"><div class="aparta alreves"><div><h2>Multijugador</h2><p>Cuatro personas, cada una con su móvil. Entras solo o con tu pareja, y te sientas en un bar del pueblo como lo harías en la calle.</p>'+cosas([
 ('Nueve bares abiertos','Mantas, Santanape, la txosna, el casino… Tocas una silla libre y, con las cuatro llenas, empieza la partida.'),
 ('Sala con tu compañero','Con chat, y búsqueda de otra pareja a 40, en final de partida o en torneo.'),
 ('Mesas privadas','Compartes un código y juegas con quien quieras.'),
 ('Minitorneos','Ocho parejas, a eliminatoria.'),
 ('Amigos y buzón','Añades por usuario o con un enlace, e invitas a tu mesa con un toque.'),
 ('Clasificatorias','Al mejor de tres juegos, con gente de tu liga.')])+'<p class="escudos">'+''.join(f'<img src="img/rangos/{n.lower().replace(" ","_")}.webp" alt="{n}" title="{n}" width="256" height="256" loading="lazy">' for n in LIGAS)+'</p></div><div class="pantallas dos2">'+cap('bar','El bar Mantas visto desde arriba, con sus mesas y sillas libres')+cap('sala','La sala en línea, con los modos de juego y el chat')+'</div></div></section>'
APRENDE='<section class="bloque"><h2>Aprender y estudiar</h2><p>Un manual de mus a ocho reyes por capítulos y, para quien ya sabe, todo lo que se comenta en la barra.</p><div class="tresp">'+''.join(f'<figure>{cap(f,alt)}<figcaption><b>{a}</b>{b}</figcaption></figure>' for f,alt,a,b in [
 ('consejos','Consejo de experto: mus negro, dar mus con la jugada hecha','Consejos de experto','Descarte, envites, finales, engaño y pareja, con ejemplos en la mesa.'),
 ('frases','La frase del día y el buscador de frases','318 frases de mus','Refranes, jugadas con nombre y formas de envidar, con buscador.'),
 ('datos','Datos curiosos con probabilidades exactas','101 datos curiosos','Probabilidades exactas de las 91.390 manos, historia y señas.')])+'</div></section>'
ADEMAS='<section class="bloque"><h2>Y además</h2>'+cosas([
 ('Calculadora','La probabilidad de ganar cada lance según lo que sabes: tus cartas, los descartes y lo que se declara.'),
 ('Solitario del día','El mismo reparto para todos, cada día. También hay partidas libres.'),
 ('La gaceta del mus','Noticias de torneos y regiones, también en euskera, con aspecto de periódico.'),
 ('Videoteca','Doce estanterías de vídeos: másteres, txapelketak, señas, estrategia e historia.'),
 ('Carné de socio','Tu avatar, tu nombre y tus estadísticas por modalidad y nivel.'),
 ('Tienda con duros','Más de cien objetos que se ganan jugando: marcos, tapetes, piedras, títulos y entradas.'),
 ('Sitios y ambiente','Bar, barra, txoko, terraza y callejón, con música y ruido de naipes.'),
 ('Barajado de verdad','Las cartas se mezclan como en la mesa, y a veces salen pegadas.'),
 ('Charla','Frases hechas para hablar con tu compañero, y te hace caso.')]).replace('class="cosas"','class="cosas tres3"')+'</section>'

CAPAS_M=capas('akormus','La arquitectura, capa a capa','El motor no sabe que existe Android: las reglas y el cálculo viven en un módulo de Kotlin puro que se prueba en segundos, sin emulador. Encima van la máquina, el estado y la mesa.',[
 ('Mesa','#4285f4','Jetpack Compose dibuja el tapete, las cartas y las piedras en perspectiva, medidos en centímetros, y anima cada jugada.','compose'),
 ('Estado de la partida','#7f52ff','El ViewModel guarda la partida versión a versión: lances, envites, marcador y a quién le toca hablar.','kotlin'),
 ('La máquina','#cf222e','Lee la mesa y decide por la partida, no solo por el lance: quién cortó, cuántas cartas echó cada uno, quién envidó. Juega y habla en pareja.'),
 ('Simulador','#bf8700','Monte Carlo con pesos y restricciones: miles de repartos posibles, y cuentan más los que explican lo que se ha visto en la mesa.'),
 ('Motor de reglas','#1a7f37','Lances, envites, pares, juego y recuento, sin una sola línea de Android. Es lo que más pruebas tiene detrás.','kotlin'),
 ('En línea','#dd2c00','Cuatro móviles, cuatro motores iguales y la misma semilla. Solo viajan las jugadas, y Firebase hace de mensajero.','firebase')])

CORREO='asteinzamartxel@gmail.com'
# Clave de Web3Forms (es pública, va en la página). Vacía: el formulario abre la app de correo con todo escrito.
CLAVE='3128814d-6c44-437e-9763-fbea38b6a679'
LINKEDIN='https://es.linkedin.com/in/martxel-asteinza-ansola-6b36a7439'
EQUIS='<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>'
CAJON=f'''<button class="tirador" type="button" id="abre-cajon" aria-haspopup="dialog">{img('gmail')}<span>Escríbeme</span></button>
<dialog class="cajon" id="cajon" aria-labelledby="t-cajon"><form id="mensaje" data-clave="{CLAVE}" novalidate>
<header><div><h2 id="t-cajon">Escríbeme</h2><p>Cuéntame qué tienes entre manos. Lo leo yo.</p></div><button class="cierra" type="button" aria-label="Cerrar">{EQUIS}</button></header>
<label>Tu correo o tu teléfono<input id="m-contacto" name="contacto" autocomplete="email" inputmode="email" maxlength="120" aria-describedby="e-contacto"><small id="e-contacto"></small></label>
<label>Título<input id="m-titulo" name="titulo" maxlength="120" autocomplete="off" aria-describedby="e-titulo"><small id="e-titulo"></small></label>
<label>Mensaje<textarea id="m-texto" name="texto" rows="7" maxlength="4000" aria-describedby="e-texto"></textarea><small id="e-texto"></small></label>
<input class="solo" id="m-web" name="web" tabindex="-1" autocomplete="off" aria-hidden="true">
<button class="boton lleno" type="submit">{"Enviar mensaje" if CLAVE else "Enviar desde mi correo"}</button>
<p class="resultado" id="resultado" role="status"></p>
<p class="nota">{"Me llega a" if CLAVE else "Se abre tu app de correo con el mensaje ya escrito para"} <a href="mailto:{CORREO}">{CORREO}</a>{" a través de Web3Forms" if CLAVE else ""}. Solo uso tus datos para contestarte.</p></form></dialog>'''
