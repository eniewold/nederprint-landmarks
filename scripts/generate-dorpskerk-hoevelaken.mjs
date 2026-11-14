import {union,hull,prism,rect,circle,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Dorpskerk (Martinuskerk) in Hoevelaken, Westerdorpsstraat 67: hervormde kerk uit 1865 op de plaats van een middeleeuwse
// kerk, tot 1936 T-vormig; in 1936 kwam de zuidbeuk erbij. De bakstenen toren in het westen is 15e/16e-eeuws, kreeg in de
// 19e eeuw een neogotische bekleding (1873 boven de ingang) en na de oorlogsschade van 1944 in 1949 een nieuwe spits
// (rijksmonument 22198; de kerk is gemeentelijk monument). Schip en dwarsschip hebben hetzelfde steile zadeldak (58 graden)
// en kruisen elkaar met kilgoten; de noordarm eindigt in een topgevel met een groot rondboogvenster, de zuidarm in een
// topgevel boven een lage aanbouw met plat dak. De zuidbeuk heeft een eigen zadeldak evenwijdig aan het schip met een
// topgevel in het westen en een schild in het oosten. Ten oosten van het dwarsschip ligt een lage aanbouw tegen de
// pastorie. Portalen aan de noordkant van het schip en aan de westkant van de zuidbeuk. Toren met rondboogfries en
// borstwering, uurwerkgeveltjes op de vier zijden en een achtzijdige leien naaldspits (Reliwiki, Rijksmonumentenregister,
// Commons-foto's 2012 en 2023, RCE-foto's 20348491 en 20348493).
// Eén BAG-pand (0267100000006330, bouwjaar 1890 in de BAG) voor kerk, toren en aanbouwen; de pastorie in het oosten
// (0267100000004439) is een ander pand.
// Gebouwstelsel: u langs de nok naar het oosten (2,63 graden linksom van RD-oost: alle BAG-gevels en de AHN-nokken), v 90
// graden linksom (noord); (u, v) = (0, 0) op RD 159200,0 / 465122,0, in het schip 3 m ten zuiden van de nok; dat is ook de
// oorsprong van het model. Hoogtes in NAP. Maaiveld (AHN dtm_05m): NAP +3,9 tot +4,2 rondom; het model staat op NAP +4,05
// en de voet loopt door tot NAP +3,65.
const slug='dorpskerk-hoevelaken',deg=2.63,rad=deg*Math.PI/180,G0=4.05,B=3.65;
const O=[159200.0,465122.0],axis=[+Math.cos(rad).toFixed(5),+Math.sin(rad).toFixed(5)];
// Dakvlak z = a u + b v + c; het prisma wordt boven elk vlak afgesneden.
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const roofed=(poly,planes,top=30)=>trim(prism(poly,B,top),planes);
const unit=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};
const at=(poly,z)=>poly.map(([u,v])=>[u,v,z]);
const N=[0,1],S=[0,-1],E=[1,0],W=[-1,0];
// Zadeldak met de nok langs u (op v = rv) of langs v (op u = ru), helling k, nok op rz (+ d voor een gevelrand).
const ridgeU=(rv,rz,k,d=0)=>[[0,-k,rz+d+k*rv],[0,k,rz+d-k*rv]];
const ridgeV=(ru,rz,k,d=0)=>[[-k,0,rz+d+k*ru],[k,0,rz+d-k*ru]];

// Schip: BAG-noordgevel v = 6,85, oostgevel u = 17,37, westgevel u = -7,53 (noord van de toren) en -7,39 (zuid). Nok op v = 3,0
// en NAP +14,85, helling 1,58 aan beide kanten (AHN-vlakken over u -6 tot 17, 0,5 m-raster); goot noord NAP +8,77 (AHN 9,0 met de
// bakgoot). De zuidkant loopt tot de kilgoot met de zuidbeuk op v = -0,72 (NAP +8,97).
const NU0=-7.53,NU1=17.37,NV1=6.85,RV=3.0,RZ=14.85,K=1.58;
const nave=roofed([[-7.39,-0.9],[NU1,-0.9],[NU1,NV1],[NU0,NV1],[NU0,3],[-7.39,3]],ridgeU(RV,RZ,K));
// Dwarsschip: BAG-noordarm u 4,78 tot 12,46 (as u = 8,62, even breed als het schip), noordgevel v = 11,93; zuidgevel op v = -5,7
// (AHN: nok tot v -5,5, daarachter het platte dak op NAP +7,1). Zelfde nok en helling als het schip; de kruising geeft vier kilgoten.
const TU0=4.78,TU1=12.46,TC=8.62,TVN=11.93,TVS=-5.7;
const transept=roofed(rect(TU0,TVS,TU1,TVN),ridgeV(TC,RZ,K));
// Zuidbeuk (1936): BAG u -7,36 tot 5,09, zuidgevel v = -7,25. Nok op v = -4,05 en NAP +14,3, helling 1,6 (AHN), goten NAP +9,18;
// topgevel in het westen, schild in het oosten met dezelfde helling tot de goot op u = 5,09 (AHN: 12,6 op u 3, 11,0 op u 4).
const AU0=-7.36,AU1=5.09,AV0=-7.25,AV=-4.05,AZ=14.3,KA=1.6,AE=AZ-KA*(AV-AV0);
const aisle=roofed(rect(AU0,AV0,AU1,-0.55),[...ridgeU(AV,AZ,KA),[-KA,0,AE+KA*AU1]]);
// Gevelranden: de topgevels steken 0,25 m boven het dak uit (foto's), 0,35 m dik.
const copings=union([
  roofed(rect(TU0,TVN-.35,TU1,TVN),ridgeV(TC,RZ,K,.25)),
  roofed(rect(TU0,TVS,TU1,TVS+.35),ridgeV(TC,RZ,K,.25)),
  roofed(rect(NU1-.35,-.72,NU1,NV1),ridgeU(RV,RZ,K,.25)),
  roofed(rect(AU0,AV0,AU0+.35,-.72),ridgeU(AV,AZ,KA,.25))]);

// Noordportaal (BAG u -1,9 tot 1,02, tot v = 9,71): zadeldak met de nok haaks op het schip, goten NAP +7,0, nok NAP +8,2 (AHN 8,1).
const porchN=roofed(rect(-1.9,6.5,1.02,9.71),ridgeV(-.44,8.2,1.2/1.46));
// Westportaal van de zuidbeuk (BAG u -9,13, v -5,07 tot -2,8): nok langs u, goten NAP +7,2, nok NAP +8,4 (AHN 8,6; foto 2023).
const porchW=roofed(rect(-9.13,-5.07,-7.1,-2.8),ridgeU(-3.935,8.4,1.2/1.135));
// Aanbouw ten zuiden van het dwarsschip met plat dak op NAP +7,1 (AHN, BAG u 5,09 tot 13,96, v -10,63), en de verbinding naar de
// aanbouw in het oosten (BAG u 12,32 tot 13,96, v -5,16 tot -3,64; AHN NAP +6,2 tot +6,9).
const annex=union([prism([[5.09,-10.63],[9.89,-10.63],[9.89,-10.33],[13.96,-10.33],[13.96,-5.5],[5.09,-5.5]],B,7.1),
  prism(rect(12.32,-5.6,13.96,-3.5),B,6.6)]);
// Aanbouw ten oosten van het dwarsschip tegen de pastorie (BAG u 12,32 tot 17,37, v -3,64): laag zadeldak met de nok haaks op het
// schip, goten NAP +9,0 en nok NAP +9,9 (AHN 9,0 tot 9,9).
const eastAnnex=roofed(rect(12.32,-3.64,NU1,-.6),ridgeV(14.85,9.9,.9/2.52));

// Toren: BAG-westgevel u = -11,97, noord- en zuidgevel v 5,74 en 0,77; oostgevel op u = -6,97 (AHN boven NAP +17: u tot -6,6,
// spitsas op u -9,4). Romp tot NAP +17,6, rondboogfries als kraag van 45 graden tot 0,25 m uit de gevel en borstwering tot NAP
// +18,6 (AHN-randen 18,4-19,0). Op elke zijde een uurwerkgeveltje van 1,5 m (tot NAP +19,4, top +20,2) dat tegen de spits staat.
// Achtzijdige leien naaldspits van 3,0 m op NAP +18,6 tot NAP +28,4 (AHN 27,9 in de hoogste cel, foto's). Leuning, haan en het
// dakvenstertje in de spits zijn weggelaten (dunner dan 0,9 m).
const XU0=-11.97,XU1=-6.97,XV0=0.77,XV1=5.74,XC=[(XU0+XU1)/2,(XV0+XV1)/2],XTOP=17.6,XPAR=18.6;
const sq=(e)=>rect(XU0-e,XV0-e,XU1+e,XV1+e);
const oct=(flat)=>circle(XC,flat/2/Math.cos(Math.PI/8),8,Math.PI/8);
const clockN=(s)=>{const v0=XC[1]+s*1.0,v1=s>0?XV1+.25:XV0-.25;return roofed(rect(XC[0]-.75,Math.min(v0,v1),XC[0]+.75,Math.max(v0,v1)),ridgeV(XC[0],20.2,.8/.75),21).trimByPlane([0,0,1],17.84)};
const clockE=(s)=>{const u0=XC[0]+s*1.0,u1=s>0?XU1+.25:XU0-.25;return roofed(rect(Math.min(u0,u1),XC[1]-.75,Math.max(u0,u1),XC[1]+.75),ridgeU(XC[1],20.2,.8/.75),21).trimByPlane([0,0,1],17.84)};
const tower=union([prism(sq(0),B,XTOP+.01),
  hull([...at(sq(0),XTOP),...at(sq(.25),XTOP+.25)]),prism(sq(.25),XTOP+.24,XPAR),
  clockN(1),clockN(-1),clockE(1),clockE(-1),
  hull([...at(oct(3.0),XPAR-.01),[XC[0],XC[1],28.4]])]);

// Steunberen (lisenen) langs de zuidgevel van de zuidbeuk, 0,7 m breed en 0,3 m diep, met een schuine kop onder de goot (foto 2012).
const pilasters=union([-5.0,0.8,4.6].map(u=>hull([...at(rect(u-.35,AV0-.3,u+.35,AV0+.05),B),...at(rect(u-.35,AV0-.3,u+.35,AV0+.05),8.5),...at(rect(u-.35,AV0-.01,u+.35,AV0+.05),8.8)])));

// Vensters en deuren als blinde nissen; het profiel (s, z in NAP) op het gevelvlak wordt aan de achterkant evenveel verlaagd als
// de nis diep is, zodat het plafond onder 45 graden de muur in loopt.
const lancet=(w,z0,z1)=>{const r=w/2;return [[-r,z0],[r,z0],[r,z1-1.25*r],[0,z1],[-r,z1-1.25*r]]};
const round=(w,z0,z1)=>{const r=w/2,p=[[-r,z0],[r,z0]];for(let k=0;k<=6;k++){const t=k*Math.PI/6;p.push([r*Math.cos(t),z1-r+r*Math.sin(t)])}return p};
const box=(w,z0,z1)=>[[-w/2,z0],[w/2,z0],[w/2,z1],[-w/2,z1]];
const niche=([u,v],n,prof,depth=.35,front=.1)=>{const a=unit(n),t=[-a[1],a[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[front,front],[-depth,-depth]])p.push([u+s*t[0]+e*a[0],v+s*t[1]+e*a[1],Math.max(z+dz,B+.05)]);return hull(p)};
const cuts=[];
// Toren: gekoppelde galmgaten (spitsboog, 0,8 m) op elke zijde, op de oostzijde boven het schipdak; een lancetvenster lager op
// de noord- en zuidzijde (RCE-foto en foto 2012); de toreningang (1873) als spitsboognis in de westgevel.
for(const [p,n] of [[[XC[0],XV1],N],[[XC[0],XV0],S],[[XU0,XC[1]],W],[[XU1,XC[1]],E]])for(const d of [-.6,.6]){
  const q=n[0]?[p[0],p[1]+d]:[p[0]+d,p[1]];cuts.push(niche(q,n,lancet(.8,n===E?15.0:14.0,16.6),.35,n===E?.05:.1))}
cuts.push(niche([XC[0],XV1],N,lancet(.7,9.4,11.4)),niche([XC[0],XV0],S,lancet(.7,9.4,11.4)),niche([XU0,XC[1]],W,lancet(1.3,G0,7.0),.45));
// Schip, noordgevel: twee spitsboogvensters naast het portaal (1,0 m, NAP +6,2 tot +8,3); in het portaal de rondboogdeur.
for(const u of [-2.6,3.5])cuts.push(niche([u,NV1],N,lancet(1.0,6.2,8.3)));
cuts.push(niche([-.44,9.71],N,round(1.2,G0,6.5),.45));
// Noordgevel van het dwarsschip: groot rondboogvenster met traceerwerk (1,7 m, NAP +6,8 tot +10,5); zuidgevel: een kleiner
// rondboogvenster boven het platte dak van de aanbouw.
cuts.push(niche([TC,TVN],N,round(1.7,6.8,10.5)),niche([TC,TVS],S,round(1.4,7.8,10.8)));
// Oostelijke aanbouw, noordgevel: twee deuren en een spitsboogvenster (RCE-foto met de pastorie).
cuts.push(niche([13.05,NV1],N,box(1.0,G0,6.3),.3),niche([16.0,NV1],N,box(1.0,G0,6.3),.3),niche([14.6,NV1],N,lancet(.9,5.9,7.6),.3));
// Zuidbeuk: twee grote rondboogvensters in de zuidgevel (1,35 m, NAP +5,7 tot +8,65), een lancetvenster in de westelijke topgevel
// boven het portaal, en de rondboogdeur in het westportaal.
for(const u of [-2.3,3.9])cuts.push(niche([u,AV0],S,round(1.35,5.7,8.65)));
cuts.push(niche([AU0,AV],W,lancet(.8,9.6,11.6)),niche([-9.13,-3.935],W,round(1.1,G0,6.5),.4));
// Platte aanbouw: drie vensters in de zuidgevel.
cuts.push(niche([6.8,-10.63],S,box(1.0,5.0,6.4),.3),niche([8.6,-10.63],S,box(1.0,5.0,6.4),.3),niche([11.9,-10.33],S,box(1.0,5.0,6.4),.3));

const solid=union([nave,transept,aisle,copings,porchN,porchW,annex,eastAnnex,tower,pilasters]).subtract(union(cuts)).translate([0,0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,6-0,9 m buiten de gevels (modelcoördinaten): langs de noordgevel en het noordportaal, voor de noordgevel van
// het dwarsschip, langs de zuidbeuk en de platte aanbouw, voor de toren en het westportaal.
const gp=[[-4.5,7.6],[3.0,7.6],[-0.4,10.4],[8.6,12.7],[15.0,7.6],[-4.0,-8.0],[2.0,-8.0],[9.0,-11.3],[14.7,-8.0],[-12.7,3.2],[-9.9,-4.0],[-8.1,-6.5]];
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Dorpskerk Hoevelaken',origin:O,xAxis:axis,groundOffsetMetres:-.4,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.0267100000006330'],
  description:'Hervormde Dorpskerk (Martinuskerk) aan de Westerdorpsstraat in Hoevelaken: kerk uit 1865 met schip en dwarsschip onder steile zadeldaken met kilgoten, zuidbeuk uit 1936 met topgevel en schild, noord- en westportaal, lage aanbouwen in het zuiden en oosten, en de middeleeuwse westtoren met rondboogfries, uurwerkgeveltjes en achtzijdige naaldspits (1949); vensters als nissen; oorsprong in het schip, x-as langs de nok naar het oosten.',
  realWorld:{groundNapM:G0,baseNapM:B,naveRidgeNapM:RZ,naveEavesNapM:8.77,aisleRidgeNapM:AZ,aisleEavesNapM:+AE.toFixed(2),towerParapetNapM:XPAR,spireTopNapM:28.4,roofSlopeDeg:57.7,naveM:[24.9,7.57],transeptM:[7.68,17.63],towerM:[5.0,4.97],built:1865},
  sources:['https://reliwiki.nl/index.php/Hoevelaken,_Westerdorpsstraat_67_-_Dorpskerk','https://monumentenregister.cultureelerfgoed.nl/monumenten/22198','https://www.openstreetmap.org/way/266108072','https://commons.wikimedia.org/wiki/File:Hoevelaken_-_NH_Kerk_RM22198.JPG','https://commons.wikimedia.org/wiki/File:Toren_Hoevelaken_2023.jpg','https://commons.wikimedia.org/wiki/File:Overzicht_vanaf_de_weg_-_Hoevelaken_-_20348491_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Overzicht_vanaf_de_weg_met_pastorie_-_Hoevelaken_-_20348493_-_RCE.jpg','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0267100000006330','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
