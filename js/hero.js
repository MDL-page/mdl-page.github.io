/* 첫 화면 초점 효과. 고칠 것은 바로 아래 "조절값" 네 개뿐입니다. 스크롤 길이는 css/site.css 의 #focus height */
{
// ---- 조절값 ----
const NEAR = 1.4;   // 시작 초점 거리(m)
const FAR  = 26;    // 끝 초점 거리(m)
const BLUR = 18;    // 흐림 세기
const TIME = 1.1;   // 다음 문구로 넘어갈 때 초점이 움직이는 시간(초)
// ----------------
const sec = document.getElementById('focus'), cv = document.getElementById('view');
const photo = document.getElementById('photo'), hint = document.getElementById('hint');
photo.src = window.HERO_IMG;
const calm = matchMedia('(prefers-reduced-motion:reduce)');
// 모든 기기: 움직이는 동안은 점당 계산과 해상도를 낮추고, 멈춘 뒤 한 번만 선명하게 그린다
// lite(휴대폰·태블릿)와 느린 노트북은 멈춘 화면도 가볍게 계산한다
const lite = matchMedia('(pointer:coarse)').matches && !matchMedia('(any-pointer:fine)').matches;
const gl = cv.getContext('webgl2', {alpha:false, antialias:false, preserveDrawingBuffer:!lite});
const VS = `#version 300 es
in vec2 p; out vec2 uv; uniform vec2 crop;
void main(){ uv = vec2(p.x,-p.y)*.5*crop+.5; gl_Position = vec4(p,0,1); }`;
const FS = `#version 300 es
precision highp float;
in vec2 uv; out vec4 o;
uniform sampler2D img, dep; uniform vec2 size; uniform float focus, blur, lod0;
const float GA = 2.39996323; uniform int N, M; const float MAXR = 58.;
float disp(vec2 q){ return textureLod(dep,q,0.).r*4.; }
float coc(float d){ return min(abs(d-focus)*blur, MAXR); }
void main(){
  vec2 px = 1./size;
  float d0 = disp(uv), c0 = coc(d0), R = c0;
  // 앞쪽의 흐린 물체가 번져 들어오는 범위까지 커널을 넓힌다
  for(int i=0;i<M;i++){
    float r = MAXR*(float(i)+.5)/float(M), a = float(i)*GA;
    float d = disp(uv+vec2(cos(a),sin(a))*r*px), c = coc(d);
    if(d>d0) R = max(R, c*smoothstep(0.,6.,c-r+3.));
  }
  vec3 s0 = textureLod(img,uv,lod0).rgb;
  if(R<.6){ o = vec4(pow(s0,vec3(1./2.2)),1); return; }
  float gap = R*sqrt(3.14159/float(N)), lod = max(0.,log2(gap));
  // base: 이 픽셀과 같거나 더 먼 면, near: 더 앞에 있는 면이 번진 것
  vec3 base = s0*.5, near = vec3(0); float bw = .5, nw = 0., cover = 0.;
  for(int i=0;i<N;i++){
    float r = R*sqrt((float(i)+.5)/float(N)), a = float(i)*GA;
    vec2 q = uv+vec2(cos(a),sin(a))*r*px;
    float d = disp(q), c = d>d0 ? coc(d) : c0;
    float w = smoothstep(r-gap-.6, r+gap*.5+.4, c);
    if(w<=0.) continue;
    vec3 s = textureLod(img,q,max(lod,lod0)).rgb;
    float k = w*(1.+2.*smoothstep(.55,1.,max(s.r,s.g)));
    if(d>d0){ near += s*k; nw += k; cover += w*min(1.,R*R/max(c*c,1.)); }
    else { base += s*k; bw += k; }
  }
  base /= bw;
  if(nw>0.) base = mix(base, near/nw, min(1.,cover/float(N)));
  o = vec4(pow(base,vec3(1./2.2)),1);
}`;
const load = src => new Promise((ok,no)=>{ const i=new Image; i.onload=()=>ok(i); i.onerror=no; i.src=src; });
const caps = [...sec.querySelectorAll('.cap')];
const progress = () => {
  const r = sec.getBoundingClientRect(), run = r.height - innerHeight;
  const f = run>0 ? Math.min(1,-r.top/run) : 0;
  const cap = caps.find(c => f>=+c.dataset.from && f<+c.dataset.to);   // 지금 보이는 문구의 초점 위치
  return cap ? +cap.dataset.focus : 0;
};
async function start(){
  if(!gl){ cv.remove(); return; }
  const [a,b] = await Promise.all([load(photo.src),load(window.HERO_DEPTH)]);
  const W=a.naturalWidth, H=a.naturalHeight, prog=gl.createProgram();
  for(const [t,s] of [[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,FS]]){
    const sh=gl.createShader(t); gl.shaderSource(sh,s); gl.compileShader(sh);
    if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(sh));
    gl.attachShader(prog,sh);
  }
  gl.linkProgram(prog); gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
  const loc=gl.getAttribLocation(prog,'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
  const u=n=>gl.getUniformLocation(prog,n);
  gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE);
  const tex=(unit,im,fmt,min)=>{
    gl.activeTexture(gl.TEXTURE0+unit); gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D,0,fmt,gl.RGBA,gl.UNSIGNED_BYTE,im);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,min);
  };
  tex(0,a,gl.SRGB8_ALPHA8,gl.LINEAR_MIPMAP_LINEAR); gl.generateMipmap(gl.TEXTURE_2D);
  tex(1,b,gl.RGBA8,gl.LINEAR);
  gl.uniform1i(u('img'),0); gl.uniform1i(u('dep'),1); gl.uniform2f(u('size'),W,H); gl.uniform1f(u('blur'),BLUR);
  const uF=u('focus'), uC=u('crop'), uL=u('lod0'), uN=u('N'), uM=u('M');
  let cur=progress(), from=cur, to=cur, began=0, last=0, busy=false, rest=0;
  let budget=lite?3e5:7e5, slow=lite, late=0, size=[];   // budget: 움직이는 동안 그리는 점의 수
  const draw=(full)=>{
    const cw=cv.clientWidth, ch=cv.clientHeight; if(!cw||!ch) return; size=[cw,ch];
    let k=Math.min(devicePixelRatio||1, 1920/cw, 2);
    k=Math.min(k, Math.sqrt((full?(slow?1.4e6:3e6):budget)/(cw*ch)));
    const fine=full&&!slow; gl.uniform1i(uN,fine?150:56); gl.uniform1i(uM,fine?90:32);
    const w=Math.max(1,Math.round(cw*k)), h=Math.max(1,Math.round(ch*k));
    if(cv.width!==w||cv.height!==h){ cv.width=w; cv.height=h; }
    gl.viewport(0,0,w,h);
    const sa=cw/ch, ia=W/H; const cx=sa<ia?sa/ia:1; gl.uniform2f(uC, cx, sa<ia?1:ia/sa);
    gl.uniform1f(uL, Math.max(0,Math.log2(W*cx/w)));   // 축소해서 그릴 때 계단 현상 방지
    // 1/거리로 보간해야 화면에서 초점이 일정한 속도로 움직인다
    gl.uniform1f(uF, 1/NEAR+(1/FAR-1/NEAR)*cur);
    gl.drawArrays(gl.TRIANGLES,0,3);
    hint.style.opacity=Math.max(0,1-cur*12);
  };
  const tick=t=>{
    const dt=Math.min(.1,(t-last)/1000); last=t;
    // 느린 기기: 프레임이 두 번 연속 늦으면 해상도를 더 낮춘다
    late = dt>.022 ? late+1 : 0;
    if(late>1){ late=0; slow=true; budget=Math.max(1.2e5,budget*.7); }
    const x=calm.matches ? 1 : Math.max(0,Math.min(1,(t-began)/1000/TIME));
    cur = from+(to-from)*(x<.5 ? 4*x*x*x : 1-Math.pow(2-2*x,3)/2);
    draw(false);
    if(x<1) requestAnimationFrame(tick);
    else { busy=false; rest=setTimeout(()=>draw(true),120); }
  };
  // 문구가 바뀔 때만 움직인다. 그 밖의 스크롤에서는 아무것도 다시 그리지 않는다
  const wake=()=>{
    if(!cv.clientWidth){ size=[]; return; }   // 다른 메뉴를 보는 중
    const goal=progress(); if(goal===to) return;
    clearTimeout(rest); from=cur; to=goal; began=last=performance.now(); late=0;
    if(!busy){ busy=true; requestAnimationFrame(tick); }
  };
  const redraw=()=>{ if(!busy&&cv.clientWidth&&(cv.clientWidth!==size[0]||cv.clientHeight!==size[1])){ draw(false); clearTimeout(rest); rest=setTimeout(()=>draw(true),120); } wake(); };
  addEventListener('scroll',wake,{passive:true}); addEventListener('resize',redraw);
  cv.addEventListener('webglcontextlost',()=>cv.style.display='none');
  draw(false); rest=setTimeout(()=>draw(true),120); wake();
}
start().catch(e=>{ console.error(e); cv.remove(); });
}
