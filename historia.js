/* Modo historia: el viaje a Brasil. Textos, orden de las peleas y escenas. q: quién habla (id, 'yo', 'chat' o 'excusa'); p: gesto */
(function(){'use strict';
const ORD=['agus','juanse','benja','nacho','alfre','mateo'];
const LU={agus:{esc:'origen',pl:0,lu:'Palermo'},juanse:{esc:'micro',pl:1,lu:'Microcentro'},benja:{esc:'grupo',pl:0,lu:'Videollamada'},nacho:{esc:'chapa',pl:0,lu:'Chapadmalal'},alfre:{esc:'cala',pl:1,lu:'Calafate'},mateo:{esc:'miami',pl:0,lu:'Miami'}};
const PRO={agus:['Armé un set de catorce horas para la playa. ¿Hay quórum?','Los voy a buscar uno por uno. Y si hace falta, a las piñas.'],
 nacho:['Me levanté, me bañé y estoy listo. Primero que todos. ¿Hay quórum?','No puede ser. Los paso a buscar. Casa por casa.'],
 benja:['Tengo el guion, la cámara y la escena final en la playa. ¿Hay quórum?','¡Corte! Si el elenco no viene al rodaje, el rodaje va al elenco.'],
 alfre:['Brasil. Seis bicis. ¿Hay quórum?','Perfecto. Los voy a buscar. Me sirve de entrada en calor.'],
 mateo:['¿Me… escuchan? Digo… Brasil. ¿Hay… quórum?','Voy yo. En persona. Ahí no hay lag.'],
 juanse:['Les mandé un audio de 4:37 con todo el plan. ¿Hay quórum?','Nadie escuchó el audio. Bueno. Reunión presencial.']};
const RI={
 agus:{ex:'Justo hoy no puedo. Toco en la Casa del Origen y Tornillo no tiene con quién quedarse.',de:'Si me ganás, llevo los parlantes. Si pierdo yo… no, no existe esa opción.',fi:'Bueno, voy. Pero la música la pongo yo.',
  r:{nacho:'Tornillo viene con nosotros. Y vos también.',benja:'DJ, perro y playa. Es un plano hermoso. Subite.',alfre:'Tornillo corre más que vos. Vamos los tres.',mateo:'Se te… corta… la excusa, Agus.',juanse:'Me fijé en la agenda. El show es mañana. Siempre es mañana.'}},
 juanse:{ex:'Imposible. Tengo una reunión para preparar la reunión del lunes.',de:'Dale. Cinco minutos. Y después te mando la minuta.',fi:'Aprobado por unanimidad. Acelero las mesas y voy.',
  r:{agus:'Esa reunión podía ser un tema de tres minutos.',nacho:'Yo también tenía planes. Dormir, por ejemplo. Y acá estoy.',benja:'La vida es una reunión, Juanse. Pero esta es en la playa.',alfre:'Agarrá la bici. Apuntá al norte. Fin de la reunión.',mateo:'Te escucho… entrecortado. ¿Dijiste que… venís?'}},
 benja:{ex:'No puedo, estoy editando. Me falta un solo corte. Hace ocho meses.',de:'Toma uno. Vos entrás por la izquierda y perdés.',fi:'¡Corte! Quedó. Esa la dejamos. Voy con la cámara.',
  r:{agus:'Yo te pongo la música y lo terminás en la playa.',nacho:'Ocho meses. Yo tardo menos en bañarme.',alfre:'Ocho meses sentado. Hoy se entrena.',mateo:'Yo también me… corto… y no hago tanto escándalo.',juanse:'Exportalo como está. Lo vemos en la próxima.'}},
 nacho:{ex:'¿Brasil? Si acá tenemos La Escondida. Chapa es mejor que Venecia.',de:'Me levanto, me baño y peleamos. Bueno, sin bañarme.',fi:'Está bien. Me baño y voy. Esta vez en serio.',
  r:{agus:'Y el Calamar Loco es mejor que todo. Pero allá no hace frío a la noche.',benja:'Chapa fue la primera temporada. Brasil es el final.',alfre:'De acá a Brasil es todo derecho. En bici se hace.',mateo:'En Chapa… tampoco… hay señal.',juanse:'Chapa ya está entregado. Brasil es el próximo hito.'}},
 alfre:{ex:'No llego. Tengo entrenamiento, y encima se me cruzó un huanaco.',de:'Una serie más y lo hablamos. La serie sos vos.',fi:'Buen ejercicio. Armo la bici y salgo.',
  r:{agus:'¿Otra vez el huanaco?',nacho:'Decile al huanaco que venga.',benja:'Al huanaco lo quiero en el elenco.',mateo:'El huanaco tiene… más señal… que yo.',juanse:'Agendá al huanaco. Vamos los siete.'}},
 mateo:{ex:'Yo ya estoy… yendo. En el auto. Que maneja… solo. Y no sabe… a dónde.',de:'Peleamos. Pero aviso… que me… teletransporto.',fi:'Ahora sí, se escucha perfecto. Brasil. Voy.',
  r:{agus:'Poné "playa" en el mapa y subí el volumen.',nacho:'Hace tres horas que estás a diez minutos.',benja:'Auto solo, ruta vacía, amanecer. Decime que lo estás filmando.',alfre:'Bajate del auto y pedaleá.',juanse:'Compartí pantalla. No, esa no. La otra.'}}};
const JE={agus:'Entonces te vas a comer el drop.',nacho:'El "me baño y voy" era mío. Devolvelo.',benja:'Última toma. Sin repetir.',alfre:'Hoy no hay excusas. Literal.',mateo:'Justo hoy tengo cinco rayitas. Vení.',juanse:'Este punto no estaba en el temario.'};
const FI={agus:['Set de catorce horas y nadie bajó el volumen. Ni Tornillo.','aw'],nacho:['Al final Brasil está muy bien. Casi tan bien como Chapa.','hu'],benja:['Y… ¡corte! Esa era la escena.','gri'],alfre:['Mañana, siete de la mañana, vuelta a la isla en bici.','com'],mateo:['Señal completa y nadie a quien llamar. Están todos acá.','aw'],juanse:['Seis de seis. Próxima reunión: acá mismo, el año que viene.','sel']};
const otros=h=>ORD.filter(k=>k!==h);
const N=k=>Vista.RID[k].n,juntos=(h,n)=>[h,...otros(h).slice(0,n)];
const H={ORD,LU,otros,RI,
 niv:[{n:'Tranqui',r:[0,0,0,1,1],j:0,vj:270},{n:'Picante',r:[0,1,1,1,2],j:1,vj:360},{n:'Leyenda',r:[1,2,2,2,2],j:2,vj:430}],
 prologo:h=>({esc:'grupo',l:[h],t:[{q:'chat',s:'Riders. Brasil 2027. Hay seis pasajes y falta confirmar.'},{q:h,s:PRO[h][0],p:'aw'},{q:'chat',s:'Visto. Visto. Visto. Visto. Visto.'},{q:h,s:PRO[h][1],p:'gri'}]}),
 antes:(h,n)=>{const r=otros(h)[n],R=RI[r];return{esc:LU[r].esc,l:[h,r],t:[{q:'chat',s:LU[r].lu+'. Falta '+N(r)+'.'},{q:r,s:R.ex,p:'hu'},{q:h,s:R.r[h],p:'sel'},{q:r,s:R.de,p:'gri'}]}},
 despues:(h,n)=>{const r=otros(h)[n],R=RI[r];return{esc:LU[r].esc,l:[h,r],t:[{q:r,s:R.fi,p:'aw'},{q:'chat',s:N(r)+' se sumó al viaje. Quórum: '+(n+2)+' de 6.',ya:1}]}},
 jefe:h=>{const o=otros(h);return{esc:'tormenta',l:juntos(h,5),jefe:1,t:[{q:h,s:'Seis de seis. Llegamos todos. No lo puedo creer.',p:'aw'},{q:'chat',s:'Alguien está escribiendo…',tr:1},{q:'excusa',s:'Qué lindo grupo. ¿Y si mejor lo dejamos para otro año?',ap:1},{q:o[0],s:'¿Y a este quién lo invitó?',p:'ah'},{q:'excusa',s:'Hace años que vivo en el chat. Soy cada "confirmo más tarde", cada "hoy no llego", cada "me baño y voy".'},{q:h,s:JE[h],p:'gri'},{q:'excusa',s:'Muy tierno. Eliminar para todos.',en:1}]}},
 final:h=>({esc:'brasil',l:juntos(h,5),fin:1,t:[{q:'chat',s:'La Excusa salió del grupo.'},{q:h,s:FI[h][0],p:FI[h][1]},...(h==='alfre'?[{q:'chat',s:'Visto. Visto. Visto. Visto. Visto.'}]:[]),{q:'chat',s:'Brasil 2027. Llegaron los seis.',ya:1}]}),
 FR:{cae:'¡ME BAÑO Y VOY!',emb:'ESTOY EN REUNIÓN',pun:'ESCRIBIENDO…',llu:'CONFIRMO MÁS TARDE',gri:'QUÉ FIACA…',lat:'HOY NO LLEGO',bor:'SE ELIMINÓ ESTE MENSAJE'},
 PD:['Mejor otro día, ¿no?','Avisame cuando estés para la revancha.','Yo te dije que no podía.','Quedamos para la semana que viene.']};
window.HISTORIA=H})();
