import {union,hull,prism,rect,ring3,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// De Fontein, de hervormde (PKN-)kerk van Oudemirdum, Kerkstraat 1, rijksmonument 15928: in 1790 gebouwd op de fundamenten
// van een oudere tufstenen kerk, in 1926 aan de noordkant verbreed. Een bakstenen zaalkerk met rondboogvensters onder een
// pannendak, een westgevel met een oculus en een gevelbeëindiging boven het dak, daarop een houten, beschoten geveltoren met
// galmgaten, een gootlijst en een leien naald; aan de oostkant een afgeschuinde sluiting onder een schilddak.
// Gebouwstelsel: u langs de as naar het oosten (7,33 graden in RD: de zuidgevel van BAG-pand 0653100000148961 loopt op 7,31,
// de noordgevel op 7,36), v naar het noorden, (u, v) = (0, 0) op de zuidwesthoek RD 164819,80, 540296,38. De oorsprong ligt
// midden in de voetafdruk op (12, 6,24) op NAP +5,6: het maaiveld van het kerkhof ten zuiden en westen (AHN dtm_05m 5,6;
// oost 5,8, noord 5,1-5,4).
const slug='de-fontein-oudemirdum',B=-.3,deg=7.33,rad=deg*Math.PI/180;
const SW=[164819.80,540296.38],UM=12,VM=6.24;
const axis=[+Math.cos(rad).toFixed(5),+Math.sin(rad).toFixed(5)];
const O=[+(SW[0]+UM*Math.cos(rad)-VM*Math.sin(rad)).toFixed(2),+(SW[1]+UM*Math.sin(rad)+VM*Math.cos(rad)).toFixed(2)];
const G0=5.6,nap=z=>z-G0;
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Plattegrond uit de BAG (in het gebouwstelsel, rechtgetrokken op 0,1 m): het schip van 1790 is 7,88 m breed; de verbreding
// van 1926 loopt vanaf u = 3,09 tot de noordgevel op v = 12,48, zodat aan de noordwesthoek een inham van 3,09 × 4,6 m blijft.
// De oostkant is afgeschuind: een schuine wand van (20,75, 0) naar (23,9, 2,5), de oostwand op u = 23,9 en een schuine wand
// van (23,9, 10,41) naar (20,87, 12,48).
const VN=7.88,UX=3.09,VX=12.48,UE=23.9;
const west=[[0,0],[UX,0],[UX,VN],[0,VN]];
const main=[[UX,0],[20.75,0],[UE,2.5],[UE,10.41],[20.87,VX],[UX,VX]];
// Offset per wand (wand k loopt van poly[k] naar poly[k+1]); 0 voor wanden zonder overstek.
const offsetPlan=(poly,ds)=>{const n=poly.length,lines=[];
  for(let k=0;k<n;k++){const a=poly[k],b=poly[(k+1)%n],l=Math.hypot(b[0]-a[0],b[1]-a[1]),nn=[(b[1]-a[1])/l,-(b[0]-a[0])/l];
    lines.push({p:[a[0]+nn[0]*ds[k],a[1]+nn[1]*ds[k]],d:[(b[0]-a[0])/l,(b[1]-a[1])/l]})}
  return poly.map((_,k)=>{const L1=lines[(k+n-1)%n],L2=lines[k],den=L1.d[0]*L2.d[1]-L1.d[1]*L2.d[0];
    const t=((L2.p[0]-L1.p[0])*L2.d[1]-(L2.p[1]-L1.p[1])*L2.d[0])/den;return [L1.p[0]+t*L1.d[0],L1.p[1]+t*L1.d[1]]})};
// Dakvlakken uit AHN dsm_05m (vlakfit over u = 4-20), bevestigd door de 3D BAG (nok 16,58, 2 nokken, 7 vlakken):
// zuiddak z = 10,87 + 1,447 v (55,4 graden, rmse 0,08), noorddak van 1926 z = 18,98 - 0,646 v (32,9 graden, rmse 0,12); ze
// snijden elkaar in de nok op v = 3,875, NAP +16,48, midden boven het oude schip. Beide dakvoeten liggen in het gevelvlak op
// NAP +10,87. Ten westen van u = 3,1 staat nog het symmetrische dak van 1790 (DSM: 13,3 / 12,5 / 11,7 op v = 6 / 6,5 / 7,
// dus 55 graden ook naar het noorden). Het schild van de oostsluiting eindigt op de nok bij u = 20,6 (DSM-fit langs de nok:
// z = 54,73 - 1,848 u); alle oostelijke dakvlakken lopen van hun dakvoet naar dat punt.
const EAVE=nap(10.87),RIDGE=nap(16.48),VR=3.875,RE=[20.6,VR];
const planeThrough=([u0,v0],[u1,v1],[pu,pv],lift=0)=>{const l=Math.hypot(u1-u0,v1-v0),n=[(v1-v0)/l,-(u1-u0)/l];
  const d=n[0]*(u0-pu)+n[1]*(v0-pv),s=(RIDGE-EAVE)/d;return [-s*n[0],-s*n[1],EAVE+lift+s*(n[0]*u0+n[1]*v0)]};
const westPlanes=(lift=0)=>[planeThrough([0,0],[1,0],[0,VR],lift),planeThrough([1,2*VR],[0,2*VR],[0,VR],lift)];
const mainPlanes=(lift=0)=>main.slice(0,-1).map((p,k)=>planeThrough(p,main[k+1],RE,lift));
// Gevels tot onder de witte bakgoot; goot en dak steken 0,35 m over de langsgevels en de oostsluiting (foto's), niet over
// de westgevel, met een kraag van 45 graden eronder. Gevelhoogte circa 4,4 m tot de goot (DSM-dakvoet min de goot).
const OV=.35,GB=nap(10.0),GT=nap(10.3);
const westOut=offsetPlan(west,[OV,0,OV,0]),mainOut=offsetPlan(main,[OV,OV,OV,OV,OV,0]);
const kraag=(plan,out)=>union([hull([...ring3(plan,GB-.35),...ring3(out,GB)]),prism(out,GB,GT)]);
const westPart=union([prism(west,B,GB),trim(union([kraag(west,westOut),prism(westOut,GB,RIDGE+1)]),westPlanes())]);
const mainPart=union([prism(main,B,GB),trim(union([kraag(main,mainOut),prism(mainOut,GB,RIDGE+1)]),mainPlanes())]);
// Westgevel: gevelbeëindiging 0,3 m boven de dakvlakken, over de gootkoppen heen, met hoeklisenen van 0,6 m aan de zuid- en
// noordhoek tot in de gevelrand (foto's uit het zuidwesten: de goot stopt tegen een gemetselde hoekpijler).
const gable=trim(prism(rect(-.05,-OV-.1,.4,VN+OV+.1),B,RIDGE+.4),westPlanes(.3));
const pier=(v0,v1)=>trim(prism(rect(-.2,v0,.45,v1),B,RIDGE),westPlanes(.3));
const piers=[pier(-OV-.1,.3),pier(VN-.3,VN+OV+.1)];
// Toren (AHN, foto's): beschoten romp van 2,6 m in het vierkant op de nok, voorvlak 0,25 m achter de westgevel, een
// waterlijst op NAP +17,7, de gootlijst op NAP +19,35-19,65 (DSM-plateau 19,5-19,7) met 0,2 m overstek op een kraag van
// 45 graden, en een achtkante leien naald die met een ingesnoerde voet van de gootlijst opgaat naar NAP +24,0 (DSM-top
// 23,9; foto: naald circa anderhalf keer de breedte van de romp; windvaan weggelaten).
const TU0=.25,TU1=2.85,TV0=VR-1.3,TV1=VR+1.3,TC=[(TU0+TU1)/2,VR],TE=nap(19.35),TT=nap(19.65),WL=nap(17.7);
const sq=(h,z)=>ring3(rect(TC[0]-h,TC[1]-h,TC[0]+h,TC[1]+h),z);
const oct=(r,z)=>Array.from({length:8},(_,k)=>{const t=(k+.5)*Math.PI/4;return [TC[0]+r*Math.cos(t),TC[1]+r*Math.sin(t),z]});
const tower=union([
  prism(rect(TU0,TV0,TU1,TV1),nap(13.5),TE),
  hull([...sq(1.3,WL-.12),...sq(1.42,WL)]),prism(rect(TU0-.12,TV0-.12,TU1+.12,TV1+.12),WL,WL+.12),
  hull([...sq(1.3,TE-.2),...sq(1.5,TE)]),prism(rect(TU0-.2,TV0-.2,TU1+.2,TV1+.2),TE,TT),
  hull([...sq(1.2,TT-.05),...oct(1.15,TT+.1),...oct(.9,nap(20.5))]),hull([...oct(.9,nap(20.45)),[TC[0],TC[1],nap(24.0)]]),
]);
// Vensters en deuren als blinde nissen met een top van 45 graden (de rondbogen benaderd). niche: breedte langs de gevel,
// diepte naar binnen vanaf 0,1 m buiten de gevel.
const niche=(x,y,w,z0,z1,n,depth=.4)=>{const r=w/2,p=[];for(const [a,b] of [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]])for(const d of [0,depth])p.push([a,d,b]);
  return hull(p).rotate([0,0,Math.atan2(n[0],-n[1])*180/Math.PI]).translate([x+n[0]*.1,y+n[1]*.1,0])};
const S_=[0,-1],N_=[0,1],W_=[-1,0],E_=[1,0],cuts=[];
// Zuidgevel (frontale foto 2019 en RCE-foto's): in de westelijke travee de rondboogdeur tot 2,9 m met een venster
// erboven, dan vijf hoge rondboogvensters van 1,5 m breed, 1,3-4,4 m boven het maaiveld (posities van de frontale foto).
cuts.push(niche(1.55,0,1.3,0,nap(8.5),S_,.45),niche(1.55,0,1.0,nap(9.0),nap(10.0),S_));
for(const u of [4.6,8.2,11.8,15.4,19.0])cuts.push(niche(u,0,1.5,nap(6.9),nap(10.0),S_));
// Noordgevel (RCE-foto uit het noordoosten): zes gelijke vensters tussen u = 3,1 en 20,9.
for(const u of [4.9,7.8,10.7,13.6,16.5,19.4])cuts.push(niche(u,VX,1.4,nap(6.9),nap(10.0),N_));
// Schuine oostwanden: elk één hoog venster (foto's uit het zuidoosten en noordoosten); de oostwand is blind, met een deur
// aan de noordkant en een verdiept veld aan de zuidkant (RCE-foto noordoost).
for(const [a,b] of [[main[1],main[2]],[main[3],main[4]]]){const m=[(a[0]+b[0])/2,(a[1]+b[1])/2],l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=[(b[1]-a[1])/l,-(b[0]-a[0])/l];
  cuts.push(niche(m[0],m[1],1.5,nap(6.9),nap(10.0),n))}
cuts.push(niche(UE,8.6,1.1,0,nap(8.0),E_,.45),niche(UE,4.6,3.2,nap(5.9),nap(9.6),E_,.3));
// Westgevel: een oculus van 0,8 m onder de toren (achtkant) en een hoog verdiept veld in het midden (foto uit het zuidwesten).
const oculus=prism(Array.from({length:8},(_,k)=>{const t=(k+.5)*Math.PI/4;return [.42*Math.cos(t),.42*Math.sin(t)]}),0,.5).rotate([0,90,0]).translate([-.2,VR,nap(13.6)]);
cuts.push(niche(-.05,VR,2.2,nap(6.2),nap(12.2),W_,.3));
// Galmgaten: twee rondbogen van 0,55 m per zijde, NAP +18,1 tot 19,15 (foto's).
const tcuts=[];for(const d of [-.5,.5]){tcuts.push(niche(TU0,VR+d,.55,nap(18.1),nap(19.15),W_,.3),niche(TU1,VR+d,.55,nap(18.1),nap(19.15),E_,.3),
  niche(TC[0]+d,TV0,.55,nap(18.1),nap(19.15),S_,.3),niche(TC[0]+d,TV1,.55,nap(18.1),nap(19.15),N_,.3))}
const body=union([westPart,mainPart,gable,...piers]).subtract(union([...cuts,oculus]));
const solid=union([body,tower.subtract(union(tcuts))]).translate([-UM,-VM,0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,7-0,8 m buiten de gevels: langs beide langsgevels, voor de westgevel, in de inham en voor de oostsluiting.
const gs=[[2,-.8],[8,-.8],[14,-.8],[19.5,-.8],[6,13.2],[12,13.2],[18,13.2],[-.8,2],[-.8,6],[1.5,8.6],[24.6,4],[24.6,8]].map(([u,v])=>[+(u-UM).toFixed(2),+(v-VM).toFixed(2)]);
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'De Fontein Oudemirdum',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:gs,
  replacesBuildings:['NL.IMBAG.Pand.0653100000148961'],
  description:'De Fontein, hervormde kerk van Oudemirdum (1790, in 1926 naar het noorden verbreed): zaalkerk met rondboogvensters, een asymmetrisch zadeldak (zuid 55, noord 33 graden), afgeschuinde oostsluiting met schilddak en een westgevel met een houten geveltoren met achtkante leien naald; X langs de as naar het oosten, Y naar het noorden, oorsprong midden in de voetafdruk op het maaiveld.',
  realWorld:{groundNapM:G0,eavesNapM:10.87,ridgeNapM:16.48,roofPitchSouthDeg:55.4,roofPitchNorthDeg:32.9,churchM:[UE+.2,VX],naveWidthM:VN,towerM:[2.6,2.6],towerCorniceNapM:19.65,spireTopNapM:24.0,ahnTopNapM:23.9,rijksmonument:15928},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/15928','https://www.friesland.nl/en/locations/312061219/fonteinkerk','https://commons.wikimedia.org/wiki/File:Overzicht_zuidwest_gevel_met_kerktoren_en_kerkhof_-_Oudemirdum_-_20371970_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Overzicht_noordoost_gevel_met_kerkhof_op_de_voorgrond_-_Oudemirdum_-_20371972_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Overzicht_zuidoost_gevel_met_omgeving_-_Oudemirdum_-_20371974_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Oudemirdum_de_Fontein_-_rm_15928.JPG','https://commons.wikimedia.org/wiki/File:20190603_de_Fontein1_kerk_Oudemirdum.jpg','https://commons.wikimedia.org/wiki/File:20190603_de_Fontein2_kerk_Oudemirdum.jpg','https://commons.wikimedia.org/wiki/File:Aldemardum,_PKN-tsjerke_%27De_Fontein%27.jpg','https://www.openstreetmap.org/way/287053411','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0653100000148961','https://service.pdok.nl/rws/ahn/wcs/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
