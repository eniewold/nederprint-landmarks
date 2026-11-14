import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Juliana Kapel, H. Hindersstraat 20 in Oude Pekela (gemeente Pekela); gereformeerde, later hervormde kapel uit 1916,
// gemeentelijk monument. Zaal onder een zadeldak van 52° met een geveltoren in het midden van de voorgevel: een
// vooruitspringende ingangspartij met spitsboogdeur, een smalle bakstenen schacht met twee lancetvensters, een
// rond venster en het jaartal 1916, daarop een open klokkenstoel onder een breed overstekend vierkant dak met een
// vierzijdige leien spits. Achter de zaal een bredere achterbouw onder een schilddak waarin de nok van de zaal
// doorloopt, met lage platte aanbouwen aan de achterkant.
// Gebouwstelsel: u langs de langsgevels van de voorgevel (NW) naar achteren (ZO), RD 39,6° onder oost, uit de
// BAG-langsgevels; v 90° linksom (naar het NO). u=0 is de voorgevel, v=0 het midden. Het modelstelsel is dit stelsel
// 11,5 m langs u verschoven (oorsprong midden in het pand). z boven het maaiveld op NAP +1,85 (AHN-DTM rondom 1,8..2,05).
const slug='juliana-kapel-oude-pekela',B=-.3,G=1.85,U0=11.5;
const axis=[0.769968,-0.638083],O=[262561.915,568932.017];
const roofed=(poly,planes,z0,z=30)=>{let s=prism(poly,z0,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const ring=(p,z)=>p.map(([x,y])=>[x,y,z]);

// Zaal: BAG 11,71 x 7,2 m. Goot op de muur NAP +6,07, nok NAP +10,75 (AHN-DSM, 3D BAG 10,97), helling 1,30 (52°).
const NL=11.71,NH=3.6,ZE=4.22,ZN=8.9,SN=(ZN-ZE)/NH;
// Achterbouw: BAG u 11,71..20,97, v ±4,75. Goot NAP +6,05; zijvlakken 1,25 (51°), schilden 1,04 (46°) tot een
// korte dwarsnok op NAP +10,85 bij u=16,34 (AHN-DSM-piek 10,8, 3D BAG-vlakken 46-54°).
const A0=11.71,A1=20.97,AH=4.75,ZEA=4.2,SA=1.25,SH=1.04;
const OV=.3,ZF=3.58,ZK=ZF-OV; // goot 0,3 m overstek, boeideel tot 3,58, kraag van 45° vanaf 3,28 op de muur
const navePlanes=[[0,-SN,ZN],[0,SN,ZN]];
const wingPlanes=[[0,-SA,ZEA+SA*AH],[0,SA,ZEA+SA*AH],[-SH,0,ZEA+SH*A1],[SH,0,ZEA-SH*A0]];
const nave=union([roofed(rect(0,-NH,16.3,NH),navePlanes,B),roofed(rect(0,-NH-OV,16.3,NH+OV),navePlanes,ZF),hull([...ring(rect(0,-NH,16.3,NH),ZK),...ring(rect(0,-NH-OV,16.3,NH+OV),ZF)])]);
// Geen overstek aan de achterkant van de achterbouw: daar sluiten de platte aanbouwen aan.
const wingOut=rect(A0-OV,-AH-OV,A1,AH+OV);
const wing=union([roofed(rect(A0,-AH,A1,AH),wingPlanes,B),roofed(wingOut,wingPlanes,ZF),hull([...ring(rect(A0,-AH,A1,AH),ZK),...ring(wingOut,ZF)])]);
// Platte aanbouwen (BAG, dak NAP +4,97): noordoostelijk achter de achterbouw en zuidwestelijk naast de achterkant.
const annexNE=prism(rect(A1-.05,.42,22.97,4.73),B,3.12);
const annexSW=prism(rect(18.61,-7.23,22.96,-AH+.05),B,3.12);

// Geveltoren: ingangspartij 2,5 m breed, 0,25 m voor de gevel, tot 4,0 m met een afzaat van 45°; schacht 1,55 m
// vierkant (DSM: middelpunt u 0,55, v 0) tot de afdekking op 9,35 m (NAP +11,2), met een lijst op 8,45..8,7 m.
const TF=-.25,TB=1.3,TW=.775,TC=(TF+TB)/2;
const porch=roofed(rect(TF,-1.25,0.02,1.25),[[1,0,4.25]],B,4.3);
const shaft=prism(rect(TF,-TW,TB,TW),B,9.35);
const sq=(c,h)=>rect(c-h,-h,c+h,h);
const band=hull([...ring(rect(TF,-TW,TB,TW),8.45),...ring(rect(TF-.12,-TW-.12,TB+.12,TW+.12),8.57),...ring(rect(TF-.12,-TW-.12,TB+.12,TW+.12),8.7)]);
// Klokkenstoel: vier hoekposten (0,3 m) om een kern; daarboven het brede dak van 2,6 m (DSM 12,3..12,9 op NAP)
// met een kraag van 45° in plaats van de diepe overstek, een flauw schilddak en een vierzijdige spits tot 13,15 m.
const belfryCore=prism(sq(TC,.6),9.3,9.9);
const posts=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>prism(rect(TC+a*.72-(a>0?.3:0),b*.72-(b>0?.3:0),TC+a*.72+(a<0?.3:0),b*.72+(b<0?.3:0)),9.3,10.05));
const belfryKraag=hull([...ring(sq(TC,.6),9.85),...ring(sq(TC,1.3),10.55)]);
const belfryRoof=union([prism(sq(TC,1.3),10.5,10.75),hull([...ring(sq(TC,1.3),10.74),...ring(sq(TC,.5),11.05)])]);
const spire=hull([...ring(sq(TC,.5),11.0),[TC,0,13.15]]);
let solid=union([nave,wing,annexNE,annexSW,porch,shaft,band,belfryCore,...posts,belfryKraag,belfryRoof,spire]);

// Blinde nissen (0,35 m diep) met een spitse top van 45° voor vensters en deur.
const niche=([px,py],[nx,ny],w,z0,z1,depth=.35,out=.1)=>{const r=w/2,tx=-ny,ty=nx,p=[];
  for(const [a,z] of [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]])for(const d of [out,-depth])p.push([px+tx*a+nx*d,py+ty*a+ny*d,z]);return hull(p)};
const cuts=[];
// voorgevel: spitsboogdeur met bovenlicht, twee lancetten en een rond venster (als ruit) in de schacht, twee grote vensters
cuts.push(niche([TF,0],[-1,0],1.4,0,3.4));
for(const v of [-.33,.33])cuts.push(niche([TF,v],[-1,0],.42,4.5,6.3,.3));
cuts.push(hull([-.1,.3].flatMap(d=>[[TF+d,0,6.95],[TF+d,0,7.85],[TF+d,-.45,7.4],[TF+d,.45,7.4]])));
for(const v of [-2.1,2.1])cuts.push(niche([0,v],[-1,0],.9,1.3,3.8));
// zaal: vier spitsboogvensters per langsgevel
for(const s of [-1,1])for(const u of [3.0,5.6,8.2,10.7])cuts.push(niche([u,s*NH],[0,s],.95,.9,3.25));
// achterbouw: twee grote rondboogvensters per zijgevel
for(const s of [-1,1])for(const u of [14.0,17.8])cuts.push(niche([u,s*AH],[0,s],1.3,.8,3.25));
// De galmopeningen tussen de hoekposten blijven dicht: een nis maakt de klokkenstoel dunner dan 0,8 m en de export
// zou hem onder het brede dak toch weer volzetten.
solid=solid.subtract(union(cuts)).translate([-U0,0,0]);

if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,7 m buiten de gevels: twee langs elke zaalgevel, twee langs elke zijgevel van de achterbouw, drie voor de voorgevel.
const gp=[...[3,8].flatMap(u=>[[u,NH+.7],[u,-NH-.7]]),[14,AH+.7],[18,AH+.7],[14,-AH-.7],[17,-AH-.7],[TF-.7,0],[-.7,2.6],[-.7,-2.6]].map(([u,v])=>[+(u-U0).toFixed(2),+v.toFixed(2)]);
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Juliana Kapel Oude Pekela',origin:O,xAxis:axis,groundOffsetMetres:-.5,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0765100000002064'],description:'Kapel uit 1916: zaal onder zadeldak met geveltoren (klokkenstoel onder breed dak met vierzijdige spits), bredere achterbouw onder schilddak en platte aanbouwen; oorsprong midden in het pand, X-as langs de langsgevels van de voorgevel naar achteren (toren aan -X).',realWorld:{groundNapM:G,eaveAtWallNapM:+(ZE+G).toFixed(2),ridgeNapM:+(ZN+G).toFixed(2),roofPitchDeg:52,wingTopNapM:+(ZEA+SH*(A1-A0)/2+G).toFixed(2),annexRoofNapM:4.97,belfryEaveNapM:+(10.55+G).toFixed(2),spireTopNapM:+(13.15+G).toFixed(2),naveM:[NL,2*NH],wingM:[+(A1-A0).toFixed(2),2*AH],built:1916},sources:['https://www.openstreetmap.org/way/285650033','https://commons.wikimedia.org/wiki/Category:Julianakapel_(Oude_Pekela)','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0765100000002064','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
