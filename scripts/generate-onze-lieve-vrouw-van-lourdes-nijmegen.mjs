import {union,hull,prism,rect,circle,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Onze Lieve Vrouw van Lourdes (Lourdeskerk) in Nijmegen, Hatertseweg 111: rooms-katholieke kruiskerk van Henri Thunnissen,
// ingewijd in 1925, sinds juni 2025 aan de eredienst onttrokken (de BAG noemt bouwjaar 1890). Baksteen, rondboogvensters.
// Breed schip onder een steil pannen zadeldak met aan elke kant vier dwarse topgevels in de lichtbeuk en daartussen schuin
// aflopende steunbeermuren over de zijbeuken; de zijbeuken hebben een plat dak met een pannen strook aan de goot. De westgevel
// is een grote topgevel met een parabolische boognis, drie vensters, een klokkengevel op de top, twee penanten en schuin
// aflopende schouders voor de zijbeuken, met een houten portaal onder drie puntdaken. Op de viering een vierkante onderbouw
// met hoekschilden en daarop een achtkante toren met een overstekende kroonlijst, een pannen tentdak en een koperen spits;
// transeptarmen met topgevels met vijf hoge vensters. Het koor heeft hetzelfde dak als het schip, een dwarse topgevel op de
// zuidkant, een topgevel met kruis aan de oostkant en een lagere, driezijdig gesloten absis met schilddak; aan de noordkant
// een lage vleugel met plat dak en een dwarse topgevel, aan de zuidkant een lessenaardak tegen het koor.
// Gebouwstelsel: u langs de nok van west naar oost (-1,6 graden in RD, evenwijdig aan de BAG-gevels), v 90 graden linksom
// (naar het noorden); (0, 0) op RD 187100 / 426236, de westgevel op u = 0. De oorsprong van het model ligt in het midden van
// de achtkante vieringtoren (u 35,6, v 0,4). Hoogtes in NAP; maaiveld rondom NAP +24,9 tot +25,0 (AHN dtm_05m), model op +24,95.
const slug='onze-lieve-vrouw-van-lourdes-nijmegen',G0=24.95,B=G0-.3,deg=-1.6,rad=deg*Math.PI/180;
const ax=[Math.cos(rad),Math.sin(rad)],nx=[-ax[1],ax[0]],C0=[187100,426236],XU=35.6,XV=.4;
const O=[+(C0[0]+XU*ax[0]+XV*nx[0]).toFixed(2),+(C0[1]+XU*ax[1]+XV*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// Dakvlak z = a u + b v + c; trim snijdt alles erboven weg.
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const roofed=(poly,planes,top=70,bottom=B)=>trim(prism(poly,bottom,top),planes);
const lift=(planes,d)=>planes.map(([a,b,c])=>[a,b,c+d]);
const unit=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};
const at=(poly,z)=>poly.map(([u,v])=>[u,v,z]);
const N=[0,1],S=[0,-1],W=[-1,0],E=[1,0];
// Dakvlak dat met helling k oploopt vanaf een goot op hoogte e langs de rand p-q, naar de kant van het punt inside.
const edgePlane=(p,q,e,k,inside)=>{const d=unit([q[0]-p[0],q[1]-p[1]]);let n=[-d[1],d[0]];
  if((inside[0]-p[0])*n[0]+(inside[1]-p[1])*n[1]<0)n=[-n[0],-n[1]];return [k*n[0],k*n[1],e-k*(p[0]*n[0]+p[1]*n[1])]};
const outN=(p,q,inside)=>{const [a,b]=edgePlane(p,q,0,1,inside);return [-a,-b]};
const mid=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2];
// Rondboog als veelhoek (s, z): zijden recht tot z1 - w/2, daarboven een halve cirkel.
const round=(w,z0,z1)=>{const r=w/2,zc=z1-r,p=[[-r,z0],[r,z0]];for(let k=0;k<=6;k++){const a=k*Math.PI/6;p.push([r*Math.cos(a),zc+r*Math.sin(a)])}return p};
// Blinde nis: het profiel op het gevelvlak loopt aan de achterkant evenveel omlaag als de nis diep is (plafond onder 45 graden).
const niche=([u,v],n,prof,depth=.35,front=.15)=>{const a=unit(n),t=[-a[1],a[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[front,front],[-depth,-depth]])p.push([u+s*t[0]+e*a[0],v+s*t[1]+e*a[1],z+dz]);return hull(p)};
// Rij gelijke vensters langs de gevel (centra op afstand pitch rond s0).
const row=(p,n,count,pitch,prof,depth=.35)=>{const a=unit(n),t=[-a[1],a[0]];return Array.from({length:count},(_,i)=>{const s=(i-(count-1)/2)*pitch;
  return niche([p[0]+s*t[0],p[1]+s*t[1]],n,prof,depth)})};
const oct=(c,ap,z)=>at(circle(c,ap/Math.cos(Math.PI/8),8,Math.PI/8),z);
const g=(h)=>G0+h;

// ---------------- Schip en koor ----------------
// Lichtbeukmuren op v = -6,7 en 7,4 (AHN-goten, 3D BAG); dakvlakken z = 41,39 + 1,304 v en 42,33 - 1,300 v (3D BAG), dus de
// nok op v = 0,36 en NAP +41,86, helling 52,5 graden, goten op NAP +32,7. Schip van de westgevel (u = 0) tot de viering.
const NS=-6.7,NN=7.4,K=1.302,RV=.36,RZ=41.86;
const naveRoof=[[0,K,RZ-K*RV],[0,-K,RZ+K*RV]];
const nave=roofed(rect(0,NS,28.6,NN),naveRoof);
// Koor: zuidmuur op v = -6,2 (BAG), tot de oostgevel op u = 51,0 (AHN: daar zakt de nok naar de absis).
const CE=51.0;
const choir=roofed(rect(42.4,-6.2,CE,NN),naveRoof);
// Gemetselde rand van 0,4 m boven het dak op de westgevel en de oostgevel van het koor.
const copings=union([roofed(rect(-.1,NS,.45,NN),lift(naveRoof,.4)),roofed(rect(CE-.3,-6.2,CE+.15,NN),lift(naveRoof,.4))]);
// Kruis op de oostgevel van het koor (AHN NAP +42,5), als blok van 0,9 m.
const eastCross=prism(rect(CE-.45,RV-.45,CE+.45,RV+.45),38.0,43.0);

// ---------------- Dwarse topgevels in de lichtbeuk ----------------
// Vier per kant op u = 8,2 / 13,15 / 18,1 / 23,0 (3D BAG), 4,9 m breed, dakhelling 1,47, top op NAP +37,25; de nok loopt het
// hoofddak in. Gevel 0,15 m voor de muur met een rand van 0,3 m boven het dakje en drie rondboogvensters.
const GU=[8.2,13.15,18.1,23.0],GH=2.45,GK=1.47,GZ=37.25;
const gablePlanes=(uc,k=GK,z=GZ)=>[[k,0,z-k*uc],[-k,0,z+k*uc]];
const crossGable=(uc,side,hw=GH,k=GK,z=GZ,wall=side<0?NS:NN)=>{const f=wall+side*.15,b=side<0?-2.6:3.3;
  return union([roofed(rect(uc-hw,Math.min(f,b),uc+hw,Math.max(f,b)),gablePlanes(uc,k,z)),
    roofed(rect(uc-hw,Math.min(f,f-side*.45),uc+hw,Math.max(f,f-side*.45)),gablePlanes(uc,k,z+.3))])};
const gables=union(GU.flatMap(u=>[crossGable(u,-1),crossGable(u,1)]));

// ---------------- Zijbeuken ----------------
// Buitenmuren springen per travee (BAG); plat dak op NAP +29,72 met een pannen strook naar de goot (3D BAG: z = 36,3 + 0,69 v
// zuid, 36,73 - 0,663 v noord).
const aisleS=[[0,NS],[28.6,NS],[28.6,-11.16],[20.74,-11.16],[20.74,-9.6],[10.86,-9.6],[10.86,-11.29],[6.2,-11.29],[6.2,-12.23],[0,-12.23]];
const aisleN=[[0,NN],[28.6,NN],[28.6,12.38],[20.68,12.38],[20.68,10.8],[10.9,10.8],[10.9,12.28],[6.2,12.28],[6.2,13.22],[0,13.22]];
const aisles=union([roofed(aisleS,[[0,0,29.72],[0,.69,36.3]]),roofed(aisleN,[[0,0,29.85],[0,-.663,36.73]])]);
// Schuin aflopende steunbeermuren tussen de topgevels (AHN: van NAP +33,9 aan de lichtbeuk naar +30,5 bij v = -10,2 en 10,8),
// 0,9 m dik, met een verticale kop.
const BU=[5.72,10.68,15.63,20.55,25.5];
const pier=(u,wall,end)=>hull([u-.45,u+.45].flatMap(x=>[[x,wall,B],[x,wall,33.9],[x,end,B],[x,end,30.5]]));
const piers=union(BU.flatMap(u=>[pier(u,NS+.3,-10.2),pier(u,NN-.3,10.8)]));

// ---------------- Westgevel ----------------
// Penanten op de lichtbeukmuren tot NAP +34,0 (3D BAG), schouders voor de zijbeuken met een rand die van NAP +34,1 met
// helling 1,08 naar buiten afloopt (3D BAG), en een klokkengevel van 1,7 m breed op de top (AHN NAP +44,5, foto's).
const westPiers=union([prism(rect(-.25,-7.5,1.2,-5.9),B,34.0),prism(rect(-.25,6.6,1.2,8.2),B,34.0)]);
const shoulders=union([roofed(rect(-.1,-12.23,.6,-7.4),[[0,1.08,34.1+1.08*7.4]]),roofed(rect(-.1,8.1,.6,13.22),[[0,-1.08,34.1+1.08*8.1]])]);
const bellGable=union([roofed(rect(-.25,RV-.85,.85,RV+.85),[[0,1.4,45.0-1.4*RV],[0,-1.4,45.0+1.4*RV]],46,38.5)]);
// Houten portaal voor de westgevel (AHN): drie puntdaken naast elkaar, het middelste breder en hoger (top NAP +30,4, de zijkanten
// +29,6), goten op NAP +28,6; 2,0 m diep. De open voorkant op palen is als schuine kraag onder het dak gemodelleerd.
const PU0=-2.0;
const porchRoof=(v0,v1,top,eave)=>{const c=(v0+v1)/2,k=(top-eave)/((v1-v0)/2);return roofed(rect(PU0,v0,.2,v1),[[0,k,top-k*c],[0,-k,top+k*c]],31,28.1)};
const porch=union([porchRoof(-2.6,3.1,30.4,28.6),porchRoof(-5.5,-2.6,29.6,28.6),porchRoof(3.1,5.9,29.6,28.6),
  hull([-5.5,5.9].flatMap(v=>[[PU0,v,28.11],[.2,v,28.11],[.2,v,25.8]]))]);

// ---------------- Transept ----------------
// Armen van u = 28,5 tot 42,55 (BAG), tot v = -14,09 en 15,45; zadeldak met de nok op u = 35,4 en NAP +41,82, helling 1,278
// (3D BAG), topgevels met een rand van 0,4 m en hoekpenanten tot NAP +33,8 (foto zuidzijde).
const TU0=28.5,TU1=42.55,TS=-14.09,TN=15.45,TK=1.278,TUR=35.4,TZ=41.82;
const tRoof=[[TK,0,TZ-TK*TUR],[-TK,0,TZ+TK*TUR]];
const transept=union([roofed(rect(TU0,TS,TU1,NS+.1),tRoof),roofed(rect(TU0,NN-.1,TU1,TN),tRoof),
  roofed(rect(TU0,TS-.1,TU1,TS+.4),lift(tRoof,.4)),roofed(rect(TU0,TN-.4,TU1,TN+.1),lift(tRoof,.4)),
  ...[[TU0,TS],[TU1,TS],[TU0,TN],[TU1,TN]].map(([u,v])=>prism(rect(u-.5,v-.35,u+.5,v+.35),B,33.8))]);

// ---------------- Vieringtoren ----------------
// Vierkante onderbouw over de viering met muren tot NAP +38,4 en schilden met helling 1,2 naar de achtkant (AHN, 3D BAG).
// Achtkant (apothema 6,55 m, AHN) tot NAP +44,5 met een kroonlijst onder 45 graden tot apothema 7,15 op NAP +45,1; pannen
// tentdak met helling 1,6 (AHN, 3D BAG 1,54) tot apothema 2,6 op NAP +52,5, daarop de koperen spits met een uitlopende voet
// (apothema 1,7 op NAP +54,3) tot NAP +62,0 (AHN-top 62,0 met het kruis).
const OC=[XU,XV];
const base=roofed(rect(TU0,NS,TU1,NN),[[1.2,0,38.4-1.2*TU0],[-1.2,0,38.4+1.2*TU1],[0,1.2,38.4-1.2*NS],[0,-1.2,38.4+1.2*NN]]);
const drum=hull([...oct(OC,6.55,B),...oct(OC,6.55,44.5)]);
const cornice=hull([...oct(OC,6.55,44.4),...oct(OC,7.15,45.0),...oct(OC,7.15,45.1)]);
const tent=hull([...oct(OC,7.15,45.09),...oct(OC,2.6,52.5)]);
const spire=union([hull([...oct(OC,2.6,52.49),...oct(OC,1.7,54.3)]),hull([...oct(OC,1.7,54.29),[OC[0],OC[1],62.0]])]);

// ---------------- Koor: dwarse topgevel, noordvleugel en lessenaardak ----------------
// Zuidkant: topgevel op u = 47,9 (3D BAG, top NAP +37,2, helling 1,46). Noordvleugel tot v = 13,33 (BAG) met plat dak op
// NAP +29,95 en een dwars zadeldak (nok op u = 47,9, NAP +36,95, helling 1,34) met een topgevel op de noordmuur; tegen de
// transeptarm een lessenaardak (AHN: van NAP +33,3 aan de koormuur met helling 0,93). Zuidkant tegen de transeptarm een lessenaardak (z = 39,63 + 0,977 v).
const choirGable=crossGable(47.9,-1,2.55,1.46,37.2,-6.2);
const northBlock=prism(rect(42.4,5.0,57.35,13.33),B,29.95);
const wingPlanes=gablePlanes(47.9,1.34,36.95);
const northWing=union([roofed(rect(44.4,3.5,51.4,13.33),wingPlanes),roofed(rect(44.4,12.9,51.4,13.48),lift(wingPlanes,.3))]);
const leanN=roofed(rect(42.4,7.0,44.5,11.2),[[0,-.93,40.28]]);
const leanS=roofed(rect(42.4,-9.34,45.56,-6.0),[[0,.977,39.63]]);

// ---------------- Absis ----------------
// Driezijdig gesloten (AHN-goten, 3D BAG-vlakken): muren v = -4,6 en 5,2, oostzijde u = 56,3 met schuine hoeken van 2,3 m;
// schilddak met de goot op NAP +33,2 en hellingen 1,16 (zijkanten) en 1,2 (oostzijden), nok op NAP +38,9. Een lage omgang
// tot de BAG-gevel op NAP +29,2.
const AP=[[CE-.1,-4.6],[54.0,-4.6],[56.3,-2.3],[56.3,2.9],[54.0,5.2],[CE-.1,5.2]],AC=[52,RV];
const apse=roofed(AP,[edgePlane(AP[0],AP[1],33.2,1.16,AC),edgePlane(AP[4],AP[5],33.2,1.16,AC),...[1,2,3].map(i=>edgePlane(AP[i],AP[i+1],33.2,1.2,AC))]);
const ambulatory=prism([[CE-.1,-4.8],[54.43,-4.78],[57.43,-1.62],[57.35,5.4],[CE-.1,5.4]],B,29.2);

// ---------------- Dakkapelletjes ----------------
// Driehoekige dakkapelletjes (foto's): drie per kant op het schip en één per kant op het koor, 1,2 m breed en 1,0 m hoog.
const dormer=(u,side,z0)=>{const vf=side<0?(z0-(RZ-K*RV))/K:(RZ+K*RV-z0)/K,d=-side*1.3;
  return hull([[u-.6,vf,z0-.2],[u+.6,vf,z0-.2],[u,vf,z0+1.0],[u-.6,vf+d,z0-.2],[u+.6,vf+d,z0-.2],[u,vf+d,z0+1.0]])};
const dormers=union([3.5,15.65,25.5,47.9].flatMap(u=>[dormer(u,-1,38.2),dormer(u,1,38.2)]));

// ---------------- Vensters en deuren (blinde nissen) ----------------
const cuts=[];
// Westgevel: parabolische boognis 10 m breed tot NAP +37,6 met drie rondboogvensters; nis in elke schouder; klokopening.
const arch=[[-5,30.6],[5,30.6],[5,32.0],[4,34.6],[2.5,36.5],[0,37.6],[-2.5,36.5],[-4,34.6],[-5,32.0]];
cuts.push(niche([0,RV],W,arch,.3));
cuts.push(...row([0,RV],W,3,1.15,round(.75,33.4,36.0),.65));
for(const v of [-9.8,10.7])cuts.push(niche([0,v],W,round(.9,g(1.8),g(4.2)),.35));
cuts.push(niche([-.25,RV],W,round(.8,42.0,43.7),.35));
// Topgevels in de lichtbeuk: drie rondboogvensters; zijbeuken: drie lage vensters per travee.
for(const u of GU){cuts.push(...row([u,NS-.15],S,3,.9,round(.55,30.4,33.6)),...row([u,NN+.15],N,3,.9,round(.55,30.4,33.6)));}
const wallAt=(poly,u,sign)=>{let best=sign<0?-1e9:1e9;for(let i=0;i<poly.length;i++){const p=poly[i],q=poly[(i+1)%poly.length];
  if(Math.abs(p[1]-q[1])<1e-6&&u>Math.min(p[0],q[0])&&u<Math.max(p[0],q[0])&&Math.abs(p[1])>8)best=sign<0?Math.max(best,p[1]):Math.min(best,p[1]);}return best};
for(const u of [3.1,...GU,27.05]){const vs=wallAt(aisleS,u,-1),vn=wallAt(aisleN,u,1);
  cuts.push(...row([u,vs],S,3,.85,round(.55,g(1.0),g(2.7)),.3),...row([u,vn],N,3,.85,round(.55,g(1.0),g(2.7)),.3));}
// Transeptgevels: vijf hoge rondboogvensters (foto zuidzijde).
const TC=(TU0+TU1)/2;
cuts.push(...row([TC,TS],S,5,.93,round(.65,g(3.8),g(10.7)),.4),...row([TC,TN],N,5,.93,round(.65,g(3.8),g(10.7)),.4));
// Achtkant: drie rondboogvensters per zijde.
for(let k=0;k<8;k++){const a=k*Math.PI/4,n=[Math.cos(a),Math.sin(a)];cuts.push(...row([OC[0]+6.55*n[0],OC[1]+6.55*n[1]],n,3,1.15,round(.7,42.2,44.1),.35));}
// Koor: drie vensters in de zuidelijke topgevel en de noordelijke vleugelgevel; absis: een venster per zijde.
cuts.push(...row([47.9,-6.35],S,3,.85,round(.6,30.4,34.2)),...row([47.9,13.33],N,3,.85,round(.6,g(3.5),g(7.6))));
for(let i=0;i<5;i++){const p=AP[i],q=AP[i+1],m=i===0?[52.5,AP[0][1]]:i===4?[52.5,AP[5][1]]:mid(p,q);cuts.push(niche(m,outN(p,q,AC),round(.9,g(4.6),g(7.4)),.3));}
// Zijdeuren in de zuid- en noordgevels van de transeptarmen (westkant).
for(const [v,n] of [[-11.16,S],[12.38,N]])cuts.push(niche([24.5,v],n,round(1.2,g(0),g(2.6)),.3));

const body=union([nave,choir,copings,eastCross,gables,aisles,piers,westPiers,shoulders,bellGable,porch,transept,base,drum,cornice,tent,spire,
  choirGable,northBlock,northWing,leanN,leanS,apse,ambulatory,dormers]).subtract(union(cuts));
const solid=body.translate([-XU,-XV,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,6-1,0 m buiten de gevels (modelcoördinaten x = u - 35,6, y = v - 0,4).
const gp=[[-0.8,-9.5],[-0.8,10.5],[3,-13.0],[15.6,-10.6],[24,-11.9],[35.5,-14.9],[48,-7.0],[3,14.0],[15.6,11.6],[35.5,16.2],[48,14.1],[58.1,8],[58.1,0]].map(([u,v])=>[+(u-XU).toFixed(2),+(v-XV).toFixed(2)]);
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Onze Lieve Vrouw van Lourdes Nijmegen',origin:O,xAxis:axis,groundOffsetMetres:-.45,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.0268100000043841'],
  description:'Lourdeskerk (Onze Lieve Vrouw van Lourdes) aan de Hatertseweg in Nijmegen (Henri Thunnissen, 1925): schip onder een steil zadeldak met aan elke kant vier dwarse topgevels en schuine steunbeermuren over de zijbeuken, westgevel met boognis, klokkengevel, penanten, schouders en portaal onder drie puntdaken, transept met topgevels met vijf vensters, vierkante onderbouw met hoekschilden en achtkante vieringtoren met tentdak en koperen spits, koor met dwarse topgevel, lagere driezijdige absis, noordvleugel en lessenaardaken; oorsprong in het midden van de vieringtoren, x-as langs de nok naar het koor.',
  realWorld:{groundNapM:G0,groundNapRangeM:[24.86,25.0],naveRidgeNapM:RZ,naveEavesNapM:32.7,roofPitchDeg:52.5,crossGableTopNapM:GZ,aisleRoofNapM:29.72,transeptRidgeNapM:TZ,crossingBaseNapM:38.4,octagonEavesNapM:45.1,tentRoofTopNapM:52.5,spireTopNapM:62.0,apseRidgeNapM:38.9,bellGableTopNapM:45.0,octagonAcrossM:13.1,naveWidthM:14.1,widthWithAislesM:25.45,transeptLengthM:29.54,lengthM:57.4,built:1925,architect:'Henri Thunnissen'},
  sources:['https://nl.wikipedia.org/wiki/Lourdeskerk_(Nijmegen)','https://www.wikidata.org/wiki/Q2399566','https://www.openstreetmap.org/way/280781916','https://commons.wikimedia.org/wiki/Category:Lourdeskerk_(Nijmegen)','https://commons.wikimedia.org/wiki/File:Nijmegen_-_Onze-Lieve-Vrouwe-van-Lourdeskerk.jpg','https://commons.wikimedia.org/wiki/File:T.T_RK_Kerk_OLV_Lourdes_Nijmegen_(1).JPG','https://commons.wikimedia.org/wiki/File:T.T_RK_Kerk_OLV_Lourdes_Nijmegen_(3).JPG','https://commons.wikimedia.org/wiki/File:T.T_RK_Kerk_OLV_Lourdes_Nijmegen_(4).JPG','https://commons.wikimedia.org/wiki/File:T.T_RK_Kerk_OLV_Lourdes_Nijmegen_(5).JPG','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0268100000043841','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
