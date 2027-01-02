# Mantenimiento de SrTuki.cl

## Contador de juegos terminados

- El usuario confirmó el 13 de diciembre de 2026 que el total actual es 495; ya incluye The Last Faith.
- La fuente del contador visible es `stats.terminados` en `datos/indice-meta.json`.
- Incrementar ese total en uno solo cuando el usuario termine por primera vez un juego que nunca había completado.
- Las rejugadas actualizan el último juego terminado y su reseña, pero no aumentan el contador. El usuario aclaró que el contador solo incluye juegos nuevos para él.
- Añadir después una foto a la galería, corregir una reseña o volver a ejecutar la misma solicitud no debe incrementar el total otra vez.
- Si el usuario da un nuevo total explícito, usar ese número como referencia vigente.
- No recalcular este total a partir de las fotos, las reseñas o los listados históricos importados: esos listados tienen distinta cobertura.
- Al modificar el total, actualizar la versión de caché de `meta` en `js/indice-coleccion.js` y la versión de ese script en `indice-coleccion.html` y `tcg/index.html` para que los visitantes vean el cambio.

## Currently Playing

- En el subtítulo de «Jugando ahora», indicar siempre la plataforma real en la que lo juega el usuario, en lugar de «Lo que estoy jugando actualmente». Si usa un port de la comunidad, describirlo como tal. Para Twilight Princess: «Jugando el port para New 3DS hecho por la comunidad». No inferir la plataforma a partir de la carátula elegida.
- Usar siempre portadas oficiales de los juegos en Currently Playing. Nunca usar fotos de la colección.
- Si el usuario adjunta una portada para este componente, usar esa imagen.

## Tarjetas de entrenador

- Ordenar las fotos por el primer lanzamiento de los juegos, de más antiguo a más reciente.
- Pokémon GO debe permanecer siempre al final, aunque su lanzamiento sea anterior a otros juegos.
- Se pueden agrupar los nombres de las versiones que comparten la misma pantalla.
- Cada foto debe indicar su nombre mediante `data-nombre`; el visor debe mostrarlo tanto al abrir como al navegar con flechas.

- Mostrar bajo cada tarjeta el nombre y el año de lanzamiento; usar intervalos cuando se agrupen versiones de distintos años.
- Conservar la navegación táctil y el indicador de posición en los visores de fotos.

## Publicaciones de redes

- Cargar Instagram y X solo cuando sus publicaciones entren en pantalla mediante `js/redes-diferidas.js`. No volver a añadir sus scripts externos directamente al HTML de inicio.

## Imágenes de los juegos destacados

- En cada cambio de «Jugando ahora» y de «Último juego terminado», buscar siempre dos imágenes reales del juego y de la versión concreta indicada por el usuario.
- La tarjeta pequeña debe usar una carátula cuadrada, completa y bien encuadrada; el panel grande debe usar una imagen horizontal panorámica distinta. Evitar bordes blancos ajenos a la carátula y no deformar las imágenes.
- En `index.html`, cada juego destacado debe tener `thumbnail` para la tarjeta y `image` para el panel grande dentro de `console-data`. Mantener también el `src` estático de la miniatura sincronizado.
- `NOW_PLAYING.imagen` usa la carátula de la tarjeta. No reutilizar una carátula cuadrada como vista previa panorámica ni la panorámica como miniatura.

## El Gran Zeus

- Las «Fundas de El Gran Zeus» deben permanecer como primer elemento de la lista, antes de las cartas ordenadas por año. El año de las fundas está por confirmar; no asignarle una fecha sin verificar el diseño concreto.
