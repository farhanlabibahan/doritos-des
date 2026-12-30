/* header language menu + hero news slider (shared shell behaviour) */
(function(){
  const $=(s,r=document)=>r.querySelector(s);
  function langMenu(){
    const box=$('#lg'),btn=$('#lt');if(!box)return;
    const set=o=>{box.classList.toggle('open',o);btn.setAttribute('aria-expanded',o)};
    btn.addEventListener('click',e=>{e.stopPropagation();set(!box.classList.contains('open'))});
    box.querySelectorAll('.mh-lm button').forEach(b=>b.addEventListener('click',()=>set(false)));
    document.addEventListener('click',e=>{if(!box.contains(e.target))set(false)});
    document.addEventListener('keydown',e=>{if(e.key==='Escape'&&box.classList.contains('open')){set(false);btn.focus()}});
  }
  function acc(){
    const box=document.getElementById('acc'),btn=document.getElementById('at');if(!box)return;
    const set=o=>{box.classList.toggle('open',o);btn.setAttribute('aria-expanded',o)};
    btn.addEventListener('click',e=>{e.stopPropagation();set(!box.classList.contains('open'))});
    document.addEventListener('click',e=>{if(!box.contains(e.target))set(false)});
    document.addEventListener('keydown',e=>{if(e.key==='Escape'&&box.classList.contains('open')){set(false);btn.focus()}});
  }
  function parallax(){
    const g=document.getElementById('gb');if(!g||window.matchMedia('(prefers-reduced-motion:reduce)').matches)return;
    let tk=false;const upd=()=>{tk=false;const y=Math.min(scrollY,700);g.style.transform=`translate3d(${y*.06}px,${y*-.22}px,0)`};
    addEventListener('scroll',()=>{if(!tk){tk=true;requestAnimationFrame(upd)}},{passive:true});upd();
  }
  const IMGS=[['img/pm2.jpg','50% 30%'],['img/bangabhaban-bg.jpg','50% 55%'],['img/pm2.jpg','20% 40%']];
  let cur=0,timer=null,paused=window.matchMedia('(prefers-reduced-motion:reduce)').matches;
  function slider(){
    const wrap=$('#slides');if(!wrap||typeof NEWS==='undefined')return;
    const en=document.documentElement.lang==='en';
    const items=NEWS.slice(0,3);
    wrap.innerHTML=items.map((n,i)=>`<a class="slide${i===cur?' on':''}" href="notice.html?type=news&id=${i}" aria-hidden="${i===cur?'false':'true'}" tabindex="${i===cur?0:-1}" aria-roledescription="slide" aria-label="${i+1} / ${items.length}">
      <img src="${IMGS[i][0]}" alt="" style="object-position:${IMGS[i][1]}">
      <div class="cap"><small>${en?n[3]:n[2]}</small><h2>${en?n[5]:n[4]}</h2></div></a>`).join('');
    $('#dots').innerHTML=items.map((_,i)=>`<button aria-label="${i+1}" aria-current="${i===cur}"></button>`).join('');
    $('#dots').querySelectorAll('button').forEach((b,i)=>b.onclick=()=>go(i));
    if(window.lucide)lucide.createIcons();
  }
  function go(i){const n=Math.min(3,NEWS.length);cur=(i+n)%n;slider();restart()}
  function restart(){clearInterval(timer);if(!paused)timer=setInterval(()=>go(cur+1),6500)}
  function ctl(){
    const p=$('#sp'),n=$('#sn'),pp=$('#spp'),box=$('.mhero-r');if(!p)return;
    p.onclick=()=>go(cur-1);n.onclick=()=>go(cur+1);
    const upd=()=>{pp.innerHTML=`<i data-lucide="${paused?'play':'pause'}"></i>`;pp.setAttribute('aria-label',paused?'Play':'Pause');if(window.lucide)lucide.createIcons()};
    pp.onclick=()=>{paused=!paused;upd();restart()};upd();
    box.addEventListener('mouseenter',()=>clearInterval(timer));box.addEventListener('mouseleave',restart);
    box.addEventListener('focusin',()=>clearInterval(timer));box.addEventListener('focusout',restart);
  }
  document.addEventListener('DOMContentLoaded',()=>setTimeout(()=>{
    langMenu();acc();parallax();slider();ctl();restart();
    new MutationObserver(slider).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  },0));
})();
