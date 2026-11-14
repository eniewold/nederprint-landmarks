import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// De Veste in Hattem, Korte Kerkstraat 8: kerk van de Christelijke Gereformeerde Kerk sinds 1960, in de voormalige
// Heemstraschool uit 1860 (BAG-bouwjaar), na verbouw en uitbreiding in 1996 (Reliwiki; gedenksteen april 1996). Geen
// monumentstatus. Eén BAG-pand (0244100000006499): de lange schoolzaal met zadeldak langs de Korte Kerkstraat, een lagere
// zuidvleugel met zadeldak dwars daarop langs het Van Allerhof, en platte aanbouwen om het binnenhofje met de grote boom.
// Gebouwstelsel: u langs de nok naar het oosten (-10,74 graden in RD: noordgevel in de BAG -10,74 graden, de andere gevels
// -10,4 tot -11,2, de nokken in het AHN en de 3D BAG evenwijdig), v 90 graden linksom (noord); (u, v) = (0, 0) op de
// noordwesthoek van de zuidvleugel tegen de zuidgevel van de zaal, RD 201426,27 / 498674,47. De oorsprong van het model ligt
// midden in de zaal op (u, v) = (10,1, 3,36). Hoogtes in NAP. Het maaiveld loopt langs de Korte Kerkstraat af van NAP +4,9
// bij de westgevel naar +4,5 bij de oostburen; het hofje en het Van Allerhof liggen op +4,95 tot +5,4 (AHN dtm_05m). Het model
// staat op NAP +4,55; de voet loopt aan de zuidkant tot 0,9 m onder het maaiveld door.
const slug='de-veste-hattem',deg=-10.74,rad=deg*Math.PI/180,G0=4.55,B=G0-.3,U0=10.1,V0=3.36;
const C0=[201426.27,498674.47],ax=[Math.cos(rad),Math.sin(rad)],nx=[-ax[1],ax[0]];
const O=[+(C0[0]+U0*ax[0]+V0*nx[0]).toFixed(2),+(C0[1]+U0*ax[1]+V0*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// Dakvlak z = a u + b v + c; het prisma wordt boven elk vlak afgesneden.
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const unit=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};
const at=(poly,z)=>poly.map(([u,v])=>[u,v,z]);
const N=[0,1],W=[-1,0];
// Goot met een overstek: kraag van 45 graden onder de goot (0,3 m uit, 0,3 m hoog), daarboven dezelfde dakvlakken.
const eaves=(poly,over,z0,top,planes)=>trim(hull([...at(poly,z0-.85),...at(over,z0-.55),...at(over,top)]),planes);

// Schoolzaal (1860; BAG u = -0,7 tot 20,95, v = 0 tot 6,72, oostgevel iets scheef tegen de buren): zadeldak met de nok op
// v = 3,36 en NAP +13,4 (AHN 13,3-13,4, 3D BAG 13,36-13,46) en helling 1,06 (46,7 graden; 3D BAG 46,3 en 47,2), dus de goot
// op NAP +9,84 (3D BAG 9,6-10,0 op de rand van de overstek). Pannendak met een overstek van 0,3 m langs beide goten; de
// westgevel is een kale topgevel zonder overstek, de oostgevel staat als brandmuur tegen de lagere buren (nok NAP +12,6-12,9).
const HV=6.72,HR=HV/2,HK=1.06,HZ=13.4,HE=HZ-HK*HR,HW=-.7;
const eastU=v=>20.95-.104*v;
const hPoly=[[HW,0],[eastU(0),0],[eastU(HV),HV],[HW+.06,HV]];
const hOver=[[HW,-.3],[eastU(-.3),-.3],[eastU(HV+.3),HV+.3],[HW+.06,HV+.3]];
const hPlanes=[[0,HK,HZ-HK*HR],[0,-HK,HZ+HK*HR]];
const hall=union([trim(prism(hPoly,B,HZ+1),hPlanes),eaves(hPoly,hOver,HE,HZ+1,hPlanes)]);

// Zuidvleugel langs het Van Allerhof (BAG u = 0 tot 5,89, v = -10,72 tot de platte strook op v = -1,8): zadeldak dwars op
// de zaal met de nok op u = 2,8 en NAP +12,0 (AHN 11,9-12,0, 3D BAG 11,97) en helling 1,2 (50 graden; 3D BAG 49,0 en 49,9),
// goten op NAP +8,64 (west) en +8,28 (oost) met 0,3 m overstek; topgevels op het zuideinde en boven de platte strook.
const WU=5.89,WS=-10.72,WN=-1.8,WRu=2.8,WK=1.2,WZ=12.0;
const wPoly=rect(0,WS,WU,WN),WEw=WZ-WK*WRu,WEe=WZ-WK*(WU-WRu);
const wPlanes=[[WK,0,WZ-WK*WRu],[-WK,0,WZ+WK*WRu]];
// Elke goot een eigen kraag, want de goten liggen niet even hoog.
const wEave=(u0,u1,o0,o1,e,plane)=>trim(hull([...at(rect(u0,WS,u1,WN),e-.85),...at(rect(o0,WS,o1,WN),e-.55),...at(rect(o0,WS,o1,WN),e+.4)]),[plane]);
const wing=union([trim(prism(wPoly,B,WZ+1),wPlanes),wEave(0,.3,-.3,0,WEw,wPlanes[0]),wEave(WU-.3,WU,WU,WU+.3,WEe,wPlanes[1])]);

// Platte aanbouwen (1996) op NAP +8,1 (AHN 8,1, 3D BAG 7,95-8,22): de strook tussen zaal en zuidvleugel en langs het
// hofje, het stukje oostelijk van de vleugel en de oostvleugel tussen het hofje en de tuinen van de buren (BAG).
const flatPoly=[[0,.5],[0,WS],[WU,-10.70],[WU,-7.03],[7.81,-6.98],[7.74,-2.94],[16.14,-3.0],[16.05,-11.52],[16.41,-11.55],
  [16.32,-13.51],[17.28,-14.2],[20.95,-14.42],[20.97,-11.99],[21.76,-12.07],[20.98,-2.4],[20.9,.5]];
const flat=prism(flatPoly,B,8.1);

// Lisenen en hoekpijlers in de noordgevel (0,3 m reliëf tot onder de goot): een hoekpijler van 0,9 m op de noordwesthoek die
// ook 0,3 m voor de westgevel staat, twee lisenen van 0,8 m tussen de drie traveeën en een eindpijler tegen de oostburen
// (foto's Reliwiki 2011-2014).
const PT=HE-.6;
const piers=union([
  prism([[HW-.3,HV-.9],[HW+.9,HV-.9],[HW+.9,HV+.3],[HW-.3,HV+.3]],B,PT),
  ...[6.6,13.0].map(u=>prism(rect(u-.4,HV-.1,u+.4,HV+.3),B,PT)),
  prism([[19.45,HV-.1],[eastU(HV),HV-.1],[eastU(HV+.3),HV+.3],[19.45,HV+.3]],B,PT)]);

// Vensters en deuren als blinde nissen; het profiel (s, z in NAP) op het gevelvlak wordt aan de achterkant evenveel
// verlaagd als de nis diep is (niet onder de onderkant), zodat het plafond onder 45 graden de muur in loopt.
const round=(w,z0,z1)=>{const r=w/2,p=[[-r,z0],[r,z0]];for(let k=0;k<=6;k++){const t=k*Math.PI/6;p.push([r*Math.cos(t),z1-r+r*Math.sin(t)])}return p};
const box=(w,z0,z1)=>[[-w/2,z0],[w/2,z0],[w/2,z1],[-w/2,z1]];
const niche=([u,v],n,prof,depth=.35,front=.1)=>{const a=unit(n),t=[-a[1],a[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[front,front],[-depth,-depth]])p.push([u+s*t[0]+e*a[0],v+s*t[1]+e*a[1],Math.max(z+dz,B+.05)]);return hull(p)};
const cuts=[];
// Noordgevel, travee 1: de dubbele deur met bovenlicht (1,8 m, tot NAP +7,75) en een hoog rechthoekig venster van 0,9 m;
// traveeën 2 en 3: telkens twee rondboogvensters van 1,0 m (NAP +5,8 tot +8,3) met een penant van 0,5 m (foto's Reliwiki).
cuts.push(niche([2.0,HV],N,box(1.8,4.0,7.75),.4),niche([4.4,HV],N,box(.9,5.6,7.7)));
for(const c of [9.8,16.4])for(const s of [-.75,.75])cuts.push(niche([c+s,HV],N,round(1.0,5.8,8.3)));
// Westgevel: één rechthoekig venster van 0,8 m net noordelijk van het midden, vlak onder de goothoogte (NAP +8,1 tot +9,25).
cuts.push(niche([HW,3.9],W,box(.8,8.1,9.25)));

const solid=union([hall,wing,flat,piers]).subtract(union(cuts)).translate([-U0,-V0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,6-1,0 m buiten de gevels (modelcoördinaten): langs de noordgevel aan de Korte Kerkstraat, voor de
// westgevel, langs de zuidvleugel aan het Van Allerhof, voor de zuidgevel van de vleugel, in het hofje en ten zuiden van de
// oostvleugel.
const gp=[[-.5,7.6],[4,7.6],[10,7.6],[16,7.6],[19.8,7.6],[-1.6,1.5],[-1.6,5],[-.8,-3],[-.8,-8],[3,-11.5],[10,-4],[13,-8],[19,-15.1]]
  .map(([u,v])=>[+(u-U0).toFixed(2),+(v-V0).toFixed(2)]);
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'De Veste Hattem',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.0244100000006499'],
  description:'De Veste in Hattem, kerk van de Christelijke Gereformeerde Kerk in de voormalige Heemstraschool uit 1860: de lange zaal met pannen zadeldak en goten met overstek, hoekpijler en lisenen, de deur met bovenlicht, een rechthoekig venster en vier rondboogvensters als nissen in de noordgevel en een venster in de westgevel; de lagere zuidvleugel met zadeldak dwars daarop en de platte aanbouwen van 1996 rond het hofje; oorsprong midden in de zaal, x-as langs de nok naar het oosten.',
  realWorld:{groundNapM:G0,groundStreetWestNapM:4.9,groundCourtyardNapM:5.2,hallEavesNapM:+HE.toFixed(2),hallRidgeNapM:HZ,wingEavesNapM:[8.64,8.28],wingRidgeNapM:WZ,flatRoofNapM:8.1,hallM:[21.65,HV],wingM:[WU,WN-WS],built:'1860 (school), kerk sinds 1960, verbouwd en uitgebreid 1996'},
  sources:['https://reliwiki.nl/index.php/Hattem,_Korte_Kerkstraat_8_-_De_Veste','https://www.openstreetmap.org/way/271811417','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0244100000006499','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
