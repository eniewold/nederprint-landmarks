import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Ontmoetingskerk Zevenaar, Marktstraat 24 (rijksmonument 40423): hervormde zaalkerk van 1658-1660 (jaartalankers 1658 in de
// zuidgevel, ingewijd 1 mei 1660), tot 2001 'hervormde kerk'. Bakstenen zaal met een steil leien zadeldak, een tuitgevel met
// opgemetselde rand, schouderstukken en een schoorsteen op de top aan de zuidkant, een driezijdige sluiting met schilddak aan
// de noordkant, drie rondboogvensters per langsgevel, een dakkapelletje met spits dakje aan de straatkant en een houten
// klokkentorentje net achter de tuitgevel: een vierkante leien voet op de nok, een achtkante open lantaarn met zuiltjes en een
// slanke helmspits. Tegen de straatgevel bij de sluiting staat een lage aanbouw met trapgevel naar de straat en een groot
// driedelig venster; voor de tuitgevel een klassiek ingangsportaal; aan de westkant een vlakke verbindingsvleugel en een
// zaalgebouw met dubbel zadeldak. Eén BAG-pand (0299100000399642, bouwjaar 1660) voor kerk, aanbouwen en zaalgebouw.
// Gebouwstelsel: u langs de nok van de tuitgevel naar de sluiting (67,6 graden in RD, de richting van de nok in de 3D BAG en
// de BAG-gevels), v 90 graden linksom (west-noordwest, van de straat af). De oosthoek van de tuitgevel, RD 202364,64 /
// 437848,09, ligt op u = 0, v = 0. De oorsprong ligt midden op de nok (u = 9,9, v = 5,18); het model staat in x = u - 9,9,
// y = v - 5,18; de tuitgevel kijkt naar -x, de straat (Marktstraat) ligt naar -y.
// Hoogtes ten opzichte van het maaiveld: AHN dtm_05m NAP +11,96..12,10 aan de straat en +12,2..12,34 aan de westkant en op
// het binnenplein (3D BAG-maaiveld 12,01); de modelnul op NAP +12,15.
const slug='ontmoetingskerk-zevenaar',G0=12.15,B=-.3,UO=9.9,VO=5.18;
const C0=[202364.64,437848.09],A=67.6*Math.PI/180,ax=[Math.cos(A),Math.sin(A)],nx=[-ax[1],ax[0]];
const O=[+(C0[0]+UO*ax[0]+VO*nx[0]).toFixed(2),+(C0[1]+UO*ax[1]+VO*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// RD (min 202300 / 437800) → gebouwstelsel.
const toUV=([x,y])=>{const d=[x+202300-C0[0],y+437800-C0[1]];return [d[0]*ax[0]+d[1]*ax[1],d[0]*nx[0]+d[1]*nx[1]]};
// z <= a u + b v + c voor elk vlak [a, b, c].
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const roofed=(poly,planes,top=40)=>trim(prism(poly,B,top),planes);

// Kerkzaal (BAG: v = 0 tot 10,36, tuitgevel op u = 0) met driezijdige sluiting: kopse zijde op u = 19,75 van v = 3,05 tot
// 7,31, schuine zijden onder 45 graden naar u = 16,7 (BAG en 3D BAG). Goten op NAP +19,75 (3D BAG 19,56-19,98), nok op NAP
// +27,15 (3D BAG 27,11-27,17, AHN-DSM 27,0-27,3) op v = 5,18; alle dakvlakken 55 graden (helling 1,43; 3D BAG 53,8-54,8).
// Het eind van de nok ligt daarmee op u = 14,57 (3D BAG 14,43).
const W=10.36,VC=W/2,EAVE=19.75-G0,RIDGE=27.15-G0,K=(RIDGE-EAVE)/VC,K2=K/Math.SQRT2,U1=19.75,UD=16.7;
const eastRoof=[0,K,EAVE],westRoof=[0,-K,EAVE+K*W],frontRoof=[-K,0,EAVE+K*U1],seRoof=[-K2,K2,EAVE+K2*UD],nwRoof=[-K2,-K2,EAVE+K2*(UD+W)];
const hallPoly=[[0,0],[UD,0],[U1,U1-UD],[U1,W-(U1-UD)],[UD,W],[0,W]];
const hall=roofed(hallPoly,[eastRoof,westRoof,frontRoof,seRoof,nwRoof]);
// Tuitgevel (foto's RCE 1960 en Reliwiki): de rand staat 0,45 m boven het dakvlak, met een schouderstuk op elke voet en een
// schoorsteen op de top tot NAP +28,15 (AHN-DSM 27,95 op de gevel).
const lift=([a,b,c],d)=>[a,b,c+d];
const gable=roofed(rect(-.05,0,.6,W),[lift(eastRoof,.45),lift(westRoof,.45)]);
const kneelers=[prism(rect(-.05,0,.75,.95),B,EAVE+1.1),prism(rect(-.05,W-.95,.75,W),B,EAVE+1.1)];
const chimney=prism(rect(-.05,VC-.5,.85,VC+.5),B,28.15-G0);
// Dakkapelletje in het oostelijke dakvlak bij de tuitgevel (foto's: u ongeveer 1,9; smal, met een spits dakje): 0,95 m breed,
// voorkant 0,9 m boven het dakvlak.
const dormer=union([roofed(rect(1.45,1.1,2.4,3.4),[],EAVE+K*1.1+.95),hull([[1.45,1.1,EAVE+K*1.1+.95],[2.4,1.1,EAVE+K*1.1+.95],[2.4,3.4,EAVE+K*1.1+.95],[1.45,3.4,EAVE+K*1.1+.95],[1.925,1.6,EAVE+K*1.1+1.6],[1.925,3.0,EAVE+K*1.1+1.6]])]);

// Klokkentorentje (AHN-DSM: top van 37,7 NAP op u = 1,75, v = 5,2): vierkante leien voet van 2,3 m die 0,5 m boven de nok
// uitkomt, achtkante lantaarn tot NAP +29,75 met een blinde rondboog in elke zijde, kroonlijst, een gezwenkte achtkante helm
// en een naald tot NAP +38,95 (verhoudingen van de foto's, geschaald op nok en AHN-top).
const TC=[1.75,VC],oct=(r,z)=>Array.from({length:8},(_,k)=>{const t=Math.PI/8+k*Math.PI/4;return [TC[0]+r*Math.cos(t),TC[1]+r*Math.sin(t),z]});
const TB=RIDGE+.5,TL=29.75-G0,TIP=38.95-G0;
const turretBase=prism(rect(TC[0]-1.15,TC[1]-1.15,TC[0]+1.15,TC[1]+1.15),EAVE,TB);
const lantern=hull([...oct(1.24,TB-.01),...oct(1.24,TL)]);
const cornice=hull([...oct(1.24,TL-.01),...oct(1.36,TL+.12),...oct(1.36,TL+.32)]);
const helmProfile=[[1.36,TL+.32],[1.05,TL+.9],[.78,TL+1.6],[.58,TL+2.5],[.42,TL+3.6]];
const helm=[];for(let i=0;i+1<helmProfile.length;i++){const [r0,z0]=helmProfile[i],[r1,z1]=helmProfile[i+1];helm.push(hull([...oct(r0,z0),...oct(r1,z1)]))}
const needle=hull([...oct(.42,TL+3.6),[TC[0],TC[1],TIP]]);

// Ingangsportaal voor de tuitgevel en de verbindingsvleugel naar het zaalgebouw, het zaalgebouw met dubbel zadeldak en het
// lage hoekje naast de sluiting: dakvlakken uit de 3D BAG (LoD2.2), elk als planvergelijking boven zijn veelhoek; platte
// daken op hun gemiddelde hoogte. Zie annexFaces() onderaan. Portaal en vleugel plat op NAP +15,58, zaalgebouw goten +17,6,
// nokken +20,4, kilgoot +18,45.
const fitPlane=(pts)=>{let s=[[0,0,0],[0,0,0],[0,0,0]],r=[0,0,0];for(const [u,v,z] of pts){const q=[u,v,1];for(let i=0;i<3;i++){r[i]+=q[i]*z;for(let k=0;k<3;k++)s[i][k]+=q[i]*q[k]}}
  const det=(m)=>m[0][0]*(m[1][1]*m[2][2]-m[1][2]*m[2][1])-m[0][1]*(m[1][0]*m[2][2]-m[1][2]*m[2][0])+m[0][2]*(m[1][0]*m[2][1]-m[1][1]*m[2][0]);
  const D=det(s);return [0,1,2].map(i=>det(s.map((row,j)=>row.map((x,k)=>k===i?r[j]:x)))/D)};
const annexes=annexFaces().map(face=>{const pts=face.map(([x,y,z])=>[...toUV([x,y]),z-G0]);const poly=pts.map(([u,v])=>[u,v]);
  let [a,b,c]=fitPlane(pts);const zs=pts.map(p=>p[2]),zmean=zs.reduce((s,z)=>s+z,0)/zs.length;
  if(Math.atan(Math.hypot(a,b))<3*Math.PI/180){a=0;b=0;c=zmean}
  return roofed(poly,[[a,b,c]],Math.max(...zs)+1)});

// Aanbouw tegen de straatgevel bij de sluiting (BAG: u = 13,2 tot 19,0, v = -5,95 tot 0): zadeldak haaks op de kerk met de
// nok op u = 16,1 en NAP +20,2, goten op NAP +16,85 (3D BAG 16,8-17,2; 48 graden), trapgevel naar de straat (ansichtkaart
// 1985: getrapte rand op rondboogfriezen; hier twee treden van 0,95 m per kant en een topstuk van 2 m). Het strookje tussen kerk en
// aanbouw (u = 11,65 tot 13,2) ligt onder het doorgezette oostelijke kerkdak (3D BAG).
const AU0=13.2,AU1=19.0,AV0=-5.95,AUC=(AU0+AU1)/2,AR=20.2-G0,AK=(AR-(16.85-G0))/((AU1-AU0)/2);
const annexRoof=[[AK,0,AR-AK*AUC],[-AK,0,AR+AK*AUC]];
const annex=roofed(rect(AU0,AV0,AU1,.4),annexRoof);
const steps=[];for(let i=0;i<2;i++){const ua=AU0+.95*i,ub=AU0+.95*(i+1),top=AR-AK*(AUC-ub)+.45;steps.push(prism(rect(ua,AV0,ub,AV0+.6),B,top),prism(rect(2*AUC-ub,AV0,2*AUC-ua,AV0+.6),B,top))}
steps.push(prism(rect(AUC-1.0,AV0,AUC+1.0,AV0+.6),B,AR+.5));
const lean=roofed(rect(11.6,-1.78,AU0+.1,.3),[eastRoof]);
// Plint onder het hele BAG-pand tot 2,9 m, zodat er tussen de delen geen gaten vallen.
const base=prism(bagFootprint().map(toUV),B,2.9);

let solid=union([base,hall,gable,...kneelers,chimney,dormer,turretBase,lantern,cornice,...helm,needle,...annexes,annex,...steps,lean]);

// Vensters, deuren en blinde nissen met een spitse bovenkant van 45 graden. niche(u, v, hoek, breedte, z0, z1, diepte): (u, v)
// op het geveloppervlak, hoek = richting de muur in.
const niche=(u,v,ang,w,z0,z1,depth=.35)=>{const r=w/2,p=[];
  for(const [a,b] of [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]])for(const d of [-.6,depth])p.push([a,d,b]);
  return hull(p).rotate([0,0,ang-90]).translate([u,v,0])};
const cuts=[];
// Langsgevels: drie rondboogvensters per kant (foto's oostzijde: u = 4,2 / 7,5 / 10,7; 1,5 m breed, borstwering 3,6 m, top
// 6,7 m); de westzijde gespiegeld, boven het platte dak van de verbindingsvleugel.
for(const u of [4.2,7.5,10.7])cuts.push(niche(u,0,90,1.5,3.6,6.7),niche(u,W,-90,1.5,3.75,6.7));
// Sluiting: een rondboogvenster in elke zijde (ansichtkaart 1955: zelfde vensters als in de langsgevels).
const mid=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2];
{const [a,b]=[mid([UD,0],[U1,U1-UD]),mid([U1,W-(U1-UD)],[UD,W])];cuts.push(niche(a[0],a[1],135,1.4,3.6,6.6),niche(U1,VC,180,1.4,3.6,6.6),niche(b[0],b[1],-135,1.4,3.6,6.6))}
// Tuitgevel boven het portaal: twee smalle blinde nissen naast de schoorsteen (foto's: smalle openingen in de gevel).
cuts.push(niche(0,3.2,0,.6,9.0,10.8),niche(0,W-3.2,0,.6,9.0,10.8));
// Ingangsportaal (gevel op v = 3,5, u = -3,1 tot 0): deur met bovenlicht.
cuts.push(niche(-1.55,3.5,90,1.3,0,2.9));
// Aanbouw: driedelig venster en een venster in de trapgevel.
for(const du of [-1.05,0,1.05])cuts.push(niche(AUC+du,AV0,90,.9,1.0,3.2));
cuts.push(niche(AUC,AV0,90,.9,5.0,6.6));
// Lantaarn: in elk van de acht vlakken een blinde rondboog tussen de zuiltjes.
for(let k=0;k<8;k++){const t=Math.PI/8+k*Math.PI/4+Math.PI/8,ap=1.24*Math.cos(Math.PI/8);cuts.push(niche(TC[0]+ap*Math.cos(t),TC[1]+ap*Math.sin(t),t*180/Math.PI+180,.6,TB+.25,TL-.15,.3))}
solid=union(solid.subtract(union(cuts)).decompose().filter(c=>c.volume()>.01)).translate([-UO,-VO,0]);

if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,5-1 m buiten de gevels: drie langs de straatgevel, twee voor de aanbouw, één voor de sluiting, twee op het
// binnenplein tussen kerk en zaalgebouw, twee aan de noordkant en één aan de westkant van het zaalgebouw (u, v; hieronder als
// x = u - 9,9, y = v - 5,18).
const groundSamplePoints=[[2,-.8],[6,-.8],[10,-.8],[14,-6.7],[18,-6.7],[20.5,VC],[10,14],[16,15],[19.8,24],[19.8,31],[8,34.4]].map(([u,v])=>[+(u-UO).toFixed(2),+(v-VO).toFixed(2)]);
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Ontmoetingskerk Zevenaar',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints,
  replacesBuildings:['NL.IMBAG.Pand.0299100000399642'],
  description:'Hervormde zaalkerk van 1658-1660 met steil zadeldak, tuitgevel met schoorsteen (-x), driezijdige sluiting (+x), dakkapelletje, houten klokkentorentje met lantaarn en helmspits, aanbouw met trapgevel aan de straat (-y), ingangsportaal en zaalgebouw met dubbel zadeldak (+y); oorsprong midden op de nok.',
  realWorld:{groundNapM:G0,ridgeNapM:27.15,eavesNapM:19.75,roofPitchDeg:+(Math.atan(K)*180/Math.PI).toFixed(1),turretLanternTopNapM:+(TL+G0).toFixed(2),spireTipNapM:+(TIP+G0).toFixed(2),hallM:[19.75,10.36],annexRidgeNapM:20.2},
  sources:['https://reliwiki.nl/index.php/Zevenaar,_Marktstraat_24_-_Ontmoetingskerk','https://nl.wikipedia.org/wiki/Ontmoetingskerk_(Zevenaar)','https://monumentenregister.cultureelerfgoed.nl/monumenten/40423','https://commons.wikimedia.org/wiki/File:Exterieur_naar_het_noorden_-_Zevenaar_-_20221774_-_RCE.jpg','https://www.openstreetmap.org/way/271334295','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0299100000399642','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));

// BAG-contour van pand 0299100000399642 (PDOK BAG WFS), RD min 202300 / 437800.
function bagFootprint(){return [[57.28,57.4],[52.59,59.07],[50.56,59.79],[47.97,60.72],[52.48,73.74],[45.43,76.19],[45.4,76.09],[40.57,77.78],[33.84,58.56],[35.57,57.95],[46.18,54.17],[46.55,55.12],[52.65,53.04],[52.14,51.7],[53.32,51.21],[57.04,49.5],[56.56,48.46],[60.22,46.58],[61.43,49.45],[64.64,48.09],[69.33,58.8],[70.69,58.2],[71.36,59.58],[75.19,58.06],[77.38,63.44],[71.79,65.64],[72.05,66.28],[69.94,67.12],[69.84,66.86],[69.65,66.93],[69.37,67.54],[65.31,69.14],[61.29,67.34]]}
// Dakvlakken van zaalgebouw, verbindingsvleugel met portaal en het hoekje naast de sluiting uit de 3D BAG (LoD2.2, AHN4),
// [x, y, z] met x, y in RD min 202300 / 437800 en z in NAP. 3D BAG: CC BY 4.0, 3DGI / TU Delft.
function annexFaces(){return [[[44.13,76.53,20.36],[40.57,77.78,17.57],[33.84,58.56,17.61],[37.38,57.3,20.4]],[[71.86,65.29,15.12],[71.98,65.57,15.11],[71.8,65.64,15.12],[72.05,66.28,15.09],[70.19,67.02,15.16],[70.54,65.72,15.17]],[[48.05,60.7,15.56],[46.06,54.52,15.6],[46.29,54.45,15.6],[46.55,55.13,15.6],[52.65,53.04,15.59],[52.14,51.7,15.6],[53.32,51.21,15.59],[57.04,49.5,15.59],[56.57,48.46,15.6],[60.22,46.58,15.59],[61.04,48.51,15.58],[59.86,49.24,15.58],[60.12,50.13,15.57],[59.84,50.26,15.57],[59.56,50.39,15.57],[59.48,50.4,15.57],[59.08,49.73,15.58],[57.76,50.55,15.58],[55.23,50.76,15.59],[55.69,51.83,15.58],[54.95,52.29,15.58],[56.74,57.59,15.55]],[[39.84,56.43,18.49],[46.64,75.77,18.45],[45.44,76.19,19.38],[45.4,76.09,19.38],[44.13,76.53,20.36],[37.38,57.3,20.4]],[[42.16,55.6,20.43],[48.98,74.96,20.4],[46.64,75.77,18.45],[39.84,56.43,18.49]],[[48.98,74.96,20.4],[42.16,55.6,20.43],[46.19,54.17,17.25],[46.29,54.45,17.25],[46.06,54.52,17.43],[48.05,60.7,17.55],[47.98,60.72,17.61],[52.48,73.74,17.65]]]}
