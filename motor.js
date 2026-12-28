/* RIDERS: Cáguense a piñas — motor de pelea.
   Puro cálculo: sin pantalla, sin reloj y sin Math.random. Mismo estado + mismos botones = mismo resultado en todos los teléfonos. */
(function(R){'use strict';
const L=1,D=2,U=4,B=8,P=16,K=32,S=64,V1=128,V2=256,FUERA=1024;
const IDS=['agus','nacho','benja','alfre','mateo','juanse'];
const GR=.62,PISO=0;
/* golpe: d duración · a,z cuadros activos · x alcance · lo,hi alturas · dm daño · kb empuje · up lanza · hs aturde · mv avance · po [pose,[cortes]] · gp golpes · cada · f marcas */
const COMUN={
 p1:{d:15,a:4,z:6,x:44,lo:20,hi:92,dm:3,kb:1.6,hs:15,mv:.9,po:['aj',[3,8,99]],s:'pina'},
 p2:{d:16,a:4,z:6,x:46,lo:20,hi:92,dm:3,kb:1.8,hs:16,mv:1.2,po:['ac',[3,9,99]],s:'pina'},
 k1:{d:21,a:7,z:10,x:54,lo:12,hi:84,dm:5,kb:3,hs:18,mv:.8,po:['ap',[5,13,99]],s:'pina'},
 k2:{d:26,a:9,z:12,x:58,lo:10,hi:92,dm:7,kb:5,up:4.6,hs:20,mv:1.5,po:['ar1',[7,99]],s:'zas'},
 ap:{d:20,a:4,z:12,x:42,lo:-6,hi:78,dm:5,kb:2.2,hs:19,mv:0,po:['am',[3,99]],aire:1,s:'pina'},
 ak:{d:24,a:5,z:16,x:50,lo:-10,hi:66,dm:6,kb:3,hs:20,mv:0,po:['av',[4,18,99]],aire:1,s:'pina'},
 fk:{d:30,a:6,z:20,x:50,lo:4,hi:80,dm:8,kb:5,up:4.4,hs:22,mv:4.6,salto:3.4,po:['av',[5,24,99]],s:'zas'},
 ag:{d:26,a:5,z:7,x:34,lo:0,hi:90,dm:0,kb:0,hs:0,mv:.6,po:['az',[4,12,99]],agarre:1,s:'aire'},
};
const H={
 agus:{v:104,f:1.1,vel:2.15,
  gz:{n:'¡GANCHO!',d:30,a:6,z:10,x:46,lo:10,hi:120,dm:8,kb:2,up:8.6,hs:24,mv:1.5,po:['gz',[3,6,9,14,20,99]],s:'zas'},
  rg:{n:'¡REMOLINO!',d:40,a:6,z:30,x:58,lo:0,hi:92,dm:3,kb:1.4,up:3.4,hs:18,mv:1.2,gp:4,cada:6,ambos:1,po:['ar1',[4,99]],gira:1,s:'pina'},
  V:{n:'¡VINILAZO!',d:34,a:12,z:12,tira:'vinilo',po:['az',[8,16,99]]},
  S:{n:'¡TORNILLO, BUSCÁ!',d:32,a:10,z:10,tira:'perro',po:['sil',[9,99]]},
  U:{n:['¡SON $17.500','CADA UNO!'],d:86,a:20,z:20,lluvia:'cuenta',cant:1,dm:30,po:['sup',[12,99]]}},
 nacho:{v:106,f:.96,vel:1.8,
  gz:{n:'¡CABEZAZO!',d:32,a:7,z:11,x:46,lo:20,hi:110,dm:8.5,kb:5.5,up:5.6,hs:24,mv:2.2,po:['cab',[6,18,99]],s:'zas'},
  rg:{n:'¡PANZAZO!',d:40,a:7,z:24,x:42,lo:0,hi:86,dm:7,kb:6.5,up:5,hs:24,mv:3.7,salto:4.2,po:['pan',[5,28,99]],s:'zas'},
  V:{n:'¿A ALGUNO LE INTERESA?',d:32,a:10,z:10,tira:'papel',po:['az',[8,16,99]]},
  S:{n:'¡ME BAÑO Y VOY!',d:66,a:10,z:60,x:44,lo:0,hi:120,dm:2.4,kb:3.4,up:2.6,hs:16,mv:0,gp:4,cada:13,ambos:1,cura:9,po:['duc',[8]],s:'pina'},
  U:{n:['PRESENTACIÓN','DE 7 PÁGINAS'],d:104,a:20,z:20,lluvia:'diapo',cant:7,cadaL:9,dm:5.6,po:['sup',[12,99]]}},
 benja:{v:94,f:1.04,vel:2.3,
  gz:{n:'¡SWING!',d:34,a:9,z:13,x:60,lo:0,hi:118,dm:8,kb:3,up:8.2,hs:24,mv:.8,po:['gol',[3,8,11,17,99]],s:'zas'},
  rg:{n:'¡PLANO SECUENCIA!',d:42,a:6,z:34,x:54,lo:0,hi:92,dm:2.4,kb:1.6,up:3.4,hs:16,mv:1.9,gp:5,cada:6,ambos:1,po:['ar1',[4,99]],gira:1,s:'pina'},
  V:{n:'¡HOYO EN UNO!',d:38,a:14,z:14,tira:'golf',po:['gol',[4,11,14,22,99]]},
  S:{n:'¡ACCIÓN!',d:42,a:5,z:36,x:44,lo:0,hi:92,dm:3,kb:2.6,up:3.2,hs:18,mv:4.7,gp:4,cada:8,po:['cam',[6]],s:'zas'},
  U:{n:['¡POR','QUEEEEE!'],d:80,a:22,z:22,grito:190,dm:30,po:['gri',[7]]}},
 alfre:{v:99,f:.97,vel:2.1,
  gz:{n:'¡KETTLEBELL!',d:36,a:9,z:14,x:50,lo:0,hi:116,dm:10,kb:3,up:8,hs:24,mv:1.1,po:['ket',[6,10,22,99]],s:'zas'},
  rg:{n:'¡BURPEE!',d:46,a:26,z:31,x:76,lo:-4,hi:46,dm:9,kb:4,up:6.4,hs:24,mv:1.3,salto:6.4,ambos:1,po:['bur',[8,26,99]],s:'zas'},
  V:{n:'¡GALLETITA!',d:46,a:20,z:20,come:1,po:['com',[6]]},
  S:{n:'¡HYROX!',d:52,a:5,z:46,x:40,lo:0,hi:90,dm:2.6,kb:3,up:3,hs:16,mv:4.9,gp:5,cada:8,arm:1,po:['hyr',[4]],s:'zas'},
  U:{n:['¡SE CRUZÓ','UN HUANACO!'],d:92,a:22,z:22,manada:7,dm:5.4,po:['sup',[12,99]]}},
 mateo:{v:97,f:1,vel:2.15,
  gz:{n:'¡MOCHILAZO!',d:32,a:8,z:12,x:58,lo:0,hi:112,dm:8,kb:4,up:7,hs:24,mv:1.1,po:['moc',[7,15,99]],s:'zas'},
  rg:{n:'¡BASTONAZOS!',d:44,a:6,z:36,x:66,lo:14,hi:84,dm:2.5,kb:1.5,up:3.4,hs:16,mv:1,gp:5,cada:6,po:['bas',[4]],s:'pina'},
  V:{n:'¡DRON!',d:32,a:12,z:12,tira:'dron',po:['dro',[8]]},
  S:{n:'¡LAG!',d:42,a:24,z:29,x:50,lo:0,hi:96,dm:10,kb:4,up:5,hs:24,mv:0,lag:14,po:['ac',[24,34,99]],s:'zas'},
  U:{n:['JACOB','MANEJA SOLO'],d:84,a:22,z:22,auto:1,dm:32,po:['sup',[12,99]]}},
 juanse:{v:102,f:1.08,vel:2.15,
  gz:{n:'¡ENTREGABLE!',d:33,a:8,z:12,x:54,lo:0,hi:118,dm:9,kb:3.6,up:7.4,hs:24,mv:1.4,po:['car',[7,17,99]],s:'zas'},
  rg:{n:'¡MOONWALK!',d:46,a:6,z:38,x:54,lo:0,hi:90,dm:3.1,kb:-1,up:3.6,hs:20,mv:-.9,gp:5,cada:7,ambos:1,po:['moo',[6]],s:'pina'},
  V:{n:'AUDIO DE 4:37',d:40,a:14,z:14,tira:'audio',po:['aud',[12]]},
  S:{n:'¡FOTOGENIA!',d:40,a:15,z:18,x:112,lo:0,hi:110,dm:3,kb:1,hs:10,mv:0,mar:62,po:['sel',[12,99]],s:'brillo'},
  U:{n:['ACELERAR','MESAS'],d:92,a:20,z:20,lluvia:'mesa',cant:3,cadaL:15,dm:11.5,po:['sup',[12,99]]}},
};
const M=(p,k)=>COMUN[k]||H[p.id][k];
const TIRO={vinilo:{vx:5.2,r:17,h:52,dm:9,kb:4,up:3.6,vida:110,pasa:1,s:'zas'},perro:{vx:6.4,r:20,h:16,dm:10,kb:4,up:5,vida:110,s:'mordida'},papel:{vx:4.4,r:11,h:56,dm:4,kb:1.8,hs:14,vida:80,s:'pina'},golf:{vx:7.6,r:10,h:12,vy:3.9,dm:10,kb:5,up:5,vida:100,g:.16,pasa:1,s:'zas'},audio:{vx:2.1,r:27,h:52,dm:2,kb:.9,hs:16,vida:150,gp:6,cada:7,s:'pina'},dron:{vx:0,r:0,h:120,vida:240,s:'zas'},huanaco:{vx:7.2,r:23,h:30,dm:5.4,kb:3,up:3.6,vida:140,pasa:1,sup:1,s:'zas'},auto:{vx:9.2,r:52,h:22,dm:32,kb:7,up:8,vida:140,pasa:1,sup:1,s:'zas'},rayo:{},cae:{}};
const PLAT=[{x:.24,w:92,y:74},{x:.76,w:92,y:74},{x:.5,w:104,y:138}];

function azar(s){s.r=(Math.imul(s.r,1664525)+1013904223)|0;return((s.r>>>8)&65535)/65536}
function nuevo(o){ // o: {modo, W, semilla, jug:[{id}], rondas, vidas, tiempo}
  const s={f:0,r:(o.semilla|0)||7,W:o.W,modo:o.modo,fase:'entra',tf:0,ronda:1,ganar:o.rondas||2,reloj:0,tmax:o.tiempo||(o.modo==='duelo'?60:150),gan:-1,rg:-1,P:[],T:[],nt:1,cong:0,cin:-1};
  o.jug.forEach((j,i)=>s.P.push(peleador(s,j.id,i,o.jug.length,o.vidas||3)));coloca(s);return s}
function peleador(s,id,i,n,vi){return{id,i,x:0,y:0,vx:0,vy:0,d:1,v:H[id].v,mx:H[id].v,m:0,e:'q',t:0,g:'',ya:0,nh:0,c:0,ct:0,sl:0,st:0,inv:0,ag:100,rn:0,cb:0,cd:0,jg:0,fu:0,pa:0,hp:0,hk:0,bu:'',bt:0,pr:-1,ul:-1,w:0,vi,fz:0,sal:0,pl:-1,lj:0,dt:0,ko:0,uv:0}}
function coloca(s){const n=s.P.length;s.P.forEach((p,i)=>{const du=s.modo==='duelo';p.x=du?s.W/2+(i?64:-64):s.W*(i+1)/(n+1);p.d=du?(i?-1:1):(p.x<s.W/2?1:-1);Object.assign(p,{y:0,vx:0,vy:0,v:p.mx,e:'q',t:0,g:'',c:0,ct:0,sl:0,st:0,inv:0,ag:100,cb:0,jg:0,fu:0,bu:'',bt:0,pr:-1,fz:0,pl:-1,hp:0,hk:0,ko:0})});s.T=[]}
const libre=p=>p.e==='q'||p.e==='c'||p.e==='g';
const vivo=p=>p.e!=='mu'&&!p.sal;
const enemigo=(s,p)=>{let b=null,q=1e9;for(const o of s.P)if(o!==p&&vivo(o)&&o.v>0){const r=Math.abs(o.x-p.x)+Math.abs(o.y-p.y)*.7;if(r<q){q=r;b=o}}return b};
let EV=null;const ev=(k,p,a,b)=>{if(EV)EV.push([k,p?p.i:-1,a===undefined?0:a,b===undefined?0:b])};
function est(p,e){p.e=e;p.t=0;if(e!=='a')p.g=''}
function ataca(s,p,k){const m=M(p,k);p.e='a';p.g=k;p.t=0;p.ya=0;p.nh=0;p.bu='';if(!m.aire){const o=enemigo(s,p);if(o&&!(p.pa&(L|D)&&s.modo==='todos')&&Math.abs(o.x-p.x)<130)p.d=o.x>=p.x?1:-1}
  if(m.salto){p.vy=m.salto;p.y=Math.max(p.y,.1);p.pl=-1}
  if(k==='V'||k==='S'){p.m-=25;ev('esp',p,k);if(k==='S')p.inv=Math.max(p.inv,8)}
  else if(k==='U'){p.m=0;p.inv=Math.max(p.inv,46);s.cong=44;s.cin=p.i;ev('super',p)}
  else ev('aire',p,k)}
/* daño: devuelve true si conecta */
function pega(s,o,p,m,dir,esp){
  if(!vivo(o)||o.v<=0||o.inv>0||o.e==='p'||o.e==='lv'||o.e==='ad')return false;if(o.e==='l'&&o.jg>=4&&!esp)return false;
  const suelo=o.y<=0||o.pl>=0,cub=o.e==='g'||o.e==='b';
  let f=1;for(let i=0;i<Math.min(o.cb,9);i++)f*=.88;let dm=m.dm*H[p.id].f*(p.fu>0?1.3:1)*Math.max(f,.34);
  if(cub&&suelo&&o.ag>0){const g=esp?.22:0;o.v=Math.max(esp?1:o.v,o.v-dm*g);if(esp&&o.v<1)o.v=1;o.ag-=m.dm*(esp?1.9:2.6);o.vx=dir*Math.min(5,Math.abs(m.kb)*.9+1.4);o.sl=4;p.m=Math.min(100,p.m+3);o.m=Math.min(100,o.m+3);
    if(o.ag<=0){o.ag=60;est(o,'ma');o.st=70;ev('rompe',o)}else{est(o,'b');o.st=Math.max(9,Math.min(18,(m.hs||18)-4))}ev('cubre',o,Math.round(o.x+(-dir)*16),Math.round(o.y+54));return true}
  o.v-=dm;o.cb++;p.uv=dm;o.ul=p.i;const col=esp?7:m.up?6:4;o.sl=col;if(!esp)p.sl=col;p.m=Math.min(100,p.m+(esp?2:5.5));o.m=Math.min(100,o.m+3.4);
  const fuerte=m.up||o.y>0||o.e==='l';if(M(o,o.g)&&o.e==='a'&&M(o,o.g).arm&&!esp&&o.v>0){ev('pega',o,Math.round(dm*10),m.s||'pina');return true}
  o.pr=-1;if(s.modo==='todos'||o.e==='ma')o.d=-dir||1;
  if(m.mar&&o.v>0&&suelo){est(o,'ma');o.st=m.mar;o.vx=dir*m.kb}
  else if(fuerte||o.v<=0){est(o,'l');o.jg++;o.vy=Math.max(m.up||3.2,o.v<=0?5.4:0)*(o.jg>1?.82:1);o.y=Math.max(o.y,.1);o.pl=-1;o.vx=dir*(o.v<=0?Math.max(3,Math.abs(m.kb)):m.kb)}
  else{est(o,'h');o.st=m.hs||16;o.vx=dir*m.kb}
  ev('pega',o,Math.round(dm*10),m.s||'pina');if(o.v<=0){o.v=0;ev('ko',o,p.i);if(s.modo==='duelo')s.cong=0}
  return true}
function tiro(s,p,k,o){const q=TIRO[k];s.T.push(Object.assign({k,n:s.nt++,p:p.i,x:p.x+p.d*26,y:p.y+q.h,vx:p.d*q.vx,vy:q.vy||0,d:p.d,t:0,ya:0,c:0,h:0},o||{}))}
function activo(s,p,m){ // efectos que salen en el primer cuadro activo
  if(m.tira){const k=m.tira;if(k==='papel')for(let i=-1;i<2;i++)tiro(s,p,k,{vy:i*.5,vx:p.d*(4.4-Math.abs(i)*.5)});else if(k==='dron')tiro(s,p,k,{y:p.y+110,x:p.x});else if(k==='perro')tiro(s,p,k,{x:p.x-p.d*6,y:p.y+16});else tiro(s,p,k);ev('tira',p,k)}
  if(m.come){p.v=Math.min(p.mx,p.v+10);p.fu=360;ev('come',p)}
  if(m.lluvia){const l=s.P.filter(o=>o!==p&&vivo(o)&&o.v>0);const tot=m.lluvia==='diapo'?m.cant+Math.max(0,l.length-1)*2:m.cant*Math.max(1,l.length);for(let i=0;i<tot&&l.length;i++)s.T.push({k:'cae',n:s.nt++,p:p.i,x:0,y:0,vx:0,vy:0,d:1,t:-(i*(m.cadaL||4)),ya:0,c:l[i%l.length].i,h:0,q:m.lluvia,dm:m.dm})}
  if(m.grito){ev('grito',p);for(const o of s.P)if(o!==p&&Math.abs(o.x-p.x)<m.grito&&Math.abs(o.y-p.y)<150)pega(s,o,p,{dm:m.dm,kb:6.5,up:7.6,s:'zas'},o.x>=p.x?1:-1,1)}
  if(m.manada){for(let i=0;i<m.manada;i++)tiro(s,p,'huanaco',{x:(p.d>0?-40:s.W+40)-p.d*i*46,y:30,dm:m.dm});ev('manada',p)}
  if(m.auto){tiro(s,p,'auto',{x:p.d>0?-90:s.W+90,y:22});ev('auto',p)}}
function pasoTiros(s){
  for(const b of s.T){b.t++;const p=s.P[b.p],q=TIRO[b.k];
    if(b.k==='cae'){if(b.t===0){const o=s.P[b.c];b.x=o.x+(azar(s)-.5)*10;b.y=o.y;b.y0=o.pl>=0||o.y>0?o.y:0}
      if(b.t===24&&!b.ya){b.ya=1;ev('cayo',null,Math.round(b.x),b.q);for(const o of s.P)if(o!==p&&Math.abs(o.x-b.x)<31&&o.y-b.y0<92&&o.y-b.y0>-30)pega(s,o,p,{dm:b.dm,kb:2.6,up:b.dm>20?8:4.2,s:'zas'},o.x>=p.x?1:-1,1)}if(b.t>40)b.f=1;continue}
    if(b.k==='dron'){const o=enemigo(s,p);if(o){b.x+=Math.max(-2.3,Math.min(2.3,o.x-b.x));b.y+=Math.max(-1.6,Math.min(1.6,o.y+116-b.y))}b.c++;if(b.c>=46&&o&&Math.abs(o.x-b.x)<16){b.c=0;b.h++;b.ti=8;ev('rayo',null,Math.round(b.x));if(o.y+90>0)pega(s,o,p,{dm:3.4,kb:1,hs:15,s:'zas'},o.x>=p.x?1:-1,1)}if(b.ti>0)b.ti--;if(b.h>=4||b.t>q.vida||p.e==='mu')b.f=1;continue}
    b.x+=b.vx;b.y+=b.vy;if(q.g){b.vy-=q.g;if(b.y<8&&b.vy<0){b.y=8;b.vy=-b.vy*.62}}if(b.c>0)b.c--;
    for(const o of s.P){if(o===p||b.f)continue;if(Math.abs(o.x-b.x)>q.r+13||b.y<o.y-14||b.y>o.y+96)continue;
      if(b.k==='audio'){if(b.c>0||o.inv>0||o.e==='p'||o.e==='lv')continue;const u=b.h>=q.gp-1;if(pega(s,o,p,u?{dm:3,kb:4,up:4.4,s:'zas'}:{dm:q.dm,kb:q.kb,hs:q.hs,s:q.s},b.d,1)){b.h++;b.c=q.cada;b.x-=b.vx*.7;if(u)b.f=1}continue}
      if(b.ya&(1<<o.i))continue;if(o.inv>0||o.e==='p'||o.e==='lv')continue;
      if(pega(s,o,p,{dm:b.dm||q.dm,kb:q.kb,up:q.up,hs:q.hs,s:q.s},b.d,1)){b.ya|=1<<o.i;if(!q.pasa)b.f=1}}
    if(b.t>q.vida||b.x<-420||b.x>s.W+420||(!q.sup&&(b.x<-30||b.x>s.W+30)))b.f=1}
  s.T=s.T.filter(b=>!b.f)}
function control(s,p,i){ // lo que pide el jugador
  const n=i&~p.pa;p.hp=i&P?p.hp+1:0;p.hk=i&K?p.hk+1:0;if(p.bt>0&&--p.bt===0)p.bu='';if(p.ct>0&&--p.ct===0)p.c=0;
  if((n&P&&i&K&&p.hk<6)||(n&K&&i&P&&p.hp<6)){p.bu='ag';p.bt=6}else if(n&S){p.bu='U';p.bt=10}else if(n&V1){p.bu='V';p.bt=8}else if(n&V2){p.bu='S';p.bt=8}else if(n&P){p.bu='P';p.bt=11}else if(n&K){p.bu='K';p.bt=11}
  if(p.hp===17&&!(i&K)){p.bu='V';p.bt=16;p.hp=99}if(p.hk===17&&!(i&P)){p.bu='S';p.bt=16;p.hk=99}
  if(n&(L|D)){const w=n&L?-1:1;if(p.lj===w&&s.f-p.dt<14&&libre(p)&&p.y<=0)p.rn=20;p.lj=w;p.dt=s.f}
  if(!(i&(L|D)))p.rn=0;p.pa=i}
function decide(s,p,i){
  const aire=p.y>0&&p.pl<0,b=p.bu;const m=p.e==='a'?M(p,p.g):null;
  if(m){ // cancelaciones: normal → normal → remate, y normal → especial → súper
    const con=p.nh>0,nor='p1 p2 k1 k2 ap ak'.includes(p.g);
    if(b==='U'&&p.m>=100&&!m.aire&&p.g!=='U'&&(con||p.t<4)){ataca(s,p,'U');return}
    if((b==='V'||b==='S')&&p.m>=25&&nor&&!m.aire&&p.g!==b){ataca(s,p,b);return}
    if(b==='ag'&&p.t<5&&nor&&!m.aire){ataca(s,p,'ag');return}
    if(nor&&!m.aire&&p.t>=m.z+1&&(b==='P'||b==='K')&&(con||p.t>=m.d-5)){sigue(s,p,b);return}
    return}
  if(!libre(p)&&p.e!=='s')return;
  if(aire){if(b==='P'||b==='K'){ataca(s,p,b==='P'?'ap':'ak')}return}
  if(b==='U'){if(p.m>=100){ataca(s,p,'U');return}ev('falta',p);p.bu=''}
  if(b==='V'||b==='S'){if(p.m>=25){ataca(s,p,b);return}ev('falta',p);p.bu=''}
  if(b==='ag'){ataca(s,p,'ag');return}
  if(b==='P'||b==='K'){sigue(s,p,b);return}
  const o=s.modo==='duelo'?enemigo(s,p):null;if(o&&Math.abs(o.x-p.x)>4)p.d=o.x>p.x?1:-1;
  if(i&U&&!(p.sx)){p.e='s';p.t=0;p.vy=8.9;p.y=.1;p.pl=-1;p.sx=1;p.vx=(i&D?1:i&L?-1:0)*H[p.id].vel*1.15;ev('salta',p);return}
  if(!(i&U))p.sx=0;
  if(i&B){if(p.pl>=0&&s.modo==='todos'&&(i&K)){p.pl=-1;p.y-=2;p.e='s';p.t=0;return}if(p.e!=='g')est(p,'g');p.vx*=.6;p.rn=0;return}
  const w=(i&D?1:0)-(i&L?1:0);
  if(w){if(s.modo==='todos')p.d=w;if(p.rn>0||s.modo==='todos')p.rn++;const at=s.modo==='duelo'&&w!==p.d;p.vx=w*H[p.id].vel*(p.rn>18&&!at?1.55:at?.86:1)*(p.fu>0?1.12:1);if(p.e!=='c')est(p,'c')}
  else{p.vx=0;if(p.e!=='q')est(p,'q')}}
function sigue(s,p,b){let k;const c=p.ct>0?p.c:0;if(b==='P')k=c===1?'p2':c===2?'gz':'p1';else k=c===2?'rg':c===1?'k2':(p.rn>18?'fk':'k1');
  ataca(s,p,k);if(k==='p1'){p.c=1;p.ct=34}else if(k==='p2'){p.c=2;p.ct=36}else if(k==='k1'){p.c=1;p.ct=36}else{p.c=0;p.ct=0}}
function pasoGolpe(s,p){const m=M(p,p.g),t=p.t;
  if(t<m.z+4&&!(m.aire))p.vx=m.mv?p.d*m.mv*(t<m.a?1:t<=m.z?1:.4):p.vx*.6;
  if(m.lag&&t===m.lag){const o=enemigo(s,p);ev('lag',p,Math.round(p.x));if(o){const l=o.d||1;p.x=Math.max(16,Math.min(s.W-16,o.x-l*34));p.d=o.x>=p.x?1:-1;p.y=o.pl>=0?o.y:0;p.pl=o.pl}p.inv=Math.max(p.inv,6);ev('lag',p,Math.round(p.x))}
  if(m.cura&&t>=m.a&&t<=m.z){p.v=Math.min(p.mx,p.v+m.cura/(m.z-m.a+1))}
  if(t===m.a)activo(s,p,m);
  if(m.x&&t>=m.a&&t<=m.z){
    if(m.gp&&t>m.a&&(t-m.a)%m.cada===0&&p.nh<99)p.ya=0;
    for(const o of s.P){if(o===p||p.ya&(1<<o.i)||!vivo(o))continue;const dx=(o.x-p.x)*p.d;if(m.ambos?Math.abs(dx)>m.x+9:(dx<-10||dx>m.x+9))continue;if(p.y+m.hi<o.y||p.y+m.lo>o.y+88)continue;
      if(m.agarre){if(o.y>0&&o.pl<0||o.inv>0||'p lv l ad mu h b'.split(' ').includes(o.e))continue;if(o.e==='a'&&o.g==='ag'&&o.t<8){est(o,'h');o.st=14;o.vx=p.d*4;est(p,'h');p.st=14;p.vx=-p.d*4;ev('zafa',p);return}
        est(p,'ga');p.pr=o.i;est(o,'ad');o.pr=p.i;o.d=-p.d;ev('agarra',p);return}
      const ult=m.gp&&t+m.cada>m.z,gg=m.gp?{dm:m.dm,kb:ult?Math.max(3,Math.abs(m.kb)*1.6)*(m.kb<0?1:1):m.kb,up:ult?m.up+2:(o.e==='l'?m.up:0),hs:m.hs,s:m.s}:m;const dir=m.ambos&&m.kb>0?(o.x>=p.x?1:-1):m.ambos?(o.x>=p.x?1:-1):p.d;
      if(pega(s,o,p,gg,dir,0)){p.ya|=1<<o.i;p.nh++}}}
  if(t>=m.d){if(p.y>0&&p.pl<0){p.e='s';p.t=9;p.g=''}else est(p,'q')}}
function fisica(s,p){
  const enAire=p.y>0&&p.pl<0;
  if(enAire){p.vy-=p.e==='l'?.46:GR*.86;const y0=p.y;p.y+=p.vy;
    if(s.modo==='todos'&&p.vy<0)for(let k=0;k<PLAT.length;k++){const q=PLAT[k];if(y0>=q.y&&p.y<=q.y&&Math.abs(p.x-q.x*s.W)<q.w/2+6&&!(p.pa&B&&p.e==='s')){p.y=q.y;p.pl=k;toca(s,p);break}}
    if(p.y<=0){p.y=0;p.pl=-1;toca(s,p)}}
  else if(p.pl>=0){const q=PLAT[p.pl];if(Math.abs(p.x-q.x*s.W)>q.w/2+8){p.pl=-1;p.vy=0;if(libre(p)){p.e='s';p.t=9}else if(p.e==='h'||p.e==='b')est(p,'l')}}
  p.x+=p.vx;if(!enAire&&p.e!=='c'&&p.e!=='a')p.vx*=.82;if(p.x<16){p.x=16;if(p.e==='l'&&p.vx<-3){p.vx=-p.vx*.5;ev('pared',p)}}if(p.x>s.W-16){p.x=s.W-16;if(p.e==='l'&&p.vx>3){p.vx=-p.vx*.5;ev('pared',p)}}}
function toca(s,p){p.vy=0;if(p.e==='l'){est(p,'p');p.st=p.v<=0?9999:26;p.vx*=.4;ev('cae',p)}else if(p.e==='s'){est(p,'q');p.vx=0;ev('pisa',p)}else if(p.e==='a'&&M(p,p.g).aire){est(p,'q');p.vx=0}}
function paso(s,I,evs){EV=evs||null;s.f++;
  if(s.fase==='entra'){if(++s.tf>=(s.ronda===1?150:110)){s.fase='pelea';s.tf=0;s.reloj=0;ev('ya')}for(const p of s.P){p.pa=I[p.i]|0;p.t++}return s}
  if(s.fase==='fin'){s.tf++;for(const p of s.P){p.t++;if(p.y>0||p.e==='l')fisica(s,p)}return s}
  if(s.cong>0){s.cong--;for(const p of s.P){const i=I[p.i]|0;if(i&FUERA)p.sal=1;p.pa=i&~0}if(s.cong===0)s.cin=-1;return s}
  if(s.fase==='pelea'&&++s.reloj>=s.tmax*60)termina(s,1);
  for(const p of s.P){let i=I[p.i]|0;if(i&FUERA&&!p.sal){p.sal=1;p.v=0;p.vi=0;p.w=0;if(p.e!=='mu'){est(p,'mu')}ev('sale',p)}
    if(p.e==='mu'){p.t++;continue}
    if(s.fase!=='pelea')i=0;control(s,p,i);if(p.inv>0)p.inv--;if(p.fu>0)p.fu--;
    if(p.sl>0){p.sl--;continue}
    p.t++;if(p.e!=='g'&&p.e!=='b'&&p.ag<100)p.ag=Math.min(100,p.ag+.42);
    if(p.e==='h'||p.e==='b'||p.e==='ma'){if(--p.st<=0){p.cb=0;p.jg=0;est(p,p.e==='b'&&i&B?'g':'q')}}
    else if(p.e==='p'){if(--p.st<=0){if(p.v>0){est(p,'lv');p.inv=26}}}
    else if(p.e==='lv'){if(p.t>=14){p.cb=0;p.jg=0;est(p,'q');p.inv=Math.max(p.inv,i&(L|D)?14:6)}}
    else if(p.e==='ga'){const o=s.P[p.pr];if(!o||o.e!=='ad'){est(p,'q')}else{o.x=p.x+p.d*20;o.y=p.y;o.pl=p.pl;o.vx=0;if(p.t===16){const w=p.pa&(p.d>0?L:D)?-1:1;p.d=w<0?-p.d:p.d;o.e='h';pega(s,o,p,{dm:12,kb:5.4,up:6,s:'zas'},p.d,0);ev('revolea',p)}}if(p.t>32)est(p,'q')}
    else if(p.e==='ad'){const o=s.P[p.pr];if(!o||o.e!=='ga')est(p,'q')}
    else decide(s,p,i);
    if(p.e==='a')pasoGolpe(s,p);if(p.e!=='ad')fisica(s,p)}
  // que no se pisen
  for(let a=0;a<s.P.length;a++)for(let b=a+1;b<s.P.length;b++){const p=s.P[a],o=s.P[b];if(!vivo(p)||!vivo(o)||'l p s ad ga'.split(' ').includes(p.e)||'l p s ad ga'.split(' ').includes(o.e)||Math.abs(p.y-o.y)>50)continue;const dx=o.x-p.x,mi=s.modo==='duelo'?27:16;if(Math.abs(dx)<mi){const q=(mi-Math.abs(dx))/2*(dx>=0?1:-1);p.x-=q;o.x+=q}}
  for(const p of s.P)p.x=Math.max(16,Math.min(s.W-16,p.x));
  pasoTiros(s);
  if(s.fase==='pelea')juzga(s);else if(s.fase==='ko'&&++s.tf>=150)sigueRonda(s);
  return s}
function juzga(s){
  if(s.modo==='duelo'){const m=s.P.filter(p=>p.v<=0);if(m.length)termina(s,0);return}
  for(const p of s.P)if(p.v<=0&&p.e==='p'&&p.t>40){p.vi--;if(p.ul>=0)s.P[p.ul].ko++;if(p.vi>0&&!p.sal){const k=(azar(s)*3)|0;est(p,'s');p.t=9;p.x=s.W*PLAT[k].x;p.y=210;p.vy=0;p.vx=0;p.pl=-1;p.v=p.mx;p.inv=120;p.cb=0;p.jg=0;p.m=Math.min(100,p.m+15);p.fu=0;ev('vuelve',p)}else{est(p,'mu');ev('fuera',p)}}
  if(s.P.filter(p=>p.vi>0&&!p.sal).length<=1)termina(s,0)}
function termina(s,porTiempo){let g=-1;
  if(s.modo==='duelo'){const[a,b]=s.P;const A=a.sal?-1:a.v/a.mx,C=b.sal?-1:b.v/b.mx;g=A>C?0:C>A?1:-1;if(g>=0)s.P[g].w++;const ab=a.sal||b.sal;if(ab&&g>=0)s.P[g].w=s.ganar;s.rg=g;s.fase='ko';s.tf=0;ev('fronda',null,g,porTiempo?1:0);return}
  let m=-1;for(const p of s.P){if(p.sal)continue;const q=p.vi*1000+(p.vi>0?p.v/p.mx*100:0)+p.ko;if(q>m){m=q;g=p.i}}s.gan=g;s.fase='fin';s.tf=0;if(g>=0){est(s.P[g],'w');s.P[g].vx=0}ev('fin',null,g)}
function sigueRonda(s){const g=s.P.findIndex(p=>p.w>=s.ganar);if(g>=0){s.gan=g;s.fase='fin';s.tf=0;const p=s.P[g];if(!p.sal){est(p,'w');p.y=0;p.vx=0}ev('fin',null,g);return}
  if(s.ronda>=s.ganar*2+1){s.gan=s.rg;s.fase='fin';s.tf=0;ev('fin',null,s.gan);return}
  s.ronda++;coloca(s);s.fase='entra';s.tf=0;ev('ronda',null,s.ronda)}
function copia(s){const c=Object.assign({},s);c.P=s.P.map(p=>Object.assign({},p));c.T=s.T.map(b=>Object.assign({},b));return c}
function huella(s){let h=17;const a=x=>{h=(Math.imul(h,31)+((x*64)|0))|0};a(s.f);a(s.r);a(s.reloj);for(const p of s.P){a(p.x);a(p.y);a(p.v);a(p.m);a(p.t);a(p.w);a(p.vi);a(p.e.charCodeAt(0))}a(s.T.length);return h}
/* rival de la compu. nv 0..2 */
function compu(s,i,nv,m){const p=s.P[i],o=enemigo(s,p);if(!o||s.fase!=='pelea')return 0;m=m||{};if((m.q|0)>0){m.q--;return m.b|0}
  const r=Math.random(),dx=o.x-p.x,q=Math.abs(dx),h=dx>0?D:L,a=dx>0?L:D,sube=o.y-p.y>40,at=o.e==='a'&&q<90;const pon=(b,n)=>{m.b=b;m.q=n;return b};
  if(p.e==='a'&&p.nh>0&&'p1 p2 k1'.includes(p.g)&&r<[.35,.72,.95][nv])return pon(p.c===2&&Math.random()<.4?K:P,1),(p.pa&(P|K))?0:m.b;
  if(p.pa&(P|K|S|V1|V2|U))return 0;
  if(at&&r<[.16,.45,.78][nv])return pon(B,14+(Math.random()*12|0));
  for(const b of s.T)if(b.p!==i&&b.k!=='cae'&&Math.abs(b.x-p.x)<70&&r<[.1,.3,.6][nv])return Math.random()<.5?pon(U,2):pon(B,16);
  if(p.m>=100&&q<(H[p.id].U.grito||170)&&o.e!=='p'&&r<[.03,.08,.2][nv])return pon(S,2);
  if(p.m>=25&&q>70&&q<230&&r<[.01,.03,.05][nv])return pon(V1,2);if(p.m>=25&&q<100&&r<[.008,.02,.04][nv])return pon(V2,2);
  if((o.e==='g'||o.e==='b')&&q<40&&r<[.05,.2,.45][nv])return pon(P|K,2);
  if(q<50&&!sube){if(r<[.07,.16,.3][nv])return pon(P,1);if(r<[.1,.22,.42][nv])return pon(K,1);if(r<.5)return pon(0,4+(nv?2:9));return pon(a,8)}
  if(sube&&q<80&&r<.12)return pon(U|h,4);if(r<.012*(nv+1))return pon(U|h,4);if(p.y>10&&q<60&&r<.2)return pon(Math.random()<.5?P:K,1);
  return r<[.55,.8,.94][nv]?pon(h,6):pon(0,6+(2-nv)*5)}
const X={L,D,U,B,P,K,S,V1,V2,FUERA,IDS,H,COMUN,M,TIRO,PLAT,nuevo,paso,copia,huella,compu,vivo};
if(typeof module!=='undefined')module.exports=X;else R.Motor=X;
})(typeof window!=='undefined'?window:globalThis);
