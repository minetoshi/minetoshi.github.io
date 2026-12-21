(() => {
"use strict";
const BRIDGE=window.DP700_BRIDGE||[], ADV=window.DP700_ADVANCED||[], MID=window.DP700_INTERMEDIATE||[], BASIC=window.DP700_BASICS||[], Q=window.DP700_QUESTIONS||[], PA_LIVE=window.DP700_PA_LIVE_20261106||[], PA_NOV14=window.DP700_PA_20261114||[], PA_PDF=window.DP700_PA_PDF_20261112||[], META=window.DP700_META||{}, OBJ=window.DP700_OBJECTIVES||[];
const OBJECTIVE_LABELS=META.mobile?window.DP700_OBJECTIVE_LABELS||{}:{};
const ALL=[...new Map([...Q,...BASIC,...MID,...ADV,...BRIDGE,...PA_LIVE,...PA_NOV14,...PA_PDF].map(q=>[q.id,q])).values()];
const ungradedQuestion=q=>q.reviewStatus==="review"||q.scorable===false;
const provisionalQuestion=q=>String(q.origin||"").startsWith("pa");
// Curated, stable question IDs. Select by the knowledge required, not by incidental
// keywords in the question or distractors. Keep the original question and history.
const FOCUS_TOPICS=[
 {id:"storage",label:"保存先・参照・複製（Lakehouse / Warehouse / OneLake）",ids:[
  "BASIC-1","O22-A","O22-B","O24-B","O25-B","MID-3",
  "PA50-24","PA50-27","PA50-33","C-KQL-07","ORD-09","ORD-10",
  "PDF-M1-09","PDF-M1-22","PDF-M2-20","PDF-M3-10","PDF-M3-24","PDF-M3-29",
  "PA-20261114-18","PA-20261114-28","PA-PDF-20261112-44","PALIVE-20261106-25"]},
 {id:"orchestration",label:"処理機能の選択・設定（Pipeline / Dataflow Gen2 / Notebook / Copy）",ids:[
  "O16-B","O17-B","O18-B","O23-B","O26-B","PA50-03","PA50-05","PA50-39","ORD-06",
  "PDF-M1-21","PDF-M1-24","PDF-M1-30","PDF-M2-09","PDF-M2-17","PDF-M2-22","PDF-M2-26","PDF-M3-30",
  "PA-20261114-02","PA-20261114-04","PA-20261114-05","PA-20261114-14","PA-20261114-35","PA-20261114-36","PA-20261114-37","PA-20261114-42","PA-20261114-49",
  "PA-PDF-20261112-04","PA-PDF-20261112-21","PA-PDF-20261112-35","PALIVE-20261106-40","PALIVE-20261106-47"]},
 {id:"security",label:"Fabricの権限・セキュリティ（Workspace / Item / OneLake）",ids:[
  "O02-B","O03-B","O08-B","O09-B","O10-B","O11-B","O12-B","O13-B",
  "PA50-07","PA50-10","PA50-12","PA50-13","PA50-14","PA50-16","PA50-17","PA50-19","C-SQL-09",
  "PDF-M1-03","PDF-M1-15","PDF-M1-19","PDF-M2-08","PDF-M2-13","PDF-M2-18","PDF-M2-25","PDF-M2-28","PDF-M3-04","PDF-M3-16","PDF-M3-17","PDF-M3-25",
  "PA-20261114-39","PA-20261114-43","PA-20261114-45","PA-20261114-50","PA-PDF-20261112-16","PA-PDF-20261112-22","PALIVE-20261106-33"]},
 {id:"delta",label:"Delta Lake・テーブル保守（OPTIMIZE / VACUUM / V-Order）",ids:[
  "O49-B","MID-5","C-PY-06","ADV-8","ADV-23","PA50-50","PDF-M1-23","PDF-M2-14","PDF-M2-21","PDF-M3-11","PDF-M3-18",
  "PA-20261114-03","PA-20261114-08","PA-20261114-15","PA-PDF-20261112-08","PALIVE-20261106-14"]},
 {id:"languages",label:"PySpark・KQL・Spark実行環境と性能",ids:[
  "O01-B","O36-B","O53-B","PA50-02","PA50-04","PA50-15","PA50-26",
  "C-PY-01","C-PY-02","C-PY-03","C-PY-04","C-PY-05","C-PY-07","C-PY-08",
  "C-KQL-01","C-KQL-02","C-KQL-03","C-KQL-04","C-KQL-05","C-KQL-06","C-KQL-08","C-KQL-09","C-KQL-10",
  "MID-12","MID-13","ADV-14","ADV-28","ADV-30","BRIDGE-9",
  "PDF-M1-02","PDF-M1-05","PDF-M1-07","PDF-M1-10","PDF-M2-10","PDF-M2-11","PDF-M2-16","PDF-M2-19","PDF-M2-29","PDF-M2-30","PDF-M3-02","PDF-M3-07","PDF-M3-15",
  "PA-20261114-01","PA-20261114-07","PA-20261114-09","PA-20261114-24","PA-20261114-31","PA-20261114-34","PA-20261114-41","PA-20261114-47",
  "PA-PDF-20261112-11","PA-PDF-20261112-43","PA-PDF-20261112-47","PA-PDF-20261112-48","PALIVE-20261106-49"]},
 {id:"streaming",label:"Eventstream・Eventhouse・ストリーミング処理",ids:[
  "O21-B","O31-B","O34-B","O35-B","O37-B","O52-B","C-PY-09","C-PY-10","ADV-25",
  "PDF-M1-08","PDF-M1-14","PDF-M1-20","PDF-M2-02","PDF-M2-07","PDF-M2-15","PDF-M3-06","PDF-M3-12",
  "PA50-28","PA50-30","PA50-32","PA50-35","PA50-40","PALIVE-20261106-20","PALIVE-20261106-30",
  "PA-20261114-16","PA-20261114-17","PA-20261114-19","PA-20261114-20","PA-20261114-23","PA-20261114-25","PA-20261114-26","PA-20261114-30",
  "PA-PDF-20261112-12","PA-PDF-20261112-37","PA-PDF-20261112-50"]}
];
const FOCUS_ID_SET=new Set(FOCUS_TOPICS.flatMap(topic=>topic.ids));
const PA_NOV14_IDS=new Set(PA_NOV14.map(q=>q.id));
function focusPool(topicId="all",scope="all"){
 const ids=topicId==="all"?FOCUS_ID_SET:new Set(FOCUS_TOPICS.find(t=>t.id===topicId)?.ids||[]);
 return ALL.filter(q=>ids.has(q.id)&&!ungradedQuestion(q)&&(scope==="all"||scope==="paNov14"&&PA_NOV14_IDS.has(q.id)));
}
function focusSelection(){return [$("focusTopic").value,$("focusScope").value].join("|");}
function renderFocus(){
 if(!$("focusTopic"))return;
 const topicSelect=$("focusTopic"),scope=$("focusScope").value,selected=topicSelect.value||"all";
 topicSelect.innerHTML=[{id:"all",label:"重点6分野すべて"},...FOCUS_TOPICS].map(t=>'<option value="'+t.id+'">'+escapeHtml(t.label)+'（'+focusPool(t.id,scope).length+'問）</option>').join("");
 topicSelect.value=selected;
 const pool=focusPool(topicSelect.value,scope),unseen=pool.filter(q=>!itemStat(q.id).attempts).length,wrong=pool.filter(q=>itemStat(q.id).lastWrong).length;
 $("focusSummary").textContent="対象 "+pool.length+"問 ・ 未着手 "+unseen+"問 ・ 要復習 "+wrong+"問";
 $("focusStart20").textContent="重点"+Math.min(20,pool.length)+"問（未着手優先）";
 $("focusStartAll").textContent="対象全"+pool.length+"問";
 $("focusStartWrong").textContent="重点の間違い復習（"+wrong+"問）";
 $("focusStart20").disabled=!pool.length;
 $("focusStartAll").disabled=!pool.length;
 $("focusStartWrong").disabled=!wrong;
}

const KEY="dp700-dojo-v2";
const $=id=>document.getElementById(id);
const els={
 home:$("home"),quiz:$("quiz"),result:$("result"),attempts:$("statAttempts"),rate:$("statRate"),wrong:$("statWrong"),
 readiness:$("readiness"),domainStats:$("domainStats"),domainSelect:$("domainSelect"),quizMode:$("quizMode"),
 quizCounter:$("quizCounter"),progress:$("progressBar"),timer:$("timer"),qDomain:$("qDomain"),qSkill:$("qSkill"),
 qDiff:$("qDiff"),qType:$("qType"),caseBox:$("caseBox"),codeBox:$("codeBox"),qText:$("qText"),choices:$("choices"),
 feedback:$("feedback"),answerBtn:$("answerBtn"),nextBtn:$("nextBtn"),resultPct:$("resultPct"),resultMsg:$("resultMsg"),
 resultBreakdown:$("resultBreakdown"),bankInfo:$("bankInfo")
};
const store=load(); let session=null, timerHandle=null;
function validExamDate(value){if(!/^\d{4}-\d{2}-\d{2}$/.test(value||""))return false;const [year,month,day]=value.split("-").map(Number),date=new Date(year,month-1,day);return date.getFullYear()===year&&date.getMonth()+1===month&&date.getDate()===day;}
function load(){try{const s=JSON.parse(localStorage.getItem(KEY)||"{}");return {items:s.items||{},totalAttempts:s.totalAttempts||0,totalCorrect:s.totalCorrect||0,sessions:s.sessions||[],studyPlan:s.studyPlan&&validExamDate(s.studyPlan.examDate)?{examDate:s.studyPlan.examDate}:null};}catch(e){return {items:{},totalAttempts:0,totalCorrect:0,sessions:[],studyPlan:null};}}
function save(){localStorage.setItem(KEY,JSON.stringify(store));}
function shuffle(a){const x=[...a];for(let i=x.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[x[i],x[j]]=[x[j],x[i]];}return x;}
function sample(a,n){return shuffle(a).slice(0,Math.min(n,a.length));}
function domains(){return [...new Set(Q.map(q=>q.domain))];}
function pct(a,b){return b?Math.round(a/b*100):0;}
function itemStat(id){return store.items[id]||{attempts:0,correct:0,streak:0,lastWrong:false,nextReview:0};}
function escapeHtml(s){return String(s??"").replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#039;"}[m]));}
function typeLabel(t){return ({single:"単一選択",multi:"複数選択",case:"ケース",code:"コード",order:"並べ替え",group:"組み合わせ・穴埋め"})[t]||t;}
function domainAgg(d){const ids=ALL.filter(q=>q.domain===d&&!ungradedQuestion(q)).map(q=>q.id);let a=0,c=0,attempted=0;ids.forEach(id=>{const s=itemStat(id);a+=s.attempts;c+=s.correct;if(s.attempts)attempted++;});return {attempts:a,correct:c,attempted,total:ids.length,rate:pct(c,a)};}
function localDateString(date=new Date()){return [date.getFullYear(),String(date.getMonth()+1).padStart(2,"0"),String(date.getDate()).padStart(2,"0")].join("-");}
function daysThroughExam(examDate){const today=localDateString().split("-").map(Number),target=examDate.split("-").map(Number);return Math.round((Date.UTC(target[0],target[1]-1,target[2])-Date.UTC(today[0],today[1]-1,today[2]))/86400000)+1;}
function dailyUnseenCount(unseen){const days=store.studyPlan?.examDate?daysThroughExam(store.studyPlan.examDate):0;return Math.min(unseen,days>0?Math.min(50,Math.ceil(unseen/days)):10);}
function renderObjectiveFocus(){
 const groups=new Map();for(const q of Q){if(!/^O\d+$/.test(q.objectiveId||"")||ungradedQuestion(q))continue;if(!groups.has(q.objectiveId))groups.set(q.objectiveId,{id:q.objectiveId,name:OBJECTIVE_LABELS[q.objectiveId]||q.skill||q.objectiveId,questions:[]});groups.get(q.objectiveId).questions.push(q);}
 const rows=[...groups.values()].map(row=>{const stats=row.questions.map(q=>itemStat(q.id)),attempts=stats.reduce((n,s)=>n+s.attempts,0),correct=stats.reduce((n,s)=>n+s.correct,0),learned=stats.filter(s=>s.attempts).length;return {...row,attempts,correct,learned,rate:pct(correct,attempts)};});
 rows.sort((a,b)=>{const priority=x=>x.attempts&&x.rate<80?0:x.learned<x.questions.length?1:2;return priority(a)-priority(b)||a.rate-b.rate||a.learned-b.learned||a.id.localeCompare(b.id);});
 $("objectiveFocus").innerHTML=rows.slice(0,3).map(row=>`<div class="objectiveRow"><div><b>${escapeHtml(row.name)}</b><span class="small">${row.learned}/${row.questions.length}問経験${row.attempts?` ・ 正答率${row.rate}%`:" ・ 未着手"}</span></div><button class="btn secondary" data-objective="${escapeHtml(row.id)}">解く</button></div>`).join("");
 $("objectiveFocus").querySelectorAll("[data-objective]").forEach(button=>button.addEventListener("click",()=>start("objective",button.dataset.objective)));
}
function renderMobileCoach(ds,activeStats,due,wrong){
 const learned=activeStats.filter(x=>x.attempts>0).length,unseen=ALL.length-learned,examDate=store.studyPlan?.examDate||"";
 const input=$("examDate");input.min=localDateString();input.value=examDate;
 if(!examDate)$("planSummary").textContent=`上の欄をタップして試験日を選択。未着手${unseen}問を終えるための1日あたりの目安を表示します。`;
 else{const days=daysThroughExam(examDate);$("planSummary").textContent=days<1?"試験日が過ぎています。新しい日付を設定してください。":unseen?`試験日まで${days}日。未着手${unseen}問を一周する目安は1日${Math.ceil(unseen/days)}問です。${Math.ceil(unseen/days)>50?"1回最大50問で、複数回に分けて進められます。":""}合格を保証する目標ではありません。`:`試験日まで${days}日。全問を一度経験済みです。期限復習と弱点演習を続けましょう。`;}
 const candidates=ds.map(d=>({domain:d,...domainAgg(d)})).sort((a,b)=>(a.attempted>0)-(b.attempted>0)||a.rate-b.rate||a.attempted-b.attempted);
 const weak=candidates[0];
 if(weak){$("weakSummary").textContent=weak.attempted?`${weak.domain}：正答率${weak.rate}%・${weak.attempted}/${weak.total}問経験`:`未着手の分野：${weak.domain}（全${weak.total}問）`;$("weakStartBtn").onclick=()=>start("domain",weak.domain);}
 $("focusCounts").textContent=`期限復習 ${due}問 ・ 間違い ${wrong}問 ・ 未着手 ${unseen}問`;
 $("dailyStartBtn").textContent=due?`期限復習を始める（${Math.min(due,25)}問 / 対象${due}問）`:wrong?`間違いを復習する（${Math.min(wrong,25)}問 / 対象${wrong}問）`:unseen?`未着手から${dailyUnseenCount(unseen)}問を始める（残り${unseen}問）`:"定着確認の10問を始める";
 $("dailyStartBtn").onclick=()=>start(due?"due":wrong?"wrong":"focus10");
 renderObjectiveFocus();
}
function renderHome(){
 clearTimer();
 const activeStats=ALL.filter(q=>!ungradedQuestion(q)).map(q=>itemStat(q.id));
 const activeAttempts=activeStats.reduce((n,x)=>n+x.attempts,0),activeCorrect=activeStats.reduce((n,x)=>n+x.correct,0);
 els.attempts.textContent=activeAttempts;
 els.rate.textContent=activeAttempts?pct(activeCorrect,activeAttempts)+"%":"--";
 els.wrong.textContent=ALL.filter(q=>!ungradedQuestion(q)&&itemStat(q.id).lastWrong).length;
 const ds=domains();
 els.domainSelect.innerHTML=ds.map(d=>'<option value="'+escapeHtml(d)+'">'+escapeHtml(d)+'</option>').join("");
 els.domainStats.innerHTML=ds.map(d=>{const s=domainAgg(d);return '<div class="domain"><div class="row"><b>'+escapeHtml(d)+'</b><span class="small">'+(s.attempts?s.rate+"%":"--")+' ・ '+s.attempted+'/'+s.total+'問経験</span></div><div class="bar"><i style="width:'+(s.attempts?s.rate:0)+'%"></i></div></div>';}).join("");
 const uniqueObj=new Set(Q.map(q=>q.objectiveId).filter(x=>/^O\d+/.test(x))).size;
 const codeCount=Q.filter(q=>q.type==="code").length, multiCount=Q.filter(q=>q.type==="multi").length, caseCount=Q.filter(q=>q.type==="case").length, orderCount=Q.filter(q=>q.type==="order").length;
 if(els.bankInfo){const target=META.objectiveCount||49;const bankSize=META.mobile?`演習${ALL.length}問（基本${Q.length}＋段階${ALL.length-Q.length}）`:Q.length+"問";els.bankInfo.textContent=META.mobile?bankSize:bankSize+" / 公式"+target+"項目 "+uniqueObj+"/"+target+" / コード"+codeCount+" / 複数選択"+multiCount+" / ケース"+caseCount+" / 並べ替え"+orderCount;}
 const overall=activeAttempts?pct(activeCorrect,activeAttempts):0;
 const minDomain=Math.min(...ds.map(d=>domainAgg(d).attempts?domainAgg(d).rate:0));
 const distinct=activeStats.filter(x=>x.attempts>0).length;
 if(distinct<30) els.readiness.textContent="まず30問ほど解いて現在地を診断してください。現在 "+distinct+"問経験済みです。";
 else if(overall>=85&&minDomain>=80) els.readiness.textContent="この問題集では高い正答率です。公式Practice Assessmentと実操作で理解を確認してください。";
 else if(overall>=75) els.readiness.textContent="あと一段です。80%未満の分野と間違い復習を優先してください。";
 else els.readiness.textContent="基礎固めが必要です。分野別20問→解説→間違い復習の順で進めてください。";
 if(META.mobile){
  const now=Date.now(), today=new Date().toDateString();
  const due=ALL.filter(q=>itemStat(q.id).nextReview&&itemStat(q.id).nextReview<=now).length;
  const learned=activeStats.filter(x=>x.attempts>0).length;
  const todayCount=ALL.filter(q=>itemStat(q.id).lastAttempt&&new Date(itemStat(q.id).lastAttempt).toDateString()===today).length;
  $("dailyProgress").textContent=`経験済み ${learned}/${ALL.length}問 ・ 今日 ${todayCount}問 ・ 期限復習 ${due}問`;
  $("dailyProgressBar").style.width=pct(learned,ALL.length)+"%";
  const wrong=Number(els.wrong.textContent);
  renderMobileCoach(ds,activeStats,due,wrong);
  $("restoreHistoryBtn").hidden=!localStorage.getItem(KEY+"-backup");
 }
 renderFocus();
 els.home.classList.remove("hidden");els.quiz.classList.add("hidden");els.result.classList.add("hidden");
}
function stratified(n){
 const ds=domains(), base=Math.floor(n/ds.length), rem=n%ds.length; let out=[];
 ds.forEach((d,i)=>out=out.concat(sample(Q.filter(q=>q.domain===d),base+(i<rem?1:0))));
 return shuffle(out);
}
function choose(mode,domain){
 if(["fabricFocus20","fabricFocusAll","fabricFocusWrong"].includes(mode)){
  const [topic,scope]=String(domain||"all|all").split("|");
  const pool=focusPool(topic,scope);
  if(mode==="fabricFocusAll")return pool.slice();
  if(mode==="fabricFocusWrong")return pool.filter(q=>itemStat(q.id).lastWrong);
  // Unseen first, then previous mistakes, then learned items, with random ties.
  const priority=q=>!itemStat(q.id).attempts?0:itemStat(q.id).lastWrong?1:2;
  return shuffle(pool).sort((a,b)=>priority(a)-priority(b)).slice(0,20);
 }
 if(mode==="allQuestions")return ALL.slice();
 if(mode==="bridge9")return BRIDGE.slice();
 if(mode==="adv15")return ADV.slice();
 if(mode==="mid15")return MID.slice();
 if(mode==="basic15")return BASIC.slice();
 if(mode==="quick10")return sample(Q,10);
 if(mode==="focus10"){
   const scorable=ALL.filter(q=>!ungradedQuestion(q)),unseen=scorable.filter(q=>!itemStat(q.id).attempts);
   if(unseen.length)return sample(unseen,dailyUnseenCount(unseen.length));
   const ranked=shuffle(scorable).sort((a,b)=>{const x=itemStat(a.id),y=itemStat(b.id);return (x.correct/Math.max(x.attempts,1))-(y.correct/Math.max(y.attempts,1))||x.streak-y.streak;});
   return ranked.slice(0,10);
 }
 if(mode==="train20")return sample(Q,20);
 if(mode==="mock45")return stratified(45);
 if(mode==="pdf90")return shuffle(Q.filter(q=>q.origin==="pdf90"));
 if(/^pdf[123]$/.test(mode))return Q.filter(q=>q.origin==="pdf90"&&q.pdfExam===Number(mode.slice(3)));
 if(mode==="pa50ja")return shuffle(Q.filter(q=>q.origin==="pa50-ja"));
 if(mode==="paLive50")return PA_LIVE.slice();
 if(mode==="paNov14")return PA_NOV14.slice();
 if(mode==="paPdf50")return PA_PDF.slice();
 if(mode==="pa25"){
   const preferred=Q.filter(q=>q.difficulty==="Hard" || ["case","multi","code","order"].includes(q.type));
   const ds=domains(), base=Math.floor(25/ds.length), rem=25%ds.length; let out=[];
   ds.forEach((d,i)=>out=out.concat(sample(preferred.filter(q=>q.domain===d),base+(i<rem?1:0))));
   return shuffle(out);
 }
 if(mode==="code")return sample(Q.filter(q=>q.type==="code"),20);
 if(mode==="wrong")return sample(ALL.filter(q=>!ungradedQuestion(q)&&itemStat(q.id).lastWrong),25);
 if(mode==="due"){const now=Date.now();return sample(ALL.filter(q=>{const s=itemStat(q.id);return !ungradedQuestion(q)&&s.nextReview&&s.nextReview<=now;}),25);}
 if(mode==="domain")return sample(Q.filter(q=>q.domain===domain),20);
 if(mode==="domainAll")return shuffle(Q.filter(q=>q.domain===domain));
 if(mode==="objective")return Q.filter(q=>q.objectiveId===domain);
 return sample(Q,10);
}
function modeLabel(m){return ({fabricFocus20:"Fabric重点20問",fabricFocusAll:"Fabric重点全問",fabricFocusWrong:"Fabric重点・間違い復習",allQuestions:"全バンク全問（"+ALL.length+"問）",bridge9:"最上級ステップ",adv15:"上級ステップ",mid15:"中級ステップ",basic15:"初級ステップ",pdf90:"図解PDF 全90問",pdf1:"図解模試 第1回",pdf2:"図解模試 第2回",pdf3:"図解模試 第3回",quick10:"10問クイック",focus10:"今日の優先演習",train20:"20問演習",mock45:"本番模試45問",pa25:"PA予行25問",pa50ja:"PA論点50問（日本語）",paLive50:"PA実戦50問（2026/11/6）",paNov14:"PA復習50問（2026/11/14）",paPdf50:"PDF検証版50問（2026/11/12）",code:"コード20問",wrong:"間違い復習",due:"期限復習",domain:"分野別20問",domainAll:"このジャンルを全問",objective:"テーマ別演習"})[m]||"演習";}
const previousFirstQuestion = new Map();
function shuffleForSession(questions, mode, domain){
 const shuffled = shuffle(questions);
 const key = JSON.stringify([mode, domain]);
 if(shuffled.length > 1 && shuffled[0].id === previousFirstQuestion.get(key)){
  const next = 1 + Math.floor(Math.random() * (shuffled.length - 1));
  [shuffled[0], shuffled[next]] = [shuffled[next], shuffled[0]];
 }
 if(shuffled.length) previousFirstQuestion.set(key, shuffled[0].id);
 return shuffled;
}
function start(mode,domain){
 const questions=shuffleForSession(choose(mode,domain),mode,domain);if(!questions.length){alert(mode==="wrong"?"間違い復習の対象はありません。":"復習対象がありません。");return;}
 session={mode,domain,questions,index:0,selected:new Set(),results:[],answered:false,mock:mode==="mock45",choiceOrders:{},orderState:{},startedAt:Date.now(),deadline:mode==="mock45"?Date.now()+100*60*1000:null};
 els.home.classList.add("hidden");els.result.classList.add("hidden");els.quiz.classList.remove("hidden");
 if(session.mock)startTimer();
 renderQuestion();
}
function startTimer(){clearTimer();updateTimer();timerHandle=setInterval(()=>{updateTimer();if(session&&session.deadline&&Date.now()>=session.deadline)finish(true);},1000);}
function clearTimer(){if(timerHandle){clearInterval(timerHandle);timerHandle=null;}}
function updateTimer(){
 if(!els.timer)return;
 if(!session||!session.deadline){els.timer.textContent="";return;}
 const sec=Math.max(0,Math.floor((session.deadline-Date.now())/1000)),m=Math.floor(sec/60),s=sec%60;
 els.timer.textContent=String(m).padStart(2,"0")+":"+String(s).padStart(2,"0");
 els.timer.classList.toggle("dangerText",sec<=600);
}
function getOrder(q){
 if(!session.choiceOrders[q.id]){
  const order=shuffle((q.choices||q.orderItems||[]).map((_,i)=>i));
  const previous=previousChoiceOrder.get(q.id);
  if(order.length>1&&previous&&order.every((value,i)=>value===previous[i]))[order[0],order[1]]=[order[1],order[0]];
  previousChoiceOrder.set(q.id,order.slice());
  session.choiceOrders[q.id]=order;
 }
 return session.choiceOrders[q.id];
}
const previousChoiceOrder=new Map();
function renderQuestion(){
 const q=session.questions[session.index];session.selected=new Set();session.answered=false;
 els.quizMode.textContent=modeLabel(session.mode)+(session.mode.startsWith("fabricFocus")&&session.domain?.split("|")[1]==="paNov14"?" / PA復習":"");els.quizCounter.textContent=(session.index+1)+" / "+session.questions.length;
 els.progress.style.width=Math.round(session.index/session.questions.length*100)+"%";
 els.qDomain.textContent=q.domain;els.qSkill.textContent=q.id;els.qDiff.textContent=ungradedQuestion(q)?"判定保留・採点対象外":q.answerEvidence==="spec-verified"?"公式仕様照合（独自採点）":provisionalQuestion(q)?"想定解による学習用採点":q.difficulty;els.qType.textContent=typeLabel(q.type);
 els.qText.textContent=q.question+"\n"+(q.instruction||(q.type==="order"?"すべての項目を正しい順に並べてください。":`選択肢から${q.selectCount||q.answers.length}つ選んでください。`));
 els.caseBox.classList.toggle("hidden",!q.caseText);els.caseBox.textContent=q.caseText||"";
 els.codeBox.classList.toggle("hidden",!q.code);els.codeBox.textContent=q.code||"";
 els.feedback.className="feedback hidden";els.feedback.innerHTML="";
 els.answerBtn.classList.remove("hidden");els.nextBtn.classList.add("hidden");els.answerBtn.disabled=true;
 if(q.type==="order"){renderOrder(q);return;}
 if(q.type==="group"){renderGroups(q);return;}
 const order=getOrder(q);
 els.choices.innerHTML=order.map((orig,di)=>'<button class="choice" data-i="'+orig+'"><b>'+String.fromCharCode(65+di)+'.</b> '+escapeHtml(q.choices[orig])+'</button>').join("");
 [...els.choices.children].forEach(b=>b.addEventListener("click",()=>{
   if(session.answered)return;const i=Number(b.dataset.i);
   if(q.type==="multi"){
     if(session.selected.has(i)){session.selected.delete(i);b.classList.remove("selected");}
     else if(session.selected.size<(q.selectCount||q.answers.length)){session.selected.add(i);b.classList.add("selected");}
     els.answerBtn.disabled=session.selected.size!==(q.selectCount||q.answers.length);
   }else{
     session.selected=new Set([i]);[...els.choices.children].forEach(x=>x.classList.remove("selected"));b.classList.add("selected");els.answerBtn.disabled=false;
   }
 }));
}
function renderGroups(q){
 session.groupSelected={};
 els.choices.innerHTML=q.groups.map((g,gi)=>'<fieldset><legend>'+escapeHtml(g.label)+'</legend>'+shuffle(g.indices).map(i=>'<button class="choice" data-g="'+gi+'" data-i="'+i+'">'+escapeHtml(q.choices[i])+'</button>').join('')+'</fieldset>').join('');
 els.choices.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{
  if(session.answered)return;
  const gi=Number(b.dataset.g);session.groupSelected[gi]=Number(b.dataset.i);
  b.parentElement.querySelectorAll('button').forEach(x=>x.classList.toggle('selected',x===b));
  els.answerBtn.disabled=Object.keys(session.groupSelected).length!==q.groups.length;
 }));
}
function renderOrder(q){
 const state=session.orderState[q.id]||(session.orderState[q.id]=getOrder(q).map(i=>q.orderItems[i]));
 els.choices.innerHTML=state.map((txt,i)=>'<div class="orderItem"><span><b>'+(i+1)+'.</b> '+escapeHtml(txt)+'</span><span class="orderBtns"><button data-m="up" data-i="'+i+'">↑</button><button data-m="down" data-i="'+i+'">↓</button></span></div>').join("");
 [...els.choices.querySelectorAll(".orderBtns button")].forEach(b=>b.addEventListener("click",()=>{
   if(session.answered)return;const i=Number(b.dataset.i),dir=b.dataset.m,arr=session.orderState[q.id];
   const j=dir==="up"?i-1:i+1;if(j<0||j>=arr.length)return;[arr[i],arr[j]]=[arr[j],arr[i]];renderOrder(q);
 }));
 els.answerBtn.disabled=false;
}
function sameSet(a,b){if(a.length!==b.length)return false;const x=[...a].sort((m,n)=>m-n),y=[...b].sort((m,n)=>m-n);return x.every((v,i)=>v===y[i]);}
function evaluate(q){
 if(q.type==="group")return q.groups.every((g,i)=>session.groupSelected[i]===g.answer);
 if(q.type==="order"){const a=session.orderState[q.id]||[];return a.length===q.orderItems.length&&a.every((v,i)=>v===q.orderItems[i]);}
 return sameSet([...session.selected],q.answers);
}
function updateStat(q,correct){
 const s=itemStat(q.id);s.attempts++;store.totalAttempts++;
 if(correct){s.correct++;store.totalCorrect++;s.streak=(s.streak||0)+1;s.lastWrong=false;const days=[1,3,7,14,30][Math.min(s.streak-1,4)];s.nextReview=Date.now()+days*86400000;}
 else{s.streak=0;s.lastWrong=true;s.nextReview=Date.now()+86400000;}
 s.lastAttempt=Date.now();store.items[q.id]=s;save();
}
function answer(){
 if(!session||session.answered||els.answerBtn.disabled)return;
 const q=session.questions[session.index],correct=evaluate(q),ungraded=ungradedQuestion(q);
 if(!ungraded)updateStat(q,correct);
 session.results.push({id:q.id,domain:q.domain,type:q.type,correct:ungraded?null:correct});session.answered=true;
 if(q.type==="group"){
 els.choices.querySelectorAll("button").forEach(b=>{b.disabled=true;const gi=Number(b.dataset.g),i=Number(b.dataset.i);if(!ungraded&&!provisionalQuestion(q)&&q.groups[gi].answer===i)b.classList.add("correct");if(!ungraded&&!provisionalQuestion(q)&&session.groupSelected[gi]===i&&q.groups[gi].answer!==i)b.classList.add("wrong");});
 }else if(q.type!=="order"){
  [...els.choices.children].forEach(b=>{b.disabled=true;const orig=Number(b.dataset.i);if(!ungraded&&!provisionalQuestion(q)&&q.answers.includes(orig))b.classList.add("correct");if(!ungraded&&!provisionalQuestion(q)&&session.selected.has(orig)&&!q.answers.includes(orig))b.classList.add("wrong");});
 }else{
  [...els.choices.querySelectorAll("button")].forEach(b=>b.disabled=true);
  [...els.choices.querySelectorAll(".orderItem")].forEach((row,i)=>row.classList.add(session.orderState[q.id][i]===q.orderItems[i]?"correct":"wrong"));
 }
 els.feedback.className="feedback "+(ungraded?"":correct?"ok":"bad");
 let correctText=q.type==="group"?q.groups.map(g=>escapeHtml(g.label)+"："+escapeHtml(q.choices[g.answer])).join("<br>"):q.type==="order"?q.orderItems.map((x,i)=>(i+1)+". "+escapeHtml(x)).join("<br>"):q.answers.map(i=>escapeHtml(q.choices[i])).join(" / ");
 const paDetail=!ungraded&&!q.qualityRevision&&window.DP700_PA_EXPLAIN?window.DP700_PA_EXPLAIN(q,getOrder(q)):"";
 const notes=paDetail?"":(q.choiceNotes?'<ul>'+getOrder(q).map((original,i)=>'<li><b>'+String.fromCharCode(65+i)+'.</b> '+escapeHtml(q.choiceNotes[original])+'</li>').join('')+'</ul>':'');
 const pdf=q.pdfPage?'<p><a href="./DP700_Visual_Guide_JA.pdf#page='+q.pdfPage+'" target="_blank" rel="noopener">図解PDFの'+q.pdfPage+'ページで復習 →</a></p>':'';
 els.feedback.innerHTML="<h3>"+(ungraded?"判定保留（採点対象外）":provisionalQuestion(q)?(correct?"想定解答と一致":"想定解答と不一致"):(correct?"正解":"不正解"))+"</h3><div><b>"+(ungraded?"参考候補（未確定）：":provisionalQuestion(q)?"想定解答：":"正解：")+"</b> "+correctText+"</div>"+(paDetail?paDetail:"<p>"+(q.holdReason?"保留理由："+escapeHtml(q.holdReason)+"<br>":"")+escapeHtml(q.explanation)+"</p>"+(q.memoryTip?"<p><b>覚え方：</b> "+escapeHtml(q.memoryTip)+"</p>":"")+notes)+pdf+"<a href='"+escapeHtml(q.source)+"' target='_blank' rel='noopener'>Microsoft公式資料を確認 →</a>";
 els.answerBtn.classList.add("hidden");els.nextBtn.classList.remove("hidden");els.nextBtn.textContent=session.index===session.questions.length-1?"結果を見る":"次へ";
}
function next(){if(session.index<session.questions.length-1){session.index++;renderQuestion();}else finish(false);}
function finish(timeout){
 if(!session)return;clearTimer();
 if(timeout){
   const done=new Set(session.results.map(r=>r.id));
   session.questions.filter(q=>!done.has(q.id)).forEach(q=>{const ungraded=ungradedQuestion(q);if(!ungraded)updateStat(q,false);session.results.push({id:q.id,domain:q.domain,type:q.type,correct:ungraded?null:false,timeout:true});});
 }
 const graded=session.results.filter(r=>r.correct!==null),total=graded.length,correct=graded.filter(r=>r.correct===true).length,rate=pct(correct,total),ungradedCount=session.results.length-total;
 store.sessions.unshift({at:Date.now(),mode:session.mode,total,correct,rate,durationSec:Math.round((Date.now()-session.startedAt)/1000)});store.sessions=store.sessions.slice(0,40);save();
 els.quiz.classList.add("hidden");els.result.classList.remove("hidden");
 els.resultPct.textContent=total?rate+"%":"採点対象なし";els.resultPct.className=rate>=85?"good":rate>=75?"mid":"low";
 $("nextLearningStep").hidden=!["basic15","mid15","adv15","bridge9"].includes(session.mode);
 $("nextLearningStep").textContent=session.mode==="basic15"?"中級ステップへ":session.mode==="mid15"?"上級ステップへ":session.mode==="adv15"?"最上級ステップへ":"図解模試 第1回へ";
 $("nextLearningStep").onclick=()=>start(session.mode==="basic15"?"mid15":session.mode==="mid15"?"adv15":session.mode==="adv15"?"bridge9":"pdf1");
 els.resultMsg.textContent=(ungradedCount?"判定保留 "+ungradedCount+"問はスコアから除外しています。 ":"")+(["paNov14","paPdf50"].includes(session.mode)?"公式の個別採点結果ではなく、資料と製品仕様に基づく暫定採点です。 ":"")+(["basic15","mid15","adv15","bridge9"].includes(session.mode)?"間違えた問題の解説を見直してから、次のレベルへ進みましょう。":timeout?"時間切れです。未回答は不正解として集計しました。":rate>=85?"この問題集で高い正答率です。本試験の合否を保証する指標ではありません。":rate>=75?"あと少し。誤答を即復習してください。":"基礎と誤答を優先して復習してください。");
 const ds=[...new Set(graded.map(r=>r.domain))];
 const byDomain=ds.map(d=>{const rows=graded.filter(r=>r.domain===d);if(!rows.length)return"";const c=rows.filter(r=>r.correct).length;return '<div class="domain"><div class="row"><b>'+escapeHtml(d)+'</b><span>'+c+'/'+rows.length+'（'+pct(c,rows.length)+'%）</span></div></div>';}).join("");
 const types=[...new Set(graded.map(r=>r.type))];
 const byType=types.map(t=>{const rows=graded.filter(r=>r.type===t),c=rows.filter(r=>r.correct).length;return '<div class="domain"><div class="row"><b>'+typeLabel(t)+'</b><span>'+c+'/'+rows.length+'（'+pct(c,rows.length)+'%）</span></div></div>';}).join("");
 els.resultBreakdown.innerHTML="<h3>分野別</h3>"+byDomain+"<h3>形式別</h3>"+byType;
 const wrongIds=session.results.filter(r=>r.correct===false).map(r=>r.id);$("retryWrongBtn").disabled=!wrongIds.length;
 $("retryWrongBtn").onclick=()=>{if(!wrongIds.length)return;const set=new Set(wrongIds),arr=ALL.filter(q=>set.has(q.id));session={mode:"wrong",questions:shuffleForSession(arr,"wrong"),index:0,selected:new Set(),results:[],answered:false,mock:false,choiceOrders:{},orderState:{},startedAt:Date.now(),deadline:null};els.result.classList.add("hidden");els.quiz.classList.remove("hidden");renderQuestion();};
}
document.querySelectorAll("[data-mode]").forEach(b=>b.addEventListener("click",()=>start(b.dataset.mode)));
if(META.mobile)$("examDate").addEventListener("change",event=>{store.studyPlan=validExamDate(event.target.value)?{examDate:event.target.value}:null;save();renderHome();});
if($("focusTopic")){
 $("focusTopic").addEventListener("change",renderFocus);
 $("focusScope").addEventListener("change",renderFocus);
 $("focusStart20").addEventListener("click",()=>start("fabricFocus20",focusSelection()));
 $("focusStartAll").addEventListener("click",()=>start("fabricFocusAll",focusSelection()));
 $("focusStartWrong").addEventListener("click",()=>start("fabricFocusWrong",focusSelection()));
}
$("domainStart").addEventListener("click",()=>start("domain",els.domainSelect.value));
$("domainAllStart").addEventListener("click",()=>start("domainAll",els.domainSelect.value));
els.answerBtn.addEventListener("click",answer);els.nextBtn.addEventListener("click",next);
$("quitBtn").addEventListener("click",()=>{if(confirm("この演習を終了しますか？"))renderHome();});
$("homeBtn").addEventListener("click",renderHome);
$("resetBtn").addEventListener("click",()=>{if(confirm("学習履歴と端末内の復元用バックアップを削除します。よろしいですか？")){localStorage.removeItem(KEY);localStorage.removeItem(KEY+"-backup");location.reload();}});
$("exportHistoryBtn").addEventListener("click",async()=>{
 const data=localStorage.getItem(KEY)||JSON.stringify(store);
 const file=new File([data],"dp700-learning-history.json",{type:"application/json"});
 if(navigator.canShare?.({files:[file]})){
  try{await navigator.share({files:[file],title:"DP-700 学習履歴"});return;}
  catch(error){if(error.name==="AbortError")return;}
 }
 const url=URL.createObjectURL(file);
 const link=document.createElement("a");link.href=url;link.download="dp700-learning-history.json";
 document.body.appendChild(link);link.click();link.remove();
 setTimeout(()=>URL.revokeObjectURL(url),60000);
});
$("importHistoryBtn").addEventListener("click",()=>$("importHistoryFile").click());
$("importHistoryFile").addEventListener("change",async event=>{
 const file=event.target.files[0];if(!file)return;
 try{
  const data=JSON.parse(await file.text());
  if(file.size>5_000_000||!data||Array.isArray(data)||typeof data!=="object"||!data.items||Array.isArray(data.items)||typeof data.items!=="object"||!Array.isArray(data.sessions)||!Number.isFinite(data.totalAttempts)||!Number.isFinite(data.totalCorrect)||Object.values(data.items).some(x=>!x||!Number.isFinite(x.attempts)||!Number.isFinite(x.correct)))throw Error("invalid history");
  if(!confirm(META.mobile?"現在の学習履歴と試験日をバックアップしてから、保存ファイルの内容で置き換えますか？ 前の状態は「直前の履歴を復元」から戻せます。":"現在の学習履歴をバックアップしてから、保存ファイルの内容で置き換えますか？ 前の履歴は「直前の履歴を復元」から戻せます。"))return;
  localStorage.setItem(KEY+"-backup",localStorage.getItem(KEY)||JSON.stringify(store));
  localStorage.setItem(KEY,JSON.stringify(data));location.reload();
 }catch(error){alert("学習履歴のJSONファイルを読み込めませんでした。");}
 finally{event.target.value="";}
});
if(META.mobile){$("restoreHistoryBtn").addEventListener("click",()=>{
 const backup=localStorage.getItem(KEY+"-backup");
 if(backup&&confirm("直前の学習履歴に戻しますか？ 現在の履歴は復元用に保存されます。")){
  localStorage.setItem(KEY+"-backup",localStorage.getItem(KEY)||JSON.stringify(store));
  localStorage.setItem(KEY,backup);location.reload();
 }
});}
renderHome();
})();
