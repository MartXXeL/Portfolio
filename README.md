# Portfolio de Martxel Asteinza

Mi web personal: cinco proyectos con modelos 3D, demos que se pueden tocar y toda la explicación técnica. Parte del estilo de mi [perfil de GitHub](https://github.com/MartXXeL): fondo blanco, letra de terminal y un solo verde.

![Portada](docs/portada.webp)

## Qué hay

- **Portada.** El coche de mi perfil en ASCII, ahora con volumen: es un modelo 3D que solo se ve en letras y se puede girar. Al encender los faros, la página pasa a modo noche.
- **Etiquetas de gelatina.** Las tecnologías caen y chocan como cuerpos blandos. Física propia en `js/jalea.js`.
- **Telescraperra.** El recorrido completo, del mensaje de Telegram al cupón, en una maqueta sin conexión. Arquitectura en siete capas 3D y dibujo del clasificador. Es un proyecto didáctico.
- **Albaranes.** Los cinco documentos en vertical y horizontal, en inglés e italiano, con datos ficticios.
- **La Cursiva.** El cuaderno en 3D, con páginas que se pasan, y una prueba que mide la letra.
- **Kamiñoko.** Agua en WebGL y la portada separada en capas.
- **Akormus.** Calculadora de mus, arquitectura en seis capas 3D, capturas de la app y los diez emblemas de rango en 3D.
- **Panel «Escríbeme».** Un lateral desplegable con correo o teléfono, título y mensaje.

## Verlo en local

```
python -m http.server 8900
```

Abre `http://localhost:8900`. Hace falta un servidor porque usa módulos de JavaScript.

## Cambiar algo

Los textos están en `herramientas/contenido.py` y las piezas comunes en `herramientas/piezas.py`. Después:

```
python herramientas/generar.py
```

```
css/            site.css (página) y demos.css (demos y maqueta de Telescraperra)
js/site.js      navegación entre vistas y arranque de cada pieza
js/peli.js      maqueta de Telescraperra
js/jalea.js     cuerpos blandos
js/demos.js     calculadora de mus, códigos, agua, pluma y medidor de letra
js/3d/          modelos: coche, capas, red, libro, emblemas
docs/           imagen del README
doc/            documentos de ejemplo, generados con datos ficticios
lib/            Three.js, generador de QR y trazos de la letra
```

Para añadir capturas de Akormus, guárdalas en `img/akormus/` con los nombres que aparecen en `generar.py` (`inicio.webp`, `mesa.webp`…) y vuelve a generar.

## El formulario

La web no tiene servidor: el mensaje se manda a mi correo con [FormSubmit](https://formsubmit.co). La primera vez que se envía algo desde una dirección nueva, FormSubmit manda un correo de activación; hasta pulsar su enlace, los mensajes no llegan. Si el envío falla, el panel conserva el texto y ofrece abrirlo en la app de correo.

## Comprobarla

```
python herramientas/comprobar.py
```

Revisa que `index.html` está al día, que no falta ningún archivo y que los enlaces internos funcionan. GitHub Actions lo ejecuta en cada subida.

## Publicarla

Es una web estática: vale GitHub Pages (Settings, Pages, rama `main`, carpeta raíz) o cualquier alojamiento.

## Créditos

- Naipes: Basquetteur y Germarquezm, Wikimedia Commons, CC BY-SA 3.0.
- Paño: ambientCG, CC0. Iconos: Simple Icons, CC0; Font Awesome, CC BY 4.0; Devicon, MIT; logo de Camoufox, de su proyecto. Las marcas son de sus dueños.
- Letras: JetBrains Mono y Mona Sans, SIL OFL 1.1.
- Three.js y qrcode-generator, licencia MIT.
