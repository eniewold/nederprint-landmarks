import {union,hull,prism,rect,ring3,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Ankertsjerke (Ankerkerk) van Oudega (Súdwest-Fryslân), Pastorijstrjitte 23, rijksmonument 39811: zaalkerk uit 1755 naar
// plannen van Jelte Eeltjes op de fundering van de middeleeuwse kerk, in 1757 naar het oosten verlengd en in 1868-1869
// verbouwd; toen kwam de houten geveltoren met spits in plaats van de oude zadeldaktoren (Reliwiki, Wikipedia). Een
// bakstenen zaalkerk met rondboogvensters onder een steil pannendak, een driezijdige oostsluiting met een schilddak dat in
// één punt op de nok uitkomt, en een westgevel met hoekpilasters, twee torenpilasters en een middenpartij met deur en hoog
// venster, waarop de beschoten houten toren met gootlijst en leien naald staat.
// Gebouwstelsel: u langs de as naar het oosten (-9,75 graden in RD: de langsgevels van BAG-pand 0683100000290095 lopen op
// -9,39 en -10,11, de dakvlakken in de 3D BAG evenwijdig aan dit gemiddelde), v naar het noorden, (u, v) = (0, 0) op
// RD 165896,00, 556170,52 (de zuidwesthoek van het schip in de BAG). De oorsprong ligt op de nokas op u = 13 op NAP +0,95:
// het maaiveld van het kerkhof rond de kerk (AHN dtm_05m 0,82-1,11 rondom, mediaan 0,95).
const slug='ankertsjerke-oudega',B=-.3,deg=-9.75,rad=deg*Math.PI/180;
const F0=[165896.0,556170.52],UM=13,VC=4.53;
const axis=[+Math.cos(rad).toFixed(5),+Math.sin(rad).toFixed(5)];
const O=[+(F0[0]+UM*Math.cos(rad)-VC*Math.sin(rad)).toFixed(2),+(F0[1]+UM*Math.sin(rad)+VC*Math.cos(rad)).toFixed(2)];
const G0=.95,nap=z=>z-G0;
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Plattegrond uit de BAG: schip van u = -0,5 (westgevel) tot 23,3 en 8,8 m breed (BAG 8,96 aan de westkant, 8,68 bij de
// sluiting; hier rechthoekig en symmetrisch om de as op v = 4,53 gelegd), driezijdige sluiting met de oostwand op
// u = 26,45 van v = 2,4 tot 6,66 (BAG 2,4-6,65).
const V0=VC-4.4,V1=VC+4.4,UW=-.5,US=23.3,UE=26.45,plan=[[UW,V0],[US,V0],[UE,2.4],[UE,6.66],[US,V1],[UW,V1]];
// Offset per wand (wand k loopt van plan[k] naar plan[k+1]); de westgevel (laatste wand) krijgt geen overstek.
const offsetPlan=(poly,ds)=>{const n=poly.length,lines=[];
  for(let k=0;k<n;k++){const a=poly[k],b=poly[(k+1)%n],l=Math.hypot(b[0]-a[0],b[1]-a[1]),nn=[(b[1]-a[1])/l,-(b[0]-a[0])/l];
    lines.push({p:[a[0]+nn[0]*ds[k],a[1]+nn[1]*ds[k]],d:[(b[0]-a[0])/l,(b[1]-a[1])/l]})}
  return poly.map((_,k)=>{const L1=lines[(k+n-1)%n],L2=lines[k],den=L1.d[0]*L2.d[1]-L1.d[1]*L2.d[0];
    const t=((L2.p[0]-L1.p[0])*L2.d[1]-(L2.p[1]-L1.p[1])*L2.d[0])/den;return [L1.p[0]+t*L1.d[0],L1.p[1]+t*L1.d[1]]})};
// Dakvlakken uit de 3D BAG (LoD2.2), bevestigd in AHN dsm_05m: langsdaken met helling 1,39 (54 graden; 3D BAG zuid 1,387,
// noord 1,396), de nok op NAP +12,2 (DSM 11,9-12,2 langs de nok; snijlijn van de 3D BAG-vlakken 12,3) op de as, dus de
// dakvoet op NAP +6,08 in het gevelvlak. De drie schilden van de sluiting komen samen in het eind van de nok op u = 22,83
// (3D BAG: oostschild z = 51,65 - 1,728 u); dat geeft de oostwand een helling van 1,68 en de schuine wanden 1,59
// (3D BAG 1,73 en 1,60-1,62).
const EAVE=nap(6.08),RIDGE=nap(12.2),RE=[22.83,VC];
const planeFromWall=([u0,v0],[u1,v1],lift=0)=>{const l=Math.hypot(u1-u0,v1-v0),n=[(v1-v0)/l,-(u1-u0)/l];
  const d=n[0]*(u0-RE[0])+n[1]*(v0-RE[1]),s=(RIDGE-EAVE)/d;return [-s*n[0],-s*n[1],EAVE+lift+s*(n[0]*u0+n[1]*v0)]};
const planes=[];for(let k=0;k<plan.length-1;k++)planes.push(planeFromWall(plan[k],plan[k+1]));
// Gevels tot de witte bakgoot; goot en dak steken 0,35 m over de langsgevels en de sluiting (foto's: bakgoot op klossen
// rondom), niet over de westgevel, met een kraag van 45 graden eronder.
const OV=.35,outPlan=offsetPlan(plan,[OV,OV,OV,OV,OV,0]),GB=nap(5.2),GT=nap(5.45);
const walls=prism(plan,B,GB);
const cornice=union([hull([...ring3(plan,GB-.35),...ring3(outPlan,GB)]),prism(outPlan,GB,GT)]);
const roof=trim(prism(outPlan,GB,RIDGE+1),planes);
// Westgevel (foto's van Reliwiki uit het westen en zuidwesten): topgevel met een afgezette rand 0,3 m boven de dakvlakken.
// Op de hoeken staan pilasters die 2 m boven de goot uitsteken (BAG: 0,6 m in het vierkant, 0,1 m voor de gevels; hier
// 0,75 m en 0,25 m, met een kapje van 45 graden). De middenpartij tussen twee torenpilasters (BAG v = 2,38-3,0 en
// 6,07-6,69, 0,25 m voor de gevel) loopt door tot NAP +12,3, net boven de nok; de pilasters tot NAP +12,7 (DSM 12,1-13,0
// op de pilasters).
const GTOP=nap(12.3),gablePlanes=[planeFromWall(plan[0],plan[1],.3),planeFromWall(plan[4],plan[5],.3)];
const gable=trim(prism(rect(UW,V0,UW+.35,V1),B,GTOP),gablePlanes);
const middle=prism(rect(UW-.03,3.0,.3,6.07),B,GTOP);
const pilaster=(v0,v1,u0,u1,z,cap)=>{const vm=(v0+v1)/2;return union([prism(rect(u0,v0,u1,v1),B,z),hull([...ring3(rect(u0,v0,u1,v1),z),[u0+cap,vm,z+cap],[u1-cap,vm,z+cap]])])};
const PT=nap(12.7),CT=nap(7.5);
const pilasters=[pilaster(2.38,3.0,UW-.3,UW+.1,PT,.2),pilaster(6.07,6.69,UW-.3,UW+.1,PT,.2),
  pilaster(V0-.25,V0+.5,UW-.25,UW+.5,CT,.3),pilaster(V1-.5,V1+.25,UW-.25,UW+.5,CT,.3)];
// Toren (AHN, foto's): beschoten houten klokkenkamer van 3,2 m in het vierkant achter de middenpartij, tot een witte
// gootlijst op NAP +15,55-16,1 met 0,35 m overstek op een kraag van 45 graden (DSM 15,8-16,0 op de randen, 3D BAG
// 15,2-16,3); daarop een leien naald: vierkant op de gootlijst, via een uitgezette voet naar een achtkant op NAP +16,9 en
// een spits tot NAP +22,0 (DSM 22,8 op één pixel in het hart met de bol en windvaan, 19,8-21,1 op de pixels eromheen;
// foto's: naald ongeveer 1,9 keer de breedte van de klokkenkamer).
const TU0=.05,TU1=3.25,TV0=VC-1.6,TV1=VC+1.6,TC=[(TU0+TU1)/2,VC],TB=nap(15.55),TK=nap(15.9),TT=nap(16.1);
const sq=(h,z)=>ring3(rect(TC[0]-h,TC[1]-h,TC[0]+h,TC[1]+h),z);
const oct=(r,z)=>Array.from({length:8},(_,k)=>{const t=(k+.5)*Math.PI/4;return [TC[0]+r*Math.cos(t),TC[1]+r*Math.sin(t),z]});
const tower=union([
  prism(rect(TU0,TV0,TU1,TV1),nap(9.0),TB),
  hull([...sq(1.6,TB),...sq(1.95,TK)]),prism(rect(TU0-.35,TV0-.35,TU1+.35,TV1+.35),TK,TT),
  hull([...sq(1.45,TT-.05),...oct(1.0,nap(16.9))]),hull([...oct(1.0,nap(16.85)),[TC[0],TC[1],nap(22.0)]]),
]);
// Vensters en deuren als blinde nissen met een top van 45 graden (de rondbogen benaderd). niche: breedte langs de
// gevel, diepte naar binnen vanaf 0,1 m buiten de gevel.
const niche=(x,y,w,z0,z1,n,depth=.4)=>{const r=w/2,p=[];for(const [a,b] of [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]])for(const d of [0,depth])p.push([a,d,b]);
  return hull(p).rotate([0,0,Math.atan2(n[0],-n[1])*180/Math.PI]).translate([x+n[0]*.1,y+n[1]*.1,0])};
const S_=[0,-1],N_=[0,1],W_=[-1,0],E_=[1,0],cuts=[];
// Langsgevels: zes rondboogvensters van 1,05 m op 3 m hart op hart in het oude deel, NAP +2,5 tot 4,7, en een breder
// venster van 1,6 m in het verlengde oostdeel, NAP +2,0 tot 4,75 (foto's van de zuidgevel uit het zuidwesten,
// zuiden en zuidoosten; de noordgevel op een foto vanaf de oostkant gelijk).
for(const u of [1.9,4.9,7.9,10.9,13.9,16.9])cuts.push(niche(u,V0,1.05,nap(2.5),nap(4.7),S_),niche(u,V1,1.05,nap(2.5),nap(4.7),N_));
cuts.push(niche(20.7,V0,1.6,nap(2.0),nap(4.75),S_),niche(20.7,V1,1.6,nap(2.0),nap(4.75),N_));
// Middenpartij van de westgevel: rondboogdeur van 1,4 m tot NAP +3,9 en daarboven een hoog rondboogvenster van 1,1 m,
// NAP +5,2 tot 10,0 (foto's uit het westen en zuidwesten).
cuts.push(niche(UW-.03,VC,1.4,0,nap(3.9),W_,.45),niche(UW-.03,VC,1.1,nap(5.2),nap(10.0),W_));
// Galmgaten: twee rondbogen van 0,55 m per zijde van de klokkenkamer (foto's), NAP +12,9 tot 14,8.
const tcuts=[];for(const d of [-.42,.42]){tcuts.push(niche(TU0,VC+d,.55,nap(12.9),nap(14.8),W_,.3),niche(TU1,VC+d,.55,nap(12.9),nap(14.8),E_,.3),
  niche(TC[0]+d,TV0,.55,nap(12.9),nap(14.8),S_,.3),niche(TC[0]+d,TV1,.55,nap(12.9),nap(14.8),N_,.3))}
const body=union([walls,cornice,roof,gable,middle,...pilasters]).subtract(union(cuts));
const solid=union([body,tower.subtract(union(tcuts))]).translate([-UM,-VC,0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,75 m buiten de gevels (buiten de goot): langs beide langsgevels, voor de westgevel en voor de sluiting.
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Ankertsjerke Oudega',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:[[-12,-5.15],[-6,-5.15],[0,-5.15],[6,-5.15],[-12,5.15],[-6,5.15],[0,5.15],[6,5.15],[-14.5,-3],[-14.5,3],[14.25,-1],[14.25,1]],
  replacesBuildings:['NL.IMBAG.Pand.0683100000290095'],
  description:'Ankertsjerke van Oudega (Súdwest-Fryslân): zaalkerk uit 1755 met rondboogvensters, driezijdige oostsluiting met schilddak en een westgevel met hoek- en torenpilasters waarop de houten geveltoren uit 1868 met leien naald staat; X langs de as naar het oosten, Y naar het noorden, oorsprong op de nokas 13 m achter de westgevel op het maaiveld.',
  realWorld:{groundNapM:G0,eavesNapM:6.08,ridgeNapM:12.2,roofPitchDeg:54.3,churchM:[UE-UW,V1-V0],towerM:[3.2,3.2],towerCorniceNapM:16.1,spireTopNapM:22.0,ahnTopNapM:22.8,rijksmonument:39811},
  sources:['https://nl.wikipedia.org/wiki/Ankertsjerke','https://www.reliwiki.nl/index.php/Oudega,_Pastorijstrjitte_23_-_Ankerkerk','https://monumentenregister.cultureelerfgoed.nl/monumenten/39811','https://www.openstreetmap.org/way/293323001','https://www.wikidata.org/wiki/Q2292833','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0683100000290095','https://service.pdok.nl/rws/ahn/wcs/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
