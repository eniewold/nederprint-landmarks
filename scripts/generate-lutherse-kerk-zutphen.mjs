import {union,hull,prism,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Evangelisch-Lutherse Kerk Zutphen (Beukerstraat 10, rijksmonument 414320 vanwege het Lohman-orgel van 1831): kleine
// zaalkerk van 1693 tussen de huizen van de Beukerstraat, met een neogotische voorgevel van 1850 (verbouwd 1904).
// Eén zadeldak van circa 52 graden over de hele diepte; de bakstenen voorgevel aan de straat is een topgevel met witte
// windveren en een schoorsteenpinakel op de top, hoekpilasters met leien kapjes, een lijst boven de benedenverdieping,
// drie spitsboogvensters en de deur beneden, twee spitsboogvensters en een rozetvenster in de top.
// Stelsel: u langs de nok (achtergevel -> voorgevel, 13,48 graden in RD), v haaks daarop naar het noorden;
// u=0,v=0 is RD (210389,3; 461853,4) midden op de nok. Maten: BAG-pand 0301100000005059 (contour), 3D BAG LoD2.2
// (twee dakvlakken van 53-54 graden, nok NAP 22,5-22,6) en AHN dsm_05m/dtm_05m: maaiveld (straat) NAP 10,0,
// nok NAP 22,45, dakhelling 1,3 (52,4 graden), goot NAP 17,6-18,8 door de taps toelopende plattegrond.
// Gevelindeling, pilasters, lijst, windveren en pinakel geschat uit foto's (Commons, RCE 1964).
const slug='lutherse-kerk-zutphen',B=-.3,O=[210389.3,461853.4],ANG=Math.atan2(3.78,15.77),axis=[+Math.cos(ANG).toFixed(5),+Math.sin(ANG).toFixed(5)];
const toUV=([x,y])=>{const dx=x-O[0],dy=y-O[1];return [+(dx*axis[0]+dy*axis[1]).toFixed(3),+(-dx*axis[1]+dy*axis[0]).toFixed(3)]};
// BAG-contour (RD), linksom vanaf de zuidhoek van de voorgevel.
const BAG=[[210398.219,461851.709],[210396.15,461858.684],[210385.021,461855.516],[210380.808,461854.289],[210381.364,461851.641],[210381.745,461848.755],[210381.841,461848.022],[210382.944,461848.257],[210393.087,461850.418]].map(toUV);
const RIDGE=12.45,K=1.3; // nok boven maaiveld en helling (dz/dv)
const roofZ=v=>RIDGE-K*Math.abs(v);
const roofed=(poly,planes,z=20)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const body=roofed(BAG,[[0,-K,RIDGE],[0,K,RIDGE]]);
// Voorgevelstelsel: s langs de gevel van de zuidhoek A naar de noordhoek B, d naar buiten (straat), z omhoog.
const [A,Bn]=[BAG[0],BAG[1]],FW=Math.hypot(Bn[0]-A[0],Bn[1]-A[1]),T=[(Bn[0]-A[0])/FW,(Bn[1]-A[1])/FW],N=[T[1],-T[0]];
const F=(s,d,z)=>[A[0]+T[0]*s+N[0]*d,A[1]+T[1]*s+N[1]*d,z];
const vAt=s=>A[1]+T[1]*s,SA=-A[1]/T[1]; // SA: plaats van de nok in de gevel
// Windveren: strook van 0,9 m over de geveltop, 0,35 m boven het dak en 0,3 m voor de gevel op een kraag van 45 graden.
const rake=(s0,s1)=>{const p=[];for(const s of [s0,s1]){const z=roofZ(vAt(s));p.push(F(s,-.6,z-.3),F(s,-.6,z+.35),F(s,.3,z+.35),F(s,.3,z+.05),F(s,0,z-.25))}return hull(p)};
const verge=union([rake(0,SA),rake(SA,FW)]);
// Schoorsteenpinakel op de geveltop: vierkant van 0,9 m tot 1,25 m boven de nok met een piramidekap.
const pin=(s,d,z)=>F(SA+s,d,z);
// Het voorvlak staat in het vlak van de windveren (0,3 m voor de gevel), met een voet van 45 graden naar de gevel.
const pinnacle=union([hull([-.45,.45].flatMap(a=>[pin(a,-.6,RIDGE-1),pin(a,0,RIDGE-1),pin(a,.3,RIDGE-.7),pin(a,-.6,RIDGE+1.25),pin(a,.3,RIDGE+1.25)])),
  hull([...[-.45,.45].flatMap(a=>[-.6,.3].map(d=>pin(a,d,RIDGE+1.2))),pin(0,-.15,RIDGE+1.7)])]);
// Hoekpilasters van 0,7 m breed en 0,3 m diep tot onder de windveren, met een leien kapje van 45 graden.
const pilaster=(s0,s1)=>hull([s0,s1].flatMap(s=>[F(s,-.1,B),F(s,.3,B),F(s,.3,7.4),F(s,0,7.7),F(s,-.1,7.7)]));
const pilasters=[pilaster(0,.7),pilaster(FW-.7,FW)];
// Lijst boven de benedenverdieping: 0,2 m uit de gevel op een kraag van 45 graden.
const band=hull([.7,FW-.7].flatMap(s=>[F(s,-.1,6.45),F(s,0,6.45),F(s,.2,6.65),F(s,.2,6.9),F(s,-.1,6.9)]));
let solid=union([body,verge,pinnacle,...pilasters,band]);
// Blinde nissen van 0,35 m: spitsboogvensters (top van 59 graden), deur, rozetvenster met spitse bovenkant.
const niche=(s,w,z0,z1,depth=.35)=>{const r=w/2,p=[];for(const [a,b] of [[-r,z0],[r,z0],[r,z1-1.7*r],[0,z1],[-r,z1-1.7*r]])for(const d of [.4,-depth])p.push(F(s+a,d,b));return hull(p)};
const rose=(s,zc,r,depth=.35)=>{const p=[];for(let k=0;k<=10;k++){const a=-Math.PI/2+(k-5)*Math.PI*.13;for(const d of [.4,-depth])p.push(F(s+r*Math.cos(a),d,zc+r*Math.sin(a)))}for(const d of [.4,-depth])p.push(F(s,d,zc+1.6*r));return hull(p)};
const cuts=[niche(2.0,1.7,1.4,5.9),niche(4.2,1.3,.02,2.9,.45),niche(4.2,1.2,3.5,5.6),niche(5.75,1.1,1.4,5.9),
  niche(SA-1.5,1.5,7.2,9.6),niche(SA+1.5,1.5,7.2,9.6),rose(SA,10.45,.55)];
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,7 m buiten de muren: Beukerstraat voor de gevel, en op het maaiveld onder de buurpanden langs de
// zijmuren en achter de achtergevel (de kerk staat ingebouwd; het maaiveld is vlak op NAP 10,0).
const GS=[F(.8,.7,0),F(SA,.7,0),F(FW-.8,.7,0)].map(([u,v])=>[+u.toFixed(2),+v.toFixed(2)]).concat([[4,-4.5],[-1,-4.4],[-6,-4.2],[4,4.3],[-1,4.0],[-6,3.6],[-9.1,-2],[-8.9,1.5]]);
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Lutherse Kerk Zutphen',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:GS,replacesBuildings:['NL.IMBAG.Pand.0301100000005059'],description:'Ingebouwde zaalkerk van 1693 onder één zadeldak met neogotische topgevel van 1850 aan de Beukerstraat (+X): windveren, schoorsteenpinakel, hoekpilasters, lijst, spitsboogvensters, deur en rozet als nissen; gevelindeling geschat uit foto\'s.',realWorld:{groundNapM:10.0,ridgeNapM:22.45,eaveNapM:[17.6,18.8],roofPitchDeg:52.4,pinnacleTopNapM:24.2,lengthM:16.7,widthM:[6.3,7.3]},sources:['https://reliwiki.nl/index.php/Zutphen,_Beukerstraat_10_-_Evangelisch-Lutherse_Kerk','https://monumentenregister.cultureelerfgoed.nl/monumenten/414320','https://commons.wikimedia.org/wiki/Category:Evangelisch_Lutherse_Kerk_(Zutphen)','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0301100000005059','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
