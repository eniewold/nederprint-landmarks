import {union,hull,prism,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Rooms-katholieke Sint-Werenfriduskerk in Zieuwent (Oost Gelre, Gelderland), rijksmonument 25826. Neogotische kruisbasiliek
// van J.W. Boerbooms, gebouwd in 1898-1899 (BAG noemt 1870). Driebeukig schip met lichtbeuk onder een steil zadeldak en
// lessenaars over de zijbeuken, een dwarsschip met afgewolfde kopgevels en portaaltjes, een koor met driezijdige sluiting,
// twee achtzijdige kapellen in de oksels van koor en dwarsschip, een sacristie onder een schilddak, een dakruiter op de viering
// en een toren met achtzijdige naaldspits aan de kant van het plein. Naast de toren staan twee kapellen met een veelhoekige
// sluiting en twee traptorentjes. Alles is één BAG-pand (1586100000013464); de pastorie ten zuiden (1586100000004536) en de
// overkapping van 2023 (1586100000803709) zijn eigen panden.
// Gebouwstelsel: u langs de as (12,8 graden in RD, de richting van de nok in het AHN-DSM en van de zuidgevels in de BAG), van het
// koor (westzuidwest) naar de toren (oostnoordoost); v 90 graden linksom (noordnoordwest). De oorsprong ligt in het hart van de
// viering, RD 232688,30 / 446744,45. Hoogtes in NAP; het maaiveld (AHN dtm_05m) ligt op +19,1 tot +19,3 aan de noord- en
// westkant en loopt op tot +20,2 voor de toren. De modelnul ligt op +19,15.
const slug='sint-werenfriduskerk-zieuwent',G0=19.15,B=G0-.4;
const O=[232688.3,446744.45],A=12.8*Math.PI/180,axis=[+Math.cos(A).toFixed(5),+Math.sin(A).toFixed(5)];
// z <= a u + b v + c voor elk vlak [a, b, c].
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const unit=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};
const at=(poly,z)=>poly.map(([u,v])=>[u,v,z]);
const rect=(u0,v0,u1,v1)=>[[u0,v0],[u1,v0],[u1,v1],[u0,v1]];
const box=(u0,v0,u1,v1,z0,z1)=>prism(rect(u0,v0,u1,v1),z0,z1);
const mirror=(P)=>P.map(([u,v])=>[u,-v]).reverse();
// Veelhoek (tegen de klok in) met per zijde i (P[i] -> P[i+1]) een eigen verschuiving naar buiten.
const offset=(P,d)=>{const L=P.map((p,i)=>{const q=P[(i+1)%P.length],t=unit([q[0]-p[0],q[1]-p[1]]),n=[t[1],-t[0]];
  return {p:[p[0]+n[0]*d[i],p[1]+n[1]*d[i]],t}});
  return L.map((l,i)=>{const k=L[(i+L.length-1)%L.length],den=k.t[0]*l.t[1]-k.t[1]*l.t[0];
    const s=((l.p[0]-k.p[0])*l.t[1]-(l.p[1]-k.p[1])*l.t[0])/den;return [k.p[0]+k.t[0]*s,k.p[1]+k.t[1]*s]})};
// Overstek langs de goot E met een onderkant van 45 graden, afgesneden door de dakvlakken.
const eaves=(P,d,E,roofs)=>{const o=offset(P,d);return trim(hull([...at(P,E-.9),...at(o,E-.6),...at(o,E+40)]),roofs)};
const ridgeV=(K,R,vc)=>[[0,K,R-K*vc],[0,-K,R+K*vc]];   // nok langs u op v = vc
const ridgeU=(K,R,uc)=>[[K,0,R-K*uc],[-K,0,R+K*uc]];   // nok langs v op u = uc
// Dakvlak per zijde van een veelhoek (tegen de klok in): goot E op de zijde, helling k naar binnen.
const edgePlanes=(P,idx,E,k)=>idx.map(i=>{const p=P[i],q=P[(i+1)%P.length],t=unit([q[0]-p[0],q[1]-p[1]]),nI=[-t[1],t[0]];
  return [k*nI[0],k*nI[1],E-k*(p[0]*nI[0]+p[1]*nI[1])]});
const roofed=(poly,planes)=>trim(prism(poly,B,95),planes);
// Regelmatige veelhoek met n zijden, middelpunt c, afstand tot de zijden (vlak) f; zijden haaks op de assen bij n = 8.
const ngon=(c,f,n=8,z)=>{const r=f/Math.cos(Math.PI/n);return Array.from({length:n},(_,k)=>{const a=(k+.5)*2*Math.PI/n;
  return z===undefined?[c[0]+r*Math.cos(a),c[1]+r*Math.sin(a)]:[c[0]+r*Math.cos(a),c[1]+r*Math.sin(a),z]})};

// Lichtbeuk van het schip (AHN-DSM, 3D BAG): 9,8 m breed (v = -4,9 tot 4,9), van de viering tot in de toren (u = 30). Nok
// +42,75 (AHN 42,6-42,7, 3D BAG 42,74-42,79), helling 1,66 (59 graden; 3D BAG 1,655-1,69), goot +34,6.
const NW=4.9,R=42.75,KN=(R-34.6)/NW,EN=34.6;
const naveRoofs=ridgeV(KN,R,0);
const NAVE=rect(-4.4,-NW,30.0,NW);
const nave=union([roofed(NAVE,naveRoofs),eaves(NAVE,[.3,0,.3,0],EN,naveRoofs)]);
// Koor (BAG): 9,0 m breed tot u = -13,16, dezelfde nok, goot +35,0 (3D BAG 34,2-34,9); driezijdige sluiting als halve achthoek
// om u = -11,3 met de kopse zijde op u = -15,8 (BAG -15,74), schilden met dezelfde helling naar de nok.
const CW=4.5,EC=35.0,KC=(R-EC)/CW,CU=-11.3;
const APSE=[[-13.16,-CW],[-4.0,-CW],[-4.0,CW],[-13.16,CW],[CU-CW,CW*Math.tan(Math.PI/8)],[CU-CW,-CW*Math.tan(Math.PI/8)]];
const choirRoofs=[...ridgeV(KC,R,0),...edgePlanes(APSE,[3,4,5],EC,KC)];
const choir=union([roofed(APSE,choirRoofs),eaves(APSE,[.3,0,.3,.3,.3,.3],EC,choirRoofs)]);

// Zijbeuken (AHN, 3D BAG): v = 4,9 tot 9,9 van het dwarsschip (u = 4,65) tot de kapellen naast de toren (u = 28,45); lessenaar
// van +31,85 tegen de lichtbeuk naar de goot op +29,0, helling 0,565 (30 graden; 3D BAG 0,57).
const KA=.565,ZA=31.85,AW=9.9,EA=ZA-KA*(AW-NW);
const aisle=(s)=>{const P=s>0?rect(4.4,NW-.2,28.9,AW):rect(4.4,-AW,28.9,-NW+.2),pl=[[0,-s*KA,ZA+KA*NW]];
  return union([roofed(P,pl),eaves(P,s>0?[0,0,.3,0]:[.3,0,0,0],EA,pl)])};
const aisles=[aisle(1),aisle(-1)];

// Dwarsschip (BAG, AHN, 3D BAG): u = -4,45 tot 4,65, kopgevels op v = +-13,85. Nok langs v op u = 0,1 op +42,95 (3D BAG
// 42,82-43,12), helling 1,65, goot +35,45; de kopse kanten zijn afgewolfd met helling 1,5 (3D BAG 1,49; ortho en foto 1986).
const TU0=-4.45,TU1=4.65,TUC=(TU0+TU1)/2,TV=13.85,KT=1.65,RT=42.95,ET=RT-KT*(TU1-TUC),KH=1.5;
const TR=rect(TU0,-TV,TU1,TV);
const tRoofs=[...ridgeU(KT,RT,TUC),[0,-KH,ET+KH*TV],[0,KH,ET+KH*TV]];
const transept=union([roofed(TR,tRoofs),eaves(TR,[.3,.3,.3,.3],ET,tRoofs)]);
// Portaaltjes voor de kopgevels (BAG, 3D BAG): u = -2,05 tot 2,6, 1,7 m diep, lessenaar van +24,2 tegen de gevel naar +22,6.
const porch=(s)=>{const P=s>0?rect(-2.05,TV-.2,2.6,TV+1.7):rect(-2.05,-TV-1.7,2.6,-TV+.2);return roofed(P,[[0,-s*.95,24.2+.95*TV]])};
const porches=[porch(1),porch(-1)];

// Kapellen in de oksels van koor en dwarsschip (BAG, AHN, foto's RCE 1986): achtzijdig om u = -6,7, v = +-6,7, 3,85 m van het
// hart tot de muren; muren tot +35,0, achtzijdige tentdaken tot +40,9 (AHN-DSM 40,7-41,0, 3D BAG 40,7) met 0,25 m overstek.
const chapel=(s)=>{const c=[-6.7,s*6.7];return union([prism(ngon(c,3.85),B,35.0),
  hull([...ngon(c,3.85,8,34.7),...ngon(c,4.1,8,34.95),[c[0],c[1],40.9]])])};
const chapels=[chapel(1),chapel(-1)];

// Sacristie ten zuiden van het koor (BAG, 3D BAG): u = -15,3 tot -4,45, v = -17,4 tot -10,5 (tegen de kapel); schilddak met helling 1,3
// (52 graden; 3D BAG 1,26-1,30) en goot +25,8, nok langs u op +30,3 (3D BAG 30,37).
const SAC=rect(-15.3,-17.4,-4.45,-10.5),sRoofs=edgePlanes(SAC,[0,1,2,3],25.8,1.3);
// Het hoekje tussen sacristie, kapel en dwarsschip is dicht (anders een schacht onder de overstekken).
const sacristy=union([roofed(SAC,sRoofs),eaves(SAC,[.25,.25,0,.25],25.8,sRoofs),box(-5.4,-10.6,-4.3,-9.7,B,26.0)]);

// Kapellen naast de toren (BAG, 3D BAG, foto's 1986-2011): van de zijbeuk (u = 28,45) tot u = 34,1, tot v = +-12,05 met een
// driezijdige sluiting naar buiten; goot +28,5, schilddak met helling 1,5 en de nok langs v op +32,75 (3D BAG 33,0).
const CORNER=[[28.45,4.2],[34.1,4.2],[34.1,10.25],[32.35,12.05],[30.2,12.05],[28.45,10.25]];
const corner=(s)=>{const P=s>0?CORNER:mirror(CORNER),idx=s>0?[1,2,3,4,5]:[0,1,2,3,5],pl=edgePlanes(P,idx,28.5,1.5);
  return union([roofed(P,pl),eaves(P,s>0?[0,.3,.3,.3,.3,.3]:[.3,.3,.3,.3,0,.3],28.5,pl)])};
const corners=[corner(1),corner(-1)];

// Lage aanbouwen met platte daken (BAG, 3D BAG): langs de noordzijbeuk (+22,6 en +23,0), langs de zuidzijbeuk (+23,0) en de
// gang naar de pastorie (+22,9).
const annexes=[box(4.4,AW-.2,14.2,15.0,B,22.6),box(14.2,AW-.2,19.3,11.9,B,23.0),
  box(4.75,-12.47,19.33,-AW+.2,B,23.0),box(17.53,-16.4,19.33,-12.3,B,22.9)];

// Steunberen (BAG): tussen de traveeën van de zijbeuken 0,85 m breed en 0,9 m diep tot +27,0 met een schuine kap; diagonaal op de
// hoeken van de kopgevels van het dwarsschip, van de koorsluiting en van de kapellen.
const BAYS=[7.4,12.4,17.0,21.55,26.1],BUTTS=[9.9,14.7,19.3,23.85];
const buttress=(u,vw,s,w=.85,D=.9,z1=27.0)=>hull([[u-w/2,vw-s*.1,B],[u+w/2,vw-s*.1,B],[u-w/2,vw+s*D,B],[u+w/2,vw+s*D,B],
  [u-w/2,vw+s*D,z1],[u+w/2,vw+s*D,z1],[u-w/2,vw-s*.1,z1+D*1.3],[u+w/2,vw-s*.1,z1+D*1.3]]);
const diag=(c,d,w,proj,z0,z1)=>{const t=[-d[1],d[0]],p=[];
  for(const s of [-w/2,w/2]){const q=(e)=>[c[0]+d[0]*e+t[0]*s,c[1]+d[1]*e+t[1]*s];
    p.push([...q(-.6),z0],[...q(proj),z0],[...q(-.6),z1],[...q(proj),z1-(proj+.6)*1.2])}return hull(p)};
const s2=Math.SQRT1_2,butts=[];
for(const u of BUTTS)for(const s of [1,-1])butts.push(buttress(u,s*AW,s));
for(const [u,du] of [[TU0,-1],[TU1,1]])for(const s of [1,-1])butts.push(diag([u,s*TV],[du*s2,s*s2],.9,1.0,B,31.5));
for(const s of [1,-1]){butts.push(diag([-13.16,s*CW],[-.38,s*.92],.9,1.0,B,32.0),diag([CU-CW,s*CW*Math.tan(Math.PI/8)],[-.92,s*.38],.9,1.0,B,32.0));
  for(const a of [112.5,157.5]){const r=3.85/Math.cos(Math.PI/8),d=[Math.cos(a*Math.PI/180),s*Math.sin(a*Math.PI/180)];
    butts.push(diag([-6.7+r*d[0],s*6.7+r*d[1]],d,.8,.8,B,31.5))}
  for(const [c,d] of [[[34.1,s*10.25],[s2,s*s2]],[[28.45,s*10.25],[-s2,s*s2]]])butts.push(diag(c,d,.8,.8,B,25.5))}

// Toren (BAG, AHN, foto RCE 1986 van voren met evenwijdige verticalen, 17,6 px per m): romp u = 29,4 tot 37,9, v = -4,25 tot
// 4,25 tot de omgang op +54,0 (AHN-DSM 53-54); geledingen op +35,2 en +43,2. Steunberen haaks op de voorhoeken (BAG): 1,2 m
// breed, 1,15 m uit de gevel tot +35,2, 0,75 m tot +43,2 en 0,4 m tot +53,4. Vier hoekpinakels tot +57,6 en vier kleinere midden
// op de zijden; achtzijdige naaldspits van +54,0 tot +80,0 (foto: 25,6 m boven de omgang; AHN-DSM: straal 1,8-2 m op +64,5 en
// rond 1 m op +72). Wikipedia noemt 75 m; met het kruis komt de foto op ongeveer 66 m boven het maaiveld.
const T0=29.4,T1=37.9,TW=4.25,ZT=54.0,ZS=80.0;
const shaft=box(T0,-TW,T1,TW,B,ZT);
const tb=[];
const step=(u0,u1,v0,v1,z0,z1,cap)=>hull([...at(rect(u0,v0,u1,v1),z0),...at(rect(u0,v0,u1,v1),z1),...cap]);
for(const s of [1,-1]){
  // voorbeer (naar +u) en zijbeer (naar s*v)
  for(const [p,z0,z1] of [[1.15,B,35.2],[.75,35.2,43.2],[.4,43.2,53.4]]){
    const va=s*3.0,vb=s*TW;tb.push(step(T1-.1,T1+p,Math.min(va,vb),Math.max(va,vb),z0,z1-.01,at([[T1-.1,va],[T1-.1,vb]],z1+p)));
    const ua=36.7,ub=T1;tb.push(step(ua,ub,Math.min(s*(TW-.1),s*(TW+p)),Math.max(s*(TW-.1),s*(TW+p)),z0,z1-.01,at([[ua,s*(TW-.1)],[ub,s*(TW-.1)]],z1+p)))}}
const pinnacle=(u,v,w,z0,z1,z2)=>union([box(u-w/2,v-w/2,u+w/2,v+w/2,z0,z1),hull([...at(rect(u-w/2,v-w/2,u+w/2,v+w/2),z1),[u,v,z2]])]);
const pins=[];
for(const u of [T0+.5,T1-.5])for(const s of [1,-1])pins.push(pinnacle(u,s*(TW-.5),1.0,ZT-.5,56.0,57.6));
for(const [u,v] of [[T1-.45,0],[T0+.45,0],[(T0+T1)/2,TW-.45],[(T0+T1)/2,-TW+.45]])pins.push(pinnacle(u,v,.9,ZT-.5,55.6,56.8));
const TC=[(T0+T1)/2,0];
const spire=hull([...ngon(TC,2.8,8,ZT-.3),[TC[0],TC[1],ZS]]);
// Traptorentjes in de hoeken van toren en kapellen (BAG, foto's 1986-2011): achtzijdig, 1,05 m van het hart tot de muur,
// tot +39,0 met een achtzijdige spits tot +42,5, half in de hoek tussen toren en kapel.
const turrets=[1,-1].map(s=>{const c=[34.6,s*5.1];return union([prism(ngon(c,1.05),B,39.0),box(33.6,Math.min(s*4.0,s*5.1),35.6,Math.max(s*4.0,s*5.1),B,39.0),hull([...ngon(c,1.2,8,38.85),...ngon(c,1.2,8,39.0),[c[0],c[1],42.5]])])});
const tower=union([shaft,...tb,...pins,spire,...turrets]);

// Dakruiter op de viering (AHN-DSM: 47-48 op 0,5-1 m van het hart, piek 56,4; foto's 1986-2011): achtzijdige lantaarn van 2,0 m
// tot +47,5 met een kraagje, naald tot +59,0.
const FC=[TUC,0];
const fleche=union([prism(ngon(FC,1.0),40.5,47.5),hull([...ngon(FC,1.0,8,47.3),...ngon(FC,1.2,8,47.5),...ngon(FC,1.2,8,47.7)]),
  hull([...ngon(FC,1.05,8,47.6),[FC[0],FC[1],59.0]])]);

// Dakkapellen (AHN-DSM-pieken van 1-2,5 m; ortho, foto's): twee op elk dakschild van de lichtbeuk (u = 11,8 en 21,6) en drie op
// elke zijbeuk (u = 7,7, 17,0 en 26,3), 1,2 en 1,0 m breed met een puntdakje van 45 graden.
const dormer=(u,v0,v1,w,zb,ze)=>{const p=[];for(const v of [v0,v1])p.push([u-w/2,v,zb],[u+w/2,v,zb],[u-w/2,v,ze],[u+w/2,v,ze],[u,v,ze+w/2]);return hull(p)};
const dormers=[];
for(const s of [1,-1]){for(const u of [11.8,21.6])dormers.push(dormer(u,s*4.45,s*2.6,1.2,R-KN*4.45-.3,R-KN*4.45+1.3));
  for(const u of [7.7,17.0,26.3])dormers.push(dormer(u,s*9.3,s*6.6,1.0,ZA-KA*(9.3-NW)-.3,ZA-KA*(9.3-NW)+1.0))}

// Vensters, deuren en galmgaten als blinde nissen van 0,3 tot 0,6 m; het profiel (s, z in NAP) op het gevelvlak wordt aan de
// achterkant evenveel verlaagd als de nis diep is (niet onder de voet), zodat het plafond onder 45 graden de muur in loopt.
const pointed=(w,z0,z1)=>{const r=w/2;return [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]]};
const niche=([u,v],deg,prof,depth=.35,front=.15)=>{const a=deg*Math.PI/180,n=[Math.cos(a),Math.sin(a)],t=[-n[1],n[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[front,front],[-depth,-depth]])p.push([u+s*t[0]+e*n[0],v+s*t[1]+e*n[1],Math.max(z+dz,B+.05)]);return hull(p)};
const cuts=[];
// Toren: deur en groot venster in de voorgevel, drie blinde lancetten in de tweede geleding van de voorgevel (op de zijgevels
// staan de traptorentjes ervoor), twee galmgaten per zijde.
cuts.push(niche([T1,0],0,pointed(2.2,B,24.4),.6),niche([T1,0],0,pointed(3.4,25.2,34.2),.5));
for(const [c,deg,o] of [[[T1,0],0,1],[[TC[0],TW],90,1],[[TC[0],-TW],-90,1],[[T0,0],180,1]]){
  const t=[-Math.sin(deg*Math.PI/180),Math.cos(deg*Math.PI/180)];
  if(deg===0)for(const d of [-2.2,0,2.2])cuts.push(niche([c[0]+t[0]*d,c[1]+t[1]*d],deg,pointed(d?1.0:1.4,36.4,42.6),.35));
  for(const d of [-1.6,1.6])cuts.push(niche([c[0]+t[0]*d,c[1]+t[1]*d],deg,pointed(1.3,44.6,52.4),.4))}
// Zijbeuken en lichtbeuk: één spitsboogvenster per travee.
for(const u of BAYS)for(const s of [1,-1]){cuts.push(niche([u,s*AW],s*90,pointed(1.5,23.6,28.0)));cuts.push(niche([u,s*NW],s*90,pointed(1.3,32.3,34.2),.3))}
// Dwarsschip: groot venster in elke kopgevel boven het portaal.
for(const s of [1,-1])cuts.push(niche([TUC,s*TV],s*90,pointed(3.2,25.0,33.8),.45));
// Koorsluiting: drie hoge vensters.
const AE=CU-CW,AT=CW*Math.tan(Math.PI/8);
cuts.push(niche([AE,0],180,pointed(1.3,26.5,33.6)));
for(const s of [1,-1])cuts.push(niche([(AE+(-13.16))/2,s*(AT+CW)/2],s*135,pointed(1.3,26.5,33.6)));
// Kapellen: drie vensters in de vrije zijden.
for(const s of [1,-1])for(const a of [90,135,180]){const d=[Math.cos(a*Math.PI/180),s*Math.sin(a*Math.PI/180)];
  cuts.push(niche([-6.7+3.85*d[0],s*6.7+3.85*d[1]],s>0?a:-a,pointed(1.1,27.0,33.0)))}
// Kapellen naast de toren: venster in de oostgevel, de schuine zijden en de kopse zijde.
for(const s of [1,-1]){cuts.push(niche([34.1,s*7.6],0,pointed(1.1,22.2,27.4)),niche([31.27,s*12.05],s*90,pointed(1.1,22.2,27.4)));
  cuts.push(niche([33.22,s*11.15],s*45,pointed(.9,22.2,27.0),.3),niche([29.32,s*11.15],s*135,pointed(.9,22.2,27.0),.3))}
// Sacristie: drie vensters in de zuidgevel en één in de westgevel.
for(const u of [-13.0,-9.6,-6.4])cuts.push(niche([u,-17.4],-90,pointed(1.0,21.0,24.6)));
cuts.push(niche([-15.3,-14.2],180,pointed(1.0,21.0,24.6)));

const solid=union([nave,choir,...aisles,transept,...porches,...chapels,sacristy,...corners,...annexes,...butts,tower,fleche,...dormers])
  .subtract(union(cuts)).translate([0,0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,6-1,0 m buiten de gevels: voor de toren, bij de kapellen naast de toren, langs beide zijbeuken en aanbouwen,
// voor de portalen van het dwarsschip, bij de kapellen aan het koor, rond de koorsluiting en langs de sacristie.
const gp=[[39.9,-1.5],[34.9,12.4],[34.9,-12.4],[16.0,15.8],[21.5,10.7],[0.3,16.3],[-9.0,11.5],[-16.9,0],[-16.3,-12.0],[-10.0,-18.2],[0.3,-16.3],[12.0,-13.3],[21.5,-10.7]]
  .map(([u,v])=>[+u.toFixed(2),+v.toFixed(2)]);
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Sint-Werenfriduskerk Zieuwent',origin:O,xAxis:axis,groundOffsetMetres:-.15,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.1586100000013464'],
  description:'Rooms-katholieke Sint-Werenfriduskerk in Zieuwent (J.W. Boerbooms, 1898-1899): kruisbasiliek met lichtbeuk onder een steil zadeldak, lessenaars over de zijbeuken, dwarsschip met afgewolfde kopgevels en portaaltjes, koor met driezijdige sluiting, twee achtzijdige kapellen met tentdaken, sacristie onder een schilddak, dakruiter op de viering, dakkapellen en steunberen, en de toren met steunberen, hoekpinakels, achtzijdige naaldspits, twee traptorentjes en twee kapellen met een veelhoekige sluiting; vensters als blinde nissen; oorsprong in het hart van de viering, x-as langs de as naar de toren (12,8 graden in RD, oostnoordoost), +y naar het noordnoordwesten.',
  realWorld:{groundNapM:G0,baseNapM:B,naveRidgeNapM:R,naveEavesNapM:EN,naveRoofSlopeDeg:59,aisleEavesNapM:+EA.toFixed(2),transeptRidgeNapM:RT,chapelPeakNapM:40.9,flecheTopNapM:59.0,towerGalleryNapM:ZT,spireTopNapM:ZS,lengthM:+(T1+1.15-(AE-1)).toFixed(1),transeptSpanM:+(2*TV).toFixed(2),built:'1898-1899'},
  sources:['https://nl.wikipedia.org/wiki/Sint-Werenfriduskerk_(Zieuwent)','https://monumentenregister.cultureelerfgoed.nl/monumenten/25826','https://commons.wikimedia.org/wiki/Category:Sint-Werenfriduskerk,_Zieuwent','https://www.openstreetmap.org/way/270720931','https://www.wikidata.org/wiki/Q2314480','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1586100000013464','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
