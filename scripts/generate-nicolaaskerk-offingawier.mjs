import {union,hull,prism,rect,ring3,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Nicolaaskerk van Offingawier (Offenwier), Fiifgeawei 6, rijksmonument 39803: een middeleeuwse kerk die rond 1850-1882
// naar ontwerp van A. Breuneissen Troost (Reliwiki) werd ommetseld. Een bakstenen zaalkerk met lisenen en rondboogvensters onder een
// pannendak, een driezijdige oostsluiting met een schilddak dat in één punt op de nok uitkomt, en aan de westkant een
// topgevel met een middenrisaliet die de houten geveltoren draagt: een vierkante, beschoten klokkenkamer met een
// gootlijst en een leien naald die van vierkant naar achtkant overgaat.
// Gebouwstelsel: u langs de as naar het oosten (-2,2 graden in RD, de langsgevels van BAG-pand 0091100000005206: zuid
// -2,10, noord -2,32; de dakvlakken in de 3D BAG lopen evenwijdig), v naar het noorden, (u, v) = (0, 0) op de
// zuidwesthoek RD 175628,0, 560528,3. De oorsprong ligt op de nokas halverwege de kerk op NAP +0,85: het maaiveld van
// het kerkhof rond de kerk (AHN dtm_05m: 0,8-1,0 rondom).
const slug='nicolaaskerk-offingawier',B=-.3,deg=-2.2,rad=deg*Math.PI/180;
const SW=[175628.0,560528.3],W=6.52,HW=W/2,UM=6.8;
const axis=[+Math.cos(rad).toFixed(5),+Math.sin(rad).toFixed(5)];
const O=[+(SW[0]+UM*Math.cos(rad)-HW*Math.sin(rad)).toFixed(2),+(SW[1]+UM*Math.sin(rad)+HW*Math.cos(rad)).toFixed(2)];
const G0=.85,nap=z=>z-G0;
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Plattegrond uit de BAG: schip van 11,85 × 6,52 m, schuine wanden naar een oostwand op u = 14,1 van v = 1,6 tot 4,92
// (BAG 1,55-4,95, symmetrisch om de as gelegd).
const LS=11.85,LE=14.1,plan=[[0,0],[LS,0],[LE,1.6],[LE,W-1.6],[LS,W],[0,W]];
// Offset per wand (wand k loopt van plan[k] naar plan[k+1]); de westgevel (laatste wand) krijgt geen overstek.
const offsetPlan=(poly,ds)=>{const n=poly.length,lines=[];
  for(let k=0;k<n;k++){const a=poly[k],b=poly[(k+1)%n],l=Math.hypot(b[0]-a[0],b[1]-a[1]),nn=[(b[1]-a[1])/l,-(b[0]-a[0])/l];
    lines.push({p:[a[0]+nn[0]*ds[k],a[1]+nn[1]*ds[k]],d:[(b[0]-a[0])/l,(b[1]-a[1])/l]})}
  return poly.map((_,k)=>{const L1=lines[(k+n-1)%n],L2=lines[k],den=L1.d[0]*L2.d[1]-L1.d[1]*L2.d[0];
    const t=((L2.p[0]-L1.p[0])*L2.d[1]-(L2.p[1]-L1.p[1])*L2.d[0])/den;return [L1.p[0]+t*L1.d[0],L1.p[1]+t*L1.d[1]]})};
// Dakvlakken uit de 3D BAG (LoD2.2), bevestigd in AHN dsm_05m: langsdaken met helling 0,95 (43,5 graden; 3D BAG zuid
// 0,979, noord 0,926) en de nok op NAP +9,05 (3D BAG 9,06, DSM 9,0-9,1) op de as, dus de dakvoet op NAP +5,95 in het
// gevelvlak. De drie schilden van de sluiting komen samen in het eind van de nok op u = 11,52 (3D BAG: oostschild
// z = 23,03 - 1,214 u); dat geeft de oostwand een helling van 1,20 en de schuine wanden 1,09 (3D BAG 1,21 en 1,08).
const EAVE=nap(5.95),RIDGE=nap(9.05),RE=[11.52,HW];
const planeFromWall=([u0,v0],[u1,v1],lift=0)=>{const l=Math.hypot(u1-u0,v1-v0),n=[(v1-v0)/l,-(u1-u0)/l];
  const d=n[0]*(u0-RE[0])+n[1]*(v0-RE[1]),s=(RIDGE-EAVE)/d;return [-s*n[0],-s*n[1],EAVE+lift+s*(n[0]*u0+n[1]*v0)]};
const planes=[];for(let k=0;k<plan.length-1;k++)planes.push(planeFromWall(plan[k],plan[k+1]));
// Gevels tot de witte gootlijst; goot en dak steken 0,35 m over de langsgevels en de sluiting (foto's: gootklossen
// onder een witte bakgoot), niet over de westgevel, met een kraag van 45 graden eronder. De gevel is van het maaiveld
// tot de goot circa 4,9 m hoog (foto van een travee van de noordgevel, geschaald op de lisenen).
const OV=.35,outPlan=offsetPlan(plan,[OV,OV,OV,OV,OV,0]),GB=nap(5.4),GT=nap(5.62);
const walls=prism(plan,B,GB);
const cornice=union([hull([...ring3(plan,GB-.35),...ring3(outPlan,GB)]),prism(outPlan,GB,GT)]);
const roof=trim(prism(outPlan,GB,RIDGE+1),planes);
// Lisenen (BAG: 0,39 m breed, 0,15 m voor de gevel, hart op hart 2,76 m), hier 0,45 m breed en 0,2 m diep zodat ze op
// 1:1000 zichtbaar blijven, tot onder de muizentandfries met een driehoekig kapje (foto's).
const PB=nap(4.8),PT=nap(5.05),lis=[];
const lisene=(u,side)=>{const v0=side<0?-.2:W,v1=side<0?0:W+.2,vm=(v0+v1)/2;
  return union([prism(rect(u-.225,v0,u+.225,v1),B,PB),hull([...ring3(rect(u-.225,side<0?0:W-.05,u+.225,side<0?.05:W),PB),...ring3(rect(u-.225,v0,u+.225,v1),PB),[u,v0,PT],[u,v1,PT]])])};
for(const u of [.79,3.54,6.3,9.06])lis.push(lisene(u,-1),lisene(u,1));
// Hoeklisenen op de vier hoeken van de sluiting: 0,3 m langs beide wanden, 0,2 m naar buiten.
for(let k=1;k<=4;k++){const P=plan[k],A=plan[k-1],C=plan[k+1],t1=[(P[0]-A[0]),(P[1]-A[1])],t2=[(C[0]-P[0]),(C[1]-P[1])];
  const l1=Math.hypot(...t1),l2=Math.hypot(...t2),d1=[t1[0]/l1,t1[1]/l1],d2=[t2[0]/l2,t2[1]/l2],n1=[d1[1],-d1[0]],n2=[d2[1],-d2[0]];
  const pts=[[P[0]-d1[0]*.3,P[1]-d1[1]*.3],[P[0]-d1[0]*.3+n1[0]*.2,P[1]-d1[1]*.3+n1[1]*.2],[P[0]+n1[0]*.2,P[1]+n1[1]*.2],
    [P[0]+n2[0]*.2,P[1]+n2[1]*.2],[P[0]+d2[0]*.3+n2[0]*.2,P[1]+d2[1]*.3+n2[1]*.2],[P[0]+d2[0]*.3,P[1]+d2[1]*.3],[P[0]-(n1[0]+n2[0])*.3,P[1]-(n1[1]+n2[1])*.3]];
  lis.push(hull([...ring3(pts,B),...ring3(pts,PB)]),hull([...ring3(pts,PB),...ring3([[P[0]-(n1[0]+n2[0])*.3,P[1]-(n1[1]+n2[1])*.3],P],PT)]))}
// Westgevel: topgevel 0,3 m boven de dakvlakken, afgeknot op NAP +9,3; daarvoor een risaliet van 2,2 m breed en 0,6 m
// diep (BAG) tot dezelfde hoogte, waarop de houten toren staat (foto's 1981, 1990 en 2008 uit het noordwesten).
const GTOP=nap(9.3),gablePlanes=[planeFromWall(plan[0],plan[1],.3),planeFromWall(plan[4],plan[5],.3)];
const gable=trim(prism(rect(0,0,.35,W),B,GTOP),gablePlanes);
const TV0=HW-1.1,TV1=HW+1.1,risalit=prism(rect(-.6,TV0,.1,TV1),B,GTOP);
// Toren (AHN, foto's): beschoten klokkenkamer van 2,2 m in het vierkant, voorvlak in lijn met de risaliet, tot een
// gootlijst op NAP +11,95-12,2 met 0,2 m overstek op een kraag van 45 graden (DSM 12,0-12,4 op de randen); daarop een
// leien naald: vierkant op de gootlijst, via ingesnoerde hoeken naar een achtkant op NAP +12,9 en een spits tot
// NAP +15,3 inclusief de bol (foto's: naald circa 1,1 keer de hoogte van de klokkenkamer; het DSM vangt op één pixel
// 16,9, de windvaan).
const TU0=-.6,TU1=1.6,TC=[(TU0+TU1)/2,HW],TE=nap(11.95),TT=nap(12.2);
const sq=(h,z)=>ring3(rect(TC[0]-h,TC[1]-h,TC[0]+h,TC[1]+h),z);
const oct=(r,z)=>Array.from({length:8},(_,k)=>{const t=(k+.5)*Math.PI/4;return [TC[0]+r*Math.cos(t),TC[1]+r*Math.sin(t),z]});
const tower=union([
  prism(rect(TU0,TV0,TU1,TV1),nap(7.6),TE),
  hull([...sq(1.1,TE-.2),...sq(1.3,TE)]),prism(rect(TU0-.2,TV0-.2,TU1+.2,TV1+.2),TE,TT),
  hull([...sq(1.05,TT-.05),...oct(.95,nap(12.9))]),hull([...oct(.95,nap(12.85)),[TC[0],TC[1],nap(15.3)]]),
]);
// Vensters en deuren als blinde nissen met een top van 45 graden (de rondbogen benaderd). niche: breedte langs de
// gevel, diepte naar binnen vanaf 0,1 m buiten de gevel.
const niche=(x,y,w,z0,z1,n,depth=.4)=>{const r=w/2,p=[];for(const [a,b] of [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]])for(const d of [0,depth])p.push([a,d,b]);
  return hull(p).rotate([0,0,Math.atan2(n[0],-n[1])*180/Math.PI]).translate([x+n[0]*.1,y+n[1]*.1,0])};
const S_=[0,-1],N_=[0,1],W_=[-1,0],E_=[1,0],cuts=[];
// Langsgevels: vier rondboogvensters van 1,2 m per gevel, één per travee tussen de lisenen, NAP +2,15 tot 4,35 (foto
// van een travee van de noordgevel; de zuidgevel gelijk aangenomen).
for(const u of [2.17,4.92,7.68,10.43])cuts.push(niche(u,0,1.2,nap(2.15),nap(4.35),S_),niche(u,W,1.2,nap(2.15),nap(4.35),N_));
// Sluiting: een venster in elke schuine wand, een blinde rondboog in de oostwand (RCE-foto uit het noordoosten).
for(const [a,b] of [[plan[1],plan[2]],[plan[3],plan[4]]]){const m=[(a[0]+b[0])/2,(a[1]+b[1])/2],l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=[(b[1]-a[1])/l,-(b[0]-a[0])/l];
  cuts.push(niche(m[0],m[1],1.2,nap(2.15),nap(4.35),n))}
cuts.push(niche(LE,HW,1.4,nap(2.0),nap(4.4),E_));
// Risaliet: rondboogdeur tot NAP +3,75 en daarboven een zeskant venstertje rond NAP +7,1 (foto 1981).
cuts.push(niche(-.6,HW,1.1,0,nap(3.75),W_,.45));
const hex=prism(Array.from({length:6},(_,k)=>{const t=k*Math.PI/3;return [.35*Math.cos(t),.35*Math.sin(t)]}),0,.4).rotate([0,90,0]).translate([-.7,HW,nap(7.1)]);
// Galmgaten: twee rondbogen van 0,45 m per zijde van de klokkenkamer (foto's), NAP +10,6 tot 11,6.
const tcuts=[];for(const d of [-.45,.45]){tcuts.push(niche(TU0,HW+d,.45,nap(10.6),nap(11.6),W_,.3),niche(TU1,HW+d,.45,nap(10.6),nap(11.6),E_,.3),
  niche(TC[0]+d,TV0,.45,nap(10.6),nap(11.6),S_,.3),niche(TC[0]+d,TV1,.45,nap(10.6),nap(11.6),N_,.3))}
const body=union([walls,cornice,roof,gable,risalit,...lis]).subtract(union([...cuts,hex]));
const solid=union([body,tower.subtract(union(tcuts))]).translate([-UM,-HW,0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,7-0,8 m buiten de gevels: langs beide langsgevels, voor de westgevel en voor de sluiting.
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Nicolaaskerk Offingawier',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:[[-5.5,-4.0],[-2,-4.0],[1.5,-4.0],[5,-4.0],[-5.5,4.0],[-2,4.0],[1.5,4.0],[5,4.0],[-8.2,-2.2],[-8.2,2.2],[8.1,-1],[8.1,1]],
  replacesBuildings:['NL.IMBAG.Pand.0091100000005206'],
  description:'Nicolaaskerk van Offingawier: middeleeuwse kerk, in de 19e eeuw ommetseld tot zaalkerk met lisenen, rondboogvensters, driezijdige oostsluiting met schilddak en een westgevel met risaliet die een houten geveltoren met leien naald draagt; X langs de as naar het oosten, Y naar het noorden, oorsprong op de nokas halverwege de kerk op het maaiveld.',
  realWorld:{groundNapM:G0,eavesNapM:5.95,ridgeNapM:9.05,roofPitchDeg:43.5,churchM:[LE+.6,W],towerM:[2.2,2.2],towerCorniceNapM:12.2,spireTopNapM:15.3,ahnTopNapM:16.9,rijksmonument:39803},
  sources:['https://www.reliwiki.nl/index.php/Offingawier,_Fiifgeawei_6_-_Nicolaaskerk','https://monumentenregister.cultureelerfgoed.nl/monumenten/39803','https://commons.wikimedia.org/wiki/File:Offringawier,_kerk_foto7_2011-04-24_11.30.JPG','https://commons.wikimedia.org/wiki/File:Offingawier_PKN-2.JPG','https://commons.wikimedia.org/wiki/File:Exterieur_naar_het_zuid-westen_-_Offingawier_-_20171375_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Tsjerke_fan_Offenwier.jpg','https://commons.wikimedia.org/wiki/File:Foto_van_Hervormde_kerk_in_Offingawier,_06-1981,_signatuur_26391.jpg','https://commons.wikimedia.org/wiki/File:Hervormde_Kerk_in_Offingawier_religieus_erfgoed,_07-08-1990,_signatuur_68047.jpg','https://commons.wikimedia.org/wiki/File:Hervormde_Kerk_in_Offingawier_Religieus_Erfgoed,_07-08-1990,_signatuur_68048.jpg','https://commons.wikimedia.org/wiki/File:Zwart-wit_foto_van_de_Nederlands_Hervormde_Kerk_in_Offingawier,_06-1981,_signatuur_26390.jpg','https://www.openstreetmap.org/way/286053392','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0091100000005206','https://service.pdok.nl/rws/ahn/wcs/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
