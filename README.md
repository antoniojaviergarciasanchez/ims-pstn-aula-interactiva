# IMS y PSTN · Aula de redes

Web didáctica en español que integra ambos sentidos de llamada con SIP, ISUP y Megaco/H.248. Sitio estático, sin compilación ni dependencias de JavaScript.

## Contenido

- Selector IMS a PSTN / PSTN a IMS, con enlaces compartibles por sentido.
- Tabla comparativa de los dos escenarios.
- Dos recorridos guiados de 16 pasos con mapas de control y medios.
- Diagramas dinámicos con la disposición y los colores de cada póster: reproducción, selección de mensajes, fases, vista completa y descarga SVG.
- IMS a PSTN: 51 registros de establecimiento y cuatro variantes de cierre.
- PSTN a IMS: 42 registros de establecimiento y dos variantes de cierre.
- Laboratorio H.248, glosario contextual y cinco preguntas por sentido.
- Pantalla completa para clase, zoom del 10 al 250 %, ajuste al ancho y salida con Esc. Si el navegador no ofrece pantalla completa, se abre una vista que ocupa la ventana.
- Desplazamiento horizontal y vertical arrastrando con el ratón, también en pantalla completa. Un clic selecciona un mensaje; arrastrar pausa la reproducción y conserva el paso seleccionado.
- Vista adaptable, navegación con teclado y soporte de movimiento reducido.

## Uso local

Abre `dist/index.html` o sirve la carpeta `dist` con cualquier servidor estático:

```sh
python3 -m http.server 8000 --directory dist
```

Abre `http://localhost:8000/`. La URL `?direction=incoming` selecciona PSTN a IMS; `?direction=outgoing` selecciona IMS a PSTN. Las interacciones son locales a la pestaña. Las fuentes de Google son opcionales y tienen alternativas del sistema.

## Publicación

Los archivos publicables están en `dist/`. GitHub Pages sirve una copia de esa carpeta desde la raíz de la rama `gh-pages`. La rama `main` conserva el código y la documentación. La configuración de Sites está en `.openai/hosting.json`.

## Archivos principales

| Archivo | Función |
| --- | --- |
| `dist/index.html` / `styles.css` | Interfaz, comparación y estilos compartidos |
| `dist/direction.js` | Selección de sentido y contenido contextual |
| `dist/app.js` | Recorridos, mapas, laboratorio, glosario y evaluación |
| `dist/learning-data.js` | Contenido IMS a PSTN |
| `dist/incoming-tour.js` | Contenido PSTN a IMS |
| `dist/sequence.js` | Motor compartido de los diagramas |
| `dist/sequence-view.js` | Pantalla completa y zoom compartidos |
| `dist/sequence-data.js` | Mensajes IMS a PSTN |
| `dist/sequence-incoming-data.js` | Mensajes PSTN a IMS |

## Fuentes y criterio didáctico

Pósteres de EventHelix / EventStudio, copyright © 2013 EventHelix.com:

- `dist/poster-original.pdf`: *IMS Originating to PSTN ISUP Call*, 24 de febrero de 2013, seis páginas.
- `dist/poster-pstn-ims.pdf`: *PSTN Subscriber to IMS Subscriber Call*, 10 de enero de 2013, cuatro páginas.

Las explicaciones están adaptadas al español y algunos saltos SIP se agrupan. El diagrama sigue el orden gráfico de cada documento. Las notas de la web identifican las erratas del original: respuestas ADD rotuladas como peticiones, referencias incorrectas a participantes y la contradicción de la primera reserva del flujo PSTN a IMS.

Se distingue el contexto H.248 C1 del contexto PDP del acceso y la señalización del transporte de voz. Los pósteres son escenarios históricos concretos; no representan todas las configuraciones posibles. La atribución y los derechos de los documentos originales se conservan.

## Verificación

Se comprueban la sintaxis JavaScript, los actores y estados de los datos de secuencia, ambos sentidos en navegador, los cierres, la exportación SVG y la adaptación a pantallas estrechas.
