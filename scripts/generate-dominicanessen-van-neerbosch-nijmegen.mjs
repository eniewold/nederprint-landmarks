import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Dominicanessen van Neerbosch in Nijmegen, Dennenstraat 97: het voormalige moederhuis (klooster Rosastichting) van de
// congregatie, nu kantoor; gemeentelijk monument, BAG-bouwjaar 1912. Wat overblijft is het middendeel van de vroegere lange
// kloostervleugel (foto's Van der Grinten 1971-1972; de zijvleugels zijn gesloopt): een vrijstaand blok van twee bouwlagen
// en zeven traveeën onder een pannen schilddak met twee schoorstenen op de nok, een witte kroonlijst rondom, hoeklisenen,
// een licht uitspringende middenrisaliet met de voordeur en een stoep, en daarboven een dakkapel met een segmentboog-
// fronton. Achter het midden een lagere vleugel met zadeldak en topgevel, op de zuidoostkant een aanbouw van één laag met
// een schilddak; aan de achterkant een dakkapel met plat dak.
// Gebouwstelsel: u langs de nok van noordwest naar zuidoost (-54,6 graden in RD, 3D BAG-nok), v 90 graden linksom (naar de
// voorgevel aan de Dennenstraat, noordoost); (0, 0) op het midden van de nok, RD 184968,37 / 427356,51. Hoogtes ten
// opzichte van het maaiveld NAP +10,45 (AHN dtm_05m: straat +10,6, achterkant +10,3).
const slug='dominicanessen-van-neerbosch-nijmegen',G0=10.45,B=-.3;
const O=[184968.37,427356.51],axis=[.57897,-.81535];
const z=(nap)=>+(nap-G0).toFixed(3);
// Dakvlak z = a u + b v + c; trim snijdt alles erboven weg.
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Bouwdeel met muren tot zw, een schuine kraag (45 graden) naar de goot op zw + over en een dak met de gegeven vlakken.
const block=([u0,v0,u1,v1],zw,over,planes)=>union([prism(rect(u0,v0,u1,v1),B,zw),
  hull([...rect(u0,v0,u1,v1).map(([u,v])=>[u,v,zw]),...rect(u0-over,v0-over,u1+over,v1+over).map(([u,v])=>[u,v,zw+over])]),
  trim(prism(rect(u0-over,v0-over,u1+over,v1+over),zw+over-.01,40),planes)]);
// Blinde nis: rechthoekig profiel (s, z) op het gevelvlak; de achterkant zakt evenveel als de nis diep is (plafond 45 graden).
const niche=([u,v],[nu,nv],w,z0,z1,depth=.35,front=.15)=>{const t=[-nv,nu],p=[];
  for(const [s,zz] of [[-w/2,z0],[w/2,z0],[w/2,z1],[-w/2,z1]])for(const [e,dz] of [[front,front],[-depth,-depth]])p.push([u+s*t[0]+e*nu,v+s*t[1]+e*nv,zz+dz]);return hull(p)};
const N=[0,1],S=[0,-1],E=[1,0],W=[-1,0];

// ---------------- Hoofdblok ----------------
// Muren u = -10,85 tot 10,85 (BAG), v = -5,4 tot 5,4 (gootranden in het AHN op v = ±5,75 min de kraag); kroonlijst als kraag
// van NAP +19,2 naar de goot op +19,55, boeiboord tot +20,2. Schilddak: nok NAP +25,64 van u = -7,1 tot 7,1 (3D BAG),
// langsvlakken helling 0,946 (43 graden, 3D BAG 0,94-0,95), schilden helling 1,327 (53 graden) tot de goot op u = ±11,2.
const MU=10.85,MV=5.4,RZ=z(25.64),EZ=z(20.2),KS=1.327,KL=.946;
const mainRoof=[[0,-KL,RZ],[0,KL,RZ],[-KS,0,RZ+KS*7.1],[KS,0,RZ+KS*7.1]];
const main=block([-MU,-MV,MU,MV],z(19.2),.35,mainRoof);
const fascia=prism(rect(-MU-.35,-MV-.35,MU+.35,MV+.35),z(19.5),EZ);
// Hoeklisenen 1,0 m breed en 0,25 m uitspringend (foto's), tot de kroonlijst.
const lisenen=union([[-1,-1],[-1,1],[1,-1],[1,1]].flatMap(([a,b])=>{const u=a*MU,v=b*MV;
  return [prism(rect(Math.min(u,u-a*1.0),Math.min(v,v+b*.25),Math.max(u,u-a*1.0),Math.max(v,v+b*.25)),B,z(19.2)),
    prism(rect(Math.min(u,u+a*.25),Math.min(v,v-b*1.0),Math.max(u,u+a*.25),Math.max(v,v-b*1.0)),B,z(19.2))]}));
// Middenrisaliet u = -2,15 tot 2,15 (frontale foto 1972: 4,3 m), 0,3 m uitspringend; de kroonlijst springt mee uit.
const RU=2.15,RV=MV+.3;
const risalit=union([prism(rect(-RU,MV-.1,RU,RV),B,z(19.2)),
  hull([...rect(-RU,MV,RU,RV).map(([u,v])=>[u,v,z(19.2)]),...rect(-RU-.35,MV,RU+.35,RV+.35).map(([u,v])=>[u,v,z(19.55)])]),
  prism(rect(-RU-.35,MV,RU+.35,RV+.35),z(19.5),EZ)]);
// Stoep voor de voordeur: twee treden tot 0,7 m boven het maaiveld.
const stoep=union([prism(rect(-1.6,RV-.1,1.6,RV+1.5),B,.35),prism(rect(-1.6,RV-.1,1.6,RV+.75),B,.7)]);
// Voordakkapel op de risaliet: segmentboog van NAP +21,75 aan de zijkanten tot +22,45 in het midden (foto 1972: 1,5 en 2,35 m
// boven de goot; AHN +22,3 tot +22,7), 3,9 m breed, het boogdak loopt terug tot het dakvlak.
const arch=(w,zs,zt,n=10)=>{const h=w/2,s=zt-zs,R=(h*h+s*s)/(2*s),zc=zt-R,a0=Math.atan2(zs-zc,h),p=[];
  for(let k=0;k<=n;k++){const a=a0+(Math.PI-2*a0)*k/n;p.push([R*Math.cos(a),zc+R*Math.sin(a)])}return p};
const archProfile=[[-1.95,z(19.4)],[1.95,z(19.4)],...arch(3.9,z(21.75),z(22.45)).slice(0)];
const dormerFront=hull(archProfile.flatMap(([u,zz])=>[[u,2.6,zz],[u,RV+.05,zz]]));
// Achterdakkapel: plat dak op NAP +22,1 (AHN), u = -1,5 tot 1,8.
const dormerRear=prism(rect(-1.5,-MV-.35,1.8,-3.0),z(19.4),z(22.1));
// Schoorstenen op de nok bij de schilden (AHN NAP +27,2 op u = -6,5 en 6,75; foto's), 1,2 m in het vierkant met een kraag.
const chimney=(u)=>union([prism(rect(u-.6,-.6,u+.6,.6),RZ-1.5,z(26.95)),
  hull([...rect(u-.6,-.6,u+.6,.6).map(([a,b])=>[a,b,z(26.85)]),...rect(u-.75,-.75,u+.75,.75).map(([a,b])=>[a,b,z(27.0)])]),
  prism(rect(u-.75,-.75,u+.75,.75),z(26.99),z(27.2))]);

// ---------------- Achtervleugel ----------------
// u = -2,6 tot 2,95 (AHN-gootranden -2,75 en 3,1), tot v = -19,15 (BAG/AHN); zadeldak met de nok op u = 0,17 en NAP +19,25
// (AHN 19,0-19,2, 3D BAG 19,29), goot NAP +15,25, topgevel aan het eind.
const WU0=-2.6,WU1=2.95,WV=-19.15,WR=z(19.25),WC=.17,WK=(WR-z(15.25))/2.925;
const wing=block([WU0,WV,WU1,-5.0],z(15.1),.15,[[-WK,0,WR+WK*WC],[WK,0,WR-WK*WC]]);

// ---------------- Aanbouw zuidoost ----------------
// u = 10,85 tot 15,0, v = -4,45 tot 1,3 (BAG), één bouwlaag; schilddak met nok NAP +18,75 (AHN) en goot +15,9 (3D BAG),
// schild helling 1,1 aan de zuidoostkant; de nok loopt tegen de muur van het hoofdblok.
const AV=-1.575,AR=z(18.75);
const annex=block([MU-.2,-4.45,15.0,1.3],z(15.6),.3,[[0,-.9,AR+.9*AV],[0,.9,AR-.9*AV],[-1.1,0,z(15.9)+1.1*15.3]]);

// ---------------- Vensters (blinde nissen) ----------------
// Frontale foto 1972: vensters 1,3 m breed op u = ±3,4, ±6,0 en ±8,6; begane grond 1,3-4,1 m, verdieping 5,6-8,0 m boven
// het maaiveld; voordeur met bovenlicht 1,8 m breed tot 4,4 m. Achter-, zij- en vleugelgevels naar hetzelfde ritme (geschat).
const GF=[1.3,4.1],UF=[5.6,8.0],cuts=[];
const win=(p,n,w,[z0,z1],d=.35)=>cuts.push(niche(p,n,w,z0,z1,d));
for(const u of [-8.6,-6.0,-3.4,3.4,6.0,8.6])for(const f of [GF,UF])win([u,MV],N,1.3,f);
win([0,RV],N,1.3,UF);win([0,RV],N,1.8,[.7,4.4],.4);
for(const u of [-8.6,-6.0,6.0,8.6])for(const f of [GF,UF])win([u,-MV],S,1.3,f);
for(const v of [-3.0,0,3.0])for(const f of [GF,UF])win([-MU,v],W,1.3,f);
for(const f of [GF,UF])win([MU,3.4],E,1.3,f);
win([0,RV+.05],N,3.0,[z(20.0),z(21.2)],.3);win([.15,-MV-.35],S,2.6,[z(20.0),z(21.2)],.3);
// Aanbouw en achtervleugel.
win([12.9,1.3],N,1.3,[1.2,3.6]);win([12.9,-4.45],S,1.3,[1.2,3.6]);for(const v of [-.3,-2.9])win([15.0,v],E,1.3,[1.2,3.6]);
for(const v of [-8.2,-11.0,-13.8,-16.6])for(const [u,n] of [[WU0,W],[WU1,E]])win([u,v],n,1.3,[1.2,3.4]);
win([WC,WV],S,1.3,[1.2,3.4]);win([WC,WV],S,1.0,[5.4,6.9]);

const solid=union([main,fascia,lisenen,risalit,stoep,dormerFront,dormerRear,chimney(-6.6),chimney(6.7),wing,annex]).subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
const gsp=[[-8,6.4],[8,6.4],[0,7.9],[-7,-6.3],[7,-6.3],[-11.8,-3],[-11.8,3],[12.9,2.1],[15.9,-1.5],[12.9,-5.3],[-3.4,-12],[3.8,-12],[-2.0,-19.9],[2.6,-19.9]];
await writeLandmark({slug,base:B,nodes:[['building:klooster',solid]],catalog:{name:'Dominicanessen van Neerbosch',origin:O,xAxis:axis,groundOffsetMetres:-.45,
  groundSamplePoints:gsp,replacesBuildings:['NL.IMBAG.Pand.0268100000028576'],
  description:'Voormalig moederhuis (klooster Rosastichting) van de Dominicanessen van Neerbosch aan de Dennenstraat: twee bouwlagen onder een schilddak met twee schoorstenen, kroonlijst, middenrisaliet met stoep en dakkapel met segmentboog, achtervleugel met zadeldak en aanbouw met schilddak; oorsprong op het midden van de nok, X langs de nok naar het zuidoosten.',
  realWorld:{groundNapM:G0,eaveNapM:20.2,ridgeNapM:25.64,chimneyTopNapM:27.2,wingRidgeNapM:19.25,annexRidgeNapM:18.75,mainBlockM:[21.7,10.8],bagBouwjaar:1912},
  sources:['https://www.dominicanessenvanneerbosch.nl/contact/','https://www.openstreetmap.org/way/291824894',
    'https://commons.wikimedia.org/wiki/File:Nijmegen_0268_2302_klooster_Rosastichting_Dennenstraat_97.JPG',
    'https://commons.wikimedia.org/wiki/File:Dennenstraat_Voormalig_kloostergebouw_Rosastichting_uit_1849_Neerbosch-Oost_Hees-Heseveld.jpg',
    'https://commons.wikimedia.org/wiki/File:Dennenstraat_97_(was_95a)_-_klooster_van_de_Dominicanessen_van_Neerb..._-_F78181_-_Van_der_Grinten.jpg',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0268100000028576','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
