"use strict";
const $=id=>document.getElementById(id);
let data,revision,csrf,tab="profile",dirty=false,saving=false;
const indices={projects:0,skills:0,chapters:0,milestones:0,roles:0};
const roleKeys=["engineering","ml","analytics"];
const labels={profile:"Profile & education",chapters:"Career journey",projects:"Projects",skills:"Skills",roles:"Recruiter view",milestones:"Roadmap"};
const artOptions=["retail","heart","wrist","jobagent","ev","energy","ml","research","pipeline","warehouse","stream","monitor","retrieval"];
const anchors=["#home","#work","#skills","#about","#contact","#lab","#ml-lab","#role-fit","#recruiter","#transition","#roadmap"];
const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n};
function info(message,kind=""){const n=$("feedback");n.textContent=message;n.className="feedback"+(kind?" "+kind:"")}
function mark(){dirty=true;$("saveBtn").disabled=false;info("Unsaved changes. Click Save changes before previewing or exporting.","dirty")}
function setSaved(r){revision=r.revision;$("revision").textContent=revision;$("savedTime").textContent=new Date(r.updated_at).toLocaleString();dirty=false;$("saveBtn").disabled=true;info("Saved in the local SQLite database.")}
const lines=v=>v.split(/\r?\n/).map(s=>s.trim()).filter(Boolean);
function field(container,obj,key,name,config={}){
 const wrap=el("div","field"+(config.wide?" wide":""));const id="field-"+container.children.length+"-"+key;
 if(config.type==="checkbox"){
   const label=el("label","check-field"),input=el("input");input.type="checkbox";input.checked=Boolean(obj[key]);input.addEventListener("change",()=>{obj[key]=input.checked;mark()});label.append(input,el("span","",name));wrap.append(label);container.append(wrap);return
 }
 const label=el("label","",name);label.htmlFor=id;wrap.append(label);
 let input;
 if(config.options){input=el("select");for(const opt of config.options){const [value,display]=Array.isArray(opt)?opt:[opt,opt];const option=el("option","",display);option.value=value;input.append(option)}input.value=obj[key]??""}
 else if(config.type==="textarea"||config.type==="list"||config.type==="education"||config.type==="pair"){input=el("textarea");input.rows=config.rows||3;input.value=config.type==="list"||config.type==="pair"?(obj[key]||[]).join("\n"):config.type==="education"?(obj[key]||[]).map(x=>x.join(" | ")).join("\n"):obj[key]||"";}
 else {input=el("input");input.type=config.type||"text";input.value=obj[key]??"";if(config.placeholder)input.placeholder=config.placeholder}
 input.id=id;
 input.addEventListener("input",()=>{obj[key]=config.type==="list"?lines(input.value):config.type==="pair"?input.value.split(/\r?\n/).map(x=>x.trim()):config.type==="education"?lines(input.value).map(x=>{const i=x.indexOf("|");return i<0?[x,""]:[x.slice(0,i).trim(),x.slice(i+1).trim()]}):input.value;mark()});
 wrap.append(input);if(config.help)wrap.append(el("small","",config.help));container.append(wrap)
}
function heading(container,title){container.append(el("div","section-label",title))}
function changeField(container,obj,key,name,options){field(container,obj,key,name,options)}
function recordBar(panel,items,titleFn,onAdd,onRemove){
 const bar=el("div","record-bar");const select=el("select");select.setAttribute("aria-label","Choose record to edit");
 items.forEach((item,i)=>{const o=el("option","",titleFn(item,i));o.value=i;select.append(o)});
 select.value=indices[tab];select.disabled=!items.length;select.addEventListener("change",()=>{indices[tab]=Number(select.value);render()});bar.append(select);
 if(onAdd){const b=el("button","primary","Add new");b.onclick=onAdd;bar.append(b)}
 if(onRemove){const b=el("button","danger","Delete record");b.disabled=!items.length;b.onclick=onRemove;bar.append(b)}
 panel.append(bar)
}
function addRecord(){
 let value;
 if(tab==="projects"){
   let n=1;while(data.projects.some(x=>x.id==="new-project-"+n))n++;
   value={id:"new-project-"+n,title:"New project (edit me)",category:"engineering",portfolio:false,planned:true,type:"DATA ENGINEERING",description:"Describe your project's scope and purpose.",tags:[],art:"pipeline",headline:"Write a project summary.",problem:"Describe the problem.",solution:"Describe your approach.",proof:[],gap:"Planned project — update this once completed.",repo_url:""};
 }else if(tab==="skills")value={title:"New skill",status:"gap",label:"Developing",body:"Describe what you are learning and how you will demonstrate it.",tags:[]};
 else value={title:"New milestone",priority:"Planned",desc:"Write a measurable goal.",checks:[]};
 data[tab].push(value);indices[tab]=data[tab].length-1;mark();render();
}
function removeRecord(){
 const item=data[tab][indices[tab]];if(!item||!window.confirm("Remove "+item.title+" from this draft? Save changes to commit."))return;
 if(tab==="projects")Object.values(data.roles).forEach(r=>r.ids=r.ids.filter(i=>i!==item.id));
 data[tab].splice(indices[tab],1);indices[tab]=Math.max(0,Math.min(indices[tab],data[tab].length-1));mark();render();
}
const area={type:"textarea",wide:true};
const list={type:"list",wide:true,help:"One item per line."};
function render(){
 if(!data)return;
 document.querySelectorAll("#tabs button").forEach(b=>{const active=b.dataset.tab===tab;b.classList.toggle("selected",active);b.setAttribute("aria-pressed",String(active))});
 const panel=$("panel");panel.replaceChildren();const h=el("div","panel-head");const copy=el("div");copy.append(el("h2","",labels[tab]),el("p","",{
 profile:"Edit your public bio, contact links and education timeline.",
 chapters:"Edit the five illustrated chapters. The chapter artwork and navigation stay unchanged.",
 projects:"Add case studies, label planned work honestly, and attach a verified repository URL.",
 skills:"Separate demonstrated capabilities from skills you are developing.",
 roles:"Curate the most relevant completed projects and keywords for recruiters.",
 milestones:"Define the next practical deliverables on your skills roadmap."
 }[tab]));h.append(copy);panel.append(h);
 let obj,grid=el("div","edit-grid");
 if(tab==="profile"){
   obj=data.profile;field(grid,obj,"name","Full name");field(grid,obj,"headline","Portfolio headline");field(grid,obj,"location","Location");field(grid,obj,"email","Public contact email",{type:"email",help:"Leave blank to hide the email button."});field(grid,obj,"linkedin","LinkedIn URL",{type:"url"});field(grid,obj,"github","GitHub profile URL",{type:"url",help:"Leave blank if you do not want to display it."});
   heading(grid,"About & contact");field(grid,obj,"aboutHeading","About heading",{wide:true});field(grid,obj,"about","About me",area);field(grid,obj,"focus","Technical focus",area);field(grid,obj,"contactHeading","Contact heading",{wide:true});field(grid,obj,"contactText","Contact message",area);field(grid,obj,"education","Education and experience",{type:"education",wide:true,rows:8,help:"One record per line: Title | University/company · dates · details"});
 }else if(tab==="chapters"){
   recordBar(panel,data.chapters,(x,i)=>"Chapter "+(i+1)+": "+x.position);
   obj=data.chapters[indices.chapters];for(const [k,label] of [["eyebrow","Chapter caption"],["title","Headline (first part)"],["titleAccent","Headline (colored part)"]])field(grid,obj,k,label,{wide:true});field(grid,obj,"titleBreak","Put colored text on a new line",{type:"checkbox"});field(grid,obj,"description","Story description",area);field(grid,obj,"tags","Skills shown",list);field(grid,obj,"cta","Main button label");field(grid,obj,"hint","Supporting note",{wide:true});
   heading(grid,"Illustrated scene");for(const [k,label] of [["caption","Scene caption"],["position","Scene chapter label"],["state","Scene status"],["tap","Character tap prompt"]])field(grid,obj,k,label);
   field(grid,obj,"left","Left card",{type:"pair",wide:true,help:"Exactly three lines: icon, title, subtitle."});field(grid,obj,"right","Right card",{type:"pair",wide:true,help:"Exactly three lines: icon, title, subtitle."});field(grid,obj,"link","Secondary link (label and anchor)",{type:"pair",wide:true,help:"Two lines. Destination must be one of: "+anchors.join(", ")});
 }else if(tab==="roles"){
   recordBar(panel,roleKeys,(k)=>data.roles[k].title);
   obj=data.roles[roleKeys[indices.roles]];field(grid,obj,"title","Role name");field(grid,obj,"filter","Project filter",{options:[["engineering","Data Engineering"],["ml","Data Science"],["research","Research"],["completed","Completed"],["all","All"]]});field(grid,obj,"summary","Summary",area);field(grid,obj,"tags","Relevant keywords",list);field(grid,obj,"ids","Featured project IDs",{type:"list",wide:true,help:"One ID per line. Current IDs: "+data.projects.map(x=>x.id).join(", ")});field(grid,obj,"demo","Demo button label");field(grid,obj,"demoLink","Demo destination",{options:anchors});
 }else{
   const items=data[tab];recordBar(panel,items,x=>x.title,addRecord,removeRecord);obj=items[indices[tab]];
   if(!obj){panel.append(el("p","empty","No records yet. Click Add new to create one."));return}
   if(tab==="projects"){
     field(grid,obj,"title","Project title",{wide:true});field(grid,obj,"id","Unique project ID",{help:"Lowercase slug, e.g. ev-lakehouse. If changed, update featured project IDs."});
     field(grid,obj,"category","Category",{options:[["engineering","Data Engineering"],["ml","Data Science"],["research","Research"]]});
     field(grid,obj,"planned","Planned / not yet completed",{type:"checkbox"});field(grid,obj,"portfolio","Personal portfolio project (otherwise academic)",{type:"checkbox"});
     field(grid,obj,"type","Category display label");field(grid,obj,"art","Card illustration",{options:artOptions});field(grid,obj,"description","Card description",area);field(grid,obj,"headline","Case study subheading",{wide:true});field(grid,obj,"tags","Technology keywords",list);field(grid,obj,"problem","Problem",area);field(grid,obj,"solution","Approach / architecture",area);field(grid,obj,"proof","Evidence and deliverables",list);field(grid,obj,"gap","Limitations / next steps",area);field(grid,obj,"repo_url","GitHub or source repository link",{type:"url",wide:true,help:"Optional. Use the exact HTTPS link to your real repository."});
   }else if(tab==="skills"){
     field(grid,obj,"title","Skill");field(grid,obj,"status","Evidence status",{options:[["evidence","Demonstrated"],["gap","Developing"]]});field(grid,obj,"label","Status label");field(grid,obj,"body","Evidence or development goal",area);field(grid,obj,"tags","Tools",list);
   }else{
     field(grid,obj,"title","Milestone title",{wide:true});field(grid,obj,"priority","Priority label");field(grid,obj,"desc","Goal",area);field(grid,obj,"checks","Definition of done",list);
   }
 }
 panel.append(grid);
}
async function load(){
 try{
   const r=await fetch("/api/content");if(!r.ok)throw Error("Could not load data.");const json=await r.json();data=json.content;csrf=json.csrf;setSaved(json);render();
 }catch(e){info(e.message,"error")}
}
async function save(){
 if(!dirty||saving)return;
 saving=true;$("saveBtn").disabled=true;info("Saving all changes…");
 try{
   const r=await fetch("/api/content",{method:"PUT",headers:{"Content-Type":"application/json","X-Editor-CSRF":csrf},body:JSON.stringify({content:data,revision})});
   const out=await r.json();if(!r.ok)throw Error(out.error||"Save failed.");setSaved(out);render();
 }catch(e){info(e.message,"error");$("saveBtn").disabled=false}
 finally{saving=false}
}
$("tabs").addEventListener("click",e=>{const btn=e.target.closest("[data-tab]");if(btn){tab=btn.dataset.tab;render()}});
$("saveBtn").onclick=save;
for(const id of ["exportLink","backupLink"]){$(id).addEventListener("click",e=>{if(dirty){e.preventDefault();info("Save your edits before downloading.","dirty")}})}
window.addEventListener("beforeunload",e=>{if(dirty){e.preventDefault();e.returnValue=""}});
load();
