/* 방문 분석(구글 애널리틱스). js/data.js 의 [6] 에 측정 ID 를 넣으면 켜지고, 비우면 꺼집니다.
   애널리틱스에 남는 이벤트:
     page_view     페이지 이동 (/home, /research, /publications ...)
     scroll_depth  페이지마다 25, 50, 75, 90% 까지 내렸을 때 (percent)
     paper_click   논문 링크 (paper_title)
     video_click   연구 영상        map_click     구글 지도
     email_click   이메일 주소      phone_click   전화번호
     menu_click    메뉴와 버튼 (link_text)          photo_open    소식 사진 크게 보기
     paper_search  논문 검색어 (search_term, results)
   수정용 페이지와 다른 주소에서 열었을 때는 기록하지 않습니다. */
{
const id=(window.GA_ID||'').trim(), KEY='mdl-no-stats';
const off=()=>{ try{ return localStorage.getItem(KEY)==='1'; }catch{ return false; } };
const live=/^G-[A-Z0-9]+$/.test(id) && location.hostname==='mdl-page.github.io' && !/[?&]edit=/.test(location.search);
if(live){
  // 맨 아래 안내 문구와 기록 거부
  const box=document.getElementById('stats'), draw=()=>{
    box.textContent=off()?'Your visits are not being recorded. ':'We use Google Analytics cookies to see how this site is used. ';
    const b=document.createElement('button'); b.type='button'; b.textContent=off()?'Allow recording':'Do not record my visits';
    b.onclick=()=>{ try{ localStorage.setItem(KEY,off()?'0':'1'); }catch{} window['ga-disable-'+id]=off(); draw(); }; box.append(b);
  };
  window['ga-disable-'+id]=off(); draw();

  window.dataLayer=window.dataLayer||[]; window.gtag=function(){ dataLayer.push(arguments); };
  // 이 설정은 config 에 넣으면 구글 태그가 무시해서 첫 조회가 두 번 잡힘. 반드시 js 보다 먼저 set 으로 넣을 것
  gtag('set',{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,cookie_flags:'SameSite=None;Secure'});
  gtag('js',new Date());
  gtag('config',id);
  const s=document.createElement('script'); s.async=true; s.src='https://www.googletagmanager.com/gtag/js?id='+id; document.head.append(s);

  let page='', prev=document.referrer, seen=new Set;
  const send=(name,data={})=>gtag('event',name,{page_location:location.origin+'/'+page,page_title:page,...data});
  const view=()=>{
    const v=document.querySelector('.view:not([hidden])').dataset.view; if(v===page) return;
    page=v; seen=new Set; gtag('set',{page_location:location.origin+'/'+page,page_title:page});
    send('page_view',{page_referrer:prev}); prev=location.origin+'/'+page;
  };
  view(); addEventListener('hashchange',()=>setTimeout(view));

  addEventListener('scroll',()=>{
    const p=(scrollY+innerHeight)/document.documentElement.scrollHeight*100;
    if(scrollY>40) for(const n of [25,50,75,90]) if(p>=n&&!seen.has(n)){ seen.add(n); send('scroll_depth',{percent:n}); }
  },{passive:true});

  document.addEventListener('click',e=>{
    if(e.target.closest('#newsList button')) return send('photo_open');
    const a=e.target.closest('a'); if(!a) return;
    const h=a.getAttribute('href')||'', text=a.textContent.replace(/\s+/g,' ').trim().slice(0,100);
    if(h.startsWith('mailto:')) send('email_click');
    else if(h.startsWith('tel:')) send('phone_click');
    else if(/google\.com\/maps/.test(h)) send('map_click');
    else if(/drive\.google\.com/.test(h)) send('video_click',{link_text:text});
    else if(a.closest('#pubs,.cards')) send('paper_click',{paper_title:(a.querySelector('h3')||a.closest('li')?.querySelector('h3')||a).textContent.trim().slice(0,100),link_url:h});
    else if(h.startsWith('#')) send('menu_click',{link_text:(a.querySelector('h3')?.textContent||text).slice(0,100),link_url:h});
  },true);

  let t; document.getElementById('q').addEventListener('input',e=>{ clearTimeout(t); t=setTimeout(()=>{ const q=e.target.value.trim(); if(q.length>1) send('paper_search',{search_term:q.slice(0,80),results:parseInt(document.getElementById('count').textContent)||0}); },1500); });
}
}
