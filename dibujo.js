/* Pantalla: lee el estado del motor y lo dibuja. No cambia nada de la pelea. */
(function(){'use strict';
const M=Motor,INK='#1c1a24',PAP='#fff3d6',AMB='#f0b43a',ROJ='#e2604f',AZU='#4a8fd9',VER='#57d08a';
const RID={agus:{n:'Agus',c:'#8fc4ff'},nacho:{n:'Nacho',c:'#ff9a6a'},benja:{n:'Benja',c:'#6fe0a4'},alfre:{n:'Alfre',c:'#ffd76a'},mateo:{n:'Mateo',c:'#c9b0ff'},juanse:{n:'Juanse',c:'#e8d3a0'}};
const F=s=>s+'px "Jersey 10",sans-serif',IM={},LIN=['#6ec6ff','#ff8a6a','#7fe89a','#ffd44a','#d0a8ff','#ff9ad0'];
let cv,g,W,H,DPR=1,PORT=true,VIS=true,FXS=[],PAR=[],cam=null,sac=0,flash=0,cinta=null,T=0,rel=0;
const CALM=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const carga=(k,u)=>new Promise(r=>{const i=new Image();i.onload=()=>{IM[k]=i;r()};i.onerror=()=>r();i.src=u});
async function prepara(c){cv=c;g=cv.getContext('2d');mide();addEventListener('resize',mide);const l=[carga('A','img/todos.webp')];for(const k of M.IDS){l.push(carga('c_'+k,'img/'+k+'_cara.webp'),carga('f_'+k,'img/'+k+'_fiesta.webp'))}for(const k in ESCENAS)if(k!=='brasil'){l.push(carga(k+'_m','img/'+k+'_m.webp'),carga(k+'_p','img/'+k+'_p.webp'));if(ESCENAS[k].f&&k!=='grupo')l.push(carga(k+'_f','img/'+k+'_f.webp'))}l.push(document.fonts.load(F(40)).catch(()=>0));await Promise.all(l)}
function mide(){DPR=Math.min(2.5,devicePixelRatio||1);W=innerWidth;H=innerHeight;PORT=H>W*1.05;cv.width=Math.round(W*DPR);cv.height=Math.round(H*DPR);cv.style.width=W+'px';cv.style.height=H+'px'}
const TINT={};
function spr(set,n,i,x,y,o){o=o||{};const q=(ATLAS[set]||{})[n];if(!q)return;const s=q[((i%q.length)+q.length)%q.length];let im=IM.A,sx=s[0],sy=s[1];if(o.t){const k=set+n+(i%q.length)+o.t+(o.ta||.5);let c=TINT[k];if(!c){c=TINT[k]=document.createElement('canvas');c.width=s[2];c.height=s[3];const h=c.getContext('2d');h.drawImage(im,sx,sy,s[2],s[3],0,0,s[2],s[3]);h.globalCompositeOperation='source-atop';h.globalAlpha=o.ta||.5;h.fillStyle=o.t;h.fillRect(0,0,s[2],s[3])}im=c;sx=sy=0}
  const w=s[2]/s[6],h=s[3]/s[6];g.save();g.translate(x,y);if(o.r)g.rotate(o.r);g.scale((o.d||1)*(o.s||1),o.s||1);if(o.a!==undefined)g.globalAlpha*=o.a;g.drawImage(im,sx,sy,s[2],s[3],-s[4],-s[5],w,h);g.restore()}
const el=(x,y,a,b)=>{g.beginPath();g.ellipse(x,y,a,b===undefined?a:b,0,0,7)};
function txt(s,x,y,z,c,al,b,f){g.font=F(z);g.textAlign=al||'center';g.textBaseline='middle';if(b!==0){g.lineJoin='miter';g.miterLimit=2;g.lineWidth=(b||z*.16);g.strokeStyle=f||INK;g.strokeText(s,x,y);g.strokeText(s,x,y+z*.05)}g.fillStyle=c;g.fillText(s,x,y)}
function cabe(s,z,w){g.font=F(z);const m=g.measureText(s).width;return m>w?z*w/m:z}
const mez=(a,b,t)=>{const p=s=>[1,3,5].map(i=>parseInt(s.substr(i,2),16)),A=p(a),C=p(b);return'rgb('+A.map((v,i)=>Math.round(v+(C[i]-v)*t))+')'};
/* — pose — */
function pose(p){const t=p.t;switch(p.e){
  case'q':return['gd',t>>4];case'c':return['ag',p.rn>18?t/3|0:t>>2];case's':return['asu',p.vy>3?1:p.vy>-3?2:0];
  case'g':case'b':return['al',0];case'h':return['ah',t<6?0:1];case'ma':return[t%40<20?'hu':'ah',t%40<20?0:1];
  case'l':return p.vy>1.5?['ah',0,-.55]:['at',0,.12];case'p':return['at',0];case'lv':return['al',t<8?0:1];
  case'ga':return t<16?['az',1]:['gz',3];case'ad':return['ah',0,-.2];case'w':return['aw',t>>3];
  case'a':{const m=M.M(p,p.g),[n,c]=m.po;if(c.length===1)return[n,t/c[0]|0];let i=0;while(i<c.length-1&&t>=c[i])i++;return[n,i]}}return['gd',0]}
/* — escenario — */
function cielo(E,x0,Yb,z){const[a,b]=E.cielo;const n=12;for(let i=0;i<n;i++){g.fillStyle=mez(a,b,i/(n-1));g.fillRect(0,Math.floor(i*Yb/n),W,Math.ceil(Yb/n)+1)}
  if(E.noche)for(let i=0;i<40;i++){g.fillStyle='rgba(255,250,235,'+(.25+.5*Math.abs(Math.sin(i*7.3+T*(.6+i%3*.4))))+')';g.fillRect((i*97.3)%W|0,(i*53.7)%(Yb*.55)|0,2,2)}
  if(E.sol){const[x,y,r,c]=E.sol;g.globalAlpha=.3;g.fillStyle=c;el(W*x,Yb*y,r*z*1.6);g.fill();g.globalAlpha=1;el(W*x,Yb*y,r*z);g.fill()}
  g.fillStyle=E.noche?'rgba(255,190,210,.4)':'rgba(255,255,255,.78)';if(E!==ESCENAS.grupo)for(let i=0;i<4;i++){const x=(((i*170-x0*.06-T*3)%(W+160))+W+160)%(W+160)-80,y=Yb*(.24+i*.08);for(const[dx,dy,rx,ry]of[[0,0,26,8],[-11,-6,13,9],[9,-9,15,10]]){el(x+dx,y+dy,rx,ry);g.fill()}}}
function brasil(x0,Yb,z){const h=74*z;for(let i=0;i<8;i++){g.fillStyle=mez('#2f8ab0','#5fd0c4',i/7);g.fillRect(0,Yb-h+i*h/8,W,h/8+1)}g.fillStyle='#fff3c4';for(let i=0;i<10;i++)g.fillRect(W*.5-26+(i*13)%40+Math.sin(T*2+i)*6,Yb-h+4+i*h/11,20,2);g.fillStyle='#fff';for(let x=0;x<W;x+=5)g.fillRect(x,Yb-3+Math.sin(x*.05+T*1.6)*3,5,4);
  for(const px of[60,250,470,660]){const x=(px-x0)*z;if(x<-90*z||x>W+90*z)continue;const s=z*(px%100?1.05:.9);for(let i=0;i<12;i++){g.fillStyle=i%2?'#a8794a':'#8f6238';g.fillRect(x+(Math.sin(i*.16)*10-4)*s,Yb+(4-i*12)*s,9*s,13*s)}for(let i=0;i<9;i++){const a=-3.4+i*.46;for(let j=0;j<6;j++){g.fillStyle=j%2?'#3f9a5a':'#57b870';el(x+(8+Math.cos(a)*(10+j*8))*s,Yb+(-140+Math.sin(a)*(6+j*5)+j*j*.9)*s,9*s,4.4*s);g.fill()}}}}
function fondo(k,x0,Yg,z,mundo){const E=ESCENAS[k],Yb=Yg-40*z;g.imageSmoothingEnabled=false;cielo(E,x0,Yb,z);
  if(k==='brasil')brasil(x0,Yb,z);
  if(E.f&&IM[k+'_f']){const[fw,fh,fa]=E.f,s=z*1.05;for(let x=-((x0*.22)%(fw-4))*s;x<W;x+=(fw-4)*s)g.drawImage(IM[k+'_f'],x,Yb-(fa+8)*s,fw*s,fh*s)}
  const m=IM[k+'_m'];if(m){const w=E.w;for(let i=-1;i<3;i++){const x=(i*w-x0)*z;if(x>W||x+w*z<0)continue;g.drawImage(m,Math.round(x),Math.round(Yb-300*z+1),Math.ceil(w*z)+1,Math.round(300*z))}}
  const pi=IM[k+'_p'];if(pi){const w=pi.width;for(let x=-(((x0%w)+w)%w)*z;x<W;x+=w*z)g.drawImage(pi,Math.round(x),Math.round(Yb),Math.ceil(w*z)+1,Math.round(pi.height*z));}else{g.fillStyle='#f0d79a';g.fillRect(0,Yb,W,H);g.fillStyle='#e0c280';for(let i=0;i<70;i++)g.fillRect((((i*71-x0)%720)+720)%720*z,Yb+8+(i*53)%Math.max(20,H-Yb),6,2)}
  const y=Yb+(pi?pi.height:122)*z-1;const q=g.createLinearGradient(0,y-20*z,0,y+30*z);q.addColorStop(0,'rgba(28,26,36,0)');q.addColorStop(1,'rgba(28,26,36,1)');g.fillStyle=q;g.fillRect(0,y-20*z,W,50*z);g.fillStyle=INK;g.fillRect(0,y+30*z-1,W,H)}
/* — efectos — */
const NOM={};
function evento(e,s,yo){const[k,i,a,b]=e,p=i>=0?s.P[i]:null;const X=p?p.x:a,Y=p?p.y:0;
  if(k==='pega'){Son.fx(b);const n=a/10;PAR.push(...chispa(X-(p.d*4),Y+58,n>7?16:9));FXS.push({k:'num',x:X+(Math.random()*16-8),y:Y+96,s:'-'+Math.max(1,Math.round(n)),t:0,z:n>7?22:16,c:n>7?'#ff7a4a':'#fff'});FXS.push({k:'est',x:X,y:Y+58,t:0,z:n>7?30:19});if(n>7){sac=Math.max(sac,n>18?12:6);Son.fx('peso')}}
  else if(k==='cubre'){Son.fx('aire');FXS.push({k:'esc',x:a,y:b,t:0,d:p.d})}
  else if(k==='aire')Son.fx('aire');else if(k==='esp'){Son.fx(a==='V'?'scratch':'sube');FXS.push({k:'tx',x:X,y:Y+122,s:M.H[p.id][a].n,t:0,z:19,c:RID[p.id].c})}
  else if(k==='super'){Son.fx('carga');cinta={i,id:p.id,t:0,l:M.H[p.id].U.n,d:p.d};setTimeout(()=>Son.fx('drop'),700)}
  else if(k==='tira'){if(a==='perro')Son.fx('bark')}else if(k==='rayo')Son.fx('pina');else if(k==='lag'){Son.fx('brillo');PAR.push(...chispa(a,Y+50,12,['#6ef0ff','#ff4fd8','#fff']))}
  else if(k==='come'){Son.fx('palta');FXS.push({k:'tx',x:X,y:Y+120,s:'+10',t:0,z:24,c:VER})}else if(k==='grito'){sac=14;Son.fx('noquea');for(let q=0;q<3;q++)FXS.push({k:'aro',x:X,y:Y+60,t:-q*.13,r:210})}
  else if(k==='manada'){Son.fx('sello');sac=9}else if(k==='auto'){Son.fx('cohete');sac=7}else if(k==='cayo'){Son.fx('zas');sac=Math.max(sac,6);PAR.push(...chispa(a,6,9,['#fffaf0','#cbbca3',AMB]))}
  else if(k==='rompe'){Son.fx('noquea');FXS.push({k:'tx',x:X,y:Y+122,s:'¡SE LE ROMPIÓ LA GUARDIA!',t:0,z:19,c:'#ff7a4a'});sac=6}
  else if(k==='agarra')Son.fx('pina');else if(k==='zafa'){Son.fx('brillo');FXS.push({k:'tx',x:X,y:Y+122,s:'¡ZAFÓ!',t:0,z:20,c:'#fff'})}
  else if(k==='ko'){Son.fx('noquea');flash=CALM()?0:.8;sac=12;rel=s.modo==='duelo'?.75:0}
  else if(k==='falta'){if(i===yo)FXS.push({k:'tx',x:X,y:Y+118,s:'Falta manija',t:0,z:16,c:'#c9b0ff'})}
  else if(k==='pisa'||k==='cae'){PAR.push(...chispa(X,2,k==='cae'?8:4,['#cbbca3','#fffaf0'],60));if(k==='cae')Son.fx('peso')}
  else if(k==='salta')Son.fx('aire');else if(k==='vuelve'){Son.fx('sube')}else if(k==='fuera'||k==='sale'){Son.fx('noquea');cartel(RID[p.id].n.toUpperCase()+(k==='sale'?' SE FUE':' AFUERA'),1.4,'#ff9a7a')}
  else if(k==='ya'){Son.fx('drop');cartel('¡A LAS PIÑAS!',.8,AMB)}else if(k==='ronda'){cinta=null}
  else if(k==='fronda')cartel(b?'¡TIEMPO!':a<0?'¡EMPATE!':'¡K.O.!',1.6,PAP)
  else if(k==='fin')Son.fx('brillo')}
let CAR=null;const cartel=(s,d,c)=>{CAR={s,d,c,t:0}};
const chispa=(x,y,n,c,v)=>{const r=[];if(CALM())n=n>>1;for(let i=0;i<n;i++){const a=Math.random()*6.28,q=(v||150)*(.3+Math.random());r.push({x,y,vx:Math.cos(a)*q,vy:Math.sin(a)*q+(v?20:50),t:.25+Math.random()*.25,c:(c||['#fff3d6',AMB,'#ff7a4a'])[i%3|0]||'#fff',s:2+Math.random()*3})}return r};
/* — cuadro completo — */
function dibuja(s,o,dt){ // o: {esc, yo, nom:[...], mira, demora}
  T+=dt;if(rel>0)rel-=dt;const E=o.esc,yo=o.yo;g.setTransform(DPR,0,0,DPR,0,0);
  // cámara
  const vis=s.P.filter(p=>M.vivo(p)||s.modo==='duelo');let a=1e9,b=-1e9,hy=0;const eje=yo>=0&&s.P[yo]&&M.vivo(s.P[yo])?s.P[yo]:null;for(const p of vis){if(s.modo==='todos'&&eje&&Math.abs(p.x-eje.x)>230)continue;a=Math.min(a,p.x);b=Math.max(b,p.x);hy=Math.max(hy,p.y)}if(a>b){a=0;b=s.W}
  const mx=PORT?(s.modo==='duelo'?s.W:470):s.W,vw0=Math.max(PORT?282:Math.min(s.W,W/H*(PORT?300:225)),Math.min(mx,b-a+(PORT?128:210)));let cx0=(a+b)/2;
  if(!cam||cam.m!==s.modo||cam.W!==s.W)cam={x:cx0,w:vw0,m:s.modo,W:s.W};const k=1-Math.pow(.0009,dt);cam.w+=(vw0-cam.w)*k*.7;cam.x+=(cx0-cam.x)*k;let vw=cam.w,z=W/vw;
  const Yg=PORT?Math.min(H*.575,H-262):H*.8;const sx=(sac>0&&!CALM()?(Math.random()-.5)*sac:0),sy=(sac>0&&!CALM()?(Math.random()-.5)*sac:0);sac=Math.max(0,sac-dt*40);
  let x0=vw>=s.W?(s.W-vw)/2:Math.max(0,Math.min(s.W-vw,cam.x-vw/2));x0+=sx/z;const Y0=Yg+sy;fondo(E,x0,Y0,z,s.W);
  if(s.cong>0||(cinta&&cinta.t<.75)){g.fillStyle='rgba(20,12,34,.55)';g.fillRect(0,0,W,Y0+60*z)}
  g.save();g.translate(-x0*z,Y0);g.scale(z,z);const Y=y=>-y;
  if(s.modo==='todos')for(const q of M.PLAT){const x=q.x*s.W;g.fillStyle=INK;g.fillRect(x-q.w/2-2,-q.y-2,q.w+4,13);g.fillStyle='#c98a4b';g.fillRect(x-q.w/2,-q.y,q.w,9);g.fillStyle='#e8b878';g.fillRect(x-q.w/2,-q.y,q.w,3);g.strokeStyle='rgba(28,26,36,.55)';g.lineWidth=1.4;for(const d of[-1,1]){g.beginPath();g.moveTo(x+d*(q.w/2-8),-q.y);g.lineTo(x+d*(q.w/2-8),-q.y-260);g.stroke()}}
  const orden=[...s.P].sort((p,q)=>(p.e==='a')-(q.e==='a')||q.i-p.i);
  for(const p of orden){if(p.e==='mu')continue;const by=p.pl>=0?p.y:0;g.fillStyle='rgba(28,16,44,.28)';const r=20*Math.max(.4,1-(p.y-by)/220);g.fillRect(p.x-r,-by-2,r*2,5)}
  for(const t of s.T)if(t.k==='cae'&&t.t>=0&&t.t<24){const u=t.t/24;g.globalAlpha=.3+.4*u;g.fillStyle='#e2604f';el(t.x,-(t.y0||0),30*(.4+.6*u),6);g.fill();g.globalAlpha=1}
  for(const p of orden)if(p.e!=='mu')luchador(s,p,o,yo);
  for(const t of s.T)objeto(s,t);
  // partículas y textos del mundo
  for(const q of PAR){q.t-=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy-=420*dt;if(q.t>0){g.fillStyle=q.c;g.fillRect(q.x,-q.y,q.s,q.s)}}PAR=PAR.filter(q=>q.t>0);
  for(const f of FXS){f.t+=dt;const t=f.t;if(t<0)continue;if(f.k==='num'){g.globalAlpha=Math.min(1,(.7-t)*4);txt(f.s,f.x,-(f.y+t*46),f.z,f.c)}else if(f.k==='tx'){g.globalAlpha=Math.min(1,(1.1-t)*3);const zz=cabe(f.s,f.z*(t<.08?1.3:1),vw-24);txt(f.s,Math.max(x0+8+g.measureText(f.s).width/2,Math.min(x0+vw-8-g.measureText(f.s).width/2,f.x)),-(f.y+t*18),zz,f.c)}
    else if(f.k==='est'&&t<.13){g.fillStyle='#fff';const r=f.z*(1-t*3);g.save();g.translate(f.x,-f.y);for(let i=0;i<8;i++){g.rotate(.785);g.fillStyle=i%2?AMB:'#fff';g.beginPath();g.moveTo(-3,0);g.lineTo(0,-r*(i%2?.7:1.1));g.lineTo(3,0);g.fill()}g.restore()}
    else if(f.k==='esc'&&t<.2){g.globalAlpha=1-t*5;g.strokeStyle='#bfe6ff';g.lineWidth=4;g.beginPath();g.ellipse(f.x-f.d*4,-f.y,12+t*40,34+t*30,0,f.d>0?-1.2:1.94,f.d>0?1.2:4.34);g.stroke()}
    else if(f.k==='aro'&&t<.6){g.globalAlpha=1-t/.6;g.strokeStyle='#6fe0a4';g.lineWidth=7*(1-t);el(f.x,-f.y,f.r*t/.6,f.r*t/.6*.7);g.stroke()}g.globalAlpha=1}FXS=FXS.filter(f=>f.t<(f.k==='tx'?1.1:.7));
  g.restore();
  // los que quedaron fuera de cuadro
  if(s.modo==='todos')for(const p of s.P)if(M.vivo(p)){const x=(p.x-x0)*z;if(x<-6||x>W+6){const d=x<0?1:-1,X=d>0?22:W-22,YY=Math.max(H*.2,Y0-(p.y+50)*z);g.fillStyle=INK;el(X,YY,17);g.fill();g.fillStyle=RID[p.id].c;el(X,YY,14.5);g.fill();const c=IM['c_'+p.id];if(c){g.save();el(X,YY,13);g.clip();g.drawImage(c,X-13,YY-13,26,26);g.restore()}g.fillStyle=PAP;g.beginPath();g.moveTo(X-d*22,YY);g.lineTo(X-d*16,YY-5);g.lineTo(X-d*16,YY+5);g.fill()}}
  if(flash>0){g.fillStyle='rgba(255,255,255,'+flash+')';g.fillRect(0,0,W,H);flash=Math.max(0,flash-dt*3)}
  if(cinta){cinta.t+=dt;banda(cinta,Y0,z);if(cinta.t>1)cinta=null}
  marcador(s,o,dt)}
function luchador(s,p,o,yo){const[n,i,r]=pose(p);let y=-p.y;if(p.e==='p')y-=-2;const alt=s.P.some(q=>q.i<p.i&&q.id===p.id);const op={d:p.d,r:(r||0)*p.d};
  if(p.e==='a'){const m=M.M(p,p.g);if(m.gira&&p.t>m.a&&p.t<m.z){const c=Math.cos(p.t*.55);op.d=p.d*(Math.abs(c)<.3?.3*(c<0?-1:1):c)}if(m.lag&&p.t<m.lag+3&&p.t>4){op.t=p.t%4<2?'#6ef0ff':'#ff4fd8';op.ta=.7;op.a=.55}
    if(p.g==='gz'||p.g==='rg'||p.g==='S'||p.g==='fk')for(let q=1;q<3;q++)spr(p.id,n,i,p.x-p.d*q*9,y,{d:op.d,t:q===1?'#ff7a4a':'#5ab4f0',ta:.75,a:.22})}
  if(p.fu>0){g.globalAlpha=.3+.15*Math.sin(T*14);g.fillStyle='#ffd76a';el(p.x,y-46,25,50);g.fill();g.globalAlpha=1}
  if(p.m>=100&&p.e!=='l'&&p.e!=='p'){g.globalAlpha=.4+.3*Math.sin(T*10);g.strokeStyle='#c98aff';g.lineWidth=2;for(let q=0;q<3;q++){const u=(T*1.4+q/3)%1;el(p.x,y-u*92,22,6);g.stroke()}g.globalAlpha=1}
  if(p.sl>3&&(p.e==='h'||p.e==='l')){op.t='#ffffff';op.ta=.85}else if(p.inv>0&&(p.inv>>2)%2&&p.e!=='a')op.a=.45;else if(alt&&!op.t){op.t='#4a5cff';op.ta=.3}
  if(p.sl>0&&(p.e==='h'||p.e==='ma'))op.r+=(p.sl%2?.03:-.03);
  spr(p.id,n,i,p.x+(p.sl>0&&p.e==='h'?(p.sl%2?1.5:-1.5):0),y,op);
  if(p.e==='g'||p.e==='b'){const u=p.ag/100;g.strokeStyle=u>.35?'rgba(150,215,255,.9)':'rgba(255,140,100,.95)';g.lineWidth=2+u*2.4;g.beginPath();g.ellipse(p.x+p.d*8,y-46,20,45,0,p.d>0?-1.25:1.89,p.d>0?1.25:4.39);g.stroke()}
  if(p.e==='ma')for(let q=0;q<3;q++){const a=T*6+q*2.1;g.fillStyle='#ffe04a';g.fillRect(p.x+Math.cos(a)*16-2,y-100+Math.sin(a)*5,4,4)}
  if(p.e==='a'&&p.g==='S'&&p.id==='nacho'&&p.t>6){spr('_','ducha',0,p.x,y-112);g.globalAlpha=.5;for(let q=0;q<9;q++){g.fillStyle=q%2?'#7cc8f2':'#d6f0ff';g.fillRect(p.x-20+q*5,y-106+(p.t*5+q*31)%100,2,14)}g.globalAlpha=1}
  if(p.e==='a'&&p.g==='S'&&p.id==='juanse'&&p.t>=14&&p.t<22){g.globalAlpha=(22-p.t)/9;g.fillStyle='#fffbe6';g.beginPath();g.moveTo(p.x+p.d*22,y-62);g.lineTo(p.x+p.d*130,y-128);g.lineTo(p.x+p.d*130,y+6);g.fill();g.globalAlpha=1}
  const mio=p.i===yo,co=LIN[p.i%6];if(s.fase!=='fin'&&(mio||s.modo==='todos')){const ty=y-112-(mio?Math.abs(Math.sin(T*4))*3:0);g.fillStyle=INK;g.beginPath();g.moveTo(p.x-8,ty-1);g.lineTo(p.x+8,ty-1);g.lineTo(p.x,ty+10);g.fill();g.fillStyle=mio?PAP:co;g.beginPath();g.moveTo(p.x-5.5,ty+.5);g.lineTo(p.x+5.5,ty+.5);g.lineTo(p.x,ty+7);g.fill();
    if(s.modo==='todos'){g.fillStyle=INK;g.fillRect(p.x-18,ty-9,36,6);g.fillStyle=p.v/p.mx>.35?VER:'#ff5a4a';g.fillRect(p.x-17,ty-8,34*Math.max(0,p.v/p.mx),4)}txt(mio?'VOS':(o.nom[p.i]||RID[p.id].n),p.x,ty-(s.modo==='todos'?17:9),13,mio?PAP:co)}}
function objeto(s,t){const y=-t.y;switch(t.k){
  case'vinilo':g.strokeStyle='#fffaf0';g.lineWidth=2;el(t.x,y,24);g.stroke();spr('_','vinilo',t.t>>1,t.x,y,{s:1.45,r:t.t*.3*t.d});break;
  case'perro':spr('_','drun',t.t>>2,t.x,-Math.abs(Math.sin(t.t*.25))*6,{d:t.d,s:1.15});break;
  case'papel':spr('_','papel',0,t.x,y+Math.sin(t.t*.15+t.n)*4,{r:Math.sin(t.t*.12+t.n)*.7});break;
  case'golf':for(let i=5;i>0;i--){g.globalAlpha=.5-i*.08;g.fillStyle='#fff3d6';g.fillRect(t.x-t.vx*i*1.3-3,y+t.vy*i*1.3-2,7,4)}g.globalAlpha=1;spr('_','golf',0,t.x,y);break;
  case'audio':{const b=t.t/60;for(let i=0;i<4;i++){const u=(b*2.2+i/4)%1,r=12+u*30;g.globalAlpha=(1-u)*.95;g.strokeStyle=i%2?AMB:PAP;g.lineWidth=4*(1-u)+1.2;g.beginPath();g.ellipse(t.x-t.d*14,y,r,r*1.15,0,t.d>0?-1.1:2.04,t.d>0?1.1:4.24);g.stroke()}g.globalAlpha=1;for(let i=0;i<5;i++){const h=6+Math.abs(Math.sin(b*14+i*1.3))*20;g.fillStyle=INK;g.fillRect(t.x-15+i*6,y-h/2-1,5,h+2);g.fillStyle='#74e06a';g.fillRect(t.x-14+i*6,y-h/2,3,h)}break}
  case'dron':spr('_','dron',t.t>>1,t.x,y+Math.sin(t.t*.08)*3);if(t.ti>0){g.globalAlpha=t.ti/8;g.fillStyle='#6ef0ff';g.fillRect(t.x-3,y+6,6,104);g.fillStyle='#fff';g.fillRect(t.x-1,y+6,2,104);g.globalAlpha=1}break;
  case'huanaco':spr('_','hcorre',(t.t/5|0)+t.n,t.x,0,{d:t.d});break;
  case'auto':for(let i=5;i>0;i--){g.globalAlpha=.14;g.fillStyle='#6ef0ff';g.fillRect(t.x-t.d*(60+i*24)-12,-34,24,22)}g.globalAlpha=1;spr('_','jacob',0,t.x,2,{d:t.d});break;
  case'cae':if(t.t>=0){const u=t.t/24;if(u<1)spr('_',t.q,0,t.x,-(t.y0||0)-Math.pow(1-u,1.4)*280+4,{r:(1-u)*.8});else spr('_',t.q,0,t.x,-(t.y0||0)+4-Math.sin((t.t-24)*.2)*12,{r:(t.t-24)*.04,a:Math.max(0,1-(t.t-24)/16)})}}}
function banda(c,Y0,z){const u=Math.min(1,c.t/.14),v=c.t>.72?(c.t-.72)/.28:0,h=PORT?118:104,y=(PORT?Y0*.55:H*.36)-h/2,w=W*u,co=RID[c.id].c;g.save();g.globalAlpha=1-v;g.translate(0,y);g.transform(1,-.07,0,1,0,W*.035);g.fillStyle=INK;g.fillRect(-20,-6,w+40,h+12);g.fillStyle=mez(co,'#3a1440',.42);g.fillRect(-20,0,w+40,h);g.fillStyle='rgba(255,255,255,.14)';for(let i=0;i<12;i++)g.fillRect(((i*97+T*900)%(W+200))-100,(i*37)%h,90,3);const im=IM['c_'+c.id];g.imageSmoothingEnabled=true;const ix=c.d>0?14:W-14-h*.94;if(im)g.drawImage(im,ix,h*.03,h*.94,h*.94);g.imageSmoothingEnabled=false;const X=c.d>0?h+(W-h)/2+6:(W-h)/2-6,zz=Math.min(cabe(c.l[0],46,W-h-44),cabe(c.l[1],46,W-h-44));txt(c.l[0],X,h*.32,zz,PAP);txt(c.l[1],X,h*.7,zz,AMB);g.restore()}
/* — marcador — */
const lag=[];let COM={};
function barra(x,y,w,h,u,c,der,u2){g.fillStyle=INK;g.fillRect(x-3,y-3,w+6,h+6);g.fillStyle='#3a3546';g.fillRect(x,y,w,h);if(u2>u){g.fillStyle='#fff3d6';const q=w*u2;g.fillRect(der?x+w-q:x,y,q,h)}g.fillStyle=c;const q=w*Math.max(0,Math.min(1,u));g.fillRect(der?x+w-q:x,y,q,h);g.fillStyle='rgba(255,255,255,.22)';g.fillRect(der?x+w-q:x,y,q,h*.3)}
function marcador(s,o,dt){const top=(o.top||0)+10;const seg=Math.max(0,Math.ceil(s.tmax-s.reloj/60));
  s.P.forEach((p,i)=>{const u=p.v/p.mx;if(lag[i]===undefined||lag[i]<u||s.fase==='entra')lag[i]=u;else if(p.e!=='h'&&p.e!=='l')lag[i]=Math.max(u,lag[i]-dt*.7);const c=COM[i]=COM[i]||{n:0,t:0};if(p.cb>=2&&p.cb!==c.n){c.n=p.cb;c.t=1.1;c.de=p.ul}else if(p.cb<c.n&&c.t>0)c.t-=dt;if(p.cb===0&&c.t<=0)c.n=0});
  if(s.modo==='duelo'){const cw=PORT?52:64,bw=Math.min(PORT?999:360,(W-cw)/2-(PORT?58:76)),im=PORT?44:56;
    s.P.forEach((p,i)=>{const der=i===1,x=der?W/2+cw/2:W/2-cw/2-bw,ix=der?x+bw+7:x-7-im;g.fillStyle=INK;g.fillRect(ix-3,top-3,im+6,im+6);g.fillStyle=RID[p.id].c;g.fillRect(ix,top,im,im);const c=IM['c_'+p.id];if(c){g.imageSmoothingEnabled=true;g.save();if(der){g.translate(ix+im,top);g.scale(-1,1);g.drawImage(c,0,0,im,im)}else g.drawImage(c,ix,top,im,im);g.restore();g.imageSmoothingEnabled=false}
      barra(x,top,bw,PORT?17:20,p.v/p.mx,p.v/p.mx>.3?ROJ:'#ff3b2a',!der,lag[i]);
      barra(x+(der?0:bw*.3),top+(PORT?24:28),bw*.7,7,p.m/100,p.m>=100?((T*8|0)%2?'#fff3d6':AMB):'#a07ae8',!der);g.fillStyle=INK;for(let q=1;q<4;q++)g.fillRect(x+(der?bw*.7*q/4:bw-bw*.7*q/4)-1,top+(PORT?24:28),2,7);
      const n=(o.nom[i]||RID[p.id].n).toUpperCase();txt(n,der?x+bw:x,top+(PORT?46:54),cabe(n,PORT?20:24,bw),i===o.yo?AMB:PAP,der?'right':'left',4);
      for(let q=0;q<s.ganar;q++){const X=der?W/2+cw/2+7+q*15:W/2-cw/2-7-q*15,YY=top+(PORT?46:54);g.fillStyle=INK;el(X,YY,7);g.fill();g.fillStyle=p.w>q?AMB:'#4a4458';el(X,YY,4.6);g.fill()}
      const cc=COM[i];if(cc.n>=2&&cc.t>0){const X=der?16:W-16,YY=top+(PORT?160:156);txt(cc.n+'',X,YY,46+(cc.t>1?10:0),AMB,der?'left':'right');g.font=F(46);const w=g.measureText(cc.n+'').width;txt(cc.n>=12?'¡LEYENDA!':cc.n>=8?'¡ÉPICO!':cc.n>=5?'¡TREMENDO!':'jajas',X+(der?w+8:-w-8),YY+8,20,PAP,der?'left':'right')}});
    txt(s.fase==='entra'&&s.tf<4?s.tmax:seg,W/2,top+17,PORT?38:46,seg<11&&s.fase==='pelea'?'#ff7a4a':PAP);if(s.fase==='pelea'||s.fase==='ko')txt('ROUND '+s.ronda,W/2,top+(PORT?44:54),PORT?15:17,AMB)}
  else{const n=s.P.length,w=Math.min(96,(W-16)/Math.max(n,4)),x0=(W-w*n)/2;s.P.forEach((p,i)=>{const x=x0+w*i,im=Math.min(38,w-14),X=x+w/2;g.globalAlpha=p.e==='mu'?.35:1;g.fillStyle=i===o.yo?PAP:LIN[i%6];g.fillRect(X-im/2-3,top-3,im+6,im+6);g.fillStyle=INK;g.fillRect(X-im/2-1,top-1,im+2,im+2);const c=IM['c_'+p.id];if(c){g.imageSmoothingEnabled=true;g.drawImage(c,X-im/2,top,im,im);g.imageSmoothingEnabled=false}barra(x+6,top+im+7,w-12,7,p.v/p.mx,p.v/p.mx>.35?VER:'#ff5a4a',0,lag[i]);barra(x+6,top+im+19,w-12,3,p.m/100,p.m>=100?AMB:'#a07ae8',0);for(let q=0;q<3;q++){g.fillStyle=q<p.vi?ROJ:'#4a4458';g.fillRect(X-13+q*10,top+im+27,7,6)}g.globalAlpha=1});txt(Math.floor(seg/60)+':'+String(seg%60).padStart(2,'0'),W/2,top+90,26,seg<16?'#ff7a4a':PAP)}
  const yy=PORT?H*.3:H*.4;
  if(s.fase==='entra'){const t=s.tf;if(s.modo==='duelo'&&s.ronda===1&&t<86)presenta(s,o,t);else{const f=s.modo==='duelo'?(s.ronda>=s.ganar*2-1?'ROUND FINAL':'ROUND '+s.ronda):'TODOS CONTRA TODOS';const q=s.modo==='duelo'&&s.ronda===1?t-86:t;const e=Math.min(1,q/8);if(q>4)txt(f,W/2,yy,cabe(f,(PORT?64:80)*(1.6-.6*e),W-30),PAP);if(q>46)txt(s.modo==='duelo'?'al mejor de tres':'tres vidas cada uno',W/2,yy+50,24,AMB)}}
  if(CAR){CAR.t+=dt;const u=Math.min(1,CAR.t/.12);g.globalAlpha=Math.min(1,(CAR.d-CAR.t)*5);if(CAR.t<CAR.d)txt(CAR.s,W/2,yy,cabe(CAR.s,(PORT?82:100)*(1.7-.7*u),W-30),CAR.c);else CAR=null;g.globalAlpha=1}
  if(o.aviso){g.fillStyle='rgba(28,26,36,.86)';g.font=F(20);const w=g.measureText(o.aviso).width+30;g.fillRect(W/2-w/2,yy+76,w,34);txt(o.aviso,W/2,yy+93,20,PAP,'center',0)}
  if(o.mira){g.font=F(17);txt('MIRANDO',W/2,PORT?top+72:top+80,17,'#8fd0c4')}
  if(o.ms!==undefined&&o.ms>=0)txt(o.ms+' ms',W-8,H-10,14,o.ms<90?'#7fe89a':o.ms<170?AMB:'#ff8a6a','right',3)}
function presenta(s,o,t){const u=Math.min(1,t/10),v=t>74?(t-74)/12:0;g.save();g.globalAlpha=1-v;const hh=PORT?Math.min(H*.6,H-250):H;g.fillStyle=INK;g.fillRect(0,0,W,PORT?hh+6:H);[0,1].forEach(i=>{const p=s.P[i],r=RID[p.id];g.save();g.beginPath();if(PORT){const m=hh/2;if(!i){g.moveTo(0,0);g.lineTo(W,0);g.lineTo(W,m-26);g.lineTo(0,m+26)}else{g.moveTo(0,m+32);g.lineTo(W,m-20);g.lineTo(W,hh);g.lineTo(0,hh)}}else{const m=W/2;if(!i){g.moveTo(0,0);g.lineTo(m+40,0);g.lineTo(m-40,H);g.lineTo(0,H)}else{g.moveTo(m+48,0);g.lineTo(W,0);g.lineTo(W,H);g.lineTo(m-32,H)}}g.clip();g.fillStyle=r.c;g.fillRect(0,0,W,H);const cx=PORT?(i?W*.66:W*.34):(i?W*.75:W*.25),cy=PORT?(i?hh*.76:hh*.27):H*.45;g.globalAlpha=.4*(1-v);g.fillStyle='#fff';g.save();g.translate(cx,cy);for(let q=0;q<12;q++){g.rotate(.5236);g.beginPath();g.moveTo(0,0);g.lineTo(-40,-900);g.lineTo(40,-900);g.fill()}g.restore();g.globalAlpha=1-v;const im=IM['f_'+p.id];if(im){const h=(PORT?hh*.44:H*.72),w=im.width/im.height*h;g.imageSmoothingEnabled=true;g.save();g.translate(cx+(i?1:-1)*(1-u)*W*.8,cy);if(i)g.scale(-1,1);g.drawImage(im,-w/2,-h/2,w,h);g.restore();g.imageSmoothingEnabled=false}
    const n=(o.nom[i]||r.n).toUpperCase(),z=cabe(n,PORT?64:80,W*(PORT?.5:.42));const X=PORT?(i?W*.27:W*.74):cx,YY=PORT?(i?hh*.86:hh*.13):H*.88;txt(n,X,YY,z,PAP);if((o.nom[i]||r.n)!==r.n)txt('con '+r.n,X,YY+z*.62,20,AMB);g.restore()});if(t>14){const e=Math.min(1,(t-14)/7);txt('VS',W/2,PORT?hh/2+4:H/2,110*(2-e),AMB)}g.restore()}
const reinicia=()=>{FXS=[];PAR=[];cam=null;sac=0;flash=0;cinta=null;CAR=null;lag.length=0;COM={};rel=0};
/* — sonido — */
const Son={ac:null,buf:null,mus:null,on:true,ult:{},init(){try{this.on=localStorage.getItem('rp-mudo')!=='1'}catch(e){}},
 despierta(){if(this.ac){if(this.ac.state!=='running')this.ac.resume().catch(()=>{});return}const C=window.AudioContext||window.webkitAudioContext;if(!C)return;try{this.ac=new C();this.sal=this.ac.createGain();this.sal.gain.value=.55;this.sal.connect(this.ac.destination);Promise.resolve(Uint8Array.from(atob(GOLPES),c=>c.charCodeAt(0)).buffer).then(b=>new Promise((s,n)=>{const p=this.ac.decodeAudioData(b,s,n);p&&p.catch&&p.catch(n)})).then(b=>this.buf=b).catch(()=>{});this.ac.resume().catch(()=>{});
   this.mus=new Audio('arcade-rush.mp3');this.mus.loop=true;this.mus.volume=.4}catch(e){}},
 fx(k){if(!this.on||!this.buf||!this.ac)return;const q=SONIDOS[k];if(!q)return;const t=this.ac.currentTime;if(t-(this.ult[k]||0)<.045)return;this.ult[k]=t;try{const s=this.ac.createBufferSource();s.buffer=this.buf;s.connect(this.sal);s.start(0,q[0],q[1])}catch(e){}},
 musica(si,desde){if(!this.mus)return;if(si&&this.on){if(desde!==undefined)try{this.mus.currentTime=desde}catch(e){}this.mus.play().catch(()=>{})}else this.mus.pause()},
 mudo(m){this.on=!m;try{localStorage.setItem('rp-mudo',m?'1':'0')}catch(e){}if(m)this.musica(false)}};
Son.init();
window.Vista={prepara,dibuja,evento,reinicia,RID,Son,fondo(k){g.setTransform(DPR,0,0,DPR,0,0);T+=1/60;const E=ESCENAS[k],z=W/(PORT?300:Math.min(E.W,W/H*240));fondo(k,(E.W-W/z)/2+Math.sin(T*.12)*Math.max(0,(E.W-W/z)/2-10),PORT?H*.62:H*.82,z)},spr,get g(){return g},get lento(){return rel>0},get port(){return PORT},cartel}
})();
