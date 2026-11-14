import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Vrije Evangelische Gemeente, Hendrik Westerstraat 191 in Oude Pekela (gemeente Pekela); bakstenen zaalkerk uit 1890.
// Zaal onder een zadeldak van 44° met een tuitgevel naar de straat (westzuidwest) en een schild aan de achterkant.
// De voorgevel heeft schouderstukken op de hoeken, een opstaande gevelrand boven het dak en een middenrisaliet tussen
// twee lisenen met de spitsboogdeur en een smal spitsboogvenster; links en rechts daarvan een groot spitsboogvenster.
// Achter de noordoostelijke helft van de zaal staat een smallere vleugel onder een zadeldak haaks op de zaal, met
// daarachter een platte aanbouw.
// Gebouwstelsel: u langs de zuidgevel van de voorgevel naar achteren (RD 23,8° boven oost, uit de BAG-zuidgevel en de
// richting van de nok in de 3D BAG), v 90° linksom (naar het noordnoordwesten). u=0 is de voorgevel, v=0 de zuidgevel.
// Het modelstelsel is dit stelsel 7,25 m langs u en 9 m langs v verschoven. z boven het maaiveld op NAP +1,5
// (AHN-DTM rondom 1,4..1,7; 3D BAG 1,32).
const slug='vrije-evangelische-gemeente-oude-pekela',B=-.3,G=1.5,U0=7.25,V0=9;
const axis=[0.91472,0.40410],O=[263223.145,569337.382];
const roofed=(poly,planes,z0,z=30)=>{let s=prism(poly,z0,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const ring=(p,z)=>p.map(([x,y])=>[x,y,z]);
const OV=.3;

// Zaal: BAG 14,52 x 8,58 m. Nok NAP +10,45 op het midden (AHN-DSM 10,4..10,5, 3D BAG 10,43..10,50), helling 0,96 (44°;
// 3D BAG 43,2° en 44,8°), goot op de muur NAP +6,33. Schild aan de oostkant 1,33 (53°, 3D BAG) tot de nok bij u=11,4
// (AHN-DSM: de nok zakt vanaf u 11..11,5).
const HL=14.52,HW=8.58,HC=HW/2,ZN=8.95,S=.96,ZE=ZN-S*HC,SH=1.33;
const hallPlanes=(d=0)=>[[0,S,ZN-S*HC+d],[0,-S,ZN+S*HC+d],[-SH,0,ZE+SH*HL+d]];
const ZF=4.35,ZK=ZF-OV; // goot 0,3 m overstek op een kraag van 45°; aan de voorkant staat de gevel boven het dak uit
const hallOut=rect(.5,-OV,HL+OV,HW+OV);
const hall=union([roofed(rect(0,0,HL,HW),hallPlanes(),B),roofed(hallOut,hallPlanes(),ZF),hull([...ring(rect(.5,0,HL,HW),ZK),...ring(hallOut,ZF)])]);
// Voorgevel: de gevelrand staat 0,3 m boven het dak (0,45 m dik), schouderstukken van 0,6 m op de hoeken en een
// middenrisaliet van 2,2 m breed en 0,3 m vooruit tussen de lisenen, waarvan de rand nog 0,2 m hoger opgaat.
const gable=roofed(rect(0,0,.45,HW),hallPlanes(.3).slice(0,2),B);
const shoulderZ=ZE+S*.6+.3;
const shoulders=[prism(rect(0,0,.5,.6),B,shoulderZ),prism(rect(0,HW-.6,.5,HW),B,shoulderZ)];
const RW=1.1,risalit=roofed(rect(-.3,HC-RW,.45,HC+RW),hallPlanes(.5).slice(0,2),B);

// Vleugel: BAG u 9,35..14,45, v tot 18,45; zadeldak haaks op de zaal, nok NAP +8,05 op u 11,9 (AHN-DSM 7,7..8,1),
// helling 1,12 (48°; 3D BAG 47,5° en 49,2°), goot NAP +5,19; tuitgevel aan de noordkant boven de aanbouw.
const W0=9.35,W1=14.45,WC=11.9,ZW=6.55,SW=1.12,WV=18.45;
const wingPlanes=[[SW,0,ZW-SW*WC],[-SW,0,ZW+SW*WC]];
const ZFW=3.3,ZKW=ZFW-OV,wingOut=rect(W0-OV,HW,W1+OV,WV);
const wing=union([roofed(rect(W0,4,W1,WV),wingPlanes,B),roofed(wingOut,wingPlanes,ZFW),hull([...ring(rect(W0,HW,W1,WV),ZKW),...ring(wingOut,ZFW)])]);
// Platte aanbouw (BAG u 8,72..14,75, v 18,45..23,27; dak NAP +4,75 in 3D BAG en AHN-DSM).
const annex=prism(rect(8.72,WV-.05,14.75,23.27),B,3.25);

let solid=union([hall,gable,...shoulders,risalit,wing,annex]);

// Blinde nissen (0,3..0,35 m diep) met een spitse top van 45° voor deur en vensters.
const niche=([px,py],[nx,ny],w,z0,z1,depth=.35,out=.1)=>{const r=w/2,tx=-ny,ty=nx,p=[];
  for(const [a,z] of [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]])for(const d of [out,-depth])p.push([px+tx*a+nx*d,py+ty*a+ny*d,z]);return hull(p)};
const cuts=[];
// voorgevel: spitsboogdeur en smal spitsboogvenster in het risaliet, twee grote spitsboogvensters ernaast
cuts.push(niche([-.3,HC],[-1,0],1.3,0,3.1));
cuts.push(niche([-.3,HC],[-1,0],.5,4.7,6.3,.3));
for(const v of [1.5,HW-1.5])cuts.push(niche([0,v],[-1,0],1.4,1.6,4.3));
// zaal: drie hoge spitsboogvensters in de noordgevel (tot de vleugel), vijf in de zuidgevel
for(const u of [2.0,4.6,7.2])cuts.push(niche([u,HW],[0,1],.9,1.2,4.0));
for(const u of [2.0,4.6,7.2,9.8,12.4])cuts.push(niche([u,0],[0,-1],.9,1.2,4.0));
solid=solid.subtract(union(cuts)).translate([-U0,-V0,0]);

if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,7 m buiten de gevels: twee langs de zuidgevel, twee langs de noordgevel, twee voor de voorgevel,
// twee langs de oostgevel, één langs de westgevel van de vleugel en één langs de westgevel van de aanbouw.
const gp=[[2,-.7],[12,-.7],[3,HW+.7],[7,HW+.7],[-1,1.5],[-1,HW-1.5],[HL+.7,3],[HL+.7,13],[W0-.7,13],[8.02,21]].map(([u,v])=>[+(u-U0).toFixed(2),+(v-V0).toFixed(2)]);
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Vrije Evangelische Gemeente Oude Pekela',origin:O,xAxis:axis,groundOffsetMetres:-.4,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0765100000003179'],description:'Zaalkerk uit 1890: zaal onder zadeldak met schild aan de achterkant, tuitgevel met schouderstukken en middenrisaliet naar de straat, haakse vleugel onder zadeldak en platte aanbouw; oorsprong in de zaal bij de vleugel, X-as langs de zuidgevel van de voorgevel naar achteren (voorgevel aan -X).',realWorld:{groundNapM:G,eaveAtWallNapM:+(ZE+G).toFixed(2),ridgeNapM:+(ZN+G).toFixed(2),roofPitchDeg:44,hipPitchDeg:53,gableTopNapM:+(ZN+.5+G).toFixed(2),wingEaveNapM:+(ZW-SW*(WC-W0)+G).toFixed(2),wingRidgeNapM:+(ZW+G).toFixed(2),annexRoofNapM:4.75,hallM:[HL,HW],wingM:[+(W1-W0).toFixed(2),+(WV-HW).toFixed(2)],built:1890},sources:['https://www.openstreetmap.org/way/285636148','https://commons.wikimedia.org/wiki/Category:Vrije_Evangelische_Gemeente_(Oude_Pekela)','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0765100000003179','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
