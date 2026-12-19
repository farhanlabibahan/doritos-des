/* PMO Bangladesh redesign — shared: chrome, i18n, accessibility tools, voice, data */
const SERVICES = [
  {id:'grs',ic:'message-square-warning',cat:'info',bn:'অভিযোগ জানান',en:'Submit a complaint',sbn:'ট্র্যাকিং নম্বর পাবেন',sen:'You get a tracking number',
   dbn:'সরকারি সেবা নিয়ে সমস্যা? সরাসরি জানান।',den:'Problem with a public service? Tell us directly.',
   steps:[['ফর্ম পূরণ করুন','Fill the form'],['ট্র্যাকিং নম্বর নিন','Get a tracking number'],['ফলাফল জানুন','Hear the outcome']],
   docs:['জাতীয় পরিচয়পত্র নম্বর','National ID number'],time:['৭–১৫ কার্যদিবস','7–15 working days'],cost:['বিনামূল্যে','Free']},
  {id:'rti',ic:'file-search',cat:'info',bn:'তথ্য চান',en:'Request information',
   dbn:'তথ্য অধিকার আইনে সরকারি তথ্যের আবেদন।',den:'Apply for public information under the RTI Act.',
   steps:[['আবেদন লিখুন','Write your request'],['জমা দিন','Submit'],['২০ দিনে উত্তর পান','Reply within 20 days']],
   docs:['পরিচয়ের তথ্য','Identity details'],time:['২০ কার্যদিবস','20 working days'],cost:['বিনামূল্যে','Free']},
  {id:'relief',ic:'hand-heart',cat:'help',bn:'ত্রাণ ও কল্যাণ তহবিল',en:'Relief & Welfare Fund',
   dbn:'দুর্ঘটনা, দুরারোগ্য রোগ বা দুর্যোগে আর্থিক সহায়তা।',den:'Financial aid after accidents, serious illness or disasters.',
   steps:[['আবেদন পূরণ করুন','Fill the application'],['কাগজ যুক্ত করুন','Attach documents'],['যাচাই ও অনুমোদন','Review & approval']],
   docs:['জাতীয় পরিচয়পত্র; চিকিৎসা বা ঘটনার প্রমাণ','National ID; medical or incident proof'],time:['৩০ দিন','30 days'],cost:['বিনামূল্যে','Free']},
  {id:'edu',ic:'graduation-cap',cat:'help',bn:'শিক্ষা সহায়তা',en:'Education support',
   dbn:'মেধাবী ও অসচ্ছল শিক্ষার্থীদের বৃত্তি ও সহায়তা।',den:'Scholarships and support for students in need.',
   steps:[['যোগ্যতা দেখুন','Check eligibility'],['আবেদন করুন','Apply'],['তালিকা প্রকাশ','List published']],
   docs:['ফলাফলের কপি; অভিভাবকের আয়ের প্রমাণ','Result copy; guardian income proof'],time:['৪৫ দিন','45 days'],cost:['বিনামূল্যে','Free']},
  {id:'home',ic:'house',cat:'help',bn:'আশ্রয়ণ: ঘর ও জমি',en:'Ashrayan: home & land',
   dbn:'ভূমিহীন ও গৃহহীন পরিবারের জন্য ঘর ও জমির সহায়তা।',den:'Land and housing for landless and homeless families.',
   steps:[['তালিকাভুক্ত হোন','Get listed'],['যাচাই','Verification'],['ঘর বরাদ্দ','Allotment']],
   docs:['জাতীয় পরিচয়পত্র; স্থানীয় প্রতিনিধির সনদ','National ID; local representative certificate'],time:['তালিকা অনুযায়ী','Per list'],cost:['বিনামূল্যে','Free']},
  {id:'h333',ic:'phone-call',cat:'info',bn:'হেল্পলাইন ৩৩৩',en:'Helpline 333',sbn:'যেকোনো সময় ফোন করুন',sen:'Call any time',
   dbn:'সরকারি সেবার তথ্য ও সহায়তার জন্য ফোন করুন।',den:'Call for information and help with any public service.',
   steps:[['৩৩৩ ডায়াল করুন','Dial 333'],['সমস্যা বলুন','Describe the issue'],['সমাধান পান','Get help']],
   docs:['কিছু লাগবে না','Nothing needed'],time:['সঙ্গে সঙ্গে','Immediate'],cost:['নীতি অনুযায়ী','Per policy'],tel:'333'},
  {id:'news',ic:'newspaper',cat:'pub',bn:'সংবাদ বিজ্ঞপ্তি',en:'Press releases',
   dbn:'প্রধানমন্ত্রীর কার্যালয়ের সর্বশেষ সংবাদ।',den:'Latest news from the Prime Minister\u2019s Office.',
   steps:[['তালিকা দেখুন','Browse the list'],['পড়ুন বা শুনুন','Read or listen'],['ডাউনলোড করুন','Download']],
   docs:['কিছু লাগবে না','Nothing needed'],time:['প্রতিদিন হালনাগাদ','Updated daily'],cost:['বিনামূল্যে','Free']},
  {id:'speech',ic:'mic-vocal',cat:'pub',bn:'বাণী ও ভাষণ',en:'Messages & speeches',
   dbn:'প্রধানমন্ত্রীর বাণী, ভাষণ ও ভিডিও।',den:'Messages, speeches and videos.',
   steps:[['বিষয় বাছুন','Pick a topic'],['দেখুন বা শুনুন','Watch or listen'],['শেয়ার করুন','Share']],
   docs:['কিছু লাগবে না','Nothing needed'],time:['—','—'],cost:['বিনামূল্যে','Free']},
  {id:'notice',ic:'megaphone',cat:'pub',bn:'নোটিশ ও প্রজ্ঞাপন',en:'Notices & gazettes',
   dbn:'সরকারি আদেশ, প্রজ্ঞাপন ও নিয়োগ বিজ্ঞপ্তি।',den:'Government orders, gazettes and job notices.',
   steps:[['তারিখ বাছুন','Pick a date'],['নোটিশ খুলুন','Open the notice'],['পিডিএফ নামান','Download PDF']],
   docs:['কিছু লাগবে না','Nothing needed'],time:['—','—'],cost:['বিনামূল্যে','Free']},
  {id:'charter',ic:'scroll-text',cat:'about',bn:'নাগরিক সেবা সনদ',en:'Citizen\u2019s Charter',
   dbn:'কোন সেবা কত সময়ে ও কত খরচে পাবেন।',den:'What each service costs and how long it takes.',
   steps:[['সেবা বাছুন','Pick a service'],['সময় ও ফি দেখুন','See time and fee'],['আবেদন করুন','Apply']],
   docs:['কিছু লাগবে না','Nothing needed'],time:['—','—'],cost:['বিনামূল্যে','Free']},
  {id:'visit',ic:'map-pin',cat:'about',bn:'কার্যালয় ও যোগাযোগ',en:'Office & contact',
   dbn:'ঠিকানা, ফোন, ইমেইল ও দেখা করার নিয়ম।',den:'Address, phone, email and how to visit.',
   steps:[['ঠিকানা দেখুন','See the address'],['সময় বাছুন','Choose a time'],['যোগাযোগ করুন','Get in touch']],
   docs:['কিছু লাগবে না','Nothing needed'],time:['রবি–বৃহস্পতি, ৯টা–৫টা','Sun–Thu, 9am–5pm'],cost:['বিনামূল্যে','Free']},
  {id:'portal',ic:'layout-grid',cat:'about',bn:'জাতীয় তথ্য বাতায়ন',en:'National Portal',
   dbn:'সব সরকারি দপ্তরের ওয়েবসাইট এক জায়গায়।',den:'Every government office website in one place.',
   steps:[['দপ্তর খুঁজুন','Find an office'],['ওয়েবসাইট খুলুন','Open its site'],['সেবা নিন','Use its services']],
   docs:['কিছু লাগবে না','Nothing needed'],time:['—','—'],cost:['বিনামূল্যে','Free']}
];
const CATS = [
  ['all','সব সেবা','All services'],['help','সহায়তা ও কল্যাণ','Aid & welfare'],
  ['info','অভিযোগ ও তথ্য','Complaints & info'],['pub','প্রকাশনা','Publications'],['about','আমাদের সম্পর্কে','About us']
];
const NOTICES = [
  ['২০','ডিসেম্বর','জরুরি','Urgent','শীতকালীন সহায়তার আবেদন শুরু','Winter relief applications now open'],
  ['১৮','ডিসেম্বর','নোটিশ','Notice','অভিযোগ ব্যবস্থাপনা নির্দেশিকা হালনাগাদ','Complaint handling guidelines updated'],
  ['১৫','ডিসেম্বর','নিয়োগ','Jobs','কার্যালয়ে নতুন পদে নিয়োগ বিজ্ঞপ্তি','New recruitment circular'],
  ['১০','ডিসেম্বর','তথ্য','Info','তথ্য অধিকার বার্ষিক প্রতিবেদন প্রকাশিত','RTI annual report published']
];

let LANG = localStorage.getItem('lang') || 'bn';
const t = (bn,en)=> LANG==='en' ? en : bn;
const bnDigits = s=>String(s).replace(/\d/g,d=>'০১২৩৪৫৬৭৮৯'[d]);
const num = n=>LANG==='bn'?bnDigits(n):n;
const icon = n=>`<i data-lucide="${n}"></i>`;
const $ = (s,r=document)=>r.querySelector(s), $$ = (s,r=document)=>[...r.querySelectorAll(s)];

function applyStatic(){
  document.documentElement.lang = LANG;
  $$('[data-en]').forEach(el=>{ if(el.dataset.bn===undefined) el.dataset.bn=el.textContent; el.textContent = LANG==='en'?el.dataset.en:el.dataset.bn; });
  $$('[data-en-ph]').forEach(el=>{ if(el.dataset.bnPh===undefined) el.dataset.bnPh=el.placeholder; el.placeholder = LANG==='en'?el.dataset.enPh:el.dataset.bnPh; });
}

function chrome(page){
  const tabs = [['index.html','house','হোম','Home','home'],['services.html','layout-grid','সেবা','Services','services'],['services.html#grs','message-square-warning','অভিযোগ','Complaint','x1'],['services.html#pub','newspaper','সংবাদ','News','x2']];
  document.body.insertAdjacentHTML('afterbegin',`
  <a class="skip" href="#main" data-en="Skip to content">মূল অংশে যান</a>
  <div class="util"><div class="wrap">
    <div class="gov"><span class="flag"><i></i></span><span class="t" data-en="Government of the People\u2019s Republic of Bangladesh">গণপ্রজাতন্ত্রী বাংলাদেশ সরকার</span></div>
    <div class="tools" role="toolbar" aria-label="Accessibility">
      <button id="fsm" aria-label="Smaller text" style="font-size:.8rem">A−</button>
      <button id="fbg" aria-label="Larger text" style="font-size:1.1rem">A+</button>
      <button id="hc" aria-pressed="false">${icon('contrast')}<span class="lbl" data-en="High contrast">উচ্চ কনট্রাস্ট</span></button>
      <button id="rd" aria-pressed="false">${icon('volume-2')}<span class="lbl" data-en="Read aloud">পড়ে শোনান</span></button>
      <button id="lg" aria-label="Language">${icon('languages')}<span id="lgl">EN</span></button>
    </div></div></div>
  <header class="top"><div class="wrap bar">
    <a class="brand" href="index.html"><span class="logo" role="img" aria-label="PMO"></span><span><b data-en="Prime Minister\u2019s Office">প্রধানমন্ত্রীর কার্যালয়</b><small data-en="People\u2019s Republic of Bangladesh">গণপ্রজাতন্ত্রী বাংলাদেশ</small></span></a>
    <nav class="main" aria-label="Main">
      <a href="index.html" ${page==='home'?'aria-current="page"':''}>${icon('house')}<span data-en="Home">হোম</span></a>
      <a href="services.html" ${page==='services'?'aria-current="page"':''}>${icon('layout-grid')}<span data-en="Services">সেবা</span></a>
      <a href="services.html#grs">${icon('message-square-warning')}<span data-en="Complaint">অভিযোগ</span></a>
      <a href="services.html#pub">${icon('newspaper')}<span data-en="News">সংবাদ</span></a>
    </nav>
    <a class="call" href="tel:333">${icon('phone-call')}<span><small data-en="Helpline">হেল্পলাইন</small><em>৩৩৩</em></span></a>
  </div></header>`);
  document.body.insertAdjacentHTML('beforeend',`
  <footer><div class="wrap"><div class="cols">
    <div><h4 data-en="Prime Minister\u2019s Office">প্রধানমন্ত্রীর কার্যালয়</h4><p data-en="Old Airport Road, Tejgaon, Dhaka-1215. Sun–Thu, 9am–5pm.">পুরাতন বিমানবন্দর সড়ক, তেজগাঁও, ঢাকা-১২১৫। রবি–বৃহস্পতি, সকাল ৯টা–বিকাল ৫টা।</p></div>
    <div><h4 data-en="Services">সেবা</h4><a href="services.html#help" data-en="Aid & welfare">সহায়তা ও কল্যাণ</a><a href="services.html#info" data-en="Complaints & info">অভিযোগ ও তথ্য</a><a href="services.html#pub" data-en="Publications">প্রকাশনা</a></div>
    <div><h4 data-en="Help">সহায়তা</h4><a href="tel:333" data-en="Helpline 333">হেল্পলাইন ৩৩৩</a><a href="tel:999" data-en="Emergency 999">জরুরি ৯৯৯</a><a href="#" data-en="Accessibility statement">প্রবেশগম্যতা ঘোষণা</a></div>
    <div><h4 data-en="Links">লিংক</h4><a href="#" data-en="National Portal">জাতীয় তথ্য বাতায়ন</a><a href="#" data-en="Privacy">গোপনীয়তা</a><a href="#" data-en="Terms">শর্তাবলী</a></div>
  </div><div class="copy" data-en="Redesign concept for the A2I UI Design Challenge. Content is sample text. Photo: Wikimedia Commons, public domain.">এটুআই UI ডিজাইন চ্যালেঞ্জের ডিজাইন ধারণা। বিষয়বস্তু নমুনা। ছবি: উইকিমিডিয়া কমন্স, পাবলিক ডোমেইন।</div></div></footer>
  <nav class="tabbar" aria-label="Quick">
    ${tabs.map(n=>`<a href="${n[0]}" ${n[4]===page?'aria-current="page"':''}>${icon(n[1])}<span data-en="${n[3]}">${n[2]}</span></a>`).join('')}
    <a class="sos" href="tel:333">${icon('phone-call')}<span>৩৩৩</span></a>
  </nav>`);
  $('main').id='main';
}

let fs = +localStorage.getItem('fs')||1;
function setFs(v){fs=Math.min(1.35,Math.max(.9,v));document.documentElement.style.setProperty('--fs',fs);localStorage.setItem('fs',fs)}
function speak(text,btn){
  const s=window.speechSynthesis; if(!s){alert(t('এই ব্রাউজারে শোনার সুবিধা নেই','Speech is not supported in this browser'));return}
  const was=btn&&btn.dataset.live; s.cancel(); $$('[data-live]').forEach(b=>delete b.dataset.live);
  if(was)return;
  const u=new SpeechSynthesisUtterance(text);u.lang=LANG==='en'?'en-US':'bn-BD';u.rate=.9;
  if(btn){btn.dataset.live=1;u.onend=()=>delete btn.dataset.live}
  s.speak(u);
}
function wireTools(){
  $('#fsm').onclick=()=>setFs(fs-.1); $('#fbg').onclick=()=>setFs(fs+.1);
  const hc=$('#hc'); const setHc=on=>{document.documentElement.dataset.contrast=on?'high':'';hc.setAttribute('aria-pressed',on);localStorage.setItem('hc',on?1:'')};
  hc.onclick=()=>setHc(hc.getAttribute('aria-pressed')!=='true'); setHc(!!localStorage.getItem('hc'));
  $('#rd').onclick=e=>speak($('main').innerText.slice(0,1500),e.currentTarget);
  const upd=()=>$('#lgl').textContent=LANG==='bn'?'EN':'বাংলা'; upd();
  $('#lg').onclick=()=>{LANG=LANG==='bn'?'en':'bn';localStorage.setItem('lang',LANG);upd();applyStatic();window.render&&window.render();icons()};
  setFs(fs);
}
function mic(btn,input,onDone){
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  btn.onclick=()=>{
    if(!SR){input.focus();alert(t('ভয়েস সার্চের জন্য Chrome ব্যবহার করুন।','Voice search needs Chrome.'));return}
    const r=new SR();r.lang=LANG==='en'?'en-US':'bn-BD';btn.classList.add('live');
    r.onresult=e=>{input.value=e.results[0][0].transcript;onDone&&onDone()};
    r.onend=()=>btn.classList.remove('live');r.start();
  };
}
const icons=()=>window.lucide&&lucide.createIcons();

/* flat Metro tile: pictogram + one label. Colour = category. */
function tile(s,cls=''){
  const sub=s.sbn?`<small>${t(s.sbn,s.sen)}</small>`:'';
  return `<button class="tile open c-${s.cat} ${cls}" data-id="${s.id}"><span class="go">${icon('arrow-up-right')}</span>${icon(s.ic)}<span><h3>${t(s.bn,s.en)}</h3>${cls.includes('w2')?sub:''}</span></button>`;
}
document.addEventListener('DOMContentLoaded',()=>{
  chrome(document.body.dataset.page); wireTools();
  window.init&&window.init(); applyStatic(); icons();
});
