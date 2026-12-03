// 실습 13개의 표 값과 정답을 브라우저 없이 검산한다: node code/check_numbers.js
const fs=require('fs'),vm=require('vm'),path=require('path');
const B=path.join(__dirname,'..','build');
const U={$:()=>null,cssv:()=>'#000',clamp:(x,a,b)=>Math.max(a,Math.min(b,x)),reg:()=>{},label:()=>{},setup:()=>({}),spr:()=>'',reduce:true};
const ctx={U,console,Math,document:{querySelector:()=>null}};vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(B,'stkcore.js'),'utf8')+';this.SK=SK;',ctx);
vm.runInContext(fs.readFileSync(path.join(B,'labs.js'),'utf8')+';this.LABS=LABS;',ctx);
const {LABS}=ctx;let bad=0,n=0;const strip=s=>String(s).replace(/<[^>]+>/g,'');
for(const k of Object.keys(LABS.ALL)){const cfg=LABS.ALL[k]();let st=JSON.parse(JSON.stringify(cfg.st));
  console.log('\n== '+k+' '+cfg.title);
  cfg.steps.forEach((sp,i)=>{if(sp.set)Object.assign(st,sp.set);const rows=sp.rows?sp.rows(st):[];const items=sp.items(st,0.5);
    if(!Array.isArray(items))throw k+i;
    console.log(' '+(i+1)+' '+sp.who+' | '+rows.map(r=>strip(r[0])+'='+strip(r[1])).join(' ; '));
    if(sp.task){n++;const q=typeof sp.task==='function'?sp.task(st):sp.task;console.log('    TASK ans='+q.ans+' ±'+q.tol);}});}
// 손계산 확인
const P=Math.PI,chk=(nm,a,b,t)=>{n++;const ok=Math.abs(a-b)<=(t||0.01);if(!ok)bad++;console.log((ok?'OK  ':'BAD ')+nm+' '+a.toFixed(4)+' vs '+b.toFixed(4));};
console.log('\n== 검산');
chk('ch1 순환 2π',ctx.SK.circCirc(ctx.SK.FIELD.rot(1),1,0),2*P);
chk('ch1 r=0.5 회전',(2-0.5)*Math.exp(-0.25),1.17,0.005);
chk('ch1 모아 2π/e',ctx.SK.circCirc(ctx.SK.FIELD.gauss,1,0),2*P/Math.E);
chk('ch2 60°',2*P*0.5,3.14,0.005);
chk('ch4 √2',Math.sqrt(2),1.41,0.005);
chk('ch5 돔 h=1',LABS.domeFlux(1),2*P,0.02);
chk('ch6 안쪽 a=.5',-2*P*0.25,-1.57,0.005);chk('ch6 a=.6',2*P*0.64,4.02,0.005);
chk('ch8 d=.5',LABS.sphFlux(1,0.5,1),1,0.02);chk('ch8 밖',LABS.sphFlux(1,1.5,1),0,0.02);
chk('ch10 공',4*P/3,4.19,0.005);
const c2=LABS.circs(2),c4=LABS.circs(4);const top=a=>a.reduce((x,y)=>y.v>x.v?y:x);
chk('ch11 2x2 구역',top(c2).no,4,0);chk('ch11 4x4 구역',top(c4).no,15,0);chk('ch11 총',LABS.circs(1)[0].v,1,0.02);chk('ch11 8x8',top(LABS.circs(8)).v,1,0.1);console.log('ch11 8x8 best',top(LABS.circs(8)).no);
console.log('ch11 4x4 값',c4.map(c=>c.v.toFixed(2)).join(' '));
[2,4,8].forEach(g=>console.log('ch12 g='+g,LABS.groups(g).map(x=>x.val.toFixed(3)+(x.alarm?'*':'')+(x.has?'L':'')).join(' '),'band',LABS.groups(g)[0].band.toFixed(3)));
const g8=LABS.groups(8),g4=LABS.groups(4),g2=LABS.groups(2);
n++;if(g8.filter(x=>x.alarm).map(x=>x.no).join()!=='3'){bad++;console.log('BAD ch12 8묶음');}else console.log('OK  ch12 8묶음 경보는 3번만');
n++;if(g4.some(x=>x.alarm)||g2.some(x=>x.alarm)){bad++;console.log('BAD ch12 4/2묶음 경보 있음');}else console.log('OK  ch12 4·2묶음 경보 없음');
const T=LABS.ch13task();console.log('ch13 범위',T.lo.toFixed(3),T.hi.toFixed(3));n++;if(!(T.hi>T.lo+0.1&&T.lo<1&&T.hi>1)){bad++;console.log('BAD ch13 기준 1.0이 범위 밖');}
const r02=LABS.regions(1).filter(r=>Math.abs(r.mean)>0.2).length;console.log('ch13 th=0.2 경보',r02);
console.log('\n검사',n,'개 · 실패',bad,'개');process.exit(bad?1:0);
