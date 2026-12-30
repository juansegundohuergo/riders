/* Red: cada teléfono simula la pelea entera y solo viajan los botones.
   Si un botón llega tarde, se vuelve atrás y se recalcula. En estrella: todos hablan con el que hospeda. */
(function(){'use strict';
const M=Motor,DEM=2,TOPE=44,MS=1000/60;
const ICE=[{urls:['stun:stun.l.google.com:19302','stun:stun1.l.google.com:19302']},{urls:'stun:stun.cloudflare.com:3478'}];
const ahora=()=>performance.now();
class Sesion{
  /* o: {modo,W,semilla,jug:[{u,id,bot,nv}],yo,host,al(evento,estado)} */
  constructor(o){this.o=o;this.n=o.jug.length;this.yo=o.yo;this.host=!!o.host;this.mira=o.yo<0&&!o.host;this.s=M.nuevo({modo:o.modo,W:o.W,semilla:o.semilla,jug:o.jug.map(j=>({id:j.id,vi:j.vi,jefe:j.jefe,vida:j.vida,nivel:j.nivel})),rondas:o.rondas,vidas:o.vidas,tiempo:o.tiempo,munieco:o.munieco,plano:o.plano});
    this.inp=o.jug.map(()=>new Array(DEM).fill(0));this.cur=0;this.snaps=new Map([[0,M.copia(this.s)]]);this.usa=new Map();this.dicho=new Map();this.desde=-1;this.tomado=o.jug.map(()=>0);this.mem=o.jug.map(()=>({}));this.enl=new Map();this.frenada=0;this.atras=0;this.arranco=false;this.huellas=new Map();this.reparos=0;this.fin=null}
  conf(i){return this.inp[i].length-1}
  minConf(){let m=1e9;for(let i=0;i<this.n;i++)m=Math.min(m,this.conf(i));return m}
  agrega(i,b){const f=this.inp[i].length;this.inp[i].push(b);if(f<this.cur){const u=this.usa.get(f);if(u&&u[i]!==b&&(this.desde<0||f<this.desde))this.desde=f}}
  adivina(i){const a=this.inp[i];return(a.length?a[a.length-1]:0)&2319}
  entrada(f){const I=new Array(this.n);for(let i=0;i<this.n;i++)I[i]=f<this.inp[i].length?this.inp[i][f]:this.adivina(i);return I}
  avanza(f,nuevo){this.snaps.set(f,M.copia(this.s));const I=this.entrada(f),ev=[];this.usa.set(f,I);M.paso(this.s,I,ev);this.cuenta(f,ev,nuevo)}
  cuenta(f,ev,nuevo){if(this.callado)return;const d=this.dicho.get(f)||[];for(const e of ev){const k=e[0]+e[1];let ya=false;if(!nuevo)for(let q=f-6;q<=f+6&&!ya;q++){const l=this.dicho.get(q);if(l&&l.includes(k))ya=true}if(!ya){d.push(k);this.o.al&&this.o.al(e,this.s)}}if(d.length)this.dicho.set(f,d)}
  corrige(){if(this.desde<0)return;const f0=this.desde,c=this.snaps.get(f0);this.desde=-1;if(!c)return;this.s=M.copia(c);this.atras=this.cur-f0;for(let f=f0;f<this.cur;f++)this.avanza(f,false)}
  /* un cuadro. bits = mis botones */
  tick(bits){
    this.corrige();
    if(!this.mira){if(this.yo>=0)while(this.inp[this.yo].length<=this.cur+DEM)this.agrega(this.yo,bits);
      if(this.host)for(let i=0;i<this.n;i++){const j=this.o.jug[i];if(this.tomado[i])while(this.inp[i].length<=this.cur+DEM){this.agrega(i,this.tomado[i]===1?M.FUERA:0);this.tomado[i]=2}else if(j.bot)while(this.inp[i].length<=this.cur+DEM)this.agrega(i,M.compu(this.s,i,j.nv===undefined?1:j.nv,this.mem[i]))}
      if(this.desde>=0)this.corrige()}
    const mc=this.minConf();
    if(this.mira?this.cur>mc:this.cur-mc>TOPE){this.frenada++;return false}this.frenada=0;
    this.avanza(this.cur,true);this.cur++;this.limpia(mc);return true}
  limpia(mc){const fc=Math.min(mc+1,this.cur);for(let f=Math.floor((this.vf||0)/120)*120+120;f<=fc;f+=120){const q=this.snaps.get(f)||(f>=this.cur?this.s:null);if(q&&q.f===f&&!this.huellas.has(f)){this.huellas.set(f,M.huella(q));if(this.huellas.size>12)this.huellas.delete(this.huellas.keys().next().value)}this.vf=f}for(const f of this.snaps.keys())if(f<fc-1)this.snaps.delete(f);else break;for(const f of this.usa.keys())if(f<fc-1)this.usa.delete(f);else break;for(const f of this.dicho.keys())if(f<this.cur-90)this.dicho.delete(f);else break;
    const c=this.snaps.get(fc)||(fc>=this.cur?this.s:null);if(c&&c.fase==='fin'&&!this.fin)this.fin=c}
  toma(i){if(this.tomado[i]||!this.host)return;this.tomado[i]=1}
  /* — mensajes: todo números. repite lo que el otro todavía no confirmó, así que perder paquetes no importa — */
  arma(e){const m=[2,this.arranco?this.cur:-1,Math.round(ahora())%60000,e.ts===undefined?-1:e.ts,e.ts===undefined?0:Math.min(5000,Math.round(ahora()-e.tr)),this.n];for(let i=0;i<this.n;i++)m.push(this.conf(i));let hh=-1,h=0;if(this.host)for(const[f,v]of this.huellas){hh=f;h=v}m.push(hh,h);
    for(let i=0;i<this.n;i++){if(this.host?e.i===i:i!==this.yo)continue;const a=this.inp[i],d=e.ack[i]+1,q=Math.min(a.length,d+1500);if(d>=q)continue;const seg=[];for(let f=d;f<q;){let r=1;while(f+r<q&&a[f+r]===a[f])r++;seg.push(a[f],r);f+=r}m.push(i,d,seg.length,...seg)}return m}
  recibe(e,m){if(m[0]!==2||m[5]!==this.n)return;const t=ahora();e.ult=t;e.vino=true;if(m[3]>=0){let r=(Math.round(t)%60000)-m[3];if(r<0)r+=60000;r-=m[4];if(r>=0&&r<8000)e.rtt=e.rtt===undefined?r:e.rtt*.85+r*.15}e.ts=m[2];e.tr=t;
    if(m[1]>=0&&(e.rc===undefined||m[1]>=e.rc)){e.rc=m[1];e.rt=t}
    let k=6;for(let i=0;i<this.n;i++)e.ack[i]=Math.max(e.ack[i],m[k++]);const hf=m[k++],hv=m[k++];
    while(k<m.length){const i=m[k++],d=m[k++],l=m[k++];let f=d;const vale=i!==this.yo&&(this.host?(e.i===i&&!this.tomado[i]):true);for(let q=0;q<l;q+=2){const b=m[k++];let r=m[k++];while(r-->0){if(vale&&f===this.inp[i].length&&this.inp[i].length<60000)this.agrega(i,b);f++}}}
    if(!this.host){if(m[1]>=0)this.arranco=true;if(hf>0&&this.huellas.has(hf)&&hf!==this.uh&&this.huellas.get(hf)===hv){this.uh=hf;this.iguales=(this.iguales||0)+1}if(hf>0&&this.huellas.has(hf)&&this.huellas.get(hf)!==hv){this.huellas.clear();this.repara()}}}
  repara(){ // si algo no coincide, se recalcula desde el principio con los botones confirmados
    this.reparos++;const o=this.o,mc=Math.min(this.minConf()+1,this.cur);let s=M.nuevo({modo:o.modo,W:o.W,semilla:o.semilla,jug:o.jug.map(j=>({id:j.id,vi:j.vi,jefe:j.jefe,vida:j.vida,nivel:j.nivel})),rondas:o.rondas,vidas:o.vidas,tiempo:o.tiempo,munieco:o.munieco,plano:o.plano});for(let f=0;f<mc;f++)M.paso(s,this.entrada(f));this.s=s;this.callado=true;for(let f=mc;f<this.cur;f++)this.avanza(f,false);this.callado=false}
  /* cuántos cuadros correr ahora (acum = cuadros de reloj que pasaron) */
  ritmo(){if(this.host)return 1;let h=null;for(const e of this.enl.values())h=e;if(!h||h.rc===undefined)return 1;const est=h.rc+((h.rtt||60)/2+(ahora()-h.rt))/MS,d=this.cur-est;this.dif=this.dif===undefined?d:this.dif*.9+d*.1;return this.dif>1.2?.92:this.dif<-10?1.6:this.dif<-1.2?1.08:1}
}
/* — conexión de una pelea — */
class Mesa{ // bd, base = 'salas/COD', pid, yo = uid, h = uid del que hospeda, ses
  constructor(bd,base,pid,yo,h,ses,otros){Object.assign(this,{bd,base,pid,yo,h,ses});this.t0=ahora();this.un=[];this.cola=new Map();this.viva=true;
    if(yo===h){for(const u of otros)this.enlace(u);this.un.push(bd.alSumar(this.r('sen',yo),(v,k)=>{this.senal(v);bd.saca(this.r('sen',yo)+'/'+k)}));this.un.push(bd.ver(this.r('rl',yo),v=>{for(const u in v||{})this.porBase(u,v[u])}))}
    else{const e=this.enlace(h);this.un.push(bd.alSumar(this.r('sen',yo),(v,k)=>{this.senal(v);bd.saca(this.r('sen',yo)+'/'+k)}));this.un.push(bd.ver(this.r('rl',yo)+'/'+h,v=>v&&this.porBase(h,v)));this.llama(e)}}
  r(a,u){return this.base+'/'+a+'/'+this.pid+'/'+u}
  enlace(u){let e=this.ses.enl.get(u);if(e)return e;e={u,i:this.ses.o.jug.findIndex(j=>j.u===u&&!j.bot),ack:this.ses.o.jug.map(()=>1),ult:ahora(),p2p:0,ub:0,uv:null};this.ses.enl.set(u,e);return e}
  pc(e){if(e.pc)try{e.pc.close()}catch(x){}if(window.SIN_P2P||!window.RTCPeerConnection)return null;const pc=e.pc=new RTCPeerConnection({iceServers:ICE});e.hielo=[];e.listo=false;pc.onicecandidate=q=>{if(q.candidate)this.manda(e.u,{c:q.candidate.toJSON()})};pc.ondatachannel=q=>this.canal(e,q.channel);return pc}
  canal(e,c){c.binaryType='arraybuffer';e.ch=c;c.onmessage=q=>{if(!this.viva)return;e.p2p=ahora();try{this.ses.recibe(e,JSON.parse(q.data))}catch(x){}}}
  manda(u,d){if(this.viva)this.bd.suma(this.r('sen',u),{de:this.yo,d:JSON.stringify(d)})}
  async llama(e){const pc=this.pc(e);if(!pc)return;try{this.canal(e,pc.createDataChannel('b',{ordered:false,maxRetransmits:0}));await pc.setLocalDescription(await pc.createOffer());this.manda(e.u,{s:pc.localDescription.toJSON?pc.localDescription.toJSON():pc.localDescription})}catch(x){}}
  async senal(v){if(!v||!this.viva)return;const e=this.enlace(v.de),d=JSON.parse(v.d);try{if(d.s){if(d.s.type==='offer'){const pc=this.pc(e);if(!pc)return;await pc.setRemoteDescription(d.s);await pc.setLocalDescription(await pc.createAnswer());this.manda(e.u,{s:pc.localDescription.toJSON?pc.localDescription.toJSON():pc.localDescription})}else await e.pc.setRemoteDescription(d.s);e.listo=true;for(const c of e.hielo||[])await e.pc.addIceCandidate(c).catch(()=>{});e.hielo=[]}else if(d.c){if(e.pc&&e.listo)await e.pc.addIceCandidate(d.c).catch(()=>{});else(e.hielo=e.hielo||[]).push(d.c)}}catch(x){}}
  porBase(u,t){if(!this.viva||typeof t!=='string')return;const e=this.enlace(u);if(e.uv===t)return;e.uv=t;try{this.ses.recibe(e,JSON.parse('['+t+']'))}catch(x){}}
  /* llamar una vez por cuadro */
  pulso(c){const t=ahora();for(const e of this.ses.enl.values()){const ab=e.ch&&e.ch.readyState==='open';if(ab&&(!this.ses.mira||c%5===0)){try{if(e.ch.bufferedAmount<60000)e.ch.send(JSON.stringify(this.ses.arma(e)))}catch(x){}}
      const mal=ab?(t-(e.p2p||t)>1600):t-this.t0>(window.SIN_P2P?0:4200);e.via=ab&&!mal?'directo':mal?'base':'';if(mal&&t-e.ub>(this.ses.mira?240:70)){e.ub=t;const m=this.ses.arma(e).join(',');this.bd.pone(this.r('rl',e.u)+'/'+this.yo,m).catch(()=>{})}}}
  ms(){let r=-1;for(const e of this.ses.enl.values())if(e.i>=0||e.u===this.h)r=Math.max(r,e.rtt===undefined?-1:e.rtt);return Math.round(r)}
  cierra(){this.viva=false;for(const f of this.un)try{f()}catch(x){}for(const e of this.ses.enl.values())if(e.pc)try{e.pc.close()}catch(x){}if(this.yo===this.h)setTimeout(()=>{this.bd.saca(this.base+'/rl/'+this.pid);this.bd.saca(this.base+'/sen/'+this.pid)},1500)}
}
window.Red={Sesion,Mesa,MS};
})();
