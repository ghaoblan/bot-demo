// Biểu đồ nến: kéo ngang để đi, lăn chuột hoặc chụm hai ngón để phóng, bấm vào lệnh để chọn.
(function(g){
g.Nen=function(cv,doc,chon){
const M=g.May,X=cv.getContext('2d'),RM=62,BM=22;let raw=null,K={},d=null,kh=1,min=1,L=[],xem=-1,sl=2,bw=8,giua=0,W=0,H=0,ro=null,cho=0;
const que=document.createElement('i');que.hidden=true;cv.after(que);const mau=()=>{const v=k=>{que.style.color=`var(--${k})`;return getComputedStyle(que).color};return{chu:v('chu'),mo:v('mo'),ke:v('ke'),the:v('the'),lai:v('lai'),lo:v('lo'),a:v('a'),b:v('b')}};
const so=(v,n=sl)=>v.toLocaleString('vi-VN',{minimumFractionDigits:n,maximumFractionDigits:n});
const tim=t=>{let a=0,b=d.t.length-1;while(a<b){const m=(a+b+1)>>1;if(d.t[m]<=t)a=m;else b=m-1}return a};
const khung=k=>K[k]||(K[k]=M.gop(raw,k));
const vx=i=>(W-RM)/2+(i-giua)*bw,ix=x=>giua+(x-(W-RM)/2)/bw;
const kep=()=>{bw=Math.min(40,Math.max(.25,bw));if(d)giua=Math.min(d.t.length-1,Math.max(0,giua))};
function lon(){W=Math.max(280,cv.clientWidth);H=cv.clientHeight;const r=Math.min(3,devicePixelRatio||1);cv.width=Math.round(W*r);cv.height=Math.round(H*r);X.setTransform(r,0,0,r,0,0);ve()}
function ve(){if(cho)return;cho=requestAnimationFrame(()=>{cho=0;ve1()})}
let Y=null,VT=[];
function ve1(){const c=mau();X.clearRect(0,0,W,H);X.font='12px system-ui,"Segoe UI",sans-serif';VT=[];if(!d){X.fillStyle=c.mo;X.fillText('Đang tải giá…',12,24);return}
 const pw=W-RM,ph=H-BM,i0=Math.max(0,Math.floor(ix(0))-1),i1=Math.min(d.t.length-1,Math.ceil(ix(pw))+1);let hi=-1e18,lo=1e18;for(let i=i0;i<=i1;i++){if(d.h[i]>hi)hi=d.h[i];if(d.l[i]<lo)lo=d.l[i]}
 const s=L[xem];if(s&&s.b>=i0&&s.a<=i1){hi=Math.max(hi,s.e,s.x);lo=Math.min(lo,s.e,s.x);const r=hi-lo;if(s.sl!=null&&s.sl<hi+r&&s.sl>lo-r){hi=Math.max(hi,s.sl);lo=Math.min(lo,s.sl)}}
 if(!(hi>lo)){hi+=1;lo-=1}const p=(hi-lo)*.09;hi+=p;lo-=p;const y=Y=v=>(hi-v)/(hi-lo)*ph;Y.nguoc=q=>hi-q/ph*(hi-lo);
 // lưới giá
 let st=(hi-lo)/6,q=10**Math.floor(Math.log10(st));st=st/q>5?10*q:st/q>2?5*q:st/q>1?2*q:q;const n0=Math.max(0,Math.min(sl,-Math.floor(Math.log10(st)+1e-9)));X.lineWidth=1;X.textBaseline='middle';for(let v=Math.ceil(lo/st)*st;v<hi;v+=st){const u=Math.round(y(v))+.5;X.strokeStyle=c.ke;X.beginPath();X.moveTo(0,u);X.lineTo(pw,u);X.stroke();X.fillStyle=c.mo;X.textAlign='left';if(u>8&&u<ph-4)X.fillText(so(v,n0),pw+6,u)}
 // lưới ngày
 const cg=(d.t[Math.min(i1,d.t.length-1)]-d.t[i0])/Math.max(1,pw/110),D=86400,kieu=cg>200*D?0:cg>20*D?1:cg>.7*D?2:3;let cu='',xc=-99;X.textAlign='center';for(let i=i0;i<=i1;i++){const w=new Date(d.t[i]*1e3),k=kieu===0?w.getUTCFullYear():kieu===1?w.getUTCFullYear()+'/'+w.getUTCMonth():kieu===2?Math.floor(d.t[i]/D):Math.floor(d.t[i]/21600);if(k===cu)continue;const dau=cu==='';cu=k;const x=vx(i);if(dau||x-xc<78||x>pw-26||x<26)continue;xc=x;X.strokeStyle=c.ke;X.beginPath();X.moveTo(Math.round(x)+.5,0);X.lineTo(Math.round(x)+.5,ph);X.stroke();X.fillStyle=c.mo;const z=v=>String(v).padStart(2,'0');X.fillText(kieu===0?w.getUTCFullYear():kieu===1?`${w.getUTCMonth()+1}/${w.getUTCFullYear()}`:kieu===2?`${w.getUTCDate()}/${w.getUTCMonth()+1}/${String(w.getUTCFullYear()).slice(2)}`:`${z(w.getUTCHours())}:00 ${w.getUTCDate()}/${w.getUTCMonth()+1}`,x,ph+12)}
 X.save();X.beginPath();X.rect(0,0,pw,ph);X.clip();
 // nến
 X.strokeStyle=c.mo;X.fillStyle=c.mo;if(bw<2.2){X.beginPath();const n=Math.max(1,Math.floor(1/bw));for(let i=i0;i<=i1;i+=n){let a=-1e18,b=1e18;for(let j=i;j<Math.min(i1+1,i+n);j++){a=Math.max(a,d.h[j]);b=Math.min(b,d.l[j])}const x=vx(i);X.moveTo(x,y(a));X.lineTo(x,Math.max(y(b),y(a)+1))}X.stroke()}
 else{const t=Math.max(1,Math.floor(bw*.68));for(let i=i0;i<=i1;i++){const x=Math.round(vx(i))+.5,a=y(d.o[i]),b=y(d.c[i]);X.beginPath();X.moveTo(x,y(d.h[i]));X.lineTo(x,y(d.l[i]));X.stroke();const u=Math.min(a,b),h=Math.max(1,Math.abs(a-b));if(d.c[i]>=d.o[i]&&t>2){X.fillStyle=c.the;X.fillRect(x-t/2,u,t,h);X.strokeRect(x-t/2,u,t,h);X.fillStyle=c.mo}else X.fillRect(x-t/2,u,t,h)}}
 // lệnh
 const T=[];for(let i=0;i<L.length;i++){const x=L[i];if(x.b>=i0&&x.a<=i1&&i!==xem)T.push(i)}const day=T.length>140;if(s&&s.b>=i0&&s.a<=i1)T.push(xem);
 for(const i of T){const o=L[i],ch=i===xem,xa=vx(o.a),xb=vx(o.b),ya=y(o.e),yb=y(o.x),m=o.r>0?c.lai:c.lo;VT.push([i,xa,ya,xb,yb]);X.globalAlpha=ch?1:xem>=0&&day?.45:.8;X.strokeStyle=m;X.lineWidth=ch?2.5:1.5;X.setLineDash([]);X.beginPath();X.moveTo(xa,ya);X.lineTo(xb,yb);X.stroke();
  if(ch&&o.sl!=null){X.lineWidth=1.5;X.setLineDash([5,4]);X.strokeStyle=c.lo;X.beginPath();X.moveTo(xa,y(o.sl));X.lineTo(Math.max(xb,xa+40),y(o.sl));X.stroke();X.setLineDash([]);X.fillStyle=c.chu;X.textAlign='right';X.fillText('SL',xa-6,y(o.sl))}
  const z=ch?7:day?3:5,k=o.s>0?1:-1;X.fillStyle=m;X.strokeStyle=c.the;X.lineWidth=1.5;X.beginPath();X.moveTo(xa,ya-k*z);X.lineTo(xa-z,ya+k*z);X.lineTo(xa+z,ya+k*z);X.closePath();X.fill();if(!day||ch)X.stroke();X.beginPath();X.arc(xb,yb,ch?5:day?2:3.5,0,7);X.fill();if(!day||ch)X.stroke();
  if(ch){X.font='600 13px system-ui,"Segoe UI",sans-serif';const t=`${o.s>0?'Buy':'Sell'} ${o.r>0?'+':o.r<0?'−':''}${so(Math.abs(o.r),2)}R`,w=X.measureText(t).width+12,x=Math.min(pw-w-4,Math.max(4,xb+10)),u=Math.min(ph-14,Math.max(14,yb));X.fillStyle=c.the;X.strokeStyle=m;X.lineWidth=1;X.fillRect(x,u-11,w,22);X.strokeRect(x,u-11,w,22);X.fillStyle=c.chu;X.textAlign='left';X.fillText(t,x+6,u);X.font='12px system-ui,"Segoe UI",sans-serif'}
  X.globalAlpha=1}
 if(ro){X.strokeStyle=c.mo;X.lineWidth=1;X.setLineDash([3,3]);X.beginPath();const x=Math.round(vx(Math.round(ix(ro[0]))))+.5;X.moveTo(x,0);X.lineTo(x,ph);X.moveTo(0,ro[1]);X.lineTo(pw,ro[1]);X.stroke();X.setLineDash([])}
 X.restore();if(ro&&ro[1]<ph){X.fillStyle=c.chu;X.fillRect(pw,ro[1]-9,RM,18);X.fillStyle=c.the;X.textAlign='left';X.fillText(so(Y.nguoc(ro[1])),pw+5,ro[1])}
 const j=ro?Math.min(d.t.length-1,Math.max(0,Math.round(ix(ro[0])))):-1;if(j>=0){const w=new Date(d.t[j]*1e3).toLocaleString('vi-VN',{timeZone:'UTC',day:'2-digit',month:'2-digit',year:'numeric',...(kh<24?{hour:'2-digit',minute:'2-digit'}:{})});doc(`${w}${kh<24?' UTC':''}. Mở ${so(d.o[j])}, cao ${so(d.h[j])}, thấp ${so(d.l[j])}, đóng ${so(d.c[j])}`)}else doc('')}
const vt=()=>{for(const o of L){o.a=tim(o.t);o.b=Math.max(o.a,tim(o.T))}};
const gan=(x,y)=>{let b=-1,m=22;for(const[i,xa,ya,xb,yb]of VT){const z=Math.min(Math.hypot(x-xa,y-ya),Math.hypot(x-xb,y-yb));if(z<=m){m=z;b=i}}return b};
const den=(i,phong)=>{xem=i;const o=L[i];if(o&&d){if(phong){const n=Math.max(1,o.b-o.a);bw=Math.min(14,Math.max(.6,(W-RM)*.42/Math.max(n,18)))}giua=(o.a+o.b)/2;kep()}ve()};
const P=new Map();let di=null,ch0=null;const td=v=>{const r=cv.getBoundingClientRect();return[v.clientX-r.left,v.clientY-r.top]};
cv.style.touchAction='pan-y';cv.tabIndex=0;
cv.addEventListener('pointerdown',v=>{if(!d)return;P.set(v.pointerId,td(v));try{cv.setPointerCapture(v.pointerId)}catch{}if(P.size===1)di={x:td(v)[0],y:td(v)[1],g:giua,xa:0};if(P.size===2){const[a,b]=[...P.values()];ch0={k:Math.max(20,Math.abs(a[0]-b[0])),bw,i:ix((a[0]+b[0])/2)};di=null}});
cv.addEventListener('pointermove',v=>{if(!d)return;const p=td(v);if(P.has(v.pointerId))P.set(v.pointerId,p);if(P.size===2&&ch0){const[a,b]=[...P.values()],m=(a[0]+b[0])/2;bw=ch0.bw*Math.max(20,Math.abs(a[0]-b[0]))/ch0.k;kep();giua=ch0.i-(m-(W-RM)/2)/bw;kep();ro=null}else if(di){di.xa=Math.max(di.xa,Math.abs(p[0]-di.x));if(di.xa>3){giua=di.g-(p[0]-di.x)/bw;kep();cv.style.cursor='grabbing'}ro=v.pointerType==='mouse'?p:null}else{ro=p;cv.style.cursor=gan(...p)>=0?'pointer':'crosshair'}ve()});
const nha=(v,bam)=>{const p=td(v);if(bam&&di&&di.xa<=5&&P.size===1){const i=gan(...p);if(i>=0)chon(i);else{ro=p;ve()}}P.delete(v.pointerId);if(P.size<2)ch0=null;di=null;cv.style.cursor=''};
cv.addEventListener('pointerup',v=>nha(v,true));cv.addEventListener('pointercancel',v=>nha(v,false));cv.addEventListener('pointerleave',v=>{if(v.pointerType==='mouse'&&!di){ro=null;ve()}});
cv.addEventListener('wheel',v=>{if(!d)return;v.preventDefault();if(Math.abs(v.deltaX)>Math.abs(v.deltaY)){giua+=v.deltaX/bw}else{const x=td(v)[0],i=ix(x);bw*=Math.exp(-Math.max(-60,Math.min(60,v.deltaY*(v.deltaMode?20:1)))*.004);kep();giua=i-(x-(W-RM)/2)/bw}kep();ve()},{passive:false});
const phong=k=>{bw*=k;kep();ve()};cv.addEventListener('keydown',v=>{const n=(W-RM)/bw*.15;if(v.key==='ArrowLeft')giua-=n;else if(v.key==='ArrowRight')giua+=n;else if(v.key==='+'||v.key==='=')bw*=1.25;else if(v.key==='-')bw/=1.25;else return;v.preventDefault();kep();ve()});
new ResizeObserver(()=>{if(cv.clientWidth&&(cv.clientWidth!==W||cv.clientHeight!==H))lon()}).observe(cv);matchMedia('(prefers-color-scheme:dark)').addEventListener('change',ve);
return{gia(r,sole,k){raw=r;K={1:r};sl=sole;kh=k;d=khung(k);vt();kep();ve()},trong(){d=null;L=[];xem=-1;ve()},lenh(a){L=a;xem=-1;if(d)vt();ve()},khung(k){if(!raw)return;const t=d.t[Math.round(Math.min(d.t.length-1,Math.max(0,giua)))],cu=kh;kh=k;d=khung(k);vt();giua=tim(t);bw=Math.max(bw*Math.sqrt(k/cu),1);if(xem>=0)den(xem,true);else{kep();ve()}},den,phong,cuoi(){if(d){giua=d.t.length-(W-RM)/bw*.4;kep();ve()}},trangthai:()=>({bw,giua,n:L.length,xem,W,H,VT:VT.length})}}
})(window);
