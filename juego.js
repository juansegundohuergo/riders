(function(){'use strict';
const $=i=>document.getElementById(i),M=Motor,V=Vista,S=V.Son,IDS=['juanse','agus','nacho','benja','alfre','mateo'],N=k=>V.RID[k].n,ESC=['grupo','chapa','cala','miami','micro','brasil','origen'];
const lee=(k,d)=>{try{return localStorage.getItem('rp-'+k)||d}catch(e){return d}},graba=(k,v)=>{try{localStorage.setItem('rp-'+k,v)}catch(e){}};
const E=(t,a,...h)=>{const e=document.createElement(t);for(const k in a||{})if(k==='on')e.onclick=a[k];else if(k==='c')e.style.setProperty('--c',a[k]);else e.setAttribute(k,a[k]);for(const x of h)if(x!=null)e.append(x);return e};
const cara=k=>E('img',{src:'img/'+k+'_cara.webp',alt:'',c:V.RID[k].c});
let yo=lee('yo',''),luch=lee('luch',yo||'agus'),bd=null,UID='';try{UID=sessionStorage.getItem('rp-uid')||''}catch(e){}if(!UID){UID='u'+Math.random().toString(36).slice(2,10);try{sessionStorage.setItem('rp-uid',UID)}catch(e){}}
/* — avisos y pantallas — */
let avT=0;const aviso=(s,d)=>{$('av').textContent=s;$('av').hidden=false;clearTimeout(avT);avT=setTimeout(()=>$('av').hidden=true,d||2600)};
const PAN=['inicio','pcod','sala','pprac','ptab','pay'];let pan='',atras='inicio';
function ver(p){if(p!=='fin')$('fin').hidden=true;if(p!=='pay'&&p!=='ptab')atras=p;pan=p;for(const k of PAN)$(k).hidden=k!==p;if(p)$(p).scrollTop=0}
document.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>ver(atras==='pcod'||atras==='pprac'?'inicio':atras));
function caras(id,val,al){const c=$(id);c.textContent='';for(const k of IDS)c.append(E('button',{c:V.RID[k].c,'aria-pressed':k===val,'aria-label':N(k),on:()=>{S.despierta();S.fx('pina');al(k)}},cara(k),E('span',{},N(k))))}
const TX={j:'Piña',J:'Piña',t:'→Piña',u:'↑Piña',d:'↓Piña',n:'Piña',f:'→Piña',b:'←Piña',a:'↑Piña',v:'↓Piña',1:'Poder',2:'→Poder',3:'↑Poder',4:'↓Poder',g:'Agarre ↓'};
const receta=r=>{const o=[];let a=0;for(const k of r){if('nfbav'.includes(k)&&!a){o.push('Salto');a=1}o.push(TX[k])}return o.join('  ')};
function ficha(id,k){const h=M.H[k],d=$(id);d.textContent='';for(const[a,b]of[['Remate',h.x.n],['Poder',h.s1.n],['Poder al costado',h.s2.n],['Poder arriba',h.s3.n],['Poder abajo',h.s4.n],['Súper (manija llena)',h.U.n.join(' ')]]){d.append(E('dt',{},a),E('dd',{},b))}for(const[r,n]of h.ru)d.append(E('dt',{style:'color:var(--amb)'},n),E('dd',{},receta(r)))}
const seg=(id,at,v,des)=>$(id).querySelectorAll('button').forEach(b=>{b.setAttribute('aria-pressed',b.dataset[at]===String(v));b.disabled=!!des});
/* — inicio — */
function inicio(){caras('quien',yo,k=>{yo=k;luch=k;graba('yo',k);graba('luch',k);inicio()});$('quien').classList.toggle('no',!!yo);$('qt').textContent=yo?'Sos '+N(yo):'¿Quién sos?';const sr=!window.FIREBASE;$('sinred').hidden=!sr;$('sinred').textContent='Sin conexión con la base. La práctica anda igual.';$('crear').disabled=$('codigo').disabled=$('tabla').disabled=sr;$('practica').classList.toggle('a',sr)}
const pide=()=>{if(yo)return true;aviso('Primero elegí quién sos');return false};
$('practica').onclick=()=>{if(pide()){practica();ver('pprac')}};$('ayuda').onclick=()=>{ayuda(luch);ver('pay')};$('tabla').onclick=()=>{tabla();ver('ptab')};
$('codigo').onclick=()=>{if(pide()){ver('pcod');$('icod').focus()}};$('entrar').onclick=()=>{const c=$('icod').value.toUpperCase().replace(/[^A-Z]/g,'');if(c.length===5)entrarSala(c);else aviso('Son cinco letras')};$('icod').onkeydown=e=>{if(e.key==='Enter')$('entrar').click()};
function ayuda(k){caras('aluch',k,ayuda);ficha('afic',k)}
/* — práctica — */
const pr={m:'duelo',r:'nacho',n:+lee('niv','1'),e:'chapa',l:+lee('llano','0')};
const TIP=['Isla flotante: ganás sacándolo del escenario. Cuanto más daño, más vuela.','Escenario plano: nadie se cae. Hay paredes, y ganás dejándolo sin vida.'];
function practica(){seg('pmodo','m',pr.m);seg('ptipo','l',pr.l);$('ptex').textContent=TIP[pr.l];seg('pniv','n',pr.n);caras('pyo',luch,k=>{luch=k;graba('luch',k);practica()});ficha('pfic',luch);$('prr').hidden=pr.m!=='duelo';caras('priv',pr.r,k=>{pr.r=k;practica()});nomEsc('penom',pr.e)}
const nomEsc=(id,k)=>{$(id).textContent='';$(id).append(ESCENAS[k].n,E('div',{class:'sm'},ESCENAS[k].s))};const gira=(k,d)=>ESC[(ESC.indexOf(k)+d+ESC.length)%ESC.length];
$('pmodo').onclick=e=>{const m=e.target.dataset.m;if(m){pr.m=m;practica()}};$('ptipo').onclick=e=>{const l=e.target.dataset.l;if(l){pr.l=+l;graba('llano',l);practica()}};$('pniv').onclick=e=>{const n=e.target.dataset.n;if(n){pr.n=+n;graba('niv',n);practica()}};$('pesc').onclick=e=>{const d=e.target.dataset.d;if(d){pr.e=gira(pr.e,+d);practica()}};
$('pya').onclick=()=>{const jug=[{u:UID,p:yo,id:luch}];if(pr.m==='duelo')jug.push({u:'b1',p:pr.r,id:pr.r,bot:1,nv:pr.n});else IDS.filter(k=>k!==luch).forEach((k,i)=>jug.push({u:'b'+i,p:k,id:k,bot:1,nv:pr.n}));empieza({id:'p',munieco:pr.m==='duelo'&&pr.n<0,plano:pr.l,modo:pr.m,esc:pr.e,semilla:Math.random()*1e9|0,h:UID,jug},null)};
/* — mandos: se leen de los dedos que hay en la pantalla en cada momento, así nada queda trabado — */
const Mando={k:0,tec:0,lat:0,palo:null,rol:new Map(),bot:[],px:0,py:0,
 lugar(){const W=innerWidth,H=innerHeight,P=H>W*1.05,cs=getComputedStyle(document.documentElement);const sb=parseFloat(getComputedStyle($('jajas')).bottom)-16||0;const by=H-sb;this.base=P?[W*.24,by-118]:[Math.max(100,W*.12),by-94];const e=P?Math.min(1,W/390):.92,rx=W-(P?0:14);
  this.bot=P?[['bP',M.P,rx-130*e,by-76,84*e],['bJ',M.J,rx-44*e,by-100,80*e],['bS',M.S,rx-122*e,by-168,72*e],['bK',M.K,rx-40*e,by-188,72*e],['bE',M.E,rx-46*e,by-28,60*e],['bU',M.Z,rx-198*e,by-226,88*e]]:[['bP',M.P,rx-150,by-62,82],['bJ',M.J,rx-54,by-76,82],['bS',M.S,rx-132,by-152,72],['bK',M.K,rx-46,by-166,72],['bE',M.E,rx-232,by-44,62],['bU',M.Z,rx-226,by-132,84]];for(const[i,,x,y,d]of this.bot){const s=$(i).style;s.left=x+'px';s.top=y+'px';s.width=s.height=d+'px'}this.pinta()},
 pinta(){const p=$('palo').style,o=this.palo||{x:this.base[0],y:this.base[1]};p.left=o.x+'px';p.top=o.y+'px';p.opacity=this.palo?1:.6;$('bola').style.transform='translate('+this.px+'px,'+this.py+'px)'},
 toques(l){let k=0,palo=null;const vis=new Set();for(const t of l){vis.add(t.identifier);let r=this.rol.get(t.identifier);const x=t.clientX,y=t.clientY;if(!r){let b=this.cerca(x,y);r=b?{b}:x<innerWidth*.5?{p:1,x:Math.max(74,x),y:Math.min(innerHeight-74,y)}:{b:this.cerca(x,y,1)};this.rol.set(t.identifier,r)}
   if(r.p){palo=r;let dx=x-r.x,dy=y-r.y;const d=Math.hypot(dx,dy);if(d>62){r.x+=dx*(1-62/d)*.6;r.y+=dy*(1-62/d)*.6}const c=Math.min(1,46/(d||1));this.px=dx*c;this.py=dy*c;if(d>15){const a=Math.abs(dx),b=Math.abs(dy);if(a>b*.5)k|=dx>0?M.D:M.L;if(b>a*.62&&b>19)k|=dy<0?M.U:M.B}}
   else{const b=this.cerca(x,y)||(r.b&&Math.hypot(x-r.b[2],y-r.b[3])<r.b[4]*1.1?r.b:null);if(b){r.b=b;k|=b[1]}}}
  for(const i of this.rol.keys())if(!vis.has(i))this.rol.delete(i);this.palo=palo;if(!palo)this.px=this.py=0;this.lat|=k&~this.k;this.k=k;this.pinta();for(const b of this.bot)$(b[0]).classList.toggle('on',!!(k&b[1]))},
 cerca(x,y,z){let m=null,q=1e9;for(const b of this.bot){if(b[0]==='bU'&&$('bU').hidden)continue;const d=Math.hypot(x-b[2],y-b[3])/(b[4]/2);if(d<q){q=d;m=b}}return q<(z?2.4:1.28)?m:null},
 bits(){const b=(this.k|this.tec|this.lat)&~((this.k|this.tec)&M.P&&0);this.lat=0;return b},suelta(){this.k=this.tec=this.lat=0;this.rol.clear();this.palo=null;this.px=this.py=0;if(this.base)this.pinta()}};
{const m=$('mandos'),h=e=>{e.preventDefault();S.despierta();Mando.toques(e.touches)};for(const n of['touchstart','touchmove','touchend','touchcancel'])m.addEventListener(n,h,{passive:false});
 let ra=0;const mm=e=>{if(e.pointerType!=='mouse')return;if(e.type==='pointerdown')ra=1;if(e.type==='pointerup'||e.type==='pointerleave')ra=0;Mando.toques(ra?[{identifier:-1,clientX:e.clientX,clientY:e.clientY}]:[])};for(const n of['pointerdown','pointermove','pointerup','pointerleave'])m.addEventListener(n,mm);
 const T={ArrowLeft:M.L,KeyA:M.L,ArrowRight:M.D,KeyD:M.D,ArrowUp:M.U,KeyW:M.U,ArrowDown:M.B,KeyS:M.B,KeyJ:M.P,KeyZ:M.P,KeyK:M.K,KeyX:M.K,KeyL:M.S,KeyC:M.S,Space:M.J,KeyI:M.E,ShiftLeft:M.E,KeyO:M.Z,KeyQ:M.Z},ab=new Set();
 const calc=()=>{let k=0;for(const c of ab)k|=T[c];Mando.lat|=k&~Mando.tec;Mando.tec=k};addEventListener('keydown',e=>{if(!J||!T[e.code]||e.target.tagName==='INPUT')return;e.preventDefault();S.despierta();if(!e.repeat){ab.add(e.code);calc()}});addEventListener('keyup',e=>{if(ab.delete(e.code))calc()});
 let hid=0;const su=()=>{ab.clear();Mando.suelta()};addEventListener('blur',su);document.addEventListener('visibilitychange',()=>{su();if(document.hidden){hid=performance.now();S.calla()}else{if(IN&&IN.f==='va')IN.t0+=performance.now()-hid;S.sigue()}});addEventListener('resize',()=>{if(J)Mando.lugar()});document.addEventListener('gesturestart',e=>e.preventDefault())}
/* — la pelea — */
let LI=null;function listado(p,i){LI=null;$('lista').hidden=!p.munieco||i<0;if(p.munieco&&i>=0){LI={ru:M.H[p.jug[i].id].ru,n:0,on:-1,w:0};pintaRuta()}}
function pintaRuta(){const[r,n]=LI.ru[LI.n],l=$('lista'),d=l.lastChild;l.classList.remove('ok');l.querySelector('b').textContent=n;d.textContent='';LI.sp=[];let a=0;for(const k of r){if('nfbav'.includes(k)&&!a){d.append(E('span',{class:'sa'},'Salto'));a=1}const x=E('span',{},TX[k]);LI.sp.push(x);d.append(x)}LI.on=-1}
function sigueLista(s){if(!LI||LI.w)return;const p=s.P[J.i],z=p.rv>=0?s.P[p.rv]:null,r=LI.ru[LI.n][0];let n=0;if(z&&(z.st>0||z.sl>0||z.e==='ad'))for(let k=Math.min(r.length,p.rt.length);k>0;k--)if(p.rt.endsWith(r.slice(0,k))){n=k;break}if(n!==LI.on){LI.on=n;LI.sp.forEach((x,i)=>x.classList.toggle('on',i<n))}}
const hecho=n=>{if(!LI)return;const q=LI.ru.findIndex(x=>x[1]===n);if(q!==LI.n||LI.w)return;const L0=LI;LI.sp.forEach(x=>x.classList.add('on'));$('lista').classList.add('ok');LI.w=1;setTimeout(()=>{if(LI===L0){LI.w=0;LI.n=(LI.n+1)%LI.ru.length;pintaRuta()}},1900)};
$('lista').onclick=e=>{const d=e.target.dataset.d;if(d&&LI){LI.w=0;LI.n=(LI.n+ +d+LI.ru.length)%LI.ru.length;pintaRuta()}};
let J=null,ult=0;
function empieza(p,red){termina(1);S.despierta();const i=p.jug.findIndex(j=>j.u===UID&&!j.bot),host=p.h===UID,E0=ESCENAS[p.esc],W=p.modo==='duelo'?480:Math.max(700,Math.min(760,E0.W));
  const nom=p.jug.map((j,k)=>{const n=N(j.p||j.id);return j.bot?(red?n+' (compu)':n):n});
  const ses=new Red.Sesion({modo:p.modo,W,semilla:p.semilla,jug:p.jug,yo:i,host,munieco:p.munieco,plano:p.plano?1:0,al:(e,s)=>{V.evento(e,s,i);if(e[0]==='ruta'&&e[1]===i)hecho(e[2])}});
  J={p,ses,i,host,red,nom,ac:0,c:0,t0:performance.now(),fin:0,mesa:null,esp:'',mudo:0};if(red)J.mesa=new Red.Mesa(bd,'salas/'+red.cod,p.id,UID,p.h,ses,red.otros);
  ses.arranco=!red;V.reinicia();ver('');$('fin').hidden=true;$('juego').hidden=false;$('mandos').hidden=i<0;$('jajas').hidden=i>=0;$('salir').textContent=i<0?'Dejar de mirar':'Salir';listado(p,i);Mando.suelta();if(i>=0)Mando.lugar();S.pone('pelea',1)}
function termina(otra){if(!J)return;if(J.mesa)J.mesa.cierra();J=null;$('juego').hidden=true;Mando.suelta();if(!otra)S.pone('menu')}
const pSon=()=>{$('mudo').textContent=S.on?'Sonido':'Mudo';$('msico').textContent=S.on?'Apagar el sonido':'Prender el sonido'};$('mudo').onclick=$('msico').onclick=()=>{S.mudo(S.on);pSon()};pSon();
let conf=0;$('salir').onclick=()=>{if(J&&J.i>=0&&J.red&&!J.fin&&performance.now()-conf>2500){conf=performance.now();aviso('Si salís, perdés la pelea. Tocá de nuevo para irte.');return}if(J&&J.red&&J.i>=0){const c=J.red.cod;termina();if(sala){miJunta({x:1});pintaSala()}ver('sala')}else{const r=J&&J.red;if(r)vistas.add(J.p.id);termina();ver(r?'sala':'pprac');if(r)pintaSala()}};
function cuadro(t){requestAnimationFrame(cuadro);let dt=Math.min(.25,(t-ult)/1000||0);ult=t;if(IN){if(IN.f==='tapa'){V.tapa();return}const m=S.pista==='intro'?S.a:null,own=(performance.now()-IN.t0)/1000;let q=own;if(m&&S.on&&!m.paused&&m.currentTime>0&&Math.abs(m.currentTime-own)<4){IN.t0+=(own-m.currentTime)*1000*(Math.abs(own-m.currentTime)>.25?1:.06);q=(performance.now()-IN.t0)/1000}if(V.intro(q))finIntro();return}if(!J){if(V.g)V.fondo(sala&&pan==='sala'?sala.esc||'grupo':'grupo');return}
  const s=J.ses,ah=performance.now();J.c++;
  if(!s.arranco&&J.host){const fal=[];for(const e of s.enl.values())if(e.i>=0&&!e.vino&&!s.tomado[e.i])fal.push(e);if(!fal.length)s.arranco=true;else if(ah-J.t0>16000){for(const e of fal)s.toma(e.i);s.arranco=true}J.esp='Esperando a '+fal.map(e=>J.nom[e.i]).join(', ')}
  if(s.arranco){if(!J.ya){J.ya=ah}J.esp='';const len=!J.red&&V.lento?.4:1;J.ac+=dt/(Red.MS/1000)*s.ritmo()*len;let n=0,tope=6;if(s.mira){const falta=s.minConf()-3-s.cur;if(falta>30){J.ac=Math.min(falta,240);tope=240;s.callado=true}else s.callado=false}
    const b=J.ac>=1&&J.i>=0?Mando.bits():0;while(J.ac>=1&&n++<tope){J.ac--;if(!s.tick(n>1?b&~0:b)){J.ac=0;break}}if(J.ac>30)J.ac=0;if(s.mira&&tope>6&&n>200)V.reinicia();
    if(s.frenada>25&&!s.fin){let q='';if(J.host){for(const e of s.enl.values())if(e.i>=0&&s.conf(e.i)<=s.minConf()+2)q=J.nom[e.i]}J.esp='Se cortó con '+(q||(J.host?'alguien':quienes(J.p.h)))+'…'}}
  else if(!J.host)J.esp='Conectando…';
  if(J.mesa){J.mesa.pulso(J.c);
    if(J.host){for(const e of s.enl.values())if(e.i>=0&&!s.tomado[e.i]&&s.arranco&&!s.fin&&(ah-e.ult>9000||(sala&&sala.gente&&!sala.gente[e.u]&&ah-e.ult>2500)||(sala&&sala.gente&&sala.gente[e.u]&&sala.gente[e.u].x)))s.toma(e.i)}
    else if(!s.fin){const e=s.enl.get(J.p.h);if(ah-Math.max(e.ult,J.t0)>(s.arranco?11000:24000)||(sala&&sala.gente&&!sala.gente[J.p.h]&&ah-e.ult>2500)){const qn=J.p.jug.find(x=>x.u===J.p.h);vistas.add(J.p.id);termina();aviso('Se cortó: se fue '+(qn?N(qn.p):'el que armó la sala')+'. No cuenta.',4000);ver('sala');pintaSala();return}}}
  const w=J.i>=0?s.s.P[J.i]:null;if(w&&J.c%4===0)$('bU').hidden=w.m<100||w.e==='mu';
  if(w&&s.s.modo==='todos'&&w.e==='mu'&&!J.afuera){J.afuera=1;$('mandos').hidden=true;if(J.red)$('jajas').hidden=false}
  sigueLista(s.s);V.dibuja(s.s,{esc:J.p.esc,yo:J.i,nom:J.nom,mira:J.i<0,aviso:J.esp,ms:J.mesa&&s.arranco?J.mesa.ms():undefined,top:insT},dt);
  if(s.fin&&!J.fin){J.fin=ah;if(J.host&&J.red)resultado(J,s.fin)}
  if(J.fin&&ah-J.fin>2600&&$('fin').hidden)muestraFin()}
let insT=0;const quienes=u=>{const g=sala&&sala.gente&&sala.gente[u];if(g)return N(g.p);const j=J&&J.p.jug.find(x=>x.u===u);return j?N(j.p||j.id):'el que hospedaba'};
function muestraFin(){const s=J.ses.fin,g=s.gan,w=g>=0?s.P[g]:null;$('fin').hidden=false;$('mandos').hidden=true;$('jajas').hidden=!J.red;$('ftit').textContent='';if(w)$('ftit').append('GANÓ ',E('b',{},(J.p.jug[g].p?N(J.p.jug[g].p):N(w.id)).toUpperCase()));else $('ftit').append('EMPATE');
  let sub='';if(w){sub=w.vi+(w.vi===1?' vida':' vidas')+' de sobra, '+(J.p.plano?Math.max(1,Math.ceil(100*(1-w.pc/M.mp(s).vida)))+' de vida':Math.round(w.pc)+'% de daño')+(w.vi===1&&w.pc>(J.p.plano?95:110)?'. De milagro.':w.vi===3?'. Ni lo despeinaron.':'')}if(J.p.tor)sub+=(sub?' ':'')+(J.p.fase||'');$('fsub').textContent=sub;
  $('fin').style.paddingBottom=J.red?'calc(96px + var(--sb))':'';const lid=!J.red||soyLider();$('fotra').hidden=!lid;$('fotra').textContent=!J.red?'Revancha':J.p.tor?'Seguir el torneo':'Otra pelea';$('fvol').textContent=J.red?'Volver a la sala':'Cambiar'}
$('fotra').onclick=()=>{if(!J)return;if(!J.red){const p=Object.assign({},J.p,{semilla:Math.random()*1e9|0});empieza(p,null)}else{vistas.add(J.p.id);termina();ver('sala');pintaSala();if(sala.modo!=='torneo')arranca()}};
$('fvol').onclick=()=>{const r=J&&J.red;if(r)vistas.add(J.p.id);termina();ver(r?'sala':'pprac');if(r)pintaSala();else practica()};
/* — sala — */
let sala=null,cod='',desu=[],vistas=new Set(),jaV={};
const ALF='ABCDEFGHJKLMNPRSTUVXYZ',nuevoCod=()=>{const a=crypto.getRandomValues(new Uint32Array(5));return[...a].map(x=>ALF[x%ALF.length]).join('')};
function conecta(){if(bd)return true;if(!window.FIREBASE)return false;try{bd=BD.conectar(window.FIREBASE);return true}catch(e){aviso('No pude conectar con la base');return false}}
$('crear').onclick=async()=>{if(!pide()||!conecta())return;S.despierta();$('crear').disabled=true;const c=nuevoCod();try{await espera(bd.pone('salas/'+c+'/meta',{modo:'duelo',esc:ESC[Math.random()*6|0],compu:0,t:Math.round(bd.hora())}));await entrarSala(c,1)}catch(e){aviso('La base no contesta. Probá de nuevo.')}$('crear').disabled=false};
const espera=p=>Promise.race([p,new Promise((s,n)=>setTimeout(()=>n(new Error('t')),9000))]);
async function entrarSala(c,nueva){if(!conecta())return;S.despierta();let m=null;try{m=await bd.una('salas/'+c+'/meta')}catch(e){aviso('La base no contesta. Fijate la señal.');return}if(!m){aviso('No existe la sala '+c);if(pan==='')ver('inicio');return}
  dejaSala();cod=c;sala={gente:null,modo:'duelo',esc:'grupo'};vistas=new Set();const b='salas/'+c;await bd.presencia(b+'/gente/'+UID,{p:yo,f:luch,t:Math.round(bd.hora()),o:Math.round(bd.hora())}).catch(()=>{});
  try{history.replaceState(null,'','?s='+c)}catch(e){}
  desu=[bd.ver(b+'/meta',v=>{if(v&&sala){Object.assign(sala,{modo:'duelo',compu:0},v);pintaSala()}}),bd.ver(b+'/gente',v=>{if(sala){sala.gente=v||{};pintaSala()}}),bd.ver(b+'/tor',v=>{if(sala){sala.tor=v;pintaSala()}}),bd.ver(b+'/partida',v=>{if(sala){sala.partida=v;partida()}}),
   bd.ver(b+'/ja',v=>{for(const u in v||{}){const j=v[u];if(jaV[u]!==j.n){const nu=jaV[u]!==undefined||bd.hora()-j.t<4000;jaV[u]=j.n;if(nu&&u!==UID)vuela(j.p,j.x)}}})];
  $('scod').textContent=c;ver('sala')}
function dejaSala(){for(const f of desu)f();desu=[];if(cod&&bd)bd.ausente('salas/'+cod+'/gente/'+UID).catch(()=>{});cod='';sala=null;jaV={}}
$('sirse').onclick=()=>{dejaSala();try{history.replaceState(null,'',location.pathname)}catch(e){}inicio();ver('inicio')};
const miJunta=v=>bd.presente('salas/'+cod+'/gente/'+UID,v),meta=v=>bd.junta('salas/'+cod+'/meta',v);
const lista=()=>sala&&sala.gente?Object.entries(sala.gente).filter(([,g])=>g&&g.p).map(([u,g])=>Object.assign({u},g)).sort((a,b)=>a.o-b.o||(a.u<b.u?-1:1)):[];
const lider=()=>{let m=null;for(const g of lista())if(!m||g.t<m.t||(g.t===m.t&&g.u<m.u))m=g;return m},soyLider=()=>{const l=lider();return!!l&&l.u===UID};
const EXP={duelo:'Ganador queda: el que pierde va al fondo de la fila y el resto mira.',todos:'Hasta seis a la vez, tres vidas cada uno, con plataformas.',torneo:'Llave al mejor de tres. Mientras pelean dos, los demás miran y tiran jajas.'};
function pintaSala(){if(!sala||!sala.gente)return;const L=lista(),lid=lider(),so=soyLider(),m=sala.modo,tor=m==='torneo'&&sala.tor;seg('stipo','l',sala.plano?1:0,!so);$('stex').textContent=TIP[sala.plano?1:0];const act=L.filter(g=>!g.m);seg('smodo','m',m,!so);seg('scompu','c',sala.compu?1:0,!so);$('scompu').hidden=m==='duelo'&&act.length>1||!!tor;$('sexp').textContent=EXP[m];nomEsc('senom',sala.esc);$('sesc').querySelectorAll('button').forEach(b=>b.style.visibility=so?'':'hidden');
  const u=$('gente');u.textContent='';let k=0;const viva=sala.partida&&sala.partida.viva;for(const g of L){let e='',c='';if(g.m)e='Mira';else if(m==='torneo'){const q=tor?proximo(tor):-1;e=!tor?'Anotado':q>=0&&[0,1].some(l=>{const x=quien(tor,q,l);return x&&x.u===g.u})?'Pelea':'Mira';c=e==='Pelea'?'k':''}else{const j=k++;if(m==='duelo')e=j<2?'Pelea':'Fila '+(j-1);else e=j<6?'Pelea':'Mira';c=e==='Pelea'?'k':''}u.append(E('li',{},cara(g.p),E('div',{},N(g.p)+(g.u===UID?' (vos)':''),E('small',{},'con '+N(g.f)+(lid&&g.u===lid.u?', arma la sala':''))),E('em',{class:c},e)))}
  if(m==='duelo'&&act.length===1&&sala.compu)u.append(E('li',{},cara(rivalCompu(act[0].f)),E('div',{},N(rivalCompu(act[0].f)),E('small',{},'la compu')),E('em',{class:'k'},'Pelea')));
  $('llave').hidden=!tor;if(tor)pintaLlave(tor);
  caras('sluch',yoG()?yoG().f:luch,x=>{luch=x;graba('luch',x);miJunta({f:x})});ficha('sfic',yoG()?yoG().f:luch);const mg=yoG();$('smira').textContent=mg&&mg.m?'Quiero pelear':'Solo miro';
  const a=$('arranca');let t='¡A las piñas!',ok=so;if(viva&&!vistas.has(sala.partida.id)){t='Ver la pelea';ok=true}else if(!so){t='Arranca '+(lid?N(lid.p):'…');}else if(m==='duelo'&&act.length<2&&!sala.compu){t='Falta uno';ok=false}else if(m==='todos'&&act.length<2&&!sala.compu){t='Faltan jugadores';ok=false}else if(m==='torneo'){if(!tor){const n=sala.compu?6:act.length;t=n<3?'Hacen falta tres':'Sortear la llave';ok=n>=3}else{const q=proximo(tor);t=q<0?'Armar otro torneo':'Que peleen '+tn(tor,q,0)+' y '+tn(tor,q,1)}}a.textContent=t;a.disabled=!ok;a.style.fontSize=t.length>22?'25px':''}
const yoG=()=>sala&&sala.gente&&sala.gente[UID],rivalCompu=f=>IDS[(IDS.indexOf(f)+1)%6];
$('smodo').onclick=e=>{const m=e.target.dataset.m;if(m&&soyLider())meta({modo:m})};$('stipo').onclick=e=>{const l=e.target.dataset.l;if(l&&soyLider())meta({plano:+l})};$('scompu').onclick=e=>{const c=e.target.dataset.c;if(c&&soyLider())meta({compu:+c})};$('sesc').onclick=e=>{const d=e.target.dataset.d;if(d&&soyLider())meta({esc:gira(sala.esc,+d)})};
$('smira').onclick=()=>{const g=yoG();if(g)miJunta(g.m?{m:null,o:Math.round(bd.hora())}:{m:1})};
$('invitar').onclick=async()=>{const u=location.origin+location.pathname+'?s='+cod,t='Se pica en Riders: A las piñas. Entrá a la sala '+cod;if(navigator.share)try{await navigator.share({text:t,url:u});return}catch(e){if(e&&e.name==='AbortError')return}open('https://wa.me/?text='+encodeURIComponent(t+'\n'+u),'_blank','noopener')};
$('arranca').onclick=()=>{S.despierta();const p=sala&&sala.partida;if(p&&p.viva&&!vistas.has(p.id)){vistas.delete(p.id);partida(1);return}arranca()};
function arranca(){if(!soyLider())return;const act=lista().filter(g=>!g.m),bot=k=>({u:'bot-'+k,p:k,id:k,bot:1,nv:1}),pj=g=>({u:g.u,p:g.p,id:g.f}),m=sala.modo;let jug=[],ex={};
  if(m==='duelo'){jug=act.slice(0,2).map(pj);if(jug.length===1&&sala.compu)jug.push(bot(rivalCompu(jug[0].id)))}
  else if(m==='todos'){jug=act.slice(0,6).map(pj);if(sala.compu)for(const k of IDS)if(jug.length<6&&!jug.some(j=>j.p===k))jug.push(bot(k))}
  else{let t=sala.tor;if(!t||proximo(t)<0){sortea(act,bot);return}const q=proximo(t),a=quien(t,q,0),b=quien(t,q,1);jug=[a,b].map(e=>{if(e.bot)return Object.assign({},e);const g=sala.gente[e.u];return g?pj(Object.assign({u:e.u},g)):null});if(!jug[0]||!jug[1]){const g=jug[0]?0:1;bd.pone('salas/'+cod+'/tor/m/'+q+'/g',g);aviso((e=>N(e.p))(g?a:b)+' no está: pasa '+N((g?b:a).p));return}ex={tor:1,q,fase:nomFase(t,q)}}
  if(jug.length<2)return;bd.saca('salas/'+cod+'/rl');bd.saca('salas/'+cod+'/sen');const hs=jug.find(j=>!j.bot),h=jug.some(j=>j.u===UID)?UID:hs?hs.u:UID;bd.pone('salas/'+cod+'/partida',Object.assign({id:'m'+Date.now().toString(36)+(Math.random()*1e4|0),modo:m==='todos'?'todos':'duelo',plano:sala.plano?1:0,esc:sala.esc,semilla:Math.random()*1e9|0,h,jug,viva:true,t:Math.round(bd.hora())},ex));if(m!=='torneo'){}meta({esc:gira(sala.esc,1)})}
function partida(fz){const p=sala.partida;pintaSala();if(!p||!p.viva||(vistas.has(p.id)&&!fz))return;if(J&&J.red&&J.p.id===p.id)return;if(!sala.gente[UID])return setTimeout(()=>sala&&partida(fz),300);if(bd.hora()-p.t>900000)return;if(yoG().x)miJunta({x:null});if(p.h===UID&&J&&J.p.id===p.id)return;
  if(p.h===UID&&bd.hora()-p.t>20000){return}empieza(p,{cod,otros:Object.keys(sala.gente).filter(u=>u!==UID)})}
/* — torneo — */
const LL={3:[[0,1],[2,'0']],4:[[0,1],[2,3],['0','1']],5:[[0,1],[2,'0'],[3,4],['1','2']],6:[[0,1],[2,3],[4,'0'],[5,'1'],['2','3']]};
function sortea(act,bot){const j=act.slice(0,6).map(g=>({u:g.u,p:g.p}));if(sala.compu)for(const k of IDS)if(j.length<6&&!j.some(x=>x.p===k))j.push(bot(k));for(let i=j.length-1;i>0;i--){const q=Math.random()*(i+1)|0;[j[i],j[q]]=[j[q],j[i]]}if(j.length<3)return;bd.pone('salas/'+cod+'/tor',{j,m:LL[j.length].map(()=>({g:-1}))})}
const quien=(t,q,l)=>{const r=LL[t.j.length][q][l];if(typeof r==='number')return t.j[r];const g=t.m[+r].g;return g<0?null:quien(t,+r,g)};const tn=(t,q,l)=>{const e=quien(t,q,l);return e?N(e.p):'?'},proximo=t=>t.m.findIndex(m=>m.g<0),nomFase=(t,q)=>{const n=t.m.length;return q===n-1?'Final':q>=n-3&&n>2?'Semi':'Cuartos'};
function pintaLlave(t){const u=$('llave'),pq=proximo(t);u.textContent='';t.m.forEach((m,q)=>{const c=l=>m.g<0?'':m.g===l?'gn':'pr';u.append(E('li',{class:q===pq?'ya':''},E('small',{},t.m.length===2&&q===0?'Previa':nomFase(t,q)),E('span',{class:c(0)},tn(t,q,0)),E('i',{},'vs'),E('span',{class:c(1)},tn(t,q,1))))});if(pq<0){const n=t.m.length-1;u.prepend(E('li',{class:'ya',style:'grid-template-columns:1fr'},E('b',{class:'gn c',style:'font-weight:400;font-size:32px'},'Campeón: '+tn(t,n,t.m[n].g))))}}
/* — resultados y tabla — */
function resultado(j,s){const b='salas/'+j.red.cod,p=j.p,g=s.gan;bd.junta(b+'/partida',{viva:false,g});const bots=p.jug.some(x=>x.bot),sal=s.P.some(q=>q.sal),ps=p.jug.map(x=>x.p);
  if(p.tor&&g>=0){bd.pone(b+'/tor/m/'+p.q+'/g',g);const t=sala&&sala.tor;if(t&&p.q===t.m.length-1&&!t.j.some(x=>x.bot))suma(ps[g],{t:1,pt:10})}
  if(p.modo==='duelo'&&g>=0&&!p.tor&&!bots){const per=p.jug[1-g].u,hay=lista().filter(x=>!x.m).length>2;if(hay)bd.junta(b+'/gente/'+per,{o:Math.round(bd.hora())})}
  if(bots||sal||g<0||new Set(ps).size!==ps.length)return;if(p.modo==='duelo'){const[a,c]=[ps[g],ps[1-g]];suma(a,{j:1,g:1,pt:3});suma(c,{j:1});const k=[a,c].sort().join('_');bd.cambia('mano/'+k,v=>{v=v||{};v[a]=(v[a]||0)+1;v[c]=v[c]||0;return v}).catch(()=>{})}else ps.forEach((x,i)=>suma(x,i===g?{j:1,tt:1,pt:4}:{j:1}))}
const suma=(p,d)=>bd.cambia('tabla/'+p,v=>{v=v||{};for(const k of['j','g','tt','t','pt'])v[k]=(v[k]||0)+(d[k]||0);return v}).catch(()=>{});
async function tabla(){const c=$('tcont');c.textContent='Buscando…';$('hijos').textContent='';$('thij').hidden=true;if(!conecta())return;try{const[t,m]=await Promise.all([bd.una('tabla'),bd.una('mano')]);c.textContent='';const f=IDS.map(k=>Object.assign({k,j:0,g:0,tt:0,t:0,pt:0},(t||{})[k])).sort((a,b)=>b.pt-a.pt||b.g-a.g||a.j-b.j);const tb=E('table',{},E('tr',{},...['','Jugó','1v1','Todos','Copas','Pts'].map(x=>E('th',{},x))));for(const r of f)tb.append(E('tr',{},E('td',{},cara(r.k),N(r.k)),...[r.j,r.g,r.tt,r.t].map(x=>E('td',{},''+x)),E('td',{class:'pt'},''+r.pt)));c.append(tb);
   const h=[];for(const k in m||{}){const[a,b]=k.split('_'),x=m[k][a]||0,y=m[k][b]||0;if(x!==y)h.push(x>y?[a,b,x,y]:[b,a,y,x])}h.sort((p,q)=>(q[2]-q[3])-(p[2]-p[3]));if(h.length){$('thij').hidden=false;$('hijos').append(E('ul',{class:'gen'},...h.slice(0,8).map(([a,b,x,y])=>E('li',{},cara(b),E('div',{},N(b)+(x-y>=3?' es hijo de ':' viene abajo con ')+N(a)),E('em',{},x+' a '+y)))))}}catch(e){c.textContent='No pude traer la tabla. Fijate la señal y volvé a entrar.'}}
/* — jajas — */
let jn=Date.now()%1e6,jt=0;for(const x of['jajaja','nooo','¡ÉPICO!','tongo','aguante'])$('jajas').append(E('button',{on:()=>{const t=performance.now();if(t-jt<350||!J||!J.red)return;jt=t;vuela(yo,x);bd.pone('salas/'+cod+'/ja/'+UID,{p:yo,x,n:++jn,t:Math.round(bd.hora())}).catch(()=>{})}},x));
function vuela(p,x){if(!V.RID[p]||$('vuelan').childElementCount>14)return;const e=E('div',{class:'vu',style:'left:'+(6+Math.random()*52)+'%'},cara(p),String(x).slice(0,12));$('vuelan').append(e);setTimeout(()=>e.remove(),2300)}
/* — intro — */
let IN=null;function abre(al,ya){IN={f:'tapa',al};$('intro').hidden=false;$('saltar').hidden=true;ver('');if(ya)arrancaIntro()}
function arrancaIntro(){S.despierta();V.iniIntro();IN.f='va';IN.t0=performance.now();S.pone('intro',1);$('saltar').hidden=false}
function finIntro(){if(!IN)return;const al=IN.al;IN=null;$('intro').hidden=true;S.pone('menu',1);graba('intro','2');V.iniIntro();al()}
$('intro').onclick=()=>{if(!IN)return;if(IN.f==='tapa')arrancaIntro();else if(performance.now()-IN.t0>500)finIntro()};$('verintro').onclick=()=>abre(()=>{inicio();ver('inicio')},1);
/* — arranque — */
(async()=>{const q=E('div',{style:'position:fixed;top:0;height:env(safe-area-inset-top,0px);width:0'});document.body.append(q);insT=q.offsetHeight;addEventListener('resize',()=>insT=q.offsetHeight);if(!M.IDS.includes(yo))yo='';if(!M.IDS.includes(luch))luch='agus';await V.prepara($('c'));$('carga').remove();inicio();const seguir=()=>{const c=(new URLSearchParams(location.search).get('s')||'').toUpperCase();
  if(/^[A-Z]{5}$/.test(c)&&window.FIREBASE){if(yo)entrarSala(c);ver('inicio');if(!yo){$('qt').textContent='Te invitaron a la sala '+c+'. ¿Quién sos?';$('crear').hidden=true;const o=[...$('quien').children];o.forEach((b,i)=>{b.onclick=()=>{yo=luch=IDS[i];graba('yo',yo);graba('luch',yo);$('crear').hidden=false;inicio();entrarSala(c)}})}}else ver('inicio')};requestAnimationFrame(cuadro);if(lee('intro','')==='2'&&/[?&]s=/.test(location.search)){S.pone('menu');seguir()}else abre(seguir)})();
window.RP={get j(){return J},get sala(){return sala},Mando,ver};
})();
