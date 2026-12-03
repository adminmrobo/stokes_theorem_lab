/* stkcore.js — 스토크스 정리 연구실 공용: 벡터 셈, 수치 적분, 3차원 무대(Scene), 하루 따라 하기 실습(Lab), 움직이는 그림(Anim)
   U(common.js)가 먼저 있어야 한다. 외부 라이브러리 없음. */
var SK=(function(){
'use strict';
var PI=Math.PI,TAU=2*PI;
/* ── 벡터 ── */
function add(a,b){return [a[0]+b[0],a[1]+b[1],a[2]+b[2]];}
function sub(a,b){return [a[0]-b[0],a[1]-b[1],a[2]-b[2]];}
function mul(a,k){return [a[0]*k,a[1]*k,a[2]*k];}
function dot(a,b){return a[0]*b[0]+a[1]*b[1]+a[2]*b[2];}
function cross(a,b){return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];}
function norm(a){return Math.hypot(a[0],a[1],a[2]);}
function unit(a){var n=norm(a)||1;return mul(a,1/n);}
/* 법선 n에 수직인 두 화살표 a, b (a × b = n) */
function frame(n){n=unit(n);var a=unit(Math.abs(n[2])<0.9?cross([0,0,1],n):cross(n,[1,0,0]));return [a,cross(n,a)];}
/* ── 수치 적분 ── */
/* 선적분 ∮ F·dr : 경로 p(t), t0→t1, 가운데 점 규칙 */
function lineInt(F,p,t0,t1,n){n=n||400;var s=0,dt=(t1-t0)/n;for(var i=0;i<n;i++){var a=p(t0+i*dt),b=p(t0+(i+1)*dt),m=mul(add(a,b),0.5);s+=dot(F(m),sub(b,a));}return s;}
/* 면적분 ∬ G·n dS : 매개변수 곡면 r(u,v), 가운데 점 규칙. n은 r_u × r_v 방향 */
function surfInt(G,r,u0,u1,v0,v1,nu,nv){nu=nu||80;nv=nv||80;var s=0,du=(u1-u0)/nu,dv=(v1-v0)/nv,h=1e-5;
  for(var i=0;i<nu;i++)for(var j=0;j<nv;j++){var u=u0+(i+0.5)*du,v=v0+(j+0.5)*dv,p=r(u,v),ru=mul(sub(r(u+h,v),r(u-h,v)),1/(2*h)),rv=mul(sub(r(u,v+h),r(u,v-h)),1/(2*h));s+=dot(G(p),cross(ru,rv))*du*dv;}return s;}
/* 회전(curl) 수치 미분 */
function curl(F,p,h){h=h||1e-4;function d(i,j){var e=[0,0,0];e[j]=h;return (F(add(p,e))[i]-F(sub(p,e))[i])/(2*h);}return [d(2,1)-d(1,2),d(0,2)-d(2,0),d(1,0)-d(0,1)];}
/* ── 흐름 모음 ── */
var FIELD={
  rot:function(w){w=w==null?1:w;return function(p){return [-w*p[1],w*p[0],0];};},                         /* 회전판: 회전 2w */
  gauss:function(p){var e=Math.exp(-(p[0]*p[0]+p[1]*p[1]));return [-p[1]*e,p[0]*e,0];},                    /* 가운데가 빠른 소용돌이 */
  pole:function(k){return function(p){var r2=p[0]*p[0]+p[1]*p[1]||1e-12;return [-k*p[1]/r2,k*p[0]/r2,0];};},/* z축 기둥 소용돌이(축 위에서 정의 안 됨) */
  /* 램-오신 소용돌이: 세기 G, 중심 (x0,y0), 굵기 s. 회전 = G/(π s²)·e^(−ρ²/s²) */
  lamb:function(G,x0,y0,s){return function(p){var dx=p[0]-x0,dy=p[1]-y0,r2=dx*dx+dy*dy;if(r2<1e-14)return [0,0,0];var v=G/(TAU*r2)*(1-Math.exp(-r2/(s*s)));return [-v*dy,v*dx,0];};},
  lambCurl:function(G,x0,y0,s,x,y){var r2=(x-x0)*(x-x0)+(y-y0)*(y-y0);return G/(PI*s*s)*Math.exp(-r2/(s*s));}
};
/* 사각 구역 [x0,x1]×[y0,y1]의 반시계 테두리 순환량 */
function rectCirc(F,x0,x1,y0,y1,n){n=n||120;var s=0;
  s+=lineInt(F,function(t){return [x0+(x1-x0)*t,y0,0];},0,1,n);s+=lineInt(F,function(t){return [x1,y0+(y1-y0)*t,0];},0,1,n);
  s+=lineInt(F,function(t){return [x1-(x1-x0)*t,y1,0];},0,1,n);s+=lineInt(F,function(t){return [x0,y1-(y1-y0)*t,0];},0,1,n);return s;}
/* 원 테두리(반지름 r, 높이 z) 반시계 순환량 */
function circCirc(F,r,z,n){return lineInt(F,function(t){return [r*Math.cos(t),r*Math.sin(t),z||0];},0,TAU,n||720);}
/* 결정적 잡음(구역 번호 → −1~1) */
function noise(i){var x=Math.sin(i*12.9898+78.233)*43758.5453;return 2*(x-Math.floor(x))-1;}

/* ── 그리기 도우미 ── */
var $=U.$,cssv=U.cssv;
function f2(x){return (x<0?'−':'')+Math.abs(x).toFixed(2);}
function f3(x){return (x<0?'−':'')+Math.abs(x).toFixed(3);}
function seg(g,P,a,b,c,w,dash,alpha){var p=P(a),q=P(b);g.save();g.strokeStyle=c;g.lineWidth=w||1.5;g.setLineDash(dash||[]);g.globalAlpha=alpha==null?1:alpha;g.beginPath();g.moveTo(p.x,p.y);g.lineTo(q.x,q.y);g.stroke();g.restore();}
function polyl(g,P,pts,c,w,dash,close,alpha){g.save();g.strokeStyle=c;g.lineWidth=w||2;g.setLineDash(dash||[]);g.globalAlpha=alpha==null?1:alpha;g.beginPath();pts.forEach(function(p,i){var q=P(p);i?g.lineTo(q.x,q.y):g.moveTo(q.x,q.y);});if(close)g.closePath();g.stroke();g.restore();}
function head(g,P,a,b,c,sz){var p=P(a),q=P(b),an=Math.atan2(q.y-p.y,q.x-p.x),s=sz||8;g.save();g.fillStyle=c;g.beginPath();g.moveTo(q.x,q.y);g.lineTo(q.x-Math.cos(an-.45)*s,q.y-Math.sin(an-.45)*s);g.lineTo(q.x-Math.cos(an+.45)*s,q.y-Math.sin(an+.45)*s);g.closePath();g.fill();g.restore();}
/* 닫힌 고리 + 방향 화살촉 k개 */
function loopArrows(g,P,pts,c,w,k,alpha){polyl(g,P,pts,c,w,null,true,alpha);var n=pts.length;k=k||3;for(var i=0;i<k;i++){var j=Math.floor((i+0.5)*n/k)%n,j2=(j+1)%n;g.save();g.globalAlpha=alpha==null?1:alpha;head(g,P,pts[j],pts[j2],c,9);g.restore();}}
function circlePts(c,a,b,r,n){var o=[];n=n||72;for(var i=0;i<n;i++){var t=i/n*TAU;o.push(add(c,add(mul(a,r*Math.cos(t)),mul(b,r*Math.sin(t)))));}return o;}
var DRAW={
 axes:function(g,P,it){var L=it.len||1.4;[[[L,0,0],'#c93030','x'],[[0,L,0],'#1f8a4c','y'],[[0,0,L],'#2b5fd0','z']].forEach(function(a){seg(g,P,[0,0,0],a[0],a[1],1.6);head(g,P,mul(a[0],0.94),a[0],a[1],7);var q=P(a[0]);U.label(g,q.x+4,q.y-4,a[2],a[1]);});
   if(it.olab!==false){var o=P([0,0,0]);g.fillStyle='#16212b';g.beginPath();g.arc(o.x,o.y,2.5,0,7);g.fill();U.label(g,o.x+5,o.y+11,it.olab||'원점','#5b6b7a');}},
 grid:function(g,P,it){var L=it.L||1.2,st=it.step||0.4;g.save();for(var x=-L;x<=L+1e-9;x+=st){seg(g,P,[x,-L,it.z||0],[x,L,it.z||0],'rgba(22,33,43,.08)',1);seg(g,P,[-L,x,it.z||0],[L,x,it.z||0],'rgba(22,33,43,.08)',1);}g.restore();},
 poly:function(g,P,it){polyl(g,P,it.pts,it.c,it.w,it.dash,it.close,it.alpha);},
 loop:function(g,P,it){loopArrows(g,P,it.pts,it.c,it.w||2.4,it.k||3,it.alpha);},
 fill:function(g,P,it){g.save();g.globalAlpha=it.alpha==null?1:it.alpha;g.beginPath();it.pts.forEach(function(p,i){var q=P(p);i?g.lineTo(q.x,q.y):g.moveTo(q.x,q.y);});g.closePath();g.fillStyle=it.c;g.fill();if(it.stroke){g.strokeStyle=it.stroke;g.lineWidth=1;g.stroke();}g.restore();},
 seg:function(g,P,it){seg(g,P,it.a,it.b,it.c,it.w,it.dash,it.alpha);},
 pt:function(g,P,it){var q=P(it.p);g.save();g.fillStyle=it.c;g.strokeStyle='#fff';g.lineWidth=1.5;g.globalAlpha=it.alpha==null?1:it.alpha;g.beginPath();g.arc(q.x,q.y,it.r||5,0,7);g.fill();g.stroke();if(it.lab)U.label(g,q.x+(it.dx||8),q.y+(it.dy||-6),it.lab,it.c,it.al);g.restore();},
 arrow:function(g,P,it){var f=it.from||[0,0,0],b=add(f,it.v);seg(g,P,f,b,it.c,it.w||2.4,null,it.alpha);g.save();g.globalAlpha=it.alpha==null?1:it.alpha;head(g,P,f,b,it.c,it.hs||9);g.restore();if(it.lab){var q=P(b);U.label(g,q.x+6,q.y-6,it.lab,it.c);}},
 text:function(g,P,it){var q=P(it.p);U.label(g,q.x+(it.dx||0),q.y+(it.dy||0),it.text,it.c||'#16212b',it.al||'center');},
 note:function(g,P,it){U.label(g,10,it.y||18,it.text,it.c||'#5b6b7a');},
 /* 매개변수 곡면 r(u,v): 먼 조각부터 칠한다 */
 surf:function(g,P,it){var nu=it.nu||24,nv=it.nv||24,q=[],i,j;for(i=0;i<nu;i++)for(j=0;j<nv;j++){var u0=it.u[0]+(it.u[1]-it.u[0])*i/nu,u1=it.u[0]+(it.u[1]-it.u[0])*(i+1)/nu,v0=it.v[0]+(it.v[1]-it.v[0])*j/nv,v1=it.v[0]+(it.v[1]-it.v[0])*(j+1)/nv;
     var ps=[it.r(u0,v0),it.r(u1,v0),it.r(u1,v1),it.r(u0,v1)].map(P);q.push([(ps[0].d+ps[1].d+ps[2].d+ps[3].d)/4,ps,i,j]);}
   q.sort(function(a,b){return a[0]-b[0];});g.save();q.forEach(function(e){var ps=e[1];g.beginPath();g.moveTo(ps[0].x,ps[0].y);for(var k=1;k<4;k++)g.lineTo(ps[k].x,ps[k].y);g.closePath();g.fillStyle=typeof it.c==='function'?it.c(e[2],e[3]):it.c;g.fill();if(it.edge){g.strokeStyle=it.edge;g.lineWidth=0.6;g.stroke();}});g.restore();},
 /* 화살표 밭: 점 목록 pts에서 F 방향 */
 field:function(g,P,it){var sc=it.scale||0.18,mx=it.max||0.3;it.pts.forEach(function(p){var v=it.F(p),m=norm(v);if(m<1e-9)return;var k=sc;if(m*sc>mx)k=mx/m;var b=add(p,mul(v,k));seg(g,P,p,b,it.c||'rgba(15,127,134,.75)',it.w||1.4);head(g,P,p,b,it.c||'rgba(15,127,134,.75)',5);});},
 /* 작은 물레방아: 자리 p, 각 a */
 wheel:function(g,P,it){var p=it.p,r=it.r||0.12,q=P(p);g.save();g.strokeStyle=it.c||'#8a5a1c';g.lineWidth=2;for(var k=0;k<4;k++){var t=it.a+k*PI/2,e=add(p,[r*Math.cos(t),r*Math.sin(t),0]),pe=P(e);g.beginPath();g.moveTo(q.x,q.y);g.lineTo(pe.x,pe.y);g.stroke();g.fillStyle=it.c||'#b07a2c';g.fillRect(pe.x-3,pe.y-3,6,6);}g.fillStyle='#6b4513';g.beginPath();g.arc(q.x,q.y,3,0,7);g.fill();g.restore();}
};

/* ── 3차원 무대: z가 위, 끌어서 돌린다. it.items(st,t) ── */
function Scene(cv,o){var S0=this;o=o||{};S0.cv=cv;S0.yaw=o.yaw==null?-0.7:o.yaw;S0.pitch=o.pitch==null?0.5:o.pitch;S0.scale=o.scale||0.32;S0.cz=o.cz||0;S0.items=[];S0.dirty=true;S0.t=0;S0.spin=o.spin||0;
  var drag=null;cv.style.cursor='grab';cv.style.touchAction='none';
  cv.addEventListener('pointerdown',function(e){drag={x:e.clientX,y:e.clientY,a:S0.yaw,b:S0.pitch};cv.setPointerCapture&&cv.setPointerCapture(e.pointerId);cv.style.cursor='grabbing';S0.hold=true;});
  cv.addEventListener('pointermove',function(e){if(!drag)return;S0.yaw=drag.a+(e.clientX-drag.x)*0.01;S0.pitch=U.clamp(drag.b+(e.clientY-drag.y)*0.01,-1.45,1.45);S0.dirty=true;});
  function up(){drag=null;cv.style.cursor='grab';S0.hold=false;}cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
  cv.tabIndex=0;cv.addEventListener('keydown',function(e){var k=e.key,d=0.12;if(k==='ArrowLeft')S0.yaw-=d;else if(k==='ArrowRight')S0.yaw+=d;else if(k==='ArrowUp')S0.pitch=U.clamp(S0.pitch+d,-1.45,1.45);else if(k==='ArrowDown')S0.pitch=U.clamp(S0.pitch-d,-1.45,1.45);else return;e.preventDefault();S0.dirty=true;});
  /* 두 손가락 확대 */
  var pts={},d0=0,s0=S0.scale;cv.addEventListener('pointerdown',function(e){pts[e.pointerId]=[e.clientX,e.clientY];var k=Object.keys(pts);if(k.length===2){drag=null;d0=Math.hypot(pts[k[0]][0]-pts[k[1]][0],pts[k[0]][1]-pts[k[1]][1]);s0=S0.scale;}});
  cv.addEventListener('pointermove',function(e){if(!pts[e.pointerId])return;pts[e.pointerId]=[e.clientX,e.clientY];var k=Object.keys(pts);if(k.length===2&&d0){var d=Math.hypot(pts[k[0]][0]-pts[k[1]][0],pts[k[0]][1]-pts[k[1]][1]);S0.scale=U.clamp(s0*d/d0,0.15,0.7);S0.dirty=true;}});
  function rm(e){delete pts[e.pointerId];d0=0;}cv.addEventListener('pointerup',rm);cv.addEventListener('pointercancel',rm);
  cv.addEventListener('wheel',function(e){if(!e.ctrlKey)return;e.preventDefault();S0.scale=U.clamp(S0.scale*(e.deltaY<0?1.08:0.92),0.15,0.7);S0.dirty=true;},{passive:false});
  U.reg(cv,function(dt){if(S0.anim&&!S0.paused&&!U.reduce){S0.t+=dt*(S0.rate||1);if(S0.spin&&!S0.hold)S0.yaw+=S0.spin*dt;S0.dirty=true;}if(S0.dirty||dt===0){S0.draw();S0.dirty=false;}});}
Scene.prototype.set=function(fn){this.fn=fn;this.dirty=true;};
Scene.prototype.draw=function(){var T=this,R=U.setup(T.cv),g=R.g,w=R.w,h=R.h,cx=w/2,cy=h/2+(T.oy||0)*h,s=Math.min(w,h)*T.scale,cyw=Math.cos(T.yaw),syw=Math.sin(T.yaw),cp=Math.cos(T.pitch),sp=Math.sin(T.pitch);
  function P(p){var x1=p[0]*cyw-p[1]*syw,y1=p[0]*syw+p[1]*cyw,z=p[2]-T.cz,y2=y1*cp-z*sp,z2=y1*sp+z*cp;return {x:cx+s*x1,y:cy-s*z2,d:-y2};}
  T.P=P;g.fillStyle='#fbfcfe';g.fillRect(0,0,w,h);
  var items=T.fn?T.fn(T.t):[];items.forEach(function(it){if(it&&DRAW[it.t])DRAW[it.t](g,P,it,s,cx,cy);});};

/* ── 하루 따라 하기 실습 (하루 시범 → 시아 → 모아 → 독자 차례) ── */
var WHO={asst:['조수 하루','시범'],sia:['인턴 시아','따라 하기'],moa:['인턴 모아','바꿔서 따라 하기'],doc:['박사','정리'],you:['여러분 차례','독자 미션'],x3:['X3','채점']};
function Lab(el,cfg){var L=this;L.el=el;L.cfg=cfg;L.i=0;L.st=JSON.parse(JSON.stringify(cfg.st||{}));L.solved={};
  el.classList.add('hl');
  el.innerHTML='<div class="hl-head"><span class="hl-kick">하루 따라 하기 실습실 · 실습 '+cfg.no+'</span><b>'+cfg.title+'</b><span class="hl-desk">'+(cfg.desk||'실습대 좌표 (x, y, z)')+'</span></div>'+
   (cfg.img?'<img class="hl-img" src="img/'+cfg.img+'.webp" width="1200" height="900" loading="lazy" decoding="async" alt="'+cfg.imgAlt+'">':'')+'<p class="hl-intro">'+cfg.intro+'</p>'+
   '<div class="hl-body"><div><canvas class="hl-cv" aria-label="'+cfg.aria+'"></canvas><p class="hl-cap">끌어서 돌리고, 두 손가락으로 키워 보세요. <b style="color:#c93030">x</b> · <b style="color:#1f8a4c">y</b> · <b style="color:#2b5fd0">z</b>축</p></div>'+
   '<div class="hl-side"><div class="hl-ctl"></div><table class="hl-tb" aria-label="지금 단계의 좌표와 계산"></table></div></div>'+
   '<div class="hl-talk"><img class="hl-face" alt="" aria-hidden="true"><div class="hl-bub"><span class="hl-name"></span><div class="hl-say" aria-live="polite"></div><div class="hl-task"></div></div></div>'+
   '<div class="hl-ctrl"><button class="bt" type="button" data-k="prev">◀ 이전</button><div class="hl-dots" role="tablist" aria-label="실습 단계"></div><button class="bt primary" type="button" data-k="next">다음 ▶</button><span class="hl-prog"></span></div>';
  L.sc=new Scene(el.querySelector('.hl-cv'),cfg.view||{});L.sc.anim=!!cfg.anim;
  el.querySelector('[data-k=prev]').onclick=function(){L.go(L.i-1);};el.querySelector('[data-k=next]').onclick=function(){L.go(L.i+1);};
  L.go(0);}
Lab.prototype.go=function(i){var L=this,N=L.cfg.steps.length;L.i=Math.max(0,Math.min(N-1,i));var sp=L.cfg.steps[L.i],el=L.el,w=WHO[sp.who];
  if(sp.set)Object.keys(sp.set).forEach(function(k){L.st[k]=sp.set[k];});
  el.querySelector('.hl-face').src=U.spr(sp.m);el.querySelector('.hl-name').innerHTML=w[0]+' <small>· '+(sp.tag||w[1])+'</small>';
  el.querySelector('.hl-talk').style.setProperty('--cc',sp.who==='asst'?'var(--c-asst)':sp.who==='doc'?'var(--c-doc)':sp.who==='you'||sp.who==='x3'?'var(--c-x)':'var(--c-'+sp.who+')');
  el.querySelector('.hl-say').innerHTML=sp.say;
  var dots='';for(var k=0;k<N;k++){var t=L.cfg.steps[k];dots+='<button type="button" role="tab" aria-selected="'+(k===L.i)+'" aria-label="'+(k+1)+'단계" class="'+(k===L.i?'on ':'')+(t.task&&L.solved[k]?'ok ':'')+(t.task?'tk':'')+'" data-d="'+k+'"></button>';}
  var dd=el.querySelector('.hl-dots');dd.innerHTML=dots;[].forEach.call(dd.querySelectorAll('button'),function(b){b.onclick=function(){L.go(+b.dataset.d);};});
  var nt=L.cfg.steps.filter(function(t){return t.task;}).length,ns=Object.keys(L.solved).length;
  el.querySelector('.hl-prog').innerHTML=(L.i+1)+' / '+N+' 단계 · 따라 하기 '+ns+' / '+nt+(ns===nt&&nt?' · <b style="color:var(--gfp)">실습 완료 ✓</b>':'');
  el.querySelector('[data-k=prev]').disabled=L.i===0;el.querySelector('[data-k=next]').disabled=L.i===N-1;
  var ctl=el.querySelector('.hl-ctl');ctl.innerHTML='';
  (sp.ctl?[].concat(sp.ctl):[]).forEach(function(c){var d=document.createElement('label');d.className='glabel';d.innerHTML=c.label+' <input type="range" min="'+c.min+'" max="'+c.max+'" step="'+c.step+'" value="'+L.st[c.key]+'"> <span class="val"></span>';ctl.appendChild(d);
    var r=d.querySelector('input'),vv=d.querySelector('.val');var show=function(){vv.textContent=c.fmt?c.fmt(+r.value):r.value;};show();r.oninput=function(){L.st[c.key]=+r.value;show();L.render();};});
  var tk=el.querySelector('.hl-task');tk.innerHTML='';
  if(sp.task){var q=typeof sp.task==='function'?sp.task(L.st):sp.task;tk.innerHTML='<div class="hl-q"><b>'+(sp.who==='you'?'미션':'따라 해 보기')+'</b> '+q.q+'</div><div class="hl-in"><input type="number" step="any" inputmode="decimal" aria-label="답 입력"'+(L.solved[L.i]?' value="'+q.ans+'"':'')+'><span>'+(q.unit||'')+'</span><button class="bt primary" type="button" data-k="chk">확인</button><button class="bt" type="button" data-k="show">정답 보기</button></div><div class="hl-fb" aria-live="polite">'+(L.solved[L.i]?'<span class="good">✓ '+q.ok+'</span>':'')+'</div>';
    var inp=tk.querySelector('input'),fb=tk.querySelector('.hl-fb');
    var chk=function(){var v=parseFloat(String(inp.value).replace(',','.').replace('−','-'));if(isNaN(v)){fb.innerHTML='숫자를 넣어 주세요.';return;}
      if(Math.abs(v-q.ans)<=q.tol){L.solved[L.i]=1;L.go(L.i);}else fb.innerHTML='<span class="bad">아직이에요.</span> '+q.hint;};
    tk.querySelector('[data-k=chk]').onclick=chk;inp.onkeydown=function(e){if(e.key==='Enter')chk();};
    tk.querySelector('[data-k=show]').onclick=function(){inp.value=q.ans;fb.innerHTML='정답은 <b>'+q.ans+(q.unit||'')+'</b>. '+q.ok+' <small>(직접 맞혀야 완료로 셉니다)</small>';};
    L.check=function(v){inp.value=v;chk();return !!L.solved[L.i];};}
  else L.check=null;
  L.render();};
Lab.prototype.render=function(){var sp=this.cfg.steps[this.i],st=this.st;this.sc.set(function(t){return sp.items(st,t);});var rows=sp.rows?sp.rows(st):[];
  this.el.querySelector('.hl-tb').innerHTML='<tbody>'+rows.map(function(r){return '<tr><th>'+r[0]+'</th><td>'+r[1]+'</td></tr>';}).join('')+'</tbody>';};

/* ── 움직이는 그림: 저절로 도는 3차원 애니메이션. 움직임 줄이기 설정이면 키프레임 그림만 ── */
function Anim(el,cfg){var A=this;el.classList.add('anim');
  el.innerHTML='<div class="an-head"><span class="an-kick">움직이는 그림</span><b>'+cfg.title+'</b></div>'+
    '<div class="an-body"><canvas class="an-cv" aria-label="'+cfg.aria+'"></canvas><img class="an-kf" src="img/'+cfg.kf+'.webp" width="900" height="900" loading="lazy" decoding="async" alt="'+cfg.kfAlt+'"></div>'+
    '<div class="an-ctrl"><button class="bt" type="button" data-k="pp">⏸ 멈춤</button><button class="bt" type="button" data-k="sp">속도 1×</button><button class="bt" type="button" data-k="kf">4장면 그림 보기</button><span class="an-cap">'+cfg.cap+'</span></div>';
  var cv=el.querySelector('.an-cv');A.sc=new Scene(cv,cfg.view||{});A.sc.anim=true;A.sc.rate=1;A.sc.set(cfg.items);
  var pp=el.querySelector('[data-k=pp]'),spb=el.querySelector('[data-k=sp]'),kf=el.querySelector('[data-k=kf]');
  pp.onclick=function(){A.sc.paused=!A.sc.paused;pp.textContent=A.sc.paused?'▶ 재생':'⏸ 멈춤';};
  spb.onclick=function(){A.sc.rate=A.sc.rate===1?2:A.sc.rate===2?0.5:1;spb.textContent='속도 '+A.sc.rate+'×';};
  kf.onclick=function(){el.classList.toggle('show-kf');kf.textContent=el.classList.contains('show-kf')?'움직이는 그림 보기':'4장면 그림 보기';};
  if(U.reduce){el.classList.add('show-kf');pp.disabled=true;spb.disabled=true;kf.disabled=true;}}

return {PI:PI,TAU:TAU,add:add,sub:sub,mul:mul,dot:dot,cross:cross,norm:norm,unit:unit,frame:frame,lineInt:lineInt,surfInt:surfInt,curl:curl,FIELD:FIELD,rectCirc:rectCirc,circCirc:circCirc,noise:noise,
  f2:f2,f3:f3,circlePts:circlePts,Scene:Scene,Lab:Lab,Anim:Anim};
})();
