# Veterinaria Mishi & Can (Chiclayo)

Sitio web académico estático para **Veterinaria Mishi & Can** (empresa ficticia ubicada en Chiclayo, Lambayeque, Perú), orientado a consultas veterinarias, vacunación, desparasitación, peluquería y tienda de productos para perros y gatos.

## Estructura del proyecto

- `index.html`: página principal con presentación de servicios y accesos directos.
- `nosotros.html`: información sobre la clínica, equipo y enfoque de atención.
- `catalogo.html`: catálogo dinámico filtrado por categoría y cotizador de peluquería.
- `galeria.html`: galería de imágenes con visor modal (lightbox) accesible.
- `testimonios.html`: experiencias ficticias de ejemplo sobre clientes y mascotas.
- `faq.html`: preguntas frecuentes con acordeón accesible.
- `contacto.html`: formulario de solicitud de citas con validación en JavaScript.
- `css/styles.css`: estilos propios con variables de marca, CSS Grid, Flexbox y diseño responsivo.
- `js/main.js`: menú hamburguesa, acordeón FAQ, carrusel de testimonios y galería lightbox.
- `js/catalogo.js`: carga de `data/productos.json` mediante `fetch`, filtros por categoría y respaldo local.
- `js/cotizador-peluqueria.js`: cálculo de cotizaciones según `data/peluqueria.json` y tabla accesible.
- `js/validacion.js`: validación con expresiones regulares, control de fecha y mensajes accesibles.
- `data/productos.json`: catálogo de 12 ítems en 4 categorías.
- `data/peluqueria.json`: tarifas por tamaño, multiplicadores por especie y recargo por pelaje largo.
- `img/`: recursos gráficos del sitio.
- `robots.txt` y `sitemap.xml`: configuración de rastreo y mapa del sitio.

## Cómo ejecutar el proyecto

1. Abre la carpeta del proyecto en **Visual Studio Code**.
2. Inicia un servidor local (por ejemplo, con la extensión **Live Server**).
3. Abre `index.html` desde el servidor local (`http://127.0.0.1:...` o `http://localhost:...`) para que las peticiones `fetch` a los archivos JSON funcionen sin restricciones del navegador.

## Nota académica y uso de IA

- Proyecto desarrollado con fines educativos. Los datos de contacto, horarios, testimonios y tarifas son referenciales para una empresa ficticia.
- **Declaración de uso de IA**: se utilizó asistencia de inteligencia artificial como apoyo para revisar estructura, coherencia entre HTML/CSS/JS, accesibilidad y depuración de código. Todo el contenido y las correcciones fueron verificados y adaptados para el proyecto **Veterinaria Mishi & Can**.