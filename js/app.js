/* PMO Bangladesh redesign — shared behaviour: chrome, i18n, a11y tools, voice, data */
const SERVICES = [
  {id:'grs',ic:'message-square-warning',cat:'info',hot:1,bn:'অভিযোগ জানান',en:'Submit a complaint',
   dbn:'সরকারি সেবা নিয়ে সমস্যা? সরাসরি জানান, ট্র্যাকিং নম্বর পাবেন।',den:'Problem with a public service? Tell us directly and get a tracking number.',
   steps:[['ফর্ম পূরণ','Fill the form'],['ট্র্যাকিং নম্বর নিন','Get a tracking number'],['ফলাফল জানুন','Hear the outcome']],
   docs:['জাতীয় পরিচয়পত্র নম্বর','National ID number'],time:['৭–১৫ কার্যদিবস','7–15 working days'],cost:['বিনামূল্যে','Free']},
  {id:'rti',ic:'file-search',cat:'info',bn:'তথ্য চান (RTI)',en:'Request information (RTI)',
   dbn:'তথ্য অধিকার আইনে যেকোনো সরকারি তথ্যের জন্য আবেদন করুন।',den:'Apply for public information under the Right to Information Act.',
   steps:[['আবেদন লিখুন','Write your request'],['জমা দিন','Submit'],['২০ দিনের মধ্যে উত্তর','Reply within 20 days']],
   docs:['পরিচয়ের তথ্য','Identity details'],time:['২০ কার্যদিবস','20 working days'],cost:['বিনামূল্যে (ছাপা কপিতে নির্ধারিত ফি)','Free (set fee for printed copies)']},
  {id:'relief',ic:'hand-heart',cat:'help',hot:0,bn:'ত্রাণ ও কল্যাণ তহবিল',en:'Relief & Welfare Fund',
   dbn:'দুর্ঘটনা, দুরারোগ্য রোগ বা দুর্যোগে আর্থিক সহায়তার আবেদন।',den:'Apply for financial aid after accidents, serious illness or disasters.',
   steps:[['আবেদন পূরণ','Fill the application'],['কাগজ যুক্ত করুন','Attach documents'],['যাচাই ও অনুমোদন','Review & approval']],
   docs:['জাতীয় পরিচয়পত্র','National ID','চিকিৎসা বা ঘটনার প্রমাণ','Medical / incident proof'],time:['৩০ দিন','30 days'],cost:['বিনামূল্যে','Free']},
  {id:'edu',ic:'graduation-cap',cat:'help',bn:'শিক্ষা সহায়তা ট্রাস্ট',en:'Education Assistance Trust',
   dbn:'মেধাবী ও অসচ্ছল শিক্ষার্থীদের জন্য বৃত্তি ও সহায়তা।',den:'Scholarships and support for talented students in need.',
   steps:[['যোগ্যতা দেখুন','Check eligibility'],['আবেদন করুন','Apply'],['তালিকা প্রকাশ','List published']],
   docs:['ফলাফলের কপি','Result copy','অভিভাবকের আয়ের প্রমাণ','Guardian income proof'],time:['৪৫ দিন','45 days'],cost:['বিনামূল্যে','Free']},
  {id:'home',ic:'house',cat:'help',bn:'আশ্রয়ণ (গৃহহীনদের ঘর)',en:'Ashrayan (housing)',
   dbn:'ভূমিহীন ও গৃহহীন পরিবারের জন্য ঘর ও জমির সহায়তা।',den:'Land and housing support for landless and homeless families.',
   steps:[['তালিকাভুক্তি','Get listed'],['যাচাই','Verification'],['ঘর বরাদ্দ','Allotment']],
   docs:['জাতীয় পরিচয়পত্র','National ID','স্থানীয় প্রতিনিধির সনদ','Local representative certificate'],time:['তালিকা অনুযায়ী','Per list'],cost:['বিনামূল্যে','Free']},
  {id:'h333',ic:'phone-call',cat:'info',hot:1,solid:1,bn:'হেল্পলাইন ৩৩৩',en:'Helpline 333',
   dbn:'যেকোনো সরকারি সেবার তথ্য ও সহায়তার জন্য ফোন করুন।',den:'Call for information and help with any public service.',
   steps:[['৩৩৩ ডায়াল করুন','Dial 333'],['সমস্যা বলুন','Describe the issue'],['সমাধান পান','Get help']],
   docs:['কিছু লাগবে না','Nothing needed'],time:['সঙ্গে সঙ্গে','Immediate'],cost:['টোল-ফ্রি (নির্ধারিত নীতি অনুযায়ী)','Per policy'],tel:'333'},
  {id:'news',ic:'newspaper',cat:'pub',bn:'সংবাদ বিজ্ঞপ্তি',en:'Press releases',
   dbn:'প্রধানমন্ত্রীর কার্যালয়ের সর্বশেষ সংবাদ ও বিজ্ঞপ্তি।',den:'Latest news and statements from the Prime Minister\u2019s Office.',
   steps:[['তালিকা দেখুন','Browse the list'],['পড়ুন বা শুনুন','Read or listen'],['ডাউনলোড করুন','Download']],
   docs:['কিছু লাগবে না','Nothing needed'],time:['প্রতিদিন হালনাগাদ','Updated daily'],cost:['বিনামূল্যে','Free']},
  {id:'speech',ic:'mic-vocal',cat:'pub',bn:'বাণী ও ভাষণ',en:'Messages & speeches',
   dbn:'প্রধানমন্ত্রীর বাণী, ভাষণ ও ভিডিও।',den:'Messages, speeches and videos of the Prime Minister.',
   steps:[['বিষয় বাছুন','Pick a topic'],['দেখুন বা শুনুন','Watch or listen'],['শেয়ার করুন','Share']],
   docs:['কিছু লাগবে না','Nothing needed'],time:['—','—'],cost:['বিনামূল্যে','Free']},
  {id:'notice',ic:'megaphone',cat:'pub',bn:'নোটিশ ও প্রজ্ঞাপন',en:'Notices & gazettes',
   dbn:'সরকারি আদেশ, প্রজ্ঞাপন ও নিয়োগ বিজ্ঞপ্তি।',den:'Government orders, gazettes and recruitment notices.',
   steps:[['তারিখ বাছুন','Pick a date'],['নোটিশ খুলুন','Open the notice'],['পিডিএফ নামান','Download PDF']],
   docs:['কিছু লাগবে না','Nothing needed'],time:['—','—'],cost:['বিনামূল্যে','Free']},
  {id:'charter',ic:'scroll-text',cat:'about',bn:'নাগরিক সেবা সনদ',en:'Citizen\u2019s Charter',
   dbn:'কোন সেবা কত সময়ে ও কত খরচে পাবেন, তার প্রতিশ্রুতি।',den:'Our promise: what each service costs and how long it takes.',
   steps:[['সেবা বাছুন','Pick a service'],['সময় ও ফি দেখুন','See time and fee'],['আবেদন করুন','Apply']],
   docs:['কিছু লাগবে না','Nothing needed'],time:['—','—'],cost:['বিনামূল্যে','Free']},
  {id:'visit',ic:'map-pin',cat:'about',bn:'কার্যালয় ও যোগাযোগ',en:'Office & contact',
   dbn:'ঠিকানা, ফোন, ইমেইল ও দেখা করার নিয়ম।',den:'Address, phone, email and how to arrange a visit.',
   steps:[['ঠিকানা দেখুন','See the address'],['সময় বাছুন','Choose a time'],['যোগাযোগ করুন','Get in touch']],
   docs:['কিছু লাগবে না','Nothing needed'],time:['রবি–বৃহস্পতি, ৯টা–৫টা','Sun–Thu, 9am–5pm'],cost:['বিনামূল্যে','Free']},
  {id:'portal',ic:'layout-grid',cat:'about',bn:'জাতীয় তথ্য বাতায়ন',en:'National Portal',
   dbn:'সব সরকারি দপ্তরের ওয়েবসাইট এক জায়গায়।',den:'Every government office website in one place.',
   steps:[['দপ্তর খুঁজুন','Find an office'],['ওয়েবসাইট খুলুন','Open its site'],['সেবা নিন','Use its services']],
   docs:['কিছু লাগবে না','Nothing needed'],time:['—','—'],cost:['বিনামূল্যে','Free']}
];
const CATS = [
  ['all','layout-grid','সব সেবা','All services'],
  ['help','hand-heart','সহায়তা ও কল্যাণ','Aid & welfare'],
  ['info','circle-help','অভিযোগ ও তথ্য','Complaints & info'],
  ['pub','newspaper','প্রকাশনা','Publications'],
  ['about','landmark','আমাদের সম্পর্কে','About us']
];
const NOTICES = [
  ['২০','ডিসে','জরুরি','Urgent','শীতকালীন সহায়তার আবেদন শুরু','Winter relief applications now open','tag'],
  ['১৮','ডিসে','নোটিশ','Notice','অভিযোগ ব্যবস্থাপনা নির্দেশিকা হালনাগাদ','Complaint handling guidelines updated','tag g'],
  ['১৫','ডিসে','নিয়োগ','Jobs','কার্যালয়ে নতুন পদে নিয়োগ বিজ্ঞপ্তি','New recruitment circular','tag g'],
  ['১০','ডিসে','তথ্য','Info','তথ্য অধিকার বার্ষিক প্রতিবেদন প্রকাশিত','RTI annual report published','tag g']
];

let LANG = localStorage.getItem('lang') || 'bn';
const t = (bn,en)=> LANG==='en' ? en : bn;
const bnDigits = s=>String(s).replace(/\d/g,d=>'০১২৩৪৫৬৭৮৯'[d]);
const icon = (n,c='')=>`<i data-lucide="${n}" class="${c}"></i>`;
const $ = (s,r=document)=>r.querySelector(s), $$ = (s,r=document)=>[...r.querySelectorAll(s)];

/* ---- static text i18n: <x data-en="English">বাংলা</x>, placeholder via data-en-ph ---- */
function applyStatic(){
  document.documentElement.lang = LANG;
  $$('[data-en]').forEach(el=>{ if(el.dataset.bn===undefined) el.dataset.bn=el.textContent; el.textContent = LANG==='en'?el.dataset.en:el.dataset.bn; });
  $$('[data-en-ph]').forEach(el=>{ if(el.dataset.bnPh===undefined) el.dataset.bnPh=el.placeholder; el.placeholder = LANG==='en'?el.dataset.enPh:el.dataset.bnPh; });
}

/* ---- shared chrome ---- */
function chrome(page){
  const nav = [['index.html','house','হোম','Home','home'],['services.html','layout-grid','সেবা','Services','services'],['services.html#info','message-square-warning','অভিযোগ','Complaint','grs'],['services.html#pub','newspaper','সংবাদ','News','news']];
  const top = `
  <a class="skip" href="#main" data-en="Skip to content">মূল অংশে যান</a>
  <div class="a11y"><div class="wrap">
    <div class="gov"><span class="flag"><i></i></span><span class="t" data-en="Government of the People\u2019s Republic of Bangladesh">গণপ্রজাতন্ত্রী বাংলাদেশ সরকার</span></div>
    <div class="tools" role="toolbar" aria-label="Accessibility">
      <button id="fsm" aria-label="Smaller text">${icon('a-arrow-down')}</button>
      <button id="fbg" aria-label="Larger text">${icon('a-arrow-up')}</button>
      <button id="hc" aria-pressed="false">${icon('contrast')}<span class="lbl" data-en="High contrast">উচ্চ কনট্রাস্ট</span></button>
      <button id="rd" aria-pressed="false">${icon('volume-2')}<span class="lbl" data-en="Read page">পড়ে শোনান</span></button>
      <button id="lg" aria-label="Language">${icon('languages')}<span id="lgl">EN</span></button>
    </div></div></div>
  <header class="top"><div class="wrap bar">
    <a class="brand" href="index.html"><span class="logo" role="img" aria-label="PMO"></span><span><b data-en="Prime Minister\u2019s Office">প্রধানমন্ত্রীর কার্যালয়</b><small data-en="People\u2019s Republic of Bangladesh">গণপ্রজাতন্ত্রী বাংলাদেশ</small></span></a>
    <nav class="main" aria-label="Main">
      <a href="index.html" ${page==='home'?'aria-current="page"':''}>${icon('house')}<span data-en="Home">হোম</span></a>
      <a href="services.html" ${page==='services'?'aria-current="page"':''}>${icon('layout-grid')}<span data-en="Services">সেবা</span></a>
      <a href="services.html#info">${icon('message-square-warning')}<span data-en="Complaint">অভিযোগ</span></a>
      <a href="services.html#pub">${icon('newspaper')}<span data-en="News">সংবাদ</span></a>
      <a href="services.html#about">${icon('landmark')}<span data-en="About">পরিচিতি</span></a>
    </nav>
    <a class="call" href="tel:333">${icon('phone-call')}<span><small data-en="Helpline">হেল্পলাইন</small><em>৩৩৩</em></span></a>
  </div></header>`;
  const foot = `
  <footer><div class="wrap"><div class="cols">
    <div><h4 data-en="Prime Minister\u2019s Office">প্রধানমন্ত্রীর কার্যালয়</h4><p data-en="Old Airport Road, Tejgaon, Dhaka-1215 · Sun–Thu, 9am–5pm">পুরাতন বিমানবন্দর সড়ক, তেজগাঁও, ঢাকা-১২১৫ · রবি–বৃহস্পতি, সকাল ৯টা–বিকাল ৫টা</p></div>
    <div><h4 data-en="Services">সেবা</h4><a href="services.html#help" data-en="Aid & welfare">সহায়তা ও কল্যাণ</a><a href="services.html#info" data-en="Complaints & info">অভিযোগ ও তথ্য</a><a href="services.html#pub" data-en="Publications">প্রকাশনা</a></div>
    <div><h4 data-en="Help">সহায়তা</h4><a href="tel:333" data-en="Helpline 333">হেল্পলাইন ৩৩৩</a><a href="tel:999" data-en="Emergency 999">জরুরি ৯৯৯</a><a href="#" data-en="Accessibility statement">প্রবেশগম্যতা ঘোষণা</a></div>
    <div><h4 data-en="Links">লিংক</h4><a href="#" data-en="National Portal">জাতীয় তথ্য বাতায়ন</a><a href="#" data-en="Privacy">গোপনীয়তা</a><a href="#" data-en="Terms">শর্তাবলী</a></div>
  </div><div class="copy" data-en="Design concept for the A2I UI Design Challenge. Content is sample text for illustration.">এটুআই UI ডিজাইন চ্যালেঞ্জের জন্য ডিজাইন ধারণা। বিষয়বস্তু উদাহরণমূলক।</div></div></footer>
  <nav class="tabbar" aria-label="Quick">
    ${nav.map(n=>`<a href="${n[0]}" ${n[4]===page?'aria-current="page"':''}>${icon(n[1])}<span data-en="${n[3]}">${n[2]}</span></a>`).join('')}
    <a class="sos" href="tel:333">${icon('phone-call')}<span>৩৩৩</span></a>
  </nav>`;
  document.body.insertAdjacentHTML('afterbegin',top);
  document.body.insertAdjacentHTML('beforeend',foot);
  $('main').id='main';
}

/* ---- accessibility tools ---- */
let fs = +localStorage.getItem('fs')||1;
function setFs(v){fs=Math.min(1.35,Math.max(.9,v));document.documentElement.style.setProperty('--fs',fs);localStorage.setItem('fs',fs)}
function speak(text,btn){
  const s=window.speechSynthesis; if(!s){alert(t('এই ব্রাউজারে শোনার সুবিধা নেই','Speech is not supported in this browser'));return}
  if(s.speaking){s.cancel();$$('.on').forEach(b=>b.classList.remove('on'));if(btn&&btn.dataset.live){delete btn.dataset.live;return}}
  const u=new SpeechSynthesisUtterance(text);u.lang=LANG==='en'?'en-US':'bn-BD';u.rate=.9;
  if(btn){btn.classList.add('on');btn.dataset.live=1;u.onend=()=>{btn.classList.remove('on');delete btn.dataset.live}}
  s.speak(u);
}
function wireTools(){
  $('#fsm').onclick=()=>setFs(fs-.1); $('#fbg').onclick=()=>setFs(fs+.1);
  const hc=$('#hc'); const setHc=on=>{document.documentElement.dataset.contrast=on?'high':'';hc.setAttribute('aria-pressed',on);localStorage.setItem('hc',on?1:'')};
  hc.onclick=()=>setHc(hc.getAttribute('aria-pressed')!=='true'); setHc(!!localStorage.getItem('hc'));
  $('#rd').onclick=e=>speak($('main').innerText.slice(0,1500),e.currentTarget);
  const lg=$('#lg'); const upd=()=>$('#lgl').textContent=LANG==='bn'?'EN':'বাংলা'; upd();
  lg.onclick=()=>{LANG=LANG==='bn'?'en':'bn';localStorage.setItem('lang',LANG);upd();applyStatic();window.render&&window.render();icons()};
  setFs(fs);
}
function mic(btn,input,onDone){
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  btn.onclick=()=>{
    if(!SR){input.focus();alert(t('এই ব্রাউজারে ভয়েস সার্চ চলে না। Chrome ব্যবহার করুন।','Voice search needs Chrome.'));return}
    const r=new SR();r.lang=LANG==='en'?'en-US':'bn-BD';btn.classList.add('live');
    r.onresult=e=>{input.value=e.results[0][0].transcript;onDone&&onDone()};
    r.onend=()=>btn.classList.remove('live');r.start();
  };
}
const icons=()=>window.lucide&&lucide.createIcons();

/* ---- tile ---- */
function tile(s,cls=''){
  const c=[s.solid?'solid':s.hot?'hot':'',cls].join(' ');
  return `<div class="tile ${c}" style="padding:0"><button class="open" data-id="${s.id}" style="all:unset;box-sizing:border-box;cursor:pointer;display:flex;flex-direction:column;gap:10px;padding:20px 18px 64px;width:100%;height:100%" aria-label="${t(s.bn,s.en)}">
    <span class="ic">${icon(s.ic)}</span><h3>${t(s.bn,s.en)}</h3><p>${t(s.dbn,s.den)}</p></button>
    <button class="listen" data-say="${t(s.bn,s.en)}. ${t(s.dbn,s.den)}" aria-label="${t('শুনুন','Listen')}">${icon('volume-2')}</button></div>`;
}
function wireListen(root=document){$$('.listen',root).forEach(b=>b.onclick=e=>{e.stopPropagation();speak(b.dataset.say,b)})}

document.addEventListener('DOMContentLoaded',()=>{
  const page=document.body.dataset.page; chrome(page); wireTools();
  window.init&&window.init(); applyStatic(); icons();
});
