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
   steps:[['তালিকা দেখুন','Browse the list'],['পড়ুন','Read'],['ডাউনলোড করুন','Download']],
   docs:['কিছু লাগবে না','Nothing needed'],time:['প্রতিদিন হালনাগাদ','Updated daily'],cost:['বিনামূল্যে','Free']},
  {id:'speech',ic:'mic-vocal',cat:'pub',bn:'বাণী ও ভাষণ',en:'Messages & speeches',
   dbn:'প্রধানমন্ত্রীর বাণী, ভাষণ ও ভিডিও।',den:'Messages, speeches and videos.',
   steps:[['বিষয় বাছুন','Pick a topic'],['দেখুন','Watch'],['শেয়ার করুন','Share']],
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


/* demo press releases + full text for notices (sample content) */
const NEWS=[
 ['২০','ডিসেম্বর','সংবাদ বিজ্ঞপ্তি','Press release','সেবা সহজ করতে নতুন উদ্যোগ ঘোষণা','New steps announced to simplify services'],
 ['১৭','ডিসেম্বর','সংবাদ বিজ্ঞপ্তি','Press release','শীতার্ত মানুষের জন্য কম্বল বিতরণ কর্মসূচি','Blanket distribution for those hit by the cold'],
 ['১৩','ডিসেম্বর','বিবৃতি','Statement','দুর্যোগ প্রস্তুতি নিয়ে উচ্চপর্যায়ের বৈঠক','High-level meeting on disaster preparedness'],
 ['০৮','ডিসেম্বর','সংবাদ বিজ্ঞপ্তি','Press release','অভিযোগ নিষ্পত্তির সময় কমানোর সিদ্ধান্ত','Decision to cut complaint resolution time'],
 ['০২','ডিসেম্বর','সংবাদ বিজ্ঞপ্তি','Press release','ডিজিটাল সেবা কেন্দ্র সম্প্রসারণ','Digital service centres to be expanded']];
const BODY={
 notice:[
  [['শীতের তীব্রতা বিবেচনা করে দরিদ্র ও অসহায় পরিবারের জন্য শীতকালীন সহায়তার আবেদন আজ থেকে শুরু হয়েছে। আবেদন গ্রহণ চলবে ৩১ ডিসেম্বর ২০২৬ পর্যন্ত।','আবেদনকারীকে জাতীয় পরিচয়পত্র নম্বর ও মোবাইল নম্বরসহ নির্ধারিত ফর্ম পূরণ করতে হবে। কোনো ফি লাগবে না। সহায়তা ইউনিয়ন পরিষদ বা উপজেলা কার্যালয়ের মাধ্যমে বিতরণ করা হবে।'],
   ['Applications for winter relief for poor and vulnerable families open today, given the severity of the cold. Applications are accepted until 31 December 2026.','Applicants must fill in the form with their national ID and mobile number. There is no fee. Aid will be distributed through the Union Parishad or the Upazila office.']],
  [['অভিযোগ ব্যবস্থাপনা নির্দেশিকা হালনাগাদ করা হয়েছে। নতুন নির্দেশিকা অনুযায়ী প্রতিটি অভিযোগের জন্য একটি ট্র্যাকিং নম্বর দেওয়া হবে এবং ১৫ কার্যদিবসের মধ্যে ফলাফল জানানো হবে।','সকল দপ্তর নতুন নিয়ম মেনে চলবে। নাগরিকরা অনলাইনে বা ৩৩৩ নম্বরে ফোন করে অভিযোগের অবস্থা জানতে পারবেন।'],
   ['The complaint handling guidelines have been updated. Every complaint will now get a tracking number and an outcome within 15 working days.','All offices must follow the new rules. Citizens can check the status online or by calling 333.']],
  [['কার্যালয়ে বিভিন্ন পদে নিয়োগের জন্য বিজ্ঞপ্তি প্রকাশ করা হলো। আগ্রহী প্রার্থীরা অনলাইনে আবেদন করতে পারবেন।','আবেদনের শেষ তারিখ ১৫ জানুয়ারি ২০২৭। যোগ্যতা, বেতনস্কেল ও আবেদনের নিয়ম সংযুক্ত ফাইলে দেওয়া আছে।'],
   ['A recruitment circular for several posts in the Office has been published. Interested candidates can apply online.','The last date to apply is 15 January 2027. Eligibility, pay scale and how to apply are in the attached file.']],
  [['তথ্য অধিকার আইনের আওতায় বার্ষিক প্রতিবেদন প্রকাশ করা হয়েছে। প্রতিবেদনে গত বছরের আবেদন, নিষ্পত্তি ও আপিলের তথ্য রয়েছে।','প্রতিবেদনটি সবার জন্য উন্মুক্ত। সংযুক্ত ফাইল থেকে ডাউনলোড করা যাবে।'],
   ['The annual report under the Right to Information Act has been published. It covers last year’s requests, decisions and appeals.','The report is open to everyone and can be downloaded from the attached file.']]],
 news:[
  [['সরকারি সেবা আরও সহজ ও দ্রুত করতে প্রধানমন্ত্রীর কার্যালয় নতুন উদ্যোগ ঘোষণা করেছে। এর আওতায় আবেদন ফর্ম সংক্ষিপ্ত করা হবে এবং সব সেবার তথ্য এক জায়গায় পাওয়া যাবে।','ছবি, কণ্ঠস্বর ও সহজ ভাষা ব্যবহার করে নিরক্ষর ও প্রতিবন্ধী নাগরিকদের সেবা নেওয়া সহজ করা হবে।'],
   ['The Prime Minister’s Office has announced new steps to make public services easier and faster. Application forms will be shortened and information on all services will be in one place.','Pictures, voice and plain language will help citizens who cannot read and citizens with disabilities.']],
  [['শীতার্ত মানুষের পাশে দাঁড়াতে সারাদেশে কম্বল বিতরণ কর্মসূচি শুরু হয়েছে। প্রথম ধাপে উত্তরাঞ্চলের জেলাগুলোকে অগ্রাধিকার দেওয়া হয়েছে।','স্থানীয় প্রশাসন তালিকা অনুযায়ী কম্বল পৌঁছে দেবে। সহায়তা পেতে সমস্যা হলে ৩৩৩ নম্বরে জানানো যাবে।'],
   ['A nationwide blanket distribution programme has begun to support people hit by the cold. Northern districts are the priority in the first phase.','Local administrations will deliver blankets from the list. Anyone with trouble getting aid can call 333.']],
  [['দুর্যোগ মোকাবিলায় প্রস্তুতি নিয়ে প্রধানমন্ত্রীর সভাপতিত্বে উচ্চপর্যায়ের বৈঠক অনুষ্ঠিত হয়েছে। বৈঠকে আশ্রয়কেন্দ্র, উদ্ধারকারী দল ও সতর্কবার্তা ব্যবস্থার প্রস্তুতি পর্যালোচনা করা হয়।','সংশ্লিষ্ট সব দপ্তরকে আগাম প্রস্তুতি নিশ্চিত করার নির্দেশ দেওয়া হয়েছে।'],
   ['A high-level meeting chaired by the Prime Minister reviewed disaster preparedness, including shelters, rescue teams and warning systems.','All relevant offices were told to ensure preparations in advance.']],
  [['অভিযোগ নিষ্পত্তির গড় সময় ২০ কার্যদিবস থেকে কমিয়ে ১৫ কার্যদিবস করার সিদ্ধান্ত নেওয়া হয়েছে।','প্রতিটি অভিযোগের অগ্রগতি এসএমএসে জানানো হবে এবং নির্দিষ্ট সময়ে সমাধান না হলে বিষয়টি উচ্চ পর্যায়ে পাঠানো হবে।'],
   ['It has been decided to cut the average time to resolve a complaint from 20 to 15 working days.','Progress on every complaint will be sent by SMS, and unresolved cases will go to a higher level.']],
  [['ইউনিয়ন ও উপজেলা পর্যায়ে ডিজিটাল সেবা কেন্দ্রের সংখ্যা বাড়ানো হবে। এসব কেন্দ্রে অভিযোগ, তথ্য আবেদন ও ভাতার তথ্যসহ বিভিন্ন সেবা পাওয়া যাবে।','কেন্দ্রে সহায়তাকারী থাকবেন, যাতে লেখাপড়া না জানা মানুষও সেবা নিতে পারেন।'],
   ['More digital service centres will open at union and upazila level, offering complaints, information requests and allowance details.','Helpers will be on hand so that people who cannot read can also use the services.']]]
};
const REF={notice:['০১','০২','০৩','০৪'],news:['০১','০২','০৩','০৪','০৫']};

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
  const tabs = [['index.html','house','হোম','Home','home'],['services.html','layout-grid','সেবা','Services','services'],['complaint.html','message-square-warning','অভিযোগ','Complaint','x1'],['services.html#pub','newspaper','সংবাদ','News','x2']];
  document.body.insertAdjacentHTML('afterbegin',`
  <svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="gG" gradientUnits="userSpaceOnUse" x1="0" y1="24" x2="24" y2="0"><stop offset="0" stop-color="#00441f"/><stop offset=".45" stop-color="#008A3E"/><stop offset=".75" stop-color="#3aa74f"/><stop offset="1" stop-color="#00642c"/></linearGradient><linearGradient id="gR" gradientUnits="userSpaceOnUse" x1="0" y1="24" x2="24" y2="0"><stop offset="0" stop-color="#6a0d15"/><stop offset=".5" stop-color="#9C1822"/><stop offset="1" stop-color="#c8302f"/></linearGradient></defs></svg>
  <a class="skip" href="#main" data-en="Skip to content">মূল অংশে যান</a>
  <header class="top"><div class="wrap bar">
    <a class="brand" href="index.html"><img class="logo" src="img/pm-emblem.svg" alt=""><b data-en="Prime Minister\u2019s Office">প্রধানমন্ত্রীর কার্যালয়</b></a>
    <nav class="main" aria-label="Main">
      <a href="services.html" ${page==='services'?'aria-current="page"':''}><span data-en="Services">সেবা</span></a>
      <a href="complaint.html"><span data-en="Complaint">অভিযোগ</span></a>
      <a href="services.html#pub"><span data-en="News">সংবাদ</span></a>
      <a href="services.html#about"><span data-en="About">পরিচিতি</span></a>
    </nav>
    <div class="tools" role="toolbar" aria-label="Accessibility">
      <button id="fsm" aria-label="Smaller text" style="font-size:.85rem">A−</button>
      <button id="fbg" aria-label="Larger text" style="font-size:1.15rem">A+</button>
      <button id="hc" aria-pressed="false" aria-label="High contrast">${icon('contrast')}<span class="lbl" data-en="Contrast">কনট্রাস্ট</span></button>
      <button id="lg" aria-label="Language">${icon('languages')}<span id="lgl">EN</span></button>
    </div>
    <a class="call" href="tel:333">${icon('phone-call')}<span><small data-en="Helpline">হেল্পলাইন</small><em>৩৩৩</em></span></a>
  </div></header>`);
  document.body.insertAdjacentHTML('beforeend',`
  <footer><div class="wrap"><div class="cols">
    <a href="tel:333" data-en="Helpline 333">হেল্পলাইন ৩৩৩</a><a href="tel:999" data-en="Emergency 999">জরুরি ৯৯৯</a>
    <a href="#" data-en="Accessibility">প্রবেশগম্যতা</a><a href="#" data-en="Privacy">গোপনীয়তা</a><a href="#" data-en="Terms">শর্তাবলী</a>
    <span class="gov" data-en="Government of the People\u2019s Republic of Bangladesh">গণপ্রজাতন্ত্রী বাংলাদেশ সরকার</span>
  </div><p class="copy" data-en="Old Airport Road, Tejgaon, Dhaka-1215. Redesign concept for the A2I UI Design Challenge; content is sample text. Photos: Wikimedia Commons.">পুরাতন বিমানবন্দর সড়ক, তেজগাঁও, ঢাকা-১২১৫। এটুআই UI ডিজাইন চ্যালেঞ্জের ধারণা; বিষয়বস্তু নমুনা। ছবি: উইকিমিডিয়া কমন্স।</p></div></footer>
  <nav class="tabbar" aria-label="Quick">
    ${tabs.map(n=>`<a href="${n[0]}" ${n[4]===page?'aria-current="page"':''}>${icon(n[1])}<span data-en="${n[3]}">${n[2]}</span></a>`).join('')}
    <a class="sos" href="tel:333">${icon('phone-call')}<span>৩৩৩</span></a>
  </nav>`);
  $('main').id='main';
}

let fs = +localStorage.getItem('fs')||1;
function setFs(v){fs=Math.min(1.35,Math.max(.9,v));document.documentElement.style.setProperty('--fs',fs);localStorage.setItem('fs',fs)}
function wireTools(){
  $('#fsm').onclick=()=>setFs(fs-.1); $('#fbg').onclick=()=>setFs(fs+.1);
  const hc=$('#hc'); const setHc=on=>{document.documentElement.dataset.contrast=on?'high':'';hc.setAttribute('aria-pressed',on);localStorage.setItem('hc',on?1:'')};
  hc.onclick=()=>setHc(hc.getAttribute('aria-pressed')!=='true'); setHc(!!localStorage.getItem('hc'));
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

/* tile: big pictogram + one label */
function tile(s,cls=''){
  return `<div class="tile c-${s.cat}"><button class="open" data-id="${s.id}"><span class="ic">${icon(s.ic)}</span><span><h3>${t(s.bn,s.en)}</h3></span></button></div>`;
}


/* highlight the current section in the top bar */
function setActiveNav(){
  const p=location.pathname.split('/').pop()||'index.html', hash=location.hash.slice(1), q=new URLSearchParams(location.search);
  let k='home';
  if(p==='complaint.html')k='grs';
  if(p==='notice.html') k=q.get('type')==='news'?'news':'notice';
  else if(p==='services.html'){
    if(hash==='grs'||hash==='info') k=hash==='grs'?'grs':'svc';
    else if(hash==='news') k='news';
    else if(hash==='notice') k='notice';
    else if(['about','charter','portal'].includes(hash)) k='about';
    else if(hash==='visit') k='contact';
    else k='svc';
  }
  document.querySelectorAll('#nav [data-k]').forEach(el=>{const on=el.dataset.k===k;if(on)el.setAttribute('aria-current','page');else el.removeAttribute('aria-current')});
}
/* shared header/footer behaviour for the v2 pages (home + services) */
function initShell(){
  setFs(fs);
  const hc=$('#hc'),setHc=on=>{document.documentElement.dataset.contrast=on?'high':'';hc.setAttribute('aria-pressed',on);localStorage.setItem('hc',on?1:'')};
  hc.onclick=()=>setHc(hc.getAttribute('aria-pressed')!=='true');setHc(!!localStorage.getItem('hc'));
  $('#fsm').onclick=()=>setFs(fs-.1);$('#fbg').onclick=()=>setFs(fs+.1);
  const setLang=l=>{LANG=l;localStorage.setItem('lang',l);$('#lbn').setAttribute('aria-pressed',l==='bn');const ltl=$('#ltl');if(ltl)ltl.textContent=l==='bn'?'বাংলা':'English';$('#len').setAttribute('aria-pressed',l==='en');applyStatic();shellRender();window.render&&window.render();icons()};
  window.setLang=setLang;
  $('#lbn').onclick=()=>setLang('bn');$('#len').onclick=()=>setLang('en');
  const mb=$('#mb'),nav=$('#nav');mb.onclick=()=>{const o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',o)};
  const dds=[...document.querySelectorAll('.dd')];
  const closeAll=(except)=>dds.forEach(d=>{if(d!==except){d.classList.remove('open');const b=d.querySelector('button');if(b)b.setAttribute('aria-expanded',false)}});
  dds.forEach(d=>{const b=d.querySelector('button');b.onclick=e=>{e.stopPropagation();closeAll(d);const o=d.classList.toggle('open');b.setAttribute('aria-expanded',o)}});
  document.addEventListener('click',()=>closeAll());
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){const o=dds.find(d=>d.classList.contains('open'));closeAll();if(o)o.querySelector('button').focus()}});
  window.addEventListener('hashchange',setActiveNav);
  setActiveNav();
  setLang(LANG);
}
function shellRender(){const u=$('#ddl');if(u)u.innerHTML=CATS.map(c=>`<li><a href="services.html#${c[0]}">${t(c[1],c[2])}</a></li>`).join('')}
document.addEventListener('DOMContentLoaded',()=>{
  if(['home','services'].includes(document.body.dataset.page)){window.init&&window.init();icons();return}
  chrome(document.body.dataset.page); wireTools();
  window.init&&window.init(); applyStatic(); icons();
});
