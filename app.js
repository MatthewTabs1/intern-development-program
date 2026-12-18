let DATA, selectedTask = null;
const STORAGE_KEY = "brinkmann-intern-taskbook-v1";
let records = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
const $ = id => document.getElementById(id);
const statusClass = s => "status-" + (s || "Not Started").toLowerCase().replaceAll(/[^a-z0-9]+/g,"-").replace(/-$/,"");
function saveAll(){localStorage.setItem(STORAGE_KEY,JSON.stringify(records));renderProgress();}
function toast(msg){const t=$("toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200);}
function recordFor(id){return records[id] || {status:"Not Started",participantName:"",evaluatorName:"",evaluatorRole:"",participantNotes:"",evaluatorComments:"",participantAttest:false,evaluatorAttest:false};}
function approvedCount(){return DATA.tasks.filter(t=>recordFor(t.id).status==="Qualified / Approved").length;}
function renderProgress(){
 const approved=approvedCount(), submitted=DATA.tasks.filter(t=>recordFor(t.id).status==="Submitted").length, pct=Math.round(approved/DATA.tasks.length*100);
 $("overallText").textContent=`${approved} / ${DATA.tasks.length} approved`; $("overallBar").style.width=pct+"%"; $("overallPercent").textContent=pct+"% approved";
 $("statApproved").textContent=approved; $("statSubmitted").textContent=submitted;
 document.querySelectorAll("[data-category-progress]").forEach(el=>{
  const code=el.dataset.categoryProgress, group=DATA.tasks.filter(t=>t.categoryCode===code), n=group.filter(t=>recordFor(t.id).status==="Qualified / Approved").length;
  el.querySelector(".mini-track span").style.width=(n/group.length*100)+"%";
  el.querySelector(".progress-label").textContent=`${n}/${group.length} approved`;
 });
}
function renderNav(){
 $("categoryNav").innerHTML=DATA.categories.map(c=>`<button class="nav-category" data-code="${c.code}"><span class="nav-number">${c.code}</span><span class="nav-name">${c.name}</span><span class="nav-count">${c.taskCount}</span></button>`).join("");
 document.querySelectorAll(".nav-category").forEach(b=>b.addEventListener("click",()=>showCategory(b.dataset.code)));
}
function renderCards(){
 $("categoryCards").innerHTML=DATA.categories.map(c=>`<button class="category-card" data-category-progress="${c.code}"><div class="card-top"><span class="category-code">CATEGORY ${c.code}</span><span class="muted small progress-label">0/${c.taskCount} approved</span></div><h3>${c.name}</h3><p>${c.taskCount} qualification tasks</p><div class="mini-track"><span></span></div></button>`).join("");
 document.querySelectorAll(".category-card").forEach(b=>b.addEventListener("click",()=>showCategory(b.dataset.categoryProgress)));
 renderProgress();
}
function showDashboard(){
 renderCards();
 $("dashboard").classList.remove("hidden"); $("taskView").classList.add("hidden");
 $("categoryNav").querySelectorAll("button").forEach(b=>b.classList.remove("active"));
}
function showCategory(code){
 const c=DATA.categories.find(x=>x.code===code), tasks=DATA.tasks.filter(t=>t.categoryCode===code);
 $("dashboard").classList.remove("hidden"); $("taskView").classList.add("hidden");
 $("categoryCards").innerHTML=`<div class="eyebrow">CATEGORY ${c.code}</div><h2>${c.name}</h2><p class="muted">Select a task to review its requirements and complete its qualification record.</p><div class="task-list">${tasks.map(t=>`<button data-task="${t.id}"><span class="task-id">${t.id}</span><span class="task-name">${t.title}</span><span class="status ${statusClass(recordFor(t.id).status)}">${recordFor(t.id).status}</span></button>`).join("")}</div>`;
 document.querySelectorAll("[data-task]").forEach(b=>b.addEventListener("click",()=>openTask(b.dataset.task)));
 $("categoryNav").querySelectorAll("button").forEach(b=>b.classList.toggle("active",b.dataset.code===code));
}
function fillList(id,items){$(id).innerHTML=items.map(x=>`<li>${x}</li>`).join("");}
function openTask(id){
 selectedTask=DATA.tasks.find(t=>t.id===id); const r=recordFor(id);
 $("dashboard").classList.add("hidden"); $("taskView").classList.remove("hidden");
 $("taskCategory").textContent=`CATEGORY ${selectedTask.categoryCode} · ${selectedTask.category}`;
 $("taskTitle").textContent=selectedTask.title; $("taskId").textContent=`Task ${selectedTask.id}`;
 $("objective").textContent=selectedTask.objective; $("personnel").textContent=selectedTask.qualifiedPersonnel;
 fillList("questions",selectedTask.discussionQuestions); fillList("references",selectedTask.referenceDocuments);
 $("exercise").textContent=selectedTask.practicalExercise; $("submission").textContent=selectedTask.submissionRequirements;
 fillList("criteria",selectedTask.evaluationCriteria);
 $("safetyNote").classList.toggle("hidden",!selectedTask.safetyNote);
 $("safetyNote").innerHTML=selectedTask.safetyNote?`<strong>Safety qualification boundary</strong><p>${selectedTask.safetyNote}</p>`:"";
 $("participantAttestText").textContent=selectedTask.participantAttestation;
 $("evaluatorAttestText").textContent=selectedTask.evaluatorAttestation;
 $("statusSelect").value=r.status; $("participantName").value=r.participantName; $("evaluatorName").value=r.evaluatorName;
 $("evaluatorRole").value=r.evaluatorRole; $("participantNotes").value=r.participantNotes; $("evaluatorComments").value=r.evaluatorComments;
 $("participantAttest").checked=r.participantAttest; $("evaluatorAttest").checked=r.evaluatorAttest;
 updateStatusPill(r.status);
}
function updateStatusPill(s){$("taskStatus").textContent=s;$("taskStatus").className="status "+statusClass(s);}
function saveRecord(){
 if(!selectedTask)return;
 const status=$("statusSelect").value, participantAttest=$("participantAttest").checked, evaluatorAttest=$("evaluatorAttest").checked;
 if(status==="Qualified / Approved" && (!participantAttest||!evaluatorAttest)){toast("Approval requires both attestations.");return;}
 records[selectedTask.id]={status,participantName:$("participantName").value,evaluatorName:$("evaluatorName").value,evaluatorRole:$("evaluatorRole").value,participantNotes:$("participantNotes").value,evaluatorComments:$("evaluatorComments").value,participantAttest,evaluatorAttest,updatedAt:new Date().toISOString()};
 saveAll();updateStatusPill(status);toast("Qualification record saved in this browser.");
}
function exportProgress(){
 const payload={program:DATA.programTitle,exportedAt:new Date().toISOString(),records};
 const blob=new Blob([JSON.stringify(payload,null,2)],{type:"application/json"}),url=URL.createObjectURL(blob),a=document.createElement("a");
 a.href=url;a.download="brinkmann-intern-taskbook-progress.json";a.click();URL.revokeObjectURL(url);
}
async function init(){
 const res=await fetch("tasks.json");DATA=await res.json();
 $("boundaryText").textContent=DATA.qualificationBoundary;
 $("statTasks").textContent=DATA.tasks.length;
 renderNav();renderCards();showDashboard();
 $("backBtn").addEventListener("click",showDashboard);$("saveBtn").addEventListener("click",saveRecord);
 $("statusSelect").addEventListener("change",e=>updateStatusPill(e.target.value));
 $("exportBtn").addEventListener("click",exportProgress);$("printBtn").addEventListener("click",()=>window.print());
}
init().catch(err=>{document.querySelector(".content").innerHTML="<h1>Unable to load taskbook</h1><p>Run this site from a local web server or GitHub Pages so tasks.json can be loaded.</p>";console.error(err);});
