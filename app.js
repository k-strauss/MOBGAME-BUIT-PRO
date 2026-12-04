(() => {
  "use strict";
  const $ = (selector) => document.querySelector(selector);
  const DB_NAME = "mobgame-pro-projects";
  const DB_VERSION = 1;
  const STORE = "projects";
  const FORMAT_VERSION = 1;
  let db = null;
  let currentProject = null;
  let saveTimer = null;
  let toastTimer = null;
  const homeScreen = $("#homeScreen");
  const workspace = $("#workspace");
  const drawer = $("#resourceDrawer");
  const mobileNav = $(".mobile-nav");

  function toast(message) {
    const node=$("#toast"); node.textContent=message; node.classList.add("show");
    clearTimeout(toastTimer); toastTimer=setTimeout(()=>node.classList.remove("show"),2600);
  }
  function openDatabase() {
    return new Promise((resolve,reject)=>{
      if(!("indexedDB" in window)){reject(new Error("IndexedDB indisponible"));return;}
      const request=indexedDB.open(DB_NAME,DB_VERSION);
      request.onupgradeneeded=()=>{const database=request.result;if(!database.objectStoreNames.contains(STORE))database.createObjectStore(STORE,{keyPath:"id"});};
      request.onsuccess=()=>{db=request.result;resolve(db);};
      request.onerror=()=>reject(request.error||new Error("Ouverture de la base impossible"));
    });
  }
  function store(mode="readonly"){return db.transaction(STORE,mode).objectStore(STORE);}
  function requestResult(request){return new Promise((resolve,reject)=>{request.onsuccess=()=>resolve(request.result);request.onerror=()=>reject(request.error);});}
  const allProjects=()=>requestResult(store().getAll());
  const getProject=(id)=>requestResult(store().get(id));
  const putProject=(project)=>requestResult(store("readwrite").put(project));
  const deleteProject=(id)=>requestResult(store("readwrite").delete(id));
  function makeId(){return "p_"+Date.now().toString(36)+"_"+Math.random().toString(36).slice(2,9);}
  function blankProject(name){
    const now=new Date().toISOString();
    return {format:"MOBGAME-PROJECT",formatVersion:FORMAT_VERSION,id:makeId(),name,createdAt:now,updatedAt:now,scenes:[{id:"scene_main",name:"Scène principale",objects:[]}],assets:[],settings:{width:720,height:1280,background:"#17263b"}};
  }
  function escapeHtml(value){return String(value).replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));}
  function formatDate(value){try{return new Intl.DateTimeFormat("fr-FR",{dateStyle:"medium",timeStyle:"short"}).format(new Date(value));}catch(_){return "Date inconnue";}}
  async function renderProjects(){
    const projects=(await allProjects()).sort((a,b)=>b.updatedAt.localeCompare(a.updatedAt));
    $("#projectCount").textContent=projects.length+" projet"+(projects.length>1?"s":"");
    const list=$("#projectsList");
    if(!projects.length){list.innerHTML='<div class="projects-empty"><span class="empty-icon">◇</span><strong>Aucun projet pour le moment</strong><p>Crée ton premier projet vide pour commencer.</p></div>';return;}
    list.innerHTML=projects.map(p=>'<article class="project-card" data-id="'+escapeHtml(p.id)+'"><div class="project-card-main"><span class="project-card-icon">▧</span><div class="project-card-info"><strong>'+escapeHtml(p.name)+'</strong><small>Modifié le '+escapeHtml(formatDate(p.updatedAt))+'</small></div></div><div class="project-card-actions"><button class="open-project-button" data-action="open" type="button">Ouvrir</button><button class="secondary-button" data-action="rename" type="button">Renommer</button><button class="secondary-button" data-action="duplicate" type="button">Dupliquer</button><button class="danger-button" data-action="delete" type="button">Supprimer</button></div></article>').join("");
  }
  function showHome(){
    homeScreen.hidden=false;workspace.hidden=true;drawer.hidden=true;mobileNav.hidden=true;
    $("#projectName").textContent=currentProject?currentProject.name:"Aucun projet ouvert";
    $("#saveStatus").textContent="Gestionnaire de projets";
  }
  function showEditor(){
    homeScreen.hidden=true;workspace.hidden=false;drawer.hidden=false;mobileNav.hidden=false;
    $("#projectName").textContent=currentProject.name;
    $("#saveStatus").textContent="Projet ouvert";
    document.title=currentProject.name+" — MOBGAME PRO";
  }
  async function openProject(id){
    const project=await getProject(id);if(!project){toast("Projet introuvable");await renderProjects();return;}
    currentProject=project;showEditor();toast("Projet ouvert");
  }
  async function createProject(name){
    const clean=name.trim();if(!clean){toast("Entre un nom de projet");return;}
    const project=blankProject(clean);await putProject(project);await renderProjects();await openProject(project.id);
  }
  function queueSave(){
    if(!currentProject)return;
    $("#saveStatus").textContent="Modifications…";
    clearTimeout(saveTimer);
    saveTimer=setTimeout(async()=>{
      try{currentProject.updatedAt=new Date().toISOString();await putProject(currentProject);$("#saveStatus").textContent="Enregistré";await renderProjects();}
      catch(error){$("#saveStatus").textContent="Erreur";toast("Sauvegarde impossible : "+error.message);}
    },350);
  }
  async function saveNow(){
    if(!currentProject){toast("Aucun projet ouvert");return;}
    clearTimeout(saveTimer);currentProject.updatedAt=new Date().toISOString();
    try{await putProject(currentProject);$("#saveStatus").textContent="Enregistré";toast("Projet enregistré sur cet appareil");await renderProjects();}
    catch(error){toast("Erreur de sauvegarde : "+error.message);}
  }
  async function renameProject(id){
    const p=await getProject(id);if(!p)return;
    const name=prompt("Nouveau nom du projet :",p.name);if(name===null)return;
    if(!name.trim()){toast("Le nom ne peut pas être vide");return;}
    p.name=name.trim().slice(0,60);p.updatedAt=new Date().toISOString();await putProject(p);
    if(currentProject&&currentProject.id===id){currentProject=p;$("#projectName").textContent=p.name;}
    await renderProjects();toast("Projet renommé");
  }
  async function duplicateProject(id){
    const p=await getProject(id);if(!p)return;
    const copy=JSON.parse(JSON.stringify(p));copy.id=makeId();copy.name=(p.name+" - copie").slice(0,60);copy.createdAt=new Date().toISOString();copy.updatedAt=copy.createdAt;
    await putProject(copy);await renderProjects();toast("Projet dupliqué");
  }
  async function removeProject(id){
    const p=await getProject(id);if(!p)return;
    if(!confirm('Supprimer définitivement le projet "'+p.name+'" de cet appareil ?'))return;
    await deleteProject(id);if(currentProject&&currentProject.id===id){currentProject=null;showHome();}
    await renderProjects();toast("Projet supprimé");
  }
  function downloadJson(filename,data){
    const blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"});
    const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  function safeFilename(name){return name.normalize("NFKD").replace(/[^a-zA-Z0-9_-]+/g,"-").replace(/^-|-$/g,"").slice(0,40)||"projet";}
  function validProject(p){return p&&p.format==="MOBGAME-PROJECT"&&Number.isInteger(p.formatVersion)&&p.formatVersion<=FORMAT_VERSION&&typeof p.id==="string"&&typeof p.name==="string"&&Array.isArray(p.scenes)&&Array.isArray(p.assets);}
  async function importFile(file){
    const text=await file.text();let data;
    try{data=JSON.parse(text);}catch(_){throw new Error("Le fichier JSON est illisible");}
    const incoming=Array.isArray(data)?data:(data&&data.format==="MOBGAME-BACKUP"?data.projects:[data]);
    if(!incoming.length||incoming.some(p=>!validProject(p)))throw new Error("Ce fichier n'est pas une sauvegarde MOBGAME PRO valide");
    for(const original of incoming){const p=JSON.parse(JSON.stringify(original));p.id=makeId();p.name=(p.name+" - importé").slice(0,60);p.updatedAt=new Date().toISOString();await putProject(p);}
    await renderProjects();toast(incoming.length+" projet(s) importé(s)");
  }
  async function init(){
    try{await openDatabase();$("#storageNote").textContent="Stockage IndexedDB actif sur cet appareil. Exporte régulièrement tes sauvegardes pour éviter toute perte.";}
    catch(error){$("#storageNote").textContent="Stockage local indisponible : "+error.message;$("#createProjectForm button").disabled=true;toast("Le stockage local n'est pas disponible dans ce navigateur");return;}
    await renderProjects();showHome();
  }
  $("#createProjectForm").addEventListener("submit",async event=>{event.preventDefault();try{await createProject($("#newProjectName").value);$("#newProjectName").value="";}catch(error){toast("Création impossible : "+error.message);}});
  $("#projectsList").addEventListener("click",async event=>{
    const button=event.target.closest("button[data-action]");if(!button)return;
    const card=button.closest(".project-card");const id=card.dataset.id;
    try{if(button.dataset.action==="open")await openProject(id);if(button.dataset.action==="rename")await renameProject(id);if(button.dataset.action==="duplicate")await duplicateProject(id);if(button.dataset.action==="delete")await removeProject(id);}
    catch(error){toast("Opération impossible : "+error.message);}
  });
  $("#homeButton").addEventListener("click",async()=>{await saveNow();currentProject=null;showHome();await renderProjects();});
  $("#saveButton").addEventListener("click",saveNow);
  $("#exportAllButton").addEventListener("click",async()=>{
    const projects=await allProjects();if(!projects.length){toast("Aucun projet à exporter");return;}
    downloadJson("mobgame-pro-sauvegarde.json",{format:"MOBGAME-BACKUP",formatVersion:FORMAT_VERSION,exportedAt:new Date().toISOString(),projects});
    toast("Sauvegarde exportée");
  });
  $("#importProjectButton").addEventListener("click",()=>$("#importProjectInput").click());
  $("#importProjectInput").addEventListener("change",async event=>{const file=event.target.files[0];if(!file)return;try{await importFile(file);}catch(error){toast(error.message);}event.target.value="";});
  $("#menuButton").addEventListener("click",()=>{const menu=$("#menuPopover");menu.hidden=!menu.hidden;$("#menuButton").setAttribute("aria-expanded",String(!menu.hidden));});
  document.addEventListener("click",event=>{if(!event.target.closest("#menuPopover")&&!event.target.closest("#menuButton")){$("#menuPopover").hidden=true;$("#menuButton").setAttribute("aria-expanded","false");}});
  $("#aboutButton").addEventListener("click",()=>{ $("#menuPopover").hidden=true;toast("MOBGAME-BUIT PRO — éditeur en développement.");});
  $("#docsButton").addEventListener("click",()=>window.open("https://github.com/k-strauss/MOBGAME-BUIT-PRO","_blank","noopener,noreferrer"));
  $("#layoutButton").addEventListener("click",()=>{document.documentElement.dataset.theme="dark";try{localStorage.removeItem("mobgame-theme");}catch(_){}toast("Thème réinitialisé");});
  $("#themeButton").addEventListener("click",()=>{const next=document.documentElement.dataset.theme==="light"?"dark":"light";document.documentElement.dataset.theme=next;try{localStorage.setItem("mobgame-theme",next);}catch(_){}toast(next==="light"?"Thème clair activé":"Thème sombre activé");});
  try{const theme=localStorage.getItem("mobgame-theme");if(theme==="light"||theme==="dark")document.documentElement.dataset.theme=theme;}catch(_){}
  $("#fitButton").addEventListener("click",()=>toast("Aperçu ajusté à la zone disponible"));
  $("#fullscreenButton").addEventListener("click",async()=>{try{const target=$("#stageArea");if(!document.fullscreenElement&&target.requestFullscreen)await target.requestFullscreen();else if(document.exitFullscreen)await document.exitFullscreen();}catch(_){toast("Plein écran indisponible");}});
  document.querySelectorAll(".drawer-tab").forEach(button=>button.addEventListener("click",()=>{document.querySelectorAll(".drawer-tab").forEach(tab=>{const active=tab===button;tab.classList.toggle("active",active);tab.setAttribute("aria-selected",String(active));});const content=$("#drawerContent");const name=button.dataset.drawer;const messages={resources:"Bibliothèque vide — les ressources seront ajoutées dans une phase ultérieure.",console:"Console initialisée — aucun message.",timeline:"Chronologie — disponible dans une phase ultérieure."};content.textContent=messages[name]||"";}));
  const mobilePanel=$("#mobilePanel");
  const panelNames={scene:"Scène",hierarchy:"Hiérarchie",inspector:"Inspecteur",resources:"Ressources",console:"Console"};
  document.querySelectorAll(".mobile-nav-item").forEach(button=>button.addEventListener("click",()=>{const name=button.dataset.panel;$("#mobilePanelTitle").textContent=panelNames[name]||"Panneau";mobilePanel.hidden=name==="scene";$("#mobilePanelContent").textContent=name==="scene"?"":(panelNames[name]+" — outils disponibles dans les prochaines phases.");document.querySelectorAll(".mobile-nav-item").forEach(b=>{b.classList.toggle("active",b===button);if(b===button)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current");});}));
  $("#closePanelButton").addEventListener("click",()=>{$("#mobilePanel").hidden=true;});
  function viewport(){const width=innerWidth;$("#viewportSize").textContent=width<=680?"Mode mobile":width<=1000?"Mode tablette":"Mode bureau";if(width>680)mobilePanel.hidden=true;}
  addEventListener("resize",viewport,{passive:true});addEventListener("orientationchange",viewport,{passive:true});viewport();
  document.querySelectorAll("button").forEach(button=>button.style.touchAction="manipulation");
  init().catch(error=>{console.error(error);toast("Erreur au démarrage : "+error.message);});
})();