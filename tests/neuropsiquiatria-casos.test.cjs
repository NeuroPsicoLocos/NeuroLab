const {test}=require('node:test'),a=require('node:assert/strict'),fs=require('node:fs');
const C=require('../apps/neuropsiquiatria/casos/state-core.js'),D=require('../apps/neuropsiquiatria/casos/questions.json'),ids=Object.keys(D);
for(const id of ids) {
 test(id+': six keys, counts, corrections, skipped solutions and reset',()=>{
  a.equal(D[id].length,6);const s=C.create(ids);
  a.equal(C.summary(s,id,D).unanswered,6);
  D[id].forEach((q,i)=>{a.ok(q.feedback);a.ok(q.options[q.correct]);C.answer(s,id,i,q.correct,D)});
  a.equal(C.summary(s,id,D).correct,6);
  D[id].forEach((q,i)=>C.answer(s,id,i,(q.correct+1)%q.options.length,D));
  a.equal(C.summary(s,id,D).incorrect,6);
  C.answer(s,id,0,D[id][0].correct,D);a.equal(C.summary(s,id,D).correct,1);
  C.reset(s,id);for(let i=0;i<6;i++){C.reveal(s,id);C.next(s,id)};
  const r=C.summary(s,id,D);a.equal(r.unanswered,6);a.equal(r.correct,0);a.ok(r.rows.every(x=>x.consulted));
  delete s.cases[id].revealed[5];a.ok(C.summary(s,id,D).rows[5].consulted);
  C.mode(s,'reading');a.equal(C.summary(s,id,D).unanswered,6);C.mode(s,'guided');
  C.reset(s,id);a.ok(C.summary(s,id,D).rows.every(x=>!x.consulted));a.equal(s.cases[id].step,0);
 });
}
test('integrated cases retain all readings, data and tested inline code; navigation resolves',()=>{
 const path=require('node:path'),crypto=require('node:crypto');const dir=path.resolve(__dirname,'../apps/neuropsiquiatria/casos');
 const html=fs.readFileSync(dir+'/index.html','utf8'),m=JSON.parse(fs.readFileSync(dir+'/verification.json','utf8'));
 const hash=x=>crypto.createHash('sha256').update(x).digest('hex');
 a.deepEqual([...html.matchAll(/<article\b[^>]*[\s\S]*?<\/article>/g)].map(x=>hash(x[0])),m.articles_sha256);a.equal(m.articles_sha256.length,10);
 for(const [f,h] of Object.entries(m.modules_sha256)){a.equal(hash(fs.readFileSync(dir+'/'+f)),h);if(f.endsWith('.js'))a.ok(html.includes(fs.readFileSync(dir+'/'+f,'utf8').trim()));}
 a.deepEqual(JSON.parse(html.match(/<script id="study-data" type="application\/json">([\s\S]*?)<\/script>/)[1]),D);
 a.doesNotMatch(html,/IN4/i);a.match(html,/href="\.\.\/\.\.\/\.\.\/"/);a.ok(fs.existsSync(path.resolve(dir,'../../../index.html')));
 a.match(fs.readFileSync(dir+'/../index.html','utf8'),/href="casos\/"/);
});
