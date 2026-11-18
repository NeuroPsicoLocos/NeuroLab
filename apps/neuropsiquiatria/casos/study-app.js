(function () {
  'use strict';
  const data = JSON.parse(document.getElementById('study-data').textContent);
  const C = StudyCore, ids = Object.keys(data), state = C.create(ids);
  const articles = Object.fromEntries(ids.map(id => [id,document.getElementById(id)]));
  const systems = Object.fromEntries(ids.map(id => [id,articles[id].dataset.sys.split(' ')]));
  const select = document.getElementById('case-select');
  const status = document.getElementById('study-status');
  const panels = {};
  ids.forEach(id => {
    const panel = document.createElement('section'); panel.className='guide'; panel.setAttribute('aria-label','Recorrido guiado');
    articles[id].querySelector('.reading-analysis').before(panel); panels[id]=panel;
  });
  function el(tag, text, cls) { const x=document.createElement(tag); if (text !== undefined) x.textContent=text; if(cls)x.className=cls; return x; }
  function button(text,fn,cls) { const x=el('button',text,cls); x.type='button'; x.addEventListener('click',fn); return x; }
  function renderSummary(id,panel) {
    const report=C.summary(state,id,data), box=el('section',undefined,'case-results');
    box.setAttribute('aria-label','Resumen de respuestas');
    box.append(el('h3','Tu resumen del caso'));
    box.append(el('p',report.correct+' correctas · '+report.incorrect+' incorrectas · '+report.unanswered+' sin responder','results-total'));
    box.append(el('p','Se evalúan tus elecciones actuales según las claves del material. Puedes corregirlas. Consultar una solución no cuenta como responder; este resumen no es un examen ni certifica competencia clínica.','note'));
    const list=el('ol');
    report.rows.forEach(row=>{
      const item=el('li',undefined,'result-row '+row.status);
      item.append(el('h4','Paso '+(row.step+1)+': '+row.question));
      item.append(el('strong',row.status==='correct'?'✓ Correcta':row.status==='incorrect'?'✗ Incorrecta':'○ Sin responder'));
      item.append(el('p','Tu respuesta: '+(row.selected===null?'No seleccionaste una opción.':row.selected)));
      item.append(el('p','Respuesta esperada: '+row.expected));
      item.append(el('p','Por qué: '+row.explanation));
      if(row.consulted)item.append(el('p','Solución consultada durante este recorrido.','note'));
      item.append(button('Revisar paso '+(row.step+1),()=>{state.cases[id].step=row.step;renderGuide(id,true);}));
      list.append(item);
    });
    box.append(list);panel.append(box);
  }
  function renderGuide(id,focus) {
    const c=state.cases[id], q=data[id][c.step], panel=panels[id]; panel.replaceChildren();
    const heading=el('h3','Paso '+(c.step+1)+' de 6'); heading.tabIndex=-1; panel.append(heading);
    panel.append(el('p',Object.keys(c.answers).length+' de 6 decisiones respondidas · Puedes consultar la solución para avanzar.','guide-progress'));
    const group=el('fieldset'), legend=el('legend',q.q); group.append(legend);
    q.options.forEach((text,i) => {
      const label=el('label'), radio=document.createElement('input'); radio.type='radio'; radio.name=id+'-step-'+c.step; radio.value=String(i); radio.checked=c.answers[c.step]===i;
      radio.addEventListener('change',()=>{ C.answer(state,id,c.step,i,data); renderGuide(id,false); const chosen=panel.querySelector('input[value="'+i+'"]'); if(chosen)chosen.focus(); });
      label.append(radio,el('span',text)); group.append(label);
    }); panel.append(group);
    if(Object.hasOwn(c.answers,c.step)) {
      const ok=c.answers[c.step]===q.correct;
      const feedback=el('div',(ok?'Respuesta razonada: ':'Revisa tu elección: ')+q.feedback,'guide-feedback'+(ok?'':' needs-review'));
      feedback.setAttribute('role','status'); panel.append(feedback);
    }
    const actions=el('div',undefined,'guide-actions');
    const prev=button('Anterior',()=>{C.previous(state,id);renderGuide(id,true);}); prev.disabled=c.step===0;
    const reveal=button(c.revealed[c.step]?'Ocultar solución':'Consultar solución',()=>{if(c.revealed[c.step])delete c.revealed[c.step];else C.reveal(state,id); renderGuide(id,false);});
    reveal.setAttribute('aria-expanded',String(!!c.revealed[c.step]));
    const next=button(c.step===5?'Último paso':'Siguiente',()=>{C.next(state,id);renderGuide(id,true);},'next');next.disabled=!C.canNext(state,id);
    actions.append(prev,reveal,next,button('Reiniciar este caso',()=>{C.reset(state,id);renderGuide(id,true);})); panel.append(actions);
    if(c.revealed[c.step]) {
      const box=el('section',undefined,'guide-solution');box.append(el('h4','Solución consultable y límites'));
      const detail=articles[id].querySelectorAll('.reading-analysis > .clinical-section')[c.step];
      Array.from(detail.children).filter(x=>x.tagName!=='SUMMARY').forEach(x=>box.append(x.cloneNode(true)));panel.append(box);
    }
    if(c.step===5 && (Object.hasOwn(c.answers,c.step)||c.revealed[c.step]))renderSummary(id,panel);
    if(c.step===5)panel.append(el('p','Cierre: justifica una prioridad, cita un dato y expresa una incertidumbre. Este ejercicio no certifica competencia clínica.','note'));
    if(focus)heading.focus();
  }
  function render() {
    document.body.dataset.mode=state.mode;
    const allowed=C.visible(state,systems);
    if(!allowed.includes(state.active) && allowed.length) C.select(state,allowed[0]);
    Array.from(select.options).forEach(o=>{o.hidden=!allowed.includes(o.value);o.disabled=!allowed.includes(o.value);});select.value=state.active;
    ids.forEach(id=>{
      articles[id].hidden=state.mode==='guided'?id!==state.active:!allowed.includes(id);
      articles[id].querySelector('.reading-analysis').hidden=state.mode==='guided';
      panels[id].hidden=state.mode!=='guided';
    });
    document.getElementById('guided-mode').setAttribute('aria-pressed',String(state.mode==='guided'));
    document.getElementById('reading-mode').setAttribute('aria-pressed',String(state.mode==='reading'));
    document.getElementById('filter-status').textContent=allowed.length+' de 10 casos en el filtro. Imprimir incluye los diez.';
    status.textContent=state.mode==='guided'?'Modo guiado · '+select.options[select.selectedIndex].text:'Modo lectura · exposición clínica continua, sin cuestionario';
    if(state.mode==='guided')renderGuide(state.active,false);
  }
  select.addEventListener('change',()=>{C.select(state,select.value);render();articles[state.active].querySelector('h2').tabIndex=-1;articles[state.active].querySelector('h2').focus();});
  document.getElementById('guided-mode').addEventListener('click',()=>{C.mode(state,'guided');render();});
  document.getElementById('reading-mode').addEventListener('click',()=>{C.mode(state,'reading');render();});
  document.querySelectorAll('.chip[data-f]').forEach(chip=>chip.addEventListener('click',()=>{
    state.filter=chip.dataset.f;document.querySelectorAll('.chip[data-f]').forEach(x=>x.setAttribute('aria-pressed',String(x===chip)));render();
  }));
  document.querySelectorAll('.atlas a').forEach(a=>a.addEventListener('click',()=>{
    const id=a.getAttribute('href').slice(1);if(!articles[id])return;
    state.filter='all';C.select(state,id);document.querySelectorAll('.chip[data-f]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.f==='all')));render();
  }));
  let printSnapshot=null;
  window.addEventListener('beforeprint',()=>{
    if(printSnapshot)return;
    printSnapshot={articles:ids.map(id=>[articles[id],articles[id].hidden])};
    printSnapshot.articles.forEach(([x])=>x.hidden=false);
  });
  window.addEventListener('afterprint',()=>{
    if(!printSnapshot)return;printSnapshot.articles.forEach(([x,hidden])=>x.hidden=hidden);printSnapshot=null;
  });
  document.getElementById('print-all').addEventListener('click',()=>window.print());
  render();
})();
