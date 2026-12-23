const LOVE=["I love you","Je t'aime","Te quiero","Ti amo","Ich liebe dich","Eu te amo","Ik hou van jou","Jag älskar dig","Jeg elsker deg","Jeg elsker dig","Minä rakastan sinua","Ég elska þig","Kocham cię","Miluji tě","Ľúbim ťa","Szeretlek","Te iubesc","Σ' αγαπώ","Я тебя люблю","Я тебе кохаю","Обичам те","Volim te","Ljubim te","Seni seviyorum","أحبك","אני אוהב אותך","دوستت دارم","मैं तुमसे प्यार करता हूँ","நான் உன்னை காதலிக்கிறேன்","నేను నిన్ను ప్రేమిస్తున్నాను","ನಾನು ನಿನ್ನನ್ನು ಪ್ರೀತಿಸುತ್ತೇನೆ","ഞാൻ നിന്നെ സ്നേഹിക്കുന്നു","আমি তোমাকে ভালোবাসি","मी तुझ्यावर प्रेम करतो","હું તને પ્રેમ કરું છું","ਮੈਂ ਤੈਨੂੰ ਪਿਆਰ ਕਰਦਾ ਹਾਂ","මම ඔයාට ආදරෙයි","我爱你","愛してる","사랑해","ฉันรักคุณ","Anh yêu em","Aku cinta kamu","Mahal kita","Nakupenda","Ngiyakuthanda","Ek is lief vir jou","Is breá liom thú","Te amo","Ma armastan sind","Es tevi mīlu","Aš tave myliu"];
const SORRY=["I'm sorry","என்னை மன்னித்துவிடு","I'm sorry","मुझे माफ़ कर दो","I'm sorry","Je suis désolé","I'm sorry","Lo siento","I'm sorry","Mi dispiace","I'm sorry","Es tut mir leid","I'm sorry","ごめんなさい","I'm sorry","미안해","I'm sorry","对不起","I'm sorry","Прости меня","I'm sorry","Özür dilerim","I'm sorry","Συγγνώμη","I'm sorry","ക്ഷമിക്കണം","I'm sorry","Desculpa","I'm sorry","Przepraszam","I'm sorry","Xin lỗi","I'm sorry","Maaf"];
const s4=document.getElementById('s4'),cv=document.getElementById('cv4'),c4=cv.getContext('2d'),s4img=new Image();s4img.src='img/last.jpg';
const isGuy=(u,v)=>u>0.655||(u<0.2&&v>0.4&&v<0.53);
let s4raf=0;
let S4C=null;const mkS4=(dur)=>{let t0=0;
const dpr=Math.min(1.6,window.devicePixelRatio||1),W=s4.clientWidth,H=s4.clientHeight;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);
const iw=s4img.naturalWidth,ih=s4img.naturalHeight,VW=1000,VH=VW*ih/iw;
const g=document.createElement('canvas');g.width=900;g.height=Math.round(900*ih/iw);const gx=g.getContext('2d');gx.drawImage(s4img,0,0,g.width,g.height);
const d=gx.getImageData(0,0,g.width,g.height),p=d.data;
for(let i=0;i<p.length;i+=4){const l=(0.299*p[i]+0.587*p[i+1]+0.114*p[i+2])/255,t=Math.pow(Math.min(1,l*2.3),0.5),f=l>0.004?t/l:0;p[i]=Math.min(255,p[i]*f);p[i+1]=Math.min(255,p[i+1]*f);p[i+2]=Math.min(255,p[i+2]*f)}
gx.putImageData(d,0,0);
const COLS=48,cw=VW/COLS,chh=cw/3.3,ROWS=Math.ceil(VH/chh),k=g.width/VW;
const FONT="600 10px 'Inter','Noto Sans',system-ui,sans-serif";c4.font=FONT;const wid={};
const cells=[];let gi=0,si=0,best=null,bd=1e9;const tx=0.27*VW,ty=0.335*VH;
for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++){const x=c*cw,y=r*chh,mx=x+cw/2,my=y+chh/2;
const px=Math.min(g.width-1,Math.floor(mx*k)),py=Math.min(g.height-1,Math.floor(my*k));{const q=(py*g.width+px)*4;if(p[q]+p[q+1]+p[q+2]<27)continue}
const guy=isGuy(mx/VW,my/VH),w=guy?SORRY[si++%SORRY.length]:LOVE[gi++%LOVE.length];if(!(w in wid))wid[w]=c4.measureText(w).width;
const cell={x,y,w};cells.push(cell);if(!guy){const dd=(mx-tx)**2+(my-ty)**2;if(dd<bd){bd=dd;best=cell}}}
best.w='I love you';if(!('I love you' in wid))wid['I love you']=c4.measureText('I love you').width;
const SPOTS=[{u:.34,v:.325,w:'நான் உன்னை காதலிக்கிறேன்',lang:'Tamil',mean:'I love you'},{u:.80,v:.445,w:'என்னை மன்னித்துவிடு',lang:'Tamil',mean:'I\u2019m sorry'},{u:.345,v:.418,w:'Te quiero',lang:'Spanish',mean:'I love you'},{u:.80,v:.325,w:'미안해',lang:'Korean',mean:'I\u2019m sorry'}];
for(const sp of SPOTS){const X=sp.u*VW,Y=sp.v*VH;if(!(sp.w in wid))wid[sp.w]=c4.measureText(sp.w).width;let nb=null,nd=1e9;for(const e of cells){const dx=(e.x+cw/2-X)/cw,dy=(e.y+chh/2-Y)/(chh*3.3),d2=dx*dx+dy*dy;if(d2<nd){nd=d2;nb=e}const rw=Math.round(e.y/chh),cl=Math.round(e.x/cw);if(d2<3.2&&(rw+cl)%2===0)e.w=sp.w}if(nb)nb.w=sp.w}
best.w='I love you';

const ky=chh*.96/10;
const AL={},BO={},OB=cw*.006;{const mw=240,mh=Math.round(mw*chh/cw),mc=document.createElement('canvas');mc.width=mw;mc.height=mh;const mx=mc.getContext('2d',{willReadFrequently:true}),ms=mw/cw,cov={},covB={};
for(const w of Object.keys(wid)){mx.setTransform(1,0,0,1,0,0);mx.clearRect(0,0,mw,mh);mx.fillStyle='#fff';mx.font=FONT;mx.textBaseline='alphabetic';const kx=(cw*.94)/wid[w];mx.setTransform(ms*kx,0,0,ms*ky,cw*.03*ms,chh*.82*ms);mx.fillText(w,0,0);
const a=mx.getImageData(0,0,mw,mh).data;let t=0;for(let i=3;i<a.length;i+=4)t+=a[i];cov[w]=t/(255*mw*mh);
mx.fillText(w,OB/kx,0);const a2=mx.getImageData(0,0,mw,mh).data;t=0;for(let i=3;i<a2.length;i+=4)t+=a2[i];covB[w]=t/(255*mw*mh)}
const all=cells.map(e=>cov[e.w]).filter(v=>v>0).sort((a,b)=>a-b),tgt=all[Math.floor(all.length*.5)]||.2;
for(const w in cov){if(cov[w]>=tgt)AL[w]=Math.max(.25,tgt/cov[w]);else if(covB[w]>cov[w]*1.05){BO[w]=1;AL[w]=Math.min(1,tgt/covB[w])}else AL[w]=1}}
const drawCells=(ctx,s,ox,oy,x0,y0,x1,y1)=>{ctx.fillStyle='#fff';ctx.font=FONT;ctx.textBaseline='alphabetic';
for(const e of cells){if(e.x+cw<x0||e.x>x1||e.y+chh<y0||e.y>y1)continue;ctx.globalAlpha=AL[e.w]||1;const kx=(cw*.94)/wid[e.w];ctx.setTransform(s*kx,0,0,s*ky,ox+(e.x+cw*.03)*s,oy+(e.y+chh*.82)*s);ctx.fillText(e.w,0,0);if(BO[e.w])ctx.fillText(e.w,OB/kx,0)}
ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1};
const tint=(ctx,s,ox,oy)=>{ctx.globalCompositeOperation='multiply';ctx.drawImage(g,ox,oy,VW*s,VH*s);ctx.globalCompositeOperation='source-over'};
const s1=Math.min(cv.width/VW,cv.height/VH)*.96,s0=cv.width*.8/cw,sc=s1*2.4;
const bm=document.createElement('canvas');bm.width=Math.round(VW*sc);bm.height=Math.round(VH*sc);const bx=bm.getContext('2d');bx.fillStyle='#000';bx.fillRect(0,0,bm.width,bm.height);
drawCells(bx,sc,0,0,-1,-1,VW+1,VH+1);tint(bx,sc,0,0);
const cx0=best.x+cw/2,cy0=best.y+chh/2,cx1=VW/2,cy1=VH/2;

const render=(s,ccx,ccy)=>{const ox=cv.width/2-ccx*s,oy=cv.height/2-ccy*s;
c4.setTransform(1,0,0,1,0,0);c4.fillStyle='#000';c4.fillRect(0,0,cv.width,cv.height);
if(s<=sc){c4.imageSmoothingQuality='high';c4.drawImage(bm,ox,oy,VW*s,VH*s)}
else{drawCells(c4,s,ox,oy,-ox/s,-oy/s,(cv.width-ox)/s,(cv.height-oy)/s);tint(c4,s,ox,oy)}};
const view=()=>{const zb=s4.querySelector('.s4zoom'),SMAX=Math.min(s0,s1*24);let cs=s1,cx=cx1,cy=cy1,ts=s1,tx=cx1,ty=cy1,anim=0,hintT;if(s4._vreset){s4._vreset();return}
const clampC=(s,x,y)=>{const hw=cv.width/2/s,hh=cv.height/2/s;return[VW*s<=cv.width?VW/2:Math.max(hw,Math.min(VW-hw,x)),VH*s<=cv.height?VH/2:Math.max(hh,Math.min(VH-hh,y))]};
const tick=()=>{const a=.14;cs=Math.exp(Math.log(cs)+(Math.log(ts)-Math.log(cs))*a);cx+=(tx-cx)*a;cy+=(ty-cy)*a;
if(Math.abs(Math.log(ts/cs))<.002&&Math.abs(tx-cx)*cs<.5&&Math.abs(ty-cy)*cs<.5){cs=ts;cx=tx;cy=ty;anim=0}else anim=requestAnimationFrame(tick);render(cs,cx,cy)};
const kick=()=>{if(!anim)anim=requestAnimationFrame(tick)};
const setT=(s,x,y)=>{ts=Math.max(s1,Math.min(SMAX,s));[tx,ty]=clampC(ts,x,y);kick();const z=ts>s1*1.05;s4.classList.toggle('zoomed',z);if(z){clearTimeout(hintT);zb.textContent='Back to full view';zb.classList.add('on')}else if(zb.textContent!=='Pinch or double-tap to look closer')zb.classList.remove('on')};
const P=e=>{const r=cv.getBoundingClientRect(),q=cv.width/r.width;return{x:(e.clientX-r.left)*q,y:(e.clientY-r.top)*q}};
const zoomAt=(p,ns)=>{ns=Math.max(s1,Math.min(SMAX,ns));const ix=tx+(p.x-cv.width/2)/ts,iy=ty+(p.y-cv.height/2)/ts;setT(ns,ix-(p.x-cv.width/2)/ns,iy-(p.y-cv.height/2)/ns)};
const ptr=new Map();let pinch=null,moved=0,lastTap=0,lastP=null;
s4.addEventListener('pointerdown',e=>{if(e.target.closest('.s4zoom'))return;try{s4.setPointerCapture(e.pointerId)}catch(_){}ptr.set(e.pointerId,P(e));if(ptr.size===1)moved=0;
if(ptr.size===2){const[a,b]=[...ptr.values()],m={x:(a.x+b.x)/2,y:(a.y+b.y)/2};pinch={d0:Math.hypot(a.x-b.x,a.y-b.y)||1,s0:ts,ix:tx+(m.x-cv.width/2)/ts,iy:ty+(m.y-cv.height/2)/ts};moved=99}});
s4.addEventListener('pointermove',e=>{if(!ptr.has(e.pointerId))return;const prev=ptr.get(e.pointerId),p=P(e);ptr.set(e.pointerId,p);
if(ptr.size>=2&&pinch){const[a,b]=[...ptr.values()],m={x:(a.x+b.x)/2,y:(a.y+b.y)/2},ns=Math.max(s1,Math.min(SMAX,pinch.s0*Math.hypot(a.x-b.x,a.y-b.y)/pinch.d0));setT(ns,pinch.ix-(m.x-cv.width/2)/ns,pinch.iy-(m.y-cv.height/2)/ns)}
else if(ptr.size===1){moved+=Math.hypot(p.x-prev.x,p.y-prev.y);if(ts>s1)setT(ts,tx-(p.x-prev.x)/ts,ty-(p.y-prev.y)/ts)}});
const up=e=>{if(!ptr.has(e.pointerId))return;const p=ptr.get(e.pointerId);ptr.delete(e.pointerId);if(ptr.size<2)pinch=null;
if(ptr.size===0&&moved<12*(cv.width/s4.clientWidth)){const now=performance.now();if(now-lastTap<320&&lastP&&Math.hypot(p.x-lastP.x,p.y-lastP.y)<60){lastTap=0;if(ts>s1*1.05)setT(s1,VW/2,VH/2);else zoomAt(p,s1*4)}else{lastTap=now;lastP=p}}};
s4.addEventListener('pointerup',up);s4.addEventListener('pointercancel',up);
s4.addEventListener('wheel',e=>{e.preventDefault();zoomAt(P(e),ts*Math.exp(-e.deltaY*.0015))},{passive:false});
zb.addEventListener('click',()=>{if(ts>s1*1.05)setT(s1,VW/2,VH/2)});
s4.classList.add('view');zb.textContent='Pinch or double-tap to look closer';zb.classList.add('on');hintT=setTimeout(()=>{if(!s4.classList.contains('zoomed')){zb.classList.remove('on');zb.textContent=''}},4000);s4._vreset=()=>{cs=ts=s1;cx=tx=cx1;cy=ty=cy1;s4.classList.remove('zoomed');s4.classList.add('view');render(cs,cx,cy)}};
const D=Math.max(14000,dur),sz=cv.width/(6.5*cw),sm=s1*1.9;
const K=[{t:0,s:s0,x:cx0,y:cy0},{t:.15,s:s1,x:cx1,y:cy1}];
const times=[[.22,.30],[.38,.46],[.54,.62],[.70,.78]];
SPOTS.forEach((sp,j)=>{const [a1,b1]=times[j],X=sp.u*VW,Y=sp.v*VH;if(j>0){const pv=SPOTS[j-1];K.push({t:(times[j-1][1]+a1)/2,s:sm,x:(pv.u*VW+X)/2,y:(pv.v*VH+Y)/2})}K.push({t:a1,s:sz,x:X,y:Y});K.push({t:b1,s:sz*1.04,x:X,y:Y})});
K.push({t:.88,s:s1,x:cx1,y:cy1});{const F=(1-1500/D)/.88;K.forEach(k=>{k.t*=F});times.forEach(q=>{q[0]*=F;q[1]*=F})}K.push({t:1,s:s1,x:cx1,y:cy1});
const sst=x=>x*x*(3-2*x);
const cam=t=>{let i=0;while(i<K.length-2&&t>K[i+1].t)i++;const A=K[i],B=K[i+1],f=sst(Math.min(1,Math.max(0,(t-A.t)/((B.t-A.t)||1))));return{s:Math.exp(Math.log(A.s)+(Math.log(B.s)-Math.log(A.s))*f),x:A.x+(B.x-A.x)*f,y:A.y+(B.y-A.y)*f}};
const label=t=>{for(let j=0;j<4;j++){const [a1,b1]=times[j];const o=Math.max(0,Math.min(1,(t-a1+.01)/.02,(b1+.015-t)/.02));if(o>0)return{sp:SPOTS[j],o}}return null};
const overlay=L=>{const W=cv.width,H=cv.height,u=W/400;c4.save();c4.globalAlpha=L.o;c4.textAlign='center';c4.textBaseline='middle';
let fs=46*u;const F=n=>`700 ${n}px 'Inter','Noto Sans',system-ui,sans-serif`;c4.font=F(fs);while(c4.measureText(L.sp.w).width>W*.86&&fs>16*u){fs-=2*u;c4.font=F(fs)}
c4.shadowColor='rgba(255,120,170,.9)';c4.shadowBlur=24*u;c4.fillStyle='#fff';c4.fillText(L.sp.w,W/2,H*.5);c4.shadowBlur=0;
c4.font=`600 ${15*u}px 'Inter',system-ui,sans-serif`;c4.fillStyle='rgba(255,255,255,.92)';c4.fillText('\u201c'+L.sp.mean+'\u201d',W/2,H*.5+fs*.95);
c4.font=`600 ${13*u}px 'Inter',system-ui,sans-serif`;const tw=c4.measureText(L.sp.lang).width+22*u,th=26*u,tx2=W-tw-14*u,ty2=H*.64;c4.fillStyle='rgba(0,0,0,.55)';c4.beginPath();if(c4.roundRect)c4.roundRect(tx2,ty2,tw,th,13*u);else c4.rect(tx2,ty2,tw,th);c4.fill();c4.fillStyle='#fff';c4.fillText(L.sp.lang,tx2+tw/2,ty2+th/2);c4.restore()};
const frame=now=>{const t=Math.min(1,(now-t0)/D),c=cam(t);render(c.s,c.x,c.y);const L=label(t);if(L)overlay(L);
if(t<1)s4raf=requestAnimationFrame(frame);else view()};
return{run:()=>{t0=performance.now();cancelAnimationFrame(s4raf);s4raf=requestAnimationFrame(frame)},first:()=>{const c=cam(0);render(c.s,c.x,c.y)}}};
const getS4=dur=>{const key=s4.clientWidth+'x'+s4.clientHeight+'|'+Math.round(dur);if(!S4C||S4C.key!==key){const o=mkS4(dur);S4C={key,run:o.run,first:o.first}}return S4C};
const runS4=dur=>getS4(dur).run();
window.prepS4=()=>{try{if(!(s4img.complete&&s4img.naturalWidth))return;const a=document.getElementById('music2'),d=window.D2||18965;getS4(d).first()}catch(_){}};
