/* 수정용 페이지. 홈페이지를 그대로 불러와 고치고, 결과를 zip 하나로 저장합니다.
   이 페이지는 실제 홈페이지를 바꾸지 않습니다. zip 안의 index.html, js/data.js, img/ 를 저장소에 올려야 반영됩니다. */
{
const $=id=>document.getElementById(id), frame=$('site'), panel=$('panel');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const LISTS={NEWS:'소식',PUBS:'논문',GRADUATES:'대학원생',UNDERGRADUATES:'학부생',ALUMNI:'졸업생',FACILITIES_EXPERIMENTAL:'실험 장비',FACILITIES_COMPUTATIONAL:'계산 장비',BOLD_AUTHORS:'굵게 표시할 저자'};
const ON={home:['NEWS'],publications:['PUBS','BOLD_AUTHORS'],members:['GRADUATES','UNDERGRADUATES','ALUMNI'],news:['NEWS'],facilities:['FACILITIES_EXPERIMENTAL','FACILITIES_COMPUTATIONAL'],research:[],contact:[]};
const BLANK={NEWS:()=>({text:'New post',photos:[]}),PUBS:()=>({year:'In press',title:'New article title',authors:'I. Han',journal:'Journal name',link:''}),
  GRADUATES:()=>({photo:'member-10.jpg',name:'New member',role:'Master’s student',text:'',email:''}),UNDERGRADUATES:()=>({photo:'member-10.jpg',name:'New member',role:'Third year',text:'',email:''}),
  ALUMNI:()=>'Name, Undergraduate Researcher',BOLD_AUTHORS:()=>'A. Name',FACILITIES_EXPERIMENTAL:()=>({photo:'fac-6.jpg',name:'New equipment',text:''}),FACILITIES_COMPUTATIONAL:()=>({photo:'fac-4.jpg',name:'New equipment',text:''})};
const FIELD={year:['구분','Under review, In press 또는 연도'],title:['제목','첨자는 Mg_3Bi_2, Fe^{3+} 처럼'],authors:['저자'],journal:['저널, 권, 쪽'],link:['링크','없으면 비워 두세요'],name:['이름'],role:['과정 또는 학년'],text:['내용','첨자는 Mg_3Bi_2, Fe^{3+} 처럼'],email:['이메일']};
let W,D,srcHtml,srcData,base,S,slots=[],files={},hist=[],sel=null,typing=null,timer;

/* ---------- 상태: data(목록), slot(고정 문구·사진·링크), memo ---------- */
const clone=o=>JSON.parse(JSON.stringify(o));
const mark=()=>{ hist.push(JSON.stringify(S)); if(hist.length>80) hist.shift(); };
const at=k=>{ const [l,a,b]=k.split('.'); return l==='NEWS'?S.data.NEWS[a]?.items[b]:S.data[l][a]; };
const say=t=>{ $('toast').textContent=t; $('toast').className='on'; clearTimeout(say.t); say.t=setTimeout(()=>$('toast').className='',3200); };
const url=n=>W.PREVIEW[n]||'img/'+n;

/* ---------- 고정 문구 찾기: 원본 html 에서의 위치까지 기억해 그 자리만 바꿉니다 ---------- */
const DYN='header,script,style,dialog,svg,#homeNews,#pubs,#grad,#under,#alumni,#newsList,#gearE,#gearC,#yr,#count,#updated,#stats,.tools,.skip';
const AUTO=/<!--auto:(\w+)-->[\s\S]*?<!--\/auto-->/g;
function scan(doc){
  const out=[], walk=e=>{
    if(e.matches(DYN)) return;
    const href=e.getAttribute('href'), src=e.getAttribute('src'), st=e.getAttribute('style');
    if(href&&/^(http|mailto|tel)/.test(href)) out.push({kind:'link',el:e,v:href});
    if(src&&src.startsWith('img/')) out.push({kind:'pic',el:e,v:src.slice(4)});
    const m=st&&st.match(/url\(\.\.\/img\/([^)]+)\)/); if(m) out.push({kind:'pic',bg:1,el:e,v:m[1]});
    const kids=[...e.children];
    if(e.textContent.trim()&&kids.every(c=>/^(B|BR|SUB|SUP)$/.test(c.tagName))&&[...e.childNodes].some(n=>n.nodeType===3&&n.data.trim())) out.push({kind:'text',el:e,v:e.innerHTML});
    else kids.forEach(walk);
  };
  [...doc.querySelector('main').children,doc.querySelector('footer')].forEach(walk); return out;
}
function locate(list){
  const text=srcHtml.replace(AUTO,m=>' '.repeat(m.length)); let cur=text.indexOf('<main>');
  for(const s of list){
    // 링크와 사진은 태그 안에, 글은 태그 뒤에 있으므로 문서 순서대로 앞에서부터 찾습니다
    const key=s.kind==='text'?'>'+s.v+'<':s.kind==='link'?'href="'+s.v+'"':s.bg?'url(../img/'+s.v+')':'src="img/'+s.v+'"';
    const skip=s.kind==='text'?1:s.kind==='link'?6:s.bg?11:9;
    let i=text.indexOf(key,s.kind==='text'?Math.max(cur-1,0):cur);
    if(i<0){ s.lost=1; continue; }
    s.start=i+skip; s.end=s.start+s.v.length; if(s.kind==='text') cur=s.end;
  }
}
function clean(e){
  const go=n=>n.nodeType===3?n.data.replace(/\u00a0/g,' ').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'):n.nodeType!==1?'':n.tagName==='BR'?'<br>':/^SU[BP]$/.test(n.tagName)?'<'+n.tagName.toLowerCase()+'>'+n.textContent.replace(/[&<>]/g,'')+'</'+n.tagName.toLowerCase()+'>':/^(B|STRONG)$/.test(n.tagName)?'<b>'+[...n.childNodes].map(go).join('')+'</b>':(/^(DIV|P)$/.test(n.tagName)?'<br>':'')+[...n.childNodes].map(go).join('');
  return [...e.childNodes].map(go).join('').replace(/^(<br>)+|(<br>)+$/g,'');
}
const show=(s,v)=>{ if(s.kind==='text'){ if(s.el.innerHTML!==v) s.el.innerHTML=v; } else if(s.kind==='link') s.el.setAttribute('href',v); else if(s.bg) s.el.style.setProperty('--i','url("'+new URL(url(v),location.href)+'")'); else s.el.src=url(v); };
const val=i=>S.slot[i]??slots[i].v;
const setSlot=(i,v)=>{ if(v===slots[i].v) delete S.slot[i]; else S.slot[i]=v; };

/* ---------- 화면 갱신 ---------- */
function draw(){
  for(const k in LISTS) W[k]=S.data[k];
  const y=W.scrollY; W.drawAll(); slots.forEach((s,i)=>show(s,val(i))); W.scrollTo(0,y); mode(); status();
}
function mode(){ D.querySelectorAll('[data-item]').forEach(e=>{ e.classList.toggle('e-sel',e.dataset.item===sel); }); }
function diff(){
  const out=[], label=(l,x)=>typeof x==='string'?x:(x.month?x.month+' / ':'')+(x.title||x.name||x.text||'').slice(0,90);
  const flat=(d,l)=>l==='NEWS'?d.NEWS.flatMap(m=>m.items.map(i=>({month:m.month,...i}))):d[l];
  for(const l in LISTS){
    const a=flat(base,l).map(x=>JSON.stringify(x)), b=flat(S.data,l).map(x=>JSON.stringify(x));
    const gone=a.filter(x=>!b.includes(x)), made=b.filter(x=>!a.includes(x));
    if(!gone.length&&!made.length&&a.join()!==b.join()) out.push(`[${LISTS[l]}] 순서 변경`);
    made.forEach(x=>out.push(`[${LISTS[l]}] 넣거나 고침: ${label(l,JSON.parse(x))}`));
    if(gone.length>made.length||!made.length) gone.forEach(x=>out.push(`[${LISTS[l]}] 이전 내용 빠짐: ${label(l,JSON.parse(x))}`));
  }
  for(const i in S.slot) out.push(`[${slots[i].page} 페이지 ${ {text:'문구',pic:'사진',link:'링크'}[slots[i].kind]}] ${slots[i].v.slice(0,80)}  →  ${S.slot[i].slice(0,200)}`);
  if(S.memo.trim()) out.push('[메모] '+S.memo.trim());
  return out;
}
function status(){
  const n=diff().length; $('state').textContent=n?`바뀐 곳 ${n}건`:'바뀐 곳 없음'; $('save').disabled=$('reset').disabled=!n; $('undo').disabled=!hist.length;
  clearTimeout(timer); timer=setTimeout(()=>n?put({S,files,stamp:srcHtml.length+':'+srcData.length}):put(null),500);
}

/* ---------- 임시 저장 (이 브라우저 안) ---------- */
const db=()=>new Promise((ok,no)=>{ const r=indexedDB.open('mdl-edit',1); r.onupgradeneeded=()=>r.result.createObjectStore('d'); r.onsuccess=()=>ok(r.result); r.onerror=no; });
const put=async v=>{ try{ (await db()).transaction('d','readwrite').objectStore('d').put(v,'draft'); }catch{} };
const get=async()=>{ try{ const d=await db(); return await new Promise(ok=>{ const r=d.transaction('d').objectStore('d').get('draft'); r.onsuccess=()=>ok(r.result); r.onerror=()=>ok(null); }); }catch{ return null; } };

/* ---------- 사진 ---------- */
async function addFile(f,prefix){
  let bmp; try{ bmp=await createImageBitmap(f,{imageOrientation:'from-image'}); }catch{ say(`${f.name}: 열 수 없는 사진입니다. JPG 나 PNG 로 바꿔 주세요.`); return null; }
  const k=Math.min(1,1600/Math.max(bmp.width,bmp.height)), c=document.createElement('canvas'); c.width=Math.round(bmp.width*k); c.height=Math.round(bmp.height*k);
  const g=c.getContext('2d'); g.fillStyle='#fff'; g.fillRect(0,0,c.width,c.height); g.drawImage(bmp,0,0,c.width,c.height);
  const blob=await new Promise(r=>c.toBlob(r,'image/jpeg',.86)), d=new Date(), p=n=>String(n).padStart(2,'0');
  const day=`${prefix}-${d.getFullYear()}${p(d.getMonth()+1)}${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}${p(d.getSeconds())}`; let n=1; while(files[`${day}-${n}.jpg`]) n++;
  const name=`${day}-${n}.jpg`; files[name]=blob; W.PREVIEW[name]=URL.createObjectURL(blob); return name;
}
const dropBox=(id,multi,t)=>`<label class="drop" id="${id}">${t}<input type="file" accept="image/*" ${multi?'multiple':''}></label>`;
function wireDrop(id,fn){
  const b=$(id), take=l=>{ const a=[...l].filter(f=>f.type.startsWith('image/')||/\.(jpe?g|png|webp|heic)$/i.test(f.name)); if(a.length) fn(a); };
  b.querySelector('input').onchange=e=>take(e.target.files);
  b.ondragover=e=>{ e.preventDefault(); b.classList.add('over'); }; b.ondragleave=()=>b.classList.remove('over'); b.ondrop=e=>{ e.preventDefault(); b.classList.remove('over'); take(e.dataTransfer.files); };
}

/* ---------- 오른쪽 패널 ---------- */
const page=()=>{ const n=(W.location.hash.slice(1)||'home').split('-')[0]; return ON[n]?n:'home'; };
function home(){
  sel=null; mode(); const p=page(); $('page').value=p;
  const rows=l=>l==='NEWS'?S.data.NEWS.flatMap((m,a)=>m.items.map((x,b)=>[`NEWS.${a}.${b}`,m.month.replace(/(\w{3})\w* /,'$1 ')+' · '+x.text])):S.data[l].map((x,i)=>[l+'.'+i,typeof x==='string'?x:x.title||x.name]);
  panel.innerHTML=`<h2>이렇게 고칩니다</h2><p>왼쪽 화면에서 <b>글자를 누르면</b> 바로 고칠 수 있고, <b>사진을 누르면</b> 다른 사진으로 바꿀 수 있습니다. 다 고치면 오른쪽 위의 <b>파일로 저장</b>을 누르고, 나온 zip 파일을 클로드에게 주세요.</p>
  ${ON[p].map(l=>{ const r=rows(l), n=l==='NEWS'?8:l==='PUBS'?8:99; return `<h3>${LISTS[l]}</h3><div class="row" style="margin:0 0 8px"><button data-add="${l}">+ ${LISTS[l]} 추가</button></div><ul class="list">${r.slice(0,n).map(([k,t])=>`<li><button data-open="${k}">${esc(t)}</button></li>`).join('')}</ul>${r.length>n?`<p class="s">나머지 ${r.length-n}건은 왼쪽 화면에서 눌러 고치세요.</p>`:''}`; }).join('')}
  <h3>클로드에게 남길 메모</h3><p class="s">이 화면에서 못 하는 일(새 구역 추가, 색 바꾸기 등)을 적으면 파일에 함께 담깁니다.</p><textarea id="memo" rows="4">${esc(S.memo)}</textarea>`;
  $('memo').onfocus=mark; $('memo').oninput=e=>{ S.memo=e.target.value; status(); };
}
function form(k){
  const [l]=k.split('.'), x=at(k); if(x===undefined) return home(); sel=k; mode();
  const str=typeof x==='string', month=l==='NEWS'?S.data.NEWS[k.split('.')[1]].month:null;
  const people=['GRADUATES','UNDERGRADUATES'], move=people.includes(l)?[...people,'ALUMNI']:l.startsWith('FAC')?['FACILITIES_EXPERIMENTAL','FACILITIES_COMPUTATIONAL']:null;
  let h=`<div class="row" style="margin-top:0"><button id="back">← 목록</button></div><h2>${LISTS[l]} 고치기</h2>`;
  if(month!==null) h+=`<label for="f-month">달 <small>예: January 2027</small></label><input id="f-month" value="${esc(month)}" list="months"><datalist id="months">${S.data.NEWS.map(m=>`<option>${esc(m.month)}</option>`).join('')}</datalist>`;
  if(str) h+=`<label for="f-str">내용</label><input id="f-str" value="${esc(x)}">`;
  else for(const f in FIELD) if(f in x) h+=`<label for="f-${f}">${FIELD[f][0]} ${FIELD[f][1]?`<small>${FIELD[f][1]}</small>`:''}</label>`+(/^(text|title|authors)$/.test(f)?`<textarea id="f-${f}" rows="${f==='text'?6:3}">${esc(x[f])}</textarea>`:`<input id="f-${f}" value="${esc(x[f])}">`);
  if(move) h+=`<label for="f-move">소속 목록</label><select id="f-move">${move.map(m=>`<option value="${m}" ${m===l?'selected':''}>${LISTS[m]}</option>`).join('')}</select>`;
  if(x.photos) h+=`<label>사진 <small>${x.photos.length}장</small></label><div class="pics">${x.photos.map((p,i)=>`<figure><img src="${esc(url(p))}" alt=""><div><button data-left="${i}" title="앞으로" aria-label="앞으로">←</button><button data-star="${i}" class="${x.home===p?'on':''}" title="홈 화면에 이 사진으로 표시">홈</button><button data-rm="${i}" title="빼기" aria-label="빼기">✕</button></div></figure>`).join('')}</div>${dropBox('drop',1,'사진을 끌어다 놓거나 눌러서 고르세요 (여러 장 가능)')}<p class="s" style="margin-top:8px"><b>홈</b>을 켜면 첫 화면 Latest news 에 나옵니다. 최근 것 3개만 보입니다.</p>`;
  if(x.photo!==undefined) h+=`<label>사진</label><img src="${esc(url(x.photo))}" alt="" style="max-width:150px;display:block;border:1px solid var(--line)">${dropBox('drop',0,'새 사진을 끌어다 놓거나 눌러서 고르세요')}`;
  h+=`<div class="row" style="margin-top:22px"><button id="up">위로</button><button id="down">아래로</button><button id="rm" class="del">이 항목 삭제</button></div>`;
  panel.innerHTML=h; panel.scrollTop=0;
  $('back').onclick=home;
  panel.querySelectorAll('input[id^=f-],textarea').forEach(e=>{ e.onfocus=()=>{ typing=0; }; const f=e.id.slice(2);
    if(f==='month') e.onchange=()=>{ const v=e.value.trim(); if(!v||v===month) return; mark(); form(toMonth(k,v)); draw(); reveal(); };
    else if(f==='year') e.onchange=()=>{ const v=e.value.trim(); if(!v||v===x.year) return; mark(); const a=S.data.PUBS; a.splice(a.indexOf(x),1); x.year=v; const i=a.findIndex(p=>p.year===v); let j=i; if(i<0){ const rank=y=>y==='Under review'?1e5:y==='In press'?1e4:+y||0; j=a.findIndex(p=>rank(p.year)<rank(v)); if(j<0) j=a.length; } a.splice(j,0,x); form('PUBS.'+j); draw(); reveal(); };
    else e.oninput=()=>{ if(!typing){ mark(); typing=1; } const v=f==='text'||f==='title'||f==='authors'?e.value.replace(/\s*\n\s*/g,' '):e.value; if(str) S.data[l][k.split('.')[1]]=v; else x[f]=v; draw(); }; });
  if(move) $('f-move').onchange=e=>{ const to=e.target.value; mark(); const a=S.data[l]; a.splice(a.indexOf(x),1); if(to==='ALUMNI'){ S.data.ALUMNI.push(`${x.name}, ${l==='GRADUATES'?'Graduate':'Undergraduate'} Researcher`); form('ALUMNI.'+(S.data.ALUMNI.length-1)); } else { S.data[to].push(x); form(to+'.'+(S.data[to].length-1)); } draw(); reveal(); };
  if($('drop')) wireDrop('drop',async a=>{ const names=[]; for(const f of a) names.push(await addFile(f,l==='NEWS'?'news':l.startsWith('FAC')?'fac':'member')); const ok=names.filter(Boolean); if(!ok.length) return; mark(); if(x.photos) x.photos.push(...ok); else x.photo=ok[0]; draw(); form(k); say('사진을 넣었습니다'); });
  panel.querySelectorAll('[data-rm]').forEach(b=>b.onclick=()=>{ mark(); const [p]=x.photos.splice(b.dataset.rm,1); if(x.home===p) delete x.home; draw(); form(k); });
  panel.querySelectorAll('[data-left]').forEach(b=>b.onclick=()=>{ const i=+b.dataset.left; if(!i) return; mark(); x.photos.splice(i-1,0,...x.photos.splice(i,1)); draw(); form(k); });
  panel.querySelectorAll('[data-star]').forEach(b=>b.onclick=()=>{ mark(); const p=x.photos[b.dataset.star]; if(x.home===p) delete x.home; else x.home=p; draw(); form(k); });
  const arr=l==='NEWS'?S.data.NEWS[k.split('.')[1]].items:S.data[l], i=+k.split('.').pop(), sib=j=>k.replace(/\d+$/,j);
  $('up').disabled=i===0||(x.year&&arr[i-1].year!==x.year); $('down').disabled=i===arr.length-1||(x.year&&arr[i+1].year!==x.year);
  $('up').onclick=()=>{ mark(); arr.splice(i-1,0,...arr.splice(i,1)); form(sib(i-1)); draw(); reveal(); }; $('down').onclick=()=>{ mark(); arr.splice(i+1,0,...arr.splice(i,1)); form(sib(i+1)); draw(); reveal(); };
  $('rm').onclick=()=>{ mark(); arr.splice(i,1); if(l==='NEWS') S.data.NEWS=S.data.NEWS.filter(m=>m.items.length); home(); draw(); home(); say('삭제했습니다. 실행 취소로 되돌릴 수 있습니다.'); };
}
const when=m=>{ const d=Date.parse('1 '+m); return isNaN(d)?Infinity:d; };
function toMonth(k,v){
  const [,a,b]=k.split('.'), N=S.data.NEWS, [x]=N[a].items.splice(b,1); let g=N.find(m=>m.month===v);
  if(!g){ g={month:v,items:[]}; const j=N.findIndex(m=>when(m.month)<when(v)); N.splice(j<0?N.length:j,0,g); }
  g.items.unshift(x); S.data.NEWS=N.filter(m=>m.items.length); return `NEWS.${S.data.NEWS.indexOf(g)}.0`;
}
function add(l){
  mark(); let k;
  if(l==='NEWS'){ const v=new Date().toLocaleDateString('en-US',{month:'long',year:'numeric'}), N=S.data.NEWS; N.unshift({month:'tmp',items:[BLANK.NEWS()]}); k=toMonth('NEWS.0.0',v); }
  else if(l==='PUBS'){ const a=S.data.PUBS, i=a.findIndex(p=>p.year==='In press'), j=i<0?a.findIndex(p=>p.year!=='Under review'):i; a.splice(j<0?a.length:j,0,BLANK.PUBS()); k='PUBS.'+(j<0?a.length-1:j); }
  else { S.data[l].push(BLANK[l]()); k=l+'.'+(S.data[l].length-1); }
  const p=Object.keys(ON).find(p=>p!=='home'&&ON[p].includes(l)); if(page()!==p) W.location.hash=p;
  setTimeout(()=>{ draw(); form(k); reveal(); const e=panel.querySelector('textarea,#f-str,#f-name'); e&&(e.focus(),e.select()); },60);
}
const reveal=()=>{ const e=[...D.querySelectorAll(`[data-item="${sel}"]`)].find(e=>e.offsetParent); e&&e.scrollIntoView({block:'center'}); };
function pickPic(i){
  sel=null; mode(); const s=slots[i];
  panel.innerHTML=`<div class="row" style="margin-top:0"><button id="back">← 목록</button></div><h2>사진 바꾸기</h2><img src="${esc(url(val(i)))}" alt="" style="width:100%;border:1px solid var(--line)"><p class="s" style="margin-top:8px">${s.v==='ring.jpg'?'BNL 제공 사진입니다. 다른 사진으로 바꾸면 "Image courtesy of…" 문구도 함께 고치세요.':s.bg?'넓게 잘려 보이는 배경입니다. 가로 1600px 이상, 가로로 긴 사진이 좋습니다.':'가로 1000px 이상이면 선명합니다.'}</p>${dropBox('drop',0,'새 사진을 끌어다 놓거나 눌러서 고르세요')}${linkBox(s.el)}<div class="row">${S.slot[i]?'<button id="orig">원래 사진으로</button>':''}</div>`;
  $('back').onclick=home; wireLink(); wireDrop('drop',async a=>{ const n=await addFile(a[0],s.bg?'banner':'photo'); if(!n) return; mark(); setSlot(i,n); draw(); pickPic(i); say('사진을 바꿨습니다'); });
  if($('orig')) $('orig').onclick=()=>{ mark(); setSlot(i,s.v); draw(); pickPic(i); };
}
const linkOf=el=>{ const a=el.closest('a'); return a?slots.findIndex(s=>s.kind==='link'&&s.el===a):-1; };
const linkBox=el=>{ const i=linkOf(el); return i<0?'':`<label for="f-href">연결되는 주소</label><input id="f-href" data-i="${i}" value="${esc(val(i))}">`; };
const wireLink=()=>{ const e=$('f-href'); if(e) e.onchange=()=>{ mark(); setSlot(e.dataset.i,e.value.trim()); draw(); }; };
function pickText(i){
  sel=null; mode(); panel.innerHTML=`<div class="row" style="margin-top:0"><button id="back">← 목록</button></div><h2>문구 고치기</h2><p>왼쪽 화면에서 그대로 입력하세요. 줄을 바꾸려면 Enter 를 누릅니다.</p><div class="row"><button id="dn">x₂ 아래첨자</button><button id="upp">x² 위첨자</button></div><p class="s">첨자로 만들 글자를 먼저 드래그해서 고른 뒤 누르세요. 한 번 더 누르면 풀립니다.</p>${linkBox(slots[i].el)}<div class="row"><button id="orig">원래 문구로</button></div>`;
  for(const [id,cmd] of [['dn','subscript'],['upp','superscript']]){ $(id).onmousedown=e=>e.preventDefault(); $(id).onclick=()=>{ const s=slots[i]; if(W.getSelection().isCollapsed) return say('첨자로 만들 글자를 먼저 고르세요'); if(s.fresh){ mark(); s.fresh=0; } D.execCommand('styleWithCSS',false,false); D.execCommand(cmd); setSlot(i,clean(s.el)); status(); }; }
  $('back').onclick=home; wireLink(); $('orig').onclick=()=>{ mark(); setSlot(i,slots[i].v); draw(); };
}

/* ---------- 저장: 원본 파일에서 바뀐 자리만 고쳐 zip 으로 묶습니다 ---------- */
const j=s=>JSON.stringify(s);
function dataFile(){
  let out=srcData; const body={
    NEWS:a=>a.map(m=>`\n  /* ---------- ${m.month} ---------- */\n  { month: ${j(m.month)}, items: [\n${m.items.map(i=>`    { text: ${j(i.text)},\n      photos: [${i.photos.map(j).join(', ')}]${i.home?`, home: ${j(i.home)}`:''} },`).join('\n')}\n  ]},`).join('\n'),
    PUBS:a=>a.map((p,i)=>(i&&a[i-1].year===p.year?'':`\n  /* ---------- ${p.year} ---------- */\n`)+`  { year: ${j(p.year)},\n    title: ${j(p.title)},\n    authors: ${j(p.authors)},\n    journal: ${j(p.journal)},\n    link: ${j(p.link)}${p.featured?`,\n    featured: ${j(p.featured)}`:''} },`).join('\n'),
    P:a=>a.map(x=>`  { photo: ${j(x.photo)}, name: ${j(x.name)}, role: ${j(x.role)},\n    text: ${j(x.text)},\n    email: ${j(x.email)} },`).join('\n'),
    F:a=>a.map(x=>`  { photo: ${j(x.photo)}, name: ${j(x.name)},\n    text: ${j(x.text)} },`).join('\n'), L:a=>a.map(x=>`  ${j(x)},`).join('\n')};
  const rep=(k,t)=>{ const h=`window.${k} = [`, a=out.indexOf(h), b=out.indexOf('\n];',a); if(a<0||b<0) throw Error(k); out=out.slice(0,a)+h+'\n'+t+out.slice(b); };
  for(const k in LISTS){ if(j(S.data[k])===j(base[k])) continue;
    if(k==='BOLD_AUTHORS') out=out.replace(/window\.BOLD_AUTHORS = \[.*?\];/,()=>`window.BOLD_AUTHORS = [${S.data[k].map(j).join(', ')}];`);
    else rep(k,(body[k]||body[/GRAD/.test(k)?'P':/^FAC/.test(k)?'F':'L'])(S.data[k])); }
  return out.replace(/window\.SITE_UPDATED = ".*?";/,`window.SITE_UPDATED = "${new Date().toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'})}";`);
}
function htmlFile(){ let o=srcHtml; Object.keys(S.slot).map(Number).filter(i=>!slots[i].lost).sort((a,b)=>slots[b].start-slots[a].start).forEach(i=>{ const s=slots[i], v=s.kind==='link'?S.slot[i].replace(/"/g,'%22'):S.slot[i]; o=o.slice(0,s.start)+v+o.slice(s.end); });
  // AI 와 검색엔진이 읽을 글: 사진과 단추를 뺀 목록 내용을 auto 구역에 적어 둡니다
  D.getElementById('q').value=''; D.getElementById('yr').value=''; W.drawAll(); mode();
  return o.replace(AUTO,(m,id)=>{ const c=D.getElementById(id).cloneNode(true); c.querySelectorAll('img,button,.pics,.g').forEach(e=>e.remove()); c.querySelectorAll('*').forEach(e=>{ e.removeAttribute('data-item'); if(e.classList.contains('e-sel')) e.classList.remove('e-sel'); if(!e.className) e.removeAttribute('class'); }); return `<!--auto:${id}-->\n${c.innerHTML.replace(/<\/(article|li|section|a)>/g,'$&\n').trim()}\n<!--/auto-->`; }); }
const T=[...Array(256)].map((_,n)=>{ for(let k=0;k<8;k++) n=n&1?0xEDB88320^(n>>>1):n>>>1; return n>>>0; });
const crc=b=>{ let c=-1; for(const x of b) c=T[(c^x)&255]^(c>>>8); return (c^-1)>>>0; };
function zip(list){
  const parts=[], dir=[]; let off=0; const d=new Date(), tm=d.getHours()<<11|d.getMinutes()<<5, dt=(d.getFullYear()-1980)<<9|(d.getMonth()+1)<<5|d.getDate(), enc=new TextEncoder;
  for(const [name,data] of list){ const n=enc.encode(name), c=crc(data), h=new DataView(new ArrayBuffer(30)), e=new DataView(new ArrayBuffer(46));
    h.setUint32(0,0x04034b50,1);h.setUint16(4,20,1);h.setUint16(6,0x800,1);h.setUint16(10,tm,1);h.setUint16(12,dt,1);h.setUint32(14,c,1);h.setUint32(18,data.length,1);h.setUint32(22,data.length,1);h.setUint16(26,n.length,1);
    e.setUint32(0,0x02014b50,1);e.setUint16(4,20,1);e.setUint16(6,20,1);e.setUint16(8,0x800,1);e.setUint16(12,tm,1);e.setUint16(14,dt,1);e.setUint32(16,c,1);e.setUint32(20,data.length,1);e.setUint32(24,data.length,1);e.setUint16(28,n.length,1);e.setUint32(42,off,1);
    parts.push(h.buffer,n,data); dir.push(e.buffer,n); off+=30+n.length+data.length; }
  const size=dir.reduce((s,x)=>s+x.byteLength,0), z=new DataView(new ArrayBuffer(22)); z.setUint32(0,0x06054b50,1);z.setUint16(8,list.length,1);z.setUint16(10,list.length,1);z.setUint32(12,size,1);z.setUint32(16,off,1);
  return new Blob([...parts,...dir,z.buffer],{type:'application/zip'});
}
function unzip(buf){ const v=new DataView(buf), o={}; let p=0; while(p+30<buf.byteLength&&v.getUint32(p,1)===0x04034b50){ const n=v.getUint32(p+18,1), l=v.getUint16(p+26,1), x=v.getUint16(p+28,1); if(v.getUint16(p+8,1)) throw 0; o[new TextDecoder().decode(new Uint8Array(buf,p+30,l))]=new Uint8Array(buf,p+30+l+x,n); p+=30+l+x+n; } return o; }
async function save(){
  D.activeElement?.blur?.(); const enc=new TextEncoder, all=JSON.stringify([S.data,S.slot]), used=Object.keys(files).filter(n=>all.includes(n)), list=diff();
  const memo=`MDL 홈페이지 수정 파일\n만든 때: ${new Date().toLocaleString('ko-KR')}\n대상: https://mdl-page.github.io/ (GitHub 저장소 MDL-page/mdl-page.github.io)\n\n클로드에게: 이 zip 의 index.html, js/data.js, img/ 는 바로 올릴 수 있는 완성본입니다. 올리기 전에 저장소의 현재 파일이\n그 사이 바뀌지 않았는지 비교하고(기준 크기 index.html ${srcHtml.length}자, data.js ${srcData.length}자), 바뀌었으면 아래 변경만 옮겨 주세요.\n[메모] 는 이 화면에서 할 수 없어 말로 남긴 요청입니다.\n\n바뀐 곳 ${list.length}건\n${list.map(x=>'- '+x).join('\n')}\n\n새 사진 ${used.length}장\n${used.map(x=>'- img/'+x).join('\n')}\n`;
  const out=[['변경사항.txt',enc.encode('\ufeff'+memo)],['index.html',enc.encode(htmlFile())],['js/data.js',enc.encode(dataFile())]];
  for(const n of used) out.push(['img/'+n,new Uint8Array(await files[n].arrayBuffer())]);
  out.push(['edit-state.json',enc.encode(JSON.stringify({S,stamp:srcHtml.length+':'+srcData.length}))]);
  const d=new Date(), p=n=>String(n).padStart(2,'0'), a=document.createElement('a'); a.href=URL.createObjectURL(zip(out)); a.download=`MDL-edit-${d.getFullYear()}${p(d.getMonth()+1)}${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}.zip`; a.click(); setTimeout(()=>URL.revokeObjectURL(a.href),60000);
  say('저장했습니다. 다운로드 폴더의 zip 파일을 클로드에게 주세요.');
}
function restore(o,f){
  files=f; for(const n in f) W.PREVIEW[n]=URL.createObjectURL(f[n]);
  S=o; for(const k in LISTS) S.data[k]??=clone(base[k]); hist=[]; draw(); home();
}

/* ---------- 왼쪽 화면에서 누르기 ---------- */
function wire(){
  const st=D.createElement('style'); st.textContent=`[contenteditable]{cursor:text}[contenteditable]:hover{outline:2px dashed #f58a4b;outline-offset:3px}[contenteditable]:focus{outline:2px solid #f58a4b;outline-offset:3px}[data-item]{cursor:pointer}[data-item]:hover{outline:2px dashed #f58a4b;outline-offset:6px}.e-sel{outline:3px solid #f58a4b!important;outline-offset:6px}[data-pic]:hover{outline:2px dashed #f58a4b;outline-offset:-4px;cursor:pointer}.e-btn{position:absolute;right:14px;top:calc(var(--H) + 14px);z-index:9;background:#fff;color:#1a1310;border:0;font:600 14px sans-serif;padding:9px 13px;cursor:pointer;box-shadow:0 1px 6px #0006}.topics .e-btn{top:14px}`; D.head.append(st);
  slots.forEach((s,i)=>{
    s.page=s.el.closest('.view')?.dataset.view||'맨 아래';
    if(s.kind==='text'){ s.el.contentEditable='true'; s.el.dataset.slot=i;
      s.el.addEventListener('focus',()=>{ s.fresh=1; pickText(i); });
      s.el.addEventListener('input',()=>{ if(s.fresh){ mark(); s.fresh=0; } setSlot(i,clean(s.el)); status(); });
      s.el.addEventListener('blur',()=>show(s,val(i)));
      s.el.addEventListener('paste',e=>{ e.preventDefault(); D.execCommand('insertText',false,e.clipboardData.getData('text/plain')); });
      s.el.addEventListener('keydown',e=>{ if(e.key==='Enter'){ e.preventDefault(); D.execCommand('insertLineBreak'); } }); }
    if(s.kind==='pic'){ s.el.dataset.pic=i; const host=s.bg?s.el:s.el.closest('.pin'); if(host){ const b=D.createElement('button'); b.type='button'; b.className='e-btn'; b.textContent='사진 바꾸기'; b.dataset.picbtn=i; host.append(b); } }
  });
  W.addEventListener('click',e=>{
    const t=e.target; if(!t.closest||t.closest('#top')) return;
    const b=t.closest('[data-picbtn]'), it=t.closest('[data-item]'), tx=t.closest('[data-slot]'), pc=t.closest('[data-pic]');
    if(t.closest('.tools')&&!t.closest('a')) return;
    e.preventDefault(); e.stopPropagation();
    if(b) pickPic(+b.dataset.picbtn); else if(it) form(it.dataset.item); else if(tx) tx.focus(); else if(pc) pickPic(+pc.dataset.pic);
  },true);
  W.addEventListener('hashchange',home);
}

/* ---------- 시작 ---------- */
panel.addEventListener('click',e=>{ const a=e.target.dataset?.add, o=e.target.dataset?.open; if(a) add(a); if(o){ if(page()==='home'&&!o.startsWith('NEWS')) return; if(page()==='home') W.location.hash='news'; setTimeout(()=>{ form(o); reveal(); },60); } });
$('page').onchange=e=>{ W.location.hash=e.target.value; };
$('undo').onclick=()=>{ if(!hist.length) return; S=JSON.parse(hist.pop()); draw(); home(); };
$('reset').onclick=()=>{ mark(); S={data:clone(base),slot:{},memo:''}; draw(); home(); say('처음 상태로 돌렸습니다. 실행 취소로 되돌릴 수 있습니다.'); };
$('save').onclick=()=>save().catch(e=>{ console.error(e); say('저장하지 못했습니다: '+e.message); });
$('openBtn').onclick=()=>$('open').click();
$('open').onchange=async e=>{ try{ const z=unzip(await e.target.files[0].arrayBuffer()), o=JSON.parse(new TextDecoder().decode(z['edit-state.json'])), f={}; for(const n in z) if(n.startsWith('img/')) f[n.slice(4)]=new Blob([z[n]],{type:'image/jpeg'});
  if(o.stamp!==srcHtml.length+':'+srcData.length) return say('이 파일을 만든 뒤 홈페이지가 바뀌어서 이어서 고칠 수 없습니다.'); restore(o.S,f); say('저장한 파일을 열었습니다'); }catch{ say('이 화면에서 저장한 zip 파일이 아닙니다'); } e.target.value=''; };
async function start(){
  const g=async u=>{ const r=await fetch(u,{cache:'no-store'}); if(!r.ok) throw Error(u); return (await r.text()).replace(/\r\n/g,'\n'); };
  [srcHtml,srcData]=await Promise.all([g('index.html'),g('js/data.js')]);
  await new Promise(ok=>{ frame.onload=ok; frame.src='index.html?edit='+Date.now(); });
  W=frame.contentWindow; D=W.document; W.PREVIEW={}; W.eval(srcData); W.drawAll();
  base={}; for(const k in LISTS) base[k]=clone(W[k]);
  const src=scan(new DOMParser().parseFromString(srcHtml,'text/html')); locate(src);
  slots=scan(D); if(slots.length!==src.length) throw Error('구조가 다릅니다'); slots.forEach((s,i)=>Object.assign(s,{v:src[i].v,start:src[i].start,end:src[i].end,lost:src[i].lost}));
  S={data:clone(base),slot:{},memo:''}; wire(); draw(); home();
  const old=await get();
  if(old&&old.S){ const same=old.stamp===srcHtml.length+':'+srcData.length; panel.insertAdjacentHTML('afterbegin',`<div class="note" id="note"><p>${same?'지난번에 고치던 내용이 남아 있습니다.':'지난번에 고치던 내용이 있지만, 그 뒤 홈페이지가 업데이트됐습니다. 이미 반영됐다면 지우세요.'}</p><div class="row" style="margin:0">${same?'<button class="go" id="cont">이어서 고치기</button>':''}<button id="drop0">지우고 새로 시작</button></div></div>`);
    clearTimeout(timer); if(same) $('cont').onclick=()=>restore(old.S,old.files); $('drop0').onclick=()=>{ put(null); $('note').remove(); }; }
}
start().catch(e=>{ console.error(e); $('state').textContent='불러오지 못했습니다'; panel.innerHTML=location.protocol==='file:'?'<h2>인터넷 주소로 열어 주세요</h2><p>이 파일을 직접 열면 동작하지 않습니다. https://mdl-page.github.io/edit.html 로 여세요.</p>':'<h2>홈페이지를 불러오지 못했습니다</h2><p>새로고침해 보세요. 계속 안 되면 클로드에게 이 화면을 보여 주세요.</p>'; });
window.MDLEDIT={get S(){return S},get slots(){return slots},htmlFile,dataFile,diff};
}
