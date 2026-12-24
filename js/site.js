/* 화면을 그리는 코드입니다. 내용을 고칠 때는 이 파일이 아니라 js/data.js 를 여세요.
   순서: 구성원·장비 → 소식 → 논문 → 외부 링크 → 화면 전환과 스크롤
   data-item 은 수정용 페이지(edit.html)가 어떤 항목인지 알아보는 표시입니다. */
{
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => '&#'+c.charCodeAt(0)+';');
// 첨자: _3 또는 _{..} 는 아래, ^{..} 는 위
const sub = s => esc(s).replace(/_\{([^{}]+)\}|_(\d+(?:\.\d+)?)/g,(m,a,b)=>'<sub>'+(a||b)+'</sub>').replace(/\^\{([^{}]+)\}/g,'<sup>$1</sup>');
const plain = s => s.replace(/[_^]\{([^{}]+)\}|_(?=\d)/g,'$1');
const pic = n => (window.PREVIEW && PREVIEW[n]) || 'img/'+n;   // PREVIEW 는 수정용 페이지에서만 씁니다
// 구성원, 장비
const person = key => ({photo:i,name:n,role:r,text:t,email:m},k) => `<article data-item="${key}.${k}"><img src="${pic(i)}" alt="${esc(n)}" loading="lazy"><h3>${esc(n)}</h3>${r?`<small>${esc(r)}</small>`:''}${t?`<p>${sub(t)}</p>`:''}${m?`<a href="mailto:${m}">${m}</a>`:''}</article>`;
const gear = key => ({photo:i,name:n,text:t},k) => `<article data-item="${key}.${k}"><div class="g"><img src="${pic(i)}" alt="${esc(n)}" loading="lazy"></div><h3>${sub(n)}</h3><p>${sub(t)}</p></article>`;
const drawPeople = () => {
  $('grad').innerHTML = GRADUATES.map(person('GRADUATES')).join(''); $('under').innerHTML = UNDERGRADUATES.map(person('UNDERGRADUATES')).join('');
  $('gearE').innerHTML = FACILITIES_EXPERIMENTAL.map(gear('FACILITIES_EXPERIMENTAL')).join(''); $('gearC').innerHTML = FACILITIES_COMPUTATIONAL.map(gear('FACILITIES_COMPUTATIONAL')).join('');
  $('alumni').innerHTML = ALUMNI.map((t,k)=>`<li data-item="ALUMNI.${k}">${esc(t)}</li>`).join('');
  $('updated').textContent = 'Last updated '+SITE_UPDATED;
};

// 소식
const drawNews = () => {
$('newsList').innerHTML = NEWS.map((m,a) => `<section class="month"><h2>${m.month}</h2><div>${m.items.map((it,b) => `<article data-item="NEWS.${a}.${b}"><p>${sub(it.text)}</p>${it.photos.length?`<div class="pics">${it.photos.map(p=>`<button type="button" aria-label="Enlarge photo"><img src="${pic(p)}" alt="" loading="lazy"></button>`).join('')}</div>`:''}</article>`).join('')}</div></section>`).join('');
// 홈의 Latest news: data.js 에서 home 이 붙은 소식을 위에서부터 3개
const latest = NEWS.flatMap((m,a) => m.items.map((i,b)=>({...i,month:m.month,key:a+'.'+b})).filter(i=>i.home)).slice(0,3);
$('homeNews').innerHTML = latest.map(n => `<a href="#news" data-item="NEWS.${n.key}"><img src="${pic(n.home)}" alt="" loading="lazy"><small>${n.month}</small><p>${sub(n.text)}</p></a>`).join('');
};
const box = document.createElement('dialog'); box.id='box'; box.innerHTML='<img alt="Enlarged photo"><form method="dialog"><button>Close</button></form>'; document.body.append(box);
$('newsList').addEventListener('click', e => { const b=e.target.closest('button'); if(b){ box.firstChild.src=b.firstChild.src; box.showModal(); } });
box.addEventListener('click', e => { if(e.target===box) box.close(); });
box.addEventListener('submit', e => { e.preventDefault(); box.close(); });

// 논문
let years = [];
const bold = s => BOLD_AUTHORS.reduce((t,n)=>t.replace(new RegExp(n.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?![\\w-])','g'),'<b>$&</b>'),s);   // 굵게 할 이름은 data.js 의 BOLD_AUTHORS
const drawYears = () => {
  const now=$('yr').value; years=[...new Set(PUBS.map(p=>p.year))];
  $('yr').innerHTML = '<option value="">All</option>'+years.map(y=>`<option>${esc(y)}</option>`).join(''); $('yr').value=years.includes(now)?now:'';
};
const list = () => {
  const q=$('q').value.trim().toLowerCase(), y=$('yr').value;
  const hit=PUBS.filter(p=>(!y||p.year===y)&&(!q||plain(p.title+' '+p.authors+' '+p.journal+' '+p.year).toLowerCase().includes(q)));
  $('count').textContent = hit.length+(hit.length===1?' article':' articles');
  $('pubs').innerHTML = years.map(yy=>{ const g=hit.filter(p=>p.year===yy); return g.length?`<section class="yr"><h2>${yy}</h2><ol>${g.map(p=>`<li data-item="PUBS.${PUBS.indexOf(p)}"><h3>${p.link?`<a href="${esc(p.link)}">${sub(p.title)}</a>`:sub(p.title)}</h3><p>${bold(esc(p.authors))}</p>${p.journal||p.featured?`<p><em>${esc(p.journal)}</em>${p.featured?' · Featured in '+p.featured.map(f=>`<a href="${esc(f[1])}">${f[0]}</a>`).join(' and '):''}</p>`:''}</li>`).join('')}</ol></section>`:''; }).join('') || '<p>No articles match. Try a shorter search.</p>';
};
$('q').addEventListener('input',list); $('yr').addEventListener('change',list);
window.drawAll = () => { drawPeople(); drawNews(); drawYears(); list(); };
drawAll();

// 외부 링크는 새 탭으로 (구글 사이트 안에 삽입돼도 열리도록)
document.addEventListener('click',e=>{ const a=e.target.closest('a[href^="http"]'); if(a){ a.target='_blank'; a.rel='noopener'; } },true);

// 화면 전환
const views=[...document.querySelectorAll('.view')], top_=$('top'), nav=$('nav'), burger=$('burger');
const close=()=>{ nav.classList.remove('open'); burger.setAttribute('aria-expanded','false'); paint(); };
const route=()=>{
  const h=location.hash.slice(1)||'home', name=views.some(v=>v.dataset.view===h.split('-')[0])?h.split('-')[0]:'home';
  views.forEach(v=>v.hidden=v.dataset.view!==name);
  nav.querySelectorAll('a').forEach(a=>a.getAttribute('href')==='#'+name?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  const sub=h.includes('-')&&$(h); // scrollIntoView 는 바깥 구글 사이트까지 끌어내려 상단 메뉴를 가리므로 이 페이지 안에서만 움직인다
  scrollTo(0, sub ? sub.getBoundingClientRect().top+scrollY-top_.offsetHeight : 0);
  close(); dispatchEvent(new Event('resize'));
};
const grow=$('grow'), caps=[...document.querySelectorAll('.cap')], focus_=$('focus');
const bars=[...grow.querySelectorAll('.pic i')], dim=grow.querySelector('.dim'), over=grow.querySelector('.over'), credit=grow.querySelector('.credit'); let lastP=-1, queued=false;
const soon=()=>{ if(!queued){ queued=true; requestAnimationFrame(()=>{ queued=false; paint(); }); } };   // 한 프레임에 한 번만
function paint(){
  const home=!views[0].hidden, fr=focus_.getBoundingClientRect();
  top_.classList.toggle('solid', nav.classList.contains('open') || (home ? fr.bottom<130 : scrollY>300));
  if(!home) return;
  const f=Math.min(1,-fr.top/(fr.height-innerHeight)); caps.forEach(c=>c.classList.toggle('on',f>=+c.dataset.from&&f<+c.dataset.to));
  // 사진이 커지는 구간: 배치를 다시 계산하지 않는 transform 과 opacity 만 바꾼다
  const r=grow.getBoundingClientRect(), p=Math.min(1,Math.max(0,-r.top/((r.height-innerHeight)*.7)));
  if(p===lastP) return; lastP=p;
  bars.forEach((b,i)=>b.style.transform=i<2?`scaleX(${1-p})`:`scaleY(${1-p})`);
  credit.style.transform=`translate(${(p-1)*5}vw,${(p-1)*9}vh)`; dim.style.opacity=p*.76; over.style.opacity=Math.max(0,p*2.4-1.4);
}
burger.addEventListener('click',()=>{ const o=nav.classList.toggle('open'); burger.setAttribute('aria-expanded',o); paint(); });
nav.addEventListener('click',close); addEventListener('scroll',soon,{passive:true}); addEventListener('resize',paint); addEventListener('hashchange',route); route();
// 메뉴와 사진 링크: 브라우저의 기본 이동도 바깥 페이지를 움직일 수 있어 직접 처리한다
document.addEventListener('click',e=>{
  const a=e.target.closest('a[href^="#"]:not(.skip)'); if(!a||e.defaultPrevented||e.button||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey) return;
  e.preventDefault(); const old=location.href, to=a.getAttribute('href');
  if(to===location.hash) return route();
  history.pushState(null,'',to); dispatchEvent(new HashChangeEvent('hashchange',{oldURL:old,newURL:location.href}));
});
}

// 새 버전 확인: 브라우저가 저장해 둔 옛 사본으로 열렸으면 한 번 새로고침 (수정한 내용이 바로 보이도록)
if(location.hostname==='mdl-page.github.io' && !/[?&]edit=/.test(location.search)) (async()=>{
  try{
    if(Date.now()-(+sessionStorage.getItem('mdl-fresh')||0)<60000) return;
    const page=fetch(location.pathname+location.search,{cache:'no-cache'}).then(r=>r.ok&&Date.parse(r.headers.get('last-modified'))-Date.parse(document.lastModified)>1500);
    const files=['js/data.js','js/site.js','js/stats.js','js/hero.js','css/site.css'].map(async u=>{
      const old=await (await fetch(u,{cache:'force-cache'})).text(), r=await fetch(u,{cache:'no-cache'});
      return r.ok && old!==await r.text();
    });
    if((await Promise.all([page,...files])).some(Boolean) && scrollY<200){ sessionStorage.setItem('mdl-fresh',Date.now()); location.reload(); }
  }catch{}
})();
