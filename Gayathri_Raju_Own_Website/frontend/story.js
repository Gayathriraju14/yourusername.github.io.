"use strict";
(() => {
  const get = id => document.getElementById(id);
  const chapters=PORTFOLIO_DATA.chapters;
  let stage=0, playing=false, timer;
  const buttons=[...get("storyTrack").querySelectorAll("[data-stage]")];
  const reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function sceneCard(node,items){node.innerHTML='<span class="world-icon">'+H(items[0])+'</span><strong>'+H(items[1])+'</strong><small>'+H(items[2])+'</small>';}
  function updatePlay(){get("storyPlay").textContent=playing?"Ⅱ Pause story":stage===4?"↻ Replay story":"▶ Play story";get("storyPlay").setAttribute("aria-label",playing?"Pause automatic journey":stage===4?"Replay the journey automatically":"Play the journey automatically");}
  function stop(){clearTimeout(timer);playing=false;updatePlay();}
  function schedule(){clearTimeout(timer);if(!playing)return; if(stage===4){stop();return;} timer=setTimeout(()=>go(stage+1,true),12500);}
  function go(index,auto=false){clearTimeout(timer);stage=Math.max(0,Math.min(4,index));playing=auto&&stage<4;const c=chapters[stage];
    get("storyEyebrow").innerHTML='<span class="dot"></span> '+H(c.eyebrow);
    get("storyTitle").innerHTML=H(c.title.trimEnd())+(c.titleBreak?"<br>":" ")+"<span>"+H(c.titleAccent)+"</span>";get("storyDescription").textContent=c.description;
    get("storyTags").innerHTML=c.tags.map(t=>'<span>'+H(t)+'</span>').join("");
    get("storyNext").textContent=c.cta;get("storyHint").textContent=c.hint;
    const link=get("storyProjectLink");link.textContent=c.link[0];link.href=c.link[1];
    const scene=get("storyScene");scene.dataset.stage=String(stage);
    sceneCard(get("worldLeft"),c.left);sceneCard(get("worldRight"),c.right);get("sceneCaption").textContent=c.caption;get("scenePosition").textContent=c.position;get("sceneState").innerHTML='<i></i> '+H(c.state);get("characterTap").innerHTML='<i></i> '+H(c.tap);
    get("characterButton").setAttribute("aria-label",stage===4?"Tap Gayathri to replay the journey":"Tap Gayathri: "+c.tap.replace("Tap ",""));
    buttons.forEach((button,i)=>{button.classList.toggle("selected",i===stage);button.classList.toggle("visited",i<stage);if(i===stage)button.setAttribute("aria-current","step");else button.removeAttribute("aria-current")});
    get("storyProgress").setAttribute("aria-valuenow",stage);get("storyProgressFill").style.width=(stage*25)+"%";
    if(!reduce){get("storyCopy").classList.remove("chapter-enter");scene.classList.remove("scene-enter"); void scene.offsetWidth; get("storyCopy").classList.add("chapter-enter");scene.classList.add("scene-enter");}
    get("storyBack").disabled=stage===0;get("storyForward").disabled=stage===4;get("chapterNumber").textContent="Chapter "+(stage+1)+" of 5";
    updatePlay();schedule();
  }
  get("characterButton").addEventListener("click",()=>go(stage===4?0:stage+1,false));
  get("storyNext").addEventListener("click",()=>{if(stage===4){stop();document.getElementById("work").scrollIntoView({behavior:reduce?"instant":"smooth"});return;}go(stage+1,false)});
  get("storyTrack").addEventListener("click",e=>{const b=e.target.closest("[data-stage]");if(b)go(Number(b.dataset.stage),false)});
  get("storyPlay").addEventListener("click",()=>{if(playing)stop();else if(stage===0||stage===4)go(1,true);else {playing=true;updatePlay();schedule()}});
  get("storyBack").addEventListener("click",()=>go(stage-1,false));
  get("storyForward").addEventListener("click",()=>go(stage+1,false));
  get("restartStory").addEventListener("click",()=>go(0,false));
  get("storyTrack").addEventListener("keydown",e=>{if(e.key==="ArrowRight"||e.key==="ArrowLeft"){e.preventDefault();go(stage+(e.key==="ArrowRight"?1:-1),false);buttons[stage].focus();}});
  get("storyProjectLink").addEventListener("click",stop);
  document.querySelectorAll('nav a:not([href="#home"]), .footer-inner a').forEach(a=>a.addEventListener("click",stop));
  document.addEventListener("visibilitychange",()=>{if(document.hidden&&playing)stop()});
  let observed=false;
  if("IntersectionObserver" in window){const observer=new IntersectionObserver(entries=>{if(observed&&!entries[0].isIntersecting&&playing)stop();observed=true},{threshold:0.15});observer.observe(get("home"))}
  go(0,false);
})();
