import {union,hull,prism,rect,ring3,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Johanneskerk van Oosthem (Easthim), De Cingel 1, rijksmonument 39804 (kerk) en 39805 (toren): een hervormde zaalkerk
// uit 1860 ter vervanging van de middeleeuwse dorpskerk (register; BAG en OSM geven 1850). Een bakstenen schip van acht
// traveeën met lisenen, rondboogvensters en oculi onder een pannendak, een smallere driezijdige oostsluiting met hogere
// muren en een schilddak, twee hoekpijlers waar schip en sluiting elkaar raken, en aan de westkant een witgepleisterde
// gevel met een vierkante toren in drie geledingen (deur en roosvenster, drie kleine vensters, klokkenkamer met
// galmgaten en wijzerplaten), een kroonlijst met vier frontonnetjes en een ingesnoerde leien naaldspits.
// Gebouwstelsel: u langs de as naar het oosten (-8,77 graden in RD, de langsgevels van BAG-pand 0683100000290268: zuid
// -8,75, noord -8,79; de dakvlakken in de 3D BAG lopen evenwijdig), v naar het noorden, (u, v) = (0, 0) op de
// zuidwesthoek van het schip, RD 169319,754, 558873,859. De oorsprong ligt op de nokas halverwege de kerk op NAP +1,1:
// het maaiveld van het kerkhof langs de langsgevels (AHN dtm_05m: 1,0-1,3; voor de westgevel 0,8).
const slug='johanneskerk-oosthem',B=-.3,deg=-8.77,rad=deg*Math.PI/180;
const SW=[169319.754,558873.859],L=31.81,W=13.28,HW=W/2,UM=17;
const axis=[+Math.cos(rad).toFixed(5),+Math.sin(rad).toFixed(5)];
const O=[+(SW[0]+UM*Math.cos(rad)-HW*Math.sin(rad)).toFixed(2),+(SW[1]+UM*Math.sin(rad)+HW*Math.cos(rad)).toFixed(2)];
const G0=1.1,nap=z=>z-G0;
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Dakvlak door de dakvoet op een gevellijn (eave, in het gevelvlak) naar een punt re op hoogte top.
const planeFromWall=([u0,v0],[u1,v1],eave,re,top,lift=0)=>{const l=Math.hypot(u1-u0,v1-v0),n=[(v1-v0)/l,-(u1-u0)/l];
  const d=n[0]*(u0-re[0])+n[1]*(v0-re[1]),s=(top-eave)/d;return [-s*n[0],-s*n[1],eave+lift+s*(n[0]*u0+n[1]*v0)]};
// Offset per wand (wand k loopt van poly[k] naar poly[k+1]).
const offsetPlan=(poly,ds)=>{const n=poly.length,lines=[];
  for(let k=0;k<n;k++){const a=poly[k],b=poly[(k+1)%n],l=Math.hypot(b[0]-a[0],b[1]-a[1]),nn=[(b[1]-a[1])/l,-(b[0]-a[0])/l];
    lines.push({p:[a[0]+nn[0]*ds[k],a[1]+nn[1]*ds[k]],d:[(b[0]-a[0])/l,(b[1]-a[1])/l]})}
  return poly.map((_,k)=>{const L1=lines[(k+n-1)%n],L2=lines[k],den=L1.d[0]*L2.d[1]-L1.d[1]*L2.d[0];
    const t=((L2.p[0]-L1.p[0])*L2.d[1]-(L2.p[1]-L1.p[1])*L2.d[0])/den;return [L1.p[0]+t*L1.d[0],L1.p[1]+t*L1.d[1]]})};

// Schip uit de BAG: 31,81 × 13,28 m. Dakvlakken uit de 3D BAG (LoD2.2), bevestigd in AHN dsm_05m: helling 0,893
// (41,8 graden; 3D BAG zuid 0,892, noord 0,895), dakvoet in het gevelvlak op NAP +8,61 en nok op NAP +14,54 (DSM
// 14,4-14,6) op de as.
const EAVE=nap(8.61),RIDGE=nap(14.54),RIDGE_C=[30.0,HW];
const nave=rect(0,0,L,W);
const naveS=planeFromWall([0,0],[L,0],EAVE,RIDGE_C,RIDGE),naveN=planeFromWall([L,W],[0,W],EAVE,RIDGE_C,RIDGE);
// Sluiting uit de BAG: drie zijden van 3,56-3,58 m, oostwand op u = 34,57 (BAG 34,62 en 34,52), schuine wanden vanaf
// v = 2,29 en 10,99, symmetrisch om de as gelegd. Hogere muren dan het schip (foto's uit het noordoosten): dakvoet op
// NAP +10,8 (3D BAG-vlakken op de gevellijnen 10,74-10,84; DSM 10,9 langs de muren). De drie schilden komen samen in
// het eind van de nok op u = 30,0 (DSM: de nok daalt vanaf u = 30; 3D BAG oostschild 0,829, hier 0,818 en 0,82).
const EAVE_C=nap(10.8),choir=[[31.6,2.29],[32.09,2.29],[34.57,4.85],[34.57,8.43],[32.09,10.99],[31.6,10.99]];
const choirPlanes=[1,2,3].map(k=>planeFromWall(choir[k],choir[k+1],EAVE_C,RIDGE_C,RIDGE));
const planes=[naveS,naveN,...choirPlanes];
// Gootlijsten: 0,4 m overstek langs de langsgevels van het schip, 0,3 m rond de sluiting, op een kraag van 45 graden
// (foto's: witte bakgoot, in het DSM een rand van 8,6-8,7 net buiten de gevel).
const GB=nap(7.95),CGB=nap(10.3);
const naveOut=rect(0,-.4,L,W+.4),choirOut=offsetPlan(choir,[.3,.3,.3,.3,.3,0]);
const naveBody=trim(prism(nave,B,30),planes);
const naveRoof=trim(prism(naveOut,GB,30),planes);
const naveCornice=hull([...ring3(nave,GB-.4),...ring3(naveOut,GB)]);
const choirBody=prism(choir,B,CGB);
const choirCornice=hull([...ring3(choir,CGB-.35),...ring3(choirOut,CGB)]);
const choirRoof=trim(prism(choirOut,CGB,30),planes);
// Westgevel: topgevel met een witte afdekking 0,3 m boven de dakvlakken (foto's van de westgevel).
const gable=trim(prism(rect(0,0,.4,W),B,30),[planeFromWall([0,0],[L,0],EAVE,RIDGE_C,RIDGE,.3),planeFromWall([L,W],[0,W],EAVE,RIDGE_C,RIDGE,.3)]);
// Hoekpijlers waar schip en sluiting elkaar raken: 0,95 m in het vierkant tot NAP +9,6 met een kapje tot 10,05
// (DSM 9,9-10,0 op beide hoeken; foto's: gemetselde pijler met witte kap boven de goot van het schip).
const pier=(v0,v1)=>{const r=rect(30.95,v0,31.9,v1),c=[(30.95+31.9)/2,(v0+v1)/2];
  return union([prism(r,B,nap(9.6)),hull([...ring3(r,nap(9.6)),...ring3(rect(c[0]-.25,c[1]-.25,c[0]+.25,c[1]+.25),nap(10.05))])])};
const piers=[pier(-.3,.65),pier(W-.65,W+.3)];
// Lisenen tussen de acht traveeën van 3,98 m (foto's van beide langsgevels), 0,5 m breed en 0,2 m diep, tot onder de
// kraag van de gootlijst met een schuin kapje; westelijke hoekpilasters 0,7 m in het vierkant (witte gepleisterde hoeken).
const BAY=L/8,PB=GB-.4,PT=GB-.15,lis=[];
const lisene=(u,side)=>{const v0=side<0?-.2:W,v1=side<0?0:W+.2;
  return union([prism(rect(u-.25,v0,u+.25,v1),B,PB),hull([...ring3(rect(u-.25,side<0?0:W-.05,u+.25,side<0?.05:W),PB),...ring3(rect(u-.25,v0,u+.25,v1),PB),[u-.25,side<0?0:W,PT],[u+.25,side<0?0:W,PT]])])};
for(let k=1;k<8;k++)lis.push(lisene(k*BAY,-1),lisene(k*BAY,1));
for(const [v0,v1] of [[-.15,.55],[W-.55,W+.15]])lis.push(prism(rect(-.15,v0,.55,v1),B,PB),hull([...ring3(rect(-.15,v0,.55,v1),PB),...ring3(rect(0,v0+.15,.4,v1-.15),PT)]));
// Hoeklisenen op de vier hoeken van de sluiting: 0,3 m langs beide wanden, 0,2 m naar buiten.
for(let k=1;k<=4;k++){const P=choir[k],A=choir[k-1],C=choir[k+1],t1=[(P[0]-A[0]),(P[1]-A[1])],t2=[(C[0]-P[0]),(C[1]-P[1])];
  const l1=Math.hypot(...t1),l2=Math.hypot(...t2),d1=[t1[0]/l1,t1[1]/l1],d2=[t2[0]/l2,t2[1]/l2],n1=[d1[1],-d1[0]],n2=[d2[1],-d2[0]];
  const pts=[[P[0]-d1[0]*.3,P[1]-d1[1]*.3],[P[0]-d1[0]*.3+n1[0]*.2,P[1]-d1[1]*.3+n1[1]*.2],[P[0]+n1[0]*.2,P[1]+n1[1]*.2],
    [P[0]+n2[0]*.2,P[1]+n2[1]*.2],[P[0]+d2[0]*.3+n2[0]*.2,P[1]+d2[1]*.3+n2[1]*.2],[P[0]+d2[0]*.3,P[1]+d2[1]*.3],[P[0]-(n1[0]+n2[0])*.3,P[1]-(n1[1]+n2[1])*.3]];
  lis.push(hull([...ring3(pts,B),...ring3(pts,CGB-.35)]))}
// Schoorsteen op de nok bij het oosteinde (DSM 15,7 op u = 29; foto 2023 uit het zuidwesten), 0,9 m in het vierkant.
const chimney=prism(rect(28.6,HW-.45,29.5,HW+.45),nap(13.5),nap(15.7));

// Toren (BAG: voorvlak 0,45 m voor de westgevel, 4,8 m breed van v = 4,24 tot 9,04; AHN: kroonlijst 5,2 m breed van
// u = -0,6 tot 4,6 op NAP +21,7-21,9). Onderste geleding 4,8 m tot een lijst op NAP +11,4-11,65 (foto RCE 20345789: de
// lijst boven het roosvenster, de dakschilden sluiten er net boven aan); daarboven 4,5 m in het vierkant: de middelste
// geleding met drie kleine vensters tot een lijst op NAP +16,2-16,45, de klokkenkamer tot een kroonlijst van
// NAP +21,3 tot 21,75 met 0,35 m overstek op een kraag van 45 graden en per zijde een frontonnetje tot NAP +22,6
// (DSM 22,0-22,6 midden op de zijden).
const TC=[1.95,HW],sq=(h,z)=>ring3(rect(TC[0]-h,TC[1]-h,TC[0]+h,TC[1]+h),z);
const T1=nap(11.4),T1c=nap(11.65),T2=nap(16.2),T2c=nap(16.45),T3=nap(21.3),T3c=nap(21.75),TP=nap(22.6);
const ledge=(h,z0,z1,ov)=>union([hull([...sq(h,z0-ov),...sq(h+ov,z0)]),hull([...sq(h+ov,z0),...sq(h+ov,z1)])]);
// Fronton op elke zijde: driehoekig prisma van 0,6 m diep over de volle breedte van de kroonlijst.
const pedi=[];const PH=2.6;for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const px=[-dy,dx],o=PH-.6,p=[];
  for(const d of [o,PH])for(const s of [-1,1])p.push([TC[0]+dx*d+px[0]*s*PH,TC[1]+dy*d+px[1]*s*PH,T3c]);
  for(const d of [o,PH])p.push([TC[0]+dx*d,TC[1]+dy*d,TP]);pedi.push(hull(p))}
// Ingesnoerde naaldspits (foto's): vierkante voet van 3,8 m op de kroonlijst, via schuine hoekvlakken naar een achtkant
// met omgeschreven straal 1,7 m op NAP +23,4 en een leien naald tot NAP +34,0 (DSM: 30 op 0,65 m van het hart, 33,4-34,25
// op de drie middelste pixels; bol, kruis en windvaan niet).
const oct=(r,z)=>Array.from({length:8},(_,k)=>{const t=(k+.5)*Math.PI/4;return [TC[0]+r*Math.cos(t),TC[1]+r*Math.sin(t),z]});
const tower=union([
  prism(rect(-.45,4.24,4.35,9.04),B,T1),ledge(2.4,T1,T1c,.2),
  prism(rect(TC[0]-2.25,TC[1]-2.25,TC[0]+2.25,TC[1]+2.25),T1c,T3),ledge(2.25,T2,T2c,.2),ledge(2.25,T3,T3c,.35),
  ...pedi,
  hull([...sq(1.9,T3c-.05),...oct(1.7,nap(23.4))]),hull([...oct(1.7,nap(23.35)),[TC[0],TC[1],nap(34.0)]]),
]);

// Vensters en deuren als blinde nissen met een top van 45 graden (rondbogen benaderd). niche: breedte langs de gevel,
// diepte naar binnen vanaf 0,1 m buiten de gevel.
const niche=(x,y,w,z0,z1,n,depth=.4)=>{const r=w/2,p=[];for(const [a,b] of [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]])for(const d of [0,depth])p.push([a,d,b]);
  return hull(p).rotate([0,0,Math.atan2(n[0],-n[1])*180/Math.PI]).translate([x+n[0]*.1,y+n[1]*.1,0])};
// Oculus: achtkant met een top van 45 graden, middelpunt op hoogte zc.
const oculus=(x,y,dia,zc,n,depth=.35)=>{const r=dia/2,p=[];const q=Array.from({length:8},(_,k)=>{const t=(k+.5)*Math.PI/4;return [r*Math.cos(t),r*Math.sin(t)]}).filter(([,b])=>b<.9*r);
  q.push([0,r*Math.sin(3*Math.PI/8)+r*Math.cos(3*Math.PI/8)]);for(const [a,b] of q)for(const d of [0,depth])p.push([a,d,zc+b]);
  return hull(p).rotate([0,0,Math.atan2(n[0],-n[1])*180/Math.PI]).translate([x+n[0]*.1,y+n[1]*.1,0])};
const S_=[0,-1],N_=[0,1],W_=[-1,0],E_=[1,0],cuts=[],tcuts=[];
// Langsgevels (foto's van beide kanten): zes rondboogvensters van 1,5 m in de middelste traveeën, NAP +2,8 tot 6,9,
// en een oculus van 1,1 m op NAP +6,4 in de oostelijke en westelijke travee.
for(let k=0;k<8;k++){const u=(k+.5)*BAY;
  if(k===0||k===7)cuts.push(oculus(u,0,1.1,nap(6.4),S_),oculus(u,W,1.1,nap(6.4),N_));
  else cuts.push(niche(u,0,1.5,nap(2.8),nap(6.9),S_),niche(u,W,1.5,nap(2.8),nap(6.9),N_))}
// Sluiting (foto's uit het noordoosten en zuidoosten): per zijde een rondboognis van 1,8 m met het venster, NAP +2,2
// tot 7,6, en een oculus van 1,0 m op NAP +9,2.
for(let k=1;k<=3;k++){const a=choir[k],b=choir[k+1],m=[(a[0]+b[0])/2,(a[1]+b[1])/2],l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=[(b[1]-a[1])/l,-(b[0]-a[0])/l];
  cuts.push(niche(m[0],m[1],1.8,nap(2.2),nap(7.6),n),oculus(m[0],m[1],1.0,nap(9.2),n))}
// Westgevel naast de toren: een oculus van 1,2 m in een rondboognis, NAP +6,0 tot 7,9 (foto RCE 20345789).
for(const v of [2.1,W-2.1])cuts.push(niche(0,v,1.5,nap(5.6),nap(8.0),W_,.35));
// Toren: deur van 1,5 m tot NAP +4,3, een venster van 1,2 m op NAP +4,8-5,9, een roosvenster van 1,5 m op NAP +10,1;
// drie vensters van 0,6 m op NAP +13,6-14,8 in de middelste geleding (west, noord en zuid; de oostzijde zit achter het
// dak); per zijde twee galmgaten van 0,55 m op NAP +16,9-19,1 en een wijzerplaat van 0,9 m op NAP +20,1.
tcuts.push(niche(-.45,HW,1.5,0,nap(4.3),W_,.45),niche(-.45,HW,1.2,nap(4.8),nap(5.9),W_,.35),oculus(-.45,HW,1.5,nap(10.1),W_,.35));
const fx=TC[0]-2.25,ex=TC[0]+2.25,sy=TC[1]-2.25,ny=TC[1]+2.25;
for(const d of [-1.3,0,1.3]){tcuts.push(niche(fx,HW+d,.6,nap(13.6),nap(14.8),W_,.3),niche(TC[0]+d,sy,.6,nap(13.6),nap(14.8),S_,.3),niche(TC[0]+d,ny,.6,nap(13.6),nap(14.8),N_,.3))}
for(const d of [-.5,.5])tcuts.push(niche(fx,HW+d,.55,nap(16.9),nap(19.1),W_,.3),niche(ex,HW+d,.55,nap(16.9),nap(19.1),E_,.3),niche(TC[0]+d,sy,.55,nap(16.9),nap(19.1),S_,.3),niche(TC[0]+d,ny,.55,nap(16.9),nap(19.1),N_,.3));
tcuts.push(oculus(fx,HW,.9,nap(20.1),W_,.3),oculus(ex,HW,.9,nap(20.1),E_,.3),oculus(TC[0],sy,.9,nap(20.1),S_,.3),oculus(TC[0],ny,.9,nap(20.1),N_,.3));
const body=union([naveBody,naveRoof,naveCornice,choirBody,choirCornice,choirRoof,gable,...piers,...lis,chimney]).subtract(union(cuts));
const solid=union([body,tower.subtract(union(tcuts))]).translate([-UM,-HW,0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,7-0,9 m buiten de gevels: langs beide langsgevels, voor de westgevel en voor de sluiting.
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Johanneskerk Oosthem',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:[[-13,-7.5],[-6,-7.5],[1,-7.5],[8,-7.5],[-13,7.5],[-6,7.5],[1,7.5],[8,7.5],[-18.1,-4.4],[-18.1,4.4],[18.4,-1],[18.4,1]],
  replacesBuildings:['NL.IMBAG.Pand.0683100000290268'],
  description:'Johanneskerk van Oosthem (1860): bakstenen zaalkerk met lisenen, rondboogvensters en oculi, een hogere driezijdige oostsluiting met schilddak, hoekpijlers en een witgepleisterde westgevel met toren in drie geledingen, frontonnetjes en ingesnoerde naaldspits; X langs de as naar het oosten, Y naar het noorden, oorsprong op de nokas halverwege de kerk op het maaiveld.',
  realWorld:{groundNapM:G0,eavesNapM:8.61,ridgeNapM:14.54,roofPitchDeg:41.8,choirEavesNapM:10.8,naveM:[L,W],churchLengthM:35.0,towerM:[4.8,4.8],towerCorniceNapM:21.75,spireTopNapM:34.0,rijksmonument:[39804,39805]},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/39804','https://monumentenregister.cultureelerfgoed.nl/monumenten/39805','https://commons.wikimedia.org/wiki/Category:Johanneskerk,_Oosthem','https://commons.wikimedia.org/wiki/File:Overzicht_zuidwestgevel_met_kerktoren_-_Oosthem_-_20345789_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Exterieur_naar_het_noordwesten_-_Oosthem_-_20175360_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:20180828_Johanneskerk2_van_Easthim.jpg','https://commons.wikimedia.org/wiki/File:OOSTHEM_JOHANNESKERK_2.jpg','https://commons.wikimedia.org/wiki/File:2023_Easthim,_Jehannestsjerke.jpg','https://www.openstreetmap.org/way/293140958','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0683100000290268','https://service.pdok.nl/rws/ahn/wcs/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
