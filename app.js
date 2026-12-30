{
const NS='http://www.w3.org/2000/svg',$=s=>document.querySelector(s);
const [L,R]=document.querySelectorAll('.pg');
const add=(p,html)=>p.insertAdjacentHTML('beforeend',html);
const box=(x,y,w,h,r)=>`--x:${x};--y:${y};--w:${w};--h:${h};${r?`--r:${r}deg;`:''}`;

/* ---------- 레이스 ---------- */
const W='#fbfdfb',C='#d9e4de',P='#e9cfd0',G='#3f6b5e';
// 외곽선을 따라 구멍 뚫린 스캘럽을 두른다
const trim=(d,n,r)=>{const p=document.createElementNS(NS,'path');p.setAttribute('d',d);const len=p.getTotalLength();let o='';
  for(let i=0;i<n;i++){const q=p.getPointAtLength(len*i/n);o+=`<circle cx="${q.x.toFixed(1)}" cy="${q.y.toFixed(1)}" r="${r}" fill="none" stroke="${W}" stroke-width="${r*.62}"/>`}return o};
const spin=(n,f)=>Array.from({length:n},(_,i)=>`<g transform="rotate(${360/n*i})">${f}</g>`).join('');
const pearl=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#e6e8e2"/><circle cx="${x-r*.3}" cy="${y-r*.3}" r="${r*.42}" fill="#fff"/>`;
const svg=b=>`<svg viewBox="-50 -50 100 100" aria-hidden="true">${b}</svg>`;
const heart='M0 34C-46 4-34-32-14-30C-5-29 0-21 0-16C0-21 5-29 14-30C34-32 46 4 0 34Z';
const S={
 flake:svg(`<g fill="none" stroke="${W}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">${spin(6,'<path d="M0-8V-40M-11-35L0-25L11-35M-8-22L0-14L8-22"/><circle cy="-44" r="4"/>')}<circle r="9"/></g>${pearl(0,0,5)}`),
 doily:svg(`${spin(14,`<circle cy="-39" r="7" fill="none" stroke="${W}" stroke-width="4"/>`)}<circle r="29" fill="none" stroke="${W}" stroke-width="9"/>${spin(14,`<circle cy="-29" r="2" fill="${G}"/>`)}${spin(7,`<path d="M0-4C-8-12-6-20 0-24C6-20 8-12 0-4Z" fill="none" stroke="${W}" stroke-width="3"/>`)}${pearl(0,0,6)}`),
 heart:svg(`${trim(heart,24,5)}<path d="${heart}" fill="${W}"/><path d="${heart}" transform="scale(.74)" fill="none" stroke="${P}" stroke-width="3" stroke-dasharray="1 6" stroke-linecap="round"/><path d="M0-3C-13-14-21-5-15 1C-11 5-4 2 0-3C4 2 11 5 15 1C21-5 13-14 0-3ZM0-3L-7 13M0-3L7 13" fill="${P}" stroke="#d3aeb1" stroke-width="2" stroke-linejoin="round"/>${pearl(0,-3,3.4)}`),
 mitten:svg(`<g transform="rotate(-12)"><path d="M-20 18V-14C-20-42 16-42 16-14V-6C20-16 34-14 31-3C29 6 20 10 16 18Z" fill="${G}"/><path d="M-12 8V-14C-12-26 0-30 4-28" fill="none" stroke="#5d8a7c" stroke-width="3" stroke-linecap="round"/><g transform="translate(-2-6) scale(.3)" fill="none" stroke="${W}" stroke-width="8" stroke-linecap="round">${spin(6,'<path d="M0 0V-36M-11-32L0-20L11-32"/>')}</g>${[-20,-10,0,10,20].map(x=>`<circle cx="${x-2}" cy="33" r="5" fill="none" stroke="${W}" stroke-width="3.4"/>`).join('')}<rect x="-27" y="15" width="50" height="16" rx="5" fill="${W}"/><path d="M-20 23H17" stroke="${P}" stroke-width="3" stroke-dasharray=".5 7" stroke-linecap="round"/></g>`),
 ribbon:null,bow:null};
const loop='M0 0C-10-22-40-32-45-18C-49-5-46 12-38 15C-27 18-9 9 0 0Z';
const bow=(a,b,lace,tail)=>{const half=`${lace?trim(loop,26,3.4):''}<path d="${loop}" fill="${a}"/><path d="M-4-2C-18-12-32-17-39-13C-34-4-20 0-4-1Z" fill="${b}"/><path d="M-6 1C-20 5-30 5-37 2" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="1.6" stroke-linecap="round"/>`;
 const t=tail?`${trim('M-3 2C-8 18-17 30-25 44L-15 42L-10 49C-5 34 0 18 2 4Z',22,2.6)}<path d="M-3 2C-8 18-17 30-25 44L-15 42L-10 49C-5 34 0 18 2 4Z" fill="${a}"/><path d="M-1 5C-5 20-11 32-17 41" stroke="${b}" stroke-width="2.4" fill="none"/>`:'';
 return `${t}<g transform="scale(-1 1)">${t}</g>${half}<g transform="scale(-1 1)">${half}</g><rect x="-7" y="-8" width="14" height="16" rx="5" fill="${a}" stroke="${b}" stroke-width="1.6"/>${pearl(0,0,3.6)}`};
S.ribbon=svg(`<g transform="translate(0 -10)">${bow(P,'#d8b2b5',false,true)}</g>`);
S.bow=svg(`<g transform="translate(0 -12)">${bow('#f6faf7',C,true,true)}</g>`);

const names={flake:'레이스 눈꽃',doily:'레이스 도일리',heart:'레이스 하트',mitten:'벙어리장갑',ribbon:'리본',bow:'레이스 리본'};
const st=(p,k,x,y,s,r=0)=>add(p,`<button class="e stk ${k}" style="${box(x,y,s,s,r)}--t:${3+(x%7)/4}s;--d:-${(y%9)/3}s" aria-label="${names[k]} 스티커">${S[k]}</button>`);
[['ribbon',384,18,56,-10],['flake',440,38,42],['flake',58,400,46],['heart',104,396,40,-8],['doily',642,406,50],['mitten',696,412,48,8],['heart',428,660,50,-8],['flake',482,664,42],['bow',232,674,218,-5],['doily',618,840,50],['ribbon',672,844,54,6]].forEach(a=>st(L,...a));
[['flake',504,6,52],['doily',302,116,54],['ribbon',38,314,52,-14],['heart',670,298,54,10],['mitten',450,592,56,-8],['flake',128,798,54],['heart',178,806,42,8]].forEach(a=>st(R,...a));

/* ---------- 글자 라벨 ---------- */
const lb=(p,items)=>{let d=1.6;items.forEach(([t,k,x,y,w,h,r,fs])=>{add(p,`<span class="e lb ${k?'k':''}" style="${box(x,y,w,h,r)}--n:${t.length};--d:${d}s;${fs?`--fs:${fs}`:''}">${t}</span>`);d+=t.length*.045})};
lb(L,[['wed, 4 june',1,30,254,172,40,0,29],['"The smell',0,146,418,154,42,0,28],['after rain"',1,106,470,134,38],['"home"',0,620,362,94,34],["we're all waiting",0,504,752,222,38],['for something',1,456,800,196,38]]);
lb(R,[['i found another',1,120,184,238,40,0,29],['way to be.',0,102,238,142,36],['all things grow',0,580,388,166,32,0,22],['lucky to be alive.',1,34,712,204,34,-7,23],['wed, 4 june',1,378,836,174,36]]);
const inner=$('#pe .sw');[...R.querySelectorAll('.lb')].filter(e=>e.textContent.startsWith('lucky')).forEach(e=>inner.append(e));

/* ---------- 도트 별 ---------- */
const star=(p,x,y,w,h,rot,d)=>{const v=[...Array(10)].map((_,i)=>{const a=(i*36-90+rot)*Math.PI/180,r=i%2?21:46;return[r*Math.cos(a),r*Math.sin(a)]});let o='';
 for(let gy=-52,j=0;gy<=52;gy+=2.5,j++)for(let gx=-52+(j%2)*1.25;gx<=52;gx+=2.5){let m=99;v.forEach(([ax,ay],i)=>{const[bx,by]=v[(i+1)%10],dx=bx-ax,dy=by-ay,t=Math.max(0,Math.min(1,((gx-ax)*dx+(gy-ay)*dy)/(dx*dx+dy*dy)));m=Math.min(m,Math.hypot(gx-ax-t*dx,gy-ay-t*dy))});
  const r=1.35*(1-m/6.5);if(r>.25)o+=`M${gx-r} ${gy}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0`}
 add(p,`<svg class="e star" style="${box(x,y,w,h)}--d:-${d}s" viewBox="-50 -50 100 100" aria-hidden="true"><path fill="#fff" d="${o}"/></svg>`)};
star(L,440,92,150,176,14,0);star(L,262,490,182,196,-8,1);star(R,566,24,250,262,12,.6);star(R,36,498,140,112,-12,1.7);

/* ---------- 움직임 ---------- */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.2});
document.fonts.ready.then(()=>[L,R].forEach(p=>io.observe(p)));
R.addEventListener('pointermove',e=>{if(e.pointerType!='mouse')return;const b=R.getBoundingClientRect();R.style.setProperty('--mx',(e.clientX-b.left)/b.width*2-1);R.style.setProperty('--my',(e.clientY-b.top)/b.height*2-1)});
document.querySelectorAll('.stk').forEach(s=>{s.onclick=()=>{s.classList.remove('hop');void s.offsetWidth;s.classList.add('hop')};s.onanimationend=e=>{if(e.animationName=='hop')s.classList.remove('hop')}});
document.querySelectorAll('.px').forEach(b=>b.onclick=()=>b.classList.toggle('big'));
// 폴라로이드 끌기: 위치는 장 폭 기준(cqw)이라 창 크기가 바뀌어도 유지된다
document.querySelectorAll('.po').forEach(po=>{const c=po.querySelector('.card');let x=0,y=0,s=null;
 c.onpointerdown=e=>{if(e.button)return;c.setPointerCapture(e.pointerId);s=[e.clientX,e.clientY,x,y];po.classList.add('drag')};
 c.onpointermove=e=>{if(!s)return;const w=R.clientWidth/100,k=(v,a,b)=>Math.max(a,Math.min(b,v));x=k(s[2]+(e.clientX-s[0])/w,-45,45);y=k(s[3]+(e.clientY-s[1])/w,-45,45);po.style.setProperty('--tx',x+'cqw');po.style.setProperty('--ty',y+'cqw')};
 c.onpointerup=c.onpointercancel=()=>{s=null;po.classList.remove('drag')}});
}
