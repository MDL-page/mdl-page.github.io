/* 첫 화면 초점 효과. 고칠 것은 바로 아래 "조절값" 네 개뿐입니다. 스크롤 길이는 css/site.css 의 #focus height */
{
// ---- 조절값 ----
const NEAR = 1.4;   // 시작 초점 거리(m)
const FAR  = 26;    // 끝 초점 거리(m)
const BLUR = 18;    // 흐림 세기
const EASE = 7;     // 초점이 스크롤을 따라가는 속도(클수록 즉각적)
// ----------------
const sec = document.getElementById('focus'), cv = document.getElementById('view');
const photo = document.getElementById('photo'), hint = document.getElementById('hint');
photo.src = window.HERO_IMG;
const calm = matchMedia('(prefers-reduced-motion:reduce)');
const gl = cv.getContext('webgl2', {alpha:false, antialias:false, preserveDrawingBuffer:true});
const VS = `#version 300 es
in vec2 p; out vec2 uv; uniform vec2 crop;
void main(){ uv = vec2(p.x,-p.y)*.5*crop+.5; gl_Position = vec4(p,0,1); }`;
const FS = `#version 300 es
precision highp float;
in vec2 uv; out vec4 o;
uniform sampler2D img, dep; uniform vec2 size; uniform float focus, blur, lod0;
const float GA = 2.39996323; const int N = 150; const float MAXR = 58.;
float disp(vec2 q){ return textureLod(dep,q,0.).r*4.; }
float coc(float d){ return min(abs(d-focus)*blur, MAXR); }
void main(){
  vec2 px = 1./size;
  float d0 = disp(uv), c0 = coc(d0), R = c0;
  // 앞쪽의 흐린 물체가 번져 들어오는 범위까지 커널을 넓힌다
  for(int i=0;i<90;i++){
    float r = MAXR*(float(i)+.5)/90., a = float(i)*GA;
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
const progress = () => {
  const r = sec.getBoundingClientRect(), run = r.height - innerHeight;
  return run>0 ? Math.min(1,Math.max(0,-r.top/run)) : 0;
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
  const uF=u('focus'), uC=u('crop'), uL=u('lod0');
  let cur=progress(), last=0, busy=false, scale=1;
  const draw=(q)=>{
    const cw=cv.clientWidth, ch=cv.clientHeight; if(!cw||!ch) return;
    const k=Math.min(devicePixelRatio||1, 1920/cw, 2)*q, w=Math.max(1,Math.round(cw*k)), h=Math.max(1,Math.round(ch*k));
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
    if(dt>.034 && scale>.55) scale*=.85;           // 느린 기기에서는 움직이는 동안만 해상도를 낮춘다
    const goal=progress();
    cur = calm.matches ? goal : cur+(goal-cur)*(1-Math.exp(-EASE*dt));
    if(Math.abs(goal-cur)<.0006){ cur=goal; busy=false; draw(1); return; }
    draw(scale); requestAnimationFrame(tick);
  };
  const wake=()=>{ if(!busy){ busy=true; last=performance.now(); requestAnimationFrame(tick); } };
  addEventListener('scroll',wake,{passive:true}); addEventListener('resize',wake);
  cv.addEventListener('webglcontextlost',()=>cv.style.display='none');
  draw(1); wake();
}
start().catch(e=>{ console.error(e); cv.remove(); });
}
