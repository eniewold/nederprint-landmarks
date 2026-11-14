import {union,hull,prism,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Martinuskerk (hervormde kerk), Kerkstraat 15 in Rijswijk (gemeente Buren, Gelderland); rijksmonument 28322.
// Gelders-Nederrijns gotische pseudobasiliek uit de 16e eeuw: schip met twee zijbeuken onder één groot zadeldak, een hoger en
// smaller koor met driezijdige sluiting, aan de zuidkant een dwarsarm met een eigen topgevel, en een gepleisterde westtoren met
// een 14e-eeuwse onderbouw, een kroonlijst, wijzerplaatkapelletjes en een achtkante leien naaldspits op een vierkante voet.
// Kerk en toren zijn samen één BAG-pand (0214100000013222).
// Gebouwstelsel: u langs de zijgevels (7,3 graden in RD, de richting van de BAG-langsgevels en van de nok in AHN en 3D BAG),
// van west naar oost; v 90 graden linksom (naar het noorden). De punt RD 152831,5 / 441108,0 ligt op u = 0, v = 0; de westgevel
// van de toren ligt op u = 0,6. De oorsprong ligt op de nok van het schip bij u = 16, v = 2,25.
// Hoogtes in NAP; het maaiveld (AHN dtm_05m) ligt op +5,05 voor de toren, +5,2 tot +5,45 aan de zuid- en oostkant en +5,65 tot
// +5,8 aan de noordkant (kerkhof); de modelnul ligt op +5,25.
const slug='martinuskerk-rijswijk-gld',G0=5.25,B=G0-.3,UO=16,VO=2.25;
const C0=[152831.5,441108.0],A=7.3*Math.PI/180,ax=[Math.cos(A),Math.sin(A)],nx=[-ax[1],ax[0]];
const O=[+(C0[0]+UO*ax[0]+VO*nx[0]).toFixed(2),+(C0[1]+UO*ax[1]+VO*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// z <= a u + b v + c voor elk vlak [a, b, c]; trimUp houdt juist wat erboven ligt.
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const trimUp=(s,[a,b,c])=>{const n=Math.hypot(a,b,1);return s.trimByPlane([-a/n,-b/n,1/n],c/n)};
const unit=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};
const at=(poly,z)=>poly.map(([u,v])=>[u,v,z]);
const rect=(u0,v0,u1,v1)=>[[u0,v0],[u1,v0],[u1,v1],[u0,v1]];
const sq=(c,h,z)=>at(rect(c[0]-h,c[1]-h,c[0]+h,c[1]+h),z);
// Veelhoek (tegen de klok in) met per zijde i (P[i] -> P[i+1]) een eigen verschuiving naar buiten.
const offset=(P,d)=>{const L=P.map((p,i)=>{const q=P[(i+1)%P.length],t=unit([q[0]-p[0],q[1]-p[1]]),n=[t[1],-t[0]];
  return {p:[p[0]+n[0]*d[i],p[1]+n[1]*d[i]],t}});
  return L.map((l,i)=>{const k=L[(i+L.length-1)%L.length],den=k.t[0]*l.t[1]-k.t[1]*l.t[0];
    const s=((l.p[0]-k.p[0])*l.t[1]-(l.p[1]-k.p[1])*l.t[0])/den;return [k.p[0]+k.t[0]*s,k.p[1]+k.t[1]*s]})};
// Overstek van d m langs de zijden met d > 0, onderkant onder 45 graden van E - 0,9 aan de muur naar E - 0,9 + d.
const eavesOf=(P,d,E,roofs)=>trim(hull([...at(P,E-.9),...at(offset(P,d),E-.9+Math.max(...d)),...at(offset(P,d),E+8)]),roofs);

// Schip met zijbeuken (BAG): westgevel op u = 5,6, oostgevel van de zijbeuken op u = 22,0, noordgevel op v = 10,35 en
// zuidgevel op v = -5,9 (16,25 m breed). Eén zadeldak over de drie beuken: helling 1,225 (50,8 graden; 3D BAG 1,19 noord en 1,26
// zuid, AHN 1,2 en 1,28) tot de nok op NAP +21,6 (3D BAG 21,63, AHN 21,3-21,6) op v = 2,25; de goot ligt daarmee op +11,65
// (AHN 11,9-12,5 op de overstek). Overstek 0,3 m langs beide zijgevels.
const NU0=5.6,NU1=22.0,NN=10.35,NS=-5.9,RN=21.6,KN=1.225,VR=2.25,EN=RN-KN*(NN-VR);
const naveRoofs=[[0,KN,RN-KN*VR],[0,-KN,RN+KN*VR]];
const nP=rect(NU0,NS,NU1,NN);
const nave=trim(prism(nP,B,40),naveRoofs);
const naveEaves=eavesOf(nP,[.3,0,.3,0],EN,naveRoofs);
// Topgevel van de westgevel: 0,3 m boven het dak, 0,5 m dik (foto's 2008-2019).
const westCoping=trim(prism(rect(NU0-.05,NS,NU0+.5,NN),B,40),naveRoofs.map(([a,b,c])=>[a,b,c+.3]));

// Koor (BAG): rechte muren van u = 21,8 tot 29,5 op v = -2,0 en 6,75 (8,75 m breed, as op v = 2,375), dan een driezijdige
// sluiting met een oostzijde van 3,43 m op u = 32,35 (BAG 32,3-32,5). Het koordak ligt hoger dan het schip: nok op NAP +22,3
// (AHN 22,1-22,4 tegen 21,3-21,6 boven het schip), helling 1,42 (54,8 graden; AHN 1,36-1,49), goot op +16,1 (AHN 15,5-16,3 op
// de overstek). De drie schilden van de sluiting komen samen in één top op de nok bij u = 30,0 (AHN, 3D BAG 29,7).
const CU0=21.8,CS=29.5,CE=32.35,CN=6.75,CSo=-2.0,CV=(CN+CSo)/2,CH=(CN-CSo)/2,CW=1.715,RC=22.3,KC=1.42,EC=RC-KC*CH,UA=30.0;
const cP=[[CU0,CSo],[CS,CSo],[CE,CV-CW],[CE,CV+CW],[CS,CN],[CU0,CN]];
const choirMain=[[0,KC,RC-KC*CV],[0,-KC,RC+KC*CV]],apse=[];
for(const i of [1,2,3]){const p=cP[i],q=cP[i+1],t=unit([q[0]-p[0],q[1]-p[1]]),n=[t[1],-t[0]];
  const d=(p[0]-UA)*n[0]+(p[1]-CV)*n[1],s=(RC-EC)/d;apse.push([-s*n[0],-s*n[1],RC+s*(UA*n[0]+CV*n[1])])}
const choirRoofs=[...choirMain,...apse];
const choir=trim(prism(cP,B,40),choirRoofs);
const choirEaves=eavesOf(cP,[.3,.3,.3,.3,.3,0],EC,choirRoofs);
// Westgevel van het koor boven het schipdak met een rollaag van 0,3 m en een schoorsteen van 0,9 m op de top (foto's 2008-2019).
const choirCoping=trim(prism(rect(CU0-.05,CSo,CU0+.45,CN),B,40),choirMain.map(([a,b,c])=>[a,b,c+.3]));
const chimney=prism(rect(CU0,CV-.45,CU0+.9,CV+.45),RC-2,RC+1.1);

// Dwarsarm aan de zuidkant (BAG): u = 21,73 tot 26,5, van de zuidgevel op v = -7,83 tot het koor; zadeldak met de nok haaks op
// de as op u = 24,1 en NAP +15,65 (3D BAG 15,67, AHN 15,4-15,7), helling 1,42 (3D BAG 1,40 en 1,44), goot op +12,3.
// Topgevel naar het zuiden met een rollaag van 0,3 m; overstek 0,3 m langs de zijmuren.
const TU0=21.73,TU1=26.5,TS=-7.83,TN=CSo+.3,TR=15.65,KT=1.42,TUR=24.1,ET=TR-KT*(TU1-TUR);
const tRoofs=[[KT,0,TR-KT*TUR],[-KT,0,TR+KT*TUR]];
const tP=rect(TU0,TS,TU1,TN);
const transept=trim(prism(tP,B,40),tRoofs);
const tEaves=eavesOf(tP,[0,.3,0,.3],ET,tRoofs);
const tCoping=trim(prism(rect(TU0,TS-.05,TU1,TS+.45),B,40),tRoofs.map(([a,b,c])=>[a,b,c+.3]));

// Toren (BAG u = 0,6 tot 5,6, v = -0,1 tot 4,9): gepleisterde schacht van 5,0 m tot NAP +24,5 (3D BAG 24,4-24,6; foto's: 19,4 m
// boven het maaiveld), kroonlijst als kraag van 45 graden naar een overstek van 0,25 m op +24,75. Daarop een vierkante voet van
// 4,0 m die in 2 m overgaat in een achtkant van 3,1 m over de vlakken op +26,75, en de achtkante naald tot +36,6 (foto 2009:
// 12,1 m boven de kroonlijst; AHN: breedte 3,0 op +27, 2,1 op +30, 1,6 op +32, hoogste cel +38,8 met bol en kruis).
// Op elke zijde van de voet een wijzerplaatkapelletje van 1,3 m met een zadeldakje; op de hoeken vier pinakels van 0,9 m.
const TC=[3.1,2.4],TH=2.5,ZT=24.5,ZK=24.75,ZK2=24.95,SB=2.0,ZO=26.75,RO=1.55,ZA=36.6;
const oct=(r,z)=>Array.from({length:8},(_,k)=>{const a=k*Math.PI/4+Math.PI/8,f=r/Math.cos(Math.PI/8);return [TC[0]+f*Math.cos(a),TC[1]+f*Math.sin(a),z]});
const towerParts=[prism(rect(TC[0]-TH,TC[1]-TH,TC[0]+TH,TC[1]+TH),B,ZT),hull([...sq(TC,TH,ZT-.05),...sq(TC,TH+.25,ZK),...sq(TC,TH+.25,ZK2)]),
  hull([...sq(TC,SB,ZK2-.02),...oct(RO,ZO)]),hull([...oct(RO,ZO-.02),[TC[0],TC[1],ZA]])];
for(const [du,dv] of [[1,0],[-1,0],[0,1],[0,-1]]){const t=[-dv,du],c=(s,e,z)=>[TC[0]+du*e+t[0]*s,TC[1]+dv*e+t[1]*s,z],g=[];
  for(const s of [-.65,.65])for(const e of [2.2,.6])g.push(c(s,e,ZK2-.02),c(s,e,ZK2+1.45));
  for(const e of [2.2,.6])g.push(c(0,e,ZK2+2.1));
  towerParts.push(hull(g))}
for(const su of [-1,1])for(const sv of [-1,1]){const cu=TC[0]+su*(TH-.5),cv=TC[1]+sv*(TH-.5);
  towerParts.push(prism(rect(cu-.45,cv-.45,cu+.45,cv+.45),ZK2-.02,ZK2+.8),hull([...at(rect(cu-.45,cv-.45,cu+.45,cv+.45),ZK2+.78),[cu,cv,ZK2+1.35]]))}
const tower=union(towerParts);

// Steunberen (BAG en foto's): 0,75 m breed en 1,15 m diep aan de voet, een versnijding van 45 graden op 2,5 m boven het maaiveld
// naar 0,8 m, en een schuine afdekking van 45 graden die tegen de muur eindigt (zijbeuken op +10,0 aan de buitenkant, AHN 10,6-11,0
// tegen de muur; koor op +13,6, AHN 13,3-13,7). Langs de zijbeuken op u = 9,8, 13,8 en 17,65 (noord) en 10,12, 14,15 en 18,1
// (zuid); schuin op de buitenhoeken van de zijbeuken en de dwarsarm; op het koor één op de noordmuur (u = 24,95) en schuin op
// de vier hoeken van de sluiting.
const buttress=([u,v],deg,ZTop,w=.75)=>{const a=deg*Math.PI/180,n=[Math.cos(a),Math.sin(a)],t=[-n[1],n[0]];
  const pt=(e,s,z)=>[u+e*n[0]+s*t[0],v+e*n[1]+s*t[1],z],Z0=G0+2.5,D1=1.15,D2=.8,p1=[],p2=[];
  for(const s of [-w/2,w/2]){p1.push(pt(-.6,s,B),pt(D1,s,B),pt(D1,s,Z0),pt(D2,s,Z0+D1-D2),pt(-.6,s,Z0+D1-D2));
    p2.push(pt(-.6,s,Z0),pt(D2,s,Z0),pt(D2,s,ZTop),pt(-.6,s,ZTop+D2+.6))}
  return union([hull(p1),hull(p2)])};
const normalDeg=(P,i)=>{const p=P[i],q=P[(i+1)%P.length],t=unit([q[0]-p[0],q[1]-p[1]]);return Math.atan2(-t[0],t[1])*180/Math.PI};
const ZBN=10.0,ZBC=13.6;
const buttresses=[...[9.8,13.8,17.65].map(u=>buttress([u,NN],90,ZBN)),...[10.12,14.15,18.1].map(u=>buttress([u,NS],-90,ZBN)),
  buttress([NU0,NN],135,ZBN),buttress([NU0,NS],-135,ZBN),buttress([NU1,NN],45,ZBN),
  buttress([TU0,TS],-135,ZBN),buttress([TU1,TS],-45,ZBN),buttress([24.95,CN],90,ZBC)];
for(const i of [1,2,3,4]){let a=normalDeg(cP,i-1),b=normalDeg(cP,i);if(b-a>180)b-=360;if(a-b>180)a-=360;buttresses.push(buttress(cP[i],(a+b)/2,ZBC))}

// Vensters, deuren en nissen als blinde nissen van 0,35 m; het profiel (s, z in NAP) op het gevelvlak loopt aan de achterkant
// evenveel lager door als de nis diep is, zodat het plafond onder 45 graden de muur in loopt. Maten uit de foto's (RCE en
// 2008-2019), geschaald op de torenbreedte, de goten en het maaiveld.
const pointed=(w,z0,z1)=>{const r=w/2;return [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]]};
const niche=([u,v],deg,prof,depth=.35,front=.1)=>{const a=deg*Math.PI/180,n=[Math.cos(a),Math.sin(a)],t=[-n[1],n[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[front,front],[-depth,-depth]])p.push([u+s*t[0]+e*n[0],v+s*t[1]+e*n[1],Math.max(z+dz,B+.05)]);return hull(p)};
const cuts=[];
// Zijbeuken: een groot spitsboogvenster in elke travee, 2,2 m breed van +6,8 tot +10,5.
const WA=pointed(2.2,6.8,10.5);
for(const u of [7.6,11.8,15.72,19.85])cuts.push(niche([u,NN],90,WA));
for(const u of [7.9,12.13,16.12,19.65])cuts.push(niche([u,NS],-90,WA));
// Westgevel van de zijbeuken: twee spitsboogdeuren van 1,8 m tot +9,0 naast de toren.
for(const v of [-3.0,7.6])cuts.push(niche([NU0,v],180,pointed(1.8,B+.3,9.0),.4));
// Dwarsarm: een spitsboogvenster van 1,8 m in de zuidgevel.
cuts.push(niche([TUR,TS],-90,pointed(1.8,6.6,11.8)));
// Koor: spitsboognissen van 2,0 m in de noord- en zuidmuur, 1,6 m in de drie zijden van de sluiting, van +7,5 tot +14,8.
cuts.push(niche([27.3,CN],90,pointed(2.0,7.5,14.8)),niche([27.9,CSo],-90,pointed(2.0,7.5,14.8)));
for(const i of [1,2,3]){const p=cP[i],q=cP[i+1];cuts.push(niche([(p[0]+q[0])/2,(p[1]+q[1])/2],normalDeg(cP,i),pointed(1.6,7.5,14.8)))}
// Toren: een smal venster laag in de west-, zuid- en noordzijde (0,9 m, +6,9 tot +9,8), een klein venster in het midden
// (0,8 m, +16,9 tot +18,5) en het dubbele galmgat met omlijsting (2,0 m, +20,3 tot +22,6).
for(const [deg,c] of [[180,[TC[0]-TH,TC[1]]],[-90,[TC[0],TC[1]-TH]],[90,[TC[0],TC[1]+TH]]]){
  cuts.push(niche(c,deg,pointed(.9,6.9,9.8)),niche(c,deg,pointed(.8,16.9,18.5)),niche(c,deg,pointed(2.0,20.3,22.6),.3))}

const solid=union([nave,naveEaves,westCoping,choir,choirEaves,choirCoping,chimney,transept,tEaves,tCoping,tower,...buttresses])
  .subtract(union(cuts)).translate([-UO,-VO,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,8 m buiten de gevels (gebouwstelsel, omgerekend naar het model): vier langs elke zijbeuk tussen de
// steunberen, voor de dwarsarm, voor de oostzijde en de noordmuur van het koor, en voor de westgevels van de zijbeuken.
// Het lage grindplein voor de toren (+5,05) ligt er bewust buiten: daar zou het model 0,2 m te diep zakken.
const gp=[[7.6,NN+.8],[11.8,NN+.8],[15.72,NN+.8],[19.85,NN+.8],[7.9,NS-.8],[12.13,NS-.8],[16.12,NS-.8],[19.65,NS-.8],
  [TUR,TS-.8],[CE+.8,CV],[27.3,CN+.8],[NU0-.8,-3.0],[NU0-.8,7.6]].map(([u,v])=>[+(u-UO).toFixed(2),+(v-VO).toFixed(2)]);
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Martinuskerk Rijswijk (GLD)',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.0214100000013222'],
  description:'Martinuskerk (hervormde kerk) aan de Kerkstraat in Rijswijk (Buren), een Gelders-Nederrijns gotische pseudobasiliek: schip met zijbeuken onder één zadeldak met steunberen en spitsboogvensters, een hoger koor met driezijdige sluiting en schilden, een dwarsarm met topgevel aan de zuidkant, en een gepleisterde westtoren met kroonlijst, wijzerplaatkapelletjes, hoekpinakels en een achtkante naaldspits op een vierkante voet; vensters en deuren als blinde nissen; oorsprong op de nok van het schip bij u = 16, x-as langs de zijgevels (7,3 graden), +y naar het noorden.',
  realWorld:{groundNapM:G0,baseNapM:B,naveRidgeNapM:RN,naveEavesNapM:+EN.toFixed(2),naveRoofSlopeDeg:50.8,choirRidgeNapM:RC,choirEavesNapM:+EC.toFixed(2),choirRoofSlopeDeg:54.8,transeptRidgeNapM:TR,towerCorniceNapM:ZK,spireOctagonBaseNapM:ZO,spireTopNapM:ZA,naveAndAislesM:[NU1-NU0,NN-NS],choirM:[CE-CU0,CN-CSo],towerSideM:2*TH,built:'toren 14e eeuw (onderbouw), kerk 16e eeuw, verbouwd 1860 en 1870, gerestaureerd 1991-1993'},
  sources:['https://nl.wikipedia.org/wiki/Martinuskerk_(Rijswijk)','https://monumentenregister.cultureelerfgoed.nl/monumenten/28322','https://commons.wikimedia.org/wiki/Category:Martinuskerk_(Buren,_Gelderland)','https://www.wikidata.org/wiki/Q1976573','https://www.openstreetmap.org/way/276084757','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0214100000013222','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
