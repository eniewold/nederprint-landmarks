import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Sint-Antonius van Paduakerk in Nieuw-Dijk (gemeente Montferland, bij Didam), Smallestraat 35: voormalige rooms-katholieke
// kerk van M.J. Rietbergen (eerste steen 27 september 1910, ingezegend 28 mei 1911), in 1936 met twee traveeën verlengd door
// C.A. Hardeman (Oldenzaal), gemeentelijk monument, sinds 2019 van een stichting (Wikipedia, Reliwiki). BAG-pand
// 1955100000022009 noemt bouwjaar 1920. Sobere laatneogotische kruisbasiliek van baksteen met leien daken: een middenschip met
// lichtbeuk onder een zadeldak van 55,5 graden, lage zijbeuken onder lessenaarsdaken, aan de voorgevel twee lage hoekkapellen
// met een veelhoekige kop en een steil schilddak, een lager dwarsschip met topgevels, een koor met driezijdige sluiting, lage
// sacristieën met schilddaken aan beide kanten van het koor, een plat gangpand naar de pastorie (eigen BAG-pand, niet
// vervangen) en een dakruiter op de kruising: vierkante voet, achtkante lantaarn en een koperen klokvormige kap met naald
// (AHN, 3D BAG, BAG, PDOK-luchtfoto, RCE-foto 20339536 en Commons-foto's 2009-2023).
// Gebouwstelsel: u langs de nok van het schip naar het koor (-3,4 graden onder oost in RD: BAG-gevels -3,3 tot -3,4 graden,
// nokken in de 3D BAG op dezelfde richting), v 90 graden linksom (noord); (u, v) = (0, 0) op de zuidwesthoek van de zuidbeuk,
// RD 207883,64 / 438409,45. De oorsprong van het model ligt op (u, v) = (21, 7,7) in het schip. Alle hoogtes in NAP; het
// maaiveld rond de kerk ligt op NAP +14,1 tot 14,2 (AHN dtm_05m), het model staat op NAP +14,15.
const slug='sint-antonius-van-paduakerk-didam',deg=-3.4,rad=deg*Math.PI/180,G0=14.15,B=G0-1.0,U0=21,V0=7.7;
const C0=[207883.64,438409.45],ax=[Math.cos(rad),Math.sin(rad)],nx=[-ax[1],ax[0]];
const O=[+(C0[0]+U0*ax[0]+V0*nx[0]).toFixed(2),+(C0[1]+U0*ax[1]+V0*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// Dakvlak z = a u + b v + c; het prisma wordt boven elk vlak afgesneden.
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const roofed=(poly,planes,top)=>trim(prism(poly,B,top),planes);
// Dakvlak dat op de lijn door p0 de hoogte z0 heeft en met helling k stijgt tegen de buitennormaal n in.
const edgePlane=(p0,n,k,z0)=>{const l=Math.hypot(n[0],n[1]),a=n[0]/l,b=n[1]/l;return [-k*a,-k*b,z0+k*(a*p0[0]+b*p0[1])]};
// Buitennormaal van zijde p→q van een linksom doorlopen veelhoek.
const facetNormal=(p,q)=>[q[1]-p[1],-(q[0]-p[0])];
const facetPlanes=(poly,idx,k,z0)=>idx.map(i=>edgePlane(poly[i],facetNormal(poly[i],poly[(i+1)%poly.length]),k,z0));
// Zadeldak met nok langs u op v = rv, hoogte rz en helling k; en langs v op u = ru.
const ridgeU=(rv,rz,k)=>[[0,k,rz-k*rv],[0,-k,rz+k*rv]];
const ridgeV=(ru,rz,k)=>[[k,0,rz-k*ru],[-k,0,rz+k*ru]];
const oct=(cu,cv,a,z)=>Array.from({length:8},(_,i)=>{const t=Math.PI/8+i*Math.PI/4,r=a/Math.cos(Math.PI/8);return [cu+r*Math.cos(t),cv+r*Math.sin(t),z]});
const sq=(cu,cv,h,z)=>[[cu-h,cv-h,z],[cu+h,cv-h,z],[cu+h,cv+h,z],[cu-h,cv+h,z]];
const N=[0,1],S=[0,-1],W=[-1,0],E=[1,0];

// Middenschip met lichtbeuk (BAG-voorgevel u = -0,05; 3D BAG: dakvlakken van 55,5 graden, helling 1,457): de nok op v = 7,7 en
// NAP +32,45 (3D BAG 32,49-32,55, AHN 32,3-32,4) loopt door de kruising tot u = 35,35, waar het koor met een lagere nok begint
// (AHN 32,4 tot u = 34,5, daarna 30,5-31). Lichtbeukmuren op v = 2,2 en 13,2 (aansluiting van de zijbeukdaken in de 3D BAG),
// goten daardoor op NAP +24,4 (3D BAG 24,3-24,6).
const K=1.457,RV=7.7,RZ=32.45,NS=2.2,NN=13.2,NU0=-0.05,NU1=35.35;
const roofZ=v=>RZ-K*Math.abs(v-RV);
const nave=roofed(rect(NU0,NS,NU1,NN),ridgeU(RV,RZ,K),RZ+1);
const gableWall=(u0,u1,v0,v1,planes)=>trim(prism(rect(u0,v0,u1,v1),B,50),planes.map(([a,b,c])=>[a,b,c+.45]));
// Voorgevel: topgevel 0,45 m boven het dak met een kruisvoet op de top (foto RCE 20339536).
const frontGable=union([gableWall(NU0,NU0+.9,NS,NN,ridgeU(RV,RZ,K)),prism(rect(NU0,RV-.45,NU0+.9,RV+.45),RZ-1,RZ+1.5)]);

// Zijbeuken (BAG: buitenmuren v = 0 en 15,45, tot het dwarsschip op u = 22,9): lessenaarsdaken van 26 graden (3D BAG 25,9-26,4)
// van NAP +20,3 tegen de lichtbeuk tot +19,2 aan de goot. In de vierde travee steken beide beuken verder uit (BAG u = 13,3 tot
// 18,6, 1,4 m aan de zuidkant en 1,3 m aan de noordkant), onder hetzelfde dakvlak tot een goot op +18,5.
const AK=.49,AT=20.3,AS=0,AN=15.45,AU1=22.95;
const aisleS=[[0,AK,AT-AK*NS]],aisleN=[[0,-AK,AT+AK*NN]];
const aisles=union([roofed(rect(0,AS,AU1,NS+.1),aisleS,AT+.5),roofed(rect(13.29,-1.43,18.54,.1),aisleS,AT),
  roofed(rect(0,NN-.1,AU1,AN),aisleN,AT+.5),roofed(rect(13.34,AN-.1,18.78,16.75),aisleN,AT)]);

// Hoekkapellen aan de voorgevel (BAG: driezijdige kop tot u = -1,11 en -0,98): zadeldak van 62 graden (3D BAG 62,4-62,6) met de nok
// op v = 1,45 en 14,05 en NAP +21,8 (3D BAG 21,75-21,8), goten op +19,05, en een schild van 58 graden over de kop (3D BAG
// 54,7-58,5); de nok loopt tot u = 3,9 en 2,9, waar hij boven het zijbeukdak met een topgeveltje eindigt.
const CK=1.9,CZ=21.8,CE=19.05,HK=1.6;
const chapelSW=[[3.9,0],[3.9,2.76],[-.04,2.76],[-1.11,1.95],[-1.11,.87],[0,0]];
const chapelNW=[[-.05,12.6],[2.9,12.6],[2.9,15.51],[-.39,15.51],[-.98,14.53],[-.98,13.17]];
const chapels=union([
  roofed(chapelSW,[...ridgeU(1.45,CZ,CK),...facetPlanes(chapelSW,[2,3,4],HK,CE)],CZ+1),
  roofed(chapelNW,[...ridgeU(14.05,CZ,CK),...facetPlanes(chapelNW,[3,4,5],HK,CE)],CZ+1)]);

// Dwarsschip (BAG en 3D BAG: u = 22,9 tot 31,6, kopgevels op v = -2,25 en 17,55): zadeldak van 55,5 graden met de nok op
// u = 27,25 en NAP +30,9 (3D BAG 30,8-30,9, AHN 30,7-30,8), goten op +24,56. Topgevels 0,45 m boven het dak, met een kruisvoet op
// de top en schouderstukken op de hoeken (foto's vanuit het zuiden).
const XU0=22.9,XU1=31.6,XV0=-2.25,XV1=17.55,XR=27.25,XZ=30.9;
const xPlanes=ridgeV(XR,XZ,K);
const transept=roofed(rect(XU0,XV0,XU1,XV1),xPlanes,XZ+1);
const xEave=+(XZ-K*(XU1-XU0)/2).toFixed(2);
const transeptGables=union([
  gableWall(XU0,XU1,XV0,XV0+.9,xPlanes),gableWall(XU0,XU1,XV1-.9,XV1,xPlanes),
  ...[XV0,XV1-.9].flatMap(v=>[prism(rect(XU0,v,XU0+1.0,v+.9),B,xEave+1.2),prism(rect(XU1-1.0,v,XU1,v+.9),B,xEave+1.2),
    prism(rect(XR-.45,v,XR+.45,v+.9),XZ-1,XZ+1.5)])]);

// Koor (3D BAG: muren v = 3,54 en 11,86 vanaf u = 35,35): zadeldak met de nok op v = 7,7 en NAP +30,78 (3D BAG 30,69-30,78,
// AHN 30,4-30,6), goten op +24,7, en een driezijdige sluiting tot u = 42,3 (BAG 42,2-42,4) waarvan de schilden steiler staan
// (59 graden, 3D BAG 57,2-59,3; top op +30,4 bij u = 39).
const CZ0=30.78,CS=3.54,CN=11.86,CE0=+(CZ0-K*(RV-CS)).toFixed(2);
const apse=[[35.35,CS],[39.2,CS],[42.3,5.5],[42.3,9.9],[39.2,CN],[35.35,CN]];
const choir=roofed(apse,[...ridgeU(RV,CZ0,K),...facetPlanes(apse,[1,2,3],1.7,CE0)],CZ0+1);

// Sacristieën en bijkamers naast het koor (BAG en 3D BAG):
// zuid, tegen het dwarsschip (u = 31,5 tot 35,3): tentdak met de top op (33,2, 0,1) en NAP +23,27, helling 1,47;
// zuid, tegen het koor (u = 35,25 tot 40,84): zadeldak met de nok haaks op het koor op u = 38,05 en NAP +23,0, met een schild
// naar het zuiden (3D BAG 55-56 graden, goten 18,5-19,0);
// noord, tegen het dwarsschip (u = 31,5 tot 35,05): tentdak met de top op (32,75, 15,1) en NAP +23,13, helling 1,5;
// noord, tegen het koor (u = 35,05 tot 40,84, v tot 17,55): schilddak met een korte nok op v = 15,05 van u = 37,3 tot 38,5 op
// NAP +26,58 (3D BAG 26,58, AHN 26,2-26,4), helling 1,38 (3D BAG 52,7-55,5 graden).
const pyramid=(cu,cv,z,k)=>[[k,0,z-k*cu],[-k,0,z+k*cu],[0,k,z-k*cv],[0,-k,z+k*cv]];
const sacristyS1=roofed(rect(31.5,-2.31,35.3,2.4),pyramid(33.2,.1,23.27,1.47),23.5);
const sacristyS2=roofed([[35.25,-2.32],[40.84,-2.32],[40.84,2.71],[39.3,2.71],[39.3,3.7],[35.25,3.7]],
  [...ridgeV(38.05,23.0,1.47),[0,1.47,23.0-1.47*.4]],23.5);
const annexN1=roofed(rect(31.5,13.0,35.1,17.55),pyramid(32.75,15.1,23.13,1.5),23.5);
const annexN2=roofed([[35.05,12.0],[39.2,11.86],[40.84,10.83],[40.84,17.55],[35.05,17.55]],
  [[1.38,0,26.58-1.38*37.3],[-1.38,0,26.58+1.38*38.5],...ridgeU(15.05,26.58,1.38)],27);

// Gangpand naar de pastorie (deel van hetzelfde BAG-pand, u = 19,8 tot 32,3 en v tot -8,74 tegen de pastorie): plat dak op
// NAP +17,25 (3D BAG 17,22-17,29, AHN 17,2).
const linkZ=17.25;
const link=prism([[19.8,.1],[19.8,-8.74],[26.74,-8.74],[26.74,-6.66],[32.3,-6.66],[32.3,-2.0],[31.5,-2.0],[31.5,.1]],B,linkZ);

// Dakruiter op de kruising (AHN: top NAP +40,9 bij u = 27, v = 7,5; voet 2,5 m breed): vierkante leien voet tot +34,6,
// achtkante lantaarn tot +36,9 (in werkelijkheid open met een balustrade, hier dicht), koperen klokvormige kap tot +38,9 en een
// achtkante naald tot +41,8 (foto's vanuit het zuiden en zuidoosten, geschaald op de goot en de nok van het schip; het kruis is
// te dun om te printen).
const DU=XR,DV=RV;
const ridgeTurret=union([
  prism(rect(DU-1.2,DV-1.2,DU+1.2,DV+1.2),30.0,34.6),
  hull([...sq(DU,DV,1.2,34.59),...oct(DU,DV,1.0,34.85)]),
  prism(oct(DU,DV,1.0,0).map(([x,y])=>[x,y]),34.8,36.9),
  hull([...oct(DU,DV,1.0,36.89),...oct(DU,DV,1.15,37.05)]),
  hull([...oct(DU,DV,1.15,37.04),...oct(DU,DV,1.15,37.5),...oct(DU,DV,.45,38.9)]),
  hull([...oct(DU,DV,.45,38.89),[DU,DV,41.8]])]);

// Dakkapellen op het schip (luchtfoto: twee per dakvlak op u = 8,8 en 18,6, een derde op het zuidvlak van de koortravee;
// foto's: klein, met een zadeldakje), 1,0 m breed, voorkant 1,0 m boven het dak.
const dormer=(cu,cv,n,w,hf,zf,len=2.4)=>{const l=Math.hypot(n[0],n[1]),a=[n[0]/l,n[1]/l],t=[-a[1],a[0]],p=[];
  for(const d of [.0,-len])for(const [s,z] of [[-w/2,zf-2],[w/2,zf-2],[w/2,zf+hf],[0,zf+hf+w/2],[-w/2,zf+hf]])p.push([cu+t[0]*s+a[0]*d,cv+t[1]*s+a[1]*d,z]);return hull(p)};
const dormers=union([8.8,18.6].flatMap(u=>[dormer(u,4.0,S,1.0,1.0,roofZ(4.0)),dormer(u,11.4,N,1.0,1.0,roofZ(11.4))]).concat(dormer(33.4,4.0,S,1.0,1.0,roofZ(4.0))));

// Steunberen (BAG: 0,6-0,7 m breed en 0,67 m diep op u = 3,4 en 8,6 aan beide zijbeuken; hier 0,9 m breed) met een schuine kap
// onder de goot; diagonale beren op de vrije hoeken van het dwarsschip en op de hoeken van de koorsluiting; lisenen van 0,35 m
// tussen de vensters van de lichtbeuk (foto's vanuit het zuiden).
const buttress=(u,v,n,w=.9,d0=.7,d1=.4,zs=17.6,zt=19.0)=>{const l=Math.hypot(n[0],n[1]),a=[n[0]/l,n[1]/l],t=[-a[1],a[0]],p=[];
  for(const s of [-w/2,w/2])for(const [o,z] of [[-.3,B],[d0,B],[d0,zs],[d1,zt-d1],[-.3,zt+.3]])p.push([u+t[0]*s+a[0]*o,v+t[1]*s+a[1]*o,z]);return hull(p)};
const pilaster=(u,v,a)=>{const t=[-a[1],a[0]],p=[];for(const s of [-.45,.45])for(const [o,z] of [[-.3,19.0],[.35,19.0],[.35,23.4],[0,23.75],[-.3,24.05]])p.push([u+t[0]*s+a[0]*o,v+t[1]*s+a[1]*o,z]);return hull(p)};
const BAYS=[3.4,8.6,13.8,19.0];
const buttresses=union([
  ...[3.4,8.6].flatMap(u=>[buttress(u,AS,S),buttress(u,AN,N)]),
  buttress(XU0,XV0,[-1,-1],.9,.7,.4,22.0,24.0),buttress(XU0,XV1,[-1,1],.9,.7,.4,22.0,24.0),
  buttress(42.3,5.5,[1,-.6],.9,.7,.4,21.5,24.0),buttress(42.3,9.9,[1,.6],.9,.7,.4,21.5,24.0),
  ...BAYS.flatMap(u=>[pilaster(u,NS,S),pilaster(u,NN,N)])]);

// Vensters, deuren en de roos als blinde nissen van 0,35 m. Het profiel (s, z) op het gevelvlak wordt aan de achterkant
// evenveel verlaagd als de nis diep is, zodat het plafond onder 45 graden de muur in loopt en zonder steun print.
const pointed=(w,z0,z1)=>{const r=w/2;return [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]]};
const round=(d,zc,n=16)=>Array.from({length:n},(_,i)=>{const t=2*Math.PI*i/n;return [d/2*Math.cos(t),zc+d/2*Math.sin(t)]});
const niche=([u,v],n,prof,depth=.35)=>{const l=Math.hypot(n[0],n[1]),a=[n[0]/l,n[1]/l],t=[-a[1],a[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[.1,.1],[-depth,-depth]])p.push([u+s*t[0]+e*a[0],v+s*t[1]+e*a[1],z+dz]);return hull(p)};
const cuts=[];
// Lichtbeuk: per travee een spitsboogvenster (foto's vanuit het zuiden en zuidwesten).
for(const u of [1.7,6.0,11.2,16.4,21.0])cuts.push(niche([u,NS],S,pointed(1.6,20.8,23.9)),niche([u,NN],N,pointed(1.6,20.8,23.9)));
// Zijbeuken: per travee twee smalle vensters (foto vanuit het zuidoosten); de zuidbeuk niet achter het gangpand.
for(const u of [6.0,11.2,16.4,21.0])for(const s of [-.6,.6]){
  if(u<19)cuts.push(niche([u+s,u===16.4?-1.43:AS],S,pointed(.9,15.6,17.9)));
  cuts.push(niche([u+s,u===16.4?16.75:AN],N,pointed(.9,15.6,17.9)));}
// Voorgevel: hoofdportaal met twee zijdeuren, roosvenster en een smal venster in de top (foto RCE 20339536).
cuts.push(niche([NU0,RV],W,pointed(2.0,G0,18.3),.5),niche([NU0,3.9],W,pointed(1.2,G0,17.6),.5),niche([NU0,11.5],W,pointed(1.2,G0,17.6),.5));
cuts.push(niche([NU0,RV],W,round(3.4,21.8)),niche([NU0,RV],W,pointed(.9,27.4,29.2)));
// Hoekkapellen: een venster in de kop.
cuts.push(niche([-1.11,1.41],W,pointed(.9,15.5,18.0)),niche([-.98,13.85],W,pointed(.9,15.5,18.0)));
// Dwarsschip: een groot venster met maaswerk in beide kopgevels (zuid boven het gangpand), een smal venster in de top en een
// venster in de westwand van elke arm.
cuts.push(niche([XR,XV0],S,pointed(2.8,18.6,25.0)),niche([XR,XV1],N,pointed(2.8,17.4,25.0)));
cuts.push(niche([XR,XV0],S,pointed(.9,26.6,28.4)),niche([XR,XV1],N,pointed(.9,26.6,28.4)));
cuts.push(niche([XU0,-1.1],W,pointed(1.0,19.5,23.3)),niche([XU0,16.4],W,pointed(1.0,19.5,23.3)));
// Koorsluiting: een venster in elk vlak.
for(const i of [1,2,3]){const p=apse[i],q=apse[i+1];cuts.push(niche([(p[0]+q[0])/2,(p[1]+q[1])/2],facetNormal(p,q),pointed(1.2,18.0,23.4)))}
// Sacristieën, bijkamers en gangpand: vensters in de buitenmuren.
cuts.push(niche([33.4,-2.31],S,pointed(1.0,15.2,17.6)),niche([36.6,-2.32],S,pointed(1.0,15.2,17.6)),niche([39.3,-2.32],S,pointed(1.0,15.2,17.6)));
cuts.push(niche([33.3,17.55],N,pointed(1.0,15.2,17.8)),niche([36.6,17.55],N,pointed(1.0,15.2,18.6)),niche([39.3,17.55],N,pointed(1.0,15.2,18.6)));
cuts.push(niche([19.8,-3.2],W,pointed(1.0,15.0,16.8)),niche([19.8,-5.8],W,pointed(1.0,15.0,16.8)));

const solid=union([nave,frontGable,aisles,chapels,transept,transeptGables,choir,sacristyS1,sacristyS2,annexN1,annexN2,link,ridgeTurret,dormers,buttresses])
  .subtract(union(cuts)).translate([-U0,-V0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,7-1,0 m buiten de gevels (modelcoördinaten): voor de voorgevel, langs beide zijbeuken, voor de kopgevel van
// het noordelijke dwarsschip, langs de bijkamers, achter de koorsluiting en langs de zuidelijke sacristie.
const gp=[[-1.9,4.5],[-1.9,11.0],[6.0,-.8],[11.2,-.8],[17.0,-2.3],[6.0,16.3],[11.2,16.3],[21.0,16.3],[27.25,18.4],[37.9,18.4],[43.2,7.7],[37.9,-3.1]]
  .map(([u,v])=>[+(u-U0).toFixed(2),+(v-V0).toFixed(2)]);
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Sint-Antonius van Paduakerk Nieuw-Dijk',origin:O,xAxis:axis,groundOffsetMetres:-.5,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.1955100000022009'],
  description:'Voormalige rooms-katholieke Sint-Antonius van Paduakerk (M.J. Rietbergen, 1910-1911, in 1936 met twee traveeën verlengd door C.A. Hardeman) in Nieuw-Dijk bij Didam: laatneogotische kruisbasiliek met middenschip en lichtbeuk onder een zadeldak van 55,5 graden, zijbeuken onder lessenaarsdaken, twee hoekkapellen met veelhoekige kop en steil schilddak aan de voorgevel met roosvenster en portalen, een lager dwarsschip met topgevels, een koor met driezijdige sluiting, sacristieën met schild- en tentdaken naast het koor, het platte gangpand naar de pastorie, dakkapellen, steunberen, lisenen en spitsboogvensters als nissen, en een dakruiter op de kruising met vierkante voet, achtkante lantaarn, klokvormige kap en naald; X langs de nok van het schip naar het koor (oost), Y naar het noorden, oorsprong in het schip op het maaiveld (NAP +14,15).',
  realWorld:{groundNapM:G0,ridgeNapM:RZ,eavesNapM:+roofZ(NS).toFixed(2),roofPitchDeg:55.5,aisleEavesNapM:+(AT-AK*NS).toFixed(2),aisleTopNapM:AT,transeptRidgeNapM:XZ,transeptEavesNapM:xEave,choirRidgeNapM:CZ0,choirEavesNapM:CE0,chapelRidgeNapM:CZ,sacristyRidgeNapM:23.27,northAnnexRidgeNapM:26.58,linkRoofNapM:linkZ,turretBaseTopNapM:34.6,turretLanternTopNapM:36.9,turretCapTopNapM:38.9,turretNeedleTopNapM:41.8,churchM:[+(42.3-NU0+1.11).toFixed(2),+(XV1-XV0).toFixed(2)],built:'1910-1911, verlengd 1936',architect:'M.J. Rietbergen; uitbreiding C.A. Hardeman'},
  sources:['https://nl.wikipedia.org/wiki/Sint-Antonius_van_Paduakerk_(Nieuw-Dijk)','https://reliwiki.nl/index.php/Nieuw-Dijk,_Smallestraat_35_-_Antonius_van_Padua','https://commons.wikimedia.org/wiki/Category:Church_of_Saint_Anthony_of_Padua,_Nieuw-Dijk','https://commons.wikimedia.org/wiki/File:Exterieur_OVERZICHT_ZUIDWESTZIJDE_EN_PASTORIE_-_Nieuw-Dijk_-_20339536_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Nieuw-Dijk,_de_Sint_Antonius_van_Paduakerk_GM1855-wikinr3_IMG_4908_2020-04-19_17.27.jpg','https://commons.wikimedia.org/wiki/File:Nieuw-Dijk-smallestraat-185164.jpg','https://commons.wikimedia.org/wiki/File:Sint-Antonius_van_Paduakerk_Nieuw-Dijk,_2023.jpg','https://www.openstreetmap.org/way/277144386','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1955100000022009','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
