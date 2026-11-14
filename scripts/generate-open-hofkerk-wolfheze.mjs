import {union,hull,prism,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Open Hofkerk (voormalige gereformeerde kerk, later PKN) aan de Lawijckerhof 6 in Wolfheze (gemeente Renkum, Gelderland),
// in gebruik genomen in 1925, architect H. Gazenbeek (Oosterbeek); geen monument. Interbellumkerk op een kruisvormige
// plattegrond met vier gelijke, steile zadeldaken (54,7 graden) en vier topgevels met lage goten, een dakruiter met
// klokvormige voet en naaldspits op de kruising en een losse klokkentoren met leien piramidedak in de noordwesthoek. Na de
// sluiting (eind 2017) verbouwd tot vier woningen (Schipper Bosch, 2021-2024); daarbij zijn de lage aanbouw tegen de
// zuidgevel en dorpshuis De Burcht gesloopt en zijn de vier hoeken tussen de kruisarmen volgebouwd tot de rechthoek van het
// BAG-pand van 2024 (in het AHN4 van 2022 staan de hoeken nog open). Eén BAG-pand (0274100000000578).
// Gebouwstelsel: u langs de dwarsarm (14,3 graden in RD, de richting van de BAG-gevels en de nok van de dwarsarm in AHN en
// 3D BAG; oost-noordoost), v 90 graden linksom (noord-noordwest, de as van de hoofdarm met de ingang aan de noordkant).
// De oorsprong ligt op de kruising van de nokken, RD 182875,90 / 446042,02; het model staat in x = u, y = v.
// Hoogtes ten opzichte van het maaiveld op NAP +31,65 (AHN dtm_05m rondom +31,5 tot +31,9).
const slug='open-hofkerk-wolfheze',G0=31.65,B=-.35;
const A=14.3*Math.PI/180,ax=[Math.cos(A),Math.sin(A)];
const O=[182875.90,446042.02],axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// z <= a u + b v + c voor elk vlak [a, b, c].
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const unit=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};
const at=(poly,z)=>poly.map(([u,v])=>[u,v,z]);
const rect=(u0,v0,u1,v1)=>[[u0,v0],[u1,v0],[u1,v1],[u0,v1]];
const sq=(c,h,z)=>at(rect(c[0]-h,c[1]-h,c[0]+h,c[1]+h),z);
const box=(u0,v0,u1,v1,z0,z1)=>prism(rect(u0,v0,u1,v1),z0,z1);
// Veelhoek (tegen de klok in) met per zijde i (P[i] -> P[i+1]) een eigen verschuiving naar buiten.
const offset=(P,d)=>{const L=P.map((p,i)=>{const q=P[(i+1)%P.length],t=unit([q[0]-p[0],q[1]-p[1]]),n=[t[1],-t[0]];
  return {p:[p[0]+n[0]*d[i],p[1]+n[1]*d[i]],t}});
  return L.map((l,i)=>{const k=L[(i+L.length-1)%L.length],den=k.t[0]*l.t[1]-k.t[1]*l.t[0];
    const s=((l.p[0]-k.p[0])*l.t[1]-(l.p[1]-k.p[1])*l.t[0])/den;return [k.p[0]+k.t[0]*s,k.p[1]+k.t[1]*s]})};
// Overstek langs de goot E met een onderkant van 45 graden, afgesneden door de dakvlakken.
const eaves=(P,d,E,roofs)=>{const o=offset(P,d);return trim(hull([...at(P,E-.9),...at(o,E-.6),...at(o,E+12)]),roofs)};
const roofed=(poly,planes)=>trim(prism(poly,B,30),planes);

// Kruisarmen (BAG, 3D BAG, AHN): beide 10,76 m breed (W = 5,38 vanaf de nok). De hoofdarm loopt van de zuidgevel (v = -9,0)
// tot de ingangsgevel (v = 9,0), de dwarsarm van u = -7,73 tot 7,73 (de BAG-gevels van de dwarsarm staan 0,1 m buiten de
// latere hoekaanbouwen). Zadeldaken met helling 1,41 (54,7 graden; 3D BAG 1,40-1,41, AHN 1,36-1,42) en beide nokken op NAP
// +42,3 (AHN 42,1-42,3, 3D BAG 42,35); goot aan de gevel +34,7 (3D BAG 34,8), met 0,3 m overstek.
const W=5.38,K=1.41,R=42.3-G0,E=R-K*W,LV=9.0,LU=7.73;
const mainRoofs=[[K,0,R],[-K,0,R]],crossRoofs=[[0,K,R],[0,-K,R]];
const mainArm=union([roofed(rect(-W,-LV,W,LV),mainRoofs),eaves(rect(-W,-LV,W,LV),[0,.3,0,.3],E,mainRoofs)]);
const crossArm=union([roofed(rect(-LU,-W,LU,W),crossRoofs),eaves(rect(-LU,-W,LU,W),[.3,0,.3,0],E,crossRoofs)]);
// Hoekaanbouwen van de verbouwing tot woningen (BAG 2024: de rechthoek u = -7,6 tot 7,7, v = -9,0 tot 9,0; luchtfoto): plat
// tot 2,8 m, net onder de goten.
const CU=7.63,ZC=2.8;
const corners=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([su,sv])=>box(Math.min(su*(W-.1),su*CU),Math.min(sv*(W-.1),sv*LV),Math.max(su*(W-.1),su*CU),Math.max(sv*(W-.1),sv*LV),B,ZC));
// Ingang in de noordgevel: een omlijsting van 4,16 m breed en 0,24 m voor de gevel (BAG) tot 3,0 m, met daarboven een witte
// luifel van 5 m breed en 0,6 m diep met een onderkant van 45 graden (foto's).
const portal=box(-2.08,LV-.1,2.08,LV+.24,B,3.0);
const canopy=hull([...at(rect(-2.5,LV,2.5,LV+.01),2.4),...at(rect(-2.5,LV,2.5,LV+.6),3.15),...at(rect(-2.5,LV+.59,2.5,LV+.6),3.0)]);

// Dakruiter op de kruising (foto's; AHN tot 14,2 m boven het maaiveld, 3D BAG 12,4 naast de schacht): vierkante schacht van
// 1,2 m, een klokvormige voet met een onderkant van 45 graden en een vierzijdige naaldspits tot 15,0 m (geschat).
const C=[0,0];
const turret=union([prism(rect(-.6,-.6,.6,.6),R-1.2,12.0),hull([...sq(C,.6,11.95),...sq(C,1.0,12.35),...sq(C,.45,13.1)]),
  hull([...sq(C,.45,13.05),[0,0,15.0]])]);
// Klokkentoren in de noordwesthoek (AHN: leien dak tussen u = -8,8 en -6,3 en v = 6,7 en 9,1, tot 7,2 m gemeten, de rest
// valt weg op het steile leien vlak; foto's): vierkante voet van 1,8 m tot 3,3 m, een geknikte dakvoet van 2,4 m en een
// piramidedak tot 9,5 m (geschat uit de foto's).
const T=[-7.57,7.93];
const belfry=union([prism(rect(T[0]-.9,T[1]-.9,T[0]+.9,T[1]+.9),B,3.35),hull([...sq(T,.9,3.3),...sq(T,1.2,3.6)]),hull([...sq(T,1.2,3.58),[T[0],T[1],9.5]])]);

// Vensters en deuren als blinde nissen van 0,35 m; het profiel (s, z) op het gevelvlak wordt aan de achterkant evenveel
// verlaagd als de nis diep is (niet onder de voet), zodat het plafond onder 45 graden de muur in loopt.
const square=(w,z0,z1)=>{const r=w/2;return [[-r,z0],[r,z0],[r,z1],[-r,z1]]};
const niche=([u,v],deg,prof,depth=.35,front=.1)=>{const a=deg*Math.PI/180,n=[Math.cos(a),Math.sin(a)],t=[-n[1],n[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[front,front],[-depth,-depth]])p.push([u+s*t[0]+e*n[0],v+s*t[1]+e*n[1],Math.max(z+dz,B+.05)]);return hull(p)};
const cuts=[];
// Elke topgevel: de groep hoge vensters (foto's 1961-2018: een middenvenster tot 8,7 m tussen twee lagere zijvensters,
// samen 2 m breed) en links en rechts drie smalle lage vensters (als één nis van 1,4 m).
const gable=(c,deg,low=true)=>{const a=deg*Math.PI/180,t=[-Math.sin(a),Math.cos(a)];
  cuts.push(niche(c,deg,square(2.0,3.9,7.3)),niche(c,deg,square(.7,3.9,8.7)));
  if(low)for(const s of [-3.4,3.4])cuts.push(niche([c[0]+s*t[0],c[1]+s*t[1]],deg,square(1.4,.9,2.3)))};
gable([LU,0],0);gable([-LU,0],180);gable([0,-LV],-90);
// Ingangsgevel: deur onder de luifel en de lage vensters naast de omlijsting.
gable([0,LV],90,false);
cuts.push(niche([0,LV+.24],90,square(1.8,0,2.3),.45));
for(const s of [-3.6,3.6])cuts.push(niche([s,LV],90,square(1.4,.9,2.3)));
// De galmgaten van de dakruiter (circa 0,5 m) zijn weggelaten: als nis zou de schacht van 1,2 m te dun worden om te dragen.

const solid=union([mainArm,crossArm,...corners,portal,canopy,turret,belfry]).subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,8-0,9 m buiten de gevels: voor de ingangsgevel, langs de oost- en westgevel, en voor de zuidgevel naast
// de bergingen van 2024 (u = -2,1 tot 2,1, v vanaf -9,0).
const gp=[[-3.5,9.85],[3.5,9.85],[6.6,9.85],[8.55,-3],[8.55,3],[8.5,7.5],[8.5,-7.5],[-8.55,-3],[-8.55,3],[-8.5,-7.5],[-4,-9.85],[4,-9.85],[6.6,-9.85]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Open Hofkerk Wolfheze',origin:O,xAxis:axis,groundOffsetMetres:-.5,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.0274100000000578'],
  description:'Voormalige gereformeerde Open Hofkerk (1925, H. Gazenbeek) aan de Lawijckerhof in Wolfheze, sinds 2024 vier woningen: kruiskerk met vier gelijke steile zadeldaken en topgevels met lage goten, een dakruiter met klokvormige voet en naaldspits op de kruising, de losse klokkentoren met piramidedak in de noordwesthoek, de platte hoekaanbouwen van de verbouwing en de ingang met omlijsting en luifel in de noordgevel; vensters als blinde nissen; oorsprong op de kruising van de nokken, x-as langs de dwarsarm (14,3 graden in RD, oost-noordoost), +y naar de ingang (noord-noordwest).',
  realWorld:{groundNapM:G0,baseNapM:+(G0+B).toFixed(2),ridgeNapM:42.3,eavesNapM:+(G0+E).toFixed(2),roofSlopeDeg:54.7,armWidthM:2*W,mainArmLengthM:2*LV,crossArmLengthM:2*LU,cornerAnnexTopNapM:+(G0+ZC).toFixed(2),turretSpireTopNapM:+(G0+15).toFixed(2),belfryTopNapM:+(G0+9.5).toFixed(2),built:'1925; verbouwd tot woningen 2021-2024'},
  sources:['https://reliwiki.nl/index.php/Wolfheze,_Lawijckerhof_6_-_Open_Hof_(Burchtkerk)_(1925_-_2017)','https://www.ruimtelijkeplannen.nl/documents/NL.IMRO.0274.bp0203wh-va02/b_NL.IMRO.0274.bp0203wh-va02_tb7.pdf','https://www.openstreetmap.org/way/297590645','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0274100000000578','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
