/* Pantalla: lee el estado del motor y lo dibuja. No cambia nada de la pelea. */
(function(){'use strict';
const M=Motor,INK='#1c1a24',PAP='#fff3d6',AMB='#f0b43a',ROJ='#e2604f',AZU='#4a8fd9',VER='#57d08a';
const RID={agus:{n:'Agus',c:'#8fc4ff'},nacho:{n:'Nacho',c:'#ff9a6a'},benja:{n:'Benja',c:'#6fe0a4'},alfre:{n:'Alfre',c:'#ffd76a'},mateo:{n:'Mateo',c:'#c9b0ff'},juanse:{n:'Juanse',c:'#e8d3a0'}};
const F=s=>s+'px "Jersey 10",sans-serif',IM={},LIN=['#6ec6ff','#ff8a6a','#7fe89a','#ffd44a','#d0a8ff','#ff9ad0'];
let cv,g,W,H,DPR=1,PORT=true,VIS=true,FXS=[],PAR=[],cam=null,sac=0,flash=0,cinta=null,T=0,rel=0;
const CALM=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const carga=(k,u)=>new Promise(r=>{const i=new Image();i.onload=()=>{IM[k]=i;r()};i.onerror=()=>r();i.src=u});
async function prepara(c){cv=c;g=cv.getContext('2d');mide();addEventListener('resize',mide);const l=[carga('A','img/todos.webp'),carga('logo','img/logo.webp')];for(const k of M.IDS){l.push(carga('c_'+k,'img/'+k+'_cara.webp'),carga('f_'+k,'img/'+k+'_fiesta.webp'))}for(const k in ESCENAS)if(k!=='brasil'){l.push(carga(k+'_m','img/'+k+'_m.webp'),carga(k+'_p','img/'+k+'_p.webp'));if(ESCENAS[k].f&&k!=='grupo')l.push(carga(k+'_f','img/'+k+'_f.webp'))}l.push(document.fonts.load(F(40)).catch(()=>0));await Promise.all(l)}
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
  case'q':return['gd',t>>4];case'c':return['ag',p.rn?t/3|0:t>>2];case's':case'cl':if(p.dj&&t<20)return['asu',2,t*.33];return['asu',p.vy>3?1:p.vy>-3?2:0];
  case'g':case'eg':return['al',0];case'ro':return['al',0,-t*.3];case'ed':return['al',0,t*.27];case'h':return['ah',t<6?0:1];case'ma':return[t%40<20?'hu':'ah',t%40<20?0:1];
  case'l':{const v=Math.abs(p.vx)+Math.abs(p.vy);return v>8?['at',0,-t*.42]:p.vy>1.5?['ah',0,-.55]:['at',0,.12]}case'p':return['at',0];case'lv':case'at':return['al',1];
  case'bo':return['asu',1,.12];case're':return['gd',t>>4];case'ga':return['az',1];case'ad':return['ah',0,-.2];case'w':return['aw',t>>3];
  case'a':{const m=M.M(p,p.g);if(!m||!m.po)return['az',2];const[n,c]=m.po;if(m.cg&&p.ca>0&&p.t<=m.cg)return[n,0];if(c.length===1)return[n,c[0]===99?0:t/c[0]|0,m.gi||0];let i=0;while(i<c.length-1&&t>=c[i])i++;return[n,i,t>=m.a-2&&t<=m.z+3?m.gi||0:0]}}return['gd',0]}
/* — escenario — */
function cielo(E,x0,Yb,z){const[a,b]=E.cielo;const n=12;for(let i=0;i<n;i++){g.fillStyle=mez(a,b,i/(n-1));g.fillRect(0,Math.floor(i*Yb/n),W,Math.ceil(Yb/n)+1)}
  if(E.noche)for(let i=0;i<40;i++){g.fillStyle='rgba(255,250,235,'+(.25+.5*Math.abs(Math.sin(i*7.3+T*(.6+i%3*.4))))+')';g.fillRect((i*97.3)%W|0,(i*53.7)%(Yb*.55)|0,2,2)}
  if(E.sol){const[x,y,r,c]=E.sol;g.globalAlpha=.3;g.fillStyle=c;el(W*x,Yb*y,r*z*1.6);g.fill();g.globalAlpha=1;el(W*x,Yb*y,r*z);g.fill()}
  g.fillStyle=E.noche?'rgba(255,190,210,.4)':'rgba(255,255,255,.78)';if(E!==ESCENAS.grupo)for(let i=0;i<4;i++){const x=(((i*170-x0*.06-T*3)%(W+160))+W+160)%(W+160)-80,y=Yb*(.24+i*.08);for(const[dx,dy,rx,ry]of[[0,0,26,8],[-11,-6,13,9],[9,-9,15,10]]){el(x+dx,y+dy,rx,ry);g.fill()}}}
function brasil(x0,Yb,z){const h=74*z;for(let i=0;i<8;i++){g.fillStyle=mez('#2f8ab0','#5fd0c4',i/7);g.fillRect(0,Yb-h+i*h/8,W,h/8+1)}g.fillStyle='#fff3c4';for(let i=0;i<10;i++)g.fillRect(W*.5-26+(i*13)%40+Math.sin(T*2+i)*6,Yb-h+4+i*h/11,20,2);g.fillStyle='#fff';for(let x=0;x<W;x+=5)g.fillRect(x,Yb-3+Math.sin(x*.05+T*1.6)*3,5,4);
  for(const px of[60,250,470,660]){const x=(px-x0)*z;if(x<-90*z||x>W+90*z)continue;const s=z*(px%100?1.05:.9);for(let i=0;i<12;i++){g.fillStyle=i%2?'#a8794a':'#8f6238';g.fillRect(x+(Math.sin(i*.16)*10-4)*s,Yb+(4-i*12)*s,9*s,13*s)}for(let i=0;i<9;i++){const a=-3.4+i*.46;for(let j=0;j<6;j++){g.fillStyle=j%2?'#3f9a5a':'#57b870';el(x+(8+Math.cos(a)*(10+j*8))*s,Yb+(-140+Math.sin(a)*(6+j*5)+j*j*.9)*s,9*s,4.4*s);g.fill()}}}}
function lejos(k,x0,Yb,z){const E=ESCENAS[k];g.imageSmoothingEnabled=false;cielo(E,x0,Yb,z);
  if(k==='brasil')brasil(x0,Yb,z);
  if(E.f&&IM[k+'_f']){const[fw,fh,fa]=E.f,s=z*1.05;for(let x=-((x0*.22)%(fw-4))*s;x<W;x+=(fw-4)*s)g.drawImage(IM[k+'_f'],x,Yb-(fa+8)*s,fw*s,fh*s)}
  const m=IM[k+'_m'];if(m){const w=E.w;for(let i=-1;i<3;i++){const x=(i*w-x0)*z;if(x>W||x+w*z<0)continue;g.drawImage(m,Math.round(x),Math.round(Yb-300*z+1),Math.ceil(w*z)+1,Math.round(300*z))}}
  const q=g.createLinearGradient(0,Yb-60*z,0,Yb+40*z),n=E.noche?'20,16,38':'46,58,98';q.addColorStop(0,'rgba('+n+',0)');q.addColorStop(1,'rgba('+n+',1)');g.fillStyle=q;g.fillRect(0,Yb-60*z,W,101*z);g.fillStyle='rgb('+n+')';g.fillRect(0,Yb+40*z,W,H);g.fillStyle='rgba('+n+',.3)';g.fillRect(0,0,W,Yb+40*z)}
function llano(k,x0,Yg,z){const Yb=Yg-40*z;lejos(k,x0,Yb,z);const pi=IM[k+'_p'],h=pi?pi.height:122;if(pi){const w=pi.width;for(let x=-(((x0%w)+w)%w)*z;x<W;x+=w*z)g.drawImage(pi,Math.round(x),Math.round(Yb),Math.ceil(w*z)+1,Math.round(h*z))}else{g.fillStyle='#f0d79a';g.fillRect(0,Yb,W,h*z);g.fillStyle='#e0c280';for(let i=0;i<70;i++)g.fillRect(((((i*71-x0)%720)+720)%720)*z,Yb+8+(i*53)%Math.max(20,h*z-10),6,2)}const y=Yb+h*z-1;g.fillStyle=INK;g.fillRect(0,y,W,H);const q=g.createLinearGradient(0,y-30*z,0,y);q.addColorStop(0,'rgba(28,26,36,0)');q.addColorStop(1,'rgba(28,26,36,1)');g.fillStyle=q;g.fillRect(0,y-30*z,W,30*z+1)}
const ISLA={};
function isla(k,m){const c0=ISLA[k+m];if(c0)return c0;const w=m*2+28,h=190,S=2,c=document.createElement('canvas');c.width=w*S;c.height=h*S;const a=c.getContext('2d');a.imageSmoothingEnabled=false;a.scale(S,S);
  const perfil=x=>{const u=Math.abs(x-w/2)/(w/2);return Math.max(34,Math.min(h-4,(1-u*u*.86)*150+22+((x*7919>>3)%13)-6))};const pi=IM[k+'_p'];
  for(let x=4;x<w-4;x+=4){const q=perfil(x);for(let y=10;y<q;y+=4){const u=y/h,o=((x*31+y*17)%23)/23;a.fillStyle=mez('#6b5468','#2c2338',Math.min(1,u*1.2+(o>.8?.16:0)));a.fillRect(x,y,4,4)}a.fillStyle='#1c1a24';a.fillRect(x,q-2,4,4)}
  if(pi){a.save();a.beginPath();a.rect(4,2,w-8,34);a.clip();for(let x=0;x<w;x+=pi.width)a.drawImage(pi,0,14,pi.width,34,x,2,pi.width,34);a.restore()}else{a.fillStyle='#f0d79a';a.fillRect(4,2,w-8,34);a.fillStyle='#e0c280';for(let i=0;i<60;i++)a.fillRect(6+(i*71)%(w-14),8+(i*37)%24,6,2)}
  a.fillStyle='rgba(28,16,44,.35)';a.fillRect(4,30,w-8,8);a.fillStyle='rgba(255,255,255,.55)';a.fillRect(4,2,w-8,3);a.fillStyle='#1c1a24';a.fillRect(4,0,w-8,2);a.fillRect(2,2,2,34);a.fillRect(w-4,2,2,34);return ISLA[k+m]=c}
/* — efectos — */
const NOM={};
function evento(e,s,yo){const[k,i,a,b]=e,p=i>=0?s.P[i]:null;const X=p?p.x:a,Y=p?p.y:0;
  if(k==='pega'){Son.fx(b);if(p.e==='l'&&Math.abs(p.vx)+Math.abs(p.vy)>8.5)EST[i]=26;const n=a/10;PAR.push(...chispa(X-(p.d*4),Y+58,n>7?16:9));FXS.push({k:'num',x:X+(Math.random()*16-8),y:Y+96,s:'-'+Math.max(1,Math.round(n)),t:0,z:n>7?22:16,c:n>7?'#ff7a4a':'#fff'});FXS.push({k:'est',x:X,y:Y+58,t:0,z:n>7?30:19});if(n>7){sac=Math.max(sac,n>18?12:6);Son.fx('peso')}}
  else if(k==='cubre'){Son.fx('aire');FXS.push({k:'esc',x:a,y:b,t:0,d:p.d})}
  else if(k==='aire')Son.fx('aire');else if(k==='esp'){Son.fx(a==='V'?'scratch':'sube');FXS.push({k:'tx',x:X,y:Y+122,s:M.H[p.id][a].n,t:0,z:21,c:RID[p.id].c})}
  else if(k==='super'){Son.fx('carga');cinta={i,id:p.id,t:0,l:M.H[p.id].U.n,d:p.d};setTimeout(()=>Son.fx('drop'),700)}
  else if(k==='tira'){if(a==='perro')Son.fx('bark')}else if(k==='rayo')Son.fx('pina');else if(k==='lag'){Son.fx('brillo');PAR.push(...chispa(a,Y+50,12,['#6ef0ff','#ff4fd8','#fff']))}
  else if(k==='come'){Son.fx('palta');FXS.push({k:'tx',x:X,y:Y+120,s:'+10',t:0,z:24,c:VER})}else if(k==='grito'){sac=14;Son.fx('noquea');for(let q=0;q<3;q++)FXS.push({k:'aro',x:X,y:Y+60,t:-q*.13,r:210})}
  else if(k==='manada'){Son.fx('sello');sac=9}else if(k==='auto'){Son.fx('cohete');sac=7}else if(k==='cayo'){Son.fx('zas');sac=Math.max(sac,6);PAR.push(...chispa(a,6,9,['#fffaf0','#cbbca3',AMB]))}
  else if(k==='rompe'){Son.fx('noquea');FXS.push({k:'tx',x:X,y:Y+122,s:'¡SE LE ROMPIÓ LA GUARDIA!',t:0,z:19,c:'#ff7a4a'});sac=6}
  else if(k==='agarra')Son.fx('pina');else if(k==='zafa'){Son.fx('brillo');FXS.push({k:'tx',x:X,y:Y+122,s:'¡ZAFÓ!',t:0,z:20,c:'#fff'})}
  else if(k==='ko'){Son.fx('noquea');flash=CALM()?0:.8;sac=12;rel=0}
  else if(k==='falta'){if(i===yo)FXS.push({k:'tx',x:X,y:Y+118,s:'Falta manija',t:0,z:16,c:'#c9b0ff'})}
  else if(k==='pisa'||k==='cae'){PAR.push(...chispa(X,2,k==='cae'?8:4,['#cbbca3','#fffaf0'],60));if(k==='cae')Son.fx('peso')}
  else if(k==='salta'||k==='salta2'){Son.fx('aire');if(k==='salta2')FXS.push({k:'aro',x:X,y:Y,t:.2,r:46,c:'#fff',p:1})}
  else if(k==='persigue'){Son.fx('sube');for(let q=0;q<7;q++)PAR.push({x:X-p.vx*q*2,y:Y+20+q*9,vx:-p.vx*14,vy:-40,t:.22+q*.02,c:RID[p.id].c,s:4})}
  else if(k==='onda'){Son.fx('peso');sac=Math.max(sac,7);for(let q=0;q<2;q++)FXS.push({k:'aro',x:X,y:Y+10,t:-q*.09,r:a+16,c:RID[p.id].c})}
  else if(k==='carga')Son.fx('carga');
  else if(k==='fuerte'){const v=b===0?a:a;PAR.push(...chispa(X,Y+54,20,['#fff','#ff7a4a',AMB],260));if(a>130){imp=CALM()?0:.16;sac=16;Son.fx('noquea')}}
  else if(k==='ruta'){Son.fx('sello');RUT={s:a,t:0,c:RID[p.id].c,i};sac=Math.max(sac,8)}
  else if(k==='fuera'){Son.fx('noquea');Son.fx('drop');sac=18;flash=CALM()?0:.35;MU.push({x:a,y:b,t:0,c:LIN[i%6]})}
  else if(k==='afuera'||k==='sale'){cartel(RID[p.id].n.toUpperCase()+(k==='sale'?' SE FUE':' AFUERA'),1.4,'#ff9a7a')}
  else if(k==='borde')Son.fx('aire');
  else if(k==='llena'){Son.fx('brillo');if(!s.mu)FXS.push({k:'tx',x:X,y:Y+128,s:'¡MANIJA LLENA!',t:0,z:24,c:'#e0a8ff'});for(let q=0;q<2;q++)FXS.push({k:'aro',x:X,y:Y+46,t:-q*.1,r:90,c:'#e0a8ff'})}
  else if(k==='perfecto'){Son.fx('brillo');flash=CALM()?0:.18;FXS.push({k:'tx',x:X,y:Y+118,s:'¡JUSTO!',t:0,z:26,c:'#bfe6ff'},{k:'aro',x:X,y:Y+46,t:0,r:120,c:'#bfe6ff'})}
  else if(k==='tecnica'){Son.fx('aire');PAR.push(...chispa(X,4,10,['#fff','#bfe6ff'],110))}
  else if(k==='nocaut'){Son.fx('noquea');Son.fx('drop');sac=18;imp=CALM()?0:.2;rel=.9;MU.push({x:X,y:Y+50,t:.15,c:LIN[i%6]});if(s.P[i].vi>1)cartel('¡A DORMIR!',1.1,AMB)}
  else if(k==='pared'){Son.fx('peso');sac=Math.max(sac,8);PAR.push(...chispa(a,b+50,12,['#fff','#cbbca3',AMB],180))}
  else if(k==='adios'){Son.fx('sube')}
  else if(k==='orbe'){Son.fx('sube');cartel('¡LA MANIJA!',.9,'#e0a8ff')}
  else if(k==='orbepega'){Son.fx('pina');PAR.push(...chispa(a,b,9,['#e0a8ff','#fff',AMB]))}
  else if(k==='orberompe'){Son.fx('brillo');Son.fx('noquea');sac=10;flash=CALM()?0:.3;FXS.push({k:'tx',x:X,y:Y+128,s:'+MANIJA',t:0,z:24,c:'#e0a8ff'})}
  else if(k==='ya'){Son.fx('drop');cartel('¡A LAS PIÑAS!',.8,AMB)}else if(k==='ronda'){cinta=null}
  else if(k==='fronda')cartel(b?'¡TIEMPO!':a<0?'¡EMPATE!':'¡K.O.!',1.6,PAP)
  else if(k==='fin')Son.fx('brillo')}
let CAR=null,RUT=null,MU=[],EST=[],imp=0;const cartel=(s,d,c)=>{CAR={s,d,c,t:0}};
const chispa=(x,y,n,c,v)=>{const r=[];if(CALM())n=n>>1;for(let i=0;i<n;i++){const a=Math.random()*6.28,q=(v||150)*(.3+Math.random());r.push({x,y,vx:Math.cos(a)*q,vy:Math.sin(a)*q+(v?20:50),t:.25+Math.random()*.25,c:(c||['#fff3d6',AMB,'#ff7a4a'])[i%3|0]||'#fff',s:2+Math.random()*3})}return r};
/* — cuadro completo — */
function dibuja(s,o,dt){T+=dt;if(rel>0)rel-=dt;const E=o.esc,yo=o.yo,mm=M.mp(s);g.setTransform(DPR,0,0,DPR,0,0);g.imageSmoothingEnabled=false;
  const top=(o.top||0)+(PORT?104:88),bajo=PORT?Math.max(top+260,H-272):H-14,ah=bajo-top,ac=(top+bajo)/2;
  let a=1e9,b=-1e9,c=1e9,d=-1e9;for(const p of s.P){if(!M.vivo(p))continue;const x=Math.max(-mm.fx*(s.plano?1:.9),Math.min(mm.fx*(s.plano?1:.9),p.x)),y=Math.max(mm.fb*.72,Math.min(mm.fy*.86,p.y));a=Math.min(a,x);b=Math.max(b,x);c=Math.min(c,y);d=Math.max(d,y)}if(a>b){a=-100;b=100;c=0;d=60}
  const px=PORT?86:150,vw0=Math.max(PORT?390:W/ah*280,b-a+px*2,(d-c+190)*W/ah),tope=PORT?760:1300,vw1=Math.min(tope,vw0),cx0=(a+b)/2,cy0=(c+d)/2+48;
  if(!cam||cam.m!==s.modo)cam={x:cx0,y:cy0,w:vw1,m:s.modo};const k=1-Math.pow(.0016,dt),k2=1-Math.pow(vw1>cam.w?.0006:.12,dt);cam.w+=(vw1-cam.w)*k2;cam.x+=(cx0-cam.x)*k;cam.y+=(cy0-cam.y)*k;
  if(s.plano){cam.w=Math.min(cam.w,mm.m*2);const zz=W/cam.w,pi=(bajo-(PORT?70:58)*zz-ac)/zz,al=(d+150)-(ac-top)/zz;cam.y=Math.max(pi,al);const l=mm.m-cam.w/2;cam.x=Math.max(-l,Math.min(l,cam.x))}const z=W/cam.w,q0=sac>0&&!CALM()?sac:0,sx=(Math.random()-.5)*q0,sy=(Math.random()-.5)*q0;sac=Math.max(0,sac-dt*40);const x0=cam.x-cam.w/2,Y0=ac+cam.y*z+sy;
  const Ew=ESCENAS[E].w;if(s.plano)llano(E,x0+Ew/2,Y0,z);else{const zf=Math.max(W/ESCENAS[E].w*.8,z*.62,PORT?.8:.9);lejos(E,Ew/2-W/zf/2+cam.x*.4,Math.max(H*(PORT?.5:.72),ac+ah*.16+cam.y*z*.4),zf);}
  if(s.cong>0||(cinta&&cinta.t<.75)){g.fillStyle='rgba(20,12,34,.6)';g.fillRect(0,0,W,H)}
  if(imp>0){imp-=dt;g.fillStyle='rgba(18,8,26,.88)';g.fillRect(0,0,W,H);g.strokeStyle='#ff4a3a';g.lineWidth=3;for(let i=0;i<18;i++){const n=i*.35+T;g.beginPath();g.moveTo(W/2+Math.cos(n)*90,ac+Math.sin(n)*90);g.lineTo(W/2+Math.cos(n)*900,ac+Math.sin(n)*900);g.stroke()}}
  g.save();g.translate(-x0*z+sx,Y0);g.scale(z,z);
  if(!s.plano){const is=isla(E,mm.m);g.drawImage(is,-mm.m-14,-2,is.width/2,is.height/2)}else for(const e of[-1,1]){const q=g.createLinearGradient(e*mm.m,0,e*(mm.m-26),0);q.addColorStop(0,'rgba(28,26,36,.75)');q.addColorStop(1,'rgba(28,26,36,0)');g.fillStyle=q;g.fillRect(e>0?mm.m-26:-mm.m,-900,26,960)}
  for(const q of mm.pl){const x=q.x;g.fillStyle='rgba(20,12,34,.25)';g.fillRect(x-q.w/2+6,-q.y+13,q.w-12,5);g.fillStyle=INK;g.fillRect(x-q.w/2-2,-q.y-2,q.w+4,15);g.fillStyle='#c98a4b';g.fillRect(x-q.w/2,-q.y,q.w,11);g.fillStyle='#f0c488';g.fillRect(x-q.w/2,-q.y,q.w,3);g.fillStyle='#8f5a2c';for(let i=1;i<4;i++)g.fillRect(x-q.w/2+q.w*i/4-1,-q.y+3,2,8)}
  const orden=[...s.P].sort((p,q)=>(p.e==='a')-(q.e==='a')||q.i-p.i);
  for(const p of orden){if(!M.vivo(p)||p.e==='bo'||p.e==='re')continue;let by=-1;if(Math.abs(p.x)<mm.m)by=0;for(const q of mm.pl)if(p.y>=q.y-1&&Math.abs(p.x-q.x)<q.w/2)by=Math.max(by,q.y);if(by<0||p.y<by-1)continue;const r=21*Math.max(.35,1-(p.y-by)/220);g.fillStyle='rgba(28,16,44,.3)';g.fillRect(p.x-r,-by,r*2,4)}
  for(const t of s.T)if(t.k==='cae'&&t.t>=0&&t.t<22){const u=t.t/22;g.globalAlpha=.35+.4*u;g.fillStyle='#e2604f';el(t.x,-(t.y0||0),34*(.4+.6*u),6);g.fill();g.globalAlpha=1}
  if(s.or){const r=s.or,y=-r.y-Math.sin(T*3)*3,u=r.sl>0?1.25:1;g.globalAlpha=.3+.15*Math.sin(T*8);g.fillStyle='#e0a8ff';el(r.x,y,30*u);g.fill();g.globalAlpha=1;g.fillStyle=INK;el(r.x,y,18*u);g.fill();for(let i=0;i<3;i++){g.fillStyle=['#ff7ac0','#ffd44a','#6ef0ff'][i];g.beginPath();g.moveTo(r.x,y);g.arc(r.x,y,15*u,T*3+i*2.094,T*3+i*2.094+2.094);g.fill()}g.fillStyle='#fff';el(r.x,y,6*u);g.fill();txt('MANIJA',r.x,y-29,13,'#f0d4ff')}
  for(const p of s.P)if(EST[p.i]>0){EST[p.i]-=dt*60;if(p.e==='l'){PAR.push({x:p.x+Math.random()*16-8,y:p.y+44+Math.random()*20-10,vx:-p.vx*6,vy:-p.vy*6+30,t:.4,c:Math.random()<.5?'#fff':'#cfc6dc',s:7+Math.random()*7,h:1});if(Math.abs(p.vx)+Math.abs(p.vy)>13)PAR.push({x:p.x,y:p.y+44,vx:0,vy:0,t:.25,c:'#ff8a4a',s:9,h:1})}}
  for(const q of PAR){q.t-=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;if(!q.h)q.vy-=420*dt;if(q.t>0&&q.h){g.globalAlpha=Math.min(.7,q.t*2);g.fillStyle=q.c;const r=q.s*(1.2-q.t);g.fillRect(q.x-r/2,-q.y-r/2,r,r);g.globalAlpha=1}}
  for(const p of orden)if(M.vivo(p))luchador(s,p,o,yo);
  for(const t of s.T)objeto(s,t);
  for(const q of PAR)if(q.t>0&&!q.h){g.fillStyle=q.c;g.fillRect(q.x,-q.y,q.s,q.s)}PAR=PAR.filter(q=>q.t>0);
  for(const m of MU){m.t+=dt;const u=m.t/.75,n=Math.atan2(-(80-m.y),-m.x);g.save();g.translate(m.x,-m.y);g.rotate(n);for(let i=0;i<9;i++){const f=(i-4)*.12,l=(330+(i*67)%140)*Math.min(1,u*5),w=(26+(i*13)%16)*Math.max(0,1-u);g.save();g.rotate(f);g.fillStyle=[m.c,'#fff',AMB][i%3];g.beginPath();g.moveTo(-10,-w*.4);g.lineTo(l,-w);g.lineTo(l*1.06,0);g.lineTo(l,w);g.lineTo(-10,w*.4);g.fill();g.restore()}g.restore()}MU=MU.filter(m=>m.t<.75);
  const zt=1/Math.max(.62,Math.min(1.15,z));
  for(const f of FXS){f.t+=dt;const t=f.t;if(t<0)continue;if(f.k==='num'){g.globalAlpha=Math.min(1,(.7-t)*4);txt(f.s,f.x,-(f.y+t*46),f.z*zt,f.c)}else if(f.k==='tx'){g.globalAlpha=Math.min(1,(1.1-t)*3);const zz=cabe(f.s,f.z*zt*(t<.08?1.3:1),cam.w-24),mw=g.measureText(f.s).width/2;txt(f.s,Math.max(x0+8+mw,Math.min(x0+cam.w-8-mw,f.x)),-(f.y+t*18),zz,f.c)}
    else if(f.k==='est'&&t<.13){const r=f.z*1.2*(1-t*3);g.save();g.translate(f.x,-f.y);for(let i=0;i<8;i++){g.rotate(.785);g.fillStyle=i%2?AMB:'#fff';g.beginPath();g.moveTo(-3,0);g.lineTo(0,-r*(i%2?.7:1.1));g.lineTo(3,0);g.fill()}g.restore()}
    else if(f.k==='esc'&&t<.2){g.globalAlpha=1-t*5;g.strokeStyle='#bfe6ff';g.lineWidth=4;g.beginPath();g.ellipse(f.x-f.d*4,-f.y,12+t*40,34+t*30,0,f.d>0?-1.2:1.94,f.d>0?1.2:4.34);g.stroke()}
    else if(f.k==='aro'&&t<.6){g.globalAlpha=1-t/.6;g.strokeStyle=f.c||'#6fe0a4';g.lineWidth=f.p?3:8*(1-t);el(f.x,-f.y,f.r*t/.6,f.r*t/.6*(f.p?.25:.7));g.stroke()}g.globalAlpha=1}FXS=FXS.filter(f=>f.t<(f.k==='tx'?1.1:.7));
  g.restore();
  for(const p of s.P)if(M.vivo(p)&&p.e!=='re'){const X0=(p.x-x0)*z,Y1=Y0-(p.y+46)*z;if(X0<-8||X0>W+8||Y1<top-34||Y1>bajo+(PORT?18:10)){const X=Math.max(30,Math.min(W-30,X0)),YY=Math.max(top+8,Math.min(bajo-24,Y1));g.fillStyle=INK;el(X,YY,26);g.fill();g.fillStyle=LIN[p.i%6];el(X,YY,23.5);g.fill();const c=IM['c_'+p.id];if(c){g.save();el(X,YY,21);g.clip();g.imageSmoothingEnabled=true;g.drawImage(c,X-21,YY-21,42,42);g.imageSmoothingEnabled=false;g.restore()}}}
  if(flash>0){g.fillStyle='rgba(255,255,255,'+flash+')';g.fillRect(0,0,W,H);flash=Math.max(0,flash-dt*3)}
  if(PORT){const q=g.createLinearGradient(0,bajo-6,0,bajo+26);q.addColorStop(0,'rgba(28,26,36,0)');q.addColorStop(1,'rgba(28,26,36,1)');g.fillStyle=q;g.fillRect(0,bajo-6,W,33);g.fillStyle=INK;g.fillRect(0,bajo+26,W,H)}
  if(cinta){cinta.t+=dt;banda(cinta,bajo,z);if(cinta.t>1)cinta=null}
  marcador(s,o,dt,top,bajo)}
function luchador(s,p,o,yo){const[n,i,r]=pose(p);let y=-p.y;if(p.e==='p')y-=-2;const alt=s.P.some(q=>q.i<p.i&&q.id===p.id);const op={d:p.d,r:(r||0)*p.d};
  if(p.e==='a'){const m=M.M(p,p.g);if(m&&m.gira&&p.t>m.a&&p.t<m.z){const c=Math.cos(p.t*.55);op.d=p.d*(Math.abs(c)<.3?.3*(c<0?-1:1):c)}if(m&&m.b0)0;if(p.g==='b')op.d=-p.d;if(m&&m.cg&&p.ca>0&&p.t<=m.cg){const u=p.ca/54;op.t=(p.ca>>2)%2?'#fff':AMB;op.ta=.25+u*.4;g.globalAlpha=.4;g.fillStyle=AMB;el(p.x,y-46,24+u*16+Math.random()*4,48+u*14);g.fill();g.globalAlpha=1}if(m&&m.lag&&p.t<m.lag+3&&p.t>4){op.t=p.t%4<2?'#6ef0ff':'#ff4fd8';op.ta=.7;op.a=.55}
    if('x y z h s2 s3 f a b'.split(' ').includes(p.g))for(let q=1;q<3;q++)spr(p.id,n,i,p.x-(p.vx||p.d*3)*q*2.4,y+(p.vy||0)*q*2.2,{d:op.d,t:q===1?'#ff7a4a':'#5ab4f0',ta:.75,a:.22})}
  if(p.fu>0){g.globalAlpha=.3+.15*Math.sin(T*14);g.fillStyle='#ffd76a';el(p.x,y-46,25,50);g.fill();g.globalAlpha=1}
  if(p.m>=100){g.globalAlpha=.4+.3*Math.sin(T*10);g.strokeStyle='#c98aff';g.lineWidth=2;for(let q=0;q<3;q++){const u=(T*1.4+q/3)%1;el(p.x,y-u*92,22,6);g.stroke()}g.globalAlpha=1}
  if(p.sl>3&&(p.e==='h'||p.e==='l')){op.t='#ffffff';op.ta=.85}else if(p.inv>0&&(p.inv>>2)%2&&p.e!=='a')op.a=.45;else if(alt&&!op.t){op.t='#4a5cff';op.ta=.3}
  if(p.sl>0&&(p.e==='h'||p.e==='ma'))op.r+=(p.sl%2?.03:-.03);
  spr(p.id,n,i,p.x+(p.sl>0&&p.e==='h'?(p.sl%2?1.5:-1.5):0),y,op);
  if(p.e==='g'||p.e==='eg'){const u=p.es/100;g.globalAlpha=.42;g.fillStyle=u>.35?LIN[p.i%6]:'#ff7a5a';el(p.x,y-44,20+u*26,24+u*30);g.fill();g.globalAlpha=.9;g.strokeStyle='#fff';g.lineWidth=2;g.stroke();g.globalAlpha=1}
  if(p.e==='re'){g.fillStyle=INK;g.fillRect(p.x-28,y,56,9);g.fillStyle='#fff3d6';g.fillRect(p.x-26,y+2,52,5)}
  if(p.e==='ma')for(let q=0;q<3;q++){const a=T*6+q*2.1;g.fillStyle='#ffe04a';g.fillRect(p.x+Math.cos(a)*16-2,y-100+Math.sin(a)*5,4,4)}
  if(p.e==='a'&&p.g==='s4'&&p.id==='nacho'&&p.t>6){spr('_','ducha',0,p.x,y-112);g.globalAlpha=.5;for(let q=0;q<9;q++){g.fillStyle=q%2?'#7cc8f2':'#d6f0ff';g.fillRect(p.x-20+q*5,y-106+(p.t*5+q*31)%100,2,14)}g.globalAlpha=1}
  if(p.e==='a'&&p.g==='s4'&&p.id==='juanse'&&p.t>=14&&p.t<22){g.globalAlpha=(22-p.t)/9;g.fillStyle='#fffbe6';g.beginPath();g.moveTo(p.x+p.d*22,y-62);g.lineTo(p.x+p.d*130,y-128);g.lineTo(p.x+p.d*130,y+6);g.fill();g.globalAlpha=1}
  const mio=p.i===yo,co=LIN[p.i%6];if(s.fase!=='fin'&&(mio||s.P.length>2)&&p.e!=='l'){const k=1/Math.max(.62,Math.min(1.1,W/cam.w)),ty=y-108-(mio?Math.abs(Math.sin(T*4))*3:0);g.fillStyle=INK;g.beginPath();g.moveTo(p.x-8*k,ty-10*k);g.lineTo(p.x+8*k,ty-10*k);g.lineTo(p.x,ty+1);g.fill();g.fillStyle=mio?PAP:co;g.beginPath();g.moveTo(p.x-5.5*k,ty-8.5*k);g.lineTo(p.x+5.5*k,ty-8.5*k);g.lineTo(p.x,ty-2*k);g.fill();txt(mio?'VOS':(o.nom[p.i]||RID[p.id].n),p.x,ty-18*k,14*k,mio?PAP:co)}}
const TAM={cuenta:2,mesa:1.5,diapo:1.3};
function cuenta(x,y,r,al){const q=ATLAS._.cuenta[0],w=q[2]/q[6],h=q[3]/q[6];spr('_','cuenta',0,x,y,{s:2,r,a:al});g.save();g.globalAlpha*=al;g.translate(x,y);g.rotate(r);g.scale(2,2);const cx=-q[4]+w/2,cy=-q[5]+h*.74;g.fillStyle='#fffaf0';g.fillRect(cx-w*.37,cy-h*.12,w*.74,h*.25);txt('$17.500',cx,cy,cabe('$17.500',12,w*.8),'#d8382a','center',0);g.restore()}
function objeto(s,t){const y=-t.y;switch(t.k){
  case'vinilo':g.strokeStyle='#fffaf0';g.lineWidth=2;el(t.x,y,24);g.stroke();spr('_','vinilo',t.t>>1,t.x,y,{s:1.45,r:t.t*.3*t.d});break;
  case'perro':spr('_','drun',t.t>>2,t.x,-Math.abs(Math.sin(t.t*.25))*6,{d:t.d,s:1.15});break;
  case'papel':spr('_','papel',0,t.x,y+Math.sin(t.t*.15+t.n)*4,{r:Math.sin(t.t*.12+t.n)*.7});break;
  case'golf':for(let i=5;i>0;i--){g.globalAlpha=.5-i*.08;g.fillStyle='#fff3d6';g.fillRect(t.x-t.vx*i*1.3-3,y+t.vy*i*1.3-2,7,4)}g.globalAlpha=1;spr('_','golf',0,t.x,y);break;
  case'audio':{const b=t.t/60;for(let i=0;i<4;i++){const u=(b*2.2+i/4)%1,r=12+u*30;g.globalAlpha=(1-u)*.95;g.strokeStyle=i%2?AMB:PAP;g.lineWidth=4*(1-u)+1.2;g.beginPath();g.ellipse(t.x-t.d*14,y,r,r*1.15,0,t.d>0?-1.1:2.04,t.d>0?1.1:4.24);g.stroke()}g.globalAlpha=1;for(let i=0;i<5;i++){const h=6+Math.abs(Math.sin(b*14+i*1.3))*20;g.fillStyle=INK;g.fillRect(t.x-15+i*6,y-h/2-1,5,h+2);g.fillStyle='#74e06a';g.fillRect(t.x-14+i*6,y-h/2,3,h)}break}
  case'dron':spr('_','dron',t.t>>1,t.x,y+Math.sin(t.t*.08)*3);if(t.ti>0){g.globalAlpha=t.ti/8;g.fillStyle='#6ef0ff';g.fillRect(t.x-3,y+6,6,104);g.fillStyle='#fff';g.fillRect(t.x-1,y+6,2,104);g.globalAlpha=1}break;
  case'huanaco':spr('_','hcorre',(t.t/5|0)+t.n,t.x,-(t.y-30),{d:t.d,s:1.15});break;
  case'auto':for(let i=5;i>0;i--){g.globalAlpha=.14;g.fillStyle='#6ef0ff';g.fillRect(t.x-t.d*(60+i*24)-12,-34,24,22)}g.globalAlpha=1;spr('_','jacob',0,t.x,2,{d:t.d,s:1.6});break;
  case'cae':if(t.t>=0){const u=t.t/22;if(t.q==='cuenta'){if(u<1)cuenta(t.x,-(t.y0||0)-Math.pow(1-u,1.4)*330+4,(1-u)*.8,1);else cuenta(t.x,-(t.y0||0)+4-Math.sin((t.t-22)*.2)*12,(t.t-22)*.04,Math.max(0,1-(t.t-22)/16));break}if(u<1)spr('_',t.q,0,t.x,-(t.y0||0)-Math.pow(1-u,1.4)*330+4,{r:(1-u)*.8,s:TAM[t.q]||1});else spr('_',t.q,0,t.x,-(t.y0||0)+4-Math.sin((t.t-22)*.2)*12,{s:TAM[t.q]||1,r:(t.t-22)*.04,a:Math.max(0,1-(t.t-22)/16)})}}}
function banda(c,Y0,z){const u=Math.min(1,c.t/.14),v=c.t>.72?(c.t-.72)/.28:0,h=PORT?118:104,y=(PORT?Y0*.5:H*.42)-h/2,w=W*u,co=RID[c.id].c;g.save();g.globalAlpha=1-v;g.translate(0,y);g.transform(1,-.07,0,1,0,W*.035);g.fillStyle=INK;g.fillRect(-20,-6,w+40,h+12);g.fillStyle=mez(co,'#3a1440',.42);g.fillRect(-20,0,w+40,h);g.fillStyle='rgba(255,255,255,.14)';for(let i=0;i<12;i++)g.fillRect(((i*97+T*900)%(W+200))-100,(i*37)%h,90,3);const im=IM['c_'+c.id];g.imageSmoothingEnabled=true;const ix=c.d>0?14:W-14-h*.94;if(im)g.drawImage(im,ix,h*.03,h*.94,h*.94);g.imageSmoothingEnabled=false;const X=c.d>0?h+(W-h)/2+6:(W-h)/2-6,zz=Math.min(cabe(c.l[0],46,W-h-44),cabe(c.l[1],46,W-h-44));txt(c.l[0],X,h*.32,zz,PAP);txt(c.l[1],X,h*.7,zz,AMB);g.restore()}
/* — marcador — */

function barra(x,y,w,h,u,c,der,u2){g.fillStyle=INK;g.fillRect(x-3,y-3,w+6,h+6);g.fillStyle='#3a3546';g.fillRect(x,y,w,h);if(u2>u){g.fillStyle='#fff3d6';const q=w*u2;g.fillRect(der?x+w-q:x,y,q,h)}g.fillStyle=c;const q=w*Math.max(0,Math.min(1,u));g.fillRect(der?x+w-q:x,y,q,h);g.fillStyle='rgba(255,255,255,.22)';g.fillRect(der?x+w-q:x,y,q,h*.3)}
const col=p=>p<35?'#fffaf0':p<70?'#ffe07a':p<105?'#ff9a4a':p<150?'#ff5a3a':'#d8203a',SAC=[];
function marcador(s,o,dt,top,bajo){const y0=(o.top||0)+8,n=s.P.length,seg=Math.max(0,Math.ceil(s.tmax-s.reloj/60));
  s.P.forEach((p,i)=>{const q=SAC[i]=SAC[i]||{pc:0,t:0};if(p.pc>q.pc+.4)q.t=.3;q.pc=p.pc;q.t=Math.max(0,q.t-dt)});
  const du=n===2,w=du?Math.min(210,(W-(PORT?62:120))/2):Math.min(150,(W-12)/n),x0=du?0:(W-w*n)/2;
  s.P.forEach((p,i)=>{const x=du?(i?W-w-6:6):x0+w*i,im=du?(PORT?58:58):Math.min(40,w-16),q=SAC[i],v=M.vivo(p),der=du&&i;g.globalAlpha=v?1:.35;const ix=du?(der?x+w-im:x):x+(w-im)/2;
    g.fillStyle=i===o.yo?PAP:LIN[i%6];g.fillRect(ix-1,y0-1,im+2,im+2);g.fillStyle=mez(RID[p.id].c,'#3a1440',.25);g.fillRect(ix+1,y0+1,im-2,im-2);const c=IM['c_'+p.id];if(c){g.imageSmoothingEnabled=true;g.save();if(der){g.translate(ix+im,y0);g.scale(-1,1);g.drawImage(c,1,1,im-2,im-2)}else g.drawImage(c,ix+1,y0+1,im-2,im-2);g.restore();g.imageSmoothingEnabled=false}
    if(s.plano){const vm=M.mp(s).vida,u=Math.max(0,1-p.pc/vm);q.u=q.u===undefined||q.u<u?u:(p.e==='h'||p.e==='l'?q.u:Math.max(u,q.u-dt*.7));const bw=du?w-im-14:w-12,bx=du?(der?x+5:ix+im+9):x+6,by=du?y0+3:y0+im+5,bh=du?26:13;barra(bx,by,bw,bh,u,u>.5?VER:u>.25?AMB:((T*8|0)%2?'#ff5a3a':'#ff9a7a'),der,q.u);txt(Math.ceil(u*100)+'',bx+bw/2,by+bh/2,du?24:14,'#fffaf0','center',du?4:3)}else{
    const z=(du?(PORT?50:52):Math.min(30,w*.46))*(1+q.t*.9),jx=q.t>0?(Math.random()-.5)*8:0,X=du?(der?ix-7:ix+im+7):x+w/2,Y=du?y0+21:y0+im+13;const tx=Math.round(p.pc)+'%';txt(tx,X+jx,Y,cabe(tx,z,du?w-im-6:w-4),col(p.pc),du?(der?'right':'left'):'center',du?7:5);
    }
    for(let k=0;k<p.vi&&k<5;k++){const a=du?(der?ix-13-k*17:ix+im+13+k*17):x+w/2+(k-(p.vi-1)/2)*12,b=du?y0+51:y0+im+31;g.fillStyle=INK;el(a,b,du?8:5.5);g.fill();g.fillStyle=LIN[i%6];el(a,b,du?5.6:3.8);g.fill()}
    {const ll=p.m>=100,mw=du?w-im-14:w-14,mx=du?(der?x+5:ix+im+9):x+7,my=du?y0+61:y0+im+40;g.fillStyle=INK;g.fillRect(mx-2,my-2,mw+4,10);g.fillStyle='#4a4458';g.fillRect(mx,my,mw,6);g.fillStyle=ll?((T*8|0)%2?'#fff':'#e0a8ff'):'#b07af0';const u=mw*p.m/100;g.fillRect(der?mx+mw-u:mx,my,u,6);if(ll){g.strokeStyle='#e0a8ff';g.globalAlpha=.6+.4*Math.sin(T*9);g.lineWidth=3;g.strokeRect(ix-3,y0-3,im+6,im+6)}g.globalAlpha=1}
    if(du){const nm=(o.nom[i]||RID[p.id].n).toUpperCase();txt(nm,der?x+w:x,y0+im+14,18,i===o.yo?AMB:PAP,der?'right':'left',4)}});
  if(!s.mu)txt(Math.floor(seg/60)+':'+String(seg%60).padStart(2,'0'),W/2,du?y0+16:y0+98,du?26:24,seg<16?'#ff7a4a':PAP);
  // combo del que pega
  const yo=o.yo>=0?s.P[o.yo]:null;let z=null;for(const p of s.P)if(p.cb>=2&&(p.e==='l'||p.e==='h'||p.e==='ma')&&(!z||p.cb>z.cb))z=p;if(z){CB={n:z.cb,t:.9,i:z.rv0,mio:z.ul===o.yo,d:s.P[z.ul]?s.P[z.ul].cv:0}}
  if(CB.t>0){CB.t-=dt;g.globalAlpha=Math.min(1,CB.t*4);const Y=top+72;txt(CB.n+'',14,Y,54+(CB.t>.82?12:0),AMB,'left');g.font=F(54);const a=g.measureText(CB.n+'').width;txt(CB.n>=9?'¡LEYENDA!':CB.n>=6?'¡ÉPICO!':CB.n>=4?'¡TREMENDO!':'golpes',22+a,Y+10,22,PAP,'left');g.globalAlpha=1}
  if(RUT){RUT.t+=dt;const u=Math.min(1,RUT.t/.1);if(RUT.t<1.5){g.globalAlpha=Math.min(1,(1.5-RUT.t)*4);const Y=top+(PORT?124:116),zz=cabe(RUT.s,(PORT?44:52)*(1.8-.8*u),W-24);g.font=F(zz);const a=g.measureText(RUT.s).width;g.fillStyle='rgba(28,26,36,.82)';g.fillRect(0,Y-zz*.52,Math.min(W,(a+46)*u),zz*1.04);g.fillStyle=RUT.c;g.fillRect(0,Y-zz*.52,7,zz*1.04);txt(RUT.s,18,Y,zz,RUT.c,'left');g.globalAlpha=1}else RUT=null}
  const yy=(top+bajo)/2-40;
  if(s.fase==='entra'){const t=s.tf;if(du&&t<86&&!s.mu)presenta(s,o,t);else{const q=du&&!s.mu?t-86:t,e=Math.min(1,q/8),f=s.mu?'ENTRENAMIENTO':du?'TRES VIDAS':'TODOS CONTRA TODOS';if(q>4)txt(f,W/2,yy,cabe(f,(PORT?64:80)*(1.6-.6*e),W-30),PAP);if(q>30)txt(s.mu?'el otro no pelea: practicá los combos':s.plano?'dejalo sin vida':'sacalo del escenario',W/2,yy+46,24,AMB)}}
  if(CAR){CAR.t+=dt;const u=Math.min(1,CAR.t/.12);g.globalAlpha=Math.max(0,Math.min(1,(CAR.d-CAR.t)*5));if(CAR.t<CAR.d)txt(CAR.s,W/2,yy,cabe(CAR.s,(PORT?70:90)*(1.7-.7*u),W-30),CAR.c);else CAR=null;g.globalAlpha=1}
  if(o.aviso){g.fillStyle='rgba(28,26,36,.86)';g.font=F(20);const w=g.measureText(o.aviso).width+30;g.fillRect(W/2-w/2,yy+76,w,34);txt(o.aviso,W/2,yy+93,20,PAP,'center',0)}
  if(o.mira)txt('MIRANDO',W/2,y0+44,17,'#8fd0c4');if(o.ms!==undefined&&o.ms>=0)txt(o.ms+' ms',W/2,H-12,14,o.ms<90?'#7fe89a':o.ms<170?AMB:'#ff8a6a','center',3)}
let CB={n:0,t:0};
function presenta(s,o,t){const u=Math.min(1,t/10),v=t>74?(t-74)/12:0;g.save();g.globalAlpha=1-v;const hh=PORT?Math.min(H*.6,H-250):H;g.fillStyle=INK;g.fillRect(0,0,W,PORT?hh+6:H);[0,1].forEach(i=>{const p=s.P[i],r=RID[p.id];g.save();g.beginPath();if(PORT){const m=hh/2;if(!i){g.moveTo(0,0);g.lineTo(W,0);g.lineTo(W,m-26);g.lineTo(0,m+26)}else{g.moveTo(0,m+32);g.lineTo(W,m-20);g.lineTo(W,hh);g.lineTo(0,hh)}}else{const m=W/2;if(!i){g.moveTo(0,0);g.lineTo(m+40,0);g.lineTo(m-40,H);g.lineTo(0,H)}else{g.moveTo(m+48,0);g.lineTo(W,0);g.lineTo(W,H);g.lineTo(m-32,H)}}g.clip();g.fillStyle=r.c;g.fillRect(0,0,W,H);const cx=PORT?(i?W*.66:W*.34):(i?W*.75:W*.25),cy=PORT?(i?hh*.76:hh*.27):H*.45;g.globalAlpha=.4*(1-v);g.fillStyle='#fff';g.save();g.translate(cx,cy);for(let q=0;q<12;q++){g.rotate(.5236);g.beginPath();g.moveTo(0,0);g.lineTo(-40,-900);g.lineTo(40,-900);g.fill()}g.restore();g.globalAlpha=1-v;const im=IM['f_'+p.id];if(im){const h=(PORT?hh*.44:H*.72),w=im.width/im.height*h;g.imageSmoothingEnabled=true;g.save();g.translate(cx+(i?1:-1)*(1-u)*W*.8,cy);if(i)g.scale(-1,1);g.drawImage(im,-w/2,-h/2,w,h);g.restore();g.imageSmoothingEnabled=false}
    const n=(o.nom[i]||r.n).toUpperCase(),z=cabe(n,PORT?64:80,W*(PORT?.5:.42));const X=PORT?(i?W*.27:W*.74):cx,YY=PORT?(i?hh*.86:hh*.13):H*.88;txt(n,X,YY,z,PAP);if((o.nom[i]||r.n)!==r.n)txt('con '+r.n,X,YY+z*.62,20,AMB);g.restore()});if(t>14){const e=Math.min(1,(t-14)/7);txt('VS',W/2,PORT?hh/2+4:H/2,110*(2-e),AMB)}g.restore()}
const reinicia=()=>{FXS=[];PAR=[];cam=null;sac=0;flash=0;cinta=null;CAR=null;MU=[];EST=[];RUT=null;CB={n:0,t:0};SAC.length=0;imp=0;rel=0};
/* — sonido — */
const Son={ac:null,buf:null,au:{},pista:null,on:true,ult:{},init(){try{this.on=localStorage.getItem('rp-mudo')!=='1'}catch(e){}
  try{for(const[k,f]of[['intro','intro.mp3?v=7'],['menu','menu-motif.mp3'],['pelea','victory-lap.mp3']]){const a=new Audio();a.preload=k==='pelea'?'metadata':'auto';a.src=f;a.loop=k!=='intro';this.au[k]=a}}catch(e){}
  for(const n of['click','keydown'])addEventListener(n,()=>this.libera())},
 despierta(){if(this.ac){if(this.ac.state!=='running')this.ac.resume().catch(()=>{});return}const C=window.AudioContext||window.webkitAudioContext;if(!C)return;try{this.ac=new C();this.sal=this.ac.createGain();this.sal.gain.value=.55;this.sal.connect(this.ac.destination);Promise.resolve(Uint8Array.from(atob(GOLPES),c=>c.charCodeAt(0)).buffer).then(b=>new Promise((s,n)=>{const p=this.ac.decodeAudioData(b,s,n);p&&p.catch&&p.catch(n)})).then(b=>this.buf=b).catch(()=>{});this.ac.resume().catch(()=>{})}catch(e){}},
 fx(k){if(!this.on||!this.buf||!this.ac)return;const q=SONIDOS[k];if(!q)return;const t=this.ac.currentTime;if(t-(this.ult[k]||0)<.045)return;this.ult[k]=t;try{const s=this.ac.createBufferSource();s.buffer=this.buf;s.connect(this.sal);s.start(0,q[0],q[1])}catch(e){}},
 // el iPhone solo deja sonar lo que arrancó con un toque: en el primero se habilitan las tres pistas, calladas
 libera(){if(!this.on)return;for(const k in this.au){const a=this.au[k];if(a.libre)continue;const suya=()=>k===this.pista&&this.on&&!document.hidden;if(suya()){a.muted=false;a.play().then(()=>a.libre=1).catch(()=>{});continue}
  if(a.muted)continue;a.muted=true;a.play().then(()=>{a.libre=1;if(!suya()){a.pause();try{a.currentTime=0}catch(e){}}a.muted=false}).catch(()=>{a.muted=false})}},
 pone(k,desde){this.pista=k;for(const n in this.au){const a=this.au[n];if(n===k&&this.on&&!document.hidden){a.muted=false;if(desde!==undefined){const va=()=>{try{a.currentTime=desde}catch(e){}};va();if(!a.readyState)a.addEventListener('loadedmetadata',()=>{if(this.pista===n&&Math.abs(a.currentTime-desde)>1)va()},{once:true})}a.play().catch(()=>{})}else if(!a.muted)a.pause()}},
 calla(){for(const n in this.au)this.au[n].pause()},
 mudo(m){this.on=!m;try{localStorage.setItem('rp-mudo',m?'1':'0')}catch(e){}if(m)this.calla();else{this.libera();this.pone(this.pista)}}};
Son.init();
/* — intro: todo cae sobre el pulso de la música — */
const BT=.4229,T0=3.3932,QN=['agus','nacho','benja','alfre','mateo','juanse'],
 PRE={agus:['Sube el volumen',['az',2],['sil',0]],nacho:['Se baña y va',['cab',2],['pan',1]],benja:['Corte y toma dos',['gol',3],['cam',0]],alfre:['Hyrox o nada',['ket',2],['hyr',1]],mateo:['Llega con lag',['bas',1],['moc',1]],juanse:['Acelera las mesas',['car',1],['moo',1]]},
 CH=[['nacho','CHAPA ES MEJOR','QUE VENECIA'],['alfre','AGARRÁ LA BICI.','APUNTÁ AL NORTE.'],['juanse','ALINEANDO MESAS'],['agus','BRASIL 2027'],['benja','LA VIDA ES','UNA REUNIÓN']],
 CLA=[['chapa','nacho','cab',2,'agus'],['cala','alfre','ket',2,'juanse'],['miami','mateo','moc',1,'benja'],['micro','juanse','car',1,'nacho'],['grupo','benja','gol',3,'mateo'],['origen','agus','ar1',1,'alfre']];
const ICO=new Set();const corte=(n,f)=>{if(!ICO.has(n)){ICO.add(n);f&&f()}},sale=u=>1-Math.pow(1-Math.min(1,Math.max(0,u)),3),golpe=u=>{u=Math.min(1,Math.max(0,u));const c=1.9;return 1+(c+1)*Math.pow(u-1,3)+c*Math.pow(u-1,2)};
function rayos(cx,cy,n,a,c1,c2){g.fillStyle=c1;g.fillRect(0,0,W,H);g.fillStyle=c2;const R=Math.hypot(W,H);for(let i=0;i<n;i++){const b=a+i*6.2832/n;g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+Math.cos(b)*R,cy+Math.sin(b)*R);g.lineTo(cx+Math.cos(b+3.1416/n)*R,cy+Math.sin(b+3.1416/n)*R);g.fill()}}
function globo(x,y,w,q,c,al){const li=q.slice(1),h=30+li.length*24;g.globalAlpha=al;g.fillStyle=INK;g.fillRect(x-3,y-3,w+6,h+6);g.fillStyle=c;g.fillRect(x,y,w,h);txt(RID[q[0]].n,x+12,y+16,20,RID[q[0]].c,'left',0);li.forEach((s,i)=>txt(s,x+12,y+40+i*24,cabe(s,26,w-24),PAP,'left',0));g.globalAlpha=1;return h}
function logo(x,y,w,r){const i=IM.logo;if(!i)return;const h=w*i.height/i.width;g.imageSmoothingEnabled=true;g.save();g.translate(x,y);g.rotate(r||0);g.drawImage(i,-w/2,-h/2,w,h);g.restore();g.imageSmoothingEnabled=false}
const anchoLogo=()=>Math.min(W*.96,(PORT?H*.5:H*.56)*1.48,760);
function tapa(){T+=1/60;g.setTransform(DPR,0,0,DPR,0,0);rayos(W/2,H*.42,14,T*.12,'#1c1a24','#262235');const u=1+Math.sin(T*2)*.012;logo(W/2,H*(PORT?.4:.42),anchoLogo()*u);if((T*1.6|0)%2===0||CALM())txt('TOCÁ PARA EMPEZAR',W/2,H*(PORT?.76:.88),PORT?34:32,PAP)}
function intro(t){T+=1/60;g.setTransform(DPR,0,0,DPR,0,0);g.globalAlpha=1;g.fillStyle=INK;g.fillRect(0,0,W,H);g.imageSmoothingEnabled=false;const kb=(t-T0)/BT,k=kb<21?kb:kb<24?21+(kb-21)*2/3:kb<28?23+(kb-24)/2:kb-3,R=n=>CALM()?0:(Math.random()-.5)*n,mw=Math.min(W,560),mx=(W-mw)/2;let fl=0;
  if(k<0){ // el chat
    g.fillStyle='#101820';g.fillRect(0,0,W,H);g.fillStyle='rgba(143,208,196,.05)';for(let i=0;i<40;i++)txt('✓✓',(i*97)%W,(i*61+t*8)%H,20,'rgba(143,208,196,.08)','center',0);
    const gr=sale((t-2)/.35);CH.forEach((q,i)=>{const a=.2+i*.32,u=(t-a)/.16;if(u<0)return;const der=i%2,w=mw*.66,y=H*.72-(Math.max(0,t-a)*H*.32)-(gr*60),x=der?mx+mw-w-14:mx+14;g.save();const s=.7+.3*golpe(u);g.translate(x+w/2,y+30);g.scale(s,s);globo(-w/2,-30,w,q,der?'#1f6e58':'#2a2f3a',(1-gr*.75)*Math.min(1,u*2));g.restore();0});
    if(t>1.9){const u=(t-1.9)/.22,te=t>2.75?(t-2.75)/.56:0;g.save();g.translate(W/2+R(te*16),H*.45+R(te*16));const s=(.5+.5*golpe(u))*(1+te*.12);g.scale(s,s);const w=mw*.88;g.fillStyle=INK;g.fillRect(-w/2-6,-88,w+12,176);g.fillStyle='#1f8a6c';g.fillRect(-w/2,-82,w,164);g.fillStyle='rgba(255,255,255,.18)';g.fillRect(-w/2,-82,w,14);txt('Benja',-w/2+20,-50,28,RID.benja.c,'left',0);txt('CÁGUENSE A PIÑAS',-w/2+20,-8,cabe('CÁGUENSE A PIÑAS',52,w-40),PAP,'left',0);txt('DE UNA VEZ',-w/2+20,40,cabe('CÁGUENSE A PIÑAS',52,w-40),PAP,'left',0);if(t>2.5)txt('✓✓',w/2-34,58,30,'#8fe6ff','center',0);g.restore();if(te>0){g.strokeStyle='#fff';g.lineWidth=3;for(let i=0;i<7;i++){const a=i*.9+.3,l=te*W*.42;g.beginPath();g.moveTo(W/2,H*.45);g.lineTo(W/2+Math.cos(a)*l*.5+8,H*.45+Math.sin(a)*l*.4);g.lineTo(W/2+Math.cos(a+.16)*l,H*.45+Math.sin(a+.16)*l);g.stroke()}}}}
  else if(k<12){const i=k/2|0,u=(k%2)/2,id=QN[i],q=PRE[id],r=RID[id],s=i%2?-1:1;fl=Math.max(0,1-u*9);const e=golpe(u*4.2),cy=H*(PORT?.4:.46);
    rayos(W/2+s*W*.12,cy,16,t*.5*s,mez(r.c,'#1c1a24',.18),mez(r.c,'#ffffff',.25));
    const nz=PORT?H*.2:H*.4;g.save();g.translate(W/2,PORT?H*.17:H*.3);g.rotate(-.09*s);txt(r.n.toUpperCase(),-s*(1-e)*W-s*u*26,0,nz,'rgba(28,26,36,.2)','center',0);g.restore();
    const im=IM['f_'+id];if(im){const h=PORT?Math.min(H*.5,W*1.12):H*.92,w=im.width/im.height*h;g.imageSmoothingEnabled=true;g.save();g.translate((PORT?W*.5+s*W*.1:W*(.5+s*.2))+s*(1-e)*W+s*u*14,PORT?H*.36:H*.48);g.scale(s*(1+u*.05),1+u*.05);g.drawImage(im,-w/2,-h/2,w,h);g.restore();g.imageSmoothingEnabled=false}
    g.save();g.translate(0,PORT?H*.6:H*.74);g.transform(1,-.09*s,0,1,0,.09*s*W/2);const bw=W*Math.min(1,u*5);g.fillStyle=INK;g.fillRect(s>0?0:W-bw,-6,bw,PORT?H*.17:H*.22);g.fillStyle=r.c;g.fillRect(s>0?0:W-bw,-6,bw,7);g.restore();
    const p=u<.5?q[1]:q[2],ps=PORT?Math.min(3.1,W/140,H/300):Math.min(2.6,H/150),px=PORT?W*(.5-s*.27):W*(.5-s*.24)+0,py=PORT?H*.97:H*.98;const e2=golpe((u<.5?u:u-.5)*7);for(let j=3;j>0;j--)spr(id,p[0],p[1],px-s*j*22*(1-(u%.5)*1.4),py,{d:s,s:ps,t:j%2?'#ff7a4a':'#5ab4f0',ta:.8,a:.18});spr(id,p[0],p[1],px+s*(e2-1)*40,py,{d:s,s:ps});
    const tx=PORT?W*(.5+s*.17):W*(.5+s*.02),ty=PORT?H*.655:H*.82;txt(r.n.toUpperCase(),tx+s*(1-e)*W*.8,ty,cabe(r.n.toUpperCase(),PORT?84:92,W*.58),PAP);txt(q[0].toUpperCase(),tx-s*(1-sale(u*4-.4))*W,ty+(PORT?52:46),cabe(q[0].toUpperCase(),32,W*.56),AMB)}
  else if(k<18){const i=k-12|0,u=k%1,c=CLA[i],E=ESCENAS[c[0]],s=i%2?-1:1,z=(PORT?W/165:H/190)*(1+u*.16);fl=Math.max(0,1-u*8);const Y=H*(PORT?.69:.76);lejos(c[0],E.w/2-W/zfi(z)/2+u*26*s,Y-10*zfi(z),zfi(z));g.save();g.translate(W/2+R((1-u)*20),Y+R((1-u)*20));g.rotate(-.05*s*(1-u*.4));g.scale(z,z);const is=isla(c[0],205);g.drawImage(is,-219,-2,is.width/2,is.height/2);const v=sale(u*1.4)*70;for(let j=3;j>0;j--)spr(c[4],'at',0,s*(24+v-j*13),-34-v*.5+j*6,{d:-s,r:-s*(u*3+.4-j*.2),a:.16,t:'#fff',ta:.7});spr(c[4],'at',0,s*(24+v),-34-v*.5,{d:-s,r:-s*(u*3+.4)});spr(c[1],c[2],c[3],-s*22,0,{d:s});if(u<.45){g.translate(s*20,-58);for(let j=0;j<12;j++){g.rotate(.5236);g.fillStyle=j%2?AMB:'#fff';const l=(j%2?46:74)*(1-u*1.7);g.beginPath();g.moveTo(-5,0);g.lineTo(0,-l);g.lineTo(5,0);g.fill()}}g.restore()}
  else if(k<21){const i=k-18|0,u=k%1;fl=Math.max(0,1-u*8);const c=['#3a1440','#5a2a10','#14304a'][i];g.fillStyle=c;g.fillRect(0,0,W,H);for(let j=0;j<34;j++){g.fillStyle='rgba(255,255,255,'+(.08+(j%5)*.05)+')';const l=W*(.3+(j*37%50)/100);if(i===2)g.fillRect((j*83)%W,((j*131+t*2600)%(H+400))-300,3,260);else g.fillRect(((j*173-t*2800*(i?-1:1))%(W+l)+W+l)%(W+l)-l,(j*67)%H,l,3)}
    const s=PORT?W/200:H/170,y=H*.62+R(10);if(i===0){const x=-W*.5+u*W*1.9;spr('_','jacob',0,x,y,{s:s*1.35});txt('JACOB MANEJA SOLO',W/2,H*.25,cabe('JACOB MANEJA SOLO',70,W-30),PAP)}else if(i===1){for(let j=0;j<6;j++)spr('_','hcorre',(t*14|0)+j,W*1.3-u*W*1.9+j*60*s*.8,y+(j%3)*26*s-20*s,{d:-1,s:s*1.05});txt('¡SE CRUZÓ UN HUANACO!',W/2,H*.25,cabe('¡SE CRUZÓ UN HUANACO!',70,W-30),PAP)}else{for(let j=0;j<5;j++)spr('_','mesa',0,W*(.12+j*.19),H*(-.25+((j*.37)%.5))+u*H*1.15,{s:s*.95,r:(j%2?1:-1)*(.5+u*1.6)});txt('ACELERAR MESAS',W/2,H*.25,cabe('ACELERAR MESAS',70,W-30),PAP)}}
  else{const u=(k-21)/4,re=k>=23;const fi=k>=25;if(fi)corte('logo',()=>{PAR=[]});const w=k-25,Y=H*(PORT?.74:.86)+(fi?sale(w)*H*(PORT?.06:.03):0),z=Math.min(W/330,H/330)*(1.5-.5*sale(u));lejos('brasil',360-W/zfi(z)/2,Y-14*zfi(z),zfi(z));if(!re){g.fillStyle='rgba(28,14,44,.45)';g.fillRect(0,0,W,H)}
    if(fi){const a=t*.25;g.save();g.globalAlpha=.3;for(let i=0;i<14;i++){const b=a+i*.4488,L=Math.hypot(W,H);g.fillStyle='#fff3c4';g.beginPath();g.moveTo(W/2,H*.36);g.lineTo(W/2+Math.cos(b)*L,H*.36+Math.sin(b)*L);g.lineTo(W/2+Math.cos(b+.2)*L,H*.36+Math.sin(b+.2)*L);g.fill()}g.restore()}
    g.save();g.translate(W/2,Y);g.scale(z,z);const is=isla('brasil',190);g.drawImage(is,-204,-2,is.width/2,is.height/2);['mateo','benja','agus','nacho','alfre','juanse'].forEach((id,i)=>{const x=(i-2.5)*50,p=re?['aw',(t*6+i|0)]:['gd',(t*4+i|0)],o={d:i<3?1:-1,s:1.06};if(!re){o.t='#140a20';o.ta=.96}spr(id,p[0],p[1],x,0,o)});g.restore();if(re&&k<23.5)fl=1-(k-23)*2;
    if(fi){const e=Math.min(1,w/.42),a=anchoLogo(),b=w>.42?1+Math.max(0,.05*Math.exp(-(w-.42)*5)*Math.cos((w-.42)*26)):0;if(w>.38)corte('pum',()=>{for(let i=0;i<46;i++){const n=Math.random()*6.28,v=200+Math.random()*560;PAR.push({x:W/2,y:H*.36,vx:Math.cos(n)*v,vy:Math.sin(n)*v,t:.7+Math.random()*.7,c:[AMB,'#fff','#ff7a4a','#5fe0a8'][i%4],s:5+Math.random()*8})}});g.globalAlpha=Math.min(1,e*2);logo(W/2+(w>.42&&w<.9?R(14*(1-w)):0),H*(PORT?.35:.31),a*(w<.42?3.4-2.4*e*e:b),w<.42?(1-e)*-.3:0);g.globalAlpha=1;if(w>.4&&w<.75)fl=Math.max(fl,.8-(w-.4)*2.4);for(const p of PAR){p.t-=1/60;p.x+=p.vx/60;p.y+=p.vy/60;p.vy+=9;if(p.t>0){g.fillStyle=p.c;g.fillRect(p.x,p.y,p.s,p.s)}}PAR=PAR.filter(p=>p.t>0)}
    if(k>31){g.fillStyle='rgba(28,26,36,'+Math.min(1,(k-31)/1.2)+')';g.fillRect(0,0,W,H)}}
  if(fl>0){g.fillStyle='rgba(255,255,255,'+Math.min(.9,fl)*(CALM()?.25:1)+')';g.fillRect(0,0,W,H)}
  return k>32.3}
const zfi=z=>Math.max(W/700,z*.62);
window.Vista={intro,tapa,iniIntro(){ICO.clear();PAR=[]},prepara,dibuja,evento,reinicia,RID,Son,fondo(k){g.imageSmoothingEnabled=false;g.setTransform(DPR,0,0,DPR,0,0);T+=1/60;const E=ESCENAS[k],z=W/(PORT?300:Math.min(E.W,W/H*240));lejos(k,(E.W-W/z)/2+Math.sin(T*.12)*Math.max(0,(E.W-W/z)/2-10),PORT?H*.55:H*.75,z)},spr,get g(){return g},get lento(){return rel>0},get port(){return PORT},cartel}
})();
