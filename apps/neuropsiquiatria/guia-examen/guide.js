const GUIDE={
  "title": "Guía docente para realizar y documentar el examen mental",
  "scope": "El examen mental describe el estado de la persona durante un encuentro y se interpreta junto con historia, contexto, salud física y fuentes complementarias pertinentes. Esta guía es educativa, no exhaustiva ni validada; no genera diagnósticos, puntuaciones de riesgo ni decisiones clínicas.",
  "domains": [
    {
      "id": "encuadre",
      "title": "Encuadre",
      "objetivo": "Acordar el propósito del encuentro y facilitar una comunicación respetuosa y comprensible.",
      "como_explorar": "Explica tu función, solicita consentimiento y aclara privacidad y límites de confidencialidad; pregunta por idioma, audición, apoyos de comunicación y perspectiva cultural.",
      "ejemplo": "Ejemplo ficticio: «La persona acepta el encuentro y solicita que las preguntas se formulen despacio; se acuerda comprobar su comprensión».",
      "limite": "Aceptar conversar no demuestra capacidad para todas las decisiones ni autoriza compartir información sin las condiciones pertinentes."
    },
    {
      "id": "apariencia-conducta",
      "title": "Apariencia y conducta",
      "objetivo": "Describir presentación, interacción y actividad motora observables sin convertirlas en juicios morales.",
      "como_explorar": "Observa postura, movimientos, contacto con el entorno, expresión y colaboración durante el encuentro, considerando contexto cultural, discapacidad, dolor y situación.",
      "ejemplo": "Ejemplo ficticio: «Permanece sentada, cambia de postura varias veces y mira hacia la puerta cuando oye ruido».",
      "limite": "Una apariencia o conducta aislada no establece higiene habitual, personalidad, intención, diagnóstico ni causa."
    },
    {
      "id": "conciencia-orientacion",
      "title": "Conciencia y orientación",
      "objetivo": "Explorar el nivel de alerta y cómo se sitúa la persona en el encuentro.",
      "como_explorar": "Observa respuesta y posibles fluctuaciones, y pregunta de manera respetuosa por lugar, tiempo y motivo del encuentro cuando sea pertinente, registrando las respuestas y apoyos utilizados.",
      "ejemplo": "Ejemplo ficticio: «Se mantiene despierta durante la conversación, identifica el lugar y el mes, pero no se preguntó la fecha exacta».",
      "limite": "Estar orientado no demuestra cognición íntegra; una alteración aguda o fluctuante del estado mental requiere valoración profesional sin esperar a terminar esta guía."
    },
    {
      "id": "habla-lenguaje",
      "title": "Habla y lenguaje",
      "objetivo": "Distinguir características de la producción del habla de la comprensión y expresión del lenguaje.",
      "como_explorar": "Escucha cantidad, velocidad, volumen, articulación y respuestas a las preguntas; si procede, amplía comprensión, denominación y repetición considerando idioma habitual y audición.",
      "ejemplo": "Ejemplo ficticio: «Habla con volumen bajo y frases comprensibles; sigue una instrucción sencilla, pero no se exploraron denominación ni repetición».",
      "limite": "Hablar poco no demuestra falta de comprensión, y una dificultad lingüística no equivale a desorganización del pensamiento."
    },
    {
      "id": "animo-afecto",
      "title": "Ánimo y afecto",
      "objetivo": "Separar el estado emocional que la persona refiere de la expresión emocional observada.",
      "como_explorar": "Pregunta cómo se ha sentido, desde cuándo y con qué variaciones; describe expresión, intensidad, variación y relación con lo que se conversa, sin atribuir emociones solo por gestos.",
      "ejemplo": "Ejemplo ficticio: «Refiere sentirse triste desde hace una semana; llora al hablar de una pérdida y sonríe al recordar un momento agradable».",
      "limite": "Una expresión puntual no confirma ni descarta un trastorno afectivo y debe comprenderse dentro de su contexto."
    },
    {
      "id": "pensamiento",
      "title": "Pensamiento: forma y contenido",
      "objetivo": "Distinguir cómo se organiza el discurso de las ideas, preocupaciones y creencias que expresa la persona.",
      "como_explorar": "Observa continuidad, conexiones y pertinencia de las respuestas; pregunta por preocupaciones, significado, convicción, flexibilidad e impacto de las ideas, sin confrontar ni dar por falsa una experiencia no comprobada.",
      "ejemplo": "Ejemplo ficticio: «Responde al tema planteado y refiere sentirse vigilada; no se exploraron todavía las razones, el grado de convicción ni explicaciones alternativas».",
      "limite": "Una creencia inusual no basta para llamarla delirio: faltan contexto cultural, circunstancias, corroboración y evaluación profesional."
    },
    {
      "id": "percepcion",
      "title": "Percepción",
      "objetivo": "Caracterizar experiencias perceptivas antes de asignarles una categoría.",
      "como_explorar": "Pregunta de forma abierta por experiencias sensoriales inusuales y, si aparecen, precisa modalidad, descripción, momento, relación con sueño, sustancias, salud física, malestar e impacto.",
      "ejemplo": "Ejemplo ficticio: «Refiere oír su nombre al quedarse dormida; no se han descrito experiencias semejantes durante la vigilia ni se ha completado su exploración».",
      "limite": "Una experiencia aislada no confirma psicosis; no escribir «sin alteraciones perceptivas» si no se investigó ese dominio."
    },
    {
      "id": "atencion-memoria",
      "title": "Atención y memoria",
      "objetivo": "Separar queja subjetiva, desempeño observado y resultados de una exploración pertinente.",
      "como_explorar": "Solicita ejemplos y curso de las dificultades, compara con funcionamiento previo y, si corresponde, utiliza tareas apropiadas registrando condiciones, instrucciones y respuestas, considerando escolaridad, idioma, sueño, audición y visión.",
      "ejemplo": "Ejemplo ficticio: «Refiere olvidar citas tras dormir poco; sostiene una conversación breve, pero no se aplicaron tareas de atención ni memoria».",
      "limite": "Conversar con claridad no demuestra memoria normal, y un resultado aislado no diagnostica deterioro ni identifica su causa."
    },
    {
      "id": "juicio-insight",
      "title": "Juicio y conciencia de dificultades",
      "objetivo": "Explorar cómo comprende sus dificultades y considera consecuencias, alternativas y apoyos en situaciones concretas.",
      "como_explorar": "Pregunta qué explicación da a lo que ocurre, cómo repercute en su vida, qué opciones considera y qué razones sustentan una decisión reciente, distinguiendo relato y observación.",
      "ejemplo": "Ejemplo ficticio: «Reconoce que los olvidos afectan su trabajo y propone usar recordatorios, aunque no sabe explicar por qué han aparecido».",
      "limite": "Discrepar con el entrevistador no demuestra falta de conciencia; juicio e insight no equivalen a una valoración global de capacidad para decidir."
    },
    {
      "id": "seguridad-sintesis",
      "title": "Seguridad y síntesis",
      "objetivo": "Identificar necesidades de seguridad y cerrar con datos, hipótesis provisionales y vacíos explícitos.",
      "como_explorar": "Pregunta directamente por deseo de morir, pensamientos de suicidio o autolesión, actualidad, intención, planificación, antecedentes y apoyos, así como otras preocupaciones pertinentes de seguridad, sin esperar a una etapa final si surge una preocupación inmediata.",
      "ejemplo": "Ejemplo ficticio: «Refiere haber deseado no despertar y niega intención actual; faltan datos para valorar seguridad, por lo que no se asigna una etiqueta automática».",
      "limite": "La negación puntual no garantiza seguridad: en atención real, cualquier peligro inmediato exige atención profesional y el protocolo local, y el resumen debe distinguir lo referido, lo observado, lo inferido y lo no evaluado."
    }
  ],
  "sources": [
    {
      "title": "APA · Psychiatric Evaluation of Adults (2015)",
      "url": "https://www.psychiatry.org/psychiatrists/practice/clinical-practice-guidelines/adults",
      "use": "Marco general de evaluación psiquiátrica, examen mental, contexto y formulación; no valida este recurso docente."
    },
    {
      "title": "NIMH · Adult Outpatient Brief Suicide Safety Assessment Guide",
      "url": "https://www.nimh.nih.gov/research/research-conducted-at-nimh/asq-toolkit-materials/adult-outpatient/adult-outpatient-brief-suicide-safety-assessment-guide",
      "use": "Distinción entre pensamientos actuales, intención, planificación, antecedentes y apoyos; guía profesional posterior a cribado positivo, cuyo instrumento y algoritmo no se administran aquí."
    }
  ],
  "review_status": "Redacción docente original. Fuentes primarias consultadas; revisión académica por Héctor Romo-Parra pendiente. No es una validación clínica."
}
;if(typeof module!=="undefined")module.exports=GUIDE;
