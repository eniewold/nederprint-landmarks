import {union,hull,prism,rect,circle,dome,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Cenakelkerk in Heilig Landstichting (gemeente Berg en Dal), rijksmonument 523627: parochie- en bedevaartskerk van Jan Stuyt
// (met Margry, Bilmeyer en Wiebenga), 1913-1915, wit gepleisterd in vroegchristelijk-byzantijnse stijl. Aan de voorkant
// (zuidwest) twee slanke vierkante torens met galmgaten en geknikte tentdaken, daartussen een frontgevel met een laag fronton
// en een grote rondboogloggia boven drie deuren; achter de voorbouw een lager voorportaal en platte zijbouwen. Het hart is een
// ronde tamboer met een kring rondboogvensters en een betonnen koepel (een van de eerste schaaldaken van Nederland), met aan
// elke zijde drie halfronde kapellen onder halve koepeltjes. Achter de tamboer een tussenlid en het vierkante priesterkoor
// onder een kruisdak met vier topgevels, een halfronde apsis met kegeldak en daaromheen de gebogen, platte sacristie. Het
// BAG-pand (0241100000002012, bouwjaar 1915) omvat ook de lage gang en het klooster naar het zuidoosten (platte daken).
// Gebouwstelsel: u langs de as naar het koor (44,5 graden in RD; BAG-gevels 43,9-45,4, de torens liggen haaks op de as), v 90
// graden linksom (naar het noordwesten), (0, 0) op RD 189691,73 / 425598,40 in het hart van de koepel. Hoogtes in NAP; het
// maaiveld loopt op van NAP +61,7 voor de torens via +62,0-62,8 langs de kapellen naar +63,2 bij het klooster en +63,8 achter
// de sacristie (AHN dtm_05m); het model staat op NAP +61,7 en loopt aan de achterkant dieper het terrein in.
const slug='cenakelkerk-heilig-landstichting',deg=44.5,rad=deg*Math.PI/180,G0=61.7,B=G0-.3;
const O=[189691.73,425598.40],axis=[+Math.cos(rad).toFixed(5),+Math.sin(rad).toFixed(5)];
// Dakvlak z = a u + b v + c; trim snijdt alles erboven weg.
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const roofed=(poly,planes,top=95)=>trim(prism(poly,B,top),planes);
const unit=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};
const at=(poly,z)=>poly.map(([u,v])=>[u,v,z]);
const N=[0,1],S=[0,-1],W=[-1,0],E=[1,0];
// Zadeldak met de nok evenwijdig aan u (nok op v = vr) of aan v (nok op u = ur), hoogte zr, helling k.
const ridgeU=(vr,zr,k)=>[[0,k,zr-k*vr],[0,-k,zr+k*vr]];
const ridgeV=(ur,zr,k)=>[[k,0,zr-k*ur],[-k,0,zr+k*ur]];
// Blinde nissen; het profiel (s, z) op het gevelvlak wordt aan de achterkant evenveel verlaagd als de nis diep is, zodat het
// plafond onder 45 graden de muur in loopt en zonder steun print.
const round=(w,z0,z1)=>{const r=w/2,p=[[-r,z0],[r,z0]];for(let k=0;k<=8;k++){const t=k*Math.PI/8;p.push([r*Math.cos(t),z1-r+r*Math.sin(t)])}return p};
const square=(w,z0,z1)=>{const r=w/2;return [[-r,z0],[r,z0],[r,z1],[-r,z1]]};
const disc=(r,zc)=>Array.from({length:12},(_,k)=>[r*Math.cos(k*Math.PI/6),zc+r*Math.sin(k*Math.PI/6)]);
const niche=([u,v],n,prof,depth=.35,front=.15)=>{const a=unit(n),t=[-a[1],a[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[front,front],[-depth,-depth]])p.push([u+s*t[0]+e*a[0],v+s*t[1]+e*a[1],z+dz]);return hull(p)};
const box=(u0,v0,u1,v1,z0,z1)=>prism(rect(u0,v0,u1,v1),z0,z1);
const polar=(r,th)=>[r*Math.cos(th*Math.PI/180),r*Math.sin(th*Math.PI/180)];
const oct=(c,r,z)=>at(circle(c,r/Math.cos(Math.PI/8),8,Math.PI/8),z);
// Bol met kruis als naald: achtkantige knop van 0,9 m en een naald (kruisen zelf zijn te dun voor 1:1000).
const finial=(c,z0,z1)=>union([hull([...oct(c,.45,z0),...oct(c,.45,z0+1.2)]),hull([...oct(c,.45,z0+1.15),[c[0],c[1],z1]])]);
const cuts=[];

// ---------------- Torens ----------------
// Twee vierkante torens van 4,05 x 4,1 m (BAG) op u = -17,2 tot -13,15 en v = ±3,95 tot ±8,05, kroonlijst op NAP +88,0
// (AHN-rand 88,0-88,5), geknikt tentdak: eerst 0,45 m flauw (helling 0,9), dan steil (1,7) tot NAP +91,15 (AHN 91,2-91,4),
// bol en kruis tot circa NAP +92,9 (AHN-maximum 92,1; foto 20531528). Gevels (foto 20531528, op de torenbreedte geschaald):
// per zijde drie kolommen galmgaten van 80,4 tot 87,0, een venstertje op 77,5-78,9, twee hoge rondboogvensters op 70,5-74,9
// en een venstertje op 67,7-69,1; in de voorgevel van de noordelijke toren een oculus op NAP +65,2.
const TU0=-17.2,TU1=-13.15,TV0=3.95,TV1=8.05,TC=88.0,TK=88.45,TA=91.15;
const towers=[];
for(const sg of [-1,1]){
  const v0=sg*TV0,v1=sg*TV1,tr=rect(TU0,Math.min(v0,v1),TU1,Math.max(v0,v1)),tc=[(TU0+TU1)/2,sg*(TV0+TV1)/2];
  const ins=rect(TU0+.45,Math.min(v0,v1)+.45,TU1-.45,Math.max(v0,v1)-.45);
  towers.push(prism(tr,B,TC),hull([...at(tr,TC-.01),...at(ins,TK)]),hull([...at(ins,TK-.01),[tc[0],tc[1],TA]]),finial(tc,TA-.75,92.9));
  const faces=[[[TU0,tc[1]],W],[[TU1,tc[1]],E],[[tc[0],sg*TV1],[0,sg]],[[tc[0],sg*TV0],[0,-sg]]];
  faces.forEach(([p,n],k)=>{
    for(const s of [-.85,0,.85])cuts.push(niche([p[0]+s*-n[1],p[1]+s*n[0]],n,round(.6,80.4,87.0)));
    if(k===3)return; // binnenzijde: lager zit de voorbouw ertegen
    cuts.push(niche(p,n,round(.6,77.5,78.9)));
    if(k===1)return; // achterzijde: daaronder de zijbouw en het voorportaal
    for(const s of [-.45,.45])cuts.push(niche([p[0]+s*-n[1],p[1]+s*n[0]],n,round(.5,70.5,74.9)));
    cuts.push(niche(p,n,round(.6,67.7,69.1)));
  });
}
cuts.push(niche([TU0,(TV0+TV1)/2],W,disc(.55,65.2)));

// ---------------- Voorbouw, voorportaal en zijbouwen ----------------
// Voorbouw tussen de torens (u = -17,2 tot -12,8): zadeldak met de nok op de as, NAP +73,45, helling 0,38 (3D BAG 0,42; foto
// 20531528 laat een fronton zien). Grote rondboogloggia van 6,7 m breed tot NAP +70,25 boven de balustrade op +66,9, met de
// mozaïektrommel 1 m terug; daaronder drie deuren van 1,5 x 2,6 m.
const front=roofed(rect(TU0,-TV0-.05,-12.8,TV0+.05),ridgeU(0,73.45,.38));
cuts.push(niche([TU0,0],W,round(6.7,66.9,70.25),1.0));
for(const s of [-2.43,0,2.43])cuts.push(niche([TU0,s],W,square(1.5,G0+.1,G0+2.6),.35));
// Voorportaal achter de voorbouw (u = -12,9 tot de tamboer): nok NAP +71,75, helling 0,44 (3D BAG), goten op +69,55.
const narthex=roofed(rect(-12.9,-5.0,-7.5,5.0),ridgeU(0,71.75,.44));
// Platte zijbouwen (doop- en Mariakapel) tussen torens en kapellen, dak op NAP +68,8 (AHN, 3D BAG 68,75-68,85); in de
// zijgevel een oculus en drie kleine rondboogvensters (foto's 20091943 en 2024).
const sides=union([box(TU1-.05,-TV1,-5.5,-3.9,B,68.8),box(TU1-.05,3.9,-5.5,TV1,B,68.8)]);
for(const sg of [-1,1]){
  cuts.push(niche([-10.0,sg*TV1],[0,sg],disc(.5,66.6)));
  for(const u of [-11.2,-10.0,-8.8])cuts.push(niche([u,sg*TV1],[0,sg],round(.6,63.2,64.8)));
}

// ---------------- Tamboer, koepel en kapellen ----------------
// Tamboer met straal 9,1 m tot NAP +74,55 (AHN-rand 74,6 op 8,5-9,0 m) met twintig rondboogvensters van 1,0 m (foto 2024).
// Koepel als omwenteling van het gemeten AHN-profiel: NAP +81,1 in het midden, 79,85 op 4 m, 78,15 op 6 m, 75,15 op 8 m en de
// voet op 8,6 m (+74,55); bol en kruis tot circa NAP +82,9 (foto 20531528; AHN 81,6).
const RD=9.1,DT=74.55;
const drum=prism(circle([0,0],RD,64),B,DT);
const cupola=dome([0,0],[[8.6,DT-.3],[8.6,DT],[8,75.15],[7.5,76.05],[7,76.9],[6.5,77.6],[6,78.15],[5,79.1],[4,79.85],[3,80.35],[2,80.72],[1,81.0],[.3,81.1]],64);
for(let k=0;k<20;k++){const th=9+18*k;cuts.push(niche(polar(RD,th),polar(1,th),round(1.0,72.0,73.95)))}
// Zes halfronde kapellen (drie per zijde, op 60, 90 en 120 graden van de as), middelpunt op 10,45 m van het hart, straal 2,9 m
// (BAG-lobben tot 13,35 m), muren tot NAP +67,9 en een halve koepel tot +70,8 (AHN 70,7-70,8; 3D BAG 67,8-71,3); drie
// rondboogvensters per kapel (foto's 20091942/43, 2024).
const lobeDome=[[2.9,67.6],[2.9,67.9]];for(let k=1;k<=7;k++){const t=k*Math.PI/16;lobeDome.push([2.9*Math.cos(t),67.9+2.9*Math.sin(t)])}lobeDome.push([.3,70.79]);
const lobes=[];
for(const th of [-120,-90,-60,60,90,120]){
  const c=polar(10.45,th);
  lobes.push(prism(circle(c,2.9,40),B,67.9),prism(circle([0,0],10.0,64),B,67.0),dome(c,lobeDome,40));
  for(const d of [-45,0,45]){const p=polar(2.9,th+d);cuts.push(niche([c[0]+p[0],c[1]+p[1]],polar(1,th+d),round(.7,63.8,66.6)))}
}

// ---------------- Tussenlid, priesterkoor, apsis en sacristie ----------------
// Tussenlid tussen tamboer en koor (u tot 11,3, v ±5,25): zadeldak, nok NAP +71,75, helling 0,40 (3D BAG), goten +69,65.
const link=roofed(rect(7.5,-5.25,11.3,5.25),ridgeU(0,71.75,.40));
// Vierkant priesterkoor u = 10,8 tot 21,4, v ±5,25 (3D BAG, BAG): kruisdak van twee zadeldaken met de nok op NAP +73,5
// (AHN 73,4-73,5, 3D BAG 73,5-73,9) en goten op +70,95, dus vier topgevels (foto's 20531532, 2024); in de zijgevels drie
// rondboogvensters boven de lage aanbouwen, het middelste hoger.
const CU0=10.8,CU1=21.4,CV=5.25,CZ=73.5,CE=70.95,cU=(CU0+CU1)/2;
const choirPoly=rect(CU0,-CV,CU1,CV);
const choir=union([roofed(choirPoly,ridgeU(0,CZ,(CZ-CE)/CV)),roofed(choirPoly,ridgeV(cU,CZ,(CZ-CE)/((CU1-CU0)/2)))]);
for(const sg of [-1,1]){
  cuts.push(niche([cU,sg*CV],[0,sg],round(1.0,67.4,71.4)));
  for(const du of [-1.7,1.7])cuts.push(niche([cU+du,sg*CV],[0,sg],round(.85,67.4,70.4)));
}
// Halfronde apsis (straal 4,6 m, BAG en 3D BAG tot u = 25,9) met muren tot NAP +69,4 en een half kegeldak tot +71,3 tegen de
// koorgevel (3D BAG 69,4-71,35).
const AC=[21.3,0],AR=4.6,arc=[];for(let k=0;k<=16;k++)arc.push(polar(AR,-90+180*k/16).map((x,i)=>x+AC[i]));
const apse=union([prism(arc,B,69.4),hull([...at(arc,69.4-.01),[AC[0],0,71.3]])]);
// Lage aanbouwen met platte daken op NAP +67,0 (AHN 67,0, 3D BAG 66,99-67,05): langs beide flanken van tussenlid en koor, de
// gebogen sacristie om de apsis (BAG-contour) en de gang naar het klooster; noordwestelijk achter het koor een deel op +67,7.
const low67=[[7.6,-8.55],[11.52,-8.62],[11.43,-21.33],[16.93,-21.76],[16.81,-33.02],[19.4,-33.05],[19.4,-12.1],[21.07,-12.08],
  [21.11,-8.66],[21.13,-7.62],[23.09,-7.24],[25.14,-6.46],[26.63,-5.18],[27.21,-4.05],[27.88,-2.66],[28.29,-1.33],[28.32,.2],
  [28.13,2.02],[26.8,4.22],[25.07,5.84],[23.51,6.53],[21.78,7.08],[21.37,7.05],[21.48,8.15],[20,8.24],[15.32,8.1],[8.41,8.09],[7.6,8.1]];
const lowBlocks=union([prism(low67,B,67.0),box(6.0,-8.6,7.7,8.1,B,67.0),box(17.6,5.0,21.45,8.2,B,67.7),
  // Gang langs de oostkant op NAP +66,3 (AHN 66,3; 3D BAG 66,32-66,37).
  box(19.3,-33.1,23.45,-12.1,B,66.3)]);
// Sacristie: rij kleine vierkante vensters onder de dakrand (foto 20531532); gang: groepjes van drie rondboogvensters in de
// zuidwestgevels (foto's 2024).
for(let k=10;k<20;k++){const [a,b]=[low67[k],low67[k+1]],d=unit([b[0]-a[0],b[1]-a[1]]);cuts.push(niche([(a[0]+b[0])/2,(a[1]+b[1])/2],[d[1],-d[0]],square(.8,65.4,66.3)))}
for(const v of [-10.6,-11.6,-12.6,-16.2,-17.2,-18.2])cuts.push(niche([11.47,v],W,round(.7,64.3,65.9)));
for(const v of [-24.3,-25.3,-26.3,-29.4,-30.4,-31.4])cuts.push(niche([16.87,v],W,round(.7,64.3,65.9)));

// ---------------- Klooster (zuidoostvleugel) ----------------
// Platte daken (AHN en 3D BAG): westblok NAP +68,45, oostblok en zuidblok twee lagen tot +71,5, gangen op +67,5 en +67,55;
// binnenplaats met fontein open (BAG). Rechthoekige vensters in de zuidwestgevels.
const cloister=union([box(4.95,-42.3,16.9,-32.9,B,68.45),box(16.85,-58.15,24.05,-32.95,B,71.5),box(10.4,-58.15,16.9,-50.1,B,71.5),
  box(4.7,-58.0,10.45,-50.1,B,67.55),box(14.65,-50.15,16.9,-42.25,B,67.5)]);
for(const v of [-34.6,-36.8,-39.0,-41.0])cuts.push(niche([4.95,v],W,square(1.0,64.4,66.2)));
for(const v of [-51.8,-54.0,-56.2])cuts.push(niche([4.7,v],W,square(1.0,64.4,66.2)));

const solid=union([...towers,front,narthex,sides,drum,cupola,finial([0,0],80.95,82.9),...lobes,link,choir,apse,lowBlocks,cloister])
  .subtract(union(cuts)).translate([0,0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,6-1 m buiten de gevels (modelcoördinaten): voor de torens (NAP +61,7, de laagste en dus bepalend), langs
// beide flanken bij de zijbouwen en kapellen, bij de gang, het klooster en achter de sacristie (NAP +62,0 tot +63,8).
// Niet naast het koor aan de noordwestkant: daar ligt een kuil tot NAP +60,8 (AHN) die het hele model liet zakken.
// groundOffsetMetres -0,5 in plaats van -0,3: met -0,3 kwam de voet in de export op één plek maar 0,14 m onder het PDOK-maaiveld.
const gp=[[-18.1,-6],[-18.1,0],[-18.1,6],[-11,9],[-11,-9],[0,14.2],[0,-14.2],[26,7.5],[10.6,-15],[4.2,-45],[25,-45],[29.2,0]];
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Cenakelkerk Heilig Landstichting',origin:O,xAxis:axis,groundOffsetMetres:-.5,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.0241100000002012'],
  description:'Cenakelkerk in Heilig Landstichting (Jan Stuyt, 1913-1915): twee vierkante torens met galmgaten, geknikte tentdaken en bol met kruis, voorbouw met fronton en grote rondboogloggia boven drie deuren, voorportaal en platte zijbouwen, ronde tamboer met vensterkring en een koepel naar het gemeten AHN-profiel, zes halfronde kapellen met halve koepels, tussenlid, vierkant priesterkoor onder een kruisdak met vier topgevels, halfronde apsis met kegeldak, gebogen platte sacristie, gang en kloostervleugel met platte daken; vensters als nissen; oorsprong in het hart van de koepel, x-as langs de kerkas naar het koor (noordoost).',
  realWorld:{groundNapM:G0,groundNapRangeM:[61.7,63.8],towerCorniceNapM:TC,towerRoofTopNapM:TA,towerCrossTopNapM:92.9,towerM:[+(TU1-TU0).toFixed(2),+(TV1-TV0).toFixed(2)],frontRidgeNapM:73.45,loggiaArchNapM:70.25,narthexRidgeNapM:71.75,drumRadiusM:RD,drumTopNapM:DT,domeTopNapM:81.1,domeCrossTopNapM:82.9,chapelRadiusM:2.9,chapelDomeTopNapM:70.8,choirRidgeNapM:CZ,choirEavesNapM:CE,choirM:[+(CU1-CU0).toFixed(2),2*CV],apseRadiusM:AR,apseRoofTopNapM:71.3,sacristyRoofNapM:67.0,cloisterRoofNapM:[67.5,68.45,71.5],built:'1913-1915',architect:'Jan Stuyt'},
  sources:['https://nl.wikipedia.org/wiki/Cenakelkerk_(Heilig_Landstichting)','https://monumentenregister.cultureelerfgoed.nl/monumenten/523627','https://www.wikidata.org/wiki/Q2586733','https://www.openstreetmap.org/way/1457495947','https://commons.wikimedia.org/wiki/Category:Cenakelkerk,_Heilig_Landstichting','https://commons.wikimedia.org/wiki/File:Overzicht_voorgevel_-_westgevel_van_de_Cenakelkerk,_met_twee_hoektorens_met_geknikte_tentdaken,_rondboogvormige_loggia_en_drie_ingangen_-_Heilig_Land-stichting_-_20531528_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Overzicht_achterzijde_van_de_Cenakelkerk,_met_de_twee_kerktorens,_koepelgewelf,_halfronde_absis_en_daaromheen_gebogen_sacristie_-_Heilig_Land-stichting_-_20531532_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Cenakelkerk,_zijgevel_-_Groesbeek_-_20091943_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:2024_Heilig_Landstichting,_Senakeltsjerke_(2).jpg','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0241100000002012','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
