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
  const IMGS=[['img/pm2.jpg','50% 30%'],['img/sangsad.jpg','50% 40%'],['img/bangabhaban-bg.jpg','50% 55%'],['img/pm.jpg','50% 25%']];
  let cur=0,timer=null,hold=false;
  const still=window.matchMedia('(prefers-reduced-motion:reduce)').matches;
  function slider(){
    const wrap=$('#slides');if(!wrap||typeof NEWS==='undefined')return;
    const en=document.documentElement.lang==='en';
    const items=NEWS.slice(0,IMGS.length);
    wrap.innerHTML=items.map((n,i)=>`<a class="slide${i===cur?' on':''}" href="notice.html?type=news&id=${i}" aria-hidden="${i===cur?'false':'true'}" tabindex="${i===cur?0:-1}">
      <img src="${IMGS[i][0]}" alt="" style="object-position:${IMGS[i][1]}">
      <div class="cap"><small>${en?n[3]:n[2]}</small><h2>${en?n[5]:n[4]}</h2></div></a>`).join('');
  }
  function show(i){const sl=document.querySelectorAll('#slides .slide');if(!sl.length)return;cur=(i+sl.length)%sl.length;sl.forEach((e,k)=>{const on=k===cur;e.classList.toggle('on',on);e.setAttribute('aria-hidden',!on);e.tabIndex=on?0:-1})}
  function start(){clearInterval(timer);if(still)return;timer=setInterval(()=>{if(!hold)show(cur+1)},5000)}
  function hover(){const box=$('.mhero-r');if(!box)return;
    ['mouseenter','focusin'].forEach(e=>box.addEventListener(e,()=>hold=true));
    ['mouseleave','focusout'].forEach(e=>box.addEventListener(e,()=>hold=false));}
  document.addEventListener('DOMContentLoaded',()=>setTimeout(()=>{
    langMenu();acc();parallax();slider();hover();start();
    new MutationObserver(slider).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  },0));
})();
