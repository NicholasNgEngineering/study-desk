import { summerPracticeSets } from './summer-bank.js?v=summer-20261223';
import { creditedMinutes, durationLabel, pendingStudyBlocks } from './study-progress.js?v=cven3101-modules-20261123';

export const summerTopics = [
 {name:'Phase relationships', source:'H01 · Workshop 1', focus:'Soil phase volumes, water content, void ratio, porosity, saturation and unit weight'},
 {name:'Soil classification', source:'H02 · Workshop 1', focus:'Grain size, D10/D30/D60, Cu/Cc, Atterberg limits and USCS'},
 {name:'Clay minerals', source:'H03 · Workshop 2', focus:'Clay mineral structure, swelling, consistency and plasticity'},
 {name:'Compaction & relative density', source:'H04 · Workshops 1–2', focus:'Dry density, optimum water, field compaction, relative density and earthworks'},
 {name:'Mohr’s circle', source:'H05 · Workshops 2–3', focus:'Stress transformations, principal planes, Mohr circle, pole and doubled angles'},
 {name:'Effective stress', source:'H06 · Workshops 3–4', focus:'Total, effective and pore-water stresses, water tables and at-rest lateral stress'},
 {name:'Stress distribution', source:'H06 · Workshop 4', focus:'Boussinesq, corner influence factors, superposition and 2:1 method'},
 {name:'One-dimensional seepage', source:'H07 · Workshop 4', focus:'Total head, pressure head, elevation head, Darcy flow and layered soils'},
 {name:'Flow nets & quick conditions', source:'H08 · Workshop 5', focus:'Channels, potential drops, partial drops, flow rate, pore pressure and exit gradient'},
 {name:'Ultimate settlement', source:'H09 · Workshops 5–6', focus:'Void ratio changes, OCR, preconsolidation pressure and compression/recompression'},
 {name:'Rate of consolidation', source:'H10 · Workshop 6', focus:'Drainage paths, time factor, average and point consolidation, charts and excess pore pressure'},
 {name:'Shear strength & direct shear', source:'H11 · Workshops 6–7', focus:'Mohr-Coulomb, corrected area, effective strength and total-stress clay analysis'},
 {name:'Triaxial testing', source:'H11 · Workshops 7–8', focus:'UU, CU, CD conditions, principal stresses, pore pressure, c′ and φ′'},
 {name:'Stress paths & Skempton parameters', source:'H12 · Workshop 8', focus:'Pore-pressure parameters, total/effective stress paths and coordinate conventions'},
 {name:'Slope stability', source:'H13 · Workshop 9', focus:'Infinite slope, Taylor charts, circular failure, method of slices and factor of safety'}
].map((item,index)=>({...item,id:index+1}));

// Study days and topic references are not the original UNSW teaching weeks.
const dayTopics = [[1],[2,3],[4],[5],[6,7],[8],[9],[10],[11],[12],[13],[14],[15]];
const dateAt = offset => {
 const date = new Date('2026-12-24T00:00:00Z'); date.setUTCDate(date.getUTCDate()+offset);
 return date.toISOString().slice(0,10);
};
const shiftDate = (date, offset) => {
 const result = new Date(date+'T00:00:00Z'); result.setUTCDate(result.getUTCDate()+offset);
 return result.toISOString().slice(0,10);
};
const longDate = date => new Intl.DateTimeFormat('en-AU',{day:'numeric',month:'short',timeZone:'UTC'}).format(new Date(date+'T00:00:00Z'));
const milestones = [
 {id:'concepts',label:'Concepts understood'},
 {id:'calculations',label:'Core calculations'},
 {id:'independent',label:'2 unseen variations'},
 {id:'delayed',label:'Delayed retest'}
];
const mistakeTypes = ['Concept','Equation selection','Calculation','Question interpretation','Chart or diagram','Units or signs','Time management','Other'];
const practiceTypes = ['MCQ','Written calculations','Mixed practice'];

function summerPlan(){
 const days={}, changes={}; let serial=0;
 function add(day,minutes,title,detail,topics=[],mock=false){
  const date = dateAt(day), id = 'custom-00000000-0000-4000-8000-'+String(++serial).padStart(12,'0');
  (days[date]??=[]).push(id);
  changes[id]={date,course:'CVEN3202',kind:'study',minutes,title,detail,checklistWeeks:topics,mock};
 }
 dayTopics.forEach((ids,day)=>{
  const entries=ids.map(id=>summerTopics[id-1]), focus=entries.map(t=>t.name).join(' + ');
  const content=entries.map(t=>t.source+': '+t.focus).join('. ');
  add(day,20,'Retest earlier mistakes','Recall equations and retry due errors without hints. On Day 1, begin with a phase-diagram retest.',[]);
  add(day,40,'Concepts: '+focus,'Practice conceptual questions and explain the physical reason. '+content,ids);
  add(day,50,'Core calculations: '+focus,'Choose equations, define symbols, substitute with units. '+content,ids);
  add(day,90,'Workshop practice: '+focus,'Attempt original workshop questions independently before checking solutions. '+entries.map(t=>t.source).join('; '),ids);
  add(day,30,'Independent mastery test','Complete unfamiliar variations, record first-attempt accuracy, and only mark evidence completed when independently demonstrated.',ids);
  add(day,10,'Update mistake log','Record why mistakes happened and schedule a delayed retest.',[]);
 });
 for (const [day,n] of [[13,1],[15,2]]) {
  add(day,120,'Timed mock '+n,'Use an unused past paper if available, otherwise an original exam-style mock. Timing is provisional until official format is confirmed. Work independently; log the result.',[],true);
  add(day,90,'Mark and correct mock '+n,'Mark strictly, classify lost marks, redo incorrect methods without looking at the solution.');
  add(day,30,'Reference sheet and speed','Update your reference index and practise setup speed on the biggest errors.');
 }
 add(14,30,'Review mock 1 mistake patterns','Rank errors by likely cost in the exam.');
 add(14,90,'Targeted repair: weakest methods','Work through two new variations of your weakest topics.');
 add(14,90,'Mixed exam questions','Choose unseen problems across topics. Mark independently.');
 add(14,30,'Delayed retests','Verify that earlier incorrect questions can now be solved without hints.');
 add(16,60,'Final mixed practice','Practise selecting methods across course topics, with emphasis on weak areas.');
 add(16,60,'Final mistake retests','Attempt remaining due questions. Confirm mastery evidence.');
 add(16,60,'Formula sheet and chart navigation','Check symbols, units, reference pages, charts and key assumptions.');
 add(16,60,'Exam readiness and timed setup','Practise short setups, check exam instructions and organise permitted materials.');
 return {version:3,days,changes,completed:[],logged:{},mocks:{}};
}

export function createSummerTerm(){
 const datedTopic = id => dateAt(dayTopics.findIndex(ids=>ids.includes(id)));
 return {
  version:1,
  courses:[{
   code:'CVEN3202',name:'Soil Mechanics',notes:'Summer revision for the postponed Term 3 final. Target full marks; use independent practice and delayed retests.',
   weeks:summerTopics.map(t=>({id:'summer-topic-'+t.id,week:t.id,title:t.name,notes:t.source+' · '+t.focus,date:datedTopic(t.id),status:'Not started'})),
   tasks:[{id:'summer-final',title:'Rescheduled CVEN3202 final exam',date:null,time:'',type:'Exam',status:'Not started',details:'Confirm the updated official date, time, venue, duration and permitted materials.',notes:'Previous timetable is obsolete. Enter the confirmed date in the dashboard or Deadlines.',url:'',source:'To confirm with official timetable',assumed:false}],
   info:['Revision plan uses 17 days from 24 December 2026 to 9 January 2027 as a provisional study schedule, not an official UNSW term calendar or exam date.','The original exam briefing specified five written questions, two hours, open book and 60% weighting. Verify the rescheduled instructions.'],
   warnings:['The revised exam date is not confirmed. Check Moodle and your official exam timetable.','Original practice questions are revision aids, not official exam questions.'],
   resources:[{title:'UNSW Moodle',url:'https://moodle.telt.unsw.edu.au/',note:'Course announcements, learning modules and quizzes.'},{title:'myUNSW',url:'https://my.unsw.edu.au/',note:'Confirm the rescheduled exam timetable.'}]
  }],
  studyCalendar:summerPlan(),
  practice:{sets:summerPracticeSets(),solved:[],reviews:{},firstAttempts:{}},
  summerPrep:{version:1,target:100,settings:{},evidence:{},sessions:[],mistakes:[],readiness:{}}
 };
}

const percent = (correct,total)=>total?Math.round(1000*correct/total)/10:null;
const scoreText = value => value===null?'Not tested':value+'%';
const practiceLink = id => '#term/2026-summer/practice/cven3202/'+id;
const metric = (label,value,sub,bar=null)=>'<article class="summer-stat card"><span>'+label+'</span><strong>'+value+'</strong><small>'+sub+'</small>'+(bar===null?'':'<progress max="100" value="'+bar+'"></progress>')+'</article>';
const validId=id=>Number.isInteger(id)&&id>=1&&id<=summerTopics.length;
const cleanSession=s=>s&&validId(s.topic)&&Number.isInteger(s.total)&&s.total>0&&Number.isInteger(s.correct)&&s.correct>=0&&s.correct<=s.total&&/^\d{4}-\d{2}-\d{2}$/.test(s.date);
function results(state) {
 const manual=(Array.isArray(state.summerPrep?.sessions)?state.summerPrep.sessions:[]).filter(cleanSession).map(s=>({...s,source:'Manual'}));
 const auto=Object.entries(state.practice?.firstAttempts??{}).filter(([,a])=>a?.code==='CVEN3202'&&validId(a.week)&&typeof a.correct==='boolean'&&/^\d{4}-\d{2}-\d{2}$/.test(a.date))
  .map(([id,a])=>({id,topic:a.week,correct:+a.correct,total:1,date:a.date,at:a.at||a.date,source:'Website',type:'Practice',notes:a.topic||''}));
 return [...manual,...auto].sort((a,b)=>String(b.at||b.date).localeCompare(String(a.at||a.date)));
}
function aggregate(list){return list.reduce((a,s)=>({correct:a.correct+s.correct,total:a.total+s.total}),{correct:0,total:0});}
function topicRecord(topic, all, evidence){
 const list=all.filter(s=>s.topic===topic.id), recent=[];
 let count=0;
 for(const s of list){recent.push(s);count+=s.total;if(count>=10)break;}
 const allScore=aggregate(list), current=aggregate(recent), score=percent(current.correct,current.total);
 const checks=milestones.filter(m=>evidence?.[topic.id]?.[m.id]===true).length;
 const mastered=score!==null&&score>=90&&current.total>=5&&checks===milestones.length;
 const tone=mastered?'mastered':score===null?'new':score<60?'weak':score<80?'developing':'strong';
 return {...topic,allScore,current,score,checks,mastered,tone,status:mastered?'Mastered':score===null?'Not tested':score<60?'Weak':score<80?'Developing':score<90?'Strong':'Verify mastery'};
}
const readinessSteps=[
 ['instructions','Updated exam date, duration and permitted materials confirmed'],
 ['formula','Formula sheet and chart index checked'],
 ['methods','Unfamiliar question setups practised'],
 ['units','Units, signs and physical checks consistently shown'],
 ['mock1','Mock 1 reviewed and errors redone'],
 ['mock2','Mock 2 reviewed and errors redone']
];

export function renderSummer(root,{state,progress,escape:esc,today,save,notify}){
 const prep=state.summerPrep??=( {version:1,target:100,evidence:{},sessions:[],mistakes:[],readiness:{}} );
 if(!prep.evidence||typeof prep.evidence!=='object')prep.evidence={};
 if(!Array.isArray(prep.sessions))prep.sessions=[];
 if(!Array.isArray(prep.mistakes))prep.mistakes=[];
 if(!prep.readiness||typeof prep.readiness!=='object')prep.readiness={};
 const date=today(), target=Number.isFinite(prep.target)&&prep.target>=90&&prep.target<=100?prep.target:100;
 const all=results(state), totals=aggregate(all), firstScore=percent(totals.correct,totals.total);
 const topics=summerTopics.map(t=>topicRecord(t,all,prep.evidence));
 const mastered=topics.filter(t=>t.mastered).length;
 const ranked=topics.filter(t=>!t.mastered).sort((a,b)=>(a.score===null?101:a.score)-(b.score===null?101:b.score)||a.id-b.id);
 const next=ranked[0]??topics[0];
 const pending= pendingStudyBlocks(progress).filter(b=>b.block.course==='CVEN3202');
 const nextBlock=pending.find(b=>b.date===date)??pending.find(b=>b.date>=date)??pending[0];
 let planned=0,credited=0;
 const perDay={};
 for(const [day,ids] of Object.entries(progress.days)){
  for(const id of ids){
   const b=progress.blocks.get(id);
   if(b?.kind!=='study'||b.course!=='CVEN3202')continue;
   const credit=creditedMinutes(id,progress);
   planned+=b.minutes;credited+=credit;
   (perDay[day]??={planned:0,credited:0});
   perDay[day].planned+=b.minutes;perDay[day].credited+=credit;
  }
 }
 const upcomingDays=Object.keys(perDay).sort();
 const todayCredit=perDay[date]?.credited??0;
 const todayPlan=perDay[date]?.planned??0;
 const mocks=[...progress.mocks].filter(([id])=>progress.blocks.get(id)?.course==='CVEN3202').sort((a,b)=>String(a[1].recordedOn).localeCompare(String(b[1].recordedOn)));
 const latestMock=mocks.at(-1)?.[1]?.score??null;
 const exam=state.courses.find(c=>c.code==='CVEN3202')?.tasks.find(t=>t.id==='summer-final');
 const examDate=exam?.date||'';
 const daysToExam=examDate?Math.round((Date.parse(examDate)-Date.parse(date))/86400000):null;
 const due=prep.mistakes.filter(m=>!m.resolved&&m.due<=date).sort((a,b)=>a.due.localeCompare(b.due));
 const open=prep.mistakes.filter(m=>!m.resolved);
 const automatic=Object.entries(state.practice?.firstAttempts??{}).filter(([id,a])=>a?.code==='CVEN3202'&&!a.correct&&(state.practice?.reviews?.[id]?.successes??0)<2&&!(Array.isArray(state.practice?.removed)&&state.practice.removed.includes(id))).sort((a,b)=>String(b[1].at).localeCompare(String(a[1].at)));
 const recentDays=[...new Set(all.map(s=>s.date))].sort().slice(-7);
 const topicOptions=selected=>summerTopics.map(t=>'<option value="'+t.id+'" '+(t.id===selected?'selected':'')+'>'+esc(t.name)+'</option>').join('');
 const showPrevious=Boolean(root.dataset.showResolved==='yes');
 const focusFilter=root.dataset.topicFilter||'all';
 const visibleTopics=topics.filter(t=>focusFilter==='all'||(focusFilter==='weak'&&(t.tone==='weak'||t.tone==='developing'))||(focusFilter==='not-mastered'&&!t.mastered));
 const visibleMistakes=[...prep.mistakes].filter(m=>showPrevious||!m.resolved).sort((a,b)=>Number(!!a.resolved)-Number(!!b.resolved)||String(a.due).localeCompare(String(b.due)));
 root.innerHTML=`
 <header class="page-heading summer-heading"><div><div class="eyebrow"><span class="tiny-dot"></span> SUMMER TERM 2026 · CVEN3202</div><h1>Summertime</h1><p class="summer-subtitle">Soil Mechanics final exam preparation · ${target}% target</p></div>
 <div class="summer-actions"><button data-view="calendar">Study calendar</button><a class="primary summer-button" href="${practiceLink(next.id)}">Continue practice <span aria-hidden="true">›</span></a></div></header>
 <section class="summer-stats" aria-label="Exam prep overview">
 ${metric('Study time credited',durationLabel(credited),'/ '+durationLabel(planned)+' planned',planned?Math.round(100*credited/planned):0)}
 ${metric('First-attempt accuracy',firstScore===null?'—':firstScore+'%',totals.total?totals.correct+' / '+totals.total+' correct':'Log your first practice session',firstScore??0)}
 ${metric('Topic mastery',mastered+' / '+topics.length,'Verified independent application',Math.round(100*mastered/topics.length))}
 ${metric('Latest timed mock',latestMock===null?'—':latestMock+'%',mocks.length+' / 2 mocks logged · Aim for 95%+',latestMock??0)}
 </section>
 <section class="summer-hero card"><div><div class="eyebrow">NEXT STUDY FOCUS</div><h2>${esc(next.name)}</h2>
 <p>${esc(next.focus)}</p><small>${next.score===null?'No score logged for this topic yet.':next.score+'% recent accuracy · '+next.current.total+' questions'} · ${esc(next.source)}</small>
 <div class="summer-actions"><a class="primary summer-button" href="${practiceLink(next.id)}">Practice topic</a><a class="summer-button" href="#term/2026-summer/course/cven3202/weeks">View topic checklist</a></div></div>
 <div class="summer-today"><div><span>Today's study</span><strong>${durationLabel(todayCredit)} / ${durationLabel(todayPlan)}</strong></div><progress max="${todayPlan||1}" value="${todayCredit}"></progress>
 <div><span>Due mistakes</span><strong>${due.length}</strong></div><div><span>Exam countdown</span><strong>${daysToExam===null?'Date to confirm':daysToExam===0?'Today':daysToExam>0?daysToExam+' days':Math.abs(daysToExam)+' days ago'}</strong></div>
 ${nextBlock?'<button data-resume-block="'+esc(nextBlock.id)+'" class="summer-next"><span>Next scheduled block</span><strong>'+esc(nextBlock.block.title)+'</strong><small>'+longDate(nextBlock.date)+' · '+durationLabel(nextBlock.remaining)+' remaining</small></button>':''}
 </div></section>
 <div class="summer-charts">
 <section class="card summer-chart"><div class="summer-section-head"><div><h3>Study activity</h3><p>Logged or completed calendar blocks versus planned time</p></div><button data-view="calendar">Log time</button></div>
 <div class="summer-days-chart" aria-label="Study time by date">${upcomingDays.map(day=>{
  const d=perDay[day],ratio=d.planned?100*d.credited/d.planned:0;return '<div class="summer-day" title="'+esc(longDate(day)+': '+durationLabel(d.credited)+' / '+durationLabel(d.planned))+'"><div class="summer-day-track"><i style="height:'+Math.min(100,ratio)+'%"></i></div><small>'+Number(day.slice(-2))+'</small></div>';
 }).join('')}</div><div class="summer-chart-legend"><span><i></i> Logged</span><span>'+longDate(upcomingDays[0]||date)+' – '+longDate(upcomingDays.at(-1)||date)+'</span></div></section>
 <section class="card summer-chart"><div class="summer-section-head"><div><h3>Accuracy by day</h3><p>First attempts only; retries do not inflate scores.</p></div><button data-summer-scroll="summer-log">Log results</button></div>
 ${recentDays.length?'<div class="summer-score-chart">'+recentDays.map(day=>{const d=aggregate(all.filter(s=>s.date===day)),p=percent(d.correct,d.total);return '<div><span>'+longDate(day)+'</span><div class="summer-score-track"><i style="width:'+p+'%"></i></div><strong>'+p+'%</strong></div>';}).join('')+'</div>':'<div class="summer-empty">No practice scores yet. Use Practice or log results from a study session below.</div>'}</section></div>
 <section class="card summer-topics" id="summer-mastery"><div class="summer-section-head"><div><h3>Topic mastery</h3><p>Recent first-attempt accuracy; whole session batches are retained up to at least 10 questions. Mastery requires ≥90%, at least 5 recent questions and all four checks.</p></div>
 <label class="summer-filter">Show <select data-summer-filter><option value="all" ${focusFilter==='all'?'selected':''}>All topics</option><option value="not-mastered" ${focusFilter==='not-mastered'?'selected':''}>Not mastered</option><option value="weak" ${focusFilter==='weak'?'selected':''}>Weak / developing</option></select></label></div>
 <div class="summer-table-scroll"><table class="summer-table"><thead><tr><th>Topic</th><th>Recent score</th><th>Mastery evidence</th><th>Status</th><th></th></tr></thead><tbody>
 ${visibleTopics.map(t=>`<tr><td><strong>${esc(t.name)}</strong><small>${esc(t.source)}</small></td><td><strong>${scoreText(t.score)}</strong><small>${t.current.total?t.current.correct+'/'+t.current.total+' correct':'No attempts'}</small><progress max="100" value="${t.score??0}"></progress></td>
 <td><div class="summer-evidence">${milestones.map(m=>'<label><input type="checkbox" data-evidence="'+t.id+':'+m.id+'" '+(prep.evidence[t.id]?.[m.id]?'checked':'')+'><span>'+m.label+'</span></label>').join('')}</div></td><td><span class="summer-pill ${t.tone}">${t.status}</span></td><td><a href="${practiceLink(t.id)}">Practise ›</a></td></tr>`).join('')||'<tr><td colspan="5">No topics in this filter.</td></tr>'}
 </tbody></table></div></section>
 <div class="summer-two-col">
 <section class="card summer-form-card" id="summer-log"><div class="summer-section-head"><div><h3>Log a practice session</h3><p>Record independent first attempts from ChatGPT, workshops or Moodle. Website practice is counted automatically.</p></div></div>
 <form data-summer-form="session" class="summer-form">
 <label>Topic<select name="topic" required>${topicOptions(next.id)}</select></label>
 <div class="summer-form-row"><label>Type<select name="type">${practiceTypes.map(t=>'<option>'+t+'</option>').join('')}</select></label><label>Date<input type="date" name="date" value="${date}" required></label></div>
 <div class="summer-form-row"><label>Correct<input name="correct" type="number" min="0" max="1000" required placeholder="0"></label><label>Attempted<input name="total" type="number" min="1" max="1000" required placeholder="10"></label></div>
 <label>Notes (optional)<input name="notes" maxlength="300" placeholder="e.g. Workshop 1, questions 1–5"></label>
 <button class="primary" type="submit">Save session</button></form>
 <div class="summer-history"><h4>Recent manual sessions</h4>${all.filter(s=>s.source==='Manual').slice(0,8).map(s=>'<div class="summer-history-row"><div><strong>'+esc(summerTopics[s.topic-1].name)+'</strong><small>'+longDate(s.date)+' · '+esc(s.type||'Practice')+' · '+s.correct+'/'+s.total+(s.notes?' · '+esc(s.notes):'')+'</small></div><span>'+percent(s.correct,s.total)+'%</span><button type="button" data-remove-session="'+esc(s.id)+'" aria-label="Delete session">×</button></div>').join('')||'<p class="summer-empty">No sessions logged.</p>'}</div></section>
 <section class="card summer-form-card" id="summer-mistakes"><div class="summer-section-head"><div><h3>Mistake log</h3><p>${due.length} due now · ${open.length} open. Log the cause, not just the answer.</p></div></div>
 <form data-summer-form="mistake" class="summer-form">
 <label>Topic<select name="topic" required>${topicOptions(next.id)}</select></label>
 <label>Mistake type<select name="type">${mistakeTypes.map(t=>'<option>'+t+'</option>').join('')}</select></label>
 <label>What went wrong?<textarea name="note" rows="2" maxlength="500" required placeholder="What did I misunderstand?"></textarea></label>
 <label>Fix or retest plan<input name="fix" maxlength="400" placeholder="e.g. Redo a new variation without hints"></label>
 <button class="primary" type="submit">Add mistake</button></form>
 <div class="summer-history"><div class="summer-section-head"><h4>Retest queue</h4><button data-show-resolved>${showPrevious?'Hide fixed':'Show fixed'}</button></div>
 ${visibleMistakes.slice(0,20).map(m=>'<div class="summer-mistake"><div class="summer-mistake-meta"><span class="summer-pill '+(m.resolved?'mastered':m.due<=date?'weak':'developing')+'">'+(m.resolved?'Fixed':m.due<=date?'Due':'Due '+longDate(m.due))+'</span><small>'+esc(summerTopics[m.topic-1]?.name||'Topic')+' · '+esc(m.type)+'</small></div><strong>'+esc(m.note)+'</strong>'+(m.fix?'<p>'+esc(m.fix)+'</p>':'')+'<small>'+Number(m.retests||0)+'/3 independent retests</small><div class="summer-actions">'+(m.resolved?'<button data-reopen-mistake="'+esc(m.id)+'">Reopen</button>':'<button data-pass-mistake="'+esc(m.id)+'">Retest passed</button><button data-retry-mistake="'+esc(m.id)+'">Still struggling</button>')+'<button data-remove-mistake="'+esc(m.id)+'" aria-label="Remove mistake">Delete</button></div></div>').join('')||'<p class="summer-empty">No open mistakes logged.</p>'}
 ${automatic.length?'<h4>Missed website questions</h4>'+automatic.slice(0,8).map(([,a])=>'<div class="summer-auto-miss"><span>'+esc(a.topic||summerTopics[a.week-1]?.name)+'<small>'+esc((a.prompt||'').slice(0,100))+'</small></span><a href="'+practiceLink(a.week)+'">Review ›</a></div>').join(''):''
 }</div></section></div>
 <div class="summer-two-col">
 <section class="card summer-form-card"><div class="summer-section-head"><div><h3>Mock exams & readiness</h3><p>Use independent timed mocks, then correct and retest.</p></div><button data-view="calendar">Log mock</button></div>
 ${mocks.length?mocks.map(([id,r])=>'<div class="summer-mock"><span>'+esc(progress.blocks.get(id).title)+'<small>'+longDate(r.recordedOn)+'</small></span><strong>'+r.score+'%</strong></div>').join(''):'<p class="summer-empty">Two timed mock blocks are scheduled in the calendar.</p>'}
 <div class="summer-readiness">${readinessSteps.map(([id,label])=>'<label><input type="checkbox" data-readiness="'+id+'" '+(prep.readiness[id]?'checked':'')+'>'+label+'</label>').join('')}</div></section>
 <section class="card summer-form-card"><div class="summer-section-head"><div><h3>Exam settings</h3><p>Adjust these when the university confirms the new date.</p></div></div>
 <form data-summer-form="settings" class="summer-form"><label>Confirmed exam date<input type="date" name="exam" value="${esc(examDate)}"></label><label>Exam target (%)<input type="number" name="target" min="90" max="100" required value="${target}"></label><button class="primary">Save settings</button></form>
 <p class="summer-note">The 17-day, 68-hour calendar is a provisional 24 Dec–9 Jan study plan. Move blocks around work and holidays. Marking a block done credits its planned duration; log minutes for partial work.</p><p class="summer-note">Progress is saved on this browser and included in Study Desk backups. Practice questions are original revision questions, not official exam papers.</p></section></div>`;
 const rerender=()=>renderSummer(root,{state,progress,escape:esc,today,save,notify});
 const persist=(msg)=>{save();rerender();if(msg)notify(msg);};
 root.querySelector('[data-summer-filter]').onchange=e=>{root.dataset.topicFilter=e.target.value;rerender();};
 root.querySelectorAll('[data-evidence]').forEach(el=>el.onchange=()=>{const [id,key]=el.dataset.evidence.split(':');(prep.evidence[id]??={})[key]=el.checked;persist();});
 root.querySelectorAll('[data-readiness]').forEach(el=>el.onchange=()=>{prep.readiness[el.dataset.readiness]=el.checked;persist();});
 root.querySelectorAll('[data-summer-scroll]').forEach(el=>el.onclick=()=>document.getElementById(el.dataset.summerScroll)?.scrollIntoView({behavior:'smooth',block:'start'}));
 root.querySelector('[data-show-resolved]').onclick=()=>{root.dataset.showResolved=showPrevious?'no':'yes';rerender();};
 root.querySelectorAll('[data-summer-form]').forEach(form=>form.onsubmit=event=>{
  event.preventDefault();const data=new FormData(form),kind=form.dataset.summerForm;
  if(kind==='session'){
   const topic=Number(data.get('topic')),correct=Number(data.get('correct')),total=Number(data.get('total'));
   const session={id:crypto.randomUUID(),topic,correct,total,type:String(data.get('type')),date:String(data.get('date')),at:String(data.get('date'))+'T'+new Date().toISOString().slice(11),notes:String(data.get('notes')).trim()};
   if(!cleanSession(session)||total>1000){notify('Enter a valid score: correct cannot exceed attempted.');return;}
   prep.sessions.push(session);persist('Practice session logged.');
  }else if(kind==='mistake'){
   const topic=Number(data.get('topic')),note=String(data.get('note')).trim();
   if(!validId(topic)||!note){notify('Enter the mistake and its topic.');return;}
   prep.mistakes.push({id:crypto.randomUUID(),topic,type:String(data.get('type')),note,fix:String(data.get('fix')).trim(),date,due:date,retests:0,resolved:false});persist('Mistake added to your retest queue.');
  }else{
   const value=Number(data.get('target')),newDate=String(data.get('exam'));
   if(!Number.isInteger(value)||value<90||value>100){notify('Choose an exam target from 90 to 100 percent.');return;}
   prep.target=value;if(exam)exam.date=newDate||null;persist('Exam settings saved.');
  }
 });
 root.querySelectorAll('[data-remove-session]').forEach(el=>el.onclick=()=>{if(!confirm('Delete this practice session?'))return;prep.sessions=prep.sessions.filter(s=>s.id!==el.dataset.removeSession);persist('Session deleted.');});
 const mistakeAction=(attribute,callback)=>root.querySelectorAll('[data-'+attribute+']').forEach(el=>el.onclick=()=>{
  const id=el.getAttribute('data-'+attribute), mistake=prep.mistakes.find(m=>m.id===id);
  if(mistake)callback(mistake);
 });
 mistakeAction('pass-mistake',m=>{if(m.lastRetest===date){notify('Already retested today. Return on the next review date.');return;}if(m.due>date){notify('This delayed retest is not due yet.');return;}m.retests=Math.min(3,(m.retests||0)+1);m.lastRetest=date;m.resolved=m.retests===3;m.due=shiftDate(date,m.retests===1?1:3);persist(m.resolved?'Mistake verified as fixed.':'Retest passed. Next review '+longDate(m.due)+'.');});
 mistakeAction('retry-mistake',m=>{m.retests=0;m.lastRetest=null;m.due=date;m.resolved=false;persist('Keep this mistake in today’s queue.');});
 mistakeAction('reopen-mistake',m=>{m.retests=0;m.lastRetest=null;m.due=date;m.resolved=false;persist('Mistake reopened.');});
 mistakeAction('remove-mistake',m=>{if(!confirm('Delete this mistake?'))return;prep.mistakes=prep.mistakes.filter(x=>x.id!==m.id);persist('Mistake removed.');});
}
