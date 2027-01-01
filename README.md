# Simu-LAB / NeuroLab

**Interactive neuroscience for teaching and research · Neurociencias interactivas para docencia e investigación**

[Open NeuroLab in English](https://neurolab.neuropsicolocos.com/?lang=en) · [Abrir NeuroLab en español](https://neurolab.neuropsicolocos.com/?lang=es) · [Academic portfolio / Portafolio académico](https://github.com/Hromo-parra/academic-cv)

NeuroLab is a browser-based platform that distinguishes educational simulations from experimental signal analysis. Explore neural circuits, cellular electrophysiology and cognitive tasks; inspect documented assumptions and limitations, and use the research tools with appropriate expert review.

## Bilingual development rule / Regla de desarrollo bilingüe

Every new simulator must be designed in Spanish and English from the outset, using the same scientific engine, equations, parameters, units, initial values and validation criteria. Keep translations in the presentation layer, honor explicit `?lang=es` / `?lang=en` links and preserve language selection on navigation. Test equivalent outputs and warnings in both languages before acceptance. Label legacy Spanish-only experiences explicitly; a translated catalog card does not mean the simulator is translated.

Todo nuevo simulador debe diseñarse desde su origen en español e inglés, con un único motor científico, las mismas ecuaciones, parámetros, unidades, valores iniciales y criterios de validación. Separar traducción de lógica científica, respetar los enlaces con idioma explícito, preservar la selección al navegar y comprobar resultados y advertencias equivalentes en ambos idiomas antes de aceptar. Identificar los módulos históricos disponibles únicamente en español: traducir una tarjeta no equivale a traducir el simulador.

## Featured demonstrations / Demostraciones destacadas

| Module / Módulo | What to explore / Qué explorar |
| --- | --- |
| [Basal ganglia and thalamus](https://neurolab.neuropsicolocos.com/apps/ganglios-basales/?lang=en#talamo) · [Ganglios basales y tálamo](https://neurolab.neuropsicolocos.com/apps/ganglios-basales/?lang=es#talamo) | Direct, indirect and hyperdirect pathways, selectable thalamic references and a simplified relay model. / Vías, referencias talámicas seleccionables y modelo didáctico de relevo. |
| [Thalamus](https://neurolab.neuropsicolocos.com/apps/talamo/?lang=en) · [Tálamo](https://neurolab.neuropsicolocos.com/apps/talamo/?lang=es) | Independent bilingual teaching atlas and illustrative relay model; original basal ganglia circuit preserved. / Atlas bilingüe independiente y modelo de relevo didáctico; circuito original preservado. |
| [Hypothalamus](https://neurolab.neuropsicolocos.com/apps/hipotalamo/?lang=en) · [Hipotálamo](https://neurolab.neuropsicolocos.com/apps/hipotalamo/?lang=es) | Eight selectable functional regions and illustrative homeostatic scenarios; not a fitted physiological or diagnostic model. / Ocho regiones funcionales seleccionables y escenarios homeostáticos ilustrativos; no es un modelo fisiológico ajustado ni diagnóstico. |
| [Inner World: Kleinian Laboratory](https://neurolab.neuropsicolocos.com/apps/mundo-interno/?lang=en) · [Mundo interno: laboratorio kleiniano](https://neurolab.neuropsicolocos.com/apps/mundo-interno/?lang=es) | Interactive fictional case, psychoanalytic theory and clinical reasoning; no diagnostic or psychometric validity. / Viñeta ficticia interactiva, teoría psicoanalítica y razonamiento clínico; sin validez diagnóstica ni psicométrica. |
| [Action potentials](https://neurolab.neuropsicolocos.com/apps/nt-simulator/laboratorio-potenciales/?lang=en) · [Potenciales de acción](https://neurolab.neuropsicolocos.com/apps/nt-simulator/laboratorio-potenciales/?lang=es) | Stimulus, voltage, conductances, recovery and temporal summation in educational models. / Estímulo, voltaje, conductancias, recuperación y sumación. |
| [Attention laboratory](https://neurolab.neuropsicolocos.com/apps/laboratorio-atencion/?lang=en) · [Laboratorio de atención](https://neurolab.neuropsicolocos.com/apps/laboratorio-atencion/?lang=es) | Guided cognitive challenges with educational feedback, not diagnosis. / Retos cognitivos con retroalimentación educativa, no diagnóstico. |
| [Electrophysiology and PSP laboratories / Laboratorios de electrofisiología y PSP](https://neurolab.neuropsicolocos.com/) | Local experimental signal inspection and separate reproducible synthetic learning tasks. / Revisión local de señales y prácticas sintéticas reproducibles separadas. |

These demonstrations are educational; they are not patient-specific predictions or clinical measurements. For research use, inspect the module documentation and validation limits. / Estas demostraciones son educativas; no son predicciones individuales ni mediciones clínicas.

### Citation / Citación

Cite the official NeuroLab repository, the exact commit or release used, and the original scientific sources listed in each module where applicable. A suggested software citation is: *NeuroPsicoLocos. Simu-LAB / NeuroLab*. https://github.com/NeuroPsicoLocos/NeuroLab (version or commit and access date). No DOI is claimed. / Cita el repositorio, la versión o commit y las fuentes originales del módulo; no se declara un DOI inexistente.

Plataforma web abierta de NeuroPsicoLocos para simulación, análisis y docencia en neurociencias. El repositorio usa HTML, CSS y JavaScript modular y puede publicarse directamente con GitHub Pages. Electrophysiology Lab y PSP Lab incluyen además una copia clásica generada del código para permitir su apertura local directa.

Sitio de producción: <https://neurolab.neuropsicolocos.com/>

Repositorio oficial: <https://github.com/NeuroPsicoLocos/NeuroLab>

El portal separa dos experiencias: **Aprender**, con simulaciones, tutoría y verdad conocida; y **Analizar**, con
datos experimentales, revisión manual y trazabilidad. El portal, PSP Lab, Electrophysiology Lab, Ganglios basales, Tálamo, Hipotálamo, Potenciales de acción y Laboratorio de atención están disponibles en español e inglés
mediante el selector `ES | EN` o el parámetro `?lang=en`. Véase la [guía de internacionalización](docs/I18N.md).

## Laboratorios

### Genes, proteínas y cerebro

Ruta: `apps/genes-cerebro/`

Simulador docente en español de transcripción, traducción y mutaciones, con tabla de codones y ejercicios. Usa secuencias ilustrativas y un modelo simplificado; no sirve para diagnóstico genético.

### Electrophysiology Lab (beta metodológica)

Ruta: `apps/electrophysiology-lab/`

Primera base para analizar potenciales de campo y, por fases, registros de current clamp, voltage clamp y series farmacológicas. La versión actual incluye:

- apertura local de XLSX, XLS, CSV, TSV y TXT;
- selección de hoja, tiempo, señal y unidades;
- gráfica Canvas de la señal cruda;
- estimación robusta de frecuencia de muestreo y métricas descriptivas;
- candidatos preliminares de artefacto mediante derivada y MAD;
- perfil experimental POPS para medir espigas poblacionales extracelulares con puntos P1–P2–P3;
- banderas de datos faltantes, muestreo irregular y posible saturación;
- exportación de resumen, eventos, control de calidad y parámetros a Excel;
- exportación JSON de la configuración para reproducibilidad.

El perfil POPS reproduce el algoritmo histórico del proyecto y hace visibles sus ventanas, suavizado y umbrales. Sus puntos siguen requiriendo revisión experta. EPSP, IPSP, EPSC, IPSC y efectos farmacológicos tendrán perfiles separados; no deben inferirse a partir de la forma POPS. Véanse el [README del módulo](apps/electrophysiology-lab/README.md) y la [especificación POPS](docs/electrophysiology/POPS_METHOD.md).

La evaluación con personas usuarias y registros reales se organiza mediante el [protocolo de validación piloto](docs/electrophysiology/PILOT_VALIDATION.md) y el formulario estructurado de GitHub Issues. No deben adjuntarse datos identificables ni registros privados.

La [especificación de current clamp](docs/electrophysiology/CURRENT_CLAMP_SPEC.md) separa dirección eléctrica, evento medido e interpretación EPSP/IPSP, y define metadatos, QC, métricas y pruebas requeridas.

### PSP Lab (experimental)

Ruta: `apps/psp-lab/`

Laboratorio docente de current clamp construido sobre el motor PSP determinista. Incluye modos estudiante y docente,
retos por dificultad, navegación entre barridos, selección del pico sobre Canvas, pistas locales, evaluación contra verdad
conocida y exportación JSON de la sesión. La vista estudiante no recibe la configuración ni la verdad conocida hasta
evaluar; la etiqueta permanece como `PSP_unclassified` porque la polaridad aislada no demuestra EPSP o IPSP.

La arquitectura científica y docente se documenta en [PSP Lab y tutor didáctico](docs/electrophysiology/PSP_TUTOR_ARCHITECTURE.md).

El [detector PSP inicial](docs/electrophysiology/PSP_DETECTOR_VALIDATION.md) mide respuestas evocadas sobre ese banco y reporta su rendimiento por amplitud y ruido. Sigue siendo validación sintética y no reemplaza la evaluación con registros reales.

### NeuroCell Explorer

Ruta: `apps/neurocell-explorer/`

Atlas tridimensional docente de células del sistema nervioso. Incluye reconstrucciones SWC de NeuroMorpho.Org, procedencia científica y paneles de anatomía, conectividad, función y clínica. Véanse su [README](apps/neurocell-explorer/README.md) y la [documentación de procedencia](docs/neurocell-explorer/NEUROMORPHO_INTEGRATION.md).

### Médula · Atlas interactivo

Ruta: `apps/medula-atlas/`

Atlas de médula espinal con vértebras 3D de BodyParts3D, meninges y raíces seleccionables, cinco regiones con sus 31 pares de nervios y diez vías en un corte transversal. Incluye fichas científicas, láminas, histología comparativa de sustancia gris, modo docente y doce preguntas de autoevaluación. También presenta NeuroPsicoLocos y los modelos docentes del encéfalo desmontable para impresión 3D. El atlas está en español; su tarjeta del portal tiene traducción al inglés.

El corte es un esquema de un segmento medular torácico alto (T3), estudiado por separado del modelo óseo T2–T4. Las ilustraciones, los tejidos aproximados y las imágenes animales están identificados como tales. Véanse el [README del módulo](apps/medula-atlas/README.md) y la [revisión de integración](docs/medula-atlas/RELEASE_QA.md).

### Topological Lab

Beta docente de Pensamiento, subjetividad y clínica: Nudo Borromeo v2.6 (NL-005, fuente histórica preservada) y Vygotsky × Lacan, junto con Mundo interno (NL-011) y Foucault. Consultar los README de las aplicaciones. Foucault permanece disponible únicamente en español. Publicación docente autorizada por Héctor Romo-Parra el 1 de enero de 2027. Pruebas WebGL y de dispositivos físicos pendientes; no implica validación topológica o clínica. Los materiales históricos recuperados conservan su autoría y régimen de derechos original; la licencia MIT general del repositorio no concede una licencia nueva sobre esos materiales. Consultar los README individuales.

### Bion y Winnicott / Bion and Winnicott

Dos betas docentes originales y bilingües en `apps/bion/` y `apps/winnicott/`, con simulaciones conceptuales SVG, viñetas ficticias, navegación cruzada y un motor de visualización compartido. Sin WebGL, registro clínico, escala psicométrica, inferencias diagnósticas ni relación neurobiológica demostrada. Las reglas gráficas son construcciones docentes, no ecuaciones de los autores. Consulte los README de ambos módulos para fuentes, supuestos y validación.

## Ejecución local

Desde la raíz del repositorio:

```bash
python3 -m http.server 8005
```

Abrir:

```text
http://127.0.0.1:8005/
http://127.0.0.1:8005/apps/electrophysiology-lab/
http://127.0.0.1:8005/apps/psp-lab/
http://127.0.0.1:8005/apps/neurocell-explorer/
http://127.0.0.1:8005/apps/medula-atlas/
```

Electrophysiology Lab y PSP Lab también pueden abrirse directamente con `file://`. Electrophysiology Lab necesita conexión a internet para descargar SheetJS al leer o exportar libros de cálculo. Para revisar el portal completo sigue siendo preferible usar el servidor local.

## Pruebas

Requieren Node.js 20 o superior y no instalan dependencias:

```bash
node scripts/build-ephys-bundle.mjs --check
node scripts/build-psp-lab-bundle.mjs --check
node --test tests/*.test.mjs
```

La integración continua repite estas pruebas y verifica la sintaxis de los módulos JavaScript.

## Estructura

```text
NeuroLab/
├── index.html                         # Portal Simu-LAB
├── styles/portal.css
├── apps/
│   ├── electrophysiology-lab/
│   │   ├── index.html
│   │   ├── styles/main.css
│   │   └── src/
│   │       ├── app.js
│   │       ├── core/signal.js         # Núcleo puro y comprobable
│   │       ├── core/fieldPotential.js  # Perfil POPS y espiga poblacional
│   │       ├── io/workbook.js         # Entrada/salida tabular
│   │       └── ui/plot.js              # Visualización Canvas
│   ├── psp-lab/                         # Retos PSP y tutor local
│   ├── neurocell-explorer/
│   └── medula-atlas/                    # Anatomía medular, histología y modelo 3D
├── docs/
└── tests/
```

## Datos, privacidad y límites de GitHub

Los registros seleccionados en Electrophysiology Lab se procesan dentro del navegador. No hay API de carga ni servidor de Simu-LAB.

Los datos crudos privados no deben añadirse al repositorio. `.gitignore` excluye formatos electrofisiológicos pesados comunes y una carpeta local `apps/electrophysiology-lab/data/private/`. Para ejemplos públicos deben usarse señales sintéticas pequeñas, desidentificadas y con licencia/procedencia documentada.

La interfaz usa SheetJS 0.20.3 desde su CDN oficial para leer y escribir libros de cálculo, y NeuroCell Explorer mantiene su dependencia Three.js fijada. El repositorio no usa Git LFS porque los objetos de LFS no se sirven mediante GitHub Pages.

## Exactitud científica

- Los datos crudos se preservan; toda transformación futura deberá registrarse.
- Las banderas automáticas sirven para revisión, no sustituyen el juicio experto.
- Las simplificaciones visuales o fisiológicas deben identificarse como tales.
- Las comparaciones farmacológicas deberán conservar tiempo experimental, dosis, condición, preparación y jerarquía de ensayos.

## Licencia y contacto

Código bajo licencia MIT, salvo recursos con atribuciones específicas indicadas en sus manifiestos.

Contacto: admin@neuropsicolocos.com
