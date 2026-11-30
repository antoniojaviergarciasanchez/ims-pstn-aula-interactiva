# De IMS a PSTN · Aula de redes

Sitio didáctico en español, sin compilación. Los archivos publicables están en `dist/`.

Incluye un diagrama de secuencia con el aspecto del póster (columnas, líneas de vida, flechas y bloques azules), reproducción, selección de mensajes, vista por fases o completa y exportación SVG, recorrido de 16 pasos, cuatro iniciadores de liberación, mapa de señalización y voz, laboratorio H.248, glosario y autoevaluación. El estado es local a la pestaña y no se envía a ningún servidor.

## Vista local

Servir `dist/` con cualquier servidor estático o abrir `dist/index.html` en un navegador. Las fuentes de Google son opcionales; existe una pila tipográfica local de respaldo.

## Material de base

`dist/poster-original.pdf`: IMS to PSTN Call Flow Poster, EventHelix / EventStudio, 24 de febrero de 2013. Las explicaciones son una adaptación educativa y los intercambios se agrupan. Las notas y referencias primarias están al final de la página.

## Archivos

- `dist/index.html`: estructura y material explicativo.
- `dist/styles.css`: diseño responsive, accesibilidad, impresión y movimiento reducido.
- `dist/app.js`: recorrido, mapa, laboratorio, búsqueda y autoevaluación.
- `dist/learning-data.js`: glosario, preguntas y variantes de liberación.
- `.openai/hosting.json`: configuración de Sites.

- `dist/sequence-data.js`: mensajes, acciones y variantes de cierre del póster.
- `dist/sequence.js`: renderizado y controles del diagrama de secuencia.
