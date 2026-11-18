(function (root) {
  'use strict';
  function create(ids) {
    if (!ids.length || new Set(ids).size !== ids.length) throw Error('IDs inválidos');
    return { ids: ids.slice(), mode: 'guided', active: ids[0], filter: 'all', cases: Object.fromEntries(ids.map(id => [id, { step: 0, answers: {}, revealed: {}, consulted: {} }])) };
  }
  function requireCase(state, id) { if (!state.cases[id]) throw Error('Caso desconocido'); return state.cases[id]; }
  function select(state, id) { requireCase(state, id); state.active = id; }
  function mode(state, value) { if (!['guided', 'reading'].includes(value)) throw Error('Modo inválido'); state.mode = value; }
  function answer(state, id, step, option, data) {
    const c = requireCase(state, id), q = data[id] && data[id][step];
    if (!q || !Number.isInteger(option) || option < 0 || option >= q.options.length) throw Error('Respuesta inválida');
    c.answers[step] = option; return option === q.correct;
  }
  function reveal(state, id) { const c = requireCase(state,id); c.revealed[c.step] = true; c.consulted[c.step] = true; }
  function canNext(state,id) { const c = requireCase(state,id); return c.step < 5 && (Object.hasOwn(c.answers,c.step) || c.revealed[c.step]); }
  function next(state,id) { const c = requireCase(state,id); if (canNext(state,id)) c.step++; return c.step; }
  function previous(state,id) { const c = requireCase(state,id); c.step = Math.max(0,c.step-1); return c.step; }
  function reset(state,id) { requireCase(state,id); state.cases[id] = {step:0,answers:{},revealed:{},consulted:{}}; }
  function visible(state,sys) { return state.ids.filter(id => state.filter === 'all' || (sys[id] || []).includes(state.filter)); }
  function summary(state,id,data) {
    const c=requireCase(state,id);
    const rows=data[id].map((q,step)=>{
      const selected=c.answers[step], answered=Object.hasOwn(c.answers,step);
      return {step,question:q.q,selected:answered?q.options[selected]:null,
        expected:q.options[q.correct],explanation:q.feedback,
        status:!answered?'unanswered':selected===q.correct?'correct':'incorrect',
        consulted:!!c.consulted[step]};
    });
    return {rows,correct:rows.filter(r=>r.status==='correct').length,
      incorrect:rows.filter(r=>r.status==='incorrect').length,
      unanswered:rows.filter(r=>r.status==='unanswered').length};
  }
  const api = {create,select,mode,answer,reveal,canNext,next,previous,reset,visible,summary};
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.StudyCore = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
