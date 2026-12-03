/* anims.js — 장마다 '움직이는 그림'(3차원 좌표 애니메이션). 움직임 줄이기 설정이면 키프레임 그림(ch??_keyframes)을 보여 준다. */
var ANIMS=(function(){
'use strict';
var K=SK,PI=K.PI,TAU=K.TAU,F=K.FIELD,EX=[1,0,0],EY=[0,1,0],O=[0,0,0];
var OR='#d9771a',TE='#0f7f86',BL='#2b5fd0',RD='#c93030',PU='#7a3fd6',GR='#1f8a4c',MU='#5b6b7a';
function ax(L){return {t:'axes',len:L||1.4,olab:false};}
function cyc(t,p){return (t%p)/p;}
function ease(u){return u<0.5?2*u*u:1-Math.pow(-2*u+2,2)/2;}
function bar(label,v,max,y,c){return {t:'note',text:label+' '+'█'.repeat(Math.max(0,Math.round(14*v/max)))+' '+K.f2(v),y:y,c:c};}
function ringPts(r,z,dir){var p=K.circlePts([0,0,z||0],EX,EY,r,96);return dir<0?p.slice().reverse():p;}
function parts(n,R,t,w){var o=[];for(var k=0;k<n;k++){var r=R*Math.sqrt((k+0.5)/n),a0=k*2.39996,a=a0+w*t;o.push({t:'pt',p:[r*Math.cos(a),r*Math.sin(a),0.01],c:'rgba(43,95,208,.65)',r:2.6});}return o;}
var A={
 ch1:{title:'물레방아가 돌고, 안쪽 합과 테두리 합이 2π에서 만난다',view:{yaw:-0.6,pitch:0.6,scale:0.3,spin:0.12},cap:'파란 점은 물의 흐름. 물레방아 넷이 같은 속도로 돌고, 아래 두 막대가 같은 값에서 만납니다.',
  items:function(t){var u=Math.min(1,cyc(t,8)*1.6),it=[ax(),{t:'fill',pts:ringPts(1),c:'rgba(15,127,134,.12)'}].concat(parts(70,0.98,t,1));
   [[0.5,0],[-0.4,0.4],[0,-0.6],[0.2,0.55]].forEach(function(p){it.push({t:'wheel',p:[p[0],p[1],0.02],a:t*1.2,r:0.13});});
   it.push({t:'loop',pts:ringPts(1),c:'rgba(217,119,26,'+(0.3+0.7*u)+')',w:2.6,k:4});it.push(bar('안쪽 합',2*PI*u,2*PI,18,TE));it.push(bar('테두리',2*PI*u,2*PI,38,OR));return it;}},
 ch2:{title:'엄지가 뒤집히면 테두리 방향과 부호가 함께 바뀐다',view:{yaw:-0.7,pitch:0.4,scale:0.3,spin:0.1},cap:'파란 엄지(법선)가 위에서 아래로 넘어갈 때, 주황 고리 방향과 값의 부호가 함께 바뀝니다.',
  items:function(t){var u=cyc(t,8),th=PI*ease(u<0.5?u*2:2-u*2),n=[Math.sin(th),0,Math.cos(th)],fr=K.frame(n),c=n[2]>=0?OR:PU;
   return [ax(),{t:'fill',pts:K.circlePts(O,fr[0],fr[1],1,72),c:'rgba(15,127,134,.12)'},{t:'loop',pts:K.circlePts(O,fr[0],fr[1],1,96),c:c,w:2.6,k:4},{t:'arrow',v:K.mul(n,0.95),c:BL,w:2.8,lab:'엄지'},{t:'note',text:'값 = 2π cos θ = '+K.f2(2*PI*Math.cos(th)),c:c}];}},
 ch3:{title:'조각이 늘어날수록 안쪽 화살표 짝이 사라진다',view:{yaw:-0.5,pitch:0.95,scale:0.3,spin:0.05},cap:'1 → 4 → 16 → 64조각. 공유 경계의 화살표 짝은 서로 반대라 지워지고, 바깥 주황 고리만 남습니다.',
  items:function(t){var ph=Math.floor(cyc(t,12)*4),n=[1,2,4,8][ph],fade=1-cyc(t,3),it=[ax(1.5),{t:'fill',pts:[[-1,-1,0],[1,-1,0],[1,1,0],[-1,1,0]],c:'rgba(15,127,134,.10)'}],h=2/n,g=Math.min(0.06,h*0.12);
   if(n>1)for(var i=0;i<n;i++)for(var j=0;j<n;j++){var x0=-1+i*h+g,x1=-1+(i+1)*h-g,y0=-1+j*h+g,y1=-1+(j+1)*h-g;it.push({t:'loop',pts:[[x0,y0,0],[x1,y0,0],[x1,y1,0],[x0,y1,0]],c:TE,w:n>4?1.2:1.8,k:4,alpha:0.25+0.75*fade});}
   it.push({t:'loop',pts:[[-1.1,-1.1,0],[1.1,-1.1,0],[1.1,1.1,0],[-1.1,1.1,0]],c:OR,w:2.6,k:4});it.push({t:'note',text:n*n+'조각 · 지워지는 경계 '+2*n*(n-1)+'개',c:MU});return it;}},
 ch4:{title:'회전판이 돌며 넓이가 채워지고, 테두리 한 바퀴와 함께 2π',view:{yaw:-0.6,pitch:0.6,scale:0.3,spin:0},cap:'커피잔이 테두리를 한 바퀴 도는 동안 청록 부채꼴이 원판을 채웁니다. 두 값이 함께 2π가 됩니다.',
  items:function(t){var u=cyc(t,6),a=u*TAU,pts=[[0,0,0.005]];for(var i=0;i<=48;i++){var b=a*i/48;pts.push([Math.cos(b),Math.sin(b),0.005]);}
   return [ax(),{t:'poly',pts:ringPts(1),c:'rgba(91,107,122,.5)',w:1.4,close:true},{t:'fill',pts:pts,c:'rgba(15,127,134,.35)'},{t:'field',F:F.rot(1),pts:[[0.5,0,0],[0,0.5,0],[-0.5,0,0],[0,-0.5,0],[0.9,0,0],[0,0.9,0],[-0.9,0,0],[0,-0.9,0]],scale:0.3,max:0.3},
     {t:'pt',p:[Math.cos(a),Math.sin(a),0.02],c:PU,r:8,lab:'커피잔'},bar('안쪽 합',2*a/2,TAU,18,TE),bar('테두리',a,TAU,38,OR)];}},
 ch5:{title:'막이 부풀어도 값 게이지는 그대로',view:{yaw:-0.6,pitch:0.35,scale:0.3,spin:0.1},cap:'같은 주황 테두리 위로 막이 평평 → 돔 → 풍선 모양이 되어도 게이지는 2π에 머뭅니다.',
  items:function(t){var u=cyc(t,8),h=1.6*ease(u<0.5?u*2:2-u*2);return [ax(1.6),{t:'surf',r:function(r,a){return [r*Math.cos(a),r*Math.sin(a),h*(1-r*r)];},u:[0,1],v:[0,TAU],nu:10,nv:28,c:'rgba(122,63,214,.18)',edge:'rgba(122,63,214,.3)'},{t:'loop',pts:ringPts(1),c:OR,w:2.8,k:4},{t:'note',text:'돔 높이 '+K.f2(h)+' · 값 6.28 (그대로)',c:TE}];}},
 ch6:{title:'섬이 솟으면 안쪽 테두리가 반대로 돈다',view:{yaw:-0.6,pitch:0.8,scale:0.3,spin:0.05},cap:'개미 두 마리가 물을 늘 왼쪽에 두고 걷습니다. 바깥은 반시계, 섬 둘레는 시계 방향.',
  items:function(t){var u=cyc(t,10),a=0.55*Math.min(1,u*2),it=[ax(),{t:'fill',pts:ringPts(1),c:'rgba(43,95,208,.14)'}];if(a>0.02)it.push({t:'fill',pts:ringPts(a),c:'#e9dcc0',stroke:'#b49a6a'});
   it.push({t:'loop',pts:ringPts(1),c:OR,w:2.6,k:4});if(a>0.1){it.push({t:'loop',pts:ringPts(a,0,-1),c:TE,w:2.4,k:3});var b=-t*0.9;it.push({t:'pt',p:[a*Math.cos(b),a*Math.sin(b),0.02],c:'#16212b',r:4,lab:'개미'});}
   var c=t*0.6;it.push({t:'pt',p:[Math.cos(c),Math.sin(c),0.02],c:'#16212b',r:4,lab:'개미'});it.push({t:'note',text:'물 위 회전 합 = 2π(1 − a²) = '+K.f2(2*PI*(1-a*a)),c:MU});return it;}},
 ch7:{title:'곡면이 내려앉아 평면이 되고, 위에서 내려다본다',view:{yaw:-0.5,pitch:0.4,scale:0.3},cap:'돔이 바닥으로 내려앉으면 회전의 위쪽 성분만 남습니다(그린 정리). 카메라가 하늘로 올라갑니다.',
  items:function(t){var u=cyc(t,9),h=0.9*(1-ease(Math.min(1,u*1.6))),sc=this;var pitch=0.4+(1.45-0.4)*ease(Math.min(1,Math.max(0,u*1.6-0.4)));ANIMS._s7&&(ANIMS._s7.pitch=pitch);
   return [ax(1.5),{t:'surf',r:function(x,y){return [x,y,h*(1-x*x)*(1-y*y)];},u:[-1,1],v:[-1,1],nu:12,nv:12,c:'rgba(31,138,76,.16)',edge:'rgba(31,138,76,.3)'},{t:'field',F:F.rot(1),pts:[[-0.6,-0.6,0],[0.6,-0.6,0],[0.6,0.6,0],[-0.6,0.6,0],[0,0,0]].map(function(p){return [p[0],p[1],h*(1-p[0]*p[0])*(1-p[1]*p[1])];}),scale:0.3,max:0.25},{t:'loop',pts:[[-1,-1,0],[1,-1,0],[1,1,0],[-1,1,0]],c:OR,w:2.6,k:4}];}},
 ch8:{title:'가운데 급수관에서 솟은 물이 겉면으로 고르게 나간다',view:{yaw:-0.6,pitch:0.3,scale:0.28,spin:0.12},cap:'점선 공을 키워도 지나가는 화살표 수는 같습니다. 원천이 공 안에만 있으면 나가는 양 = 솟는 양.',
  items:function(t){var R=1+0.4*Math.sin(t*0.5),it=[ax(1.8),{t:'surf',r:function(th,ph){return [R*Math.sin(th)*Math.cos(ph),R*Math.sin(th)*Math.sin(ph),R*Math.cos(th)];},u:[0,PI],v:[0,TAU],nu:8,nv:16,c:'rgba(43,95,208,.06)',edge:'rgba(43,95,208,.22)'},{t:'pt',p:O,c:PU,r:8,lab:'급수관'}];
   for(var k=0;k<20;k++){var th=Math.acos(1-2*(k+0.5)/20),ph=k*2.39996,d=[Math.sin(th)*Math.cos(ph),Math.sin(th)*Math.sin(ph),Math.cos(th)],s=cyc(t*0.6+k*0.13,1)*1.5;it.push({t:'pt',p:K.mul(d,s),c:'rgba(43,95,208,.7)',r:3});it.push({t:'arrow',from:K.mul(d,R),v:K.mul(d,0.25),c:'rgba(217,119,26,.75)',w:1.5,hs:6});}
   it.push({t:'note',text:'공 반지름 '+K.f2(R)+' · 나가는 양 1.00',c:MU});return it;}},
 ch9:{title:'카트가 오를수록 블록 탑이 자라 꼭대기 높이와 같아진다',view:{yaw:-0.6,pitch:0.3,scale:0.22,cz:0.6,spin:0.08},cap:'구간마다 오른 높이(기울기 × 길이)를 블록으로 쌓으면, 탑의 높이 = 끝 높이 − 처음 높이.',
  items:function(t){var T=4,u=cyc(t,8),s=T*Math.min(1,u*1.2),pts=[],i,it=[ax(1.5)];for(i=0;i<=80;i++){var a=T*i/80;pts.push([Math.cos(a),Math.sin(a),0.3*a]);}it.push({t:'poly',pts:pts,c:'#8a5a1c',w:3});
   var n=8,dz=0.3*T/n;for(i=0;i<n;i++){if(T*(i+1)/n>s+1e-9)break;it.push({t:'seg',a:[1.5,0,i*dz],b:[1.5,0,(i+1)*dz],c:i%2?TE:OR,w:8});}
   it.push({t:'pt',p:[Math.cos(s),Math.sin(s),0.3*s],c:RD,r:7,lab:'카트'});it.push({t:'note',text:'탑 높이 '+K.f2(Math.floor(s/(T/n)+1e-9)*dz)+' / 꼭대기 1.20',c:MU});return it;}},
 ch10:{title:'선이 면이 되고, 면이 휘어 돔이 되고, 돔이 닫혀 공이 된다',view:{yaw:-0.6,pitch:0.4,scale:0.28,spin:0.1},cap:'안(M)은 청록, 테두리(∂M)는 주황. 차원이 바뀌어도 "안의 합 = 테두리의 합"은 같은 꼴입니다.',
  items:function(t){var u=cyc(t,12),ph=Math.floor(u*4),v=ease((u*4)%1),it=[ax(1.5)];
   if(ph===0){var e=[-0.8+1.6*v,0,0];it.push({t:'seg',a:[-0.8,0,0],b:e,c:TE,w:5},{t:'pt',p:[-0.8,0,0],c:OR,r:7},{t:'pt',p:e,c:OR,r:7});it.push({t:'note',text:'1차원: 선분과 양 끝점',c:MU});}
   else if(ph===1){var w=0.05+0.95*v;it.push({t:'fill',pts:[[-0.8,-w,0],[0.8,-w,0],[0.8,w,0],[-0.8,w,0]],c:'rgba(15,127,134,.25)'},{t:'loop',pts:[[-0.8,-w,0],[0.8,-w,0],[0.8,w,0],[-0.8,w,0]],c:OR,w:2.4,k:4});it.push({t:'note',text:'2차원: 평면 조각과 테두리 고리',c:MU});}
   else if(ph===2){var h=v;it.push({t:'surf',r:function(r,a){return [r*Math.cos(a),r*Math.sin(a),h*(1-r*r)];},u:[0,1],v:[0,TAU],nu:8,nv:24,c:'rgba(15,127,134,.22)',edge:'rgba(15,127,134,.3)'},{t:'loop',pts:ringPts(1),c:OR,w:2.6,k:4});it.push({t:'note',text:'휜 2차원: 돔과 테두리',c:MU});}
   else {var c=v;it.push({t:'surf',r:function(th,p){return [Math.sin(th)*Math.cos(p),Math.sin(th)*Math.sin(p),Math.cos(th)];},u:[0,PI*(0.5+0.5*c)],v:[0,TAU],nu:10,nv:24,c:'rgba(217,119,26,.18)',edge:'rgba(217,119,26,.4)'});it.push({t:'note',text:'3차원: 공(부피)과 겉껍질',c:MU});}
   return it;}},
 ch11:{title:'구역을 나눌수록 빛나는 구역이 좁아진다',view:{yaw:-0.3,pitch:1.05,scale:0.17},cap:'담장 1구역 → 4 → 16 → 64구역. 드론은 구역 테두리만 돕니다. 위치는 좁혀지고 비행 거리는 늘어납니다.',
  items:function(t){var ph=Math.floor(cyc(t,12)*4),k=[1,2,4,8][ph],cs=LABS.circs(k),it=[ax(2.4),{t:'fill',pts:[[-2,-2,0],[2,-2,0],[2,2,0],[-2,2,0]],c:'rgba(31,138,76,.08)'}];
   cs.forEach(function(c){it.push({t:'fill',pts:[[c.x0,c.y0,0],[c.x1,c.y0,0],[c.x1,c.y1,0],[c.x0,c.y1,0]],c:c.v>0.5?'rgba(217,119,26,.35)':'rgba(0,0,0,0)'},{t:'poly',pts:[[c.x0,c.y0,0],[c.x1,c.y0,0],[c.x1,c.y1,0],[c.x0,c.y1,0]],c:'rgba(22,33,43,.3)',w:1,close:true});});
   var u=cyc(t,3),c0=cs[cs.length-1],per=[[c0.x0,c0.y0],[c0.x1,c0.y0],[c0.x1,c0.y1],[c0.x0,c0.y1]],s=u*4,i=Math.floor(s),f=s-i,a=per[i],b=per[(i+1)%4];
   it.push({t:'pt',p:[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,0.3],c:GR,r:6,lab:'드론'},{t:'note',text:k*k+'구역 · 비행 거리 '+16*k,c:MU});return it;}},
 ch12:{title:'한 곳이 새면 그 묶음이 노랗게 켜진다',view:{yaw:-0.4,pitch:0.35,scale:0.3,spin:0.15},cap:'겉면을 8묶음으로 나눈 센서. 3번 묶음에서 물방울이 새면 그 묶음만 정상 범위를 벗어납니다.',
  items:function(t){var u=cyc(t,8),on=u>0.4,lp=(2+0.5)*PI/4,it=[ax(1.6),{t:'surf',r:function(th,ph){return [Math.sin(th)*Math.cos(ph),Math.sin(th)*Math.sin(ph),Math.cos(th)];},u:[0.15,PI-0.15],v:[0,TAU],nu:8,nv:32,c:function(i,j){var g=Math.floor(j/4);return on&&g===2?'rgba(217,119,26,.6)':(g%2?'rgba(15,127,134,.14)':'rgba(43,95,208,.10)');},edge:'rgba(22,33,43,.12)'}];
   if(u>0.2){var d=(u-0.2)*1.2;it.push({t:'pt',p:[Math.cos(lp)*(0.95+d*0.3),Math.sin(lp)*(0.95+d*0.3),0.3-d*0.8],c:'rgba(43,95,208,.9)',r:4,lab:'물방울'});}return it;}},
 ch13:{title:'흐름이 장애물에 휘어 소용돌이가 생기고 그 구역에 경보',view:{yaw:-0.3,pitch:1.05,scale:0.17},cap:'왼쪽에서 오른쪽으로 걷는 사람들(회색 점). 소용돌이가 있는 구역만 회전 값이 기준을 넘습니다.',
  items:function(t){var it=[ax(2.4)],rs=LABS.regions(1);rs.forEach(function(r){it.push({t:'fill',pts:[[r.x0,r.y0,0],[r.x1,r.y0,0],[r.x1,r.y1,0],[r.x0,r.y1,0]],c:r.real?'rgba(217,119,26,'+(0.2+0.2*Math.sin(t*3))+')':'rgba(31,138,76,.05)'},{t:'poly',pts:[[r.x0,r.y0,0],[r.x1,r.y0,0],[r.x1,r.y1,0],[r.x0,r.y1,0]],c:'rgba(22,33,43,.25)',w:1,close:true});});
   var V=F.lamb(2.4,0.6,0.4,0.35);for(var k=0;k<90;k++){var y=-1.9+3.8*((k*0.618)%1),x=-2+((k*0.377+t*0.12)%1)*4,p=[x,y,0],v=V(p);p=[x+v[0]*0.15,y+v[1]*0.15,0.02];it.push({t:'pt',p:p,c:'rgba(91,107,122,.75)',r:2.4});}
   it.push({t:'pt',p:[0.25,0.1,0.05],c:'#7a6a55',r:9,lab:'장애물'});return it;}}
};
function mountAll(){Object.keys(A).forEach(function(k){var el=document.querySelector('[data-anim="'+k+'"]');if(!el)return;var n=k.slice(2),pad=('0'+n).slice(-2),cfg=A[k];
  var an=new SK.Anim(el,{title:cfg.title,view:cfg.view,items:cfg.items,cap:cfg.cap,kf:'ch'+pad+'_keyframes',kfAlt:'움직이는 그림의 네 장면 미리보기: '+cfg.title,aria:'3차원 좌표 애니메이션: '+cfg.title});if(k==='ch7')ANIMS._s7=an.sc;});}
return {A:A,mountAll:mountAll};
})();
