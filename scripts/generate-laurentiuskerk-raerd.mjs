import {union,hull,prism,rect,ring3,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Laurentiuskerk van Raerd (Rauwerd), Buorren 9, rijksmonument 32309 ("hervormde kerk en toren op ruim omheind kerkhof"):
// een driezijdig gesloten zaalkerk, eerste steen 23 mei 1814, ingewijd 10 september 1815, ter vervanging van de
// middeleeuwse Laurentiuskerk (Wikipedia; register: "in 1814 herbouwde kerk met toren"). Een bakstenen schip van vier
// traveeën met lisenen en grote rondboogvensters onder een leien zadeldak met een witte bakgoot, een topgevel aan de
// westkant met de toren half in het schip, een driezijdige oostsluiting met drie schilden, en een ongelede vierkante
// toren met deur, venster, wijzerplaten, per zijde twee galmgaten, een witte kroonlijst en een ingesnoerde leien
// achtkante naaldspits.
// Gebouwstelsel: u langs de as naar het oosten (3,52 graden in RD, de langsgevels van BAG-pand 0055100000253828: zuid
// 3,524, noord 3,527; de dakvlakken in de 3D BAG lopen evenwijdig), v naar het noorden, (u, v) = (0, 0) op de
// zuidwesthoek van het schip, RD 179948,69, 568025,33. De oorsprong ligt op de nokas halverwege de kerk op NAP +4,75:
// het maaiveld van het kerkhof rond de kerk (AHN dtm_05m: 4,6-4,9 langs de gevels, 4,7-4,8 voor toren en sluiting).
const slug='laurentiuskerk-raerd',B=-.3,deg=3.5238,rad=deg*Math.PI/180;
const SW=[179948.69,568025.33],L=26.5,W=9.91,HW=W/2,UM=14;
const axis=[+Math.cos(rad).toFixed(5),+Math.sin(rad).toFixed(5)];
const O=[+(SW[0]+UM*Math.cos(rad)-HW*Math.sin(rad)).toFixed(2),+(SW[1]+UM*Math.sin(rad)+HW*Math.cos(rad)).toFixed(2)];
const G0=4.75,nap=z=>z-G0;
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

// Plattegrond uit de BAG: schip 26,5 × 9,91 m, oostsluiting met schuine zijden van 4,42 m onder 45 graden en een
// oostwand van 3,61 m op u = 29,6 (BAG 29,57-29,63), symmetrisch om de as gelegd (BAG v = 3,13-3,18 en 6,72-6,98).
const plan=[[0,0],[L,0],[29.6,3.15],[29.6,6.76],[L,W],[0,W]];
// Dak uit de 3D BAG (LoD2.2), bevestigd in AHN dsm_05m: dakvoet in het gevelvlak op NAP +12,0 (3D BAG schip 11,87-11,97,
// sluiting 12,19-12,35), nok op NAP +18,55 (3D BAG 18,52-18,55, DSM 18,3-18,5) op de as: helling 1,32 (52,9 graden; 3D BAG
// 53,1, DSM 1,30-1,35 per m). De drie schilden van de sluiting komen samen in het eind van de nok op u = 25,5 (3D BAG
// 25,44-25,62), hellingen 57,3 tot 58 graden (3D BAG 56,2-56,9). Aan de westkant een topgevel: het DSM houdt de volle
// dakhoogte tot u = 0 naast de toren.
const EAVE=nap(12.0),RIDGE=nap(18.55),RIDGE_C=[25.5,HW];
const planes=[1,2,3,4,0].map(k=>planeFromWall(plan[k],plan[k+1],EAVE,RIDGE_C,RIDGE));
// Witte bakgoot rond schip en sluiting (foto's; DSM 11,8 op 0,5 m buiten de zuidgevel): een kraag van 45 graden van
// NAP +11,1 aan de muur naar 0,45 m overstek op 11,55, een goot tot 11,85, en het dak op de goot. Aan de westgevel geen goot.
const GB=nap(11.55),GT=nap(11.85),out=offsetPlan(plan,[.45,.45,.45,.45,.45,0]);
const body=trim(prism(plan,B,40),planes);
const cornice=union([hull([...ring3(plan,GB-.45),...ring3(out,GB)]),prism(out,GB,GT),trim(prism(out,GB,40),planes)]);
// Westgevel: topgevel met een witte afdekking 0,25 m boven de dakvlakken (foto's van de westkant), aan beide kanten van de toren.
const gable=trim(prism(rect(0,0,.4,W),B,40),[planes[3],planes[4]].map(([a,b,c])=>[a,b,c+.25]));
// Lisenen (foto's van de zuidgevel): op de hoeken en tussen de vier traveeën van 6,63 m, 0,7 m breed en 0,25 m diep, tot
// in de kraag van de goot; op de vier hoeken van de sluiting hoeklisenen.
const BAY=L/4,PB=GB-.1,lis=[];
const lisene=(u,side,w=.7)=>prism(rect(u-w/2,side<0?-.25:W,u+w/2,side<0?0:W+.25),B,PB);
for(let k=1;k<4;k++)lis.push(lisene(k*BAY,-1),lisene(k*BAY,1));
for(const side of [-1,1])lis.push(lisene(.35,side),lisene(L-.2,side,.4));
for(let k=1;k<=4;k++){const P=plan[k],A=plan[k-1],C=plan[(k+1)%6],t1=[P[0]-A[0],P[1]-A[1]],t2=[C[0]-P[0],C[1]-P[1]];
  const l1=Math.hypot(...t1),l2=Math.hypot(...t2),d1=[t1[0]/l1,t1[1]/l1],d2=[t2[0]/l2,t2[1]/l2],n1=[d1[1],-d1[0]],n2=[d2[1],-d2[0]];
  const pts=[[P[0]-d1[0]*.4,P[1]-d1[1]*.4],[P[0]-d1[0]*.4+n1[0]*.25,P[1]-d1[1]*.4+n1[1]*.25],[P[0]+n1[0]*.25,P[1]+n1[1]*.25],
    [P[0]+n2[0]*.25,P[1]+n2[1]*.25],[P[0]+d2[0]*.4+n2[0]*.25,P[1]+d2[1]*.4+n2[1]*.25],[P[0]+d2[0]*.4,P[1]+d2[1]*.4],[P[0]-(n1[0]+n2[0])*.3,P[1]-(n1[1]+n2[1])*.3]];
  lis.push(hull([...ring3(pts,B),...ring3(pts,PB)]))}

// Toren uit de BAG: 5,73 m breed (v = 1,9 tot 7,63), voorvlak 1,78 m voor de westgevel; achtervlak op u = 3,92 in het
// schip (DSM: kroonlijst van u = -2,0 tot 4,2 en van v = 1,4 tot 8,0, dus 0,35-0,45 m overstek). Ongeleed tot een witte
// fries met consoles en een kroonlijst: muur tot NAP +22,45, kraag van 45 graden van 22,05 naar 0,4 m overstek, goot tot
// NAP +22,85 (DSM 22,6-22,7 aan de randen).
const T0=[-1.78,1.9],T1=[3.92,7.63],TC=[(T0[0]+T1[0])/2,(T0[1]+T1[1])/2],TH=(T1[0]-T0[0])/2;
const sq=(h,z)=>ring3(rect(TC[0]-h,TC[1]-h,TC[0]+h,TC[1]+h),z);
const TW=nap(22.45),TCB=nap(22.05),TCT=nap(22.85);
// Ingesnoerde spits (foto's RCE 20184592 en 20184593, DSM): een vierkante voet van 5,5 m op de kroonlijst die via
// driehoekige vlakken overgaat in een achtkant met omgeschreven straal 2,5 m op NAP +23,8 (DSM 23,3-23,7 op 2,4-3,2 m van
// het hart), en een leien naald tot NAP +39,8 (DSM: 33,0 op 1,1 m, 29,8 op 1,5 m, 27,4 op 1,9 m van het hart, 39,2 op de
// middelste pixel; bol, kruis en windvaan niet).
const oct=(r,z)=>Array.from({length:8},(_,k)=>{const t=(k+.5)*Math.PI/4;return [TC[0]+r*Math.cos(t),TC[1]+r*Math.sin(t),z]});
const tower=union([
  prism(rect(T0[0],T0[1],T1[0],T1[1]),B,TW),
  hull([...sq(TH,TCB),...sq(TH+.4,TCB+.4)]),prism(rect(TC[0]-TH-.4,TC[1]-TH-.4,TC[0]+TH+.4,TC[1]+TH+.4),TCB+.4,TCT),
  hull([...sq(2.75,TCT-.05),...oct(2.5,nap(23.8))]),hull([...oct(2.5,nap(23.75)),[TC[0],TC[1],nap(39.8)]]),
]);

// Vensters en deuren als blinde nissen met een top van 45 graden (rondbogen benaderd). niche: breedte langs de gevel,
// diepte naar binnen vanaf 0,1 m buiten de gevel.
const niche=(x,y,w,z0,z1,n,depth=.4)=>{const r=w/2,p=[];for(const [a,b] of [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]])for(const d of [0,depth])p.push([a,d,b]);
  return hull(p).rotate([0,0,Math.atan2(n[0],-n[1])*180/Math.PI]).translate([x+n[0]*.1,y+n[1]*.1,0])};
// Wijzerplaat: achtkant met een top van 45 graden, middelpunt op hoogte zc.
const oculus=(x,y,dia,zc,n,depth=.3)=>{const r=dia/2,p=[];const q=Array.from({length:8},(_,k)=>{const t=(k+.5)*Math.PI/4;return [r*Math.cos(t),r*Math.sin(t)]}).filter(([,b])=>b<.9*r);
  q.push([0,r*Math.sin(3*Math.PI/8)+r*Math.cos(3*Math.PI/8)]);for(const [a,b] of q)for(const d of [0,depth])p.push([a,d,zc+b]);
  return hull(p).rotate([0,0,Math.atan2(n[0],-n[1])*180/Math.PI]).translate([x+n[0]*.1,y+n[1]*.1,0])};
const S_=[0,-1],N_=[0,1],W_=[-1,0],E_=[1,0],cuts=[],tcuts=[];
// Langsgevels (foto's van de zuidkant 2017-2023 en RCE 20184593, uit het noordoosten 2008): in elke travee een groot
// rondboogvenster van 1,4 m van NAP +7,0 tot 10,6, behalve de westelijke travee van de zuidgevel: daar de ingang van 1,4 m
// tot NAP +7,6 met een kleiner venster van 1,1 m erboven (NAP +8,2 tot 10,2). De noordgevel gelijk aan de zuidgevel
// zonder deur aangenomen.
for(let k=0;k<4;k++){const u=(k+.5)*BAY;
  cuts.push(niche(u,W,1.4,nap(7.0),nap(10.6),N_));
  if(k===0)cuts.push(niche(u,0,1.4,0,nap(7.6),S_),niche(u,0,1.1,nap(8.2),nap(10.2),S_));
  else cuts.push(niche(u,0,1.4,nap(7.0),nap(10.6),S_))}
// Sluiting (foto's uit het zuiden en noordoosten): per zijde een rondboogvenster van 1,8 m, NAP +7,3 tot 10,7.
for(let k=1;k<=3;k++){const a=plan[k],b=plan[k+1],m=[(a[0]+b[0])/2,(a[1]+b[1])/2],l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=[(b[1]-a[1])/l,-(b[0]-a[0])/l];
  cuts.push(niche(m[0],m[1],k===2?1.6:1.8,nap(7.3),nap(10.7),n))}
// Toren (RCE 20184592, foto's van de westkant 2025): deur van 1,3 m tot NAP +7,6 en een venster van 1,1 m op NAP +8,6-10,7
// in de westzijde; een wijzerplaat van 1,4 m op NAP +17,4 op west, zuid en noord (de oostzijde zit boven het dak, zonder
// klok); per zijde twee rondboogvormige galmgaten van 0,7 m op NAP +19,3-21,1, 1,0 m uit het midden.
const fx=T0[0],ex=T1[0],sy=T0[1],ny=T1[1];
tcuts.push(niche(fx,TC[1],1.3,0,nap(7.6),W_,.45),niche(fx,TC[1],1.1,nap(8.6),nap(10.7),W_,.35));
tcuts.push(oculus(fx,TC[1],1.4,nap(17.4),W_),oculus(TC[0],sy,1.4,nap(17.4),S_),oculus(TC[0],ny,1.4,nap(17.4),N_));
for(const d of [-1,1])tcuts.push(niche(fx,TC[1]+d,.7,nap(19.3),nap(21.1),W_,.35),niche(ex,TC[1]+d,.7,nap(19.3),nap(21.1),E_,.35),niche(TC[0]+d,sy,.7,nap(19.3),nap(21.1),S_,.35),niche(TC[0]+d,ny,.7,nap(19.3),nap(21.1),N_,.35));
const church=union([body,cornice,gable,...lis]).subtract(union(cuts));
const solid=union([church,tower.subtract(union(tcuts))]).translate([-UM,-HW,0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,7-0,9 m buiten de gevels: langs beide langsgevels, voor de westgevel naast de toren en voor de sluiting.
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Laurentiuskerk Raerd',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:[[-11,-5.8],[-4,-5.8],[3,-5.8],[10,-5.8],[-11,5.8],[-4,5.8],[3,5.8],[10,5.8],[-14.8,-4.2],[-14.8,4.2],[-16.6,0],[16.4,0]],
  replacesBuildings:['NL.IMBAG.Pand.0055100000253828'],
  description:'Laurentiuskerk van Raerd (1814-1815): bakstenen zaalkerk met lisenen en rondboogvensters onder een leien zadeldak met witte bakgoot, een driezijdige oostsluiting met schilden, een topgevel aan de westkant en een ongelede toren met kroonlijst en ingesnoerde achtkante naaldspits; X langs de as naar het oosten, Y naar het noorden, oorsprong op de nokas halverwege de kerk op het maaiveld.',
  realWorld:{groundNapM:G0,eavesNapM:12.0,ridgeNapM:18.55,roofPitchDeg:52.9,naveM:[L,W],churchLengthM:31.38,towerM:[5.7,5.73],towerCorniceNapM:22.85,spireTopNapM:39.8,rijksmonument:32309},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/32309','https://nl.wikipedia.org/wiki/Laurentiuskerk_(Rauwerd)','https://commons.wikimedia.org/wiki/Category:Laurentiuskerk,_Raerd','https://commons.wikimedia.org/wiki/File:Exterieur_naar_het_noord-oosten_-_Rauwerd_-_20184592_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Exterieur_naar_het_noord-westen_-_Rauwerd_-_20184593_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:2022_Raerd,_Laurentiustsjerke.jpg','https://commons.wikimedia.org/wiki/File:2023_Raerd,_Laurentiustsjerke.jpg','https://commons.wikimedia.org/wiki/File:Laurentiustsjerke_fan_Raerd.jpg','https://commons.wikimedia.org/wiki/File:De_Laurentiuskerk_Rauwerd,_Friesland.jpg','https://www.openstreetmap.org/way/292971089','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0055100000253828','https://service.pdok.nl/rws/ahn/wcs/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
