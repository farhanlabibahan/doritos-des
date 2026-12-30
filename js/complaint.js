/* complaint page: validation, tracking number, status timeline (demo, nothing is sent anywhere) */
(function(){
  const $=(s,r=document)=>r.querySelector(s);
  const en=()=>document.documentElement.lang==='en';
  const t=(b,e)=>en()?e:b;
  const bn=n=>String(n).replace(/\d/g,d=>'০১২৩৪৫৬৭৮৯'[d]);
  const num=n=>en()?String(n):bn(n);
  const show=(id,on)=>{const e=$(id);if(e)e.hidden=!on};
  function step(n){document.querySelectorAll('.steps li').forEach(li=>li.classList.toggle('on',+li.dataset.s<=n));}
  // counter
  const cd=$('#cd');
  const upd=()=>{$('#cc').textContent=num(cd.value.length)+'/'+num(1000)};
  cd.addEventListener('input',upd);
  // file
  $('#cf1').addEventListener('change',e=>{const f=e.target.files[0];$('#fn').textContent=f?f.name:t('ফাইল বেছে নিন','Choose a file')});
  // voice
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  $('#cmic').onclick=()=>{
    if(!SR){cd.focus();alert(t('ভয়েসের জন্য Chrome ব্যবহার করুন।','Voice needs Chrome.'));return}
    const r=new SR();r.lang=en()?'en-US':'bn-BD';const b=$('#cmic');b.classList.add('live');
    r.onresult=e=>{cd.value=(cd.value+' '+e.results[0][0].transcript).trim();upd()};r.onend=()=>b.classList.remove('live');r.start();
  };
  // submit
  $('#cf').addEventListener('submit',e=>{
    e.preventDefault();
    const type=$('input[name=ctype]:checked'),d=cd.value.trim(),nm=$('#cn').value.trim(),m=$('#cm').value.replace(/[০-৯]/g,c=>'০১২৩৪৫৬৭৮৯'.indexOf(c)).trim();
    const bad={type:!type,d:d.length<10,n:nm.length<2,m:!/^01\d{9}$/.test(m)};
    show('#e-type',bad.type);show('#e-d',bad.d);show('#e-n',bad.n);show('#e-m',bad.m);
    ['d','n','m'].forEach(k=>{const el={d:cd,n:$('#cn'),m:$('#cm')}[k];el.setAttribute('aria-invalid',bad[k])});
    const first=bad.type?$('.ctypes input'):bad.d?cd:bad.n?$('#cn'):bad.m?$('#cm'):null;
    if(first){first.focus();return}
    const no='PMO-2026-'+String(Math.floor(100000+Math.random()*899999));
    $('#tno').textContent=no;$('#tno').dataset.no=no;
    $('#cf').hidden=true;show('#ok',true);$('#ok').focus();step(2);
    try{sessionStorage.setItem('lastNo',no)}catch(_){}
    window.scrollTo({top:0,behavior:'smooth'});
  });
  $('#copy').onclick=async()=>{const no=$('#tno').dataset.no;try{await navigator.clipboard.writeText(no)}catch(_){}const s=$('#copy span');const o=s.textContent;s.textContent=t('কপি হয়েছে ✓','Copied ✓');setTimeout(()=>s.textContent=o,1600)};
  $('#again').onclick=()=>{$('#cf').reset();upd();$('#fn').textContent=t('ফাইল বেছে নিন','Choose a file');$('#cf').hidden=false;show('#ok',false);step(1)};
  $('#trk').onclick=()=>{$('#tn').value=$('#tno').dataset.no;$('#tf').requestSubmit();$('#trackcard').scrollIntoView({behavior:'smooth',block:'center'})};
  // tracking (demo)
  const STAGES=[['received','প্রাপ্তি স্বীকার','Received'],['review','যাচাই চলছে','Under review'],['office','দপ্তরের কাছে পাঠানো হয়েছে','Sent to the office'],['done','সমাধান ও উত্তর','Resolved and replied']];
  $('#tf').addEventListener('submit',e=>{
    e.preventDefault();const v=$('#tn').value.trim().toUpperCase();
    const ok=/^PMO-\d{4}-\d{6}$/.test(v);show('#e-t',!ok);$('#tn').setAttribute('aria-invalid',!ok);
    if(!ok){$('#tl').hidden=true;$('#tn').focus();return}
    const stage=1+(parseInt(v.slice(-1),10)%3); // demo: derived from the number
    $('#tl').innerHTML=STAGES.map((s,i)=>`<li class="${i<stage?'done':i===stage?'now':''}"><span class="d"><i data-lucide="${i<stage?'check':'clock'}"></i></span><div><b>${t(s[1],s[2])}</b><small>${i<=stage?num(20-3*(3-i))+' '+t('ডিসেম্বর ২০২৬','Dec 2026'):t('অপেক্ষমাণ','Pending')}</small></div></li>`).join('');
    $('#tl').hidden=false;if(window.lucide)lucide.createIcons();
    if(stage>=3)step(3);
  });
  const last=(()=>{try{return sessionStorage.getItem('lastNo')}catch(_){return null}})();if(last)$('#tn').value=last;
  new MutationObserver(()=>{upd()}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  upd();
})();
