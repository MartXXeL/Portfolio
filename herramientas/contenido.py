"""Textos de los cinco proyectos. generar.py los convierte en index.html."""
P=[]
P.append(pj('telescraperra','Telescraperra','Lee avisos en Telegram, monta la apuesta en la web de la casa y comprueba lo que ha hecho. Luego espera a que una persona diga que sí.',
 [('Qué es','Automatización de uso personal, con panel web propio'),('Hecho con','Python, Playwright y Camoufox, Telethon, Gemini, SQLite, GitHub Actions'),('Estado','Funciona de principio a fin. Código privado')],
 DIDACTICO,
 PELI+dos(('El problema','Un aviso llega como texto suelto o como captura. Entre leerlo y tenerlo montado hay que encontrar el partido, dar con el mercado exacto entre cientos y no equivocarse de casilla.'),
     ('El reto','Automatizar los avisos de un tipster en una casa de apuestas, respetando el importe de cada uno, sin tener que hacer nada. Todo ese recorrido, en fútbol, tenis, baloncesto y League of Legends, y sin dejar nunca un cupón mal montado. Si algo no cuadra, el sistema para y lo dice.'))
 +bloque('¿Qué hace cuando no está seguro?','Esa fue la parte difícil, más que el scraping. Elige qué falla y mira cómo reacciona.','''<div class="demo" id="sim"><div class="mandos" role="group" aria-label="Qué ocurre durante el montaje"></div><div class="sim"><ol class="pasos"></ol><div class="registro"><ol aria-live="polite"></ol><div class="mandos"></div></div></div></div><p class="nota">Simulación en la página de las reglas reales del motor. No se conecta a nada.</p>''')
 +CAPAS_T+RED
 +bloque('Decisiones que importan','',dec([
  ('Comprobar lo añadido, no lo pulsado','La página recicla sus nodos: entre marcar una cuota y hacer clic, React puede cambiarla por otra. Un clic sin error no demuestra nada, así que tras cada uno se lee el cupón y, si no coincide, se deshace.'),
  ('Una IA que solo puede decir sí o no','Recibe la captura y la lista exacta de lo añadido. La pregunta es si están esas líneas y solo esas. Si la imagen no se lee, la respuesta es no.'),
  ('Números exactos','«Más de 1» y «Más de 1,5» se parecen mucho en texto y nada en dinero. El selector compara umbrales completos, y también distingue el mercado del partido del de cada equipo y cada mitad.'),
  ('Confirmación humana por defecto','La opción automática existe, pero viene apagada. Tras aceptar, solo se da por hecha si el cupón se ha vaciado de verdad.')]))
 +bloque('Probado contra páginas reales','Guardé el HTML de 27 partidos y convertí cada opción en una comprobación: el selector tiene que llegar a la cuota exacta.',
  cifras([('2.593','opciones de apuesta comprobadas en páginas guardadas'),('4','deportes, que se pueden mezclar en una combinada'),('143','mercados en un solo partido, revisados cuota a cuota'),('2','trabajos de integración continua: lógica pura y navegador')])
  +'<p class="nota">Las páginas guardadas no enseñan los fallos de la página viva, así que aparte hice barridos sin sesión iniciada contra la web real, donde no se puede apostar.</p>')
 +bloque('El panel de verdad','Lo anterior es una maqueta. Esto es el programa, con su cola, su captura y su botón.',video('telescraperra','El panel de Telescraperra recibe un aviso, prepara un cupón de tres selecciones y espera la confirmación','Grabado con datos de prueba: equipos, saldo y cupón son inventados.','16/10'))
 +bloque('El desarrollo','',etapas([
  ('Un lector de mensajes','Empezó como un bot que escuchaba grupos y decidía si había un aviso que aún se pudiera jugar. Esa primera parte es pública: <a href="https://github.com/MartXXeL/TelegramBot">TelegramBot</a>.'),
  ('El navegador','Después vino el montaje: inicio de sesión verificado, buscador, localización de cuotas en listas, matrices, pestañas y tablas, e importe como porcentaje del saldo.'),
  ('El panel','Servidor HTTP propio sin frameworks, con asistente de configuración, contraseña con PBKDF2, bloqueo por intentos fallidos e historial cifrado en SQLite.'),
  ('Los fallos de verdad','Cuotas que cambian a mitad, un vídeo en directo que tapa los botones, una guía de novedades que se pone encima de las cuotas. Cada uno acabó en una regla y en una prueba.')]))))

P.append(pj('akormus','Akormus','Una app Android para aprender, practicar y jugar al mus. Con un motor de probabilidades propio y una máquina que juega en pareja, como en el bar.',
 [('Qué es','Juego propio, diseñado y programado desde cero'),('Hecho con','Kotlin, Jetpack Compose, Monte Carlo, Firebase, GitHub Actions'),('Estado','Versión 0.7.12, en preparación para Google Play')],
 '''<div class="mesa" id="mus"><div class="tapete"><div class="pano"><span class="p2"></span><span class="p1"></span><span class="p3"></span></div><div class="mano"></div></div>
<div><img class="icono" src="img/mus/logo.webp" alt="Icono de Akormus" width="76" height="76"><dl class="lances"></dl><p id="mus-n" aria-live="off"></p><div class="mandos" role="group" aria-label="Tu posición en la mesa"></div><div class="mandos"><button class="opcion" type="button" id="repartir">Repartir otra mano</button></div></div></div>
<p class="nota">La calculadora de Akormus, portada a esta página: toca una carta para cambiarla. Cada cifra es la probabilidad de que tu pareja gane ese lance, simulando 40.000 repartos en tu navegador.</p>''',
 dos(('El problema','Las apps de mus que probé son casi solo la mesa. Cuesta aprender en ellas por qué una jugada es buena, y es habitual que la máquina eche órdagos sin sentido.'),
     ('El objetivo','Un solo sitio para aprender las reglas a ocho reyes, estudiar jugadas con cifras y jugar contra una máquina que piensa la partida entera y no solo el lance.'))
 +RANGOS+MOVILES
 +bloque('Cómo está hecho','El motor no sabe que existe Android. Todas las reglas y todo el cálculo viven en un módulo de Kotlin puro que se prueba en segundos, sin emulador.',
  flujo([('Motor','Reglas, lances, envites y recuento'),('Simulador','Monte Carlo con pesos y restricciones'),('La máquina','Lee la mesa y decide por la partida'),('ViewModel','Estado de la partida, versión a versión'),('Mesa','Compose dibuja y anima en perspectiva'),('En línea','Cuatro motores iguales con la misma semilla')]))
 +bloque('Decisiones que importan','',dec([
  ('Pesar cada reparto','Saber que un rival «se queda un rey» cambia las cartas que quedan para los demás. Cada reparto simulado lleva un peso según cuántas cartas podía elegir, y así el resultado no depende del orden en que se rellena.'),
  ('Una máquina que lee la mesa','El nivel profesional simula miles de repartos y da más valor a los que explican lo que ha hecho cada uno: quién cortó, cuántas cartas echó, quién envidó o pasó.'),
  ('En línea sin servidor de juego','Los cuatro móviles llevan el mismo motor con la misma semilla y se mandan solo las jugadas. Como es determinista, las cuatro partidas van idénticas y basta Firebase para el mensaje.'),
  ('Barajar mal a propósito','En una mesa de verdad las cartas salen pegadas. Las mezclas siguen el modelo Gilbert-Shannon-Reeds: quedan 4,2 parejas seguidas de media, frente a 3,0 con un barajado perfecto.')]))
 +bloque('Medido jugando','Cada cambio en la máquina se mide en torneos automáticos entre versiones, con las mismas cartas y las parejas cambiadas de sitio.',
  cifras([('66,5 %','de partidas ganadas por el nivel profesional al experto, en 600'),('26.000','líneas de Kotlin entre motor y app'),('10','rangos en las clasificatorias, de Hierro a Aspirante'),('300+','frases de mus, con buscador')]))
 +bloque('El desarrollo','',etapas([
  ('El motor de cálculo','Primero las reglas y la simulación, con sus pruebas, antes de dibujar una sola pantalla.'),
  ('0.1 a 0.4: de calculadora a juego','Interfaz en Compose, partida completa, máquina con tres niveles, solitario diario y mesa en primera persona.'),
  ('0.6: el bar','Nueva estética de papel, tinta y tapete, música, cinco sitios y piedras contadas como en la barra.'),
  ('0.7: en línea','Salas, torneos de ocho parejas, clasificatorias, amigos y un mapa del pueblo para entrar en cada bar.'),
  ('Lo siguiente','Subir la primera versión a la prueba interna de Google Play.')]))))

P.append(pj('albaranes','Albaranes','Una aplicación dentro de SharePoint que convierte un formulario en los albaranes de un envío, con su QR y sus códigos de barras, y guarda el histórico.',
 [('Qué es','Proyecto profesional para una empresa'),('Hecho con','TypeScript, SharePoint Framework, pdf-lib, Python, Vitest, Playwright'),('Estado','Terminado y en uso')],
 video('albaranes','La aplicación en una página de SharePoint: histórico, formulario de un albarán nuevo y aviso de un dato que falta','La aplicación real en una simulación de SharePoint. Empresa, clientes, piezas y colores se han cambiado por datos ficticios.','16/10'),
 dos(('El problema','Un cliente pide que cada envío lleve un documento con campos en posiciones fijas, códigos de barras y un QR con datos estructurados. El programa de gestión no lo genera y no compensa modificarlo.'),
     ('El objetivo','Que administración rellene un formulario, el programa calcule todo lo calculable y salgan los PDF listos para imprimir. Sin servidores, sin licencias nuevas y con la cuenta de siempre.'))
 +DOCS+bloque('Rellena uno','Cambia los datos y el documento se rehace al momento, con los códigos incluidos. El QR se puede leer con el móvil.',
 '''<div class="demo" id="alb"><div class="taller"><form class="campos" onsubmit="return false"><label>Número de albarán<input id="a-num" inputmode="numeric" value="26000901" maxlength="11" autocomplete="off" aria-describedby="e-num"><small id="e-num"></small></label><label>Artículo<select id="a-ref"><option>Panel de ejemplo</option><option>Tapa de ejemplo</option><option>Conjunto de ejemplo</option></select></label><label>Cantidad total<input id="a-qty" inputmode="numeric" value="640" maxlength="7" autocomplete="off" aria-describedby="e-qty"><small id="e-qty"></small></label><label>Cantidad por contenedor<input id="a-per" inputmode="numeric" value="40" maxlength="6" autocomplete="off" aria-describedby="e-per"><small id="e-per"></small></label></form><div class="copias"><div class="hoja" id="hoja"></div></div></div></div><p class="nota">Versión reducida hecha para esta página. Los cinco documentos de arriba sí salen del generador real.</p>''')
 +CAPAS_A
 +bloque('Decisiones que importan','',dec([
  ('Quitar el servidor','La primera versión web necesitaba alojamiento y un inicio de sesión aparte. Al pasarla a una pieza de SharePoint desaparecieron el coste, las claves y una cosa más que mantener.'),
  ('Dos motores que se vigilan','El motor nació en Python. Al reescribirlo en TypeScript, el original se quedó como referencia: las pruebas exigen el mismo QR módulo a módulo, las mismas barras y las mismas páginas.'),
  ('Leer lo impreso','Las pruebas convierten el PDF en imagen, descodifican el QR y los códigos de barras como haría un lector y miden el tamaño de cada módulo.'),
  ('Dejar seguir, pero avisando','Si falta un dato, la casilla se marca en rojo y se explica el motivo. Se puede emitir incompleto, pero solo confirmándolo.')]))
 +bloque('El desarrollo','Tres formas del mismo programa, hasta dar con la que encajaba en la empresa.',etapas([
  ('Escritorio','Motor en Python y aplicación local con histórico en SQLite. Sirvió para validar el documento.'),
  ('Web','Misma lógica con acceso por cuenta corporativa y documentos en SharePoint. Funcionaba, pero pedía infraestructura.'),
  ('SharePoint','Motor e interfaz en TypeScript, empaquetados como parte web. En tres idiomas, con ayuda visual en cada campo.'),
  ('Entrega','Guía de usuario, guía de instalación para informática, prueba con usuarios en el sitio real y paquete publicado.')]))))

P.append(pj('kaminoko','Kamiñoko','La web nueva de un hotel de nueve habitaciones en Urdaibai, con el agua, la niebla y las aves de la ría dentro de la página.',
 [('Qué es','Renovación completa de la web de un hotel rural'),('Hecho con','WordPress, WooCommerce, PHP, JavaScript y WebGL sin librerías'),('Estado','Tema terminado. Falta probarlo en el alojamiento del hotel')],
 video('kaminoko','Recorrido por la portada: costa aérea con efecto de agua, habitaciones en horizontal y secciones a pantalla completa','Vista previa del tema. Fotos y vídeo del propio Hotel Kamiñoko.'),
 dos(('El problema','La web antigua se quedaba corta: depende de plugins de maquetación pesados y no transmite cómo es el sitio. Pero el motor de reservas funciona y el hotel vive de él.'),
     ('El objetivo','Cambiar toda la capa visual sin tocar habitaciones, disponibilidad ni cobros. Un tema de WordPress desde cero, con la calma de un hotel pequeño y sin perder un solo dato real.'))
 +bloque('Toca el agua','La portada responde al cursor y al dedo. Es un shader en WebGL escrito a mano que deforma el vídeo como una gota.','<div class="agua" id="agua"><canvas aria-hidden="true"></canvas><p>Pasa el dedo o el ratón</p></div>')
 +CAPAS_K
 +bloque('Decisiones que importan','',dec([
  ('Cero librerías de JavaScript','Efectos y transiciones son código propio y se sirven desde el dominio del hotel. Menos peso, menos agujeros y nada que caduque.'),
  ('El movimiento gasta solo si se ve','Vídeos y lienzos se detienen al salir de pantalla. En el móvil, el vídeo largo se cambia por un bucle de 140 KB.'),
  ('Formularios que aguantan','Nonce, campo trampa, tiempo mínimo, tope de envíos por visitante y validación en el servidor. No guardan datos.'),
  ('Lo que no se sabe no se inventa','Horarios, licencia y política de cancelación que se contradicen en la web actual están apuntados en una lista para que los confirme el hotel.')]))
 +bloque('Lo que incluye','',cifras([('3','idiomas en todas las páginas, con <span lang="en">hreflang</span>'),('9','fichas de habitación conectadas con la tienda'),('0','errores en la revisión automática de accesibilidad AA'),('15','efectos propios documentados')])
  +etapas([('Tema','Portada, habitaciones, reservas, entorno, galería, noticias, legales y 404, probado en un WordPress local con y sin tienda.'),('Vista previa','Copia estática en los tres idiomas para que el hotel la vea sin instalar nada.'),('Lo siguiente','Probar el calendario de reservas en una copia del alojamiento real y publicar.')]))))

P.append(pj('cursiva','La Cursiva','La web de un cuaderno de caligrafía. El libro flota en 3D, pasa páginas de verdad y la página te mide la letra.',
 [('Qué es','Proyecto de emprendimiento: un cuaderno propio, su contenido y su web de venta'),('Hecho con','JavaScript, Three.js, SVG y Canvas'),('Estado','Web terminada en vista previa. La venta aún no está abierta')],
 video('cursiva','Recorrido por La Cursiva: el libro en 3D en una biblioteca oscura, la escena del escritorio y el libro abriéndose','La web, grabada en el navegador. Las fotos de ambiente están generadas con IA. El libro y sus páginas son los del producto.'),
 '<div class="bloque"><div class="pluma" id="pluma" role="img" aria-label="Escribe con elegancia"></div></div>'
 +dos(('El problema','Es un proyecto de emprendimiento y empieza con una contradicción: vender en una pantalla algo que trata de alejarse de ella. Un PDF con ejercicios no luce en una foto plana y nadie compra un cuaderno sin hojearlo.'),
     ('El objetivo','Que el cuaderno se sienta como objeto: girarlo, abrirlo y leer páginas reales. Y que quien llegue pruebe su letra antes de ver el precio.'))
 +bloque('Prueba tu letra','Repasa la frase con el dedo o con el ratón. Cuando hay trazo suficiente, la página mide inclinación, tamaño y apoyo en la línea.','''<div class="cuaderno" id="cuaderno"><div class="lienzo"><svg id="pauta" aria-hidden="true"></svg><svg id="modelo" aria-hidden="true"></svg><canvas id="tinta" aria-label="Zona para escribir a mano: Hoy empiezo a escribir"></canvas></div><div class="medidas" id="medidas" aria-live="polite"></div><div class="mandos" style="margin-top:16px"><button class="opcion" type="button" id="borrar">Borrar y repetir</button></div></div><p class="nota">Lo que escribes no sale de tu dispositivo.</p>''')
 +LIBRO
 +bloque('Cómo está hecho','Un solo lienzo 3D fijo detrás del texto. El libro viaja de sección en sección siguiendo anclas en el HTML.',
  flujo([('Anclas','Cada hueco del HTML dice postura y tamaño'),('Scroll','El avance de la página mueve el libro'),('Libro','Lomo, tapas y hojas con bisagras propias'),('Hoja','La curva se calcula punto a punto al pasar'),('Pluma','Una máscara recorre el trazo de cada palabra'),('Medida','Bajadas, alturas y apoyo de tu letra')]))
 +bloque('Decisiones que importan','',dec([
  ('Hojas que se doblan','Cada página es una malla de treinta tramos. El ángulo cambia a lo largo del ancho, así que se comba y proyecta sombra en lugar de girar como una puerta.'),
  ('Medir sin adivinar','Se buscan las bajadas de la pluma, que son los palos de las letras. De ahí salen la inclinación, la altura y la distancia a la línea, descartando los trazos raros.'),
  ('Que funcione sin 3D','Si el dispositivo no puede con WebGL, aparecen las páginas en imagen. Con movimiento reducido, todo queda quieto y legible.'),
  ('Sin prometer de más','Los precios en papel están marcados como previstos y las imágenes de progreso, como provisionales. No hay reseñas inventadas.')]))
 +bloque('El cuaderno','',cifras([('124','páginas de guía, con lecciones y láminas'),('69','ejercicios numerados en nueve bloques'),('17','textos para copiar, seis de ellos clásicos'),('133','hojas pautadas para practicar')]))))

