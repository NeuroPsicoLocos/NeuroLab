# Cambios de candidata local

## 14 noviembre 2026 · corrección editorial y CI
- Resúmenes de guía y taller añaden punto solo cuando la respuesta no termina en puntuación. Sin cambios en datos, soluciones ni explicaciones.
- CI conserva los tests existentes y añade las tres suites CommonJS de Neuropsiquiatría; también comprueba sintaxis de archivos .cjs.
- Tres nuevas pruebas de puntuación. Se fortaleció comprobación del contenido de seguridad con SHA-256 de la r4 aceptada (antes comparaba el archivo consigo mismo tras traslado de rutas).
- 222/222 pruebas PASS; bundles, sintaxis y diff --check PASS. Guía comprobada en Chrome cloud: resumen sin dobles puntos. Safari/móvil no comprobados en esta revisión.
- CC BY-NC-SA 4.0 para contenido original de Héctor, MIT para código, derechos de terceros intactos. LICENSE raíz sin cambios.
- Sin publicación, commits ni push. Marca visible IN4 retirada; slug externo conservado. Casos resumen v3 sigue separado.

## 18 noviembre 2026 · Casos V4 integrados
- Base remota c4da590, copia aislada sin alterar el checkout de trabajo.
- Integración de la candidata r4 editorial/CI y Casos V4; home → Neuropsiquiatría → Casos → home por rutas relativas.
- Diez lecturas, sesenta preguntas, módulos y lógica idénticos a v3. Marca retirada y botón home añadido; no migración de datos.
- 233/233 pruebas PASS, sintaxis y ambos bundles PASS. Pruebas de navegación por resolución de rutas, no Safari/iPhone real.
- Sin publicación, push ni cambios a originales.

## Publicación autorizada · 18 noviembre 2026
- Se retiran avisos de candidata no publicada y noindex, se actualiza la descripción de portada y caché de traducciones.
- Contenido docente, avisos clínicos y licencias conservados.
