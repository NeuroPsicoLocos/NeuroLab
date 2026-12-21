"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type Lang = "es" | "en";
type Color = "red" | "green" | "blue";
type Result = { id:"search"|"stroop"|"vigilance"|"dual"; score:number; n:number; errors?:number; targets?:number };
const localeKey="simulab-language-0.1";
const colors: Record<Color,[string,string]>={red:["ROJO","RED"],green:["VERDE","GREEN"],blue:["AZUL","BLUE"]};
const initialLang=():Lang=>{
  const q=new URLSearchParams(window.location.search).get("lang");
  if(q==="es" || q==="en")return q;
  try{return localStorage.getItem(localeKey)==="en"?"en":"es"}catch{return "es"}
};

const searchItems = ["R","B","P","R","B","R","P","B","R","P","B","R","P","B","R","B","P","R","B","R","P","R","B","P"];
const stroopTrials = [
  {word:"red" as Color, ink:"#2ea36a", answer:"green" as Color},
  {word:"blue" as Color, ink:"#e8493f", answer:"red" as Color},
  {word:"green" as Color, ink:"#3c68df", answer:"blue" as Color},
  {word:"red" as Color, ink:"#3c68df", answer:"blue" as Color},
  {word:"blue" as Color, ink:"#2ea36a", answer:"green" as Color},
];

export default function Home(){
  const [stage,setStage]=useState(0);
  const [lang,setLang]=useState<Lang>(initialLang);
  const locked=stage>0&&stage<5;
  const tr=(es:string,en:string)=>lang==="en"?en:es;
  const color=(id:Color)=>tr(...colors[id]);
  const resultLabel=(r:Result)=>({search:tr("Atención selectiva","Selective attention"),stroop:tr("Control de interferencia","Interference control"),vigilance:tr("Vigilancia","Vigilance"),dual:tr("Atención dividida","Divided attention")}[r.id]);
  const resultNote=(r:Result)=>{
    if(r.id==="search")return tr(`${r.n}/${r.targets} objetivos · ${r.errors} falsas alarmas`,`${r.n}/${r.targets} targets · ${r.errors} false alarms`);
    if(r.id==="vigilance")return tr(`${r.n} detecciones · ${r.errors} falsas alarmas`,`${r.n} hits · ${r.errors} false alarms`);
    if(r.id==="stroop")return tr(`${r.n}/5 respuestas por color de tinta`,`${r.n}/5 correct by ink color`);
    return tr(`${r.n}/5 combinaciones correctas`,`${r.n}/5 correct combinations`);
  };
  useEffect(()=>{
    document.documentElement.lang=lang;
    document.title=tr("Laboratorio de atención · NeuroLab","Attention Lab · NeuroLab");
    const onLanguage=(e:Event)=>{
      const next=(e as CustomEvent).detail?.lang ?? (e as CustomEvent).detail?.language;
      if(!locked&&(next==="es"||next==="en"))setLang(next);
    };
    window.addEventListener("simulab:languagechange",onLanguage);
    return()=>window.removeEventListener("simulab:languagechange",onLanguage);
  },[lang,locked]);
  function chooseLang(next:Lang){
    if(locked || next===lang)return;
    setLang(next);
    try{localStorage.setItem(localeKey,next)}catch{}
    const url=new URL(window.location.href);
    if(url.searchParams.has("lang")){
      url.searchParams.set("lang",next);
      window.history.replaceState(null,"",url);
    }
    window.dispatchEvent(new CustomEvent("simulab:languagechange",{detail:{language:next}}));
  }
  const [results,setResults]=useState<Result[]>([]);
  const [picked,setPicked]=useState<number[]>([]);
  const [sawTriangle,setSawTriangle]=useState<boolean|null>(null);
  const [stroop,setStroop]=useState(0);
  const [stroopCorrect,setStroopCorrect]=useState(0);
  const [vigilance,setVigilance]=useState(0);
  const [hits,setHits]=useState(0);
  const [falseAlarms,setFalseAlarms]=useState(0);
  const [signal,setSignal]=useState(false);
  const [dual,setDual]=useState(0);
  const [dualCorrect,setDualCorrect]=useState(0);
  const [elapsed,setElapsed]=useState(0);
  const hitRef=useRef(0);
  const alarmRef=useRef(0);

  useEffect(()=>{if(stage>0&&stage<6){const t=setInterval(()=>setElapsed(v=>v+1),1000);return()=>clearInterval(t)}},[stage]);
  useEffect(()=>{if(stage!==3)return; const t=setInterval(()=>{setVigilance(v=>{if(v>=11){clearInterval(t);return v} return v+1}); setSignal(Math.random()<.32)},650); return()=>clearInterval(t)},[stage]);

  const total=useMemo(()=>results.reduce((a,b)=>a+b.score,0),[results]);
  const add=(r:Result,next:number)=>{setResults(x=>[...x,r]);setElapsed(0);setStage(next)};

  function finishSearch(){const targets=searchItems.filter(x=>x==="R").length;const correct=picked.filter(i=>searchItems[i]==="R").length;const errors=picked.length-correct;const score=Math.max(0,Math.round((correct/targets)*100-errors*8));add({id:"search",score,n:correct,targets,errors},1.5)}
  function answerStroop(a:Color){const ok=a===stroopTrials[stroop].answer;setStroopCorrect(v=>v+(ok?1:0));if(stroop===stroopTrials.length-1){const n=stroopCorrect+(ok?1:0);add({id:"stroop",score:n*20,n},3)}else setStroop(v=>v+1)}
  function vigilanceTap(){if(signal){hitRef.current+=1;setHits(hitRef.current);setSignal(false)}else{alarmRef.current+=1;setFalseAlarms(alarmRef.current)}}
  useEffect(()=>{if(stage===3&&vigilance>=11){const h=hitRef.current;const f=alarmRef.current;const score=Math.max(0,Math.min(100,h*25-f*12));const t=setTimeout(()=>{setResults(x=>[...x,{id:"vigilance",score,n:h,errors:f}]);setElapsed(0);setStage(4)},700);return()=>clearTimeout(t)}},[vigilance,stage]);
  const dualTrials=[{n:3,w:["casa","house"] as const,odd:true,animal:false},{n:8,w:["perro","dog"] as const,odd:false,animal:true},{n:5,w:["mesa","table"] as const,odd:true,animal:false},{n:2,w:["gato","cat"] as const,odd:false,animal:true},{n:7,w:["caballo","horse"] as const,odd:true,animal:true}];
  function dualAnswer(odd:boolean,animal:boolean){const t=dualTrials[dual];const ok=odd===t.odd&&animal===t.animal;setDualCorrect(v=>v+(ok?1:0));if(dual===dualTrials.length-1){const n=dualCorrect+(ok?1:0);add({id:"dual",score:n*20,n},5)}else setDual(v=>v+1)}
  function restart(){setStage(0);setResults([]);setPicked([]);setSawTriangle(null);setStroop(0);setStroopCorrect(0);setVigilance(0);setHits(0);setFalseAlarms(0);hitRef.current=0;alarmRef.current=0;setSignal(false);setDual(0);setDualCorrect(0);setElapsed(0)}

  return <main className={`stage-${String(stage).replace(".","-")}`} data-triangle-seen={String(sawTriangle)}>
    <a className="back-link" href={window.location.protocol==="file:" ? `https://neurolab.neuropsicolocos.com/?lang=${lang}#aprender` : `../../?lang=${lang}#aprender`}>{tr("← NeuroLab · Aprender","← NeuroLab · Learn")}</a>
    <header><a href="#" className="logo"><i/>{tr("LABORATORIO DE ATENCIÓN","ATTENTION LAB")}</a><div className="steps">{[1,2,3,4].map((x,i)=><span key={x} className={stage>=i+1?"on":""}>{String(x).padStart(2,"0")}</span>)}</div><span className="timer">{stage>0&&stage<5?`${String(Math.floor(elapsed/60)).padStart(2,"0")}:${String(elapsed%60).padStart(2,"0")}`:"NEUROLAB"}</span></header>
    <div className="language-control" role="group" aria-label={tr("Idioma","Language")}><button type="button" lang="es" aria-label="Español" aria-pressed={lang==="es"} disabled={locked} onClick={()=>chooseLang("es")}>ES</button><button type="button" lang="en" aria-label="English" aria-pressed={lang==="en"} disabled={locked} onClick={()=>chooseLang("en")}>EN</button>{locked&&<small>{tr("Idioma fijo durante el reto","Language locked during the challenge")}</small>}</div>

    {stage===0&&<section className="intro screen"><div className="noise"/><div className="introCopy"><span className="kicker">{tr("EXPERIMENTO 01 · MÓDULO III","EXPERIMENT 01 · MODULE III")}</span><h1>{tr("Esta página intentará","This page will try")}<br/><em>{tr("hacerte fallar.","to trip you up.")}</em></h1><p>{tr("No cierres otras aplicaciones. No silencies tu teléfono.","Leave your other apps open. Don’t silence your phone.")}<br/>{tr("Solo presta atención… si puedes.","Just pay attention… if you can.")}</p><button onClick={()=>setStage(1)}>{tr("ACEPTO EL RETO","TAKE THE CHALLENGE")} <b>↗</b></button><small>{tr("Duración aproximada: 3 minutos · No es una prueba diagnóstica · No se guardan ni envían respuestas","About 3 minutes · Not a diagnostic test · No answers are saved or sent")}</small></div><div className="focusOrb"><div/><span>{tr("CONCÉNTRATE","FOCUS")}</span><b>?</b></div><div className="scrollHint">{tr("DESLIZA PARA ENTRAR","SCROLL TO BEGIN")} <i/></div></section>}

    {stage===1&&<section className="challenge screen"><div className="challengeHead"><span>{tr("01 / ATENCIÓN SELECTIVA","01 / SELECTIVE ATTENTION")}</span><h2>{tr("Encuentra todas las letras ","Find every letter ")}<b>R</b></h2><p>{tr("Ignora lo demás. Toca cada R y termina cuando estés seguro.","Ignore everything else. Tap each R, then finish when you’re ready.")}</p></div><div className="searchGrid">{searchItems.map((x,i)=><button key={i} onClick={()=>setPicked(p=>p.includes(i)?p.filter(k=>k!==i):[...p,i])} aria-pressed={picked.includes(i)} className={picked.includes(i)?"picked":""}>{x}</button>)}<i className="triangle" aria-hidden="true"/></div><button className="finish" onClick={finishSearch}>{tr("TERMINÉ →","DONE →")}</button></section>}

    {stage===1.5&&<section className="reveal screen"><span className="kicker">{tr("PREGUNTA INESPERADA","SURPRISE QUESTION")}</span><h2>{tr("Mientras buscabas las letras…","While you were looking for letters…")}<br/><em>{tr("¿viste el triángulo rojo?","did you see the red triangle?")}</em></h2><div className="binary"><button onClick={()=>{setSawTriangle(true);setStage(2)}}>{tr("SÍ, LO VI","YES, I SAW IT")}</button><button onClick={()=>{setSawTriangle(false);setStage(2)}}>{tr("NO LO VI","I DIDN’T SEE IT")}</button></div><p>{tr("Tu respuesta no modifica la puntuación. Modifica la pregunta.","Your answer doesn’t change your score. It changes the question.")}</p></section>}

    {stage===2&&<section className="challenge stroopScreen screen"><div className="challengeHead"><span>{tr("02 / CONTROL DE INTERFERENCIA","02 / INTERFERENCE CONTROL")}</span><h2>{tr("Responde al ","Name the ")}<b>{tr("color","ink color")}</b>{tr(", no a la palabra",", not the word")}</h2><p>{tr("Hazlo tan rápido como puedas.","Respond as quickly as you can.")}</p></div><div className="trialCount">{stroop+1} / {stroopTrials.length}</div><div className="stroopWord" style={{color:stroopTrials[stroop].ink}}>{color(stroopTrials[stroop].word)}</div><div className="colorButtons">{(["red","green","blue"] as const).map(x=><button key={x} onClick={()=>answerStroop(x)}>{color(x)}</button>)}</div></section>}

    {stage===3&&<section className="challenge vigilanceScreen screen"><div className="challengeHead"><span>{tr("03 / VIGILANCIA","03 / VIGILANCE")}</span><h2>{tr("Responde cuando aparezca el punto","Respond when the dot lights up")}</h2><p>{tr("Espera. No anticipes. Toca el círculo solo cuando cambie.","Wait. Don’t anticipate. Tap the circle only when it changes.")}</p></div><button aria-label={tr("Responder al punto luminoso","Respond to the light")} className={`vigilanceOrb ${signal?"signal":""}`} onClick={vigilanceTap}><i/></button><div className="sequence">{Array.from({length:12}).map((_,i)=><i key={i} className={i<=vigilance?"done":""}/>)}</div></section>}

    {stage===4&&<section className="challenge dualScreen screen"><div className="challengeHead"><span>{tr("04 / ATENCIÓN DIVIDIDA","04 / DIVIDED ATTENTION")}</span><h2>{tr("Dos reglas. Una sola respuesta.","Two rules. One answer.")}</h2><p>{tr("Indica si el número es impar y si la palabra es un animal.","Say whether the number is odd and whether the word names an animal.")}</p></div><div className="dualStim"><b>{dualTrials[dual].n}</b><span>{tr(...dualTrials[dual].w)}</span></div><div className="dualGrid">{[[true,true],[true,false],[false,true],[false,false]].map(([o,a])=><button key={`${o}${a}`} onClick={()=>dualAnswer(o,a)}><b>{o?tr("IMPAR","ODD"):tr("PAR","EVEN")}</b><span>{a?tr("ANIMAL","ANIMAL"):tr("NO ANIMAL","NOT AN ANIMAL")}</span></button>)}</div></section>}

    {stage===5&&<section className="results screen"><div className="resultTop"><span className="kicker">{tr("EL EXPERIMENTO TERMINÓ","THE EXPERIMENT IS OVER")}</span><h2>{tr("Tu capacidad no cambió.","Your ability didn’t change.")}<br/><em>{tr("La tarea sí.","The task did.")}</em></h2><p>{tr("Un resultado bajo no explica por sí mismo el mecanismo. Describe una conducta bajo condiciones específicas.","A low score alone doesn’t explain the mechanism. It describes behavior under specific conditions.")}</p></div><div className="resultGrid"><div className="scoreDial"><strong>{Math.round(total/4)}</strong><span>{tr("PUNTUACIÓN DIDÁCTICA","DEMO SCORE")}<br/>{tr("DE ESTA EXPERIENCIA","FOR THIS SESSION")}</span><small>{tr("NO DIAGNÓSTICO","NOT A DIAGNOSIS")}</small></div><div className="resultBars">{results.map(r=><div key={r.id}><span>{resultLabel(r)}</span><div><i style={{width:`${r.score}%`}}/></div><b>{resultNote(r)}</b></div>)}</div></div><p className="educational-note">{tr("Puntuaciones arbitrarias para ilustrar tareas: no son baremos, percentiles ni medidas validadas de capacidad. La vigilancia es una demostración breve, no una evaluación sostenida. No compares estos valores entre personas.","These illustrative scores aren’t norms, percentiles, or validated measures of ability. Vigilance here is a brief demonstration, not a sustained assessment. Don’t compare scores across people.")}</p><button className="nextReveal" onClick={()=>setStage(6)}>{tr("¿QUÉ SIGNIFICA ESTO? →","WHAT DOES THIS MEAN? →")}</button></section>}

    {stage===6&&<section className="clinical screen"><div className="clinicalIntro"><span className="kicker">{tr("DEL JUEGO A LA CLÍNICA","FROM GAME TO CLINIC")}</span><h2>{tr("“Me distraigo” no es un diagnóstico.","“I get distracted” is not a diagnosis.")}</h2><p>{tr("El mismo resultado puede emerger por mecanismos distintos. La tarea genera un dato; la historia clínica construye su significado.","Different mechanisms can produce the same result. The task gives you one data point; the clinical history helps you interpret it.")}</p></div><div className="hypotheses">{[[tr("ALERTAMIENTO","ALERTNESS"),tr("¿Estaba suficientemente activado?","Were they alert enough?")],[tr("VIGILANCIA","VIGILANCE"),tr("¿Pudo sostener el estado atencional?","Could they sustain attention?")],[tr("SELECCIÓN","SELECTION"),tr("¿Filtró estímulos irrelevantes?","Did they filter out irrelevant stimuli?")],[tr("CONTROL","CONTROL"),tr("¿Inhibió la respuesta dominante?","Did they inhibit the dominant response?")],[tr("FATIGA","FATIGUE"),tr("¿El rendimiento cayó con el tiempo?","Did performance decline over time?")],[tr("VELOCIDAD","SPEED"),tr("¿Respondió lento pero con precisión?","Were responses slow but accurate?")]].map(([a,b],i)=><article key={a}><span>0{i+1}</span><h3>{a}</h3><p>{b}</p></article>)}</div><div className="elena"><div><span>{tr("VIÑETA DOCENTE","TEACHING VIGNETTE")}</span><h3>{tr("Elena, 58 años","Elena, age 58")}</h3><p>{tr("“Pierdo el hilo en conversaciones largas y cometo errores en el trabajo.”","“I lose track during long conversations and make mistakes at work.”")}</p></div><div><b>{tr("Tu primera decisión clínica","Your first clinical decision")}</b><p>{tr("¿Es un problema atencional, de velocidad, fatiga, estado afectivo o el inicio de otro proceso?","Is it attention, processing speed, fatigue, mood, or the start of another process?")}</p><button onClick={()=>setStage(7)}>{tr("ABRIR LA PREGUNTA →","EXPLORE THE QUESTION →")}</button></div></div></section>}

    {stage===7&&<section className="finalScreen screen"><span className="kicker">{tr("LA PREGUNTA CORRECTA CAMBIA TODO","THE RIGHT QUESTION CHANGES EVERYTHING")}</span><h2>{tr("No preguntes solamente","Don’t just ask")}<br/><em>{tr("“¿qué prueba salió baja?”","“which test score was low?”")}</em></h2><h3>{tr("Pregunta: ¿qué proceso, bajo qué condiciones y con qué impacto funcional?","Ask: Which process, under what conditions, and with what impact on daily life?")}</h3><div className="model"><span>{tr("HALLAZGO","FINDING")}</span><b>→</b><span>{tr("HIPÓTESIS","HYPOTHESIS")}</span><b>→</b><span>{tr("SIGUIENTE DATO","NEXT DATA POINT")}</span></div><p>{tr("Semana 2 · Atención y control atencional","Week 2 · Attention and attentional control")}<br/>{tr("Módulo III — Procesos Cognitivos y Ejecutivos","Module III · Cognitive and Executive Processes")}</p><button onClick={restart}>{tr("REPETIR EXPERIENCIA","TRY AGAIN")}</button></section>}
  </main>
}
