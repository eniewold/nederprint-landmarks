import {union,hull,prism,rect,ring3,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Hervormde kerk (Kleastertsjerke) van Nijewier/Niawier, Tsjerkepaad 4, rijksmonument 31587: in 1678 uit oud materiaal
// herbouwd. Een bakstenen zaalkerk met rondboogvensters onder een steil pannendak, een driezijdige oostsluiting met een
// schilddak dat in één punt op de nok uitkomt, een topgevel aan de westkant met een leien dakruiter op de nok (vierkante
// onderbouw met galmgaten, een uitwaaierende voet en een achtkante naald) en een omlijste ingang in de noordgevel.
// Gebouwstelsel: u langs de as naar het oosten (-7,12 graden in RD, de langsgevels van BAG-pand 0058100000206490: zuid
// -7,15, noord -7,09; de nok in het AHN en de dakvlakken in de 3D BAG lopen evenwijdig), v naar het noorden,
// (u, v) = (0, 0) op de zuidwesthoek RD 199117,906, 597687,363. De oorsprong ligt op de nokas halverwege de kerk op
// NAP +2,35: het maaiveld van het kerkhof rond de kerk (AHN dtm_05m: zuid 2,3-2,4, noord 2,3-2,5, west 2,5, oost 2,2).
const slug='hervormde-kerk-nijewier',B=-.3,deg=-7.12,rad=deg*Math.PI/180;
const SW=[199117.906,597687.363],W=7.1,HW=W/2,LS=16.25,LE=18.18,UM=LE/2;
const axis=[+Math.cos(rad).toFixed(5),+Math.sin(rad).toFixed(5)];
const O=[+(SW[0]+UM*Math.cos(rad)-HW*Math.sin(rad)).toFixed(2),+(SW[1]+UM*Math.sin(rad)+HW*Math.cos(rad)).toFixed(2)];
const G0=2.35,nap=z=>z-G0;
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Plattegrond: het schip van 16,25 m en de driezijdige sluiting tot u = 18,18 (BAG). De sluiting is symmetrisch om de
// as gelegd (oostwand v = 2,0-5,1; BAG 1,87-4,92, schuine wanden vanaf u = 16,36 en 16,13).
const plan=[[0,0],[LS,0],[LE,2.0],[LE,5.1],[LS,W],[0,W]];
// Dakvlakken uit de 3D BAG (LoD2.2), bevestigd in AHN dsm_05m: langsdaken met helling 1,40 (54,5 graden; 3D BAG zuid
// 1,400, noord 1,391) en de nok op NAP +12,0 (DSM 11,9-12,0) op de as, dus de dakvoet op NAP +7,03 in het vlak van de
// gevels. De drie schilden van de sluiting komen samen in het eind van de nok op u = 15,6 (3D BAG 15,46-15,9), wat de
// oostwand een helling van 1,93 en de schuine wanden 1,65 geeft (DSM 11,4 op u = 16, 9,8 op u = 17).
const EAVE=nap(7.03),RIDGE=nap(12.0),RE=[15.6,HW];
const planeFromWall=([u0,v0],[u1,v1])=>{const l=Math.hypot(u1-u0,v1-v0),n=[(v1-v0)/l,-(u1-u0)/l];// buitenwaarts voor een ccw-ring
  const d=n[0]*(u0-RE[0])+n[1]*(v0-RE[1]),s=(RIDGE-EAVE)/d;// z = EAVE + s * (afstand binnen de wand)
  return [-s*n[0],-s*n[1],EAVE+s*(n[0]*u0+n[1]*v0)]};
const planes=[];for(let k=0;k<plan.length;k++){const a=plan[k],b=plan[(k+1)%plan.length];if(a[0]===0&&b[0]===0)continue;planes.push(planeFromWall(a,b))}
// Gevels tot de witte bakgoot op NAP +6,6 tot 6,85 (foto 2023 van het zuiden: gevel 4,3-4,5 m); de goot en het dak steken
// 0,35 m over de langsgevels en de sluiting, niet over de topgevel, met een kraag van 45 graden eronder.
const OV=.35,outPlan=[[0,-OV],[LS+OV*.414,-OV],[LE+OV,2.0-OV*.414],[LE+OV,5.1+OV*.414],[LS+OV*.414,W+OV],[0,W+OV]];
const GB=nap(6.6),GT=nap(6.85);
const walls=prism(plan,B,GB);
const cornice=union([hull([...ring3(plan,GB-.35),...ring3(outPlan,GB)]),prism(outPlan,GB,GT)]);
const roof=trim(prism(outPlan,GB,RIDGE+1),planes);
// Noordingang (foto's 1960 en 2023 uit het noordwesten): een bakstenen omlijsting van 2,2 m breed, 0,3 m voor de gevel,
// tot NAP +5,4 met een schuine bovenkant terug naar de gevel; daarin de rondboogdeur en de gevelsteen van 1678.
const DU=3.4,portal=hull([...ring3(rect(DU-1.1,W-.05,DU+1.1,W+.3),B),[DU-1.1,W+.3,nap(5.4)],[DU+1.1,W+.3,nap(5.4)],[DU-1.1,W-.05,nap(5.75)],[DU+1.1,W-.05,nap(5.75)]]);
// Dakruiter (foto's 1940-2023, AHN): een leien onderbouw van 2,2 m in het vierkant op de nok, 0,65 m achter de topgevel
// (DSM boven de nok van u = 0,5 tot 3,1 en v = 2,4 tot 4,7, met de overstek), tot een gootlijst op NAP +14,4 (DSM 14,0-14,5
// op de randen); daarboven een achtkante naald die onderaan uitwaaiert, tot NAP +21,0 (DSM 20,0 op een pixel van 0,5 m,
// frontale foto van de westgevel 21,3 zonder kruis).
const TU=1.75,TH=1.1,sq=(h,z)=>ring3(rect(TU-h,HW-h,TU+h,HW+h),z);
const oct=(r,z)=>Array.from({length:8},(_,k)=>{const t=(k+.5)*Math.PI/4;return [TU+r*Math.cos(t),HW+r*Math.sin(t),z]});
const TE=nap(14.4);
const turret=union([
  prism(rect(TU-TH,HW-TH,TU+TH,HW+TH),nap(10.0),TE-.3),
  hull([...sq(TH,TE-.6),...sq(TH+.3,TE-.3)]),prism(rect(TU-TH-.3,HW-TH-.3,TU+TH+.3,HW+TH+.3),TE-.3,TE),
  hull([...oct(1.3,TE-.05),...oct(.8,TE+.9)]),hull([...oct(.8,TE+.85),[TU,HW,nap(21.0)]]),
]);
// Vensters en deuren als blinde nissen met een top van 45 graden (de rondbogen benaderd). niche: breedte langs de
// gevel, diepte naar binnen vanaf 0,1 m buiten de gevel.
const niche=(x,y,w,z0,z1,n,depth=.4)=>{const r=w/2,p=[];for(const [a,b] of [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]])for(const d of [0,depth])p.push([a,d,b]);
  return hull(p).rotate([0,0,Math.atan2(n[0],-n[1])*180/Math.PI]).translate([x+n[0]*.1,y+n[1]*.1,0])};
const S_=[0,-1],N_=[0,1],W_=[-1,0],cuts=[];
// Zuidgevel: vijf rondboogvensters van 1,0 m, NAP +4,1 tot 6,4 (foto 2023 van het zuiden); noordgevel: vier, met de
// ingang aan de westkant en daarboven een klein venster onder de goot (foto's uit het noordwesten en noordoosten).
for(const u of [2.4,4.8,7.2,9.7,13.6])cuts.push(niche(u,0,1.0,nap(4.1),nap(6.4),S_));
for(const u of [6.0,8.6,11.2,14.0])cuts.push(niche(u,W,1.0,nap(4.1),nap(6.4),N_));
cuts.push(niche(DU,W+.3,1.2,0,nap(4.85),N_,.7),niche(DU,W,.8,nap(5.85),nap(6.45),N_));
// Sluiting: een venster in elke schuine wand, de oostwand blind (foto van de oostgevel).
for(const [a,b] of [[[LS,0],[LE,2.0]],[[LE,5.1],[LS,W]]]){const m=[(a[0]+b[0])/2,(a[1]+b[1])/2],l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=[(b[1]-a[1])/l,-(b[0]-a[0])/l];
  cuts.push(niche(m[0],m[1],1.0,nap(4.1),nap(6.4),n))}
// Westgevel: een klein rondboogvenster boven de ingang van vroeger (foto westgevel).
cuts.push(niche(0,HW,.9,nap(5.2),nap(6.4),W_));
// Galmgaten: één rondboog per zijde van de onderbouw van de dakruiter.
const tcuts=[];for(const [x,y,n] of [[TU-TH,HW,W_],[TU+TH,HW,[1,0]],[TU,HW-TH,S_],[TU,HW+TH,N_]])tcuts.push(niche(x,y,.8,TE-1.8,TE-.75,n,.35));
const body=union([walls,cornice,roof,portal]).subtract(union(cuts));
const solid=union([body,turret.subtract(union(tcuts))]).translate([-UM,-HW,0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,8-0,9 m buiten de gevels: langs beide langsgevels, voor de topgevel en voor de sluiting.
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Hervormde kerk Nijewier',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:[[-7,-4.35],[-2.5,-4.35],[2,-4.35],[6.5,-4.35],[-8,4.45],[-2.5,4.45],[2,4.45],[6.5,4.45],[-9.9,2],[-9.9,-2],[9.9,1],[9.9,-1]],
  replacesBuildings:['NL.IMBAG.Pand.0058100000206490'],
  description:'Kleastertsjerke, de hervormde zaalkerk van 1678 in Nijewier: rondboogvensters onder een steil pannendak, driezijdige oostsluiting met schilddak, topgevel met leien dakruiter en achtkante naald aan de westkant en een omlijste noordingang; X langs de as naar het oosten, Y naar het noorden, oorsprong op de nokas halverwege de kerk op het maaiveld.',
  realWorld:{groundNapM:G0,eavesNapM:7.03,ridgeNapM:12.0,roofPitchDeg:54.5,churchM:[LE,W],turretEavesNapM:14.4,spireTopNapM:21.0,ahnTopNapM:20.0,builtYear:1678,rijksmonument:31587},
  sources:['https://www.reliwiki.nl/index.php/Nijewier,_Tsjerkepaad_4_-_Kleastertsjerke','https://monumentenregister.cultureelerfgoed.nl/monumenten/31587','https://commons.wikimedia.org/wiki/File:2023_Nijewier,_Kleastertsjerke,_Tsjerkepaad_4.jpg','https://commons.wikimedia.org/wiki/File:Nijewier_Herfoarme_Tsjerke.JPG','https://commons.wikimedia.org/wiki/File:Kleastertsjerke,_Nijewier.jpg','https://commons.wikimedia.org/wiki/File:Westgevel_exterieur_-_Niawier_-_20163901_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Exterieur_noordwestzijde_-_Niawier_-_20163903_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Kerk_vanuit_het_noord-oosten_-_Niawier_-_20163890_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Exterieur_oostgevel_-_Niawier_-_20163904_-_RCE.jpg','https://www.openstreetmap.org/way/44880367','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0058100000206490','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
