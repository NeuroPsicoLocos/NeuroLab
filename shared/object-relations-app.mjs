import {labs, common} from './object-relations-content.mjs';
import {bionModel,winnicottModel,STAGES} from './object-relations-engine.mjs';
const key=document.body.dataset.lab, c=labs[key], i18n=window.SimuLabI18n.createI18n(), lang=i18n.language;
if(!c)throw Error('Unknown teaching laboratory');
const tr=v=>v[lang], $=id=>document.getElementById(id);
const txt=(id,val)=>{$(id).textContent=tr(val)};
let scene=0,response=0,stage=0,answer=-1,timer=null;
document.documentElement.lang=lang;
document.title=tr(c.title)+' · NeuroLab';
$('psyHome').href='../../?lang='+lang+'#klein-category';
$('psyHome').setAttribute('aria-label',tr(common.catalog));
$('psyLanguage').setAttribute('aria-label',tr(common.language));
for(const btn of document.querySelectorAll('[data-language]')){
  btn.setAttribute('aria-pressed',String(btn.dataset.language===lang));
  btn.addEventListener('click',()=>{
    if(btn.dataset.language===lang)return;
    i18n.setLanguage(btn.dataset.language,{updateUrl:false});
    const u=new URL(location.href);u.searchParams.set('lang',btn.dataset.language);location.assign(u.href);
  });
}
for(const [id,value] of Object.entries({kicker:c.kicker,title:c.title,lede:c.lede,beta:common.beta,caution:common.caution,owner:common.owner,'diagram-title':c.diagram,interpretation:common.interpretation,sceneLabel:common.scene,fictional:common.fictional,responseLabel:common.response,mathLabel:common.math,rule:c.rule,jumpDiagram:common.choose,conceptTitle:common.concepts,reflection:common.reflection,question:c.quiz.q,refs:common.refs,noData:common.noData,restart:common.restart,related:common.related,footOwner:common.owner,footLimit:common.caution,prev:common.earlier,next:common.next,reset:common.reset,backCatalog:common.catalog,klein:common.same,otherLab:c.crossName})){txt(id,value)}
$('backCatalog').href='../../?lang='+lang+'#klein-category';
$('klein').href='../mundo-interno/?lang='+lang;
$('otherLab').href='../'+c.cross+'/?lang='+lang;
function node(tag, text, cls){const el=document.createElement(tag);if(text!==undefined)el.textContent=text;if(cls)el.className=cls;return el;}
function buttons(id,items,selected,handler,cls='choice'){
  const parent=$(id);
  if(!parent.children.length){items.forEach((item,n)=>{
    const b=node('button',undefined,cls);b.type='button';
    if(cls==='stagebutton'){b.append(node('span','0'+(n+1)),node('strong',tr(item)))}else b.textContent=tr(item);
    b.addEventListener('click',()=>handler(n));parent.append(b);
  });}
  [...parent.children].forEach((b,n)=>b.setAttribute('aria-pressed',String(n===selected)));
}
function stop(){if(timer!==null){clearInterval(timer);timer=null;}txt('play',common.play);}
function setStage(s){stop();stage=s;render();}
function play(){if(timer!==null){stop();return;}if(stage>=STAGES-1)stage=0;render();txt('play',common.pause);timer=setInterval(()=>{if(stage>=STAGES-1){stop();return;}stage++;render();if(stage>=STAGES-1)stop();},1300);}
$('prev').addEventListener('click',()=>setStage(Math.max(0,stage-1)));
$('next').addEventListener('click',()=>setStage(Math.min(STAGES-1,stage+1)));
$('reset').addEventListener('click',()=>{stop();scene=0;response=0;stage=0;answer=-1;render();renderQuiz();});
$('play').addEventListener('click',play);txt('play',common.play);
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
function renderQuiz(){
  buttons('answers',c.quiz.options,answer,n=>{answer=n;renderQuiz();},'answerButton');
  $('feedback').replaceChildren();
  if(answer<0)$('feedback').textContent=tr(common.answer);
  else $('feedback').append(node('strong',tr(answer===c.quiz.correct?common.good:common.rethink)+': '),document.createTextNode(tr(c.quiz.explanation)));
}
c.concepts.forEach((v,i)=>{let a=node('article',undefined,'concept');a.append(node('div','0'+(i+1),'num'),node('h3',tr(v.term)),node('p',tr(v.def)));$('concepts').append(a);});
c.sources.forEach(([label,link])=>{let li=node('li'),a=node('a',label);a.href=link;a.rel='noopener noreferrer';a.target='_blank';li.append(a);$('sourceList').append(li);});
const colors=key==='bion'?['#eeb47e','#76c6ca','#66cdbf','#eeb47e','#d9a1ae']:['#82c9dd','#c5b2f0','#f4ca95','#ead8b4','#9ed7ce'];
c.labels.forEach((l,i)=>{const s=node('span'),iEl=node('i');iEl.style.background=colors[i];s.append(iEl,document.createTextNode(tr(l)));$('legend').append(s);});
const NS='http://www.w3.org/2000/svg';
const svg=(tag,attrs={})=>{const el=document.createElementNS(NS,tag);for(const [k,v] of Object.entries(attrs))el.setAttribute(k,String(v));return el;};
function add(parent,tag,attrs){const e=svg(tag,attrs);parent.append(e);return e;}
function label(parent,x,y,text,klass='primary-svg-label'){const t=add(parent,'text',{x,y,'text-anchor':'middle',class:klass});t.textContent=text;return t;}
const canvas=svg('svg',{viewBox:'0 0 680 370',role:'img','aria-labelledby':'svgTitle svgDesc'});
const svgTitle=add(canvas,'title',{id:'svgTitle'});svgTitle.textContent=tr(c.diagram);
const svgDesc=add(canvas,'desc',{id:'svgDesc'});$('diagram').append(canvas);
const defs=add(canvas,'defs',{});
const grad=(id,stops,attrs={})=>{const g=add(defs,'linearGradient',{id,x1:'0%',y1:'0%',x2:'100%',y2:'100%',...attrs});for(const [off,color,opacity]of stops)add(g,'stop',{offset:off,'stop-color':color,'stop-opacity':opacity});};
grad('bowl',[['0%','#31685e',.42],['100%','#093141',.7]]);
grad('inside',[['0%','#1b5d76',.72],['100%','#113145',.25]]);
grad('outside',[['0%','#62558d',.66],['100%','#2f2549',.25]]);
grad('space',[['0%','#eaca92',.25],['100%','#f4ca95',.65]],{x1:'0%',y1:'0%',x2:'0%',y2:'100%'});
const grid=add(defs,'pattern',{id:'grid',width:27,height:27,patternUnits:'userSpaceOnUse'});
add(grid,'path',{d:'M 27 0 L 0 0 0 27',fill:'none',stroke:'#244656','stroke-width':.55,opacity:.55});
add(canvas,'rect',{width:680,height:370,fill:'url(#grid)'});
const main=add(canvas,'g',{});
const tokenEls=[];
let lantern,bridge,objectGroup,hold;
if(key==='bion'){
  label(main,105,38,tr(c.labels[0]));label(main,340,38,tr(c.labels[1]));label(main,566,38,tr(c.labels[2]));
  add(main,'rect',{x:25,y:59,width:160,height:236,rx:26,fill:'#392e2a','fill-opacity':.29,stroke:'#835e49','stroke-opacity':.65});
  add(main,'rect',{x:495,y:59,width:160,height:236,rx:26,fill:'#163e42','fill-opacity':.41,stroke:'#4a8b83','stroke-opacity':.8});
  add(main,'path',{d:'M194 178 C220 178 223 155 250 155 M431 155 C452 155 460 178 489 178',fill:'none',stroke:'#76c6ca','stroke-width':2,class:'pathline'});
  add(main,'path',{d:'M247 83 Q340 56 433 83 L449 176 Q429 270 340 285 Q251 270 231 176 Z',fill:'url(#bowl)',stroke:'#78c5bb','stroke-width':1.7});
  add(main,'ellipse',{cx:340,cy:83,rx:93,ry:16,fill:'#112a35',stroke:'#79c8c3','stroke-width':1.4});
  add(main,'path',{d:'M258 105 Q340 135 422 105 M262 246 Q340 274 418 246',fill:'none',stroke:'#79c8c3','stroke-opacity':.4,'stroke-width':1.1});
  add(main,'path',{d:'M422 283 C480 332 530 337 616 311',fill:'none',stroke:'#d9a381','stroke-width':1.7,class:'pathline'});
  label(main,340,318,tr(key==='bion'?c.labels[3]:c.labels[0]),'sub-svg-label');
  label(main,562,354,tr(c.labels[4]),'sub-svg-label');
  for(let n=0;n<12;n++){
    let g=add(main,'g',{class:'token'});let q=add(g,'path',{d:'M-11 -5 L-4 -13 L2 -9 L12 -12 L10 -1 L14 5 L5 13 L-3 9 L-12 12 L-9 3 Z',fill:'#eeb47e',stroke:'#ffe7ba','stroke-width':.8});
    let cir=add(g,'circle',{r:12,fill:'#66cdbf',stroke:'#e8fffa','stroke-width':1.2});let sm=add(g,'text',{'text-anchor':'middle',y:4,fill:'#083638','font-size':12});sm.textContent='α';sm.style.fill='#093b3b';sm.style.fontWeight='750';
    tokenEls.push({g,q,cir,sm});
  }
}else{
  label(main,182,32,tr(c.labels[0]));label(main,499,32,tr(c.labels[1]));
  hold=add(main,'path',{d:'M96 279 Q40 165 102 86 Q158 39 340 52 Q526 39 579 86 Q641 165 584 279 Q535 328 340 319 Q145 328 96 279 Z',fill:'none',stroke:'#9ed7ce','stroke-width':2.5,class:'region','stroke-dasharray':'11 8',opacity:.9});
  add(main,'path',{d:'M91 195 Q59 116 132 71 Q201 34 272 91 Q306 115 322 173 Q313 233 275 271 Q195 323 130 278 Q87 253 91 195 Z',fill:'url(#inside)',stroke:'#82c9dd','stroke-width':1.7});
  add(main,'path',{d:'M589 195 Q621 116 548 71 Q479 34 408 91 Q374 115 358 173 Q367 233 405 271 Q485 323 550 278 Q593 253 589 195 Z',fill:'url(#outside)',stroke:'#c5b2f0','stroke-width':1.7});
  for(const X of [180,500]){
    add(main,'circle',{cx:X,cy:143,r:23,fill:'none',stroke:X===180?'#82c9dd':'#c5b2f0','stroke-width':2});
    add(main,'path',{d:`M${X-41} 227 Q${X-37} 178 ${X} 178 Q${X+37} 178 ${X+41} 227`,fill:'none',stroke:X===180?'#82c9dd':'#c5b2f0','stroke-width':2,'stroke-linecap':'round'});
  }
  bridge=add(main,'ellipse',{cx:340,cy:172,rx:55,ry:93,fill:'url(#space)',stroke:'#f4ca95','stroke-width':1.7,class:'region'});
  label(main,340,68,tr(c.labels[2]));
  objectGroup=add(main,'g',{class:'token'});
  lantern=add(objectGroup,'g',{});
  label(main,340,346,tr(c.labels[4]),'sub-svg-label');
}
function tokenPos(cx,cy,k){return [cx+(k%3-1)*35,cy+(Math.floor(k/3)-1.5)*37];}
function drawBion(m){
  tokenEls.forEach((t,n)=>{
    const active=n<m.n, alpha=n<m.alpha, returned=n>=m.n-m.returned;
    let pos=tokenPos(m.stage===0?105:340,176,n);
    if(alpha)pos=tokenPos(566,170,n);
    if(returned){const j=n-(m.n-m.returned);pos=[510+(j%5)*29,306+Math.floor(j/5)*25];}
    t.g.style.opacity=active?'1':'0';t.g.style.transform=`translate(${pos[0]}px,${pos[1]}px)`;
    t.q.style.display=alpha?'none':'';t.cir.style.display=alpha?'':'none';t.sm.style.display=alpha?'':'none';
    t.q.setAttribute('fill',returned?'#d9a1ae':'#eeb47e');
  });
  svgDesc.textContent=[tr(c.stages[m.stage].text),...c.metrics.map((v,n)=>tr(v)+': '+[m.n,m.alpha,m.beta,m.returned][n])].join(' · ');
  $('metrics').replaceChildren(...[m.n,m.alpha,m.beta,m.returned].map((v,n)=>{let a=node('div',undefined,'metric');a.append(node('b',String(v)),node('span',tr(c.metrics[n])));return a;}));
}
function drawWinnicott(m){
  bridge.setAttribute('rx',m.width/2);bridge.setAttribute('cx',340+m.offset*.18);bridge.setAttribute('opacity',m.width<20?.42:1);
  hold.setAttribute('opacity',stage===0?.9:response===0?.95:response===1?.55:.23);
  hold.setAttribute('stroke-dasharray',stage===0?'11 8':response===0?'none':response===1?'4 8':'2 16');
  objectGroup.style.transform=`translate(${m.objectX}px,${stage===0?213:184}px)`;
  lantern.replaceChildren();
  add(lantern,'circle',{r:37,fill:'#0e2434',stroke:'#f6d299','stroke-width':1.2,'stroke-opacity':.65});
  if(m.scene===0){
    add(lantern,'path',{d:'M-19 -12 Q-10 -23 1 -13 Q12 -20 20 -11 L18 16 Q6 7 -2 17 Q-12 7 -20 16 Z',fill:'#f6d299',stroke:'#fbeed1','stroke-width':1.2});
    add(lantern,'path',{d:'M-15 -5 Q0 3 15 -5 M-15 3 Q0 11 15 3',fill:'none',stroke:'#b08a53','stroke-width':1});
  }else if(m.scene===1){
    for(const [x,y,col]of [[-17,-7,'#82c9dd'],[2,-7,'#c5b2f0'],[-7,-24,'#f6d299']])add(lantern,'rect',{x,y,width:16,height:16,rx:2,fill:col,stroke:'#f7f7ec','stroke-width':.7});
    add(lantern,'rect',{x:-22,y:12,width:44,height:5,rx:2,fill:'#9ed7ce'});
  }else{
    add(lantern,'rect',{x:-18,y:-21,width:31,height:39,rx:3,fill:'#f1e5c7'});
    add(lantern,'path',{d:'M-13 6 Q-8 -13 -1 -3 Q5 9 9 -9',fill:'none',stroke:'#7d619e','stroke-width':2.3});
    add(lantern,'path',{d:'M17 9 L28 -9 24 -12 13 6 Z',fill:'#f6d299'});
  }
  label(lantern,0,56,tr(c.object[m.scene]),'sub-svg-label');
  svgDesc.textContent=tr(c.stages[m.stage].text)+' · '+tr(c.responses[response].desc);
  $('metrics').hidden=true;$('metrics').style.display='none';
}
function render(){
  buttons('scenes',c.scenes.map(x=>x.name),scene,n=>{stop();scene=n;stage=0;render();});
  buttons('responses',c.responses.map(x=>x.name),response,n=>{stop();response=n;render();});
  buttons('timeline',c.stages.map(x=>x.name),stage,setStage,'stagebutton');
  $('stepchip').textContent=tr(common.stage)+' '+(stage+1)+' / '+STAGES;
  txt('vignette',c.scenes[scene].text);txt('stageText',c.stages[stage].text);
  txt('responseText',c.responses[response].desc);txt('choiceExplanation',c.responses[response].desc);
  $('prev').disabled=stage===0;$('next').disabled=stage===STAGES-1;
  if(key==='bion')drawBion(bionModel(scene,response,stage));else drawWinnicott(winnicottModel(scene,response,stage));
}
render();renderQuiz();
