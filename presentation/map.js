(() => {
  "use strict";
  const stage = document.getElementById("stage");
  const crumbs = document.getElementById("crumbs");
  const position = document.getElementById("position");
  const finder = document.getElementById("finder");
  const query = document.getElementById("query");
  const results = document.getElementById("results");
  const previous = document.getElementById("back");
  const next = document.getElementById("next");
  const full = document.getElementById("full");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const inlineDeck = window.parent !== window && new URLSearchParams(location.search).get("embed") === "1";
  document.documentElement.classList.toggle("inline-deck", inlineDeck);
  if (inlineDeck) {
    window.addEventListener("message", event => {
      if (event.source !== window.parent || event.data?.type !== "wine-tutorial-pause") return;
      const parentOrigin = location.protocol === "file:" ? "null" : location.origin;
      if (event.origin !== parentOrigin) return;
      stage.querySelectorAll("video").forEach(video => video.pause());
    });
  }
  const between = (a,b) => Array.from({length:b-a+1}, (_,i) => a+i);
  const group = (name,first,last) => ({name, slides:between(first,last)});
  const chapters = [
    {id:"introduction",part:"Introduction",name:"The modeling problem",cover:6,
     description:"A retailer has 60 confirmed orders and space for 100 units. We turn its costs for shortages and leftover stock into an optimization model, then ask a language model to produce the formulation and solver code from the retailer’s description.",
     groups:[group("Revenue management",1,6),group("Language models",7,11)]},
    {id:"fine-tuning",part:"Part I",name:"Fine-tuning methods",cover:17,
     description:"ORLM learns from examples that pair a problem description with a formulation and solver code. A freight case shows how OR-Instruct creates training examples by changing a shipping rule. We also examine how reinforcement learning uses solver feedback to improve a model’s output.",
     groups:[group("ORLM and training examples",12,17),group("Building the training set",18,26),group("Learning from solver feedback",27,29)]},
    {id:"agentic-methods",part:"Part II",name:"Agentic methods",cover:54,
     description:"LEAN-LLM-OPT uses fare and demand tables to model airline seat allocation. For stocking under uncertain demand, AutoREM retrieves rules to derive a robust counterpart, while RobustOPT lets the planner specify which demand distributions to consider and review the resulting formulation.",
     groups:[group("Agentic modeling",30,32),group("LEAN-LLM-OPT",33,39),group("AutoREM",40,52),group("RobustOPT",53,67)]},
    {id:"evaluation",part:"Part III",name:"Benchmarks and evaluation",cover:71,
     description:"A program can run and match a reference objective value even when its constraints allow the wrong decisions. We compare code execution, objective agreement, and formulation equivalence, then examine how OR-Bench collects and checks modeling problems contributed by researchers.",
     groups:[group("Benchmarks and measures",68,71),group("OR-Bench",72,75)]},
    {id:"discussion",part:"Conclusion",name:"Takeaways and Q&A",cover:78,
     description:"What would show that an agent can carry an operations research project from a first description to a verified solution? We discuss how harder benchmarks might test that ability and invite questions about using language models to discover and prove new optimization results.",
     groups:[group("Takeaways and future directions",76,79)]},
    {id:"case",part:"The running example",name:"Follow the newsvendor",cover:6,
     description:"Follow one stocking decision through four models of demand, then test whether the same optimum can hide a modeling error.",
     groups:[{name:"The newsvendor across the tutorial",slides:[6,10,32,46,57,58,59,60]}]}
  ];
  const byId = new Map(chapters.map(ch => [ch.id,ch]));
  const byNumber = new Map(pages.map(p => [p.index,p]));
  const casePages = byId.get("case").groups[0].slides;
  const shortNames = {introduction:"Introduction","fine-tuning":"Fine-tuning","agentic-methods":"Agents",evaluation:"Evaluation",discussion:"Discussion"};
  const pageURL = i => "slide/"+i;
  const topicURL = (id,g=0) => "topic/"+id+(g ? "/"+g : "");
  const safe = value => String(value).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const media = path => "media/"+path;
  function route() {
    const [type, id, sub] = location.hash.slice(1).split("/");
    if (type==="topic" && byId.has(id)) {
      const ch=byId.get(id);
      const g=Number(sub||0);
      return {kind:"topic",ch,g:Number.isInteger(g)&&ch.groups[g]?g:0};
    }
    const i=Number(id);
    if ((type==="slide" || type==="case") && byNumber.has(i)) {
      const p=byNumber.get(i);
      const ch=byId.get(type==="case"&&casePages.includes(i)?"case":p.chapter);
      return {kind:"slide",ch,i,g:ch.groups.findIndex(s=>s.slides.includes(i))};
    }
    return {kind:"map"};
  }
  let current, scene;
  function go(path) {
    if (location.hash.slice(1)!==path) location.hash=path;
  }
  function coverButton(ch) {
    const page=byNumber.get(ch.cover);
    return '<button class="chapter-card" data-go="'+topicURL(ch.id)+'" data-ch="'+ch.id+'" aria-label="'+safe(ch.part+" · "+ch.name)+'"><span class="card-picture"><img src="'+media(page.thumbnail)+'" alt=""></span><span class="card-copy"><span class="label">'+safe(ch.part)+'</span><h3>'+safe(ch.name)+'</h3></span><span class="small-map-label">'+shortNames[ch.id]+'</span></button>';
  }
  function speakerGroup(person,time,items) {
    return '<div class="group"><div class="group-label"><strong>'+person+'</strong><span>'+time+' HKT</span></div><div class="chapters" style="--count:'+items.length+'">'+items.map(coverButton).join("")+'</div></div>';
  }
  function mapHTML() {
    return '<div class="page"><div class="mast"><div><p class="eyeline">WINE 2026 · Hong Kong · 1 December</p><h1>Large Language Models for Revenue Management</h1><p class="subtitle">Introduction and Recent Advances</p></div><button class="start" data-go="slide/1">Start presentation</button></div>'
      +'<div class="speaker-groups">'+speakerGroup("Jinbiao Chen","13:30–14:00",chapters.slice(0,2))+speakerGroup("Hanzhang Qin","14:00–15:00",chapters.slice(2,5))+'</div>'
      +'<div class="alt-paths"><button class="alt-path" data-go="topic/case" data-ch="case" aria-label="Follow the newsvendor across eight slides"><span>Follow the newsvendor</span><span>One stocking decision across eight slides</span><img class="small-case-picture" src="'+media(byNumber.get(46).thumbnail)+'" alt=""><span class="small-map-label">Newsvendor</span></button></div></div>';
  }
  function topicHTML(r) {
    const {ch,g}=r;
    const parts=ch.groups.length>1 ? '<nav class="topics" aria-label="Subtopics">'+ch.groups.map((part,j)=>
      '<button data-go="'+topicURL(ch.id,j)+'" aria-current="'+(j===g)+'">'+safe(part.name)+'</button>').join("")+'</nav>' : "";
    const tiles=ch.groups[g].slides.map(i=>{
      const p=byNumber.get(i);
      return '<button class="tile" data-page="'+i+'" data-go="'+(ch.id==="case"?"case/"+i:pageURL(i))+'"><img width="320" height="180" src="'+media(p.thumbnail)+'" alt=""><span class="cap"><span class="num">'+i+'</span>'+safe(p.title)+'</span></button>';
    }).join("");
    const compactDescription = inlineDeck
      ? '<details class="topic-brief"><summary>Chapter overview</summary><p class="blurb">'+safe(ch.description)+'</p></details>'
      : "";
    return '<div class="page"><header class="topic-head"><p class="eyeline">'+safe(ch.part)+'</p><h2>'+safe(ch.name)+'</h2><p class="blurb">'+safe(ch.description)+'</p>'+compactDescription+'</header>'+parts+'<div class="grid">'+tiles+'</div></div>';
  }
  function slideHTML(r) {
    const page=byNumber.get(r.i);
    const demo = page.demo ? '<video controls playsinline preload="metadata" poster="../assets/'+page.demo+'.webp" aria-label="'+safe(page.title)+'"><source src="../assets/'+page.demo+'.mp4" type="video/mp4"></video>' : "";
    return '<div class="sheet"><img width="1600" height="900" src="'+media(page.image)+'" alt="'+safe(page.alt)+'">'+demo+'</div>';
  }
  function groupForSlide(r) { return topicURL(r.ch.id,Math.max(0,r.g)); }
  function adjacent(r,dir) {
    if(r.kind==="map") return dir>0?"slide/1":null;
    if(r.kind==="topic") {
      if(dir<0)return "map";
      const first=r.ch.groups[r.g].slides[0];
      return r.ch.id==="case"?"case/"+first:pageURL(first);
    }
    if(r.ch.id==="case") {
      const index=casePages.indexOf(r.i)+dir;
      return index<0?"topic/case":index>=casePages.length?"map":"case/"+casePages[index];
    }
    if(r.i===pages.length&&dir>0)return "map";
    return r.i===1&&dir<0?"map":pageURL(r.i+dir);
  }
  function updateControls(r) {
    const isSlide=r.kind==="slide",isMap=r.kind==="map";
    document.body.classList.toggle("slide-active",isSlide);
    crumbs.innerHTML=isMap ? '<span>Tutorial map</span>' : isSlide
      ? '<button data-go="'+groupForSlide(r)+'">'+safe(r.ch.name)+'</button>' : '<span>'+safe(r.ch.name)+'</span>';
    if(isMap) position.textContent=pages.length+" slides";
    else if(!isSlide) position.textContent=r.ch.groups[r.g].name;
    else if(r.ch.id==="case")position.textContent="Case "+(casePages.indexOf(r.i)+1)+" / 8 · Slide "+r.i;
    else position.textContent="Slide "+r.i+" / "+pages.length;
    previous.disabled=!adjacent(r,-1);
    next.textContent=isMap?"Start":adjacent(r,1)==="map"?"Finish":"Next";
    next.setAttribute("aria-label",next.textContent);
    document.title=(isMap?"Tutorial map":isSlide?byNumber.get(r.i).title:r.ch.name)+" | WINE 2026";
  }
  function frameSelector(deeper) {
    return deeper.kind==="slide"?'[data-page="'+deeper.i+'"]':'[data-ch="'+deeper.ch.id+'"]';
  }
  function depth(r) { return r.kind==="map"?0:r.kind==="topic"?1:2; }
  function playTransition(oldEl,newEl,oldRoute,newRoute) {
    const remove=()=>oldEl.remove();
    if(motion.matches || typeof newEl.animate!=="function"){remove();return}
    if(oldRoute.kind==="slide" && newRoute.kind==="slide" && innerWidth>920){
      const from=byNumber.get(oldRoute.i).chapter, to=byNumber.get(newRoute.i).chapter;
      if(from!==to){
        const overview=document.createElement("div");
        overview.className="scene map-scene";
        overview.innerHTML=mapHTML();
        overview.inert=true;overview.setAttribute("aria-hidden","true");
        stage.insertBefore(overview,newEl);
        const area=stage.getBoundingClientRect();
        function cameraAt(id) {
          const box=overview.querySelector('[data-ch="'+id+'"]').getBoundingClientRect();
          const scale=Math.min(4,area.width/box.width,area.height/box.height);
          const x=area.width/2-(box.left-area.left+box.width/2)*scale;
          const y=area.height/2-(box.top-area.top+box.height/2)*scale;
          return 'translate('+x+'px,'+y+'px) scale('+scale+')';
        }
        const flight={duration:850,easing:"ease-in-out",fill:"both"};
        overview.animate([{transform:cameraAt(from),opacity:.25},{transform:"none",opacity:1,offset:.4},{transform:"none",opacity:1,offset:.52},{transform:cameraAt(to),opacity:.4}],flight);
        const arrive=newEl.animate([{opacity:0},{opacity:0,offset:.61},{opacity:1}],flight);
        arrive.finished.then(()=>{remove();overview.remove();arrive.cancel()},()=>{remove();overview.remove()});
        return;
      }
    }
    let deeper=depth(oldRoute)<depth(newRoute),shallower=depth(oldRoute)>depth(newRoute);
    const selector = (parent,child) => parent.kind==="map" && child.ch ? '[data-ch="'+child.ch.id+'"]' : frameSelector(child);
    const target=deeper?oldEl.querySelector(selector(oldRoute,newRoute)):shallower?newEl.querySelector(selector(newRoute,oldRoute)):null;
    const rect=stage.getBoundingClientRect();
    let box=target?.getBoundingClientRect();
    if(box && (box.bottom<rect.top || box.top>rect.bottom))box=null;
    const timing={duration:box?550:230,easing:"cubic-bezier(.26,.72,.22,1)",fill:"both"};
    let reveal;
    if(box && rect.width>0){
      const s=Math.max(.045,Math.min(box.width/rect.width,box.height/rect.height));
      const x=box.left+box.width/2-rect.left-rect.width*s/2;
      const y=box.top+box.height/2-rect.top-rect.height*s/2;
      const small='translate('+x+'px,'+y+'px) scale('+s+')';
      const big='translate('+(-x/s)+'px,'+(-y/s)+'px) scale('+(1/s)+')';
      if(deeper){
        oldEl.animate([{transform:"none",opacity:1},{transform:big,opacity:0}],timing);
        reveal=newEl.animate([{transform:small,opacity:.1},{transform:"none",opacity:1}],timing);
      }else{
        newEl.style.zIndex="0";oldEl.style.zIndex="1";
        oldEl.animate([{transform:"none",opacity:1},{transform:small,opacity:0}],timing);
        reveal=newEl.animate([{transform:big,opacity:.2},{transform:"none",opacity:1}],timing);
      }
    }else{
      reveal=newEl.animate([{opacity:.15,transform:"scale(.985)"},{opacity:1,transform:"none"}],timing);
    }
    reveal.finished.then(()=>{remove();reveal.cancel();newEl.style.zIndex="";},remove);
  }
  function render(){
    const r=route(),oldRoute=current,oldEl=scene;
    if(r.kind==="map" && location.hash && location.hash!=="#map") history.replaceState(null,"","#map");
    const el=document.createElement("section");
    el.className="scene "+(r.kind==="slide"?"slide-scene":r.kind+"-scene");
    el.tabIndex=-1;
    el.setAttribute("aria-label",r.kind==="map"?"Tutorial map":r.kind==="topic"?r.ch.name:byNumber.get(r.i).title);
    el.innerHTML=r.kind==="map"?mapHTML():r.kind==="topic"?topicHTML(r):slideHTML(r);
    // Dispose of any unfinished earlier transition on rapid keyboard navigation.
    for(const child of [...stage.children])if(child!==oldEl)child.remove();
    if(oldEl){
      oldEl.getAnimations().forEach(a=>a.cancel());
      oldEl.setAttribute("aria-hidden","true");oldEl.inert=true;
      oldEl.querySelector("video")?.pause();
    }
    stage.append(el);
    scene=el;current=r;updateControls(r);
    if (parent!==window) {
      const targetOrigin=location.protocol==="file:"?"*":location.origin;
      parent.postMessage({type:"wine-tutorial-position",hash:location.hash},targetOrigin);
    }
    if(oldEl){
      if(!inlineDeck || document.hasFocus())el.focus({preventScroll:true});
      playTransition(oldEl,el,oldRoute,r);
    }
    if(r.kind==="slide" && byNumber.has(r.i+1)){const image=new Image();image.src=media(byNumber.get(r.i+1).image)}
  }
  document.addEventListener("click",e=>{
    const action=e.target.closest("[data-go]");
    if(!action)return;
    if(finder.open)finder.close();
    go(action.dataset.go);
  });
  previous.addEventListener("click",()=>{const dest=adjacent(current,-1);if(dest)go(dest)});
  next.addEventListener("click",()=>go(adjacent(current,1)));
  function showMatches(){
    const needle=query.value.trim().toLowerCase();
    const number=/^\d+$/.test(needle);
    const found=pages.filter(p=>number?String(p.index)===needle:!needle||(p.title+" "+p.alt+" "+p.chapter).toLowerCase().includes(needle));
    results.innerHTML=found.length?found.map(p=>'<button class="result" data-go="'+pageURL(p.index)+'"><span class="num">'+p.index+'</span>'+safe(p.title)+'</button>').join(""):'<p>No matching slides.</p>';
  }
  document.getElementById("find").addEventListener("click",()=>{query.value="";showMatches();finder.showModal();query.focus()});
  document.getElementById("close-find").addEventListener("click",()=>finder.close());
  query.addEventListener("input",showMatches);
  query.addEventListener("keydown",e=>{
    if(e.key!=="Enter")return;
    e.preventDefault();e.stopPropagation();results.querySelector("button")?.click();
  });
  async function fullscreen(){
    if(document.fullscreenElement){await document.exitFullscreen();return}
    try { await document.documentElement.requestFullscreen(); } catch {
      if(self!==top) window.open(location.href,"_blank","noopener");
      else {full.textContent="Use browser full screen";full.title="Use your browser’s full-screen command";}
    }
  }
  full.addEventListener("click",fullscreen);
  let hideControls;
  function showControls(){
    if(!document.fullscreenElement)return;
    document.body.classList.add("show-controls");
    clearTimeout(hideControls);
    hideControls=setTimeout(()=>document.body.classList.remove("show-controls"),2200);
  }
  document.addEventListener("pointermove",showControls);
  document.addEventListener("pointerdown",showControls);
  document.addEventListener("fullscreenchange",()=>{
    full.textContent=document.fullscreenElement?"Exit full screen":"Full screen";
    if(document.fullscreenElement){scene.focus({preventScroll:true});showControls()}
  });
  document.addEventListener("keydown",e=>{
    if(e.ctrlKey||e.altKey||e.metaKey||finder.open||e.target.closest("input,video,textarea,select"))return;
    if((e.key===" "||e.key==="Enter")&&e.target.closest("button,a"))return;
    let dest=null;
    if(e.key==="ArrowRight"||e.key==="PageDown"||e.key===" ")dest=adjacent(current,1);
    else if(e.key==="ArrowLeft"||e.key==="PageUp")dest=adjacent(current,-1);
    else if(e.key==="Home")dest="map";
    else if(e.key==="Escape"&&current.kind!=="map")dest=current.kind==="slide"?groupForSlide(current):"map";
    else if(e.key.toLowerCase()==="f"){e.preventDefault();fullscreen();return}
    if(dest){e.preventDefault();e.stopPropagation();go(dest)}
  });
  let touch=null;
  stage.addEventListener("touchstart",e=>{
    if(e.touches.length!==1||current.kind!=="slide"||e.target.closest("video")){touch=null;return}
    touch=[e.touches[0].clientX,e.touches[0].clientY];
  },{passive:true});
  stage.addEventListener("touchend",e=>{
    if(!touch)return;
    const dx=e.changedTouches[0].clientX-touch[0],dy=e.changedTouches[0].clientY-touch[1];touch=null;
    if(Math.abs(dx)>65&&Math.abs(dx)>2*Math.abs(dy)){const path=adjacent(current,dx<0?1:-1);if(path)go(path)}
  },{passive:true});
  stage.addEventListener("touchcancel",()=>{touch=null});
  window.addEventListener("hashchange",render);
  render();
})();
