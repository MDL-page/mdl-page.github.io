{
// ---- 구성원 / 장비: 여기를 고치세요 ----
const GRAD = [
 ['member-1.jpg','Makachi Nchekwube','Ph.D. student','Anthony’s research focuses on leveraging in-situ X-ray characterization to uncover the fundamental mechanisms governing microstructural evolution during processing. He likes night and early morning jogging.','makachi@knu.ac.kr'],
 ['member-2.jpg','Wonjun Cho (조원준)','Master’s student','His research focuses on investigating solidification mechanisms through in situ solidification experiments and quantitative analysis of 2D and 3D microstructure images. In his free time, he enjoys playing games and going to karaoke with friends.','wonjun@knu.ac.kr'],
 ['member-3.jpg','Woobin Cho (조우빈)','Master’s student','He is particularly interested in developing material characterization methods through image analysis. He aims to become an expert in data-driven materials research.','binjin@knu.ac.kr'],
 ['member-4.jpg','Woosol Choi (최우솔)','Integrated B.S.–M.S. program, fourth year','He aspires to learn how to leverage in situ X-ray analysis to uncover the hidden mechanisms of microstructural evolution.','thf6401@knu.ac.kr']];
const UNDER = [
 ['member-5.jpg','Jaeik Jung (정재익)','Third year','He is interested in controlling microstructural properties and improving performance through process condition control and data analysis. In his free time, he enjoys watching variety shows and going to karaoke.','jaeik1109@knu.ac.kr'],
 ['member-6.jpg','Minhyuk Lim (임민혁)','Fourth year, Nano & Advanced Materials Science and Engineering','His research focuses on quantitative microstructure descriptors and interpretable statistical models with uncertainty for predicting material properties and guiding experiments.','preudpreed@knu.ac.kr'],
 ['member-7.jpg','Minhyeok Lim (임민혁)','Third year','He is interested in designing and developing high-performance materials for practical applications through experiments and data analysis. In his free time, he enjoys watching baseball or walking with his dog.','mh812836@knu.ac.kr'],
 ['member-8.jpg','Dohyeon Park (박도현)','Third year','He is interested in understanding and analyzing the mechanisms that govern microstructural evolution. In his free time, he enjoys watching horror movies or playing table tennis.','pdh1787@knu.ac.kr'],
 ['member-9.jpg','Ahyeon Kwon (권아현)','Third year','She is interested in understanding how heat treatment and processing conditions influence the microstructural evolution and mechanical properties of metallic materials. In her free time, she enjoys watching TV dramas.','gah2523@knu.ac.kr'],
 ['member-10.jpg','Hobanwoo (호반우)','','','']];
const GEAR_E = [
 ['fac-6.jpg','Box furnace','For heating materials under controlled conditions: two high-temperature units for processes above 1200 °C and one general-purpose unit for routine heat treatments.'],
 ['fac-7.jpg','Tube furnace','Operates under vacuum or inert gas, suppressing the unwanted reactions that occur when specimens are exposed to air at high temperatures.'],
 ['fac-8.jpg','Grinding and polishing machine','For shaping specimens through grinding and for achieving a mirror finish.'],
 ['fac-9.jpg','Abrasive cutter','High-speed cutting of relatively large metal specimens.'],
 ['fac-10.jpg','Low speed precision cutter','Accurate, slow-speed cutting of relatively small metal specimens.'],
 ['fac-5.jpg','Ultrasonic cleaner','High-frequency sound waves in a liquid remove contaminants from small parts.']];
const GEAR_C = [
 ['fac-4.jpg','Personal workstation','One for every graduate student: at least an Intel Core i9-14900, 64 GB DDR5, NVIDIA GeForce RTX 5060 and 2 TB SSD. All students also receive a 5 TB external drive.'],
 ['fac-0.jpg','Thermo-Calc with TCAL10','Thermodynamic phase predictions and a wide range of property calculations, with the dedicated aluminum alloy database.'],
 ['fac-2.jpg','MATLAB','Used in our lab primarily for image analysis.'],
 ['fac-3.jpg','Python','Used in our lab primarily for image processing and data analysis.']];
// ----------------------------------------
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => '&#'+c.charCodeAt(0)+';');
const person = ([i,n,r,t,m]) => `<article><img src="img/${i}" alt="${esc(n)}" loading="lazy"><h3>${esc(n)}</h3>${r?`<small>${esc(r)}</small>`:''}${t?`<p>${esc(t)}</p>`:''}${m?`<a href="mailto:${m}">${m}</a>`:''}</article>`;
const gear = ([i,n,t]) => `<article><div class="g"><img src="img/${i}" alt="${esc(n)}" loading="lazy"></div><h3>${esc(n)}</h3><p>${esc(t)}</p></article>`;
$('grad').innerHTML = GRAD.map(person).join(''); $('under').innerHTML = UNDER.map(person).join('');
$('gearE').innerHTML = GEAR_E.map(gear).join(''); $('gearC').innerHTML = GEAR_C.map(gear).join('');

// 소식
$('newsList').innerHTML = NEWS.map(m => `<section class="month"><h2>${m.m}</h2><div>${m.items.map(it => `<article><p>${esc(it.t)}</p>${it.p.length?`<div class="pics">${it.p.map(p=>`<button type="button" aria-label="Enlarge photo"><img src="img/${p[0]}" width="${p[1]}" height="${p[2]}" alt="" loading="lazy"></button>`).join('')}</div>`:''}</article>`).join('')}</div></section>`).join('');
const latest = NEWS.flatMap(m => m.items.filter(i=>i.p.length).map(i=>({...i,m:m.m})));
// 홈에 보일 소식 3건: [소식 순서, 사진 순서]
$('homeNews').innerHTML = [[0,5],[2,0],[3,5]].map(([a,b]) => { const n=latest[a]; return `<a href="#news"><img src="img/${(n.p[b]||n.p[0])[0]}" alt="" loading="lazy"><small>${n.m}</small><p>${esc(n.t)}</p></a>`; }).join('');
const box = document.createElement('dialog'); box.id='box'; box.innerHTML='<img alt="Enlarged photo"><form method="dialog"><button>Close</button></form>'; document.body.append(box);
$('newsList').addEventListener('click', e => { const b=e.target.closest('button'); if(b){ box.firstChild.src=b.firstChild.src; box.showModal(); } });
box.addEventListener('click', e => { if(e.target===box) box.close(); });
box.addEventListener('submit', e => { e.preventDefault(); box.close(); });

// 논문
const years = [...new Set(PUBS.map(p=>p.y))];
$('yr').innerHTML = '<option value="">All</option>'+years.map(y=>`<option>${y}</option>`).join('');
const list = () => {
  const q=$('q').value.trim().toLowerCase(), y=$('yr').value;
  const hit=PUBS.filter(p=>(!y||p.y===y)&&(!q||(p.t+p.a+p.v+p.y).toLowerCase().includes(q)));
  $('count').textContent = hit.length+(hit.length===1?' article':' articles');
  $('pubs').innerHTML = years.map(yy=>{ const g=hit.filter(p=>p.y===yy); return g.length?`<section class="yr"><h2>${yy}</h2><ol>${g.map(p=>`<li><h3>${p.u?`<a href="${esc(p.u)}">${esc(p.t)}</a>`:esc(p.t)}</h3><p>${esc(p.a).replace(/I\. Han/g,'<b>I. Han</b>')}</p><p><em>${esc(p.v)}</em>${p.f?' · Featured in '+p.f.map(f=>`<a href="${esc(f[1])}">${f[0]}</a>`).join(' and '):''}</p></li>`).join('')}</ol></section>`:''; }).join('') || '<p>No articles match. Try a shorter search.</p>';
};
$('q').addEventListener('input',list); $('yr').addEventListener('change',list); list();

// 외부 링크는 새 탭으로 (구글 사이트 안에 삽입돼도 열리도록)
document.addEventListener('click',e=>{ const a=e.target.closest('a[href^="http"]'); if(a){ a.target='_blank'; a.rel='noopener'; } },true);

// 화면 전환
const views=[...document.querySelectorAll('.view')], top_=$('top'), nav=$('nav'), burger=$('burger');
const close=()=>{ nav.classList.remove('open'); burger.setAttribute('aria-expanded','false'); paint(); };
const route=()=>{
  const h=location.hash.slice(1)||'home', name=views.some(v=>v.dataset.view===h.split('-')[0])?h.split('-')[0]:'home';
  views.forEach(v=>v.hidden=v.dataset.view!==name);
  nav.querySelectorAll('a').forEach(a=>a.getAttribute('href')==='#'+name?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  const sub=h.includes('-')&&$(h); if(sub) sub.scrollIntoView(); else scrollTo(0,0);
  close(); dispatchEvent(new Event('resize'));
};
const grow=$('grow'), caps=[...document.querySelectorAll('.cap')], focus_=$('focus');
function paint(){
  const home=!views[0].hidden, fr=focus_.getBoundingClientRect();
  top_.classList.toggle('solid', nav.classList.contains('open') || (home ? fr.bottom<130 : scrollY>300));
  if(!home) return;
  const f=-fr.top/(fr.height-innerHeight); caps.forEach(c=>c.classList.toggle('on',f>=+c.dataset.from&&f<+c.dataset.to));
  const r=grow.getBoundingClientRect(); grow.style.setProperty('--p',Math.min(1,Math.max(0,-r.top/((r.height-innerHeight)*.7))));
}
burger.addEventListener('click',()=>{ const o=nav.classList.toggle('open'); burger.setAttribute('aria-expanded',o); paint(); });
nav.addEventListener('click',close); addEventListener('scroll',paint,{passive:true}); addEventListener('resize',paint); addEventListener('hashchange',route); route();
}
