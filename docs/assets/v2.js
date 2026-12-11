'use strict';
(() => {
  const root=document.documentElement, ar=root.lang==='ar';
  const t=(en,arabic)=>ar?arabic:en;
  const theme=document.querySelector('[data-theme-toggle]');
  const storageGet=(key)=>{try{return localStorage.getItem(key)}catch{return null}};
  const storageSet=(key,value)=>{try{localStorage.setItem(key,value)}catch{}};
  const media=matchMedia('(prefers-color-scheme: dark)');
  const applyTheme=(value)=>{root.dataset.theme=value;if(theme){theme.textContent=value==='dark'?t('Light','فاتح'):t('Dark','داكن');theme.setAttribute('aria-pressed',String(value==='dark'));}};
  applyTheme(storageGet('ng-theme')|| (media.matches?'dark':'light'));
  theme?.addEventListener('click',()=>{const next=root.dataset.theme==='dark'?'light':'dark';storageSet('ng-theme',next);applyTheme(next)});
  media.addEventListener?.('change',()=>{if(!storageGet('ng-theme'))applyTheme(media.matches?'dark':'light')});
  const menu=document.querySelector('.menu-btn'), nav=document.getElementById('navlinks');
  const closeMenu=()=>{nav?.classList.remove('open');menu?.setAttribute('aria-expanded','false');if(menu)menu.textContent=t('Menu','القائمة')};
  menu?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.textContent=open?t('Close','إغلاق'):t('Menu','القائمة')});
  nav?.addEventListener('click',e=>{if(e.target.closest('a'))closeMenu()});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){const open=nav?.classList.contains('open');closeMenu();if(open)menu?.focus()}});
  const year=document.getElementById('yr');if(year)year.textContent=new Date().getFullYear();
  const q=document.querySelector('#portfolio-search'), list=document.querySelector('#search-results');
  if(q&&list){const entries=[...list.querySelectorAll('li')];const status=document.getElementById('search-count');
    const update=()=>{const words=q.value.toLocaleLowerCase().trim().split(/\s+/).filter(Boolean);let count=0;entries.forEach(e=>{const href=e.querySelector('a')?.getAttribute('href');const keywords=[...document.querySelectorAll('[data-answer]')].filter(f=>f.getAttribute('href')===href).map(f=>f.dataset.answer).join(' ');const index=(e.textContent+' '+keywords).toLocaleLowerCase();e.hidden=!words.every(w=>index.includes(w));if(!e.hidden)count++});status.textContent=t(count+' matching entries',count+' نتائج مطابقة')};q.addEventListener('input',update);update();}
  document.querySelectorAll('[data-country]').forEach(input=>input.addEventListener('change',()=>{document.querySelectorAll('.v2-map circle').forEach(c=>c.classList.toggle('active',c.dataset.code===input.value));const o=document.querySelector('#country-result');o.textContent=input.options[input.selectedIndex].text+' — '+t('regional field delivery and support','دعم وتنفيذ ميداني إقليمي')}));
  document.querySelectorAll('[data-demo]').forEach(d=>{const slides=[...d.querySelectorAll('[data-step]')];const status=d.querySelector('[data-demo-status]');let i=0;const render=()=>{slides.forEach((s,j)=>s.hidden=i!==j);status.textContent=(i+1)+' / '+slides.length};d.querySelector('[data-next]').addEventListener('click',()=>{i=(i+1)%slides.length;render()});d.querySelector('[data-prev]').addEventListener('click',()=>{i=(i+slides.length-1)%slides.length;render()});render()});
  document.querySelectorAll('.v2-arch').forEach(arch=>{const buttons=[...arch.querySelectorAll('[data-arch-detail]')];buttons.forEach(btn=>btn.addEventListener('click',()=>{buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));arch.querySelector('output').textContent=btn.dataset.archDetail}))});
  const assistant=document.querySelector('#recruiter-form');
  if(assistant){const facts=[...document.querySelectorAll('[data-answer]')];assistant.addEventListener('submit',e=>{e.preventDefault();const words=assistant.querySelector("#recruiter-question").value.toLocaleLowerCase().match(/[\p{L}\p{N}]+/gu)||[];const ranked=facts.map(f=>({f,score:words.filter(w=>w.length>2&&f.dataset.answer.toLocaleLowerCase().includes(w)).length})).sort((a,b)=>b.score-a.score);const out=document.getElementById('assistant-answer');out.replaceChildren();const hits=ranked.filter(x=>x.score>0).slice(0,2);if(!hits.length){out.textContent=t('I do not have a documented answer. Try RAN, training, PMP, apps, or cloud, or contact Nour.','لا توجد إجابة موثقة. جرّب الاتصالات أو التدريب أو التطبيقات أو السحابة، أو تواصل مع نور.');return;}hits.forEach(({f})=>{const p=document.createElement('p');p.textContent=f.textContent;out.append(p);const a=document.createElement('a');a.href=f.getAttribute('href');a.textContent=t('Read source','اقرأ المصدر');out.append(a)})})}
  const contact=document.querySelector('#contact-form');
  contact?.addEventListener('submit',e=>{e.preventDefault();const f=new FormData(contact);const subject=String(f.get('subject')).replace(/[\r\n]/g,' ').slice(0,120);const body=t('Name: ','الاسم: ')+f.get('name')+'\n'+t('Email: ','البريد: ')+f.get('email')+'\n\n'+f.get('message');document.getElementById('contact-status').textContent=t('Opening your email client. Please review and send the draft yourself.','سيُفتح برنامج البريد؛ راجع الرسالة وأرسلها بنفسك.');location.href='mailto:nour0gad@gmail.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body)});
  // Optional, strictly local analytics: no cookies, transmissions, IPs, or persistent identifiers.
  const analytics=document.querySelector('#analytics-opt');
  if(analytics){const output=document.querySelector('#analytics-status');const show=()=>{try{if(sessionStorage.getItem('ng-analytics')==='yes'){const count=Number(sessionStorage.getItem('ng-views')||0)+1;sessionStorage.setItem('ng-views',String(count));analytics.checked=true;output.textContent=t('Page views in this tab: ','مشاهدات الصفحات في هذه الجلسة: ')+count}else output.textContent=t('Local analytics disabled.','الإحصاءات المحلية معطلة.')}catch{output.textContent=t('Session storage is unavailable.','التخزين المؤقت غير متاح.')}};analytics.addEventListener('change',()=>{try{if(analytics.checked){sessionStorage.setItem('ng-analytics','yes');show()}else{sessionStorage.removeItem('ng-analytics');sessionStorage.removeItem('ng-views');show()}}catch{analytics.checked=false}});show()}
  else {try{if(sessionStorage.getItem('ng-analytics')==='yes')sessionStorage.setItem('ng-views',String(Number(sessionStorage.getItem('ng-views')||0)+1))}catch{}}
})();


(() => {
  const map=document.querySelector('[data-v21-map]');
  if(!map)return;
  const buttons=[...map.querySelectorAll('[data-country-code]')];
  const markers=[...map.querySelectorAll('[data-map-code]')];
  const result=map.querySelector('[data-map-result]');
  function select(button){
    const code=button.dataset.countryCode;
    buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
    markers.forEach(m=>m.classList.toggle('active',m.dataset.mapCode===code));
    result.textContent=button.textContent.trim()+' — part of Nour’s regional on-site and remote field delivery footprint.';
  }
  buttons.forEach(b=>b.addEventListener('click',()=>select(b)));
  select(buttons[0]);
})();

// Field-to-future: intentional interaction and optional motion, no external dependencies.
(() => {
  const loop=document.querySelector('[data-field-loop]');
  if(!loop)return;
  const stages=[
    ['01 / OBSERVE','Start with the reality on site.','Real installation, integration and commissioning work reveals where teams lose time, face ambiguity or repeat mistakes. That is where useful innovation begins.','#experience','Explore field experience'],
    ['02 / BUILD','Turn repeated work into reliable tools.','MOP generation, RBS scripts, dashboards and AI-assisted photo QA are examples of moving from manual friction to repeatable, practical engineering solutions.','#tools','Explore automation tools'],
    ['03 / ENABLE','Make expertise transferable.','Technical mentoring, training and certification give engineers the confidence to apply knowledge, improve quality and deliver more consistently.','#impact','Explore delivery impact'],
    ['04 / SHARE','Create a culture of shared knowledge.','Field Fix Book is one example of making lessons accessible beyond the individual engineer. The goal is a community that learns from real experience and improves together.','#tools','Explore shared tools']
  ];
  const buttons=[...loop.querySelectorAll('[data-loop-stage]')];
  buttons.forEach(button=>button.addEventListener('click',()=>{
    const stage=stages[Number(button.dataset.loopStage)];
    if(!stage)return;
    buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
    loop.querySelector('[data-loop-label]').textContent=stage[0];
    loop.querySelector('[data-loop-title]').textContent=stage[1];
    loop.querySelector('[data-loop-copy]').textContent=stage[2];
    const link=loop.querySelector('[data-loop-link]');
    link.href=stage[3];link.textContent=stage[4]+' ↗';
  }));
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  if(!motion.matches){
    const progress=document.createElement('div');progress.className='v22-progress';progress.setAttribute('aria-hidden','true');document.body.append(progress);
    let queued=false;
    const update=()=>{queued=false;const max=document.documentElement.scrollHeight-innerHeight;progress.style.transform='scaleX('+Math.max(0,Math.min(1,max>0?scrollY/max:0))+')'};
    addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(update)}},{passive:true});update();
    if('IntersectionObserver' in window){
      const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('v22-enter');observer.unobserve(entry.target)}}),{threshold:.12});
      document.querySelectorAll('#impact .v2-card,#tracks .v2-card,#products article,.v22-community,.v21-services .v2-card').forEach(el=>observer.observe(el));
    }
  }
})();

(()=>{
  if(matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in window))return;
  const sel='.section-head,.job,.tool,.rec-carousel,.rec-feature,.awards,.country-panel,.about-text,.comp-card,.cert-list,.v21-map-shell,.contact-card,#software .devops-cta';
  const els=[...document.querySelectorAll(sel)];
  els.forEach((el,i)=>{el.classList.add('v3-pre');el.style.transitionDelay=((i%4)*70)+'ms'});
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('v3-in');io.unobserve(e.target)}}),{threshold:.1,rootMargin:'0px 0px -40px 0px'});
  els.forEach(el=>io.observe(el));
  const nums=[...document.querySelectorAll('#impact .v2-number,.hl b')];
  const run=el=>{const t=el.textContent.trim();const m=t.match(/^(\d+)(.*)$/);if(!m)return;const end=+m[1],suf=m[2];const t0=performance.now(),d=1100;
    const step=now=>{const k=Math.min(1,(now-t0)/d);const v=Math.round(end*(1-Math.pow(1-k,3)));el.textContent=v+suf;if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)};
  const io2=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){run(e.target);io2.unobserve(e.target)}}),{threshold:.6});
  nums.forEach(el=>io2.observe(el));
})();

(()=>{
  document.querySelectorAll('[data-carousel]').forEach(root=>{
    const track=root.querySelector('.rec-track'); const cards=[...track.children]; const dots=root.querySelector('.rec-dots');
    cards.forEach((c,i)=>{const d=document.createElement('span');d.className='rec-dot';dots.appendChild(d)});
    const step=()=>cards[0].getBoundingClientRect().width+parseFloat(getComputedStyle(track).columnGap||getComputedStyle(track).gap||0);
    const idx=()=>Math.round(track.scrollLeft/step());
    const atEnd=()=>track.scrollLeft+track.clientWidth>=track.scrollWidth-4;
    const go=dir=>{ if(dir>0&&atEnd()) track.scrollTo({left:0,behavior:'smooth'}); else if(dir<0&&track.scrollLeft<=2) track.scrollTo({left:track.scrollWidth,behavior:'smooth'}); else track.scrollBy({left:dir*step(),behavior:'smooth'}); };
    const mark=()=>{const k=idx();[...dots.children].forEach((d,i)=>d.classList.toggle('on',i===k))};
    track.addEventListener('scroll',()=>requestAnimationFrame(mark),{passive:true}); mark();
    root.querySelectorAll('.rec-btn').forEach(b=>b.addEventListener('click',()=>{go(+b.dataset.dir);pause(8000)}));
    track.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){go(1);e.preventDefault()} if(e.key==='ArrowLeft'){go(-1);e.preventDefault()}});
    if(matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let hold=0,hover=false; const pause=ms=>{hold=Date.now()+ms};
    root.addEventListener('mouseenter',()=>hover=true); root.addEventListener('mouseleave',()=>hover=false);
    root.addEventListener('focusin',()=>pause(10000)); track.addEventListener('touchstart',()=>pause(8000),{passive:true});
    let visible=false; new IntersectionObserver(es=>es.forEach(e=>visible=e.isIntersecting),{threshold:.3}).observe(root);
    setInterval(()=>{ if(visible&&!hover&&Date.now()>hold&&!document.hidden) go(1); },4500);
  });
})();
