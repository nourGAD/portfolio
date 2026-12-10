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
