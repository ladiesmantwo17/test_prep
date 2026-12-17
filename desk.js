'use strict';
const $ = id => document.getElementById(id);
const html = value => String(value ?? '').replaceAll('&','&amp;').replaceAll('<','&lt;')
  .replaceAll('>','&gt;').replaceAll('"','&quot;');
const view = $('view');
const chapters = ['','Overview of C','Expressions & operators','Fundamental types','Control flow',
  'Functions & recursion','Arrays, pointers & strings','Bitwise operations','Preprocessor',
  'Structures & unions','Linked structures','Input & output','Advanced applications'];
const icons = [
 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
 'M9 4H5v17h14V4h-4M9 2h6v5H9zM8 14l3 3 5-6',
 'M3 7l5 5-5 5M11 17h9',
 'M4 16L17 3l4 4L8 20H4zM14 6l4 4',
 'M12 8v5l3 2M9 2h6M12 2v3M12 5a8 8 0 1 0 .01 0',
 'M6 3h12v18l-6-4-6 4z',
 'M4 3h10l6 6v12H4zM14 3v6h6M8 13h8M8 17h6',
 'M2 8l10-5 10 5-10 5zM6 10v7q6 5 12 0v-7M22 8v8'
];
document.querySelectorAll('nav a').forEach((link,i)=>{
  link.insertAdjacentHTML('afterbegin','<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+icons[i]+'"/></svg>');
});
const state = {ratings:{},pins:{},results:{},drafts:{},exam:null};
try { Object.assign(state, JSON.parse(localStorage.getItem('c-desk-v2'))); } catch {}
function persist(){
  try { localStorage.setItem('c-desk-v2', JSON.stringify(state)); }
  catch { $('status').textContent='Storage unavailable. Keep this tab open.'; }
}
const diagnostics=questions.filter(q=>q.id.startsWith('d'));
const practice=questions.filter(q=>q.id.startsWith('p'));
const mock=questions.filter(q=>q.id.startsWith('m'));
const labels=['','Review','Core','High priority'];
const chapterOf=s=>Number(s[0].split('.')[0]);
const number=n=>String(n).padStart(2,'0');
const link=(path,label,style='')=>'<a class="btn '+style+'" href="#'+path+'">'+html(label)+'</a>';
const button=(action,label,style='')=>'<button data-do="'+html(action)+'" class="'+style+'">'+html(label)+'</button>';
const pin=id=>button('pin/'+id,state.pins[id]?'✓ On my sheet':'+ My sheet');
const header=(kicker,title)=>'<div class="eyebrow">'+html(kicker)+'</div><h1>'+html(title)+'</h1>';
const row=body=>'<div class="row toolbar">'+body+'</div>';
const opt=(value,name,chosen)=>'<option value="'+html(value)+'" '+(chosen?'selected':'')+'>'+html(name)+'</option>';
const traceFor=ch=>traces.findIndex(t=>t.ch===ch);
// Route to the closest worked example when a chapter contains multiple demos.
const demoByTopic = {
  '4.8':4,'4.9':4,'4.12':4,'4.15':4,'5.7':11,'6.2':10,'6.3':11,'6.4':10,
  '6.5':10,'6.6':5,'6.8':9,'6.10':10,'6.11':10,'6.16':7,'6.18':7,'12.6':9,
  d6:10,p2:4,p7:4,p9:11,p12:7,p19:9,p23:18,p24:18,p26:6,p27:6,p28:10,p30:7,
  m2:18,m4:4,m5:11,m7:6
};
const demo=(ch,id)=>'lab/'+(demoByTopic[id]??traceFor(ch));
const drillBySection={
  '2.9':'p3','2.10':'p4','4.4':'p25','4.9':'p7','4.16':'p8','5.7':'p9','5.14':'p10',
  '6.3':'p9','6.8':'p19','6.10':'p28','6.11':'p28','6.12':'p11','6.13':'p29',
  '6.16':'p12','6.18':'p30','7.2':'p14','8.8':'p16','9.2':'p17','10.2':'p20',
  '11.2':'p21','12.1':'p23','12.6':'p19'
};
const drill=id=>'practice/'+(drillBySection[id]??nextFor(Number(id.split('.')[0])).id);
const result=q=>state.results[q.id];
const gaps=()=>questions.filter(q=>result(q)?.weak);
const needsHelp=()=>sections.filter(s=>['learn','practice'].includes(state.ratings[s[0]])).sort((a,b)=>b[4]-a[4]);
const scored=q=>result(q)?.correct&&!result(q).weak;
const diagnosed=()=>diagnostics.filter(result).length;
const nextDiagnostic=()=>diagnostics.find(q=>!result(q))?.id;
const passed=ch=>questions.filter(q=>q.ch===ch && scored(q)).length;
function diagnosticReport(){
  const pending=diagnostics.filter(q=>!result(q));
  if(pending.length===diagnostics.length){
    return header('Diagnostic','No answers in this browser')+
      '<p>Return to the tab where you took the diagnostic, refresh it and select Diagnostic. Your results are saved in that browser profile and site address.</p>'+
      link('diagnostic/d1','Open questions');
  }
  // Prioritize pointer and call traces, followed by recurring expression and process questions.
  const priorities=[6,5,12,4,2,3,11,7,9,1,8,10];
  const drills=['','p1','p3','p6','p25','p10','p29','p14','p15','p17','p20','p21','p23'];
  const revisit=diagnostics.filter(q=>result(q)?.weak)
    .sort((a,b)=>priorities.indexOf(a.ch)-priorities.indexOf(b.ch));
  const clean=diagnostics.filter(scored);
  const summary=['C diagnostic · '+diagnosed()+'/12 attempted · '+clean.length+' correct without a pending retry'];
  const cards=revisit.map(q=>{
    const a=result(q);
    const reason=!a.value?'Teach me':!a.correct?'Missed':a.guess?'Guessed':'Delayed retry pending';
    summary.push('Q'+q.ch+' '+q.topic.split(' · ')[0]+' — '+reason+(a.value?' ('+a.value+')':''));
    return '<div class="line"><div class="spread"><b>'+html(q.topic)+'</b><mark>'+reason+'</mark></div>'+
      '<p>'+html(q.rule)+'</p>'+row(link(demo(q.ch,q.id),'Watch trace')+
      link('practice/'+drills[q.ch],'Try a variation','primary')+link('practice/'+q.id,'Retry Q'+q.ch))+'</div>';
  });
  if(pending.length)summary.push('Skipped chapters '+pending.map(q=>q.ch).join(', '));
  if(needsHelp().length)summary.push('Marked for review '+needsHelp().map(s=>s[0]).join(', '));
  return header('Diagnostic · Latest answers','Your next study block')+
    '<section class="box"><pre id="summary">'+html(summary.join('\n'))+'</pre>'+
    row(button('copyReport','Copy summary')+link('review/personal','My weak spots')+
      (pending.length?link('diagnostic/'+pending[0].id,'Finish diagnostic') : ''))+'</section>'+
    (cards.length?'<section class="box"><h2>Review in this order</h2>'+cards.join('')+'</section>':
      '<section class="box"><h2>Check a harder variation</h2>'+row(link('practice/p26','Recursive writes')+link('practice/p29','String pointers'))+'</section>')+
    '<section class="box"><h2>Correct without a pending retry</h2>'+clean.map(q=>'<a class="chapter line" href="#diagnostic/'+q.id+'">'+html(q.topic)+'</a>').join('')+'</section>';
}
function suggestion(){
  const due = gaps().find(q=>result(q).due<=Date.now());
  const missing=nextDiagnostic();
  if(missing) return ['Find your gaps','Try one short problem from each chapter. Choose “Teach me” whenever a concept is unfamiliar.','diagnostic/'+missing, diagnosed()?'Resume diagnostic':'Start diagnostic'];
  if(due) return ['Try a delayed retest',due.topic,'practice/'+due.id,'Try again'];
  const focus=needsHelp()[0];
  if(focus) return [focus[1],focus[2]+' · Review this section and test yourself on a fresh example.','map/'+chapterOf(focus)+'/'+focus[0],'Open section'];
  if(gaps().length) return ['Revisit a missed concept',gaps()[0].topic,demo(gaps()[0].ch,gaps()[0].id),'Open trace'];
  return ['Practice under time pressure','Eight new questions in 50 minutes. Save ten minutes to review.','exam','Open mock exam'];
}
function home(){
  const [title,body,path,action]=suggestion();
  const focus=needsHelp()[0];
  const firstGap=gaps()[0];
  const items=schedule.map(([time,name,route],i)=>{
    if(i===1){
      route=focus?'map/'+chapterOf(focus)+'/'+focus[0]:firstGap?demo(firstGap.ch,firstGap.id):demo(12);
      name=focus?.[1]||firstGap?.topic||'Learn process creation';
    }
    if(i===2)route='review/personal';
    return '<div class="line"><small>'+time+'</small><br>'+(route?'<a href="#'+route+'">'+name+' →</a>':name)+'</div>';
  }).join('');
  const list=chapters.slice(1).map((name,i)=>{
    const ch=i+1;
    const reviewed=sections.filter(s=>chapterOf(s)===ch&&state.ratings[s[0]]).length;
    const badge=gaps().some(q=>q.ch===ch)?'<mark>Revisit</mark>':passed(ch)>=2?'<em>2+ correct</em>':'';
    return '<a class="chapter line" href="#map/'+ch+'"><span class="number">'+number(ch)+'</span>'+name+badge+
      '<small>'+reviewed+' / '+sections.filter(s=>chapterOf(s)===ch).length+' rated</small></a>';
  }).join('');
  const metric=(name,value)=>'<div class="metric"><small>'+name+'</small><strong>'+value+'</strong></div>';
  return '<section class="hero"><div><div class="eyebrow">Korea University · 정보학</div><h1>'+html(title)+'</h1><p>'+html(body)+'</p><div class="row">'+
    link(path,action+' →','primary')+link('map','Browse all chapters')+'</div></div><div class="art" aria-hidden="true">C</div></section>'+
    '<div class="metrics"><a href="#diagnostic/results">'+metric('Diagnostic results →',diagnosed()+' / 12')+'</a>'+metric('Questions to retry',gaps().length)+metric('Latest mock',state.exam?.finished?state.exam.score+' / 100':'—')+'</div>'+
    '<div class="grid"><section class="box"><h2>Chapter progress</h2>'+list+'</section><section class="box"><h2>Four-hour plan</h2>'+items+'</section></div>';
}
function chapterSelect(ch){
  return '<select id="chapter" aria-label="Chapter">'+chapters.slice(1).map((name,i)=>opt(i+1,number(i+1)+' · '+name,ch===i+1)).join('')+'</select>';
}
function lesson(ch){
  const [rule,example,why]=lessons[ch];
  return '<div class="note"><b>Chapter foundations · '+html(chapters[ch])+'</b><p>'+html(rule)+'</p><pre>'+html(example)+'</pre>'+html(why)+'</div>';
}
function sectionCard(s,focus){
  const [id,name,ko,page,priority,example,explain]=s;
  const ch=chapterOf(s);
  const rating=state.ratings[id];
  const tags=[['know','I know it'],['practice','Needs practice'],['learn','Teach me'],['test','Test me']];
  const choices=tags.map(([key,label])=>button('rate/'+id+'/'+key,label,rating===key?'current':'')).join('');
  return '<section class="box" id="sec-'+id+'"><div class="spread"><small>§ '+id+' · p. '+page+'</small><em>'+labels[priority]+'</em></div>'+
    '<h2>'+html(name)+'</h2><small>'+html(ko)+'</small><pre>'+html(example)+'</pre>'+row(choices)+
    '<details '+(rating==='learn'||focus?'open':'')+'><summary>Explanation</summary><p>'+html(explain)+'</p>'+(rating==='learn'?lesson(ch):'')+
    row(link(demo(ch,id),'Worked example')+link(drill(id),'Related practice')+link('library/'+id,'Book page '+page)+pin(id))+'</details></section>';
}
function mapView(ch,focus){
  const list=sections.filter(s=>chapterOf(s)===ch);
  return header('A Book on C · '+sections.length+' sections','Chapter map')+
    row(chapterSelect(ch)+(ch>=7?link('learn/'+ch,'Guided lesson','primary'):'')+link('lab/'+traceFor(ch),'Watch demo')+link('practice/'+nextFor(ch).id,'Practice chapter'))+
    '<details class="box"><summary>Start this chapter from scratch</summary>'+lesson(ch)+link('lab/'+traceFor(ch),'Step through a demonstration')+'</details>'+
    '<p class="muted">Rate each example or try answering it before revealing the explanation. Priorities reflect the two most recent reconstructed papers.</p>'+
    list.map(s=>sectionCard(s,s[0]===focus)).join('')+
    link(ch===12?'home':'map/'+(ch+1),ch===12?'Overview':'Next chapter →','primary');
}
function source(code,line){
  return '<pre class="source">'+code.split('\n').map((part,i)=>'<span data-line="'+(i+1)+'" class="'+(i+1===line?'hot':'')+'">'+(html(part)||' ')+'</span>').join('')+'</pre>';
}
let playback;
let traceIndex=0,frame=0;
function lab(){
  const t=traces[traceIndex], f=t.frames[frame];
  const choose='<select id="trace" aria-label="Demonstration">'+traces.map((v,i)=>opt(i,number(v.ch)+' · '+v.title,i===traceIndex)).join('')+'</select>';
  const regions=[['tree','Diagram'],['stack','Stack · 스택'],['heap','Heap · 힙'],['static','Static storage'],['out','Output']];
  const diagram=regions.map(([key,label])=>{
    if(!f[key] && key!=='stack' && key!=='heap')return '';
    const changed=frame>0&&f[key]!==t.frames[frame-1][key];
    return '<div><div class="spread"><b>'+label+'</b>'+(changed?'<em>Changed</em>':'')+'</div><pre>'+html(f[key]||'Empty')+'</pre></div>';
  }).join('');
  return header('Chapter '+number(t.ch),'Trace lab')+row(choose+link('map/'+t.ch,'Chapter map'))+
    '<div class="split"><section class="box"><h2>'+html(t.title)+'</h2><p>'+html(t.intro)+'</p>'+source(t.code,f.line)+
    '<div class="row">'+button('restart','↺ Replay')+button('back','Back')+button('play',playback?'Pause':'Play')+button('nextFrame','Next step','primary')+
    '<span class="stat">'+(frame+1)+' / '+t.frames.length+'</span></div><p class="note" aria-live="polite">'+html(f.explain)+'</p>'+
    link('practice/'+nextFor(t.ch).id,'Try a chapter question →')+'</section><section class="box">'+diagram+
    '<small>Snapshot after the highlighted step. Addresses are illustrative.</small></section></div>';
}
function showLab(){
  view.innerHTML=lab();
  view.querySelector('[data-do=back]').disabled=frame===0;
  view.querySelector('[data-do=nextFrame]').disabled=frame===traces[traceIndex].frames.length-1;
}
function pause(){
  clearInterval(playback);
  playback=null;
}
function advance(){
  frame=Math.min(frame+1,traces[traceIndex].frames.length-1);
  if(frame===traces[traceIndex].frames.length-1)pause();
  showLab();
}
function nextFor(ch){
  const pool=practice.filter(q=>q.ch===ch);
  return pool.find(q=>!result(q)) || pool.find(q=>result(q).weak) || pool[0];
}
const findQuestion=id=>questions.find(q=>q.id===id);
const running=()=>state.exam && !state.exam.finished;
function matches(q,value){
  const clean=s=>String(s).replace(/\s+/g,'');
  return q.answers.some(a=>clean(a)===clean(value));
}
function grade(q,value,guess=false){
  const correct=matches(q,value);
  const last=result(q);
  const assisted=guess||!correct;
  const now=Date.now();
  const weak=assisted||Boolean(last?.weak&&now<last.due);
  const due=assisted?now+10*60000:last?.due;
  state.results[q.id]={correct,weak,due,value,guess,misses:(last?.misses||0)+Number(!correct)};
  delete state.drafts[q.id];
  persist();
}
const remedy=q=>link(demo(q.ch,q.id),'Worked example')+link('map/'+q.ch,'Book topics')+pin(q.id);
function feedback(q,attempt){
  const status=attempt.correct?(attempt.guess?'Correct guess':'Correct'):'Review this step';
  const reason=attempt.weak?'<small>Revisit after '+new Date(attempt.due).toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})+'</small>':'';
  return '<div class="'+(attempt.weak?'bad':'good')+'"><b>'+status+' · '+html(q.answers[0])+'</b><p>'+html(q.why)+'</p>'+reason+'</div>'+row(remedy(q));
}
function questionForm(q,exam=false){
  const value=exam?state.exam.answers[q.id]:state.drafts[q.id];
  return '<form id="answerForm"><div class="row"><input id="answer" data-id="'+q.id+'" autocomplete="off" spellcheck="false" class="answer" aria-label="Your answer" placeholder="Your answer" value="'+html(value)+'">'+
    (exam?'':'<button class="primary">Check answer</button>')+'</div>'+
    (exam?'':'<p><label><input type="checkbox" id="guess"> I guessed</label></p>')+'</form>';
}
function practiceHome(){
  const retry=gaps();
  const entries=qs=>qs.map(q=>'<a class="chapter line" href="#practice/'+q.id+'"><span class="number">'+number(q.ch)+'</span>'+html(q.topic)+
    '<small>'+(scored(q)?'Correct':result(q)?.weak?(result(q).due<=Date.now()?'Retry now':'Review'):'New')+'</small></a>').join('');
  return header('Practice · 연습','Choose a problem')+(retry.length?'<section class="box"><h2>Try again</h2>'+entries(retry)+'</section>':'')+
    '<section class="box"><h2>Practice by chapter</h2>'+entries([...practice].sort((a,b)=>a.ch-b.ch))+'</section>';
}
let checkedId='';
function quizPage(q,isDiagnostic){
  const pool=isDiagnostic?diagnostics:practice;
  const title=isDiagnostic?'Diagnostic':'Practice';
  const index=pool.indexOf(q);
  const nav=isDiagnostic?diagnostics.map((item,i)=>link('diagnostic/'+item.id,(result(item)?'✓ ':'')+(i+1),item===q?'current':'')).join(''):link('practice','All practice');
  const next=isDiagnostic?nextDiagnostic():practice.find(item=>item.ch===q.ch&&!result(item)&&item!==q)?.id;
  const nextLink=next?link((isDiagnostic?'diagnostic/':'practice/')+next,'Next question →','primary'):
    link(isDiagnostic?'diagnostic/results':'practice',isDiagnostic?'See my gaps →':'Choose another →','primary');
  const show=checkedId===q.id;
  return header(title+' · Chapter '+q.ch,q.topic)+row(nav)+
    '<section class="box"><h3>'+html(q.prompt)+'</h3>'+source(q.code)+
    (show?'<p>Your answer · '+html(result(q).value||'Skipped')+'</p>'+feedback(q,result(q))+row(nextLink+button('retry','Try again')):
      questionForm(q)+row(button('teach/'+q.id,'Teach me')+pin(q.id)+(isDiagnostic&&index<11?link('diagnostic/'+diagnostics[index+1].id,'Skip →'):'')))+
    '</section>'+(show?'':'<div id="help"></div>');
}
function showQuestionHelp(q){
  grade(q,'',true);
  if(route==='diagnostic'&&!args[0])history.replaceState(null,'','#diagnostic/'+q.id);
  $('help').innerHTML='<section class="box">'+lesson(q.ch)+'<h2>Apply it here</h2><p>'+html(q.rule)+'</p>'+
    '<details><summary>Walk through this example</summary><p>'+html(q.why)+'</p></details><br>'+
    row(link(demo(q.ch,q.id),'Watch the chapter demo')+link('map/'+q.ch,'Review chapter')+
    link('practice/'+nextFor(q.ch).id,'Try a variation →','primary')+
    (route==='diagnostic'?link(nextDiagnostic()?'diagnostic/'+nextDiagnostic():'home','Continue diagnostic') : ''))+'</section>';
  $('help').scrollIntoView({block:'nearest'});
}
function examPage(index){
  const ex=state.exam;
  if(!running()){
    const summary=ex?.finished?'<div class="box"><h2>'+ex.score+' / 100</h2><p>Review your answers below. Missed rules appear on your personal sheet.</p>'+link('review/personal','My review sheet')+'</div>':'';
    const solutions=ex?.finished?mock.map((q,i)=>{
      const value=ex.answers[q.id]||'';
      const correct=matches(q,value);
      return '<section class="box"><h2>Q'+(i+1)+' · '+html(q.topic)+'</h2>'+html(q.prompt)+source(q.code)+
        'You entered '+html(value||'—')+' · '+(correct?q.points:0)+' / '+q.points+
        '<div class="'+(correct?'good':'bad')+'"><b>'+html(q.answers[0])+'</b><p>'+html(q.why)+'</p></div>'+
        row(remedy(q)+link('practice/'+nextFor(q.ch).id,'Related drill'))+'</section>';
    }).join(''):'';
    return header('Exam simulation · 모의고사','50-minute mock')+summary+
      '<section class="box"><h2>8 questions · 100 points</h2><p>Six short questions at 10 points each, then two longer traces at 20 each. Follow the requested format. Spaces are ignored and case matters. Use 40 minutes to solve and 10 to check.</p><p>The countdown continues across reloads. Answers save as you type. At zero, the desk submits automatically.</p>'+
      button('begin',ex?'Retake mock':'Start 50-minute mock','primary')+'</section>'+solutions;
  }
  const q=mock[index];
  return header('50-minute mock · '+q.points+' points','Question '+(index+1))+
    row(mock.map((v,i)=>link('exam/'+i,(ex.answers[v.id]?.trim()?'✓ ':'')+(i+1),i===index?'current':'')).join(''))+
    '<div class="box"><h3>'+html(q.prompt)+'</h3>'+source(q.code)+questionForm(q,true)+'</div>'+
    '<div class="spread"><div class="row">'+(index?link('exam/'+(index-1),'← Back'):'')+(index<7?link('exam/'+(index+1),'Next →','primary'):'')+'</div>'+button('submit','Submit exam')+'</div>';
}
function finishExam(){
  const ex=state.exam;
  if(!running())return;
  ex.finished=true;
  ex.score=0;
  mock.forEach(q=>{
    grade(q,ex.answers[q.id]||'');
    if(result(q).correct)ex.score+=q.points;
  });
  persist();
  go('exam');
}
function clock(){
  if(!running()){ $('clock').textContent='';return; }
  const left=Math.ceil((state.exam.end-Date.now())/1000);
  if(left<=0){finishExam();return;}
  $('clock').textContent=number(Math.floor(left/60))+':'+number(left%60);
}
function sheetData(mode){
  if(mode==='entrance')return entrance;
  const rules=questions.filter(q=>mode==='full'?!mock.includes(q):state.pins[q.id]||result(q)?.weak)
    .sort((a,b)=>a.ch-b.ch).map(q=>[q.topic,q.rule]);
  const selected=sections.filter(s=>mode==='full'||state.pins[s[0]]||['learn','practice'].includes(state.ratings[s[0]]));
  const cards=selected.map(s=>[s[0]+' · '+s[1]+' · '+s[2]+'  (p. '+s[3]+')',s[5]+'\n'+s[6],s[0],s[5],s[6]]);
  return [...rules,...cards];
}
let recall=false;
function sheets(mode){
  const names={entrance:'Exam entrance',personal:'My weak spots',full:'All chapters'};
  const data=sheetData(mode);
  const controls=Object.entries(names).map(([key,label])=>link('review/'+key,label,key===mode?'current':'')).join('');
  const cards=data.map(([name,answer,id,prompt,solution],i)=>{
    const chapter=id?.split('.')[0];
    const study=id&&mode==='personal'?'<div class="row noPrint">'+link('map/'+chapter+'/'+id,'Study section')+link(drill(id),'Practice')+'</div>':'';
    const question=recall&&prompt?'<pre class="noPrint">'+html(prompt)+'</pre>':'';
    return '<section class="'+(mode==='entrance'&&i===6?'newpage':'')+'"><h3>'+html(name)+'</h3>'+question+
      (recall?button('reveal','Reveal answer'):'')+'<p '+(recall?'hidden':'')+'>'+
      (recall&&prompt?'<span class="printOnly">'+html(prompt)+'<br></span>'+html(solution):html(answer))+'</p>'+study+'</section>';
  }).join('');
  return '<div class="noPrint">'+row(controls)+row(button('recall',recall?'Read all':'Recall quiz')+button('print','Print / Save PDF')+
    (mode==='personal'?'':'<a download href="'+(mode==='entrance'?'Entrance':'Complete')+'.pdf" class="btn">Download A4</a>'))+'</div>'+
    header('C · 시험 직전 암기노트',names[mode])+'<article class="reading">'+(cards||
    '<p>Questions you miss or guess and sections marked “Teach me” or “Needs practice” will appear here. Use + My sheet to add other rules.</p>'+link('diagnostic','Start diagnostic'))+'</article>';
}
let pdfFiles=[];
function library(id){
  const target=sections.find(s=>s[0]===id);
  const ch=target?chapterOf(target):0;
  const group=ch<=4?0:ch<=8?1:2;
  const filename=['Ch 1-4','Ch 5-8','Ch 9-12'][group];
  const selected=target?pdfFiles.find(f=>f.includes(filename)):'';
  const page=target?target[3]-[4,196,406][group]:1;
  $('pdfGuide').innerHTML='<div class="box"><h2>Reference guide</h2>'+
    (target?'<p>'+html(filename)+' · PDF page '+page+' · '+html(target[1])+'</p>':'')+
    '<p>Exercises PDF · p. 32 for short-circuiting, pp. 56–64 for pointers and multidimensional arrays, p. 117 for processes. Tutor packet 1 · pp. 40–41 for caller writes. Packet 4 · pp. 39–43 for function pointers.</p></div>';
  if(pdfFiles.length){
    $('pick').innerHTML='<select aria-label="Source PDF" id="sourcePicker">'+opt('','Open a source…',false)+pdfFiles.map(f=>opt(f,f,selected===f)).join('')+'</select>';
    $('pick').hidden=false;
    if(selected)openPdf(selected,page);
  }
}
function openPdf(filename,page=1){
  if(!pdfFiles.includes(filename))return;
  $('reader').src='/sources/'+encodeURIComponent(filename)+'#page='+page;
  $('reader').hidden=false;
}
function go(path){
  if(location.hash==='#'+path)render();
  else location.hash=path;
}
function bitBoard(){
  return '<section class="box"><div class="spread"><h2>Build a binary number</h2>'+button('resetBits','Reset')+'</div>'+
    '<p>Each column is worth twice the one to its right. Add the values above the lit bits. Click any bit in A or B to flip it.</p>'+
    '<div id="bits"></div><p id="bitRule" class="note" aria-live="polite"></p>'+
    '<div class="row">'+['& AND','| OR','^ XOR','&& Logical AND','|| Logical OR'].map((label,i)=>button('operator/'+i,label)).join('')+'</div></section>';
}
let bitA=12,bitB=5,operator=0;
function drawBits(){
  const choices=[
    ['&',bitA&bitB,'AND · 논리곱 retains a 1 only where both inputs are 1.'],
    ['|',bitA|bitB,'OR · 논리합 retains a 1 where either or both inputs are 1.'],
    ['^',bitA^bitB,'XOR · 배타적 논리합 puts a 1 where the two bits differ.'],
    ['&&',Number(Boolean(bitA&&bitB)),'Logical AND tests whether both entire numbers are nonzero. The result is 0 or 1.'],
    ['||',Number(Boolean(bitA||bitB)),'Logical OR tests whether at least one entire number is nonzero. The result is 0 or 1.']
  ];
  const [symbol,value,rule]=choices[operator];
  const weights=[8,4,2,1];
  function bitRow(label,n,editable){
    const cells=weights.map(w=>{
      const bit=Number(Boolean(n&w));
      if(!editable)return '<b class="'+(bit?'lit':'')+'">'+bit+'</b>';
      return '<button aria-label="'+label+' weight '+w+'" aria-pressed="'+Boolean(bit)+'" data-do="flip/'+label+'/'+w+'">'+bit+'</button>';
    });
    return '<span>'+html(label)+'</span>'+cells.join('')+'<strong>'+n+'</strong>';
  }
  $('bits').innerHTML='<small>Value</small>'+weights.map(w=>'<small>'+w+'</small>').join('')+'<small>Sum</small>'+
    bitRow('A',bitA,true)+bitRow('B',bitB,true)+bitRow(symbol,value,false);
  const sum=weights.filter(w=>value&w).join(' + ')||'0';
  $('bitRule').textContent=bitA+' '+symbol+' '+bitB+' = '+(sum.includes('+')?'('+sum+') = ':'')+value+'. '+rule;
  view.querySelectorAll('[data-do^="operator/"]').forEach((el,i)=>{
    el.classList.toggle('current',i===operator);
    el.setAttribute('aria-pressed',String(i===operator));
  });
}
function bitExercise(){
  const code='int a = 10, b = 6;\nprintf("%d\\n", a & b);\nprintf("%d\\n", a | b);\nprintf("%d\\n", a ^ b);\nprintf("%d\\n", a && b);';
  const fields=['a & b','a | b','a ^ b','a && b'].map((label,i)=>
    '<label><code>'+html(label)+'</code><input id="bit'+i+'" inputmode="numeric" required pattern="[0-9]+" placeholder="?" aria-label="'+html(label)+'"></label>').join('');
  return '<section class="box"><h2>Predict the four outputs</h2>'+source(code)+
    '<form id="bitQuiz"><div class="bitFields">'+fields+'</div>'+row('<button class="primary">Check answers</button>'+pin('7.1'))+
    '<div id="bitFeedback" role="status"></div></form></section>';
}
function checkBits(){
  const expected=[10&6,10|6,10^6,Number(Boolean(10&&6))];
  const hints=['Keep only the columns shared by 1010 and 0110.','Keep every column with at least one 1.','Keep the columns where 1010 and 0110 differ.','Test both numbers as true or false.'];
  const missed=[];
  expected.forEach((value,i)=>{
    const input=$('bit'+i);
    const wrong=Number(input.value)!==value;
    input.setAttribute('aria-invalid',String(wrong));
    if(wrong)missed.push('<p><b>'+html(input.getAttribute('aria-label'))+'</b> · '+hints[i]+'</p>');
  });
  $('bitFeedback').innerHTML=missed.length?
    '<div class="bad"><b>'+(4-missed.length)+' / 4 correct</b>'+missed.join('')+'</div>':
    '<div class="good"><b>4 / 4 correct</b><p>AND keeps 0010 (2), OR gives 1110 (14), XOR gives 1100 (12). Both numbers are nonzero, so logical AND gives 1.</p></div>';
}
function guidedLesson(ch){
  const names=['비트 연산자','전처리기','구조체와 공용체','연결 리스트','입출력','프로세스 생성'];
  const menu=names.map((name,i)=>link('learn/'+(i+7),'Ch. '+(i+7),ch===i+7?'current':'')).join('');
  const start=header('Chapter '+ch+' · '+names[ch-7],chapters[ch])+row(menu);
  const binary='<p><b>12</b> = 8 + 4 → <code>1100</code>. <b>5</b> = 4 + 1 → <code>0101</code>. We show the lowest four bits of these small positive integers.</p>';
  const masks='<section class="box"><h2>Shifts and masks · 시프트와 마스크</h2>'+
    '<p>Count positions from zero on the right. A left shift moves bits toward higher values. A right shift moves them toward lower values. Use unsigned values here.</p>'+
    '<pre>3u &lt;&lt; 2   00000011 → 00001100   12\n9u &gt;&gt; 1   00001001 → 00000100    4</pre>'+
    '<p>A mask selects positions. To target bit 2, use <code>1u &lt;&lt; 2</code>, which gives <code>0100</code>. Start each line with <code>x = 10u</code> (1010).</p>'+
    '<pre>x &amp; mask    0000   test · 검사\nx | mask    1110   set · 설정\nx ^ mask    1110   toggle · 반전\nx &amp; ~mask   1010   clear · 해제</pre>'+
    '<p><code>~</code> flips every bit of the promoted operand. The mask above shows only the low four bits. Shift counts must be nonnegative and smaller than the width of the promoted left operand.</p>'+
    '<details><summary>Exam trap · What is 3u &lt;&lt; 1 + 1?</summary><p>Addition binds first. The expression is 3u &lt;&lt; (1 + 1), so the result is 12.</p></details></section>';
  const topic=ch===7?binary+bitBoard()+bitExercise()+masks:lesson(ch);
  const demos=traces.map((t,i)=>t.ch===ch?link('lab/'+i,t.title):'').join('');
  const drills=practice.filter(q=>q.ch===ch).map(q=>link('practice/'+q.id,q.topic)).join('');
  return start+topic+'<section class="box"><h2>Watch the execution</h2>'+row(demos)+
    '<h2>Practice independently</h2>'+row(drills)+link('map/'+ch,'See every subsection')+'</section>'+
    (ch<12?link('learn/'+(ch+1),'Next · '+chapters[ch+1]+' →','primary'):link('review/personal','Review my weak spots','primary'));
}
let route,args;
function render(){
  pause();
  [route,...args]=(location.hash.slice(1)||'home').split('/');
  if(running()&&route!=='exam'){location.replace('#exam/'+state.exam.index);return;}
  document.querySelectorAll('nav a').forEach(a=>{
    const active=a.hash==='#'+route;
    a.classList.toggle('active',active);
    if(active)$('location').textContent=a.textContent;
  });
  $('rail').hidden=Boolean(running());
  $('work').style.marginLeft=running()?'0':'';
  $('toggleNotes').hidden=Boolean(running());
  if(running())$('pad').hidden=true;
  $('library').hidden=route!=='library';
  view.innerHTML='';
  const [id,detail]=args;
  switch(route){
    case 'learn':{
      const ch=[7,8,9,10,11,12].includes(Number(id))?Number(id):7;
      view.innerHTML=guidedLesson(ch);
      if(ch===7)drawBits();
      break;
    }
    case 'map':{
      const ch=chapters[Number(id)]?Number(id):1;
      view.innerHTML=mapView(ch,detail);
      break;
    }
    case 'lab':
      traceIndex=traces[Number(id)]?Number(id):traceFor(6);
      frame=0;
      showLab();
      break;
    case 'diagnostic':
      if(id==='results'||(!id&&!nextDiagnostic())){view.innerHTML=diagnosticReport();break;}
      view.innerHTML=quizPage(diagnostics.find(q=>q.id===(id||nextDiagnostic()))||diagnostics[0],true);
      break;
    case 'practice':{
      const q=questions.find(item=>item.id===id&&(!mock.includes(item)||state.exam?.finished));
      view.innerHTML=q?quizPage(q,false):practiceHome();
      break;
    }
    case 'exam':{
      const index=mock[Number(id)]?Number(id):0;
      if(running()){state.exam.index=index;persist();}
      view.innerHTML=examPage(index);
      break;
    }
    case 'review':view.innerHTML=sheets(['full','personal'].includes(id)?id:'entrance');break;
    case 'library':library(id);break;
    default:view.innerHTML=home();
  }
  clock();
  window.scrollTo(0,0);
  document.querySelector('main').scrollTop=0;
  if(route==='map'&&detail)$('sec-'+detail)?.scrollIntoView();
}
function updateCard(id){
  const s=sections.find(v=>v[0]===id);
  const el=$('sec-'+id);
  el.outerHTML=sectionCard(s,false);
}
document.addEventListener('click',event=>{
  const el=event.target.closest('button[data-do]');
  if(!el)return;
  const [action,id,key]=el.dataset.do.split('/');
  switch(action){
    case 'resetBits':bitA=12;bitB=5;operator=0;drawBits();break;
    case 'flip':
      if(id==='A')bitA^=Number(key);
      else bitB^=Number(key);
      drawBits();
      view.querySelector('[data-do="flip/'+id+'/'+key+'"]').focus({preventScroll:true});
      break;
    case 'operator':operator=Number(id);drawBits();break;
    case 'copyReport':{
      const copyManually=()=>{
        window.getSelection().selectAllChildren($('summary'));
        el.textContent='Press Ctrl+C';
      };
      if(!navigator.clipboard)copyManually();
      else navigator.clipboard.writeText($('summary').textContent).then(()=>{el.textContent='Copied';},copyManually);
      break;
    }
    case 'pin':
      state.pins[id]=!state.pins[id];
      persist();
      el.textContent=state.pins[id]?'✓ On my sheet':'+ My sheet';
      break;
    case 'rate':
      state.ratings[id]=key;
      persist();
      updateCard(id);
      if(key==='test')go(drill(id));
      break;
    case 'restart':pause();frame=0;showLab();break;
    case 'back':pause();frame=Math.max(0,frame-1);showLab();break;
    case 'nextFrame':pause();advance();break;
    case 'play':
      if(playback)pause();
      else{
        if(frame===traces[traceIndex].frames.length-1)frame=0;
        playback=setInterval(advance,3500);
      }
      showLab();
      break;
    case 'teach':showQuestionHelp(findQuestion(id));break;
    case 'retry':checkedId='';render();break;
    case 'begin':
      if(state.exam&&!confirm('Replace the previous mock answers with a new attempt?'))return;
      state.exam={answers:{},index:0,end:Date.now()+3000000,finished:false};
      persist();
      go('exam/0');
      break;
    case 'submit':
      if(confirm('Submit all eight questions for grading?'))finishExam();
      break;
    case 'recall':recall=!recall;render();break;
    case 'reveal':
      el.nextElementSibling.hidden=!el.nextElementSibling.hidden;
      el.textContent=el.nextElementSibling.hidden?'Reveal answer':'Hide answer';
      break;
    case 'print':window.print();break;
  }
});
document.addEventListener('input',event=>{
  const el=event.target;
  if(el.id!=='answer')return;
  if(running()&&Date.now()>=state.exam.end){finishExam();return;}
  const storage=running()?state.exam.answers:state.drafts;
  storage[el.dataset.id]=el.value;
  persist();
});
document.addEventListener('submit',event=>{
  event.preventDefault();
  if(event.target.id==='bitQuiz'){checkBits();return;}
  if(running())return;
  const input=$('answer');
  if(!input?.value.trim()){input?.focus();return;}
  const q=findQuestion(input.dataset.id);
  grade(q,input.value,$('guess').checked);
  checkedId=q.id;
  if(route==='diagnostic'&&!args[0])history.replaceState(null,'','#diagnostic/'+q.id);
  render();
});
document.addEventListener('change',event=>{
  const {id,value}=event.target;
  if(id==='chapter')go('map/'+value);
  if(id==='trace')go('lab/'+value);
  if(id==='sourcePicker')openPdf(value);
});
$('toggleNotes').onclick=()=>{ $('pad').hidden=!$('pad').hidden; };
$('closeNotes').onclick=()=>{ $('pad').hidden=true; };
window.addEventListener('hashchange',()=>{checkedId='';render();});
setInterval(clock,500);
render();
if(location.protocol.startsWith('http')){
  fetch('/sources').then(response=>response.json()).then(files=>{
    pdfFiles=files;
    if(route==='library')library(args[0]);
  }).catch(()=>{ /* The local file picker also works on static hosts. */ });
}
