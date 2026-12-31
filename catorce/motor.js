/* RIDERS — motor de plataformas. Puro cálculo: mismo estado + mismos botones = mismo resultado en todos los teléfonos. */
(function(R){'use strict';
const L=1,D=2,U=4,B=8,P=16,K=32,S=64,J=128,E=256,Z=512,FUERA=1024,DES=2048,IDS=['agus','nacho','benja','alfre','mateo','juanse','colo','chori','paqui','gavo','huguito','negro','panchito','nardo'],NUEVOS=IDS.slice(6);
const GR=.44,CAE=6.3,RAP=10.5;
/* golpes: d dura · a,z activos · x alcance (bx atrás) · lo,hi alturas · dm · kb base · kg crece con el % · an [x,y] dirección */
const G={
 j1:{d:15,a:3,z:5,x:46,lo:20,hi:92,dm:2.5,kb:1.1,kg:.3,an:[.9,.25],mv:.8,po:['aj',[3,8,99]],r:'j',s:'pina'},
 j2:{d:16,a:3,z:5,x:48,lo:20,hi:92,dm:2.5,kb:1.2,kg:.3,an:[.9,.25],mv:1,po:['ac',[3,8,99]],r:'j',s:'pina'},
 j3:{d:24,a:5,z:8,x:54,lo:8,hi:92,dm:4,kb:4.4,kg:3.2,an:[.75,.65],mv:1.2,po:['ap',[4,14,99]],r:'J',s:'zas'},
 t:{d:24,a:6,z:9,x:58,lo:10,hi:86,dm:7,kb:3.8,kg:4.2,an:[.86,.5],mv:1,po:['ap',[5,14,99]],s:'zas'},
 u:{d:25,a:5,z:10,x:42,bx:20,lo:14,hi:124,dm:6,kb:7,kg:2,an:[.08,1],mv:.6,po:['gz',[2,5,8,13,18,99]],s:'zas'},
 d:{d:21,a:5,z:8,x:56,lo:-6,hi:36,dm:5,kb:6.9,kg:1.4,an:[.12,1],mv:.6,po:['ap',[4,13,99]],gi:.42,baja:14,s:'pina'},
 h:{d:32,a:6,z:18,x:46,lo:0,hi:80,dm:7,kb:4.8,kg:3,an:[.55,.85],mv:4.4,po:['av',[5,22,99]],s:'zas'},
 n:{d:27,a:4,z:18,x:42,bx:42,lo:-4,hi:82,dm:6,kb:4.4,kg:2.4,an:[.45,.9],aire:1,gira:1,po:['ar1',[99]],s:'pina'},
 f:{d:28,a:6,z:10,x:54,lo:4,hi:92,dm:7,kb:4.2,kg:3.6,an:[.78,.66],aire:1,po:['ac',[5,14,99]],s:'zas'},
 b:{d:28,a:6,z:11,x:18,bx:58,lo:4,hi:82,dm:9,kb:4.2,kg:5,an:[-.88,.5],aire:1,rev:1,po:['av',[5,18,99]],s:'zas'},
 a:{d:25,a:4,z:10,x:34,bx:30,lo:6,hi:136,dm:5.5,kb:5.6,kg:1.9,an:[.06,1],aire:1,po:['gz',[2,5,8,14,99]],s:'zas'},
 v:{d:34,a:9,z:17,x:28,bx:24,lo:-34,hi:44,dm:9,kb:4.4,kg:4,an:[.14,-1],aire:1,po:['am',[7,99]],s:'zas'},
 ag:{d:28,a:5,z:8,x:42,lo:0,hi:92,dm:0,kb:0,kg:0,an:[1,0],mv:.8,agarre:1,po:['az',[4,12,99]],s:'aire'},
 gA:{dm:7,kb:5.6,kg:3.8,an:[.82,.55],r:'g',s:'zas'},gR:{dm:8,kb:5.8,kg:4,an:[-.82,.55],r:'g',s:'zas'},gU:{dm:6,kb:7,kg:2.4,an:[.04,1],r:'g',s:'zas'},gB:{dm:5,kb:7.2,kg:.9,an:[.1,1],r:'g',s:'zas'}};
/* remates: se cargan manteniendo */
const RX={d:44,a:12,z:16,x:66,lo:0,hi:100,dm:13,kb:5.4,kg:8.4,an:[.82,.57],mv:2,cg:6,s:'zas'},RY={d:42,a:10,z:16,x:48,bx:34,lo:10,hi:142,dm:12,kb:5.6,kg:7.8,an:[.05,1],cg:5,s:'zas',po:['gz',[5,9,12,18,26,99]]},RZ={d:42,a:9,z:19,x:62,bx:62,lo:-6,hi:46,dm:11,kb:5.2,kg:7,an:[.9,.42],cg:5,s:'zas',gira:1,po:['ar1',[8,99]]};
const o=(a,b)=>Object.assign({},a,b);
const H={
 agus:{pe:1.04,vel:3.25,sal:1,x:o(RX,{n:'Derechazo de cabina',po:['az',[11,20,99]],pr:'vinilo'}),y:RY,z:RZ,
  s1:{n:'¡VINILAZO!',d:34,a:11,z:11,tira:'vinilo',po:['az',[8,16,99]]},s2:{n:'¡TORNILLO, BUSCÁ!',d:34,a:9,z:9,tira:'perro',po:['sil',[9,99]]},
  s3:{n:'¡REMOLINO!',d:44,a:4,z:26,x:46,bx:46,lo:0,hi:100,dm:2.2,kb:3.6,kg:.5,an:[.05,1],gp:5,cada:5,fin:[5.4,4.6],sube:12.2,gira:1,po:['ar1',[99]],s:'pina'},
  s4:{n:'¡SUBÍ EL VOLUMEN!',d:44,a:14,z:20,x:92,bx:92,lo:-10,hi:100,dm:8,kb:5,kg:4,an:[.7,.75],onda:92,po:['sil',[14,99]],s:'peso'},
  U:{n:['¡SON $17.500','CADA UNO!'],d:86,a:20,z:20,lluvia:'cuenta',cant:1,dm:27,kg:8,po:['sup',[12,99]]},
  ru:[['dan3','SUBE EL TEMA'],['jjua','MEZCLA LARGA'],['gfv','CIERRE DE SET']]},
 nacho:{pe:1.14,vel:2.75,sal:.97,x:o(RX,{n:'Cabezazo',po:['cab',[11,20,99]],dm:14,x:56}),y:RY,z:RZ,
  s1:{n:'¿A ALGUNO LE INTERESA?',d:32,a:10,z:10,tira:'papel',po:['az',[8,16,99]]},s2:{n:'¡PANZAZO!',d:46,a:7,z:26,x:44,bx:14,lo:-4,hi:88,dm:10,kb:5.2,kg:5,an:[.75,.66],mv:5.4,salto:4.6,po:['pan',[5,28,99]],s:'zas'},
  s3:{n:'¡AL PALO!',d:42,a:4,z:18,x:40,bx:22,lo:20,hi:128,dm:9,kb:5.6,kg:4,an:[.15,1],sube:12.6,po:['cab',[5,20,99]],s:'zas'},
  s4:{n:'¡ME BAÑO Y VOY!',d:62,a:10,z:52,x:44,bx:44,lo:0,hi:120,dm:1.8,kb:2.6,kg:1,an:[.8,.6],gp:4,cada:12,cura:13,po:['duc',[8]],s:'pina'},
  U:{n:['PRESENTACIÓN','DE 7 PÁGINAS'],d:104,a:20,z:20,lluvia:'diapo',cant:7,cadaL:9,dm:6,kg:5,po:['sup',[12,99]]},
  ru:[['du3','SE LEVANTÓ TARDE'],['jjJ2','REUNIÓN DE SOCIOS'],['gav','EX CATEGORÍA PESADA']]},
 benja:{pe:.92,vel:3.5,sal:1.04,x:o(RX,{n:'Swing',po:['gol',[7,11,14,22,99]],x:74}),y:o(RY,{po:['gol',[4,9,13,20,99]]}),z:RZ,
  s1:{n:'¡HOYO EN UNO!',d:36,a:13,z:13,tira:'golf',po:['gol',[4,10,13,20,99]]},s2:{n:'¡ACCIÓN!',d:40,a:5,z:32,x:44,lo:0,hi:92,dm:2.2,kb:2.6,kg:.4,an:[.95,.35],gp:4,cada:7,fin:[4.6,4.4],mv:5.6,po:['cam',[6]],s:'zas'},
  s3:{n:'¡TOMA AÉREA!',d:44,a:4,z:26,x:44,bx:44,lo:0,hi:104,dm:2,kb:3.7,kg:.5,an:[.05,1],gp:5,cada:5,fin:[5.2,4.8],sube:12.4,gira:1,po:['ar1',[99]],s:'pina'},
  s4:{n:'¡CORTE!',d:44,a:12,z:15,x:88,lo:-10,hi:110,dm:7,kb:5,kg:4.2,an:[.92,.4],onda:80,po:['gri',[7]],s:'peso'},
  U:{n:['¡POR','QUEEEEE!'],d:80,a:22,z:22,grito:230,dm:25,kg:7.6,po:['gri',[7]]},
  ru:[['daf2','PLANO SECUENCIA'],['ufv','CORTE FINAL'],['gan3','TOMA DOS']]},
 alfre:{pe:1.02,vel:3.1,sal:1.02,x:o(RX,{n:'Kettlebell',po:['ket',[11,16,28,99]],dm:14}),y:o(RY,{po:['ket',[9,13,26,99]]}),z:RZ,
  s1:{n:'¡GALLETITA!',d:42,a:18,z:18,come:1,po:['com',[6]]},s2:{n:'¡HYROX!',d:46,a:5,z:38,x:42,lo:0,hi:90,dm:2.2,kb:2.7,kg:.4,an:[.95,.35],gp:5,cada:7,fin:[4.6,4.6],mv:5.7,arm:1,po:['hyr',[4]],s:'zas'},
  s3:{n:'¡BURPEE!',d:46,a:4,z:20,x:42,bx:30,lo:0,hi:120,dm:9,kb:5.6,kg:4,an:[.12,1],sube:12.8,po:['bur',[4,22,99]],s:'zas'},
  s4:{n:'¡SENTADILLA!',d:44,a:15,z:20,x:78,bx:78,lo:-14,hi:44,dm:9,kb:5.6,kg:3.4,an:[.3,1],onda:78,po:['ket',[8,14,30,99]],s:'peso'},
  U:{n:['¡SE CRUZÓ','UN HUANACO!'],d:92,a:22,z:22,manada:8,dm:5.4,kg:5,po:['sup',[12,99]]},
  ru:[['dua3','CIRCUITO COMPLETO'],['jju2','ENTRADA EN CALOR'],['gnv','SERIE AL FALLO']]},
 mateo:{pe:.97,vel:3.25,sal:1.02,x:o(RX,{n:'Mochilazo',po:['moc',[11,20,99]],x:70}),y:RY,z:o(RZ,{po:['bas',[5]],gira:0,x:70,bx:40}),
  s1:{n:'¡DRON!',d:32,a:12,z:12,tira:'dron',po:['dro',[8]]},s2:{n:'¡BASTONAZOS!',d:42,a:6,z:32,x:68,lo:10,hi:86,dm:2,kb:2.3,kg:.3,an:[.95,.3],gp:5,cada:6,fin:[4.6,4.4],mv:2.6,po:['bas',[4]],s:'pina'},
  s3:{n:'¡LAG!',d:30,a:11,z:14,x:44,bx:44,lo:-10,hi:100,dm:7,kb:5,kg:3.6,an:[.12,1],lag:9,tp:205,po:['asu',[8,99]],s:'zas'},
  s4:{n:'¡RECONECTANDO!',d:40,a:20,z:25,x:50,lo:0,hi:96,dm:9,kb:4.6,kg:4.6,an:[.75,.65],lag:13,po:['ac',[20,30,99]],s:'zas'},
  U:{n:['JACOB','MANEJA SOLO'],d:84,a:22,z:22,auto:1,dm:28,kg:9,po:['sup',[12,99]]},
  ru:[['dab','SIN SEÑAL'],['jju4','SE COLGÓ Y VOLVIÓ'],['dfv','MODO AVIÓN']]},
 juanse:{pe:1,vel:3.15,sal:1,x:o(RX,{n:'Entregable',po:['car',[11,20,99]],x:68}),y:RY,z:RZ,
  s1:{n:'AUDIO DE 4:37',d:40,a:14,z:14,tira:'audio',po:['aud',[12]]},s2:{n:'¡MOONWALK!',d:44,a:5,z:34,x:46,bx:46,lo:0,hi:90,dm:2.2,kb:2.5,kg:.4,an:[.95,.35],gp:5,cada:7,fin:[4.6,4.4],mv:4.6,atras:1,po:['moo',[6]],s:'pina'},
  s3:{n:'¡ASCENSO!',d:42,a:4,z:19,x:44,bx:24,lo:10,hi:128,dm:9,kb:5.5,kg:4.2,an:[.14,1],sube:12.6,po:['gz',[3,6,9,20,28,99]],s:'zas'},
  s4:{n:'¡FOTOGENIA!',d:42,a:15,z:18,x:116,lo:0,hi:110,dm:3,kb:.8,kg:0,an:[1,0],mar:58,po:['sel',[12,99]],s:'brillo'},
  U:{n:['ACELERAR','MESAS'],d:92,a:20,z:20,lluvia:'mesa',cant:4,cadaL:13,dm:10,kg:8,po:['sup',[12,99]]},
  ru:[['dua3','ASCENSO DIRECTO'],['jjJ2','MINUTA DE REUNIÓN'],['gbv','SE CAYÓ EL PROYECTO']]}};
/* los de Juanse: mismo peso que los comunes, con su estilo */
H.juanse.nn={j1:o(G.j1,{x:50}),j2:o(G.j2,{x:52}),j3:o(G.j3,{d:26,a:7,z:11,x:60,hi:104,dm:4}),t:o(G.t,{d:26,z:11,x:68,lo:18,hi:94,dm:6.6}),u:o(G.u,{d:30,z:13,x:46,bx:26,hi:134}),d:o(G.d,{d:26,z:14,x:58,bx:44}),h:o(G.h,{d:34,a:5,z:20,hi:72,mv:5.2,an:[.45,.95]}),n:o(G.n,{x:50,bx:46}),f:o(G.f,{z:12,x:60}),b:o(G.b,{bx:62}),a:o(G.a,{d:30,a:5,z:12}),v:o(G.v,{hi:60})};
H.agus.nn={j3:o(G.j3,{x:52,hi:100,dm:4.8,kg:3.5}),t:o(G.t,{x:63,dm:7.8,kg:4.6}),u:o(G.u,{hi:132}),d:o(G.d,{x:62}),h:o(G.h,{x:52,hi:72,mv:4.8}),n:o(G.n,{x:50,bx:50}),f:o(G.f,{x:58,z:12})};
H.nacho.nn={j3:o(G.j3,{x:48,bx:0,dm:4.9}),t:o(G.t,{x:66,dm:7.8,a:7,z:11,d:26}),u:o(G.u,{hi:130,bx:26}),d:o(G.d,{x:62,d:25,z:11}),h:o(G.h,{x:56,hi:66}),f:o(G.f,{x:52,bx:14,z:13}),b:o(G.b,{bx:52}),v:o(G.v,{x:34,bx:26})};
H.benja.nn={j1:o(G.j1,{x:56,dm:2.3}),j2:o(G.j2,{x:58,dm:2.3}),j3:o(G.j3,{x:64}),t:o(G.t,{x:72,dm:6.4}),u:o(G.u,{x:50,hi:134}),d:o(G.d,{x:68,dm:4.6}),h:o(G.h,{mv:4.8}),n:o(G.n,{x:52,bx:52,dm:5.6}),f:o(G.f,{x:60}),b:o(G.b,{bx:68,dm:8}),a:o(G.a,{hi:142})};
H.alfre.nn={j3:o(G.j3,{x:46,dm:4}),t:o(G.t,{x:64}),u:o(G.u,{x:48,hi:134,dm:6.6}),d:o(G.d,{x:62}),h:o(G.h,{x:52,mv:4.2,dm:7.4}),f:o(G.f,{x:50,dm:7.4}),n:o(G.n,{x:46,bx:46})};
H.mateo.nn={j1:o(G.j1,{x:66,dm:2.7}),j2:o(G.j2,{x:68,dm:2.7}),j3:o(G.j3,{x:66,dm:4.6,kg:3.6}),t:o(G.t,{x:82,dm:7.6,kg:4.6}),u:o(G.u,{hi:152,dm:6.4}),d:o(G.d,{x:78,dm:5.4}),h:o(G.h,{mv:5.2,x:42,hi:70,z:20}),n:o(G.n,{x:62,bx:62,dm:6.4}),a:o(G.a,{hi:152,dm:5.8}),v:o(G.v,{lo:-48}),b:o(G.b,{bx:50})};
H.juanse.x=o(H.juanse.x,{x:72,dm:12});H.juanse.y=o(RY,{hi:158});H.juanse.z=o(RZ,{x:66,bx:66});
/* — los ocho que se suman — */
Object.assign(H,{
 colo:{pe:1.04,vel:3.2,sal:1.02,x:o(RX,{n:'Topetazo'}),y:RY,z:RZ,
  s1:{n:'¡LANA REBOTE!',d:32,a:11,z:11,tira:'lana'},s2:{n:'¡ARREO DEL CAMPO!',d:42,a:7,z:25,x:62,lo:-4,hi:72,dm:9,kb:5,kg:4.4,an:[.74,.68],mv:5,s:'zas'},
  s3:{n:'¡SALTO DE TRANQUERAS!',d:46,a:4,z:24,x:42,bx:34,lo:-10,hi:108,dm:7,kb:5.2,kg:3.4,an:[.14,1],sube:11,re2:[17,8.6],s:'zas'},
  s4:{n:'¡MANÍ!',d:56,a:12,z:44,cura:9},U:{n:['ESTAMPIDA','OVINA'],d:92,a:22,z:22,manada:13,bicho:'oveja',dm:4.2,kg:4},
  ru:[['dan3','TRANQUERA ABIERTA'],['jjJ2','ARREO COMPLETO'],['gfv','DÍA DE ESQUILA']]},
 chori:{pe:1.08,vel:3.05,sal:.99,x:o(RX,{n:'Choripanazo',x:68}),y:RY,z:RZ,
  s1:{n:'¡CHIMICHURRI SHOT!',d:34,a:11,z:11,tira:'chimi'},s2:{n:'¡CARGA DE PARRILLA!',d:42,a:6,z:28,x:48,bx:18,lo:-6,hi:60,dm:8,kb:4.8,kg:4,an:[.6,.8],mv:5.8,qm:90,s:'zas'},
  s3:{n:'¡TAPA DE PAN!',d:44,a:3,z:18,x:52,bx:52,lo:-30,hi:110,dm:7,kb:5.4,kg:3.4,an:[.2,1],sube:12.7,s:'zas'},
  s4:{n:'¡SALUD!',d:46,a:24,z:24,fu:330},U:{n:['CHORIPÁN','BOMBER'],d:92,a:20,z:20,lluvia:'choripan',cant:6,cadaL:9,radio:60,dm:6.4,kg:5.6,qm:40},
  ru:[['dua3','VUELTA Y VUELTA'],['jju2','CON TODO'],['dfv','A PUNTO']]},
 paqui:{pe:1.08,vel:3.2,sal:1,al:150,x:o(RX,{n:'Microfonazo',x:70}),y:RY,z:RZ,
  s1:{n:'¡FEEDBACK AGUDO!',d:46,a:10,z:34,viento:168},s2:{n:'¡MONÓLOGO EXPRÉS!',d:46,a:5,z:36,x:56,lo:10,hi:96,dm:2,kb:2.5,kg:.35,an:[.95,.35],gp:6,cada:6,fin:[4.6,4.6],mv:4.8,s:'pina'},
  s3:{n:'¡ELEVADOR DE ESCENARIO!',d:46,a:4,z:26,x:44,bx:44,lo:-24,hi:90,dm:2.1,kb:3.7,kg:.5,an:[.05,1],gp:5,cada:5,fin:[5.2,4.6],sube:12.5,s:'pina'},
  s4:{n:'¿ALGUNA PREGUNTA?',d:44,a:16,z:20,x:92,lo:0,hi:112,dm:3,kb:.8,kg:0,an:[1,0],mar:58,s:'brillo'},U:{n:['ONDA EXPANSIVA','DE MICRÓFONO'],d:88,a:24,z:24,grito:900,gy:420,gk:5,dm:19,kg:6.6},
  ru:[['dab','PUNTO Y APARTE'],['jjua','IDEAS FUERZA'],['ufv','CIERRE CON APLAUSO']]},
 gavo:{pe:1,vel:3.3,sal:1.02,x:o(RX,{n:'Tacazo',x:80}),y:RY,z:RZ,
  s1:{n:'¡TACO DE POLO!',d:36,a:12,z:15,x:66,lo:-6,hi:70,dm:4,kb:3.6,kg:2.2,an:[.8,.6],tira:'bocha',s:'zas'},s2:{n:'¡GALOPE CLÍNICO!',d:50,a:8,z:36,x:74,bx:30,lo:-4,hi:104,dm:6,kb:4.4,kg:3.2,an:[.7,.72],dulce:{x:46,dm:11,kb:5.6,kg:5.4},mv:6.2,s:'zas'},
  s3:{n:'¡SALTO DE CANCHA!',d:44,a:4,z:22,x:50,bx:20,lo:-6,hi:112,dm:8,kb:5.2,kg:3.8,an:[.4,1],sube:12,dia:4.6,cura:3,s:'zas'},
  s4:{n:'¡DIAGNÓSTICO!',d:36,a:12,z:16,x:58,lo:4,hi:100,dm:4,kb:2.4,kg:.6,an:[.8,.5],di:420,s:'brillo'},U:{n:['CARGA','DE POLO'],d:92,a:22,z:22,manada:6,bicho:'caballo',dm:7.2,kg:5},
  ru:[['du3','ALTA MÉDICA'],['jjJ2','GOL DE MEDIA CANCHA'],['gav','CHUKKER FINAL']]},
 huguito:{pe:1.08,vel:3.4,sal:1.03,x:o(RX,{n:'Bandejazo'}),y:RY,z:RZ,
  s1:{n:'¡VINILO CORTANTE!',d:32,a:10,z:10,tira:'corte'},s2:{n:'¡SCRATCH LATERAL!',d:38,a:5,z:18,x:52,lo:0,hi:88,dm:7,kb:3.4,kg:2.4,an:[.9,.5],mv:7.4,iv:95,s:'pina'},
  s3:{n:'¡SUBIDA DE PITCH!',d:44,a:4,z:22,x:46,bx:46,lo:-26,hi:104,dm:2.2,kb:3.7,kg:.5,an:[.05,1],gp:4,cada:5,fin:[5.4,4.6],sube:12.8,gira:1,s:'pina'},
  s4:{n:'¡LOOP DE GRAVES!',d:52,a:12,z:34,x:78,bx:78,lo:-14,hi:84,dm:3.2,kb:2.4,kg:.3,an:[.5,.9],gp:3,cada:10,fin:[5,4.4],s:'peso'},U:{n:['DROP SÓNICO','128 BPM'],d:78,a:20,z:20,centro:'drop'},
  ru:[['dan3','SUBE Y BAJA'],['jju4','LOOP INFINITO'],['daf2','CAMBIO DE TEMA']]},
 negro:{pe:1.06,vel:3.45,sal:1,x:o(RX,{n:'Cascazo',x:64,dm:13.6}),y:RY,z:RZ,
  s1:{n:'¡SUPER LIKE!',d:32,a:12,z:12,tira:'like'},s2:{n:'¡ESCAPE EN MOTO!',d:48,a:9,z:32,x:66,bx:26,lo:-4,hi:84,dm:9,kb:5,kg:4.4,an:[.78,.62],mv:6.9,rastro:1,s:'zas'},
  s3:{n:'¡WHEELIE TURBO!',d:44,a:4,z:20,x:44,bx:24,lo:0,hi:126,dm:9,kb:5.5,kg:4,an:[.2,1],sube:13.1,s:'zas'},
  s4:{n:'¡CASCO PUESTO!',d:46,a:20,z:26,x:50,lo:20,hi:110,dm:11,kb:5,kg:5,an:[.8,.6],arm:2,s:'zas'},U:{n:['RÁFAGA OTAKU','EN MOTO'],d:92,a:22,z:22,cruza:1,dm:14,kg:6.4},
  ru:[['jjJ2','LAS DOS DE LA TARDE'],['dua3','MATCH'],['gbv','ÚLTIMO EPISODIO']]},
 panchito:{pe:.97,vel:3.25,sal:1.01,al:92,x:o(RX,{n:'Guitarrazo',x:76}),y:RY,z:RZ,
  s1:{n:'¡ACORDE SECO!',d:36,a:11,z:15,x:86,lo:4,hi:104,dm:7,kb:6.6,kg:4.2,an:[.92,.42],s:'zas'},s2:{n:'¡ZAPATEO VELOZ!',d:48,a:6,z:38,x:42,bx:16,lo:-8,hi:52,dm:2,kb:2.2,kg:.3,an:[.6,.7],gp:7,cada:5,fin:[4.8,4.6],mv:3.4,arm:1,s:'pina'},
  s3:{n:'¡ZAMBA AL CIELO!',d:46,a:4,z:26,x:44,bx:44,lo:-4,hi:110,dm:2.1,kb:3.7,kg:.5,an:[.05,1],gp:5,cada:5,fin:[5.2,4.6],sube:12.5,gira:1,s:'pina'},
  s4:{n:'¿UN MATE?',d:62,a:14,z:50,cura:12},U:{n:['CHACARERA','DEL TRUENO'],d:112,a:20,z:20,lluvia:'trueno',cant:6,cadaL:14,radio:46,dm:6.4,kg:6},
  ru:[['dfv','¡ADENTRO!'],['jjua','PRIMERA Y SEGUNDA'],['gnv','ZAPATEO FINAL']]},
 nardo:{pe:1.13,vel:2.5,sal:.95,al:108,x:o(RX,{n:'Costillazo',x:72,dm:15}),y:RY,z:RZ,
  s1:{n:'¡PINZAAAZO!',d:42,a:12,z:18,x:104,lo:0,hi:96,dm:6,kb:3.6,kg:2.4,an:[-.5,.8],agarre:1,s:'zas'},s2:{n:'¡TANQUE ASADOR!',d:52,a:10,z:34,x:50,bx:14,lo:-6,hi:100,dm:9.6,kb:5,kg:4.4,an:[.76,.65],mv:4.7,arm:2,s:'zas'},
  s3:{n:'¡HUMAREDA!',d:46,a:4,z:24,x:42,bx:42,lo:-46,hi:96,dm:8,kb:5.2,kg:3.6,an:[.12,1],sube:12.7,qm:60,s:'zas'},
  s4:{n:'¡A LAS BRASAS!',d:50,a:17,z:23,x:90,bx:90,lo:-14,hi:52,dm:9,kb:5.4,kg:3.6,an:[.3,1],onda:88,qm:90,s:'peso'},U:{n:['PARRILLADA','NUCLEAR'],d:84,a:20,z:20,centro:'parri'},
  ru:[['du3','FUEGO FUERTE'],['jjJ2','VACÍO COMPLETO'],['gav','SOBREMESA LARGA']]}});
H.colo.nn={j3:o(G.j3,{x:52}),t:o(G.t,{x:62,dm:7.4}),d:o(G.d,{x:60}),h:o(G.h,{x:50,hi:70,mv:4.8}),f:o(G.f,{x:56}),v:o(G.v,{x:32,bx:26})};
H.chori.nn={j1:o(G.j1,{dm:2.7}),j3:o(G.j3,{dm:4.6}),t:o(G.t,{x:64,dm:7.6}),u:o(G.u,{hi:130}),h:o(G.h,{x:48}),n:o(G.n,{x:46,bx:46}),b:o(G.b,{bx:60})};
H.paqui.nn={j1:o(G.j1,{x:52,dm:2.7}),j2:o(G.j2,{x:54,dm:2.7}),j3:o(G.j3,{x:62,dm:4.6,kg:3.6}),t:o(G.t,{x:70,dm:7.4,kg:4.5}),n:o(G.n,{x:48,bx:48,dm:6.6}),d:o(G.d,{x:62}),u:o(G.u,{hi:136}),f:o(G.f,{x:62}),a:o(G.a,{hi:142})};
H.gavo.nn={j3:o(G.j3,{x:64}),t:o(G.t,{x:78,dm:6.8}),u:o(G.u,{x:50,hi:138}),d:o(G.d,{x:72,dm:4.8}),n:o(G.n,{x:50,bx:50,dm:5.8}),f:o(G.f,{x:66}),b:o(G.b,{bx:64,dm:8.2}),a:o(G.a,{hi:142})};
H.huguito.nn={j1:o(G.j1,{x:49}),j2:o(G.j2,{x:51}),j3:o(G.j3,{x:59,dm:4.5,kg:3.5}),t:o(G.t,{x:62}),d:o(G.d,{x:62}),n:o(G.n,{x:50,bx:50}),h:o(G.h,{x:50,hi:70,mv:5.2}),f:o(G.f,{x:58})};
H.negro.nn={j1:o(G.j1,{dm:2.8,x:49}),n:o(G.n,{x:48,bx:48,dm:6.8}),u:o(G.u,{dm:6.6,x:46}),d:o(G.d,{dm:5.6,x:60}),j2:o(G.j2,{x:51,dm:2.8}),j3:o(G.j3,{x:60,dm:4.8,kg:3.6}),t:o(G.t,{x:64,dm:7.6}),h:o(G.h,{x:52,mv:5}),f:o(G.f,{x:58,z:12}),v:o(G.v,{hi:54})};
H.panchito.nn={j3:o(G.j3,{x:58}),t:o(G.t,{x:72,dm:7}),u:o(G.u,{hi:140}),d:o(G.d,{x:60}),b:o(G.b,{bx:62}),n:o(G.n,{x:50,bx:50}),a:o(G.a,{hi:140})};
H.nardo.nn={j1:o(G.j1,{d:18,a:5,z:7,dm:2.6,x:48}),j2:o(G.j2,{d:19,a:5,z:7,dm:2.6,x:50}),j3:o(G.j3,{d:27,a:7,z:10,dm:4.6,x:54}),t:o(G.t,{d:29,a:9,z:13,x:64,dm:8.2}),u:o(G.u,{dm:7.2,hi:136,x:48}),d:o(G.d,{x:64,dm:6}),h:o(G.h,{x:54,dm:8.6,kb:5.2}),n:o(G.n,{x:50,bx:50,dm:7}),f:o(G.f,{x:56,dm:7.4}),b:o(G.b,{bx:56,dm:9}),a:o(G.a,{dm:6.4,hi:142}),v:o(G.v,{x:36,bx:30,dm:10.4})};
/* poses para los gráficos clásicos: los poderes de los nuevos tienen sus propios cuadros */
for(const k of NUEVOS)for(const g of['x','y','z','s1','s2','s3','s4','U']){const m=H[k][g];H[k][g]=o(m,{po:[g,[Math.max(2,(m.a||9)-1),(m.z||m.a||12)+3,99]]})}
/* el jefe del modo historia: flota, no se lo empuja ni se lo agarra */
H.excusa={pe:3,vel:0,sal:0,ru:[],U:{n:['','']}};
const M=(p,k)=>{const n=H[p.id].nn;return n&&n[k]||G[k]||H[p.id][k]};
const TIRO={vinilo:{vx:6,r:16,h:54,dm:6,kb:3,kg:2.4,an:[.8,.6],vida:80,s:'zas'},perro:{vx:6.6,r:20,h:16,dm:7,kb:4.8,kg:2,an:[.3,1],vida:90,cae:1,s:'mordida'},papel:{vx:5,r:11,h:58,dm:2.4,kb:1.6,kg:.8,an:[.9,.3],vida:60,s:'pina'},golf:{vx:8.4,r:10,h:16,vy:4,g:.2,dm:7,kb:3.8,kg:4,an:[.8,.6],vida:80,s:'zas'},audio:{vx:2.4,r:27,h:54,dm:1.3,kb:1.2,kg:.2,an:[.95,.3],vida:120,gp:6,cada:7,s:'pina'},dron:{h:120,vida:220,s:'zas'},huanaco:{vx:8.4,r:27,h:30,al:44,dm:6,kb:4.6,kg:5.4,an:[.66,.75],vida:170,pasa:1,sup:1,s:'zas'},auto:{vx:11,r:66,h:24,al:78,dm:26,kb:7,kg:7.4,an:[.72,.72],vida:170,pasa:1,sup:1,s:'zas'},punto:{vx:3.6,r:14,h:46,dm:5,kb:3.8,kg:2,an:[.7,.62],vida:230,g:.3,s:'zas'},cae:{},
 lana:{vx:4.8,vy:2.4,g:.22,r:19,h:58,dm:6,kb:3.4,kg:2.4,an:[.7,.7],vida:110,bota:4.6,s:'pina'},chimi:{vx:5.6,vy:2.2,g:.17,r:15,h:62,dm:3.4,kb:2.2,kg:1,an:[.8,.5],vida:80,qm:165,moja:1,s:'pina'},bocha:{vx:9.6,r:11,h:15,dm:6,kb:3.6,kg:3.2,an:[.82,.58],vida:70,s:'zas'},corte:{vx:6.4,vy:1.4,g:.19,r:16,h:62,dm:5.6,kb:3,kg:2.4,an:[.8,.6],vida:130,bota:5.2,s:'zas'},like:{vx:4,r:15,h:62,dm:6.4,kb:3.4,kg:2.4,an:[.75,.66],vida:62,s:'brillo'},estela:{vx:0,r:16,h:12,dm:1.5,kb:1.1,kg:.1,an:[.3,.9],vida:26,s:'pina'},
 oveja:{vx:7.8,r:25,h:30,al:40,dm:4.2,kb:4.2,kg:4,an:[.62,.8],vida:200,pasa:1,sup:1,s:'zas'},caballo:{vx:9.6,r:40,h:30,al:74,dm:7.2,kb:5.4,kg:5,an:[.7,.72],vida:190,pasa:1,sup:1,s:'zas'},moto:{vx:11.6,r:50,h:20,al:74,dm:14,kb:6,kg:6.4,an:[.7,.74],vida:190,pasa:1,sup:1,s:'zas'},
 drop:{vida:150,ex:[[112,235,17,6,6.2],[113,120,9,6.4,6.4]]},parri:{vida:120,ex:[[54,150,8,3.4,1,60],[72,210,8,3.6,1.4,60],[92,280,12,5.8,6,90]]}};
/* escenario: isla con bordes; plataformas que se atraviesan */
const MAPA={duelo:{m:205,pl:[{x:-112,w:92,y:84},{x:112,w:92,y:84}],fx:520,fy:470,fb:-330},todos:{m:285,pl:[{x:-170,w:104,y:84},{x:170,w:104,y:84},{x:0,w:112,y:164}],fx:620,fy:540,fb:-340}};
const LLANO={duelo:{m:290,pl:[],fx:290,fy:360,fb:-900,vida:130},todos:{m:390,pl:[],fx:390,fy:380,fb:-900,vida:115}};
const mp=s=>s.plano?LLANO[s.modo]:MAPA[s.modo];
function azar(s){s.r=(Math.imul(s.r,1664525)+1013904223)|0;return((s.r>>>8)&65535)/65536}
function nuevo(c){const s={f:0,r:(c.semilla|0)||7,W:0,modo:c.modo,fase:'entra',tf:0,reloj:0,tmax:c.tiempo||(c.modo==='duelo'?240:300),gan:-1,P:[],T:[],nt:1,cong:0,cin:-1,or:null,ot:c.munieco?1e9:840,mu:c.munieco?1:0,plano:c.plano?1:0};
  const n=c.jug.length,m=mp(s).m;c.jug.forEach((j,i)=>{const x=n===1?0:-m*.62+(m*1.24)*i/(n-1);s.P.push({id:j.id,i,x,y:0,vx:0,vy:0,d:x<=0?1:-1,pc:0,m:0,e:'q',t:0,g:'',ya:0,nh:0,cu:0,sl:0,st:0,inv:0,es:100,jr:1,ur:0,av:0,cb:0,ct:0,rt:'',rv:-1,cv:0,fu:0,pa:0,bu:'',bt:0,bd:0,pr:-1,ul:-1,vi:j.vi||c.vidas||3,ko:0,ca:0,sal:0,pl:0,c:0,rn:0,fx:0,bo:0,dg:0,mo:0,eb:0,tk:0,pf:0,pg:0,dj:0,cm:0,cp:0,nw:0,fr:0,ud:0,ub:0,ld:0,lt:-99,qm:0,qi:-1,iv:0,di:0,lj:0});if(j.jefe){const p=s.P[i];p.jf=1;p.vi=1;p.vd=j.vida||260;p.e='jq';p.y=52;p.pl=-1;p.x=m*.55;p.d=-1;p.n=0;p.f2=0;p.tx=0;p.ty=0;p.ug='';s.jefe=1;s.nj=j.nivel|0}});return s}
const vivo=p=>p.e!=='mu'&&!p.sal,suelo=p=>p.pl>=0;
let EV=null;const ev=(k,p,a,b)=>{if(EV)EV.push([k,p?p.i:-1,a===undefined?0:a,b===undefined?0:b])};
function carga(p,q){if(p.m>=100)return;p.m=Math.min(100,p.m+q);if(p.m>=100)ev('llena',p)}
function est(p,e){p.e=e;p.t=0;if(e!=='a')p.g=''}
const rival=(s,p)=>{let b=null,q=1e9;for(const z of s.P)if(z!==p&&vivo(z)&&z.e!=='re'){const r=Math.abs(z.x-p.x)+Math.abs(z.y-p.y)*.8;if(r<q){q=r;b=z}}return b};
function ataca(s,p,k){const m=M(p,k);if(!hor(p.bd|(p.pa&15))&&k[0]!=='g'&&!'3U'.includes(k.slice(-1))&&k!=='b'){const z=rival(s,p);if(z&&Math.abs(z.x-p.x)<(k==='s1'?260:80)&&Math.abs(z.y-p.y)<90&&Math.abs(z.x-p.x)>4)p.d=z.x>p.x?1:-1}p.e='a';p.g=k;p.t=0;p.ya=0;p.nh=0;p.cu=0;p.ca=0;p.bu='';p.inv=p.inv>30?0:p.inv;
  if(m.salto){p.vy=m.salto;p.pl=-1}
  if(k==='s3'){p.ur=1;if(m.sube){p.vy=m.sube;p.pl=-1}p.fr=0}
  if(k[0]==='s')ev('esp',p,k);else if(k==='U'){p.m=0;p.inv=50;s.cong=44;s.cin=p.i;ev('super',p)}else ev('aire',p,k)}
const LET={j1:'j',j2:'j',j3:'J',s1:'1',s2:'2',s3:'3',s4:'4',gA:'g',gR:'g',gU:'g',gB:'g'};
/* el golpe. q = datos, dir = para dónde */
function pega(s,z,p,q,dir,esp,k){
  if(!vivo(z)||z.inv>0||z.e==='re')return false;if(z.jf)return pegaJefe(s,z,p,q,dir,esp,k);
  if(z.e==='g'&&z.t<=5){z.sl=6;if(!esp){p.sl=16;p.vx=-dir*2}z.inv=8;z.es=Math.min(100,z.es+12);carga(z,8);p.ct=0;ev('perfecto',z);return true}
  if(z.e==='g'||z.e==='eg'){z.es-=q.dm*(esp?2.2:3)+2;z.sl=4;if(!esp)p.sl=4;z.vx=dir*Math.min(4,1+q.dm*.25);p.ct=0;if(z.es<=0){z.es=45;est(z,'ma');z.st=110;z.vy=5;z.pl=-1;ev('rompe',z)}else{est(z,'eg');z.st=7+(q.dm*.5|0);ev('cubre',z,Math.round(z.x-dir*16),Math.round(z.y+54))}return true}
  const encad=z.st>0&&(z.e==='h'||z.e==='l'||z.e==='ma')&&p.rv===z.i;if(!encad){p.rt='';p.cv=0;z.cb=0}
  p.rv=z.i;p.cv++;z.cb++;const c=LET[k]||(k||'');const nue=c&&!(k&&k[0]==='s'&&p.rt.slice(-1)===c)&&!(esp&&!k);if(nue)p.rt=(p.rt+c).slice(-8);
  let ff=1;for(let i=1;i<Math.min(z.cb,10);i++)ff*=.93;const cg=1+(p.e==='a'?p.ca:0)*.0068;const dm=q.dm*ff*cg*(p.fu>0?1.25:1)*(z.di>0?1.2:1);if(q.qm){z.qm=Math.max(z.qm,q.qm);z.qi=p.i}if(q.iv){z.iv=q.iv;ev('mareo',z)}if(q.di){z.di=q.di;ev('diag',z)}z.pc=Math.min(999,z.pc+dm);if(p.g!=='U'&&!q.sup)carga(p,dm*.62);carga(z,dm*.4);
  let kb=(q.kb+q.kg*(s.plano?26+Math.min(34,z.pc*.26):z.pc)/100*(1+q.dm*.012))*cg*(p.fu>0?1.1:1)/H[z.id].pe,ruta='';
  if(nue)for(const r of H[p.id].ru)if(p.rt.endsWith(r[0])){ruta=r[1];z.pc+=6;carga(p,10);kb=kb*1.18+1.2}
  const noq=s.plano&&z.pc>=mp(s).vida;if(noq){z.pc=mp(s).vida;kb=Math.max(kb,9.5)}
  if(!noq&&z.e==='a'&&M(z,z.g).arm&&kb<(M(z,z.g).arm>1?99:9)){z.sl=5;ev('pega',z,Math.round(dm*10),q.s||'pina');return true}
  const a=q.an;let vx=a[0]*kb*dir,vy=a[1]*kb;z.ul=p.i;
  if(z.e==='ga'&&z.pr>=0){const w=s.P[z.pr];if(w.e==='ad')est(w,'q')}
  const lag=Math.max(3,Math.min(13,2+dm*.55+kb*.28|0));z.sl=lag;if(!esp)p.sl=Math.min(lag,10);
  if(!noq&&q.mar&&suelo(z)){est(z,'ma');z.st=Math.max(20,q.mar-z.cb*8);z.vx=dir*.8}
  else{if(vy<0&&suelo(z)){vy=-vy*.86}
    z.st=Math.max(6,(9+kb*2.75)*(1-Math.min(.45,(z.cb-1)*.045))|0);const lev=kb>2.9||!suelo(z);est(z,lev?'l':'h');z.vx=vx;z.vy=vy;if(lev){z.pl=-1;z.y+=.1}z.d=-dir||1}
  if(noq){z.mo=1;z.inv=200;z.st=90;if(z.vy<4)z.vy=6.5;z.sl=14;if(!esp)p.sl=14;ev('nocaut',z)}
  z.av=0;z.cm=0;ev('pega',z,Math.round(dm*10),q.s||'pina');if(ruta)ev('ruta',p,ruta,z.i);if(kb>10.5)ev('fuerte',z,Math.round(kb*10));
  return true}
const JAN=54,JAL=30,an_=z=>z.jf?JAN:0,al_=z=>z.jf?JAL:0;
function pegaJefe(s,z,p,q,dir,esp,k){if(z.e==='jx'||s.fase!=='pelea')return false;
  if(s.f-(p.jh===undefined?-99:p.jh)>46){p.rt='';p.cv=0}p.jh=s.f;p.rv=z.i;p.cv++;const c=LET[k]||(k||'');if(c&&!(k&&k[0]==='s'&&p.rt.slice(-1)===c)&&!(esp&&!k))p.rt=(p.rt+c).slice(-8);
  const dm=q.dm*(1+(p.e==='a'?p.ca:0)*.0068)*(p.fu>0?1.25:1)*(z.e==='jd'?1.35:1)*(p.g==='U'||q.sup?.72:1);z.pc=Math.min(z.vd,z.pc+dm);if(p.g!=='U'&&!q.sup)carga(p,dm*.55);
  for(const r of H[p.id].ru)if(c&&p.rt.endsWith(r[0])){z.pc=Math.min(z.vd,z.pc+8);carga(p,8);ev('ruta',p,r[1],z.i)}
  z.ul=p.i;if(!esp)p.sl=Math.min(8,2+dm*.45|0);if(z.e!=='ja')z.sl=Math.min(5,1+dm*.3|0);z.x+=dir*Math.min(5,dm*.25);z.hi=8;ev('pega',z,Math.round(dm*10),q.s||'pina');
  if(z.pc>=z.vd){est(z,'jx');z.sl=0;s.T=s.T.filter(b=>b.p!==z.i);s.cong=16;ev('jmuere',z)}return true}
/* lo que hace el jefe. ra: más chico, más rápido */
const JAT=['cae','emb','pun','llu','gri','lat'];
function pasoJefe(s,p){const z=s.P[0],mm=mp(s),nj=s.nj|0,ra=[1.3,.98,.78][nj]*(p.f2?.86:1),R=n=>Math.round(n*ra),dmj=[.75,1.2,1.5][nj];if(p.inv>0)p.inv--;if(p.hi>0)p.hi--;if(p.sl>0){p.sl--;return}p.t++;const t=p.t,lm=mm.m;
  const va=(x,y,k)=>{p.x+=(x-p.x)*k;p.y+=(y-p.y)*k},cl=x=>Math.max(-lm+34,Math.min(lm-34,x)),toca_=(rx,ry0,ry1,q)=>{if(z.e==='mu'||z.e==='re'||z.inv>0||p.ya)return false;if(Math.abs(z.x-p.x)>rx+12||z.y>p.y+ry1||z.y+88<p.y+ry0)return false;if(pega(s,z,p,q,z.x>=p.x?1:-1,1)){p.ya=1;return true}return false};
  const G_=(dm,kb,kg,an,mar)=>({dm:dm*dmj,kb,kg,an,mar,s:'zas'}),fin=st=>{if(st){est(p,'jd');p.st=st}else est(p,'jq')};
  if(p.e==='jx'){z.inv=Math.max(z.inv,3);p.y+=(70-p.y)*.05;p.x*=.98;if(t%9===0)ev('jroto',p,t);if(t>=120){p.vi=0;p.e='mu';ev('jfin',p)}return}
  if(p.e==='jd'){p.y+=(6-p.y)*.2;if(--p.st<=0)est(p,'jq');return}
  if(p.e==='jq'){if(z.x<p.x-8)p.d=-1;else if(z.x>p.x+8)p.d=1;const sd=p.x>z.x?1:-1;let x=z.x+sd*150;if(Math.abs(x)>lm-10)x=z.x-sd*150;va(cl(x),46+Math.sin(s.f*.06)*13,.045);
    if(!p.f2&&p.pc>=p.vd*.5){p.f2=1;p.inv=40;s.T=s.T.filter(b=>b.p!==p.i);if(!s.or)s.ot=s.f+70;ev('jfase',p);p.ug='bor';est(p,'ja');p.g='bor';p.ya=0;ev('jav',p,'bor');return}
    if(t>R(p.n<1?40:58)){const L=p.f2?JAT.concat('bor','emb'):JAT;let k=L[azar(s)*L.length|0];if(k===p.ug)k=L[(L.indexOf(k)+1)%L.length];if((z.y<-20||z.e==='re'||z.e==='bo')&&(k==='cae'||k==='lat'||k==='bor'))k='pun';p.ug=k;p.n++;est(p,'ja');p.g=k;p.ya=0;p.c=0;p.tx=p.x>=0?1:-1;ev('jav',p,k)}return}
  switch(p.g){
   case'cae':{const a=R(50),b=a+R(13);if(t<a){va(cl(z.x),206,.10)}else if(t<b){p.y+=1.2}else{p.y-=25;toca_(JAN-4,-14,80,G_(13,5.2,4.4,[.5,.86]));if(p.y<=0){p.y=0;ev('jgolpe',p,Math.round(p.x));if(!p.ya&&suelo(z)&&z.pl===0&&Math.abs(z.x-p.x)<152&&z.inv<=0)pega(s,z,p,G_(5,4.6,1.4,[.4,.92]),z.x>=p.x?1:-1,1);fin(R(nj===2?48:62))}}break}
   case'emb':{const a=R(40),b=a+R(15),X_=p.tx*(lm+66);p.d=-p.tx;if(t<a)va(X_,2,.13);else if(t<b){p.x=X_+p.tx*Math.min(16,(t-a)*1.4)}else{p.x-=p.tx*(p.f2?13.5:11.5);p.y=2;toca_(JAN-8,0,84,G_(11,5,4,[.62,.78]));if(p.x*p.tx<-(lm+70))fin(0)}break}
   case'pun':{const a=R(34),c=R(15),n=p.f2?5:3,X_=p.tx*(lm*.78);p.d=-p.tx;va(X_,30,.10);if(t>=a&&(t-a)%c===0&&p.c<n){tiro(s,p,'punto',{x:p.x+p.d*52,y:74,vx:p.d*(3.1+p.c*.55),vy:1.5+p.c*.8});p.c++;ev('jtira',p)}if(p.c>=n&&t>a+c*n+R(20))fin(0);break}
   case'llu':{const a=R(34),n=p.f2?9:6,c=R(17);va(0,172,.09);if(t===a){for(let i=0;i<n;i++)s.T.push({k:'cae',n:s.nt++,p:p.i,x:0,y:0,vx:0,vy:0,d:1,t:-1-i*c,ya:0,c:z.i,h:i,q:'msj',dm:7*dmj,kg:3,ox:i%2?(azar(s)-.5)*190:0});ev('jtira',p)}if(t>a+n*c+R(26))fin(0);break}
   case'gri':{const a=R(44),v=6.4,mx=p.f2?230:185;if(t<a)va(cl(z.x+(p.x>z.x?96:-96)),34,.05);if(t===a)ev('jonda',p,mx);if(t>=a){const r=(t-a)*v;if(!p.ya&&z.inv<=0&&vivo(z)&&z.e!=='re'){const q=Math.hypot(z.x-p.x,z.y+44-(p.y+50));if(Math.abs(q-r)<20&&r<mx){pega(s,z,p,G_(3,1.6,0,[.6,.5],68),z.x>=p.x?1:-1,1);p.ya=1}}if(r>mx+30)fin(0)}break}
   case'lat':{const a=R(24),c=R(46),k=(t-1)%c,i=(t-1)/c|0;if(i>=(p.f2?4:3)){fin(R(34));break}if(k===0)p.ya=0;if(k<a){va(cl(z.x+(p.x>z.x?104:-104)),70,.09);p.d=z.x>p.x?1:-1;p.tx=z.x;p.ty=Math.max(0,z.y)}else if(k<a+9){p.x+=(p.tx-p.x)*.34;p.y+=(p.ty+4-p.y)*.34;toca_(JAN-14,-16,78,G_(7,3.8,3,[.72,.66]))}if(k===a)ev('jpun',p);break}
   case'bor':{const a=R(34),b=a+R(24);if(t<a)p.inv=2;if(t===a){p.x=cl(z.x-z.d*74);p.y=Math.max(0,z.y)+8;p.d=z.x>p.x?1:-1;ev('jvuelve',p)}if(t===b){ev('jgolpe',p,Math.round(p.x),1)}if(t>=b&&t<b+7)toca_(96,-20,120,G_(11,5.2,4,[.6,.8]));if(t>b+R(20))fin(R(30));break}
   default:fin(0)}}
function tiro(s,p,k,c){const q=TIRO[k];s.T.push(Object.assign({k,n:s.nt++,p:p.i,x:p.x+p.d*24,y:p.y+q.h,vx:p.d*(q.vx||0),vy:q.vy||0,d:p.d,t:0,ya:0,c:0,h:0},c||{}))}
function activo(s,p,m){
  if(m.tira){const k=m.tira;if(k==='papel')for(let i=-1;i<2;i++)tiro(s,p,k,{vy:i*.7});else if(k==='dron'){s.T=s.T.filter(b=>!(b.k==='dron'&&b.p===p.i));tiro(s,p,k,{x:p.x})}else tiro(s,p,k);ev('tira',p,k)}
  if(m.come){p.pc=Math.max(0,p.pc-8);p.fu=300;ev('come',p)}
  if(m.fu){p.fu=m.fu;ev('fuerza',p)}
  if(m.onda)ev('onda',p,m.onda);
  if(m.centro){tiro(s,p,m.centro,{x:0,y:0,vx:0});ev('centro',p,m.centro)}
  if(m.viento)ev('viento',p,m.viento);
  if(m.lluvia){const l=s.P.filter(z=>z!==p&&vivo(z));const tot=m.cant*Math.max(1,m.lluvia==='diapo'?1:l.length)+(m.lluvia==='diapo'?(l.length-1)*2:0);for(let i=0;i<tot&&l.length;i++)s.T.push({k:'cae',n:s.nt++,p:p.i,x:0,y:0,vx:0,vy:0,d:1,t:-1-(i*(m.cadaL||4)),ya:0,c:l[i%l.length].i,h:0,q:m.lluvia,dm:m.dm,kg:m.kg,...(m.radio?{r:m.radio,qm:m.qm||0}:{})})}
  if(m.grito){ev('grito',p);for(const z of s.P)if(z!==p&&Math.abs(z.x-p.x)<m.grito&&Math.abs(z.y-p.y)<(m.gy||190))pega(s,z,p,{dm:m.dm,kb:m.gk||6.6,kg:m.kg,an:[.78,.68],s:'zas'},z.x>=p.x?1:-1,1)}
  if(m.manada){for(let i=0;i<m.manada;i++)tiro(s,p,m.bicho||'huanaco',{x:p.x-p.d*(290+i*(m.bicho==='caballo'?92:50)),y:30});ev('manada',p)}
  if(m.cruza){tiro(s,p,'moto',{x:p.x-p.d*380,y:20});tiro(s,p,'moto',{x:p.x+p.d*960,y:20,d:-p.d,vx:-p.d*TIRO.moto.vx});ev('auto',p)}
  if(m.auto){tiro(s,p,'auto',{x:p.x-p.d*380,y:24});ev('auto',p)}}
function pasoTiros(s){const mm=mp(s);
  for(const b of s.T){b.t++;const p=s.P[b.p],q=TIRO[b.k];
    if(b.k==='cae'){if(b.t===0){const z=s.P[b.c];b.x=z.x+(azar(s)-.5)*10+(b.ox||0);b.y0=Math.max(-40,z.y)}if(b.t>0&&b.t<13){const z=s.P[b.c];b.x+=Math.max(-3,Math.min(3,z.x-b.x))}if(b.t===22&&!b.ya){b.ya=1;ev('cayo',null,Math.round(b.x),b.q);for(const z of s.P)if(z!==p&&Math.abs(z.x-b.x)<(b.r||42)+an_(z)&&(z.jf||z.y-b.y0<100&&z.y-b.y0>-50))pega(s,z,p,{dm:b.dm,kb:b.dm>20?6.8:3.8,kg:b.kg,an:[.45,.9],qm:b.qm|0,s:'zas'},z.x>=p.x?1:-1,1)}if(b.t>38)b.f=1;continue}
    if(b.k==='dron'){const z=rival(s,p);if(z){b.x+=Math.max(-2.6,Math.min(2.6,z.x-b.x));b.y+=Math.max(-2.2,Math.min(2.2,z.y+118-b.y))}b.c++;if(b.c>=48&&z&&Math.abs(z.x-b.x)<16&&z.y>-60){b.c=0;b.h++;b.ti=8;ev('rayo',null,Math.round(b.x));pega(s,z,p,{dm:3,kb:3,kg:.6,an:[.1,1],s:'zas'},z.x>=p.x?1:-1,1)}if(b.ti>0)b.ti--;if(b.h>=3||b.t>q.vida||p.e==='mu'||p.e==='re')b.f=1;continue}
    if(q.ex){for(const e of q.ex)if(b.t===e[0]){ev(b.k==='drop'?'exdrop':'exparri',null,Math.round(b.x),e[1]);for(const z of s.P)if(z!==p&&Math.hypot(z.x-b.x,z.y+10-b.y)<e[1]+an_(z))pega(s,z,p,{dm:e[2],kb:e[3],kg:e[4],an:[.62,.82],qm:e[5]|0,sup:1,s:'zas'},z.x>=b.x?1:-1,1)}if(b.k==='drop'&&b.t%28===0&&b.t<112)ev('cuenta',null,4-b.t/28);if(b.t>q.vida)b.f=1;continue}
    if(b.k==='like'){const z=rival(s,p);if(z){b.vx+=Math.max(-.2,Math.min(.2,(z.x-b.x)*.02));b.vx=Math.max(-4.6,Math.min(4.6,b.vx));b.vy+=Math.max(-.24,Math.min(.24,(z.y+50-b.y)*.02));b.vy=Math.max(-3.2,Math.min(3.2,b.vy));b.d=b.vx>=0?1:-1}}
    if(b.k==='lana')for(const c of s.T)if(c!==b&&c.p!==b.p&&!c.f&&c.k!=='cae'&&!TIRO[c.k].sup&&!TIRO[c.k].ex&&Math.abs(c.x-b.x)<34&&Math.abs(c.y-b.y)<44){c.f=1;carga(p,10);ev('absorbe',null,Math.round(b.x),Math.round(b.y))}
    b.x+=b.vx;b.y+=b.vy;if(q.bota&&b.vy<0){let su=Math.abs(b.x)<mm.m&&b.y<q.r&&b.y>-16?0:-1e4;for(const w of mm.pl)if(Math.abs(b.x-w.x)<w.w/2+4&&b.y<w.y+q.r&&b.y>w.y-10)su=w.y;if(su>-1e4){b.y=su+q.r;b.vy=q.bota;ev('bota',null,Math.round(b.x),Math.round(b.y))}}if(q.moja&&b.vy<0&&b.y<8&&b.y>-14&&Math.abs(b.x)<mm.m){b.f=1;ev('salpica',null,Math.round(b.x),8)}
    if(b.k==='oveja'||b.k==='caballo'){const h=(b.t+b.n*9)%30;b.y=30+(h<15?h:30-h)*(b.k==='oveja'?2.2:1.2)}if(b.k==='huanaco'){const h=(b.t+b.n*9)%30;b.y=30+(h<15?h:30-h)*2.6}if(q.g)b.vy-=q.g;if(q.cae){if(Math.abs(b.x)>mm.m){b.vy-=.5}else if(b.y<=q.h&&b.y>q.h-14){b.y=q.h;b.vy=0}else b.vy-=.5}else if(b.k==='punto'&&b.y<13&&b.y>-14&&b.vy<0&&Math.abs(b.x)<mm.m+6){b.y=13;b.vy=5.6}else if(b.k==='golf'&&b.y<8&&b.y>-12&&b.vy<0&&Math.abs(b.x)<mm.m){b.y=8;b.vy=-b.vy*.62}
    if(b.c>0)b.c--;
    for(const z of s.P){if(z===p||b.f||!vivo(z))continue;if(Math.abs(z.x-b.x)>q.r+13+an_(z)||b.y+(q.al||0)<z.y-14-al_(z)||b.y>z.y+96+al_(z))continue;if(z.inv>0||z.e==='re')continue;const kk={vinilo:'s1',papel:'s1',golf:'s1',perro:'s2',lana:'s1',chimi:'s1',bocha:'s1',corte:'s1',like:'s1'}[b.k];
      if(b.k==='audio'){if(b.c>0)continue;const u=b.h>=q.gp-1;if(pega(s,z,p,u?{dm:3,kb:4.4,kg:2.6,an:[.8,.6],s:'zas'}:q,b.d,1)){b.h++;b.c=q.cada;b.x-=b.vx*.6;if(u)b.f=1}continue}
      if(b.ya&(1<<z.i))continue;if(pega(s,z,p,q,b.d,1,kk)){b.ya|=1<<z.i;if(q.moja)ev('salpica',null,Math.round(b.x),Math.round(b.y));if(!q.pasa)b.f=1}}
    if(b.t>q.vida||Math.abs(b.x)>mm.fx+420||b.y<mm.fb)b.f=1}
  s.T=s.T.filter(b=>!b.f);
  // la manija: un orbe que flota; el que lo rompe tiene el súper
  if(s.fase==='pelea'&&!s.or&&s.f>s.ot){s.or={x:(azar(s)-.5)*mm.m*1.2,y:190,vx:.9,vy:.35,h:14,t:0,sl:0};ev('orbe')}
  const r=s.or;if(r){r.t++;if(r.sl>0)r.sl--;r.x+=r.vx;r.y+=r.vy;if(r.x>mm.m*.9)r.vx=-Math.abs(r.vx);if(r.x<-mm.m*.9)r.vx=Math.abs(r.vx);if(r.y>210)r.vy=-.4;if(r.y<96)r.vy=.4;if(r.t%97===0&&azar(s)<.5)r.vx=-r.vx;if(r.t>1100){s.or=null;s.ot=s.f+900;ev('orbeva')}}}
function control(s,p,i){const n=i&~p.pa;p.nw=n;if(n&E)p.tk=s.f;
  if(p.bt>0&&!p.sl&&--p.bt===0)p.bu='';if(p.ct>0&&--p.ct===0)p.c=0;
  if(n&P){p.bu='P';p.bt=11;p.bd=i&15}if(n&K){p.bu='K';p.bt=9;p.bd=i&15}if(n&S){p.bu='S';p.bt=11;p.bd=i&15}if(n&J){p.bu='J';p.bt=10}if(n&Z&&p.m>=100){p.bu='Z';p.bt=14}
  if(n&(L|D)){const w=n&L?-1:1;if(p.ld===w&&s.f-p.lt<13)p.rn=1;p.ld=w;p.lt=s.f}if(!(i&(L|D)))p.rn=0;p.pa=i}
const hor=b=>(b&D?1:0)-(b&L?1:0);
function lanza(s,p){ // elige el golpe según botón y dirección. true si salió algo
  const b=p.bu,v=p.bd|(p.pa&15),w=hor(v),en=suelo(p);if(!b||b==='J')return false;
  if(b==='Z'){if(p.m>=100){ataca(s,p,'U');return true}p.bu='';return false}
  if(b==='S'){
    const k=v&U?'s3':v&B?'s4':w?'s2':'s1';if(k==='s3'&&p.ur){p.bu='';return false}if(w&&k!=='s4')p.d=w;ataca(s,p,k);return true}
  if(b==='K'){if(en){if(w)p.d=w;ataca(s,p,v&U?'y':v&B?'z':'x');return true}}
  if(en){if(v&U){ataca(s,p,'u');return true}if(v&B){ataca(s,p,'d');return true}
    if(w){const co=p.e==='c'&&Math.abs(p.vx)>2.6&&w===p.d&&p.t>9;p.d=w;ataca(s,p,co?'h':'t');return true}
    const c=p.ct>0?p.c:0;ataca(s,p,c===1?'j2':c===2?'j3':'j1');p.c=c>=2?0:c+1;p.ct=p.c?26:0;return true}
  ataca(s,p,v&U?'a':v&B?'v':w?(w===p.d?'f':'b'):'n');return true}
/* salto de persecución: si venís de pegar, el salto va a buscar al rival */
function persigue(s,p){const z=p.rv>=0?s.P[p.rv]:null;if(!z||z.st<4||z.e!=='l'||z.sl>0&&0)return;const T=11,dx=z.x+z.vx*T*.9-p.x,dy=z.y+z.vy*T-.15*T*T-p.y;if(Math.abs(dx)>210||dy>190||dy<-90)return;p.d=dx>=0?1:-1;const q=(dx-p.d*22)/T;p.vx=Math.max(-7,Math.min(7,q));p.vy=Math.max(5,Math.min(12.4,(dy-14)/T+GR*T*.5));p.pg=16;ev('persigue',p)}
function salta(s,p){const h=H[p.id],con=p.e==='a'&&p.nh>0;if(suelo(p)){p.vy=9.5*h.sal;p.pl=-1;p.y+=.1;est(p,'s');p.bu='';if(con)persigue(s,p);ev('salta',p);return true}if(p.jr>0){p.jr--;p.vy=10.9*h.sal;const w=hor(p.pa);if(w)p.vx=w*3.1;est(p,'s');p.dj=1;p.bu='';p.fx=0;if(con)persigue(s,p);ev('salta2',p);return true}p.bu='';return false}
function decide(s,p,i){const h=H[p.id],w=hor(i);
  if(p.e==='a'){const m=M(p,p.g),con=p.nh>0&&p.t>=m.a+1,k=p.g; // cancelar si pegó
    if(con&&p.bu){if(p.bu==='J'&&!m.agarre&&k[0]!=='s'&&'xyz'.indexOf(k)<0&&(suelo(p)||p.jr>0)){salta(s,p);return}
      if((p.bu==='S'&&k[0]!=='s'&&k!=='U'&&'xyz'.indexOf(k)<0)||(p.bu==='Z'&&k!=='U')){lanza(s,p);return}
      if(p.bu==='P'&&('j1 j2 j3 t d u'.split(' ').includes(k))&&suelo(p)){const v=p.bd,a=p.g;if(k==='j1'||k==='j2'||v&(U|B)||(w&&k!=='t')){if(!((k==='u'&&v&U)||(k==='d'&&v&B))){lanza(s,p);return}}}
      if(p.bu==='P'&&m.aire&&p.t>=m.a+2){const v=p.bd,q=v&U?'a':v&B?'v':hor(v)?(hor(v)===p.d?'f':'b'):'n';if(q!==k){lanza(s,p);return}}
      if(p.bu==='K'&&suelo(p)&&'j1 j2 t d u'.split(' ').includes(k)){lanza(s,p);return}}
    return}
  if(p.e==='bo'){p.vx=p.vy=0;if(p.t>12&&(p.bu==='J'||i&U)){p.bu='';p.vy=9;p.jr=1;p.x+=p.d*4;est(p,'s');p.inv=8;ev('salta',p)}else if(p.t>12&&(w===p.d||p.bu==='P')){p.x=p.d*-1*(mp(s).m-20);p.y=0;p.pl=0;est(p,'lv');p.inv=16;p.bu=''}else if(p.t>12&&(i&B||w===-p.d)||p.t>150){p.y-=12;est(p,'s');p.bo=40}return}
  if(p.e==='re'){if(p.t>30&&(i&~E||p.t>150)){est(p,'s');p.inv=100}return}
  if(!(p.e==='q'||p.e==='c'||p.e==='s'||p.e==='g'))return;
  if(p.e==='g'){if(p.bu==='P'){ataca(s,p,'ag');return}if(p.bu==='J'){salta(s,p);return}if(p.nw&(L|D)){p.d=w||p.d;est(p,'ro');p.vx=w*5.4;p.inv=0;ev('aire',p);return}if(p.nw&B&&p.pl>0){cae(p);return}if(!(i&E))est(p,'q');p.vx*=.7;p.es-=.32;if(p.es<=0){p.es=45;est(p,'ma');p.st=110;ev('rompe',p)}return}
  if(p.bu==='J'){if(salta(s,p))return}
  if(p.bu&&lanza(s,p))return;
  if(suelo(p)){if(i&E){est(p,'g');return}
    if(p.nw&B&&p.pl>0){cae(p);return}
    if(w){if(p.d!==w){p.d=w;p.vx*=.5}const le=i&DES&&!p.rn,mx=h.vel*(p.rn?1.24:le?.38:1)*(p.fu>0?1.1:1),so=Math.abs(p.vx)-mx;if(so>0)p.vx-=Math.sign(p.vx)*Math.min(so,.35);else{p.vx+=w*(p.rn?.6:le?.13:.36);if(p.vx*w>mx)p.vx=w*mx}if(p.e!=='c')est(p,'c')}else{p.eb=0;p.vx*=.80;if(p.e!=='q')est(p,'q')}}
  else{if(p.pg>0){p.pg--;return}if(p.nw&E&&!p.av){p.av=1;est(p,'ed');p.vx=w*4.6;p.vy=i&U?4.6:i&B?-4:Math.max(p.vy,1);ev('aire',p);return}
    if(w){p.vx+=w*.36;const mx=h.vel*1.04;if(Math.abs(p.vx)>mx)p.vx=Math.abs(p.vx)>mx+.4?p.vx*.96:w*mx}else p.vx*=.965;if(p.nw&B&&p.vy<2)p.fx=1}}
function cae(p){p.pl=-1;p.y-=4;p.vy=-1.4;p.cp=8;est(p,'s')}
function pasoGolpe(s,p){const m=M(p,p.g),t=p.t,w=hor(p.pa);
  if(m.cg&&t===m.cg&&p.pa&K&&p.ca<54){p.ca++;p.t--;p.vx*=.6;if(p.ca===1)ev('carga',p);return}
  if(suelo(p)){if(m.mv&&t>=(m.a>8?m.a-4:0)&&t<=m.z)p.vx=(m.atras?1:1)*p.d*m.mv;else p.vx*=.74}else{if(p.pg>0&&m.aire)p.pg--;else if(m.aire||p.g==='s3'||!m.mv){if(w){p.vx+=w*(p.g==='s3'?.5:.28);const mx=p.g==='s3'?4.2:H[p.id].vel*.96;if(Math.abs(p.vx)>mx)p.vx=w*mx}}else if(t<=m.z)p.vx=p.d*m.mv*.9}
  if(m.mv&&p.g==='s2'&&!suelo(p)&&!m.salto&&t<m.z)p.vy=Math.max(p.vy,-.6);
  if(m.lag){if(t<m.lag&&!suelo(p))p.vy=Math.max(p.vy,0);if(t===m.lag){ev('lag',p,Math.round(p.x),Math.round(p.y));if(m.tp){const v=p.pa;let dx=hor(v),dy=1;p.x+=dx*m.tp*.72;p.y+=m.tp*(dx?.82:1);p.pl=-1;p.vy=2.4;p.vx=dx*1.6}else{const z=rival(s,p);if(z&&Math.abs(z.x-p.x)<330&&z.y>-90){p.d=z.d||1;p.x=z.x-p.d*32;p.y=z.y;p.pl=z.pl;p.vy=z.vy;p.vx=z.vx*.5;p.d=z.x>=p.x?1:-1}}p.inv=Math.max(p.inv,7);ev('lag',p,Math.round(p.x),Math.round(p.y))}}
  if(m.cura&&t>=m.a&&t<=m.z)p.pc=Math.max(0,p.pc-m.cura/(m.z-m.a+1));
  if(m.re2&&t===m.re2[0]){p.vy=m.re2[1];p.pl=-1;ev('rebota',p)}
  if(m.dia&&t<m.a+9)p.vx=p.d*m.dia;
  if(m.rastro&&t>m.a&&t<=m.z&&t%5===0)tiro(s,p,'estela',{x:p.x-p.d*26,y:p.y+12});
  if(m.viento&&t>=m.a&&t<=m.z)for(const z of s.P){if(z===p||!vivo(z)||z.inv>0||z.e==='re'||z.e==='bo')continue;const dx=(z.x-p.x)*p.d;if(dx<4||dx>m.viento+an_(z)||Math.abs(z.y-p.y)>26+dx*.42)continue;if(z.jf){if((t-m.a)%8===0)pega(s,z,p,{dm:2.2,kb:0,kg:0,an:[1,0],s:'pina'},p.d,1);continue}const f=1-dx/(m.viento*1.5);z.x+=p.d*5.4*f*(z.e==='g'||z.e==='eg'?.45:1);z.ul=p.i;if(!suelo(z))z.vx+=p.d*.22*f;if((t-m.a)%6===0&&z.e!=='g'&&z.e!=='eg'){const l=s.plano?mp(s).vida-1:999;if(z.pc<l)z.pc=Math.min(l,z.pc+1.1*f+.3);carga(p,1.4);ev('sopla',z)}}
  if(t===m.a)activo(s,p,m);
  if(m.x&&t>=m.a&&t<=m.z){if(m.gp&&t>m.a&&(t-m.a)%m.cada===0)p.ya=0;
    const or=s.or;if(or&&!or.sl&&!m.agarre){const dx=(or.x-p.x)*p.d;if(dx>-(m.bx||14)-16&&dx<m.x+20&&or.y>p.y+m.lo-22&&or.y<p.y+m.hi+22){or.h-=m.dm;or.sl=10;or.vx=p.d*1.6;ev('orbepega',null,Math.round(or.x),Math.round(or.y));if(or.h<=0){s.or=null;s.ot=s.f+1500;carga(p,60);ev('orberompe',p)}}}
    for(const z of s.P){if(z===p||p.ya&(1<<z.i)||!vivo(z))continue;const dx=(z.x-p.x)*p.d;if(dx<-(m.bx||8)-12-an_(z)||dx>m.x+12+an_(z))continue;if(p.y+m.hi<z.y-al_(z)||p.y+m.lo>z.y+90+al_(z))continue;
      if(m.agarre&&(suelo(p)||p.g==='ag')){if(z.jf||z.inv>0||!suelo(z)||'l p re ad bo ma'.split(' ').includes(z.e))continue;est(p,'ga');p.pr=z.i;est(z,'ad');z.pr=p.i;z.d=-p.d;p.lj=m.x>80?1:0;ev('agarra',p);return}
      if(m.agarre&&p.g==='ag')continue;const ult=m.gp&&t+m.cada>m.z;let q=m;if(m.gp){q=o(m,{});if(ult&&m.fin){q.kb=m.fin[0];q.kg=m.fin[1];q.dm=m.dm+1.5}else if(m.sube){q.kb=Math.max(3,p.vy*.8+1.2);q.kg=0}}if(m.dulce&&dx>=m.dulce.x){q=o(m,m.dulce);ev('dulce',z)}
      const dir=m.rev?p.d:(m.bx&&m.an[0]<.95&&m.bx>=m.x*.7)?(z.x>=p.x?1:-1):p.d;if(pega(s,z,p,q,dir,0,p.g)){p.ya|=1<<z.i;p.nh++;if(m.gp&&!ult&&m.mv&&z.e==='l')z.vx=p.vx}}}
  if(t>=m.d){if(suelo(p))est(p,'q');else{est(p,p.g==='s3'?'cl':'s')}}}
function pared(s,p,mm){const l=mm.m-13;if(p.x>l||p.x<-l){const d=p.x>0?1:-1;p.x=d*l;if(p.e==='l'&&p.vx*d>3.2){p.vx*=-.5;p.vy=Math.max(p.vy,3);p.pl=-1;ev('pared',p,Math.round(p.x),Math.round(p.y))}else p.vx=0}if(p.y>mm.fy){p.y=mm.fy;p.vy=-Math.abs(p.vy)*.3}}
function fisica(s,p){const mm=mp(s);if(p.e==='bo'||p.e==='re'||p.e==='ad'){return}
  if(p.cp>0)p.cp--;if(p.bo>0)p.bo--;
  if(!suelo(p)){const st=p.e==='l';const g=st?.3:p.e==='ed'?.1:GR;p.vy-=g;const mx=p.fx?RAP:CAE;if(!st&&p.vy<-mx)p.vy=-mx;if(st){const w=hor(p.pa);p.vx=p.vx*.982+w*.09;if(p.pa&U)p.vy+=.05;if(p.pa&B)p.vy-=.05}
    const y0=p.y;p.x+=p.vx;p.y+=p.vy;
    if(s.plano)pared(s,p,mm);
    if(p.vy<=0){if(y0>=0&&p.y<=0&&Math.abs(p.x)<mm.m+6){p.y=0;p.pl=0;toca(s,p)}else if(!(p.cp>0)&&!(p.pa&B&&p.e==='s'&&p.fx))for(let k=0;k<mm.pl.length;k++){const q=mm.pl[k];if(y0>=q.y&&p.y<=q.y&&Math.abs(p.x-q.x)<q.w/2+4){p.y=q.y;p.pl=k+1;toca(s,p);break}}}
    // borde
    const ax=Math.abs(p.x);if(!s.plano&&!suelo(p)&&(p.e==='s'||p.e==='cl'||(p.e==='a'&&p.g==='s3'&&p.vy<2))&&p.vy<3&&!p.bo&&ax>mm.m-14&&ax<mm.m+46&&p.y<-6&&p.y>-128&&!(p.pa&B)){const sd=p.x>0?1:-1;for(const z of s.P)if(z!==p&&z.e==='bo'&&z.x*sd>0){est(z,'s');z.vy=6;z.vx=sd*2.4;z.bo=30}{p.x=sd*(mm.m+9);p.y=-78;p.d=-sd;p.vx=p.vy=0;p.jr=1;p.ur=0;p.av=0;p.fx=0;if(!p.dg)p.inv=26;p.dg=1;est(p,'bo');ev('borde',p)}}}
  else{const q=p.pl?mm.pl[p.pl-1]:null;p.x+=p.vx;if(s.plano)pared(s,p,mm);if(p.e==='h'||p.e==='eg'||p.e==='p'||p.e==='ma')p.vx*=.86;const c=q?q.x:0,hw=(q?q.w/2:mm.m)+6;
    if(Math.abs(p.x-c)>hw){const isl=!p.pl;if(isl&&p.e==='c')p.eb=(p.eb|0)+1;if(('g eg ro a lv ma ga at'.split(' ').includes(p.e)&&(isl||(p.g!=='h'&&p.g!=='s2'))&&Math.abs(p.vx)<9)||(isl&&p.e==='c'&&p.eb<26)){p.x=c+(p.x>c?1:-1)*hw;p.vx=0}else{p.pl=-1;p.vy=0;if(p.e==='c'||p.e==='q')est(p,'s');else if(p.e==='h'){p.e='l'}else if(p.e==='p')est(p,'s')}}}
  // afuera
  if(!s.plano&&(p.x<-mm.fx||p.x>mm.fx||p.y<mm.fb||(p.y>mm.fy&&p.e==='l'))){muere(s,p)}}
function toca(s,p){p.jr=1;p.ur=0;p.av=0;p.fx=0;p.dg=0;p.dj=0;p.pg=0;
  if(p.e==='l'){const f=Math.abs(p.vy)+Math.abs(p.vx);if(p.mo){est(p,'p');p.st=99;ev('cae',p);p.vy=0;return}if(s.f-p.tk<14&&p.tk>0&&p.st>0){p.st=0;p.tk=0;const w=hor(p.pa);est(p,'lv');p.inv=16;p.vx=w*7;ev('tecnica',p);p.vy=0;return}if(p.st>6&&f>4){if(p.vy<-5.5){p.vy=-p.vy*.62;p.pl=-1;p.y+=.5;ev('cae',p);return}est(p,'p');p.st=16;p.vx*=.5;ev('cae',p)}else{est(p,'q');p.vx*=.5;p.st=0;ev('pisa',p)}}
  else if(p.e==='ma'){}else if(p.e==='a'){const m=M(p,p.g);if(m.aire||p.g==='s3'){if(p.t<m.a&&m.aire){}est(p,'at');p.st=p.nh>0?4:m.aire?7:14}}
  else if(p.e==='cl'){est(p,'at');p.st=13}else if(p.e==='ed'){est(p,'at');p.st=9}else{est(p,'q');ev('pisa',p)}p.vy=0}
function muere(s,p){p.mo=0;p.inv=0;ev(s.plano?'adios':'fuera',p,Math.round(p.x),Math.round(p.y));if(s.mu&&p.i>0)p.vi++;p.vi--;const q=p.ul>=0&&p.ul!==p.i?s.P[p.ul]:null;if(q){q.ko++}p.ul=-1;p.pc=0;p.fu=0;p.qm=0;p.iv=0;p.di=0;p.cb=0;p.vx=p.vy=0;p.sl=0;p.st=0;p.rt='';p.pl=-1;
  if(p.vi>0&&!p.sal){const mm=mp(s);est(p,'re');p.x=(p.i%2?1:-1)*(40+(p.i>>1)*54);p.y=150;p.jr=1;p.ur=0;p.av=0}else{est(p,'mu');ev('afuera',p)}}
function paso(s,I,evs){EV=evs||null;s.f++;
  if(s.fase==='entra'){if(++s.tf>=150){s.fase='pelea';s.tf=0;ev('ya')}for(const p of s.P){p.pa=I[p.i]|0;p.t++}return s}
  if(s.fase==='fin'){s.tf++;for(const p of s.P){p.t++;if(vivo(p)&&!p.jf&&p.e!=='w')fisica(s,p)}return s}
  if(s.cong>0){s.cong--;for(const p of s.P){const i=I[p.i]|0;if(i&FUERA)p.sal=1;p.pa=i}if(!s.cong)s.cin=-1;return s}
  if(!s.mu&&++s.reloj>=s.tmax*60)return termina(s),s;
  for(const p of s.P){const i0=I[p.i]|0,i=p.iv>0?(i0&~3)|(i0&L?D:0)|(i0&D?L:0):i0;if(i&FUERA&&!p.sal){p.sal=1;p.vi=0;est(p,'mu');ev('sale',p)}if(p.e==='mu'){p.t++;continue}if(p.jf){pasoJefe(s,p);continue}
    if(p.mo&&++p.mo>74){muere(s,p);continue}
    control(s,p,i);if(p.inv>0)p.inv--;if(p.fu>0)p.fu--;if(p.iv>0)p.iv--;if(p.di>0)p.di--;if(p.qm>0){p.qm--;if(p.qm%15===0&&p.e!=='re'){const l=s.plano?mp(s).vida-1:999;if(p.pc<l)p.pc=Math.min(l,p.pc+.75);if(p.qi>=0)p.ul=p.qi;ev('quema',p)}}if(p.sl>0){p.sl--;continue}
    if(s.mu&&p.i===0&&p.e!=='a')carga(p,.7);p.t++;if(p.e!=='g'&&p.e!=='eg'&&p.es<100)p.es=Math.min(100,p.es+.16);
    const e=p.e;if(e==='h'||e==='ma'||e==='eg'){if(--p.st<=0){p.st=0;if(e==='eg'&&i&E)est(p,'g');else est(p,suelo(p)?'q':'s')}}
    else if(e==='l'){if(--p.st<=0){p.st=0;est(p,'s')}}
    else if(e==='p'){if(p.mo)p.vx*=.8;else if(--p.st<=0){p.st=0;est(p,'lv');p.inv=14;p.vx=hor(i)*4}}
    else if(e==='lv'){p.vx*=.9;if(p.t>=10)est(p,'q')}else if(e==='at'){p.vx*=.8;if(--p.st<=0){p.st=0;est(p,'q')}}
    else if(e==='ro'){p.inv=p.t>2&&p.t<15?2:0;p.vx*=.955;if(p.t>=21){p.d=-p.d;est(p,'q')}}
    else if(e==='ed'){if(p.t>1&&p.t<17)p.inv=2;if(p.t>=24)est(p,'s')}
    else if(e==='cl'){const w=hor(i);if(w){p.vx+=w*.3;if(Math.abs(p.vx)>3.4)p.vx=w*3.4}}
    else if(e==='ga'){const z=s.P[p.pr];p.vx=0;if(!z||z.e!=='ad'){est(p,'q')}else{if(p.lj&&p.t<7){z.x+=(p.x+p.d*22-z.x)*.4;z.y=p.y}else{z.x=p.x+p.d*22;z.y=p.y}z.pl=p.pl;const v=i&15;if(p.t>7&&v||p.t>34){const k=v&U?'gU':v&B?'gB':hor(v)===-p.d?'gR':'gA';z.e='h';z.st=1;p.rv=z.i;p.rt='';z.cb=0;pega(s,z,p,G[k],p.d,0,k);ev('revolea',p);p.e='a';p.g='j3';p.t=9;p.ya=63;p.nh=1;if(k==='gR')p.d=-p.d}}}
    else if(e==='ad'){const z=s.P[p.pr];if(!z||z.e!=='ga')est(p,'q')}
    else decide(s,p,i);
    if(p.e==='a')pasoGolpe(s,p);fisica(s,p)}
  for(let a=0;a<s.P.length;a++)for(let b=a+1;b<s.P.length;b++){const p=s.P[a],z=s.P[b];if(!suelo(p)||!suelo(z)||p.pl!==z.pl||!'q c g a h'.split(' ').includes(p.e)||!'q c g a h'.split(' ').includes(z.e))continue;const dx=z.x-p.x;if(Math.abs(dx)<25){const q=(25-Math.abs(dx))*.3*(dx>=0?1:-1);p.x-=q;z.x+=q}}
  pasoTiros(s);if(s.fase==='pelea'&&!s.mu&&s.P.filter(p=>p.vi>0&&!p.sal).length<=1)termina(s);return s}
function termina(s){let g=-1,m=-1e9,emp=0;for(const p of s.P){if(p.sal)continue;const q=p.vi*2000-p.pc+(p.vi>0?500:0)+p.ko*.01;if(q>m){m=q;g=p.i}}if(s.jefe&&s.P[1].vi>0)g=1;s.gan=g;s.fase='fin';s.tf=0;if(g>=0){const p=s.P[g];if(suelo(p)||p.e==='re'||p.e==='bo'){est(p,'w');p.vx=0;if(p.pl<0){p.x=0;p.y=0;p.pl=0}}}ev('fin',null,g)}
function copia(s){const c=Object.assign({},s);c.P=s.P.map(p=>Object.assign({},p));c.T=s.T.map(b=>Object.assign({},b));if(s.or)c.or=Object.assign({},s.or);return c}
function huella(s){let h=17;const a=x=>{h=(Math.imul(h,31)+((x*64)|0))|0};a(s.f);a(s.r);for(const p of s.P){a(p.x);a(p.y);a(p.pc);a(p.t);a(p.vi);a(p.e.charCodeAt(0))}a(s.T.length);return h}
/* seguir una ruta de combo: devuelve los botones para el próximo golpe */
function sigueRuta(s,p,z,r,m){const k=r[p.rt.length&&m.n!==undefined?m.n:0];if(!k)return 0;const dx=z.x-p.x,dy=z.y-p.y,h=dx>0?D:L,ad=Math.abs(dx),en=suelo(p),aire='nfbav'.includes(k);const no=p.pa&(P|K|S|J);
  const ap=b=>no?0:b;const dir={j:0,J:0,t:h,u:U,d:B,n:0,f:h,b:dx>0?L:D,a:U,v:B,1:0,2:h,3:U,4:B}[k];
  if('1234'.includes(k)){const rg=k==='3'?dy>-30&&dy<150&&ad<60:ad<150;return rg?ap(S|dir):(ad>20?h:0)}
  if(aire){if(en)return ap(J|(ad>18?h:0));if(p.e==='a'&&p.nh>0&&p.jr>0&&(k==='v'||ad>40||dy>70))return ap(J|h);const al=k==='a'?dy>-22&&dy<112&&ad<36:k==='v'?dy<26&&dy>-70&&ad<34:Math.abs(dy)<72&&ad<60;if(k==='f'&&dx*p.d<0)return h;if(al)return ap(P|dir);if(dy>104&&p.vy<2&&p.jr>0&&dy<230)return ap(J|(ad>14?h:0));return ad>12?h:0}
  if(!en)return h;if(k==='g')return ad<44?(p.e==='g'?ap(P|E):E):h;return ad<(k==='d'||k==='t'?56:44)?ap(P|dir):h}
/* compu: nv -1 muñeco, 0..2 */
function compu(s,i,nv,m){const p=s.P[i];if(nv<0||s.fase!=='pelea')return 0;const z=rival(s,p),mm=mp(s);if(!z)return 0;m=m||{};const rnd=Math.random();
  if(p.e==='re')return p.t>50?B:0;if(p.e==='bo')return rnd<.1?(rnd<.05?J:p.d>0?D:L):0;
  const no=p.pa&(P|K|S|J),dx=z.x-p.x,dy=z.y-p.y,ad=Math.abs(dx),h=dx>0?D:L,ce=p.x>0?L:D,fu=Math.abs(p.x)>mm.m-6&&!suelo(p);
  if(p.e==='l')return ce|(rnd<.5?U:0);
  if(fu||(p.y<-4&&!suelo(p))){m.r=null;if(p.y<30&&p.vy<0&&p.jr>0&&!no&&(p.y<-20||rnd<.2))return J|ce;if(p.y<-60&&!p.ur&&p.jr<=0&&!no&&p.vy<1)return S|U|ce;return ce}
  // rutas
  if(m.r){if(p.e==='ga'){m.n=1;return p.t>8?B:0}if(p.rt.length&&(z.e==='l'||z.e==='h'||z.e==='ma')&&p.rv===z.i){m.n=Math.min(p.rt.length,m.r.length);if(m.n>=m.r.length||m.r.slice(0,m.n)!==p.rt){m.r=null}else if(p.e==='a'&&!p.nh)return 0;else return sigueRuta(s,p,z,m.r,m)}else if(s.f-m.t0>50||(p.rt.length&&p.e!=='a'))m.r=null;else if(p.e!=='a'){m.n=0;return sigueRuta(s,p,z,m.r,{n:0})}else return 0}
  if((m.q|0)>0){m.q--;return m.b|0}const pon=(b,n)=>{m.b=b;m.q=n;return b};
  if(no)return 0;if(p.e==='a')return p.g==='x'||p.g==='y'?(rnd<.8?K:0):0;
  if(z.inv>30||z.e==='re')return ad<120?pon(dx>0?L:D,8):0;
  if(z.e==='a'&&ad<100&&suelo(p)&&rnd<[.05,.16,.3][nv])return pon(E,12+(rnd*20|0));
  if(p.m>=100&&(z.pc>35||rnd<.004)&&ad<(H[p.id].U.grito||900)-30&&Math.abs(dy)<70&&rnd<[.01,.05,.1][nv])return pon(Z,2);
  if(s.or&&rnd<[.02,.08,.12][nv]){const ox=s.or.x-p.x;if(Math.abs(ox)<40&&s.or.y-p.y<150&&s.or.y>p.y)return suelo(p)?pon(J,2):pon(P|U,2);if(Math.abs(s.or.x-p.x)<Math.abs(dx)*1.3)return pon(ox>0?D:L,10)}
  if(ad<64&&Math.abs(dy)<40&&suelo(p)&&suelo(z)){if(z.pc>85&&rnd<[.02,.09,.16][nv])return pon(K|(rnd<.05?U:h),3+(rnd*200|0)%14);if(rnd<[.02,.1,.24][nv]){m.r=H[p.id].ru[(rnd*997|0)%3][0];m.t0=s.f;m.n=0;return 0}if(rnd<[.08,.2,.34][nv])return pon(P|[0,h,U,B][(rnd*613|0)%4],2);return pon(0,[10,5,2][nv])}
  if(!suelo(p)&&ad<58&&Math.abs(dy)<90&&rnd<[.05,.14,.25][nv])return pon(P|(dy>40?U:dy<-30?B:h),2);
  if(dy>50&&ad<90&&rnd<[.03,.07,.12][nv])return pon(J|h,3);
  const R1=H[p.id].al;if((R1?ad<R1&&ad>34&&Math.abs(dy)<50:ad>110)&&rnd<[.004,.012,.02][nv])return pon(S,2);if(ad>80&&ad<220&&Math.abs(dy)<30&&rnd<[.003,.01,.018][nv]&&Math.abs(p.x+Math.sign(dx)*120)<mm.m)return pon(S|h,2);
  if(Math.abs(z.x)>mm.m&&Math.abs(p.x)>mm.m*.8)return pon(0,8);
  if(rnd<.012)return pon(J|h,3);const cam=nv<1||ad<125;return rnd<[.6,.85,.95][nv]?pon(h|(cam?DES:0),cam?14:20):pon(0,[24,14,9][nv])}
const X={L,D,U,B,P,K,S,J,E,Z,FUERA,DES,IDS,NUEVOS,H,G,M,TIRO,MAPA,LLANO,mp,LET,nuevo,paso,copia,huella,compu,vivo,suelo,sigueRuta,JAN,JAT};if(typeof module!=='undefined')module.exports=X;else R.Motor=X;
})(typeof window!=='undefined'?window:globalThis);
