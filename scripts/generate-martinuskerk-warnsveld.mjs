import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Martinuskerk Warnsveld (gemeente Zutphen, Gelderland), Kerkplein 1: protestantse dorpskerk, rijksmonument 38316. Driebeukige
// pseudobasiliek (schip XV B) met ingebouwde westtoren (tufsteen ca. 1100, bovenste geleding baksteen eind 15e eeuw) onder een
// tentdak, een koor van ca. 1400 met driezijdige sluiting, en aan weerszijden van het koor een lagere koorkapel. Eén BAG-pand
// (0301100000001619, bouwjaar 1100) met schip, toren, koor, kapellen en het portaal tegen de zuidwesthoek.
// Gebouwstelsel: u langs de langsgevels van west naar oost (-7,6 graden in RD, de richting van de BAG-gevels en van de nokken in
// de 3D BAG), v 90 graden linksom (noordnoordoost). Het punt u = 0, v = 0 ligt op de zuidgevel bij de eerste steunbeer,
// RD 212060,283 / 461883,941; de zuidgevel ligt op v = 0, de noordgevel op v = 14,5, de westgevel op u = -6,29.
// De oorsprong ligt midden in het schip op de as (u = 5, v = 7,25); het model staat in x = u - 5, y = v - 7,25, de toren kijkt
// naar -x.
// Hoogtes ten opzichte van het maaiveld: AHN dtm_05m NAP +8,97 tot +9,05 aan de zuid-, west- en oostkant, +9,1 tot +9,3 aan de
// noordkant (3D BAG-grondvlak 8,91); de modelnul op NAP +9,00.
const slug='martinuskerk-warnsveld',G0=9.00,B=-.3,UO=5,VO=7.25;
const C0=[212060.283,461883.941],A=-7.6*Math.PI/180,ax=[Math.cos(A),Math.sin(A)],nx=[-ax[1],ax[0]];
const O=[+(C0[0]+UO*ax[0]+VO*nx[0]).toFixed(2),+(C0[1]+UO*ax[1]+VO*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// z <= a u + b v + c voor elk vlak [a, b, c].
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const raise=(planes,d)=>planes.map(([a,b,c])=>[a,b,c+d]);
// Dakvlak boven de muurlijn p0-p1 (binnenkant links van p0->p1): goot e op de muur, helling k naar binnen.
const edgePlane=([u0,v0],[u1,v1],e,k)=>{const L=Math.hypot(u1-u0,v1-v0),n=[-(v1-v0)/L,(u1-u0)/L];return [k*n[0],k*n[1],e-k*(n[0]*u0+n[1]*v0)]};
// Gootlijst langs p0-p1 (buitenkant rechts): overstek ds, plaat th dik aan de buitenrand, onderkant onder 45 graden terug naar
// de muur, afgesneden door de dakvlakken.
const eaveStrip=(p0,p1,e,k,planes,ext=[0,0],ds=.35,th=.3)=>{const L=Math.hypot(p1[0]-p0[0],p1[1]-p0[1]),d=[(p1[0]-p0[0])/L,(p1[1]-p0[1])/L],out=[d[1],-d[0]];
  const at=(p,s,o,z)=>[p[0]+d[0]*s+out[0]*o,p[1]+d[1]*s+out[1]*o,z];const zo=e-k*ds-th,pts=[];
  for(const [p,s] of [[p0,-ext[0]],[p1,ext[1]]])pts.push(at(p,s,-.1,zo-ds-.1),at(p,s,ds,zo),at(p,s,ds,e+3),at(p,s,-.1,e+3));
  return trim(hull(pts),planes)};
// Steunbeer op muurpunt p, naar buiten in richting dir, breedte w; tiers = [[z1, uitsprong], ...] met afzaten onder 45 graden,
// de bovenste afzaat loopt terug tot de muur.
const buttress=(p,dir,w,tiers)=>{const L=Math.hypot(...dir),o=[dir[0]/L,dir[1]/L],t=[-o[1],o[0]],h=w/2;
  const ring=(a,b,z)=>[[-h,a],[h,a],[h,b],[-h,b]].map(([s,r])=>[p[0]+t[0]*s+o[0]*r,p[1]+t[1]*s+o[1]*r,z]);
  const parts=[];let z0=B;
  for(let i=0;i<tiers.length;i++){const [z1,r]=tiers[i],rn=i+1<tiers.length?tiers[i+1][1]:0;
    parts.push(hull([...ring(-.6,r,z0),...ring(-.6,r,z1),...ring(-.6,rn,z1+(r-rn)),...ring(-.6,-.6,z1+(r-rn))]));z0=z1}
  return union(parts)};

// Schip met zijbeuken (BAG): u = -6,29 tot de oostgevel op 16,3 (AHN: de nok van het schip stopt tussen u = 16,0 en 16,5;
// BAG-steunberen op 16,0-16,9 en 15,4-16,3), v = 0 tot 14,5. Pseudobasiliek onder één geknikt zadeldak (AHN, mediaan over
// u = 1-15): zijbeukvlakken met helling 1,02 (45,6 graden) vanaf de goot op NAP +16,04, schipvlakken met helling 1,51
// (56,5 graden) tot de nok op NAP +25,20 (3D BAG-nok 25,0) op v = 7,25; de knik ligt 3,6 m uit de as op NAP +19,76.
const NW=14.5,VC=7.25,NE0=16.3,NR=25.20-G0,KU=1.51,KL=1.02,NEv=16.04-G0,DK=(NR-NEv-KL*VC)/(KU-KL);
const lowS=[0,KL,NEv],lowN=[0,-KL,NEv+KL*NW],upS=[0,KU,NR-KU*VC],upN=[0,-KU,NR+KU*VC];
const W0=-6.29;
const naveLow=trim(prism(rect(W0,0,NE0,NW),B,25),[lowS,lowN]);
const naveHigh=trim(prism(rect(W0,VC-DK,NE0,VC+DK),B,25),[upS,upN]);
const naveEaves=[eaveStrip([W0,0],[NE0,0],NEv,KL,[lowS,lowN]),eaveStrip([NE0,NW],[W0,NW],NEv,KL,[lowS,lowN])];
// Gevelranden: de oostgevel van het schip steekt boven de koordaken uit en de westgevels van de zijbeuken lopen schuin tegen de
// toren op (foto's); rand 0,45 m dik en 0,25 m boven de dakvlakken.
const coping=(u0,u1)=>union([trim(prism(rect(u0,0,u1,NW),B,25),raise([lowS,lowN],.25)),trim(prism(rect(u0,VC-DK-.2,u1,VC+DK+.2),B,25),raise([upS,upN],.25))]);
const copings=[coping(NE0-.45,NE0),coping(W0,W0+.45)];

// Toren (AHN dsm_05m, de BAG geeft alleen de westgevel): u = -6,29 tot -1,3, v = 4,3 tot 9,9 (5,0 bij 5,6 m), muren tot NAP
// +29,20 (AHN-goot 29,0-29,4), tentdak met 0,35 m overstek op een kraag onder 45 graden, top NAP +32,60 (AHN 32,7, 3D BAG
// 32,5; bol, kruis en haan weggelaten).
const T0=W0,T1=-1.3,TV0=4.3,TV1=9.9,TC=[(T0+T1)/2,(TV0+TV1)/2],TH=[(T1-T0)/2,(TV1-TV0)/2],TW=29.20-G0,TT=32.60-G0,TO=.35;
const box3=(hu,hv,z)=>[[-hu,-hv],[hu,-hv],[hu,hv],[-hu,hv]].map(([a,b])=>[TC[0]+a,TC[1]+b,z]);
const tower=prism(rect(T0,TV0,T1,TV1),B,TW);
const collar=hull([...box3(TH[0],TH[1],TW-TO),...box3(TH[0]+TO,TH[1]+TO,TW)]);
const towerRoof=hull([...box3(TH[0]+TO,TH[1]+TO,TW),...box3(TH[0]+TO,TH[1]+TO,TW+.15),[TC[0],TC[1],TT]]);
// Steunberen aan de westgevel naast de toren (BAG: v = 3,43-4,42 en 9,13-9,97, 1,1-1,3 m uitsprong) en diagonaal op de
// zuidwest- en noordwesthoek (BAG); afzaten van de foto uit het noordwesten.
const westButtresses=[buttress([W0,3.93],[-1,0],1.0,[[4.0,1.2],[8.6,.8]]),buttress([W0,9.55],[-1,0],.9,[[4.0,1.3],[8.6,.8]]),
  buttress([W0,0],[-1,-1],.85,[[2.0,1.25],[5.6,.85]]),buttress([W0,NW],[-1,1],.85,[[2.0,1.25],[5.6,.85]])];

// Steunberen van de zijbeuken (BAG): zuid 1,0 m breed en 1,4 m uitsprong, noord 0,9-1,0 m breed en 1,05 m uitsprong; twee
// trappen met de bovenste afzaat tot net onder de goot (foto's van het zuidoosten).
const southB=[-.4,3.87,7.9,12.3,16.44].map(u=>buttress([u,0],[0,-1],1.0,[[2.0,1.4],[5.6,.9]]));
const northB=[-.43,3.45,7.59,12.05,15.84].map(u=>buttress([u,NW],[0,1],.95,[[2.0,1.05],[5.6,.7]]));

// Koorkapellen (BAG): zuid u = 16,3 tot 22,3 (oostgevel achter de hoeksteunbeer), noord u = 16,3 tot 21,82, elk tot de as.
// Lessenaarsdaken met helling 0,73 (36 graden; AHN 0,72-0,74, 3D BAG 0,70-0,75) vanaf de goot op NAP +14,25 (AHN 14,2-14,3);
// ze lopen tegen het koor op tot de knik op v = 4,0 en 10,5.
const KC=.73,CEv=14.25-G0,chS=[0,KC,CEv],chN=[0,-KC,CEv+KC*NW],CSE=22.3,CNE=21.82;
const chapelS=trim(prism(rect(NE0,0,CSE,VC),B,20),[chS]),chapelN=trim(prism(rect(NE0,VC,CNE,NW),B,20),[chN]);
const chapelEaves=[eaveStrip([NE0,0],[CSE,0],CEv,KC,[chS],[0,.2]),eaveStrip([CNE,NW],[NE0,NW],CEv,KC,[chN],[.2,0])];
// Steunbeer op de zuidoosthoek van de zuidkapel (BAG 0,86 bij 1,7 m) en op de noordoosthoek van de noordkapel; tussen de
// zuidkapel en de koorsluiting een lage aanbouw met een lessenaarsdakje (BAG u = 22,3-23,07, v = 0,94-2,88; 3D BAG NAP +11,2 tot
// +12,3; foto's).
const chapelCornerS=buttress([21.95,0],[0,-1],.9,[[3.2,.78]]);
const chapelCornerN=buttress([21.45,NW],[0,1],1.0,[[3.2,.88]]);
const lowBlock=trim(prism(rect(CSE-.2,.94,23.2,2.88),B,5),[[-1,0,12.4-G0+CSE]]);

// Koor (BAG): v = 3,8 tot 10,95 (7,15 m), van de oostgevel van het schip tot een driezijdige sluiting vanaf u = 24,1 met de
// oostzijde op u = 26,4 (BAG 26,40, v = 6,0-8,75). Zadeldak met helling 1,44 (55 graden; AHN 1,43-1,46, 3D BAG 1,3) tot de nok op
// NAP +21,95 (AHN 21,9); de sluiting heeft een driezijdig schild met helling 2,1 (AHN 2,1 op het oostvlak en het zuidoostvlak,
// 3D BAG 1,7-1,8), goten NAP +16,80.
const CW0=3.8,CW1=10.95,CK=1.44,AK=2.1,CR=21.95-G0,CEc=CR-CK*(CW1-CW0)/2;
const choirPoly=[[NE0-.2,CW0],[24.15,CW0],[26.4,6.0],[26.4,8.75],[24.05,CW1],[NE0-.2,CW1]];
const choirEdges=[[0,1],[1,2],[2,3],[3,4],[4,5]].map(([i,j])=>[choirPoly[i],choirPoly[j]]);
const choirRoof=choirEdges.map(([p,q],i)=>edgePlane(p,q,CEc,i===0||i===4?CK:AK));
const choir=trim(prism(choirPoly,B,20),choirRoof);
const choirEaves=[eaveStrip([CSE,CW0],choirPoly[1],CEc,CK,choirRoof,[0,.35]),...[1,2,3].map(i=>eaveStrip(choirEdges[i][0],choirEdges[i][1],CEc,AK,choirRoof,[.35,.35])),
  eaveStrip(choirPoly[4],[CNE,CW1],CEc,CK,choirRoof,[.35,0])];
// Steunberen van de sluiting (BAG: vier, 0,9 m breed en 1,45 m uitsprong) met twee afzaten: op de vensterbank en onder de
// vensterboog (foto's).
const choirB=[[[24.57,4.05],[.76,-1.24]],[[26.21,5.92],[1.34,-.56]],[[26.38,8.45],[.93,.53]],[[24.48,10.65],[.23,.89]]].map(([p,d])=>buttress(p,d,.9,[[2.8,1.45],[5.8,.95]]));

// Portaal tegen de zuidwesthoek (BAG u = -5,65 tot -0,84, v = -3,49 tot 0): muren tot NAP +12,70, schilddak met helling 1,1
// naar zuid, west en oost tegen de zijbeuk (3D BAG 1,07-1,11, top NAP +15,3).
const PU0=-5.65,PU1=-.84,PV=-3.49,PE=12.70-G0,PK=1.1;
const porch=trim(prism(rect(PU0,PV,PU1,.2),B,10),[[0,PK,PE-PK*PV],[PK,0,PE-PK*PU0],[-PK,0,PE+PK*PU1]]);
const porchEaves=[eaveStrip([PU0,PV],[PU1,PV],PE,PK,[[0,PK,PE-PK*PV],[PK,0,PE-PK*PU0],[-PK,0,PE+PK*PU1]],[.35,.35],.3,.2)];

let solid=union([naveLow,naveHigh,...naveEaves,...copings,tower,collar,towerRoof,...westButtresses,...southB,...northB,
  chapelS,chapelN,...chapelEaves,chapelCornerS,chapelCornerN,lowBlock,choir,...choirEaves,...choirB,porch,...porchEaves]);

// Vensters, deuren en galmgaten als blinde nissen met een spitse bovenkant van 45 graden (printbaar; rondbogen zo benaderd).
// niche(u, v, hoek, breedte, z0, z1, diepte): (u, v) op het geveloppervlak, hoek = richting de muur in.
const niche=(u,v,ang,w,z0,z1,depth=.35)=>{const r=w/2,p=[];
  for(const [a,b] of [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]])for(const d of [-.6,depth])p.push([a,d,b]);
  return hull(p).rotate([0,0,ang-90]).translate([u,v,0])};
const cuts=[];
// Zijbeuken: in elk travee een spitsboogvenster, 1,3 m breed van 2,2 tot 6,2 m; het oostelijke van de zuidgevel breder (1,6 m;
// foto's). Noordgevel idem (oude foto uit het noordwesten).
for(const [u,w] of [[1.67,1.3],[5.9,1.3],[10.1,1.3],[14.4,1.6]])cuts.push(niche(u,0,90,w,2.2,6.2));
for(const u of [1.5,5.5,9.8,13.95])cuts.push(niche(u,NW,-90,1.3,2.2,6.2));
// Koorkapellen: oculus (1,4 m) in de zuidgevel, spitsboogvenster in de noordgevel (foto's).
cuts.push(niche(19.2,0,90,1.4,2.1,3.9),niche(18.7,NW,-90,1.3,1.6,4.6));
// Sluiting: spitsboogvensters in de drie zijden, 1,4-1,6 m breed van 2,9 tot 7,0 m (foto's van oost en zuidoost).
for(const [i,w] of [[1,1.4],[2,1.6],[3,1.4]]){const [p,q]=choirEdges[i],m=[(p[0]+q[0])/2,(p[1]+q[1])/2],ang=Math.atan2(q[0]-p[0],-(q[1]-p[1]))*180/Math.PI;
  cuts.push(niche(m[0],m[1],ang,w,2.9,7.0))}
// Toren: westdeur (1,6 m, rondboog) met een oculus erboven, rondboognis onder de klokkenverdieping in west-, noord- en zuidgevel,
// en op de klokkenverdieping in elke gevel twee galmgaten van 0,85 m naast elkaar (foto's).
cuts.push(niche(T0,TC[1],0,1.6,0,3.6),niche(T0,TC[1],0,1.1,5.0,6.3,.3));
cuts.push(niche(T0,TC[1],0,1.2,13.0,15.0),niche(TC[0],TV0,90,1.2,13.0,15.0),niche(TC[0],TV1,-90,1.2,13.0,15.0));
for(const s of [-.65,.65])cuts.push(niche(T0,TC[1]+s,0,.85,17.0,19.4,.4),niche(T1,TC[1]+s,180,.85,17.0,19.4,.4),niche(TC[0]+s,TV0,90,.85,17.0,19.4,.4),niche(TC[0]+s,TV1,-90,.85,17.0,19.4,.4));
// Portaal: deur in de zuidgevel en venster in de westgevel (foto's).
cuts.push(niche(-3.25,PV,90,1.1,0,2.4,.3),niche(PU0,-1.75,0,1.0,1.0,2.6,.3));
solid=solid.subtract(union(cuts)).translate([-UO,-VO,0]);

if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// groundOffsetMetres -0,4: met -0,3 lag de voet in de export maar 0,46 m (mediaan) onder het PDOK-maaiveld binnen de muren.
// Maaiveldpunten 0,5-1 m buiten de gevels: vijf langs de zuidgevel (tussen de steunberen), vijf langs de noordgevel, één voor de
// sluiting en twee voor de westgevel naast de toren.
const groundSamplePoints=[[-3.3,-8.05],[.9,-8.05],[5.1,-8.05],[9.4,-8.05],[14.2,-8.05],[-3.5,8.05],[.5,8.05],[4.8,8.05],[8.95,8.05],[13.7,8.05],[22.2,.1],[-12.1,-5.0],[-12.1,4.8]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Martinuskerk Warnsveld',origin:O,xAxis:axis,groundOffsetMetres:-.4,groundSamplePoints,
  replacesBuildings:['NL.IMBAG.Pand.0301100000001619'],
  description:'Driebeukige pseudobasiliek onder een geknikt zadeldak met ingebouwde westtoren (-x) onder een tentdak, koor met driezijdige sluiting tussen twee lagere koorkapellen, en portaal tegen de zuidwesthoek; oorsprong midden in het schip.',
  realWorld:{groundNapM:G0,naveRidgeNapM:25.20,naveKnickNapM:+(NR-KU*DK+G0).toFixed(2),naveEavesNapM:16.04,naveRoofPitchDeg:[45.6,56.5],choirRidgeNapM:21.95,choirEavesNapM:+(CEc+G0).toFixed(2),chapelEavesNapM:14.25,towerWallNapM:29.2,towerTopNapM:32.6,naveM:[+(NE0-W0).toFixed(2),NW],choirM:[+(26.4-NE0).toFixed(2),+(CW1-CW0).toFixed(2)],towerPlanM:[+(T1-T0).toFixed(2),+(TV1-TV0).toFixed(2)]},
  sources:['https://reliwiki.nl/index.php/Warnsveld,_Kerkplein_1_-_Martinus','https://nl.wikipedia.org/wiki/Martinuskerk_(Warnsveld)','https://monumentenregister.cultureelerfgoed.nl/monumenten/38316','https://commons.wikimedia.org/wiki/File:Warnsveld,_de_Sint-Martinuskerk_RM38316_IMG_5252_2020-05-05_11.32.jpg','https://commons.wikimedia.org/wiki/File:Kerk_vanuit_het_noord-westen_-_Warnsveld_-_20250130_-_RCE.jpg','https://www.openstreetmap.org/way/50399881','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0301100000001619','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
