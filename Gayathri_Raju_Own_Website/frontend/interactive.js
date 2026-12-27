"use strict";
(() => {
 const portfolioURL=new URL("./", location.href).href;
 const q = id=>document.getElementById(id);
 const roles=PORTFOLIO_DATA.roles;
 function renderQuick(role){
   const r=roles[role];
   if(!r)return;
   q("quickTabs").querySelectorAll("[data-role]").forEach(btn=>{const selected=btn.dataset.role===role;btn.classList.toggle("selected",selected);btn.setAttribute("aria-pressed",String(selected));});
   q("quickContent").innerHTML='<div class="quick-summary"><h3>'+H(r.title)+' focus</h3><p>'+H(r.summary)+'</p><div class="role-keywords">'+r.tags.map(t=>'<span>'+H(t)+'</span>').join("")+'</div><div class="quick-actions"><a class="btn primary" href="#work" data-quick-filter="'+H(r.filter)+'">Browse relevant projects</a><a class="btn secondary" href="'+H(r.demoLink)+'">'+H(r.demo)+'</a></div></div><div class="quick-evidence"><span class="small-label">RELEVANT CASE STUDIES</span>'+r.ids.map(id=>{const p=projects.find(a=>a.id===id&&!a.planned);if(!p)return "";return '<button type="button" data-quick-project="'+H(p.id)+'" class="quick-project"><span><strong>'+H(p.title)+'</strong><small>'+H(p.tags.slice(0,3).join(" · "))+'</small></span><span class="quick-plus" aria-hidden="true">+</span></button>'}).join("")+'</div>';
 }
 q("quickTabs").addEventListener("click",e=>{const b=e.target.closest("[data-role]");if(b)renderQuick(b.dataset.role)});
 q("quickContent").addEventListener("click",e=>{const b=e.target.closest("[data-quick-project]");if(b){openProject(b.dataset.quickProject,b);return;}const a=e.target.closest("[data-quick-filter]");if(a){resetSearch(false);selectProjectFilter(a.dataset.quickFilter)}});
 renderQuick("engineering");

 document.querySelectorAll("[data-tech-search]").forEach(btn=>btn.addEventListener("click",()=>{
   q("projectSearch").value=btn.dataset.techSearch;
   projectQuery=btn.dataset.techSearch.toLowerCase();
   q("clearProjectSearch").hidden=false;
   selectProjectFilter("completed");
   document.getElementById("work").scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});
   q("projectSearch").focus({preventScroll:true});
 }));


 function resetSearch(focus=true){q("projectSearch").value="";projectQuery="";q("clearProjectSearch").hidden=true;renderProjects();if(focus)q("projectSearch").focus()}
 q("projectSearch").addEventListener("input",()=>{projectQuery=q("projectSearch").value.trim().toLowerCase();q("clearProjectSearch").hidden=!q("projectSearch").value;renderProjects()});
 q("clearProjectSearch").addEventListener("click",()=>resetSearch());
 document.querySelectorAll("[data-project-filter]").forEach(a=>a.addEventListener("click",()=>resetSearch(false)));
 async function copyLink(url,status){
  try{await navigator.clipboard.writeText(url);status.textContent="Link copied."}
  catch{status.textContent="Copy the link from the box.";window.prompt("Copy this link:",url)}
 }
 q("sharePortfolio").addEventListener("click",()=>copyLink(portfolioURL,q("shareStatus")));
 q("projectDialog").addEventListener("click",e=>{const b=e.target.closest("#copyCase");if(b)copyLink(portfolioURL+"?project="+encodeURIComponent(b.dataset.case)+"#work",q("caseShareStatus"))});
 // A link shared with a recruiter opens that exact case study.
 const linkedId=new URLSearchParams(location.search).get("project");
 if(linkedId){
   const p=projects.find(a=>a.id===linkedId);
   if(p){selectProjectFilter(p.planned?"planned":"completed");const trigger=q("projectGrid").querySelector('[data-id="'+H(p.id)+'"]');openProject(p.id,trigger)}
 }

 // Transparent illustrative scores, never represented as trained model results.
 const examples=[
   {score:.94,actual:1},{score:.87,actual:1},{score:.74,actual:0},{score:.70,actual:1},
   {score:.62,actual:0},{score:.55,actual:1},{score:.48,actual:1},{score:.40,actual:0},
   {score:.31,actual:1},{score:.27,actual:0},{score:.16,actual:0},{score:.09,actual:0}
 ];
 const value=id=>q(id);
 function updateML(){
   const t=Number(value("threshold").value);
   value("thresholdValue").value=t.toFixed(2);
   let tp=0, fp=0, tn=0, fn=0;
   examples.forEach(v=>{const positive=v.score>=t;if(positive&&v.actual)tp++;else if(positive)fp++;else if(v.actual)fn++;else tn++});
   const precision=(tp+fp)?tp/(tp+fp):0, recall=(tp+fn)?tp/(tp+fn):0, f1=(precision+recall)?2*precision*recall/(precision+recall):0;
   const fmt=v=>Math.round(v*100)+"%";
   value("precision").textContent=(tp+fp)?fmt(precision):"N/A";
   value("recall").textContent=fmt(recall);
   value("f1").textContent=(precision+recall)?fmt(f1):"0%";
   for(const [key,num] of Object.entries({tp,fp,tn,fn}))value(key).textContent=num;
   value("scoreChart").innerHTML=examples.map((v,i)=>'<div class="score-row" title="Example '+(i+1)+': score '+v.score.toFixed(2)+', actual '+(v.actual?'positive':'negative')+', predicted '+(v.score>=t?'positive':'negative')+'"><span class="score-num">'+v.score.toFixed(2)+'</span><div class="score-track"><div class="score-bar '+(v.actual?'positive':'negative')+'" style="width:'+(v.score*100)+'%"></div><i class="threshold-line" style="left:'+(t*100)+'%"></i></div><span class="score-mark '+((v.score>=t)===Boolean(v.actual)?'correct':'incorrect')+'">'+((v.score>=t)===Boolean(v.actual)?'✓':'×')+'</span></div>').join("");
   value("mlInsight").textContent=fp+" false "+(fp===1?"positive":"positives")+" and "+fn+" false "+(fn===1?"negative":"negatives")+". A lower threshold can catch more positives, but may increase false alarms.";
   document.querySelectorAll("[data-threshold]").forEach(btn=>{const selected=Number(btn.dataset.threshold)===t;btn.classList.toggle("selected",selected);btn.setAttribute("aria-pressed",String(selected))})
 }
 value("threshold").addEventListener("input",updateML);
 document.querySelectorAll("[data-threshold]").forEach(b=>b.addEventListener("click",()=>{value("threshold").value=b.dataset.threshold;updateML()}));
 value("resetThreshold").addEventListener("click",()=>{value("threshold").value=.5;updateML()});
 updateML();
})();
