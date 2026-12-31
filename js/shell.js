/* header language menu + hero news slider (shared shell behaviour) */
(function(){
  const $=(s,r=document)=>r.querySelector(s);

  function mSearch(){
    const f=document.querySelector('.mh-search');if(!f||f.dataset.ms)return;f.dataset.ms=1;
    const b=f.querySelector('button'),i=f.querySelector('input'),mq=matchMedia('(max-width:760px)');
    const close=()=>{f.classList.remove('open');b.setAttribute('aria-expanded','false')};
    b.setAttribute('aria-expanded','false');
    b.addEventListener('click',e=>{if(!mq.matches)return;if(!f.classList.contains('open')){e.preventDefault();f.classList.add('open');b.setAttribute('aria-expanded','true');setTimeout(()=>i.focus(),50)}else if(!i.value.trim()){e.preventDefault();close()}});
    document.addEventListener('keydown',e=>{if(e.key==='Escape'&&f.classList.contains('open')){close();b.focus()}});
    document.addEventListener('click',e=>{if(f.classList.contains('open')&&!f.contains(e.target))close()});
    mq.addEventListener('change',close);
  }
  function langMenu(){
    const box=$('#lg'),btn=$('#lt');if(!box||!btn)return;
    const set=o=>{box.classList.toggle('open',o);btn.setAttribute('aria-expanded',o)};
    btn.addEventListener('click',e=>{e.stopPropagation();set(!box.classList.contains('open'))});
    box.querySelectorAll('.mh-lm button').forEach(b=>b.addEventListener('click',()=>set(false)));
    document.addEventListener('click',e=>{if(!box.contains(e.target))set(false)});
    document.addEventListener('keydown',e=>{if(e.key==='Escape'&&box.classList.contains('open')){set(false);btn.focus()}});
  }
  function acc(){
    const box=document.getElementById('acc'),btn=document.getElementById('at'),panel=document.getElementById('ap');if(!box)return;
    const set=o=>{box.classList.toggle('open',o);panel.setAttribute('aria-hidden',!o);if(o)panel.removeAttribute('inert');else panel.setAttribute('inert','');btn.setAttribute('aria-expanded',o)};set(false);
    btn.addEventListener('click',e=>{e.stopPropagation();set(!box.classList.contains('open'))});
    document.addEventListener('click',e=>{if(!box.contains(e.target))set(false)});
    document.addEventListener('keydown',e=>{if(e.key==='Escape'&&box.classList.contains('open')){set(false);btn.focus()}});
    const R=document.documentElement,K='a11y';
    const opts={'a-gray':'a-gray','a-neg':'a-neg','a-light':'a-light','a-link':'a-link','a-font':'a-font'};
    let st=JSON.parse(localStorage.getItem(K)||'{}');
    const paint=()=>Object.keys(opts).forEach(id=>{const on=!!st[id];R.classList.toggle(opts[id],on);const b=document.getElementById(id);if(b)b.setAttribute('aria-pressed',on)});
    Object.keys(opts).forEach(id=>document.getElementById(id).addEventListener('click',()=>{
      st[id]=!st[id];
      if(id==='a-gray'&&st[id])st['a-neg']=false; if(id==='a-neg'&&st[id])st['a-gray']=false;
      localStorage.setItem(K,JSON.stringify(st));paint()}));
    document.getElementById('a-reset').addEventListener('click',()=>{
      st={};localStorage.removeItem(K);paint();setFs(1);
      const hc=document.getElementById('hc');if(hc.getAttribute('aria-pressed')==='true')hc.click();});
    paint();
  }
  function parallax(){
    const g=document.getElementById('gb');if(!g||window.matchMedia('(prefers-reduced-motion:reduce)').matches)return;
    let tk=false;const upd=()=>{tk=false;const y=Math.min(scrollY,700);g.style.transform=`translate3d(${y*.06}px,${y*-.22}px,0)`};
    addEventListener('scroll',()=>{if(!tk){tk=true;requestAnimationFrame(upd)}},{passive:true});upd();
  }
  const SL=[
   ['img/slides/s1.jpg','50% 0%','৩০ নভেম্বর ২০২৬','30 Nov 2026','মন্ত্রিপরিষদ বৈঠকে প্রধানমন্ত্রীর সভাপতিত্ব','Prime Minister presides over the cabinet meeting'],
   ['img/slides/s2.jpg','40% 60%','২৬ নভেম্বর ২০২৬','26 Nov 2026','মালয়েশিয়াগামী কর্মীদের সঙ্গে প্রধানমন্ত্রী','Prime Minister with Malaysia-bound workers'],
   ['img/slides/s3.jpg','50% 55%','২৪ নভেম্বর ২০২৬','24 Nov 2026','যৌথ সামরিক মহড়ার অংশগ্রহণকারীদের সঙ্গে','With participants of the joint military exercise'],
   ['img/slides/s4.jpg','45% 40%','১৬ নভেম্বর ২০২৬','16 Nov 2026','শিক্ষক ও শিক্ষার্থীদের সঙ্গে প্রধানমন্ত্রী','Prime Minister with teachers and students'],
   ['img/slides/s5.jpg','60% 55%','২৭ অক্টোবর ২০২৬','27 Oct 2026','টোকিওতে প্রধানমন্ত্রীকে গার্ড অব অনার','Guard of honour for the Prime Minister in Tokyo'],
   ['img/slides/s6.jpg','55% 50%','১১ মে ২০২৬','11 May 2026','বিজিএমইএ প্রতিনিধিদলের সঙ্গে সাক্ষাৎ','Meeting with the BGMEA delegation']];
  let cur=0,timer=null,hold=false;
  const still=window.matchMedia('(prefers-reduced-motion:reduce)').matches;
  function slider(){
    const wrap=$('#slides');if(!wrap)return;
    const en=document.documentElement.lang==='en';
    wrap.innerHTML=SL.map((n,i)=>`<a class="slide${i===cur?' on':''}" href="services.html#news" aria-hidden="${i===cur?'false':'true'}" tabindex="${i===cur?0:-1}">
      <img src="${n[0]}" alt="${en?n[5]:n[4]}" style="object-position:${n[1]}"${i?' loading="lazy"':''}>
      <div class="cap"><small>${en?n[3]:n[2]}</small><h2>${en?n[5]:n[4]}</h2></div></a>`).join('');
  }
  function show(i){const sl=document.querySelectorAll('#slides .slide');if(!sl.length)return;cur=(i+sl.length)%sl.length;sl.forEach((e,k)=>{const on=k===cur;e.classList.toggle('on',on);e.setAttribute('aria-hidden',!on);e.tabIndex=on?0:-1})}
  function start(){clearInterval(timer);if(still)return;timer=setInterval(()=>{if(!hold)show(cur+1)},5000)}
  function hover(){const box=$('.mhero-r');if(!box)return;
    ['mouseenter','focusin'].forEach(e=>box.addEventListener(e,()=>hold=true));
    ['mouseleave','focusout'].forEach(e=>box.addEventListener(e,()=>hold=false));}
  function fitNav(){
    const nav=document.getElementById('nav'),R=document.documentElement;if(!nav)return;
    const wide=matchMedia('(min-width:900px)').matches;
    R.classList.remove('nav-sq','nav-sm','nav-xs','nav-ni');
    if(!wide)return;
    nav.classList.remove('open');
    const fits=()=>nav.scrollWidth<=nav.clientWidth+1;
    if(fits())return;
    R.classList.add('nav-sm');if(fits())return;
    R.classList.add('nav-xs');if(fits())return;
    R.classList.add('nav-ni');if(fits())return;
    R.classList.remove('nav-sm','nav-xs','nav-ni');R.classList.add('nav-sq');
  }
  function reveal(){
    const els=document.querySelectorAll('main>.band .sh,main>.band .nh,main>.band .qgrid>li,main>.band .card,main>.band .find,main>.band .strip,main>.band .nl li');
    if(!('IntersectionObserver' in window)){return}
    const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -40px 0px'});
    els.forEach((el,i)=>{el.classList.add('rv');el.style.transitionDelay=(i%7)*55+'ms';io.observe(el)});
  }
  document.addEventListener('DOMContentLoaded',()=>setTimeout(()=>{reveal();
    langMenu();mSearch();acc();fitNav();addEventListener('resize',fitNav);document.fonts&&document.fonts.ready.then(fitNav);new MutationObserver(()=>setTimeout(fitNav,0)).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});parallax();slider();hover();start();
    new MutationObserver(slider).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  },0));
})();

/* parallax: background drifts at ~7% of scroll speed */
(function(){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;let t=false;
 const upd=()=>{t=false;const y=Math.min(window.scrollY*-0.07,0);document.documentElement.style.setProperty('--px',Math.max(y,-260).toFixed(1)+'px')};
 addEventListener('scroll',()=>{if(!t){t=true;requestAnimationFrame(upd)}},{passive:true});upd()})();
