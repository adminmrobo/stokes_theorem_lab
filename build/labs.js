/* labs.js — 13개 장의 '하루 따라 하기' 3차원 실습. SK(stkcore.js)가 먼저 있어야 한다.
   모든 값은 이 파일 안의 공식과 수치 적분으로 계산한다(code/check_numbers.js에서 같은 공식을 검산). */
var LABS=(function(){
'use strict';
var K=SK,PI=K.PI,TAU=K.TAU,f2=K.f2,f3=K.f3,F=K.FIELD;
var OR='#d9771a',TE='#0f7f86',BL='#2b5fd0',RD='#c93030',PU='#7a3fd6',GR='#1f8a4c',MU='#5b6b7a';
var UPZ=[0,0,1],EX=[1,0,0],EY=[0,1,0],O=[0,0,0];
function fx(x){return (Math.abs(x)<5e-4?0:x);}
function ax(o){return {t:'axes',len:(o&&o.len)||1.4,olab:o&&o.olab};}
function disk(r,z,c,a){return {t:'fill',pts:K.circlePts([0,0,z||0],EX,EY,r,72),c:c||'rgba(15,127,134,.13)',alpha:a};}
function rim(r,z,c,dir,k){var p=K.circlePts([0,0,z||0],EX,EY,r,96);if(dir<0)p=p.slice().reverse();return {t:'loop',pts:p,c:c||OR,w:2.6,k:k||4};}
function gridPts(L,n,z){var o=[];for(var i=0;i<n;i++)for(var j=0;j<n;j++)o.push([-L+2*L*i/(n-1),-L+2*L*j/(n-1),z||0]);return o;}
function diskPts(R,n,z){return gridPts(R,n,z).filter(function(p){return p[0]*p[0]+p[1]*p[1]<=R*R*1.0001;});}
function piStr(v){var k=v/PI;return f2(v)+(Math.abs(k-Math.round(k*4)/4)<1e-6&&Math.abs(k)>1e-9?' (= '+(Math.round(k*4)/4)+'π)':'');}

/* ① 급류 수조 — 물레방아로 회전 읽기 */
var G1c=function(r){return (2-2*r*r)*Math.exp(-r*r);};   /* 가운데가 빠른 소용돌이의 회전 */
var C1=K.circCirc(F.rot(1),1,0),C1g=K.circCirc(F.gauss,1,0);
function ch1(){return {no:'①',title:'물레방아를 띄워 회전 읽기 — 안쪽 합과 테두리 한 바퀴',img:'ch01_lab',imgAlt:'3차원 좌표 상자 안 원판에 하루가 물레방아를 놓아 시범을 보이고, 시아는 똑같이, 모아는 가장자리에 놓아 본다',
 aria:'z = 0 위 원판 수조와 흐름 화살표, 물레방아',view:{yaw:-0.6,pitch:0.62,scale:0.3},anim:true,
 intro:'수조를 z = 0 위의 반지름 1 원판으로 놓습니다. 하루가 먼저 해 보이고, 시아는 똑같이, 모아는 조건 하나를 바꿔 따라 합니다. 숫자를 넣고 "확인"을 누르세요.',
 st:{x:0.5,y:0,r:0.5,g:0},
 steps:[
 {who:'asst',m:'asst_e13',say:'흐름은 F = (−y, x, 0)이에요. 점 (0.5, 0, 0)에서 화살표는 (0, 0.5, 0) — 원을 따라 반시계로 돌아요. 물레방아를 놓으면 <b>1초에 1라디안</b>씩 돌아요.',
  items:function(st,t){return w1(F.rot(1),[[0.5,0,0]],t,1);},rows:function(){return [['자리 (x, y, z)','(0.50, 0.00, 0.00)'],['흐름 F = (−y, x, 0)','(0.00, 0.50, 0.00)'],['물레방아 속도','1 라디안/초'],['회전 = 속도 × 2','2']];}},
 {who:'sia',m:'sia_e09',say:'저는 자리를 바꿔 볼게요. 슬라이더로 물레방아를 옮겨도 속도가 그대로인지 봐요.',ctl:[{key:'x',label:'x 자리',min:-0.8,max:0.8,step:0.1,fmt:f2},{key:'y',label:'y 자리',min:-0.8,max:0.8,step:0.1,fmt:f2}],
  task:{q:'물레방아가 1초에 1라디안 돌 때, 그 자리의 회전 값(속도 × 2)은?',ans:2,tol:0.01,hint:'"회전 = 물레방아 속도 × 2"예요.',ok:'회전 2. 이 흐름은 수조 어디서나 회전이 2로 같아요.'},
  items:function(st,t){return w1(F.rot(1),[[st.x,st.y,0]],t,1);},rows:function(st){var c=K.curl(F.rot(1),[st.x,st.y,0]);return [['자리',f2(st.x)+', '+f2(st.y)],['물레방아 속도','1 라디안/초'],['회전 (수치 미분)',f3(c[2])]];}},
 {who:'moa',m:'moa_e09',say:'저는 흐름을 바꿔요! 가운데가 더 세게 도는 소용돌이 G = (−y, x, 0)·e<sup>−r²</sup>예요. 물레방아를 가운데서 바깥으로 옮기면…',set:{g:1},ctl:[{key:'r',label:'가운데에서 거리 r',min:0,max:1,step:0.1,fmt:f2}],
  task:{q:'r = 0.5에서 회전 값은? (소수 둘째 자리)',ans:1.17,tol:0.02,hint:'표의 "회전" 줄을 보세요. 공식 (2 − 2r²)·e<sup>−r²</sup>에 0.5를 넣어도 돼요.',ok:'1.17. 가운데(2.00)보다 약하고, r = 1에서는 0이 돼요. 자리마다 회전이 다를 수 있어요.'},
  items:function(st,t){return w1(F.gauss,[[st.r,0,0]],t,G1c(st.r)/2);},rows:function(st){return [['자리','('+f2(st.r)+', 0, 0)'],['회전 (2 − 2r²)·e<sup>−r²</sup>',f2(G1c(st.r))],['물레방아 속도 = 회전 ÷ 2',f2(G1c(st.r)/2)+' 라디안/초']];}},
 {who:'you',m:'x3_e13',tag:'X3가 채점',say:'이제 여러분 차례예요. 처음 흐름 F = (−y, x, 0)에서 <b>테두리를 한 바퀴</b> 돌며 흐름이 미는 양을 모두 더하면?',set:{g:0},
  task:{q:'반지름 1 테두리의 순환량은? (소수 둘째 자리)',ans:6.28,tol:0.02,hint:'안쪽 회전 2를 원판 넓이 π에 곱해도 같은 값이 나와야 해요.',ok:'6.28 = 2π. 안쪽 합(2 × π)과 테두리 한 바퀴가 같아요!'},
  items:function(st,t){return w1(F.rot(1),[[0.5,0,0],[-0.3,0.5,0],[0,-0.6,0]],t,1,true);},rows:function(){return [['안쪽 합: 회전 2 × 넓이 π',f2(2*PI)],['테두리 한 바퀴 (수치 적분)',f2(C1)]];}},
 {who:'doc',m:'doc_e12',say:'모아의 소용돌이에서도 해 볼까요? 안쪽 합(자리마다 다른 회전을 다 더함)과 테두리 한 바퀴가 모두 <b>2π/e ≈ 2.31</b>로 같습니다. 회전이 자리마다 달라도 같아진다는 것, 이것이 스토크스 정리입니다.',
  items:function(st,t){return w1(F.gauss,[[0,0,0],[0.5,0,0],[0.9,0,0]],t,null,true);},rows:function(){var inner=K.surfInt(function(p){return K.curl(F.gauss,p);},function(r,a){return [r*Math.cos(a),r*Math.sin(a),0];},0,1,0,TAU,60,120);return [['안쪽 합 (회전을 넓이로 더함)',f2(inner)],['테두리 한 바퀴',f2(C1g)],['2π ÷ e',f2(TAU/Math.E)]];}}
 ]};}
function w1(Fn,wheels,t,spin,showRim){var it=[ax({olab:false}),disk(1),{t:'field',F:Fn,pts:diskPts(0.9,7,0),scale:0.35,max:0.25}];
  wheels.forEach(function(p){var c=K.curl(Fn,p)[2];it.push({t:'wheel',p:p,a:(spin==null?c/2:c/2)*t*1.2,r:0.13});});
  it.push(showRim?rim(1,0,OR,1,4):{t:'poly',pts:K.circlePts(O,EX,EY,1,96),c:'rgba(217,119,26,.45)',w:1.6,close:true});return it;}

/* ② 회전목마 — 오른손 규칙 */
function ch2(){return {no:'②',title:'엄지(법선) 세우기 — 테두리 방향과 부호',img:'ch02_lab',imgAlt:'하루가 엄지를 법선 화살표에 맞추고, 시아는 따라 하고, 모아는 법선을 뒤집어 테두리 방향이 바뀌는 걸 본다',
 aria:'기울일 수 있는 원판과 법선 화살표, 테두리 방향 화살표',view:{yaw:-0.7,pitch:0.45,scale:0.3},
 intro:'반지름 1 원판을 기울여 봅니다. 파란 화살표가 법선(곡면에 수직인 화살표, 오른손 엄지)이고, 주황 고리가 그에 맞춘 테두리 방향(나머지 손가락)입니다.',
 st:{th:0},
 steps:[
 {who:'asst',m:'asst_e16',say:'엄지를 위(+z)로 세우면 손가락은 <b>위에서 볼 때 반시계</b>로 감겨요. 회전이 (0, 0, 2)인 흐름에서 원판 값은 2 × π × cos 0° = 2π예요.',items:function(st){return tilt(0);},rows:function(){return rows2(0);}},
 {who:'sia',m:'sia_e13',say:'저도 똑같이 엄지를 위로. 하루와 같은 방향, 같은 값이 나오는지 확인할게요.',task:{q:'엄지가 +z일 때 원판 값은? (소수 둘째 자리)',ans:6.28,tol:0.02,hint:'2 × π × cos 0°예요.',ok:'6.28. 같은 규칙이면 같은 값이에요.'},items:function(){return tilt(0);},rows:function(){return rows2(0);}},
 {who:'moa',m:'moa_e09',say:'저는 엄지를 거꾸로 뒤집어 볼래요! 슬라이더를 180°까지 밀면…',ctl:[{key:'th',label:'엄지 기울기',min:0,max:180,step:15,fmt:function(v){return v+'°';}}],set:{th:180},
  items:function(st){return tilt(st.th);},rows:function(st){return rows2(st.th);}},
 {who:'asst',m:'asst_e19',tag:'설명',say:'모아 말대로예요. 엄지(법선)를 뒤집으면 테두리 방향도 뒤집히고, <b>두 값의 부호가 함께</b> 바뀌어요(−2π). 그래서 양쪽 식이 계속 같아요. 방향만 한 규칙으로 맞추면 됩니다.',set:{th:180},items:function(st){return tilt(180);},rows:function(){return rows2(180);}},
 {who:'you',m:'x3_e13',tag:'X3가 채점',say:'여러분 차례. 엄지를 60° 기울이면 원판 값은 얼마일까요?',set:{th:60},ctl:[{key:'th',label:'엄지 기울기',min:0,max:180,step:15,fmt:function(v){return v+'°';}}],
  task:{q:'엄지 60°일 때 원판 값은? (소수 둘째 자리)',ans:3.14,tol:0.02,hint:'2 × π × cos 60°, cos 60° = 0.5예요.',ok:'3.14 = π. 기울수록 위로 솟는 회전을 덜 받아요.'},items:function(st){return tilt(st.th);},rows:function(st){return rows2(st.th);}}
 ]};}
function nOf(th){var a=th*PI/180;return [Math.sin(a),0,Math.cos(a)];}
function tilt(th){var n=nOf(th),fr=K.frame(n),it=[ax({len:1.5}),{t:'fill',pts:K.circlePts(O,fr[0],fr[1],1,72),c:'rgba(15,127,134,.12)'},{t:'arrow',v:[0,0,0.9],from:[-1.25,-1.25,0],c:'rgba(122,63,214,.6)',lab:'회전 (0,0,2)',w:1.8}];
  it.push({t:'loop',pts:K.circlePts(O,fr[0],fr[1],1,96),c:OR,w:2.6,k:4});it.push({t:'arrow',v:K.mul(n,0.95),c:BL,lab:'엄지 n',w:2.8});return it;}
function rows2(th){var n=nOf(th),circ=K.lineInt(F.rot(1),function(t){var fr=K.frame(n);return K.add(K.mul(fr[0],Math.cos(t)),K.mul(fr[1],Math.sin(t)));},0,TAU,720);
  return [['엄지 n',f2(fx(n[0]))+', 0, '+f2(fx(n[2]))],['회전 · n = 2 × cos '+th+'°',f2(fx(2*n[2]))],['원판 값 = 2π cos '+th+'°',f2(fx(TAU*n[2]))],['테두리 한 바퀴 (수치 적분)',f2(fx(circ))]];}

/* ③ 범퍼카 바닥 — 조각 나누기 */
function ch3(){return {no:'③',title:'바닥 조각 나누기 — 공유 경계는 서로 지워진다',img:'ch03_lab',imgAlt:'하루가 원판을 더 잘게 나누고, 시아는 조각을 세고, 모아는 화살표 하나를 일부러 뒤집어 경고 불꽃이 튄다',
 aria:'z = 0 위 정사각 바닥을 조각으로 나눈 그림과 조각마다 도는 고리',view:{yaw:-0.5,pitch:0.85,scale:0.3},
 intro:'범퍼카 바닥을 x, y가 −1부터 1까지인 정사각형(넓이 4)으로 놓습니다. 흐름은 F = (−y, x, 0), 회전은 어디서나 2입니다.',
 st:{n:2,flip:0},
 steps:[
 {who:'asst',m:'asst_e13',say:'바닥을 2 × 2 = 4조각으로 나눴어요. 조각마다 반시계 고리를 돌면 값은 회전 2 × 넓이 1 = 2. 네 조각을 더하면 8이에요.',set:{n:2,flip:0},items:function(st){return tiles(st.n,0);},rows:function(st){return rows3(st.n,0);}},
 {who:'sia',m:'sia_e09',say:'저는 더 잘게 나눠 볼게요. 슬라이더로 4 × 4, 8 × 8까지.',ctl:[{key:'n',label:'한 변 조각 수',min:1,max:8,step:1}],set:{n:4,flip:0},
  task:{q:'몇 조각으로 나누든 조각 값을 모두 더하면?',ans:8,tol:0.01,hint:'표의 "조각 값 합"을 보세요.',ok:'8. 바깥 테두리 한 바퀴 값과 같아요.'},items:function(st){return tiles(st.n,0);},rows:function(st){return rows3(st.n,0);}},
 {who:'moa',m:'moa_e09',say:'저는 조각 하나의 고리를 일부러 거꾸로 돌려 볼게요! (빨간 조각)',set:{n:2,flip:1},items:function(st){return tiles(st.n,1);},rows:function(st){return rows3(st.n,1);}},
 {who:'asst',m:'asst_e19',tag:'설명',say:'거꾸로 돈 조각은 이웃과 <b>같은 방향</b>으로 공유 경계를 지나서 지워지지 않아요. 합도 8 − 4 = 4로 틀어져요. 모든 조각이 같은 규칙(반시계)으로 돌아야 안쪽 경계가 짝지어 사라집니다.',set:{n:2,flip:1},items:function(st){return tiles(2,1);},rows:function(){return rows3(2,1);}},
 {who:'you',m:'x3_e13',tag:'X3가 채점',say:'여러분 차례. 4 × 4로 나눴을 때, 서로 지워지는 공유 경계는 몇 개일까요?',set:{n:4,flip:0},
  task:{q:'4 × 4 조각의 공유 경계 수는?',ans:24,tol:0.01,hint:'가로줄 사이 경계 3줄 × 4개, 세로줄 사이 경계 3줄 × 4개.',ok:'24개. 모두 짝지어 지워지고 바깥 경계 16개만 남아요.'},items:function(st){return tiles(4,0);},rows:function(){return rows3(4,0).slice(0,3);}}
 ]};}
function tiles(n,flip){var it=[ax({len:1.5,olab:false}),{t:'fill',pts:[[-1,-1,0],[1,-1,0],[1,1,0],[-1,1,0]],c:'rgba(15,127,134,.10)'}],h=2/n,g=Math.min(0.08,h*0.14);
  for(var i=0;i<n;i++)for(var j=0;j<n;j++){var x0=-1+i*h+g,x1=-1+(i+1)*h-g,y0=-1+j*h+g,y1=-1+(j+1)*h-g,bad=flip&&i===0&&j===n-1,p=[[x0,y0,0],[x1,y0,0],[x1,y1,0],[x0,y1,0]];if(bad)p.reverse();
    it.push({t:'loop',pts:p,c:bad?RD:TE,w:n>4?1.4:2,k:4});}
  it.push({t:'loop',pts:[[-1.12,-1.12,0],[1.12,-1.12,0],[1.12,1.12,0],[-1.12,1.12,0]],c:OR,w:2.6,k:4});return it;}
function rows3(n,flip){var v=2*(2/n)*(2/n),sum=n*n*v-(flip?2*v:0);return [['조각 수',n+' × '+n+' = '+n*n],['조각 하나 값 (회전 2 × 넓이)',f2(v)],['공유 경계 (지워짐)',String(2*n*(n-1))],['바깥 경계 (남음)',String(4*n)],['조각 값 합',f2(sum)],['바깥 테두리 한 바퀴',f2(K.rectCirc(F.rot(1),-1,1,-1,1,200))]];}

/* ④ 커피잔 — 회전 × 넓이 */
function ch4(){return {no:'④',title:'커피잔 회전판 — 반지름과 속도를 바꿔 2π 만들기',img:'ch04_lab',imgAlt:'하루가 반지름 다이얼을 1로, 시아도 같게, 모아는 2로 돌려 훨씬 큰 원판이 빛난다',
 aria:'z = 0 위 회전판과 속도 화살표',view:{yaw:-0.6,pitch:0.6,scale:0.24},anim:true,
 intro:'회전판이 1초에 ω(오메가) 라디안 돌면 바닥 속도는 F = ω(−y, x, 0), 회전은 2ω입니다. 테두리 값 = 2ω × 넓이 πr².',
 st:{r:1,w:1},
 steps:[
 {who:'asst',m:'asst_e16',say:'반지름 1, 속도 1이면 2 × 1 × π × 1² = <b>2π ≈ 6.28</b>. 테두리를 실제로 한 바퀴 더해도 같아요.',set:{r:1,w:1},items:function(st,t){return cup(st,t);},rows:function(st){return rows4(st);}},
 {who:'sia',m:'sia_e04',say:'저도 반지름 1, 속도 1로 맞췄어요.',set:{r:1,w:1},task:{q:'하루와 같은 설정의 값은? (소수 둘째 자리)',ans:6.28,tol:0.02,hint:'2 × 1 × π × 1².',ok:'6.28. 같은 설정이면 같은 값!'},items:function(st,t){return cup(st,t);},rows:function(st){return rows4(st);}},
 {who:'moa',m:'moa_e24',say:'저는 반지름만 2로 키울래요! 그랬더니 값이 4배로 뛰었어요.',set:{r:2,w:1},items:function(st,t){return cup(st,t);},rows:function(st){return rows4(st);}},
 {who:'asst',m:'asst_e19',tag:'설명',say:'반지름이 2배면 넓이 πr²은 <b>4배</b>(8π ≈ 25.13)예요. 회전은 그대로 2라서, 값은 넓이에 정비례해요.',set:{r:2,w:1},items:function(st,t){return cup(st,t);},rows:function(st){return rows4(st);}},
 {who:'you',m:'x3_e13',tag:'X3가 채점',say:'여러분 차례. 속도 ω = 1로 두고 반지름을 움직여 값 <b>4π ≈ 12.57</b>을 만들어 보세요.',set:{r:1,w:1},ctl:[{key:'r',label:'반지름 r',min:0.5,max:2,step:0.01,fmt:f2},{key:'w',label:'속도 ω',min:0.5,max:2,step:0.5,fmt:f2}],
  task:{q:'ω = 1일 때 값이 4π가 되는 반지름 r은? (소수 둘째 자리)',ans:1.41,tol:0.02,hint:'2π r² = 4π → r² = 2.',ok:'r = √2 ≈ 1.41. 넓이가 2배가 되는 반지름이에요.'},items:function(st,t){return cup(st,t);},rows:function(st){return rows4(st);}}
 ]};}
function cup(st,t){var r=st.r,w=st.w,a=w*t;return [ax({len:2.2}),disk(r,0,'rgba(15,127,134,.12)'),{t:'field',F:F.rot(w),pts:diskPts(r*0.9,7,0),scale:0.3,max:0.35},rim(r,0,OR,1,4),
  {t:'pt',p:[r*Math.cos(a),r*Math.sin(a),0.02],c:PU,r:7,lab:'커피잔'}];}
function rows4(st){var v=2*st.w*PI*st.r*st.r;return [['회전 2ω',f2(2*st.w)],['넓이 πr²',f2(PI*st.r*st.r)],['안쪽 합 2ω × πr²',f2(v)],['테두리 한 바퀴 (수치 적분)',f2(K.circCirc(F.rot(st.w),st.r,0))]];}

/* ⑤ 돔 천막 vs 덮개 */
function domeR(h){return function(r,a){return [r*Math.cos(a),r*Math.sin(a),h*(1-r*r)];};}
function domeFlux(h){return K.surfInt(function(p){return K.curl(F.rot(1),p);},domeR(h),0,1,0,TAU,40,80);}
function ch5(){return {no:'⑤',title:'돔 높이 바꾸기 — 같은 테두리면 같은 값',img:'ch05_lab',imgAlt:'하루가 막을 돔으로 부풀리고, 시아는 같은 높이로, 모아는 가운데 소용돌이 기둥을 켜서 두 값이 어긋난다',
 aria:'같은 테두리 위의 평평한 덮개와 돔 곡면',view:{yaw:-0.6,pitch:0.4,scale:0.3},
 intro:'테두리는 z = 0의 반지름 1 원으로 고정하고, 그 위에 높이 h인 돔 z = h(1 − x² − y²)을 씌웁니다. 흐름은 F = (−y, x, 0).',
 st:{h:0,k:0},
 steps:[
 {who:'asst',m:'asst_e13',say:'h = 0이면 평평한 덮개예요. 덮개를 지나는 회전 값은 2π ≈ 6.28.',set:{h:0,k:0},items:function(st){return dome(st);},rows:function(st){return rows5(st);}},
 {who:'sia',m:'sia_e09',say:'저는 돔을 높이 1까지 부풀려 볼게요.',set:{h:1,k:0},ctl:[{key:'h',label:'돔 높이 h',min:0,max:1.5,step:0.1,fmt:f2}],
  task:{q:'높이 1인 돔을 지나는 회전 값은? (소수 둘째 자리)',ans:6.28,tol:0.03,hint:'표의 "돔 곡면 값"을 보세요.',ok:'6.28. 돔 모양이 바뀌어도 테두리가 같으니 값도 같아요.'},items:function(st){return dome(st);},rows:function(st){return rows5(st);}},
 {who:'moa',m:'moa_e09',say:'저는 천막 기둥 자리(z축)에 소용돌이 기둥을 켤래요!',set:{h:1,k:1},items:function(st){return dome(st);},rows:function(st){return rows5(st);}},
 {who:'asst',m:'asst_e19',tag:'설명',say:'기둥 소용돌이 (−y, x, 0)/(x² + y²)는 <b>z축 위에서 값이 정해지지 않아요</b>. 곡면이 그 줄을 지나니 정리의 조건(곡면 근처에서 매끄러울 것)이 깨졌어요. 테두리는 12.57인데 곡면 쪽은 6.28로 어긋나요.',set:{h:1,k:1},items:function(st){return dome(st);},rows:function(st){return rows5(st);}},
 {who:'you',m:'x3_e13',tag:'X3가 채점',say:'여러분 차례. 기둥 소용돌이 세기 k를 움직여 돔과 테두리 값이 다시 같아지게 하세요.',set:{h:1,k:1},ctl:[{key:'k',label:'기둥 소용돌이 세기 k',min:0,max:1,step:0.5,fmt:f2},{key:'h',label:'돔 높이 h',min:0,max:1.5,step:0.1,fmt:f2}],
  task:{q:'두 값이 같아지는 k는?',ans:0,tol:0.01,hint:'정의되지 않는 줄이 사라져야 해요.',ok:'k = 0. 곡면 근처에서 흐름이 매끄러워야 정리를 쓸 수 있어요.'},items:function(st){return dome(st);},rows:function(st){return rows5(st);}}
 ]};}
function dome(st){var it=[ax({len:1.4})];if(st.h>0.01)it.push({t:'surf',r:domeR(st.h),u:[0,1],v:[0,TAU],nu:10,nv:28,c:'rgba(122,63,214,.16)',edge:'rgba(122,63,214,.25)'});
  it.push(disk(1,0,'rgba(15,127,134,.10)'));it.push({t:'field',F:F.rot(1),pts:diskPts(0.85,5,0.02),scale:0.25,max:0.2});
  if(st.k>0)it.push({t:'seg',a:[0,0,-0.3],b:[0,0,1.7],c:RD,w:4},{t:'text',p:[0,0,1.8],text:'정의 안 되는 줄',c:RD});
  it.push(rim(1,0,OR,1,4));return it;}
function rows5(st){var fl=domeFlux(st.h),circ=K.circCirc(function(p){return K.add(F.rot(1)(p),F.pole(st.k)(p));},1,0);
  return [['돔 높이 h',f2(st.h)],['덮개 값 (h = 0)',f2(TAU)],['돔 곡면 값 (매끄러운 흐름의 회전)',f2(fl)],['테두리 한 바퀴',f2(circ)],['같은가?',Math.abs(circ-fl)<0.02?'<b style="color:var(--gfp)">같음</b>':'<b style="color:var(--eye)">어긋남</b>']];}

/* ⑥ 섬이 있는 유수풀 */
function ch6(){return {no:'⑥',title:'섬 띄우기 — 안쪽 테두리는 반대로',img:'ch06_lab',imgAlt:'하루가 두 테두리를 반대 방향으로 짚고, 시아는 따라 하고, 모아는 바깥만 짚어 금 간 배지가 튀어나온다',
 aria:'z = 0 위 고리 모양 물과 두 테두리 화살표',view:{yaw:-0.6,pitch:0.75,scale:0.3},
 intro:'유수풀은 반지름 a인 섬과 반지름 1인 바깥 벽 사이의 고리 모양 물입니다. 흐름은 F = (−y, x, 0).',
 st:{a:0,miss:0},
 steps:[
 {who:'asst',m:'asst_e13',say:'섬이 없으면(a = 0) 바깥 테두리만 있어요. 값은 2π.',set:{a:0,miss:0},items:function(st){return ring(st);},rows:function(st){return rows6(st);}},
 {who:'sia',m:'sia_e09',say:'섬을 반지름 0.5로 띄웠어요. 안쪽 테두리는 하루 말대로 시계 방향으로 돌게요.',set:{a:0.5,miss:0},
  task:{q:'시계 방향으로 돈 안쪽 테두리 값은? (소수 둘째 자리, 음수 가능)',ans:-1.57,tol:0.02,hint:'반시계면 2π × 0.5² = 1.57. 시계 방향이니 부호가 반대예요.',ok:'−1.57. 바깥 6.28 + 안쪽 −1.57 = 4.71 = 물 위 회전 합.'},items:function(st){return ring(st);},rows:function(st){return rows6(st);}},
 {who:'moa',m:'moa_e09',say:'저는 바깥 벽만 돌았어요. 그런데 표가 빨개졌어요!',set:{a:0.5,miss:1},items:function(st){return ring(st);},rows:function(st){return rows6(st);}},
 {who:'asst',m:'asst_e19',tag:'설명',say:'구멍이 있으면 테두리가 <b>두 개</b>예요. 어느 테두리를 걸어도 물이 왼쪽에 있게 걸으면, 바깥은 반시계·안쪽은 시계가 됩니다. 하나라도 빼면 값이 맞지 않아요.',set:{a:0.5,miss:0},items:function(st){return ring(st);},rows:function(st){return rows6(st);}},
 {who:'you',m:'x3_e13',tag:'X3가 채점',say:'여러분 차례. 섬 반지름을 0.6으로 키우면 물 위 회전 합은?',set:{a:0.6,miss:0},ctl:[{key:'a',label:'섬 반지름 a',min:0,max:0.9,step:0.1,fmt:f2}],
  task:{q:'a = 0.6일 때 물 위 회전 합은? (소수 둘째 자리)',ans:4.02,tol:0.02,hint:'2 × π(1 − a²).',ok:'4.02. 바깥 6.28 − 안쪽 2.26과 같아요.'},items:function(st){return ring(st);},rows:function(st){return rows6(st);}}
 ]};}
function ring(st){var a=st.a,it=[ax({len:1.4,olab:false}),disk(1,0,'rgba(43,95,208,.13)')];if(a>0)it.push({t:'fill',pts:K.circlePts(O,EX,EY,a,60),c:'#e9dcc0',stroke:'#b49a6a'});
  it.push({t:'field',F:F.rot(1),pts:diskPts(0.92,7,0).filter(function(p){return Math.hypot(p[0],p[1])>a+0.05;}),scale:0.3,max:0.2});
  it.push(rim(1,0,OR,1,4));if(a>0)it.push(rim(a,0,st.miss?'rgba(201,48,48,.35)':TE,-1,3));return it;}
function rows6(st){var a=st.a,out=K.circCirc(F.rot(1),1,0),inn=a>0?-K.circCirc(F.rot(1),a,0):0,area=2*PI*(1-a*a),tot=out+(st.miss?0:inn);
  return [['바깥 테두리 (반시계)',f2(out)],['안쪽 테두리 (시계)',st.miss?'<b style="color:var(--eye)">빠뜨림</b>':f2(inn)],['테두리 합',f2(tot)],['물 위 회전 합 2π(1 − a²)',f2(area)],['같은가?',Math.abs(tot-area)<0.02?'<b style="color:var(--gfp)">같음</b>':'<b style="color:var(--eye)">어긋남</b>']];}

/* ⑦ 공원 안내도 위 바람 — 그린 정리 */
var PRE=[{n:'회전 바람 (−y, x)',P:function(x,y){return -y;},Q:function(x,y){return x;},c:function(){return 2;}},
         {n:'미끄럼 바람 (y, 0)',P:function(x,y){return y;},Q:function(){return 0;},c:function(){return -1;}},
         {n:'커지는 바람 (0, x²)',P:function(){return 0;},Q:function(x){return x*x;},c:function(x){return 2*x;}}];
function ch7(){return {no:'⑦',title:'안내도 위 바람 — 평면이면 그린 정리',img:'ch07_lab',imgAlt:'하루가 바닥 사각 구역을 옮기고, 시아도 옮겨 보고, 모아는 위쪽 화살표를 더해도 바닥 결과가 그대로인 걸 본다',
 aria:'z = 0 평면 위 바람 화살표와 끌어 옮기는 사각 구역',view:{yaw:-0.4,pitch:1.05,scale:0.27},
 intro:'공원 안내도를 z = 0 평면에 펼칩니다. 한 변 1인 사각 구역의 테두리 바람 값과, 구역 안 Qₓ − Pᵧ(위쪽 회전)의 합을 비교합니다.',
 st:{p:0,cx:0,c:0},
 steps:[
 {who:'asst',m:'asst_e13',say:'회전 바람 (−y, x)예요. Qₓ − Pᵧ = 1 − (−1) = 2, 넓이 1이니 안쪽 합은 2. 테두리를 돌아도 2!',set:{p:0,cx:0,c:0},items:function(st){return plane7(st);},rows:function(st){return rows7(st);}},
 {who:'sia',m:'sia_e09',say:'구역을 오른쪽으로 옮겨 볼게요.',set:{p:0,cx:0.6,c:0},ctl:[{key:'cx',label:'구역 가운데 x',min:-1,max:1,step:0.1,fmt:f2}],
  task:{q:'구역을 옮긴 뒤 테두리 값은?',ans:2,tol:0.02,hint:'회전 바람은 어디서나 Qₓ − Pᵧ = 2예요.',ok:'2. 회전이 고른 바람이라 어디로 옮겨도 같아요.'},items:function(st){return plane7(st);},rows:function(st){return rows7(st);}},
 {who:'moa',m:'moa_e09',say:'저는 공중으로 부는 위쪽 바람(z 성분)을 섞을래요!',set:{p:0,cx:0.6,c:1},ctl:[{key:'c',label:'위쪽 바람 세기',min:0,max:2,step:0.5,fmt:f2}],items:function(st){return plane7(st);},rows:function(st){return rows7(st);}},
 {who:'asst',m:'asst_e19',tag:'설명',say:'바닥 테두리를 걸을 때는 위아래로 움직이지 않아서(dz = 0) <b>위쪽 바람은 값에 들어가지 않아요</b>. 평면에서는 회전의 위쪽(z) 성분 Qₓ − Pᵧ만 남는 것, 이게 그린 정리예요.',set:{p:0,cx:0.6,c:1},items:function(st){return plane7(st);},rows:function(st){return rows7(st);}},
 {who:'you',m:'x3_e13',tag:'X3가 채점',say:'여러분 차례. "커지는 바람 (0, x²)"에서 테두리 값이 0이 되는 구역 자리를 찾아보세요.',set:{p:2,cx:0.7,c:0},ctl:[{key:'cx',label:'구역 가운데 x',min:-1,max:1,step:0.1,fmt:f2}],
  task:{q:'테두리 값이 0이 되는 구역 가운데 x는?',ans:0,tol:0.05,hint:'Qₓ − Pᵧ = 2x예요. 구역 안 왼쪽 반과 오른쪽 반이 서로 지우려면?',ok:'x = 0. 왼쪽의 음수 회전과 오른쪽의 양수 회전이 서로 지워져요.'},items:function(st){return plane7(st);},rows:function(st){return rows7(st);}}
 ]};}
function F7(st){var pr=PRE[st.p];return function(q){return [pr.P(q[0],q[1]),pr.Q(q[0],q[1]),st.c*0.5];};}
function plane7(st){var x0=st.cx-0.5,x1=st.cx+0.5,y0=-0.5,y1=0.5,Fn=F7(st);
  var it=[ax({len:1.6,olab:false}),{t:'fill',pts:[[-1.5,-1.2,0],[1.5,-1.2,0],[1.5,1.2,0],[-1.5,1.2,0]],c:'rgba(31,138,76,.07)'},{t:'field',F:function(q){var v=Fn(q);return [v[0],v[1],0];},pts:gridPts(1.3,7,0),scale:0.22,max:0.22}];
  if(st.c>0)gridPts(1.1,3,0).forEach(function(p){it.push({t:'arrow',from:p,v:[0,0,st.c*0.3],c:'rgba(43,95,208,.55)',w:1.4,hs:6});});
  it.push({t:'loop',pts:[[x0,y0,0],[x1,y0,0],[x1,y1,0],[x0,y1,0]],c:OR,w:2.6,k:4});return it;}
function rows7(st){var pr=PRE[st.p],x0=st.cx-0.5,x1=st.cx+0.5,circ=K.rectCirc(F7(st),x0,x1,-0.5,0.5,200),inner=0,n=40;
  for(var i=0;i<n;i++)for(var j=0;j<n;j++){var x=x0+(i+0.5)/n,y=-0.5+(j+0.5)/n;inner+=pr.c(x,y)/(n*n);}
  return [['바람',pr.n],['Qₓ − Pᵧ (위쪽 회전)',st.p===2?'2x':String(pr.c(0,0))],['안쪽 합',f2(fx(inner))],['테두리 한 바퀴 (수치 적분)',f2(fx(circ))],['위쪽 바람 세기',f2(st.c)]];}

/* ⑧ 분수와 아쿠아리움 — 발산 정리 */
function srcF(d,s){return function(p){var r=K.sub(p,[d,0,0]),m=K.norm(r);return K.mul(r,s/(4*PI*m*m*m));};}
function sphFlux(R,d,s){return K.surfInt(srcF(d,s),function(th,ph){return [R*Math.sin(th)*Math.cos(ph),R*Math.sin(th)*Math.sin(ph),R*Math.cos(th)];},0,PI,0,TAU,90,180);}
function ch8(){return {no:'⑧',title:'급수관과 구멍 — 겉면으로 나가는 양 = 안에서 솟는 양',img:'ch08_lab',imgAlt:'하루가 급수 밸브를 돌리고, 시아는 공을 키워도 같은 값, 모아는 구멍을 내서 두 게이지가 어긋난다',
 aria:'공 모양 수조와 가운데 급수관, 바깥으로 나가는 화살표',view:{yaw:-0.6,pitch:0.35,scale:0.28},anim:true,
 intro:'반지름 R인 공 모양 수조 안에 급수관(원천)이 초당 s만큼 물을 넣습니다. 물은 눌려 줄지 않으니(비압축성), 안에서 솟는 곳은 급수관뿐입니다.',
 st:{R:1,d:0,s:1,q:0},
 steps:[
 {who:'asst',m:'asst_e13',say:'급수 s = 1, 공 반지름 1. 겉면 전체로 나가는 양을 더하면 1이에요. 넣은 만큼 나가요.',set:{R:1,d:0,s:1,q:0},items:function(st,t){return sph8(st,t);},rows:function(st){return rows8(st);}},
 {who:'sia',m:'sia_e09',say:'저는 급수관을 가운데에서 옆으로 옮겨 볼게요. 공 안에만 있으면 되겠죠?',set:{R:1,d:0.5,s:1,q:0},ctl:[{key:'d',label:'급수관 자리 x',min:0,max:0.8,step:0.1,fmt:f2},{key:'R',label:'공 반지름 R',min:1,max:1.5,step:0.1,fmt:f2}],
  task:{q:'급수관을 옮긴 뒤 겉면으로 나가는 양은?',ans:1,tol:0.02,hint:'표의 "겉면으로 나가는 양".',ok:'1. 원천이 공 안에만 있으면 자리와 공 크기에 상관없어요.'},items:function(st,t){return sph8(st,t);},rows:function(st){return rows8(st);}},
 {who:'moa',m:'moa_e24',say:'저는 유리에 작은 구멍을 냈어요! 정상 출구 계량기 숫자가 줄었어요.',set:{R:1,d:0,s:1,q:0.2},items:function(st,t){return sph8(st,t);},rows:function(st){return rows8(st);}},
 {who:'asst',m:'asst_e19',tag:'설명',say:'겉면 전체로 나가는 양은 여전히 1이에요. 그런데 <b>정상 출구로는 0.8만</b> 나갔으니, 나머지 0.2는 어딘가 새는 거예요. 원천을 공 밖(x = 1.5)에 두면 들어오는 양 = 나가는 양이라 합은 0이 됩니다.',set:{R:1,d:0,s:1,q:0.2},items:function(st,t){return sph8(st,t);},rows:function(st){var r=rows8(st);r.push(['원천을 공 밖(x = 1.5)에 둘 때 합',f2(fx(sphFlux(1,1.5,1)))]);return r;}},
 {who:'you',m:'x3_e13',tag:'X3가 채점',say:'여러분 차례. 급수관이 1.5를 넣는데 정상 출구 계량기는 1.2를 가리킵니다.',set:{R:1,d:0,s:1.5,q:0.3},
  task:{q:'새는 양은?',ans:0.3,tol:0.01,hint:'겉면 전체로 나가는 양 = 넣은 양(1.5)이에요.',ok:'0.3. 들어온 양과 정상 출구의 차이가 새는 양이에요.'},items:function(st,t){return sph8(st,t);},rows:function(st){return [['급수 s','1.50'],['정상 출구 계량기','1.20'],['겉면 전체로 나가는 양','1.50']];}}
 ]};}
function sph8(st,t){var R=st.R,it=[ax({len:1.7,olab:false})];
  it.push({t:'surf',r:function(th,ph){return [R*Math.sin(th)*Math.cos(ph),R*Math.sin(th)*Math.sin(ph),R*Math.cos(th)];},u:[0,PI],v:[0,TAU],nu:10,nv:20,c:function(i,j){return st.q>0&&i===4&&j===2?'rgba(201,48,48,.45)':'rgba(43,95,208,.07)';},edge:'rgba(43,95,208,.18)'});
  var src=[st.d,0,0];it.push({t:'pt',p:src,c:PU,r:7,lab:'급수관'});
  for(var k=0;k<14;k++){var th=Math.acos(1-2*(k+0.5)/14),ph=k*2.39996,dir=[Math.sin(th)*Math.cos(ph),Math.sin(th)*Math.sin(ph),Math.cos(th)],ph2=((t||0)*0.5+k*0.137)%1;
    it.push({t:'pt',p:K.add(src,K.mul(dir,ph2*R*1.15)),c:'rgba(43,95,208,.7)',r:3});it.push({t:'arrow',from:K.mul(dir,R),v:K.mul(dir,0.28),c:'rgba(217,119,26,.8)',w:1.6,hs:6});}
  return it;}
function rows8(st){var fl=sphFlux(st.R,st.d,st.s);return [['급수 s',f2(st.s)],['겉면으로 나가는 양 (수치 적분)',f2(fl)],['정상 출구 계량기',f2(st.s-st.q)],['새는 양',st.q>0?'<b style="color:var(--eye)">'+f2(st.q)+'</b>':'0.00']];}

/* ⑨ 롤러코스터 오르막 — 미적분 기본정리 */
function hx(t){return [Math.cos(t),Math.sin(t),0.3*t];}
function ch9(){return {no:'⑨',title:'리프트 오르기 — 기울기를 다 더하면 높이 차',img:'ch09_lab',imgAlt:'하루가 작은 카트를 위로 밀며 블록을 쌓고, 시아는 잘게 나눠도 같은 높이, 모아는 거꾸로 내려 탑이 바닥 아래로 뒤집힌다',
 aria:'나선 모양 오르막 길과 구간별 높이 블록',view:{yaw:-0.6,pitch:0.3,scale:0.22,cz:0.6},
 intro:'오르막 길을 r(t) = (cos t, sin t, 0.3t)로 놓습니다. t를 0에서 T까지 가며 구간마다 오른 높이를 블록으로 쌓습니다.',
 st:{T:4,n:4,rev:0},
 steps:[
 {who:'asst',m:'asst_e16',say:'T = 4, 4구간이면 구간마다 0.3씩 올라요. 블록 4개를 쌓으면 1.2 = 끝 높이 1.2 − 처음 높이 0.',set:{T:4,n:4,rev:0},items:function(st){return lift(st);},rows:function(st){return rows9(st);}},
 {who:'sia',m:'sia_e09',say:'저는 구간을 16개로 잘게 나눠 볼게요.',set:{T:4,n:16,rev:0},ctl:[{key:'n',label:'구간 수',min:1,max:32,step:1}],
  task:{q:'구간을 잘게 나눠도 블록 합은?',ans:1.2,tol:0.01,hint:'표의 "블록 합".',ok:'1.2. 중간 높이는 모두 앞 구간의 끝이자 다음 구간의 시작이라 지워져요.'},items:function(st){return lift(st);},rows:function(st){return rows9(st);}},
 {who:'moa',m:'moa_e24',say:'저는 꼭대기에서 거꾸로 내려올래요!',set:{T:4,n:4,rev:1},items:function(st){return lift(st);},rows:function(st){return rows9(st);}},
 {who:'asst',m:'asst_e19',tag:'설명',say:'방향을 뒤집으면 출발점과 끝점이 바뀌어 <b>−1.2</b>. 출발점은 −, 끝점은 + 부호로 세는 것 — 2장의 "방향을 맞추면 부호가 함께 바뀐다"와 같은 규칙이에요.',set:{T:4,n:4,rev:1},items:function(st){return lift(st);},rows:function(st){return rows9(st);}},
 {who:'you',m:'x3_e13',tag:'X3가 채점',say:'여러분 차례. 꼭대기 높이가 1.5가 되도록 길이 T를 정해 보세요.',set:{T:3,n:8,rev:0},ctl:[{key:'T',label:'길이 T',min:1,max:6,step:0.1,fmt:f2}],
  task:{q:'끝 높이 1.5가 되는 T는?',ans:5,tol:0.05,hint:'높이 = 0.3 × T.',ok:'T = 5. 기울기를 모두 더한 값이 높이 차예요.'},items:function(st){return lift(st);},rows:function(st){return rows9(st);}}
 ]};}
function lift(st){var it=[ax({len:1.5,olab:false})],pts=[],i;for(i=0;i<=80;i++)pts.push(hx(st.T*i/80));it.push({t:'poly',pts:pts,c:'#8a5a1c',w:3});
  var n=st.n,dz=0.3*st.T/n;for(i=0;i<n;i++){var a=hx(st.T*i/n),b=hx(st.T*(i+1)/n);it.push({t:'seg',a:[1.5,0,(st.rev?-1:1)*i*dz],b:[1.5,0,(st.rev?-1:1)*(i+1)*dz],c:i%2?TE:OR,w:8});}
  it.push({t:'pt',p:hx(st.rev?st.T:0),c:RD,lab:'출발 (−)'});it.push({t:'pt',p:hx(st.rev?0:st.T),c:GR,lab:'끝 (+)'});return it;}
function rows9(st){var n=st.n,s=0;for(var i=0;i<n;i++){var a=hx(st.T*i/n)[2],b=hx(st.T*(i+1)/n)[2];s+=b-a;}if(st.rev)s=-s;
  return [['길이 T',f2(st.T)],['구간 수',String(n)],['블록 합 (구간 높이 차의 합)',f2(fx(s))],['끝 높이 − 출발 높이',f2(fx((st.rev?-1:1)*0.3*st.T))]];}

/* ⑩ 최종 보고서 — 차원 고르기 */
var SH=['선분 (1차원)','평면 조각 (2차원)','돔 (휜 2차원)','공 (3차원 부피)','닫힌 공 겉면 (테두리 없음)'];
function ch10(){return {no:'⑩',title:'차원 고르기 — 안의 합 = 테두리의 합',img:'ch10_lab',imgAlt:'선·조각·돔·공이 든 작은 좌표 상자 넷, 하루와 시아가 테두리를 켜고, 모아는 테두리 없는 공 겉면을 골라 둘 다 비어 있다',
 aria:'고른 모양의 안(M)과 테두리(∂M)를 강조한 3차원 그림',view:{yaw:-0.6,pitch:0.42,scale:0.28},
 intro:'다섯 모양을 골라 봅니다. 안(M)은 옅은 청록, 테두리(∂M)는 주황입니다. 표의 두 숫자가 늘 같은지 보세요.',
 st:{k:0},
 steps:[
 {who:'asst',m:'asst_e13',say:'선분이에요. 높이 함수 f = z의 기울기를 선분 안에서 다 더한 값 = 끝점 f − 시작점 f. 테두리는 점 두 개예요.',set:{k:0},items:function(st){return shp(st.k);},rows:function(st){return rows10(st.k);}},
 {who:'sia',m:'sia_e09',say:'저는 평면 조각과 돔을 차례로 골라 볼게요.',set:{k:1},ctl:[{key:'k',label:'모양',min:0,max:4,step:1,fmt:function(v){return SH[v];}}],
  task:{q:'평면 조각(반지름 1 원판)의 값은? (소수 둘째 자리)',ans:6.28,tol:0.02,hint:'1장과 같은 흐름 F = (−y, x, 0)이에요.',ok:'6.28 = 2π. 돔으로 바꿔도 같아요(5장).'},items:function(st){return shp(st.k);},rows:function(st){return rows10(st.k);}},
 {who:'moa',m:'moa_e24',say:'저는 테두리가 아예 없는 닫힌 공 겉면을 골랐어요. 둘 다 0이에요!',set:{k:4},items:function(st){return shp(st.k);},rows:function(st){return rows10(st.k);}},
 {who:'doc',m:'doc_e12',say:'모두 한 식 <b>∫<sub>M</sub> dω = ∫<sub>∂M</sub> ω</b>입니다. ω(오메가)는 "테두리에서 더할 것", dω는 "그것을 안에서 더할 꼴로 바꾼 것"이에요. 테두리가 없으면 오른쪽이 0이니 왼쪽도 0입니다.',set:{k:4},items:function(st){return shp(st.k);},rows:function(st){return rows10(st.k);}},
 {who:'you',m:'x3_e13',tag:'X3가 채점',say:'여러분 차례. "공 (3차원 부피)"를 골라 보세요. 흐름 F = (x, y, z)/3은 어디서나 발산(솟는 양)이 1이에요.',set:{k:3},ctl:[{key:'k',label:'모양',min:0,max:4,step:1,fmt:function(v){return SH[v];}}],
  task:{q:'반지름 1 공의 값은? (소수 둘째 자리)',ans:4.19,tol:0.02,hint:'발산 1 × 부피 4π/3.',ok:'4.19. 겉면으로 나가는 양과 같아요(8장).'},items:function(st){return shp(st.k);},rows:function(st){return rows10(st.k);}}
 ]};}
function shp(k){var it=[ax({len:1.5,olab:false})],sph=function(th,ph){return [Math.sin(th)*Math.cos(ph),Math.sin(th)*Math.sin(ph),Math.cos(th)];};
  if(k===0){it.push({t:'seg',a:[-0.8,-0.3,0],b:[0.6,0.4,1],c:TE,w:5},{t:'pt',p:[-0.8,-0.3,0],c:OR,r:7,lab:'시작 (−)'},{t:'pt',p:[0.6,0.4,1],c:OR,r:7,lab:'끝 (+)'});}
  else if(k===1){it.push(disk(1,0,'rgba(15,127,134,.2)'),rim(1,0,OR,1,4));}
  else if(k===2){it.push({t:'surf',r:domeR(1),u:[0,1],v:[0,TAU],nu:10,nv:28,c:'rgba(15,127,134,.2)',edge:'rgba(15,127,134,.25)'},rim(1,0,OR,1,4));}
  else if(k===3){it.push({t:'surf',r:sph,u:[0,PI],v:[0,TAU],nu:12,nv:24,c:'rgba(217,119,26,.16)',edge:'rgba(217,119,26,.35)'},{t:'pt',p:[0,0,0],c:TE,r:9,lab:'안 (부피)'});}
  else {it.push({t:'surf',r:sph,u:[0,PI],v:[0,TAU],nu:12,nv:24,c:'rgba(15,127,134,.16)',edge:'rgba(15,127,134,.3)'},{t:'text',p:[0,0,1.35],text:'테두리 없음',c:MU});}
  return it;}
function rows10(k){var L,R;if(k===0){L=1.0;R=1-0;}
  else if(k===1){L=2*PI;R=K.circCirc(F.rot(1),1,0);}else if(k===2){L=domeFlux(1);R=K.circCirc(F.rot(1),1,0);}
  else if(k===3){L=4*PI/3;R=K.surfInt(function(p){return K.mul(p,1/3);},function(th,ph){return [Math.sin(th)*Math.cos(ph),Math.sin(th)*Math.sin(ph),Math.cos(th)];},0,PI,0,TAU,60,120);}
  else {L=K.surfInt(function(p){return K.curl(F.rot(1),p);},function(th,ph){return [Math.sin(th)*Math.cos(ph),Math.sin(th)*Math.sin(ph),Math.cos(th)];},0,PI,0,TAU,60,120);R=0;}
  return [['모양',SH[k]],['안에서 더한 값 ∫<sub>M</sub> dω',f2(fx(L))],['테두리에서 더한 값 ∫<sub>∂M</sub> ω',f2(fx(R))]];}

/* ⑪ 순찰 드론 — 구역 나누기 */
var V11=F.lamb(1,0.75,-1.25,0.15);   /* 숨은 소용돌이: 세기 1, 자리 (0.75, −1.25) */
function cells(k,L){var h=2*L/k,o=[];for(var r=0;r<k;r++)for(var c=0;c<k;c++){var x0=-L+c*h,y1=L-r*h;o.push({no:r*k+c+1,x0:x0,x1:x0+h,y0:y1-h,y1:y1});}return o;}
function circs(k){return cells(k,2).map(function(c){c.v=K.rectCirc(V11,c.x0,c.x1,c.y0,c.y1,160);return c;});}
function ch11(){return {no:'⑪',title:'드론 순찰 구역 — 구역 수는 사람이 정하는 값',img:'ch11_lab',imgAlt:'하루는 담장 한 바퀴, 시아는 4구역, 모아는 많은 구역으로 나눠 위치는 정확해지지만 배터리가 줄어든다',
 aria:'z = 0 공원 바닥을 구역으로 나누고 드론이 구역 테두리를 도는 그림',view:{yaw:-0.3,pitch:1.0,scale:0.17},anim:true,
 intro:'공원 바닥은 x, y가 −2부터 2까지(한 변 4)입니다. 어딘가에 작은 소용돌이가 숨어 있어요. 드론은 구역 테두리만 돌며 순환량을 잽니다.',
 st:{k:1},
 steps:[
 {who:'asst',m:'asst_e13',say:'담장 한 바퀴(1구역)만 돌면 순환량 1.00 — <b>어딘가에 소용돌이가 있다</b>는 것만 알아요. 어디인지는 몰라요.',set:{k:1},items:function(st,t){return park(st.k,t);},rows:function(st){return rows11(st.k);}},
 {who:'sia',m:'sia_e09',say:'저는 2 × 2 = 4구역으로 나눠 구역마다 돌게요. 구역 번호는 왼쪽 위부터 1, 2, 3, 4예요.',set:{k:2},
  task:{q:'소용돌이가 있는 구역 번호는?',ans:4,tol:0.01,hint:'표에서 순환량이 1에 가까운 구역을 찾으세요.',ok:'4번(오른쪽 아래). 비행 거리는 16 → 32로 늘었어요.'},items:function(st,t){return park(st.k,t);},rows:function(st){return rows11(st.k);}},
 {who:'moa',m:'moa_e09',say:'저는 8 × 8 = 64구역으로! 위치는 한 변 0.5까지 좁혀졌는데… 비행 거리가 128이라 배터리가 금방 닳아요.',set:{k:8},items:function(st,t){return park(st.k,t);},rows:function(st){return rows11(st.k);}},
 {who:'asst',m:'asst_e19',tag:'설명',say:'구역이 많을수록 위치는 정확하지만 비행 거리(구역 둘레의 합 = 16 × 한 변 구역 수)는 늘어요. <b>구역 수는 학습 전에 사람이 정해 두는 값</b>이에요. 3장의 조각 나누기를 드론 순찰에 그대로 쓴 거예요.',set:{k:8},items:function(st,t){return park(st.k,t);},rows:function(st){return rows11(st.k);}},
 {who:'you',m:'x3_e13',tag:'X3가 채점',say:'여러분 차례. 4 × 4 = 16구역(왼쪽 위부터 1, 2, …)에서 소용돌이 구역을 찾아보세요.',set:{k:4},ctl:[{key:'k',label:'한 변 구역 수',min:1,max:8,step:1}],
  task:{q:'4 × 4에서 소용돌이가 있는 구역 번호는?',ans:15,tol:0.01,hint:'아래에서 첫째 줄(13~16), 왼쪽에서 셋째 구역.',ok:'15번. 비행 거리 64로 위치를 한 변 1까지 좁혔어요.'},items:function(st,t){return park(st.k,t);},rows:function(st){return rows11(st.k);}}
 ]};}
function park(k,t){var it=[ax({len:2.4,olab:false}),{t:'fill',pts:[[-2,-2,0],[2,-2,0],[2,2,0],[-2,2,0]],c:'rgba(31,138,76,.08)'}],cs=circs(k);
  it.push({t:'field',F:V11,pts:gridPts(1.9,11,0),scale:2.2,max:0.3,c:'rgba(15,127,134,.6)'});
  cs.forEach(function(c){var hot=c.v>0.5,g=0.04;it.push({t:'fill',pts:[[c.x0+g,c.y0+g,0],[c.x1-g,c.y0+g,0],[c.x1-g,c.y1-g,0],[c.x0+g,c.y1-g,0]],c:hot?'rgba(217,119,26,.28)':'rgba(255,255,255,0)'});
    it.push({t:'poly',pts:[[c.x0,c.y0,0],[c.x1,c.y0,0],[c.x1,c.y1,0],[c.x0,c.y1,0]],c:'rgba(22,33,43,.35)',w:1,close:true});if(k<=4)it.push({t:'text',p:[(c.x0+c.x1)/2,(c.y0+c.y1)/2,0],text:String(c.no),c:hot?OR:MU});});
  /* 드론: 첫 구역 테두리를 돈다 */
  var c0=cs[Math.floor((t||0)/4)%cs.length],u=((t||0)%4)/4,per=[[c0.x0,c0.y0],[c0.x1,c0.y0],[c0.x1,c0.y1],[c0.x0,c0.y1]],s=u*4,si=Math.floor(s),fr=s-si,a=per[si],b=per[(si+1)%4];
  it.push({t:'pt',p:[a[0]+(b[0]-a[0])*fr,a[1]+(b[1]-a[1])*fr,0.3],c:GR,r:6,lab:'드론'});return it;}
function rows11(k){var cs=circs(k),hot=cs.filter(function(c){return c.v>0.5;}),best=cs.reduce(function(a,b){return b.v>a.v?b:a;});
  var r=[['구역 수',k+' × '+k+' = '+k*k],['비행 거리 (구역 둘레 합)',String(16*k)],['구역 한 변',f2(4/k)],['가장 큰 순환량','구역 '+best.no+' · '+f2(best.v)]];
  if(k<=2)cs.forEach(function(c){r.push(['구역 '+c.no+' 순환량',f2(fx(c.v))]);});return r;}

/* ⑫ 아쿠아리움 센서 — 묶음 크기 */
var LEAK={sec:2,q:0.036},SIG=0.015;   /* 45°씩 8조각 중 3번째(경도 90~135°)에 누수 0.036, 조각 하나의 평소 흔들림 표준편차 0.015 */
function groups(g){var m=8/g,o=[];for(var i=0;i<g;i++){var has=LEAK.sec>=i*m&&LEAK.sec<(i+1)*m,band=2*SIG*Math.sqrt(m),val=(has?LEAK.q:0)+SK.noise(i+g*10)*SIG*0.2*Math.sqrt(m);o.push({no:i+1,m:m,band:band,val:val,alarm:Math.abs(val)>band,has:has});}return o;}
function ch12(){return {no:'⑫',title:'센서 묶음 크기 — 작은 누수를 놓치지 않으려면',img:'ch12_lab',imgAlt:'하루가 겉면을 여덟 묶음으로, 시아도 같게 해 노란 묶음을 찾고, 모아는 두 묶음으로 합쳐 작은 누수를 놓친다',
 aria:'공 모양 수조 겉면을 경도별 묶음으로 나눈 그림',view:{yaw:-0.4,pitch:0.35,scale:0.3},
 intro:'겉면을 경도 45°씩 8조각으로 나눴습니다. 묶음마다 "들어온 양 − 나간 양"을 늘 계산하고, 평소 흔들림 범위(정상 범위)를 벗어나면 경보를 울립니다.',
 st:{g:8,gi:1},
 steps:[
 {who:'asst',m:'asst_e13',say:'8묶음이에요. 묶음 하나의 정상 범위는 ±0.030. 3번 묶음 값이 0.03을 넘어 노랗게 켜졌어요.',set:{g:8},items:function(st){return sens(st.g);},rows:function(st){return rows12(st.g);}},
 {who:'sia',m:'sia_e09',say:'저도 8묶음 그대로. 경보가 켜진 묶음을 확인할게요.',set:{g:8},task:{q:'경보가 켜진 묶음 번호는?',ans:3,tol:0.01,hint:'표에서 "경보" 표시가 있는 줄.',ok:'3번(경도 90~135°). 같은 설정이면 같은 묶음이 켜져요.'},items:function(st){return sens(st.g);},rows:function(st){return rows12(st.g);}},
 {who:'moa',m:'moa_e09',say:'묶음이 많으면 복잡하니까 2묶음으로 합쳤어요. 그런데… 아무 경보도 안 울려요?',set:{g:2},items:function(st){return sens(st.g);},rows:function(st){return rows12(st.g);}},
 {who:'asst',m:'asst_e19',tag:'설명',say:'묶음을 크게 하면 평소 흔들림도 함께 커져서(조각 수의 제곱근만큼) 정상 범위가 ±0.060으로 넓어져요. 0.036짜리 누수가 <b>평균에 묻혀</b> 버렸어요. 묶음 크기도 사람이 미리 정하는 값이고, 정상 범위는 지난 데이터로 학습해 정해요.',set:{g:2},items:function(st){return sens(st.g);},rows:function(st){return rows12(st.g);}},
 {who:'you',m:'x3_e13',tag:'X3가 채점',say:'여러분 차례. 묶음 수를 바꿔 보며, 0.036 누수를 찾을 수 있는 가장 적은 묶음 수를 정하세요.',set:{gi:1},ctl:[{key:'gi',label:'묶음 수',min:1,max:3,step:1,fmt:function(v){return String([2,4,8][v-1]);}}],
  task:{q:'누수를 찾는 가장 적은 묶음 수는?',ans:8,tol:0.01,hint:'2, 4, 8묶음에서 정상 범위를 0.036과 비교해 보세요.',ok:'8묶음. 4묶음이면 범위가 ±0.042라 0.036을 놓쳐요.'},items:function(st){return sens([2,4,8][st.gi-1]);},rows:function(st){return rows12([2,4,8][st.gi-1]);}}
 ]};}
function sens(g){var gs=groups(g),m=8/g,it=[ax({len:1.6,olab:false})];
  it.push({t:'surf',r:function(th,ph){return [Math.sin(th)*Math.cos(ph),Math.sin(th)*Math.sin(ph),Math.cos(th)];},u:[0.15,PI-0.15],v:[0,TAU],nu:8,nv:32,c:function(i,j){var gi=Math.floor(j/(32/g)),gr=gs[gi];return gr.alarm?'rgba(217,119,26,.55)':(gi%2?'rgba(15,127,134,.14)':'rgba(43,95,208,.10)');},edge:'rgba(22,33,43,.12)'});
  gs.forEach(function(gr,i){var ph=(i+0.5)*TAU/g;it.push({t:'text',p:[1.25*Math.cos(ph),1.25*Math.sin(ph),0],text:String(gr.no),c:gr.alarm?OR:MU});});
  var lp=(LEAK.sec+0.5)*PI/4;it.push({t:'pt',p:[Math.cos(lp)*0.94,Math.sin(lp)*0.94,0.34],c:'rgba(43,95,208,.9)',r:4,lab:'누수'});return it;}
function rows12(g){var gs=groups(g),r=[['묶음 수',String(g)+' (묶음당 조각 '+(8/g)+'개)'],['정상 범위 ±2σ√m','±'+f3(gs[0].band)]];
  gs.forEach(function(gr){r.push(['묶음 '+gr.no+(gr.has?' (누수 있음)':''),f3(gr.val)+(gr.alarm?' <b style="color:var(--amber)">경보</b>':'')]);});return r;}

/* ⑬ 군중 흐름 — 구역 크기·경보 기준값 */
var V13a=F.lamb(2.4,0.6,0.4,0.35);
function crowdF(p){var v=V13a(p);return [1+v[0],v[1],0];}
function regions(s){var n=Math.round(4/s),o=[];for(var r=0;r<n;r++)for(var c=0;c<n;c++){var x0=-2+c*s,y1=2-r*s,y0=y1-s,x1=x0+s,id=r*n+c,circ=K.rectCirc(crowdF,x0,x1,y0,y1,100),mean=circ/(s*s)+SK.noise(id+7*n)*0.35/s;
  o.push({no:id+1,x0:x0,x1:x1,y0:y0,y1:y1,mean:mean,real:0.6>=x0&&0.6<x1&&0.4>=y0&&0.4<y1});}return o;}
function ch13task(){var rs=regions(1),tr=rs.filter(function(r){return r.real;})[0].mean,mf=Math.max.apply(null,rs.filter(function(r){return !r.real;}).map(function(r){return Math.abs(r.mean);}));return {lo:mf,hi:tr};}
function ch13(){var T=ch13task(),mid=(T.lo+T.hi)/2;return {no:'⑬',title:'군중 흐름 — 구역 크기와 경보 기준값',img:'ch13_lab',imgAlt:'하루가 구역 크기를 맞춰 한 구역이 켜지고, 시아도 같게, 모아는 경보 기준을 낮춰 여러 구역이 한꺼번에 깜빡인다',
 aria:'광장 바닥 위 사람 흐름 화살표와 구역별 회전 경보',view:{yaw:-0.3,pitch:1.0,scale:0.17},anim:true,
 intro:'광장(한 변 4) 위 사람 흐름을 카메라 영상에서 화살표로 읽었습니다(영상 흐름). 구역마다 평균 회전을 계산하고, 기준값을 넘으면 혼잡 주의 경보를 냅니다. 측정에는 잡음이 섞입니다.',
 st:{s:1,th:1},
 steps:[
 {who:'asst',m:'asst_e13',say:'구역 한 변 1, 기준값 1.0이에요. 소용돌이가 있는 구역 하나만 경보가 켜졌어요.',set:{s:1,th:1},items:function(st,t){return crowd(st,t);},rows:function(st){return rows13(st);}},
 {who:'sia',m:'sia_e09',say:'저도 같은 설정으로 해 볼게요.',set:{s:1,th:1},task:{q:'경보가 켜진 구역은 몇 개?',ans:1,tol:0.01,hint:'표의 "경보 구역 수".',ok:'1개. 진짜 소용돌이 구역만 잡았어요.'},items:function(st,t){return crowd(st,t);},rows:function(st){return rows13(st);}},
 {who:'moa',m:'moa_e09',say:'혹시 모르니 기준값을 0.2로 확 낮췄어요! 그랬더니 여기저기 깜빡여요.',set:{s:1,th:0.2},items:function(st,t){return crowd(st,t);},rows:function(st){return rows13(st);}},
 {who:'asst',m:'asst_e19',tag:'설명',say:'기준을 낮추면 <b>잡음까지 경보</b>가 돼요(헛경보). 높이면 진짜를 놓쳐요. 구역 크기와 기준값을 정하는 건 사람의 몫이에요.',set:{s:1,th:0.2},items:function(st,t){return crowd(st,t);},rows:function(st){return rows13(st);}},
 {who:'you',m:'x3_e13',tag:'X3가 채점',say:'여러분 차례. 헛경보 없이 진짜 구역만 켜지는 기준값을 하나 넣어 보세요.',set:{s:1,th:0.2},ctl:[{key:'th',label:'경보 기준값',min:0.1,max:2.5,step:0.05,fmt:f2}],
  task:{q:'진짜 구역만 켜지는 기준값 하나는? (소수 둘째 자리)',ans:+mid.toFixed(2),tol:+((T.hi-T.lo)/2-0.01).toFixed(2),hint:'슬라이더를 움직여 "경보 구역 수"가 1이고 "헛경보"가 0인 범위를 찾으세요.',ok:'좋아요. '+f2(T.lo)+'보다 크고 '+f2(T.hi)+'보다 작으면 모두 정답이에요.'},items:function(st,t){return crowd(st,t);},rows:function(st){return rows13(st);}},
 {who:'doc',m:'doc_e12',say:'방금 고른 구역 크기, 경보 기준값, 11장의 구역 수, 12장의 묶음 수 — 학습을 시작하기 전에 사람이 정해 두는 이런 설정값을 <b>하이퍼 파라미터</b>라고 합니다. 이 공원 이름이 왜 하이퍼 파라미터인지 이제 알겠지요?',set:{s:1,th:mid},items:function(st,t){return crowd(st,t);},rows:function(st){return rows13(st);}}
 ]};}
function crowd(st,t){var it=[ax({len:2.4,olab:false})],rs=regions(st.s);
  rs.forEach(function(r){var on=Math.abs(r.mean)>st.th,g=0.03;it.push({t:'fill',pts:[[r.x0+g,r.y0+g,0],[r.x1-g,r.y0+g,0],[r.x1-g,r.y1-g,0],[r.x0+g,r.y1-g,0]],c:on?(r.real?'rgba(217,119,26,.35)':'rgba(201,48,48,.22)'):'rgba(31,138,76,.05)'});
    it.push({t:'poly',pts:[[r.x0,r.y0,0],[r.x1,r.y0,0],[r.x1,r.y1,0],[r.x0,r.y1,0]],c:'rgba(22,33,43,.25)',w:1,close:true});});
  for(var k=0;k<60;k++){var y=-1.9+3.8*((k*0.618)%1),x=-2+((k*0.377+(t||0)*0.18)%1)*4,p=[x,y,0],v=crowdF(p);it.push({t:'pt',p:K.add(p,[0,0,0.02]),c:'rgba(91,107,122,.75)',r:2.5});it.push({t:'seg',a:p,b:K.add(p,K.mul(v,0.12)),c:'rgba(91,107,122,.5)',w:1});}
  it.push({t:'field',F:crowdF,pts:gridPts(1.8,9,0),scale:0.18,max:0.3,c:'rgba(15,127,134,.6)'});return it;}
function rows13(st){var rs=regions(st.s),on=rs.filter(function(r){return Math.abs(r.mean)>st.th;}),fa=on.filter(function(r){return !r.real;}).length,hit=on.some(function(r){return r.real;});
  return [['구역 한 변',f2(st.s)],['경보 기준값',f2(st.th)],['경보 구역 수',String(on.length)],['진짜 소용돌이 잡음',hit?'<b style="color:var(--gfp)">예</b>':'<b style="color:var(--eye)">놓침</b>'],['헛경보',fa?'<b style="color:var(--eye)">'+fa+'개</b>':'0개']];}

var ALL={ch1:ch1,ch2:ch2,ch3:ch3,ch4:ch4,ch5:ch5,ch6:ch6,ch7:ch7,ch8:ch8,ch9:ch9,ch10:ch10,ch11:ch11,ch12:ch12,ch13:ch13};
function mountAll(){var labs={};Object.keys(ALL).forEach(function(k){var el=document.querySelector('[data-hlab="'+k+'"]');if(el)labs[k]=new SK.Lab(el,ALL[k]());});return labs;}
return {ALL:ALL,mountAll:mountAll,regions:regions,groups:groups,circs:circs,ch13task:ch13task,domeFlux:domeFlux,sphFlux:sphFlux};
})();
