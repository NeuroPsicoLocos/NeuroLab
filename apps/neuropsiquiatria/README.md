# Laboratorio de Neuropsiquiatría · candidata de integración

Entrada estática española y autocontenida: `apps/neuropsiquiatria/`.
La tarjeta de Aprender incluye traducciones ES/EN; el módulo se identifica en español.

- Casos clínicos integrados en `casos/`; Delirios y alucinaciones conserva su enlace externo.
- Fundamentos/circuitos y biblioteca señalados como «En preparación».
- Sin documentos privados ni dependencias de red para los casos. Respuestas mantenidas en memoria de la sesión, como en v3.
- Contenido educativo, no herramienta diagnóstica validada.
- Publicación autorizada el 18 de noviembre de 2026; retirados los avisos de vista previa y noindex.

Verificación: `node --test tests/neuropsiquiatria.test.mjs tests/routes.test.mjs tests/i18n.test.mjs`.
La QA visual real en Safari/móvil sigue pendiente; pruebas estáticas no la sustituyen.

## Integración local r4 (14 noviembre 2026)
Guía general de diez dominios y prácticas Inés/Rafael/Eva; taller Lucía y mapa Mateo complementarios. La integración partió de los 13 archivos de módulos de la revisión4 aceptada por Héctor. Después se retiró la marca IN4 del texto visible del taller, sin cambiar preguntas ni respuestas, y se normalizó portada para navegación relativa en NeuroLab.
Pruebas del repositorio y flujos: `node --test tests/*.test.mjs tests/neuropsiquiatria-*.test.cjs` (222 PASS en revisión editorial/CI posterior). Los flujos usan DOM simulado, no navegador.
Actualizado el 18 de noviembre: Casos resumen V4 ya está incorporado en esta copia aislada; no publicado. No se migran materiales privados.
Vista previa no publicada. QA móvil y navegador real de esta integración pendiente; aceptación del usuario de r4 no equivale a validación clínica.

## Marca y licencias
Se retiró IN4 del texto visible de la candidata. El enlace antiguo de casos se sustituyó por la ruta local `casos/`; no se modificó el sitio externo. LICENSE raíz conserva MIT y su atribución original. Héctor confirmó CC BY-NC-SA 4.0 para sus materiales docentes originales. El alcance está en licencias.html; excluye código MIT y obras de terceros. No se relicencia contenido de terceros.

Última corrección: ver CHANGELOG.md. La CI candidata incluye las suites .test.cjs.
