// Máy thử luật: tín hiệu tính khi nến đóng, vào ở giá mở nến sau, SL xét trước TP trong cùng một nến.
(function(g){
const MA={VANG:['Vàng',.01,1.2,0],BAC:['Bạc',.001,5,0],BTC:['BTC',.1,2.5,2.3],ETH:['ETH',.01,7.5,2.3],US500:['S&P 500',.1,1.5,1],JPY:['USD/JPY',.001,1,1],EURUSD:['EUR/USD',1e-5,1,1],GBPUSD:['GBP/USD',1e-5,1.2,1],AUDUSD:['AUD/USD',1e-5,1.8,1],NZDUSD:['NZD/USD',1e-5,2.2,1],USDCAD:['USD/CAD',1e-5,1.5,1],USDCHF:['USD/CHF',1e-5,1.6,1],EURJPY:['EUR/JPY',.001,1.5,1],GBPJPY:['GBP/JPY',.001,1.8,1],AUDJPY:['AUD/JPY',.001,2.2,1],EURGBP:['EUR/GBP',1e-5,1.8,1]}; // tên, đơn vị giá, phí mỗi lệnh (bps), phí qua đêm khi Buy (bps)
function doc(s,p){const L=s.trim().split('\n'),n=L.length-1,d={t:new Float64Array(n),o:new Float64Array(n),h:new Float64Array(n),l:new Float64Array(n),c:new Float64Array(n)};let t=0,c=0;for(let i=0;i<n;i++){const a=L[i+1].split(',');t+=+a[0];const o=c+ +a[1];c=o+ +a[4];d.t[i]=t*3600;d.o[i]=o*p;d.c[i]=c*p;d.h[i]=(Math.max(o,c)+ +a[2])*p;d.l[i]=(Math.min(o,c)- +a[3])*p}return d}
function gop(d,gi){if(gi===1)return d;const w=gi*3600,T=[],O=[],H=[],L=[],C=[];let k=-1,q=-1;for(let i=0;i<d.t.length;i++){const b=Math.floor(d.t[i]/w);if(b!==q){q=b;k++;T.push(b*w);O.push(d.o[i]);H.push(d.h[i]);L.push(d.l[i]);C.push(d.c[i])}else{if(d.h[i]>H[k])H[k]=d.h[i];if(d.l[i]<L[k])L[k]=d.l[i];C[k]=d.c[i]}}return{t:Float64Array.from(T),o:Float64Array.from(O),h:Float64Array.from(H),l:Float64Array.from(L),c:Float64Array.from(C)}}
function atr(d,n=14){const N=d.c.length,A=new Float64Array(N).fill(NaN);let s=0;for(let i=0;i<N;i++){const p=i?d.c[i-1]:d.o[0],x=Math.max(d.h[i],p)-Math.min(d.l[i],p);if(i<n){s+=x;if(i===n-1)A[i]=s/n}else A[i]=(A[i-1]*(n-1)+x)/n}return A}
function tb(c,n){const N=c.length,A=new Float64Array(N).fill(NaN);let s=0;for(let i=0;i<N;i++){s+=c[i];if(i>=n)s-=c[i-n];if(i>=n-1)A[i]=s/n}return A}
function truoc(x,n,lon){const N=x.length,A=new Float64Array(N).fill(NaN),q=new Int32Array(N);let a=0,b=0;for(let i=0;i<N;i++){while(a<b&&q[a]<i-n)a++;if(i>=n)A[i]=x[q[a]];while(a<b&&(lon?x[q[b-1]]<=x[i]:x[q[b-1]]>=x[i]))b--;q[b++]=i}return A} // cao/thấp nhất của n nến TRƯỚC nến i
function rsi(c,n){const N=c.length,A=new Float64Array(N).fill(NaN);let u=0,v=0;for(let i=1;i<N;i++){const x=c[i]-c[i-1],a=x>0?x:0,b=x<0?-x:0;if(i<=n){u+=a/n;v+=b/n}else{u+=(a-u)/n;v+=(b-v)/n}if(i>=n)A[i]=u+v?100*u/(u+v):50}return A}
function tinhieu(d,A,p){const N=d.c.length,S=new Int8Array(N),{o,h,l,c,t}=d,n=p.n,g=p.khung,mn=Math.max(1,Math.round((t.length/((t[N-1]-t[0])/86400*5/7))||1));let a,b;
 if(p.luat==='dinh'||p.luat==='quet'){a=truoc(h,n,1);b=truoc(l,n,0);for(let i=n;i<N;i++)S[i]=p.luat==='dinh'?(c[i]>a[i]?1:c[i]<b[i]?-1:0):(l[i]<b[i]&&c[i]>b[i]?1:0)-(h[i]>a[i]&&c[i]<a[i]?1:0)}
 else if(p.luat==='rsi'){a=rsi(c,n);for(let i=n+1;i<N;i++)S[i]=a[i]<30&&a[i-1]>=30?1:a[i]>70&&a[i-1]<=70?-1:0}
 else if(p.luat==='tb'){a=tb(c,n);b=tb(c,4*n);for(let i=4*n;i<N;i++){const x=a[i]-b[i],y=a[i-1]-b[i-1];S[i]=x>0&&y<=0?1:x<0&&y>=0?-1:0}}
 else if(p.luat==='nen'){for(let i=15;i<N;i++){const x=c[i]-o[i];S[i]=Math.abs(x)>n/10*A[i-1]?Math.sign(x):0}}
 else if(p.luat==='gio'){const k=Math.max(1,Math.round(24/g));for(let i=k;i<N;i++)if(g===24||Math.floor(t[i]%86400/3600/g)===Math.floor((n%24)/g))S[i]=p.chieu==='buy'?1:p.chieu==='sell'?-1:Math.sign(c[i]-c[i-k])}
 if(p.nguoc&&!(p.luat==='gio'&&p.chieu!=='hai'))for(let i=0;i<N;i++)S[i]=-S[i];
 const x=p.loc!=='khong'?tb(c,Math.max(2,p.ngay*mn)):null;
 for(let i=0;i<N;i++){if(!S[i])continue;if(p.chieu==='buy'&&S[i]<0||p.chieu==='sell'&&S[i]>0){S[i]=0;continue}if(x){const y=Math.sign(c[i]-x[i]);if(!(p.loc==='cung'?y===S[i]:y===-S[i])){S[i]=0;continue}}if(g<24&&(p.tu!==0||p.den!==24)){const q=t[i]%86400/3600,ok=p.tu<p.den?q>=p.tu&&q<p.den:q>=p.tu||q<p.den;if(!ok)S[i]=0}}
 return S}
function lenh(d,A,i,s,p,ph,sw){const{t,o,h,l,c}=d,N=c.length,a=i+1;if(a>=N||!(A[i]>0))return null;const e=o[a],w=p.sl*A[i],tp=p.tp>0?e+s*p.tp*w:null;let st=e-s*w,pk=e,cost=ph*1e-4*e/w,j=a,r,x,ly;
 for(;;){if(s>0?l[j]<=st:h[j]>=st){x=j>a?(s>0?Math.min(st,o[j]):Math.max(st,o[j])):st;ly=st===e-s*w?'SL':'SL kéo';break}
  if(tp!==null&&(s>0?h[j]>=tp:l[j]<=tp)){x=tp;ly='TP';break}
  if(j-a+1>=p.giu||j===N-1){x=c[j];ly=j===N-1&&j-a+1<p.giu?'hết dữ liệu':'hết giờ giữ';break}
  if(p.keo>0){pk=s>0?Math.max(pk,h[j]):Math.min(pk,l[j]);const y=pk-s*p.keo*A[i];st=s>0?Math.max(st,y):Math.min(st,y)}
  j++}
 if(s>0&&sw)cost+=sw*1e-4*e/w*Math.max(0,Math.floor((t[j]+p.khung*3600-1)/86400)-Math.floor(t[a]/86400));
 r=(x-e)*s/w-cost;return{i,s,a,b:j,t:t[a],T:t[j],e,x,sl:e-s*w,tp,r,ly}}
function chay(d,p,k,A,S){const m=MA[k],ph=m[2]*(p.phi??1),R=[];A=A||atr(d);S=S||tinhieu(d,A,p);let i=0;const N=d.c.length;while(i<N-1){if(!S[i]){i++;continue}const x=lenh(d,A,i,S[i],p,ph,m[3]*(p.phi??1));if(!x){i++;continue}R.push(x);i=Math.max(x.b,i+1)}return R}
function so(R,a,b){const Y=R.filter(x=>x.t>=a&&x.t<b),n=Y.length;if(!n)return{n:0};let e=0,pk=0,sut=0,w=0,g=0,q=0;for(const x of Y){e+=x.r;pk=Math.max(pk,e);sut=Math.max(sut,pk-e);if(x.r>0){w++;g+=x.r}else q-=x.r}const nam=(b-a)/31557600,z=Y.map(x=>x.r).sort((u,v)=>v-u);return{n,tong:e,nam:e/nam,sut,win:w/n,tb:e/n,pf:q?g/q:Infinity,bo10:n>10?z.slice(10).reduce((u,v)=>u+v,0)/(n-10):null}}
function bua(d,p,k,A,R,a,b,lan=1000,hat=7){const Y=R.filter(x=>x.t>=a&&x.t<b),m=MA[k],f=p.phi??1,n=Y.length;if(!n)return 1;const N=d.t.length;let u=0;while(u<N&&d.t[u]<a)u++;let v=u;while(v<N&&d.t[v]<b)v++;u=Math.max(u-1,14);v=Math.min(v-1,N-2);if(v<=u)return 1;const nh=[new Float64Array(N).fill(NaN),new Float64Array(N).fill(NaN)],th=Y.reduce((q,x)=>q+x.r,0);let z=hat>>>0,hon=0;const rd=()=>{z=(z+0x6D2B79F5)>>>0;let y=Math.imul(z^z>>>15,1|z);y=y+Math.imul(y^y>>>7,61|y)^y;return((y^y>>>14)>>>0)/4294967296};
 for(let q=0;q<lan;q++){let e=0;for(let x=0;x<n;x++){const s=Y[x].s,i=u+Math.floor(rd()*(v-u)),B=nh[s>0?0:1];if(isNaN(B[i])){const y=lenh(d,A,i,s,p,m[2]*f,m[3]*f);B[i]=y?y.r:0}e+=B[i]}if(e>=th)hon++}return(hon+1)/(lan+1)}
g.May={MA,doc,gop,atr,tb,truoc,rsi,tinhieu,lenh,chay,so,bua};if(typeof module!=='undefined')module.exports=g.May})(typeof window!=='undefined'?window:globalThis);
