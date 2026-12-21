(() => {
const helper = window.SimuLabI18n.createI18n();
const copy = {
  "NeuroLAB · Neuropsicolocos | Potenciales de acción": "NeuroLAB · Neuropsicolocos | Action Potentials",
  "NeuroLAB": "NeuroLAB",
  "Neuropsicolocos": "Neuropsicolocos",
  "LABORATORIOS PARA APRENDER": "LEARNING LABS",
  "← Neurotransmisores": "← Neurotransmitters (Spanish)",
  "El recorrido": "The learning path",
  "01 · Organización": "01 · Organization",
  "02 · Neurofisiología": "02 · Neurophysiology",
  "03–04 · Próximamente": "03–04 · Coming soon",
  "Glosario y fuentes": "Glossary and sources",
  "NEUROFISIOLOGÍA / EXPLORACIÓN INTERACTIVA": "NEUROPHYSIOLOGY / INTERACTIVE EXPLORATION",
  "Una señal eléctrica.": "An electrical signal.",
  "Un mecanismo que puedes explorar.": "A mechanism you can explore.",
  "Neurofisiología aplicada al comportamiento: observa cómo un estímulo cambia la membrana y cuándo emerge un potencial de acción.": "Neurophysiology applied to behavior: see how a stimulus changes membrane voltage and when an action potential emerges.",
  "Entrar al laboratorio ↓": "Enter the lab ↓",
  "Para psicólogos · Explicaciones en pantalla · Sin tareas ni evaluaciones": "For psychologists · On-screen explanations · No assignments or assessments",
  "EL RECORRIDO": "THE LEARNING PATH",
  "Del componente al sistema": "From components to systems",
  "Un recorrido de NeuroLAB · Neuropsicolocos para conectar neuroanatomía, neurofisiología y neuropatología con preguntas sobre conducta y contexto. Puedes usarlo de forma independiente o como apoyo durante una clase. Comienza por los simuladores: cada experimento explica su objetivo, cómo usarlo y qué puedes concluir.": "This NeuroLAB · Neuropsicolocos learning path connects neuroanatomy, neurophysiology and neuropathology with questions about behavior and context. Use it on your own or in class. Start with the simulators: each experiment explains its goal, how to use it, and what you can conclude.",
  "01 / INTRODUCCIÓN": "01 / INTRODUCTION",
  "Organización y redes": "Organization and networks",
  "Una estructura participa en varios procesos; una conducta involucra múltiples estructuras y contexto. La conectividad anatómica describe vías físicas; la funcional describe relaciones entre señales.": "One structure can contribute to several processes, and behavior involves multiple structures and context. Anatomical connectivity describes physical pathways; functional connectivity describes relationships between signals.",
  "Síntesis introductoria. Esta versión ofrece una orientación conceptual; el núcleo práctico está en los laboratorios de neurofisiología.": "This section provides a conceptual introduction. The hands-on activities are in the neurophysiology labs.",
  "02 / LABORATORIOS DISPONIBLES": "02 / AVAILABLE LABS",
  "Comunicación neuronal": "Neuronal communication",
  "Experimenta con excitabilidad, recuperación tras un disparo e integración de entradas. Distingue una respuesta gradual de una respuesta regenerativa.": "Explore excitability, recovery after a spike, and input integration. Distinguish a graded response from a regenerative one.",
  "Explorar simuladores →": "Explore the simulators →",
  "LABORATORIO 01 / MODELO DE CONDUCTANCIAS": "LAB 01 / CONDUCTANCE-BASED MODEL",
  "¿Cuándo dispara la membrana?": "When does the membrane fire?",
  "Objetivo: relacionar el estímulo con el voltaje, la apertura de canales y las corrientes de sodio y potasio.": "Goal: relate the stimulus to voltage, channel opening, and sodium and potassium currents.",
  "Qué estás viendo.": "What you are seeing.",
  "Un compartimento de membrana del modelo clásico Hodgkin–Huxley del axón gigante de calamar a 6.3 °C. Calculamos sus ecuaciones en tu navegador. No es una neurona humana, un registro biológico ni una simulación de propagación por un axón.": "One membrane compartment from the classic Hodgkin–Huxley squid giant axon model at 6.3 °C. Its equations run in your browser. This is not a human neuron, a biological recording, or a simulation of axonal propagation.",
  "Elige": "Choose",
  "Subumbral": "Subthreshold",
  "y pulsa Reproducir. Observa una elevación pequeña que vuelve al reposo.": "and press Play. Notice the small rise that returns to rest.",
  "Compara con": "Compare with",
  "Sobre el umbral": "Suprathreshold",
  ". El sodio activa una subida regenerativa; luego se inactiva y el potasio favorece la bajada.": ". Sodium drives a regenerative rise, then sodium channels inactivate and potassium helps bring the voltage down.",
  "Prueba": "Try",
  "Refractario": "Refractory",
  "y después": "and then",
  "Recuperación": "Recovery",
  ": dos pulsos idénticos pueden producir una o dos respuestas según su separación.": ": two identical pulses may evoke one or two spikes depending on their spacing.",
  "Cerca del umbral": "Near threshold",
  "Estímulo sostenido": "Sustained stimulus",
  "Tu experimento": "Your experiment",
  "Amplitud": "Amplitude",
  "Duración de cada pulso": "Pulse duration",
  "Inicio a inicio": "Onset-to-onset interval",
  "Número de pulsos": "Pulse count",
  "Un pulso": "One pulse",
  "Dos pulsos": "Two pulses",
  "El primer pulso inicia a 10 ms. Si se superponen, las corrientes se suman. El intervalo se mide entre inicios.": "The first pulse starts at 10 ms. Overlapping currents add. The interval is measured from onset to onset.",
  "Reproducir": "Play",
  "Reiniciar": "Reset",
  "Potencial de membrana": "Membrane potential",
  "Interior respecto al exterior · mV": "Inside relative to outside · mV",
  "Corriente aplicada": "Applied current",
  "Positiva: despolarizante · µA/cm²": "Positive: depolarizing · µA/cm²",
  "Explorar mecanismo": "Explore the mechanism",
  "Conductancias · mS/cm²": "Conductances · mS/cm²",
  "Corrientes iónicas · µA/cm²": "Ionic currents · µA/cm²",
  "Conductancias": "Conductances",
  "Na⁺": "Na⁺",
  "K⁺": "K⁺",
  "Todos los ejes horizontales: tiempo en ms.": "All horizontal axes: time in ms.",
  "01 / SUBIDA": "01 / RISING PHASE",
  "Entrada de sodio": "Sodium influx",
  "La despolarización aumenta rápidamente la activación de canales de Na⁺. La entrada de carga positiva refuerza la despolarización. Conductancia significa facilidad de paso; no es lo mismo que corriente.": "Depolarization rapidly activates Na⁺ channels. Inward positive charge reinforces depolarization. Conductance measures how easily charge can flow; it is not current.",
  "02 / BAJADA Y RECUPERACIÓN": "02 / FALLING PHASE AND RECOVERY",
  "Dos procesos se cruzan": "Two processes overlap",
  "Los canales de Na⁺ se inactivan y los de K⁺ abren con retraso. La salida de K⁺ repolariza y puede llevar el voltaje por debajo del reposo. La recuperación de Na⁺ y el cierre de K⁺ cambian la excitabilidad.": "Na⁺ channels inactivate and K⁺ channels open after a delay. K⁺ efflux repolarizes the membrane and can take voltage below rest. Recovery of Na⁺ channels and closure of K⁺ channels change excitability.",
  "Cómo interpretar tus resultados": "How to interpret your results",
  "Todo o nada:": "All-or-none:",
  "para pulsos breves comparables, cruzar el umbral dinámico activa una respuesta regenerativa. No hay un voltaje umbral universal fijo, ni todos los picos tienen exactamente la misma altura. El conteo de esta pantalla usa cruces ascendentes de 0 mV como criterio operativo de disparo.": "for comparable brief pulses, crossing the dynamic threshold triggers a regenerative response. There is no universal fixed threshold voltage, and peak heights need not be identical. This display counts upward crossings of 0 mV as an operational spike criterion.",
  "Intensidad y frecuencia:": "Stimulus intensity and firing rate:",
  "con un pulso sostenido de 45 ms, compara 10 y 20 µA/cm². En estas condiciones el modelo produce más disparos con mayor intensidad; la regla no es universal ni ilimitada. Pulsos muy breves, adaptación, inactivación y otras condiciones pueden cambiar esa relación. No equivale a intensidad de emoción ni a rendimiento psicológico.": "compare 10 and 20 µA/cm² for a sustained 45 ms pulse. Under these conditions stronger input yields more spikes; the rule is neither universal nor unlimited. Brief pulses, adaptation, inactivation and other conditions can change the relationship. This does not measure emotional intensity or psychological performance.",
  "Refractariedad:": "Refractoriness:",
  "la ausencia de un segundo disparo con un pulso concreto demuestra menor respuesta bajo ese protocolo; no prueba que ningún estímulo posible pueda disparar. El estado de los canales importa además del voltaje.": "the lack of a second spike with a given pulse shows reduced responsiveness under that protocol. It does not show that no possible stimulus could evoke a spike. Channel state matters as well as voltage.",
  "Modelo, unidades y método numérico": "Model, units and numerical method",
  "C dV/dt = I − gNa m³h(V − ENa) − gK n⁴(V − EK) − gL(V − EL). Cada compuerta x sigue dx/dt = αx(V)(1 − x) − βx(V)x. m: activación de Na; h: disponibilidad de Na; n: activación de K. Las tasas clásicas están implementadas en el código fuente descargable.": "C dV/dt = I − gNa m³h(V − ENa) − gK n⁴(V − EK) − gL(V − EL). Each gate x follows dx/dt = αx(V)(1 − x) − βx(V)x. m: Na activation; h: Na availability; n: K activation. The classic rate equations are implemented in the downloadable source.",
  "C = 1 µF/cm²; gNa = 120, gK = 36, gL = 0.3 mS/cm². ENa = +50, EK = −77, EL = −54.387 mV. Inicio: −65 mV y compuertas en equilibrio. Integración Runge–Kutta de cuarto orden con paso 0.01 ms. Las discontinuidades del estímulo se alinean con ese paso. Las curvas se calculan completas; Reproducir recorre el tiempo calculado, Pausar detiene esa lectura. Ventana de 90 ms.": "C = 1 µF/cm²; gNa = 120, gK = 36, gL = 0.3 mS/cm². ENa = +50, EK = −77, EL = −54.387 mV. Start at −65 mV with gates at equilibrium. Fourth-order Runge–Kutta integration with a 0.01 ms step. Stimulus discontinuities align with that step. Traces are computed in full; Play moves through the calculated time and Pause stops playback. Window: 90 ms.",
  "Las corrientes iónicas positivas son salientes; negativas, entrantes. La corriente aplicada positiva introduce carga. No se modelan bombas, sinapsis, dendritas, plasticidad ni propagación espacial.": "Positive ionic currents flow outward; negative ones flow inward. Positive applied current adds charge. The model does not include pumps, synapses, dendrites, plasticity, or spatial propagation.",
  "Consultar código del modelo": "View model source",
  "LABORATORIO 02 / INTEGRACIÓN PASIVA": "LAB 02 / PASSIVE INTEGRATION",
  "Entradas cercanas dejan una huella común": "Closely spaced inputs overlap",
  "Objetivo: observar sumación temporal sin confundirla con un potencial de acción. Aquí usamos otra membrana, pasiva, sin canales activos ni umbral.": "Goal: observe temporal summation without confusing it with an action potential. This is a separate, passive membrane with no active channels or threshold.",
  "1. Ajusta la separación entre dos entradas excitadoras. 2. Compara 5 y 35 ms. 3. Activa una segunda entrada inhibidora y observa el signo del cambio.": "1. Adjust the interval between two excitatory inputs. 2. Compare 5 and 35 ms. 3. Set the second input to inhibitory and observe the direction of change.",
  "Separación": "Interval",
  "Segunda entrada": "Second input",
  "Excitadora (+)": "Excitatory (+)",
  "Inhibidora (−)": "Inhibitory (−)",
  "Respuesta pasiva · mV": "Passive response · mV",
  "Tiempo · ms": "Time · ms",
  "La membrana conserva parte de la carga antes de regresar al reposo. Las entradas cercanas se superponen más. Una entrada negativa contrarresta la positiva en este modelo lineal; la inhibición biológica también puede actuar por cambios de conductancia y depende de sus potenciales de reversión.": "The membrane retains some charge before returning to rest. Closely spaced inputs overlap more. A negative input counteracts a positive one in this linear model. Biological inhibition can also act by changing conductance and depends on its reversal potentials.",
  "Qué calcula este modelo": "What this model computes",
  "τ dV/dt = −(V − Ereposo) + R I. Ereposo = −65 mV; τ = 15 ms; R = 10 MΩ; dos pulsos de 0.5 nA y 3 ms, iniciados a 10 ms y a 10 + separación. Solución exponencial exacta por pasos constantes de 0.1 ms. La segunda corriente cambia de signo. Es una ilustración de integración temporal local: no calcula sumación espacial, sinapsis reales ni disparos. Modulación significa cambiar la respuesta del sistema; no puede reducirse en general a “más excitación” o “más inhibición”.": "τ dV/dt = −(V − Erest) + R I. Erest = −65 mV; τ = 15 ms; R = 10 MΩ; two 0.5 nA, 3 ms pulses starting at 10 ms and 10 ms plus the interval. Exact exponential updates for constant 0.1 ms steps. The second current can change sign. This illustrates local temporal integration; it does not compute spatial summation, real synapses, or spikes. Modulation changes how a system responds and cannot generally be reduced to “more excitation” or “more inhibition.”",
  "EL SIGUIENTE PASO": "NEXT STEPS",
  "Circuitos y contexto": "Circuits and context",
  "03 / EN DESARROLLO": "03 / IN DEVELOPMENT",
  "Circuitos neuropsiquiátricos": "Neuropsychiatric circuits",
  "Propósito: integrar componentes en circuitos y examinar relaciones con manifestaciones clínicas sin atribuir una conducta a una sola región.": "Goal: connect components into circuits and examine links to clinical features without attributing a behavior to a single region.",
  "Contenido en desarrollo. Por ahora se presenta únicamente su propósito.": "In development. Only the goal is shown here for now.",
  "04 / EN DESARROLLO": "04 / IN DEVELOPMENT",
  "Neuropatología e integración": "Neuropathology and integration",
  "Propósito: distinguir mecanismo, manifestación y contexto; reconocer límites de las inferencias al integrar información clínica.": "Goal: distinguish mechanism, manifestation and context, and recognize the limits of inferences when integrating clinical information.",
  "LEER CON PRECISIÓN": "READING WITH PRECISION",
  "Cuatro palabras que importan": "Four terms that matter",
  "Dato": "Data",
  "Observación obtenida con un procedimiento identificable.": "Observations obtained through an identifiable procedure.",
  "Modelo": "Model",
  "Representación simplificada: organiza conocimiento sin reproducir un cerebro individual.": "A simplified representation that organizes knowledge without reproducing an individual brain.",
  "Hipótesis": "Hypothesis",
  "Explicación provisional que requiere contraste.": "A provisional explanation that must be tested.",
  "Asociación": "Association",
  "Relación estadística o coexistencia que por sí sola no demuestra causalidad.": "A statistical relationship or co-occurrence that does not, by itself, establish causation.",
  "Referencias y procedencia": "References and provenance",
  "Desarrollo docente de NeuroLAB · Neuropsicolocos a partir de una guía de curso proporcionada por el docente. Los mecanismos y ecuaciones se atribuyen a sus fuentes científicas originales. Implementación nueva y local en el navegador; sin analítica ni recolección de datos personales.": "Developed for teaching by NeuroLAB · Neuropsicolocos based on a course guide provided by the instructor. Mechanisms and equations are credited to their original scientific sources. This implementation runs locally in the browser, with no analytics or personal data collection.",
  "Hodgkin y Huxley (1952). A quantitative description of membrane current…": "Hodgkin and Huxley (1952). A quantitative description of membrane current…",
  "Fuente primaria del modelo de conductancias. J Physiol 117:500–544.": "Primary source for the conductance model. J Physiol 117:500–544.",
  "Gerstner y colaboradores. Neuronal Dynamics, §2.2, EPFL.": "Gerstner and colleagues. Neuronal Dynamics, §2.2, EPFL.",
  "Explicación educativa de compuertas, corrientes y ecuaciones.": "An educational explanation of gates, currents and equations.",
  "Entender un mecanismo no equivale a diagnosticar ni a interpretar estudios clínicos. El material es académico y los modelos son ilustrativos; las relaciones entre cerebro y conducta requieren contexto y múltiples niveles de explicación.": "Understanding a mechanism is not the same as diagnosing or interpreting clinical studies. This is academic material and its models are illustrative. Brain–behavior relationships require context and multiple levels of explanation.",
  "Explorar más en NeuroLAB →": "Explore more in NeuroLAB →",
  "NeuroLAB · Neuropsicolocos · Versión 1.1 / 31 octubre 2026": "NeuroLAB · Neuropsicolocos · Version 1.1 / October 31, 2026",
  "Público: psicólogos y estudiantes de neurociencias · Objetivo: explorar excitabilidad e integración temporal · Laboratorios de exploración libre, sin duración obligatoria.": "Audience: psychologists and neuroscience students · Goal: explore excitability and temporal integration · Self-paced labs with no mandatory duration."
};
const attrs = {
  "NeuroLAB · Neuropsicolocos. Laboratorio académico de neurofisiología. Explora potenciales de acción con un modelo Hodgkin–Huxley real.": "NeuroLAB · Neuropsicolocos. An academic neurophysiology lab. Explore action potentials with the classic Hodgkin–Huxley model.",
  "Recorrido académico": "Learning path",
  "Experimentos": "Experiments",
  "Voltaje de membrana en milivoltios contra tiempo": "Membrane voltage in millivolts versus time",
  "Corriente inyectada contra tiempo": "Applied current versus time",
  "Conductancias o corrientes de sodio y potasio contra tiempo": "Sodium and potassium conductances or currents versus time",
  "Sumación temporal de dos entradas en una membrana pasiva": "Temporal summation of two inputs in a passive membrane",
  "Idioma": "Language"
};
const dynamic = {
  "Corrientes iónicas": "Ionic currents",
  "Conductancias": "Conductances",
  "Pausar": "Pause",
  "Reproducir": "Play",
  "Protocolo personalizado. Compara el conteo, el pico y la recuperación entre pulsos.": "Custom protocol. Compare spike count, peak and recovery between pulses.",
  "Esperado: respuesta gradual sin cruce de 0 mV.": "Expected: a graded response without crossing 0 mV.",
  "Explora 6–7 µA/cm² en pasos de 0.5: la transición depende de la duración y del estado inicial; no es un umbral universal.": "Explore 6–7 µA/cm² in steps of 0.5. The transition depends on duration and initial state; there is no universal threshold.",
  "Esperado: un disparo seguido de recuperación.": "Expected: one spike followed by recovery.",
  "Esperado: un solo disparo con dos pulsos. Compara después con una separación de 20 ms.": "Expected: one spike with two pulses. Then compare with a 20 ms interval.",
  "Esperado: dos disparos al permitir mayor recuperación.": "Expected: two spikes when recovery time is longer.",
  "Esperado: tres disparos. Sube a 20 µA/cm² manteniendo 45 ms para comparar cuatro disparos en esta ventana.": "Expected: three spikes. Increase to 20 µA/cm² while keeping 45 ms to compare four spikes in this window.",
  "Las respuestas positivas se superponen según el intervalo.": "Positive responses overlap depending on the interval.",
  "La segunda entrada reduce el voltaje respecto a la trayectoria excitadora.": "The second input reduces voltage relative to the excitatory trace."
};
const walker=document.createTreeWalker(document.documentElement, NodeFilter.SHOW_TEXT);
const nodes=[];
while(walker.nextNode()){
  const node=walker.currentNode, value=node.nodeValue, key=value.trim();
  if(Object.hasOwn(copy,key) && !node.parentElement.closest('script, style, #play, #mechanismTitle') && key!=='ES' && key!=='EN') nodes.push([node,value,key]);
}
const localizedAttrs=[...document.querySelectorAll('[aria-label], meta[name="description"]')].flatMap(el => {
  const name=el.hasAttribute('aria-label')?'aria-label':'content', es=el.getAttribute(name);
  return Object.hasOwn(attrs,es)?[[el,name,es]]:[];
});
function refresh(){
  const en=helper.language==='en';
  for(const [node,value,key] of nodes) node.nodeValue=en?value.replace(key,copy[key]):value;
  for(const [node,name,es] of localizedAttrs) node.setAttribute(name,en?attrs[es]:es);
  const back=document.getElementById('nt-back');
  if(back) back.href='../index.html?lang='+helper.language;
  document.getElementById('home-link').href='https://neurolab.neuropsicolocos.com/?lang='+helper.language;
}
window.PotentialsLanguage = {
  get locale(){return helper.language;},
  t(es){return helper.language==='en'?(dynamic[es]??es):es;},
  num(x,n=0,max=n){return Number(x).toLocaleString(helper.language==='en'?'en-US':'es-ES',{minimumFractionDigits:n,maximumFractionDigits:max,useGrouping:false});}
};
helper.apply();
helper.bindLanguageControls();
refresh();
window.addEventListener('simulab:languagechange',refresh);
})();
