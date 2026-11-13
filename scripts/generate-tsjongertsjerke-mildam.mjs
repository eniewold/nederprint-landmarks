import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Tsjongertsjerke Mildam (Schoterlandseweg 74): gereformeerde zaalkerk uit 1857, in 1950 een nieuwe voorgevel en een
// uitbreiding (Reliwiki 09327, DBNL; de BAG noemt bouwjaar 1860). Sinds september 2023 buiten gebruik. BAG-pand
// 0074100000332874 omvat het schip, een plat tussenlid en de dwars geplaatste zaalvleugel achter de kerk.
// Stelsel: u langs de nok van het schip van de straatgevel (noordwest) naar achteren (RD -56,57°, de langsgevels in de
// BAG en de nok in het AHN-DSM), v linksom (noordoost); u = 0 / v = 0 op RD 196364,98 / 550044,10 (westhoek van het
// schip). Alle bouwdelen van de BAG staan haaks in dit stelsel. z boven NAP +1,42 m (laagste AHN-DTM-punt van de
// maaiveldpunten, achter de zaalvleugel; de straat ligt op NAP +2,1). Aan het eind verschoven naar u 9,375 / v 4,225
// (midden van het schip op de nok).
const slug='tsjongertsjerke-mildam',B=-.3,NAP=1.42,O=[196373.671,550038.604],axis=[.550979,-.834519];
const z=(nap)=>nap-NAP;
const roofed=(poly,planes,top=20)=>{let s=prism(poly,B,top);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};

// Schip: u 0..18,75, v 0..8,45 (BAG). Zadeldak uit het AHN-DSM (mediaan over u 2..17): beide vlakken 1,05 m per m
// (46°), nok NAP +10,88 op v 4,225, dus het dakvlak snijdt de muur op NAP +6,44.
const NL=18.75,NW=8.45,VC=NW/2,K=1.05,RN=z(10.88);
const navePlanes=[[0,K,RN-K*VC],[0,-K,RN+K*VC]];
const nave=roofed(rect(0,0,NL,NW),navePlanes);
// Overstek langs beide langsgevels (foto's: witte goot op klossen, DSM: minder dan 0,5 m): 0,25 m uit de muur, 0,12 m
// dik aan de rand, onderkant onder 45° terug naar de muur; bovenkant in het dakvlak.
const roofZ=(v)=>RN-K*Math.abs(v-VC);
const eave=(u0,u1,vw,out)=>{const vo=vw+out*.25,vi=vw-out*.1,pts=[];
  for(const u of [u0,u1])pts.push([u,vi,roofZ(vi)],[u,vo,roofZ(vo)],[u,vo,roofZ(vo)-.12],[u,vi,roofZ(vo)-.12-.35]);return hull(pts)};
const naveEaves=[eave(-.25,NL,0,-1),eave(-.25,NL,NW,1)];
// Lisenen (foto's van de zijgevels): brede hoeklisenen aan de straatgevel tot de schouder, smalle lisenen tussen de
// vier traveeën van 4,69 m en op de achterhoeken, 0,3 m uit de muur, tot onder de overstek.
const LZ=roofZ(-.25)-.12-.05;
const lisenen=[];
for(const [v0,v1] of [[-.3,.6],[NW-.6,NW+.3]])lisenen.push(prism(rect(-.3,v0,.6,v1),B,LZ));
for(const u of [NL/4,NL/2,3*NL/4,NL-.25])for(const [v0,v1] of [[-.3,.05],[NW-.05,NW+.3]])lisenen.push(prism(rect(u-.25,v0,u+.25,v1),B,LZ));

// Tussenlid achter het schip (BAG u 18,67..24,5, v 0,3..8,45): plat dak op NAP +4,53..4,6 (DSM).
const link=prism(rect(NL-.1,.3,24.6,NW),B,z(4.6));
// Luifel langs de noordoostkant (DSM: plat vlak op NAP +4,53 tot v 10,2 van u 16,3 tot 24,5; foto: overdekte ingang met
// witte palen): als plaat met een onderkant onder 45° naar de muur, 0,3 m dik aan de rand.
const canopy=hull([16.3,24.5].flatMap(u=>[[u,NW-.05,z(4.53)],[u,10.2,z(4.53)],[u,10.2,z(4.53)-.3],[u,NW-.05,z(4.53)-.3-1.8]]));

// Zaalvleugel dwars achter de kerk (BAG u 24,5..32,4, v -0,15..17,3): zadeldak 1,21 m per m (50°), nok NAP +9,30 op u
// 28,45 (DSM), goot op NAP +4,52 aan beide zijden; overstek 0,25 m.
const WU0=24.5,WU1=32.4,WV0=-.15,WV1=17.3,WC=(WU0+WU1)/2,KW=1.21,RW=z(9.3);
const wing=roofed(rect(WU0,WV0,WU1,WV1),[[KW,0,RW-KW*WC],[-KW,0,RW+KW*WC]]);
const wingZ=(u)=>RW-KW*Math.abs(u-WC);
const wingEave=(uw,out)=>{const uo=uw+out*.25,ui=uw-out*.1,pts=[];
  for(const v of [WV0,WV1])pts.push([ui,v,wingZ(ui)],[uo,v,wingZ(uo)],[uo,v,wingZ(uo)-.12],[ui,v,wingZ(uo)-.12-.35]);return hull(pts)};

let solid=union([nave,...naveEaves,...lisenen,link,canopy,wing,wingEave(WU0,-1),wingEave(WU1,1)]);

// Ingangsportaal in de straatgevel (foto's 2018 en Reliwiki): witte omlijsting van 2,3 m breed, 0,25 m uit de gevel, met
// een flauw puntje tot NAP +4,77; daarin de deur als nis van 1,45 m breed tot NAP +4,2.
const PH=1.15,portal=hull([[-.25,VC-PH,B],[0.05,VC-PH,B],[-.25,VC+PH,B],[0.05,VC+PH,B],[-.25,VC-PH,z(4.5)],[0.05,VC-PH,z(4.5)],[-.25,VC+PH,z(4.5)],[0.05,VC+PH,z(4.5)],[-.25,VC,z(4.77)],[0.05,VC,z(4.77)]]);
solid=union([solid,portal]);
// Nis in de straatgevel (diepte langs +u) of een langsgevel (diepte naar binnen): rechthoek met een bovenkant onder 45°.
const flatNiche=(u0,v0,v1,z0,z1,depth=.3,face=-.4)=>hull([[face,v0,z0],[face,v1,z0],[face,v0,z1],[face,v1,z1],[depth,v0,z0],[depth,v1,z0],[depth,v0,z1-(depth-face)],[depth,v1,z1-(depth-face)]].map(([a,b,c])=>[u0+a,b,c]));
// Spitsboognis langs een langsgevel: breedte w, van z0 tot de top z1 (schouder 45°), diepte 0,3 m de muur in.
const pointed=(u,vw,inward,w,z0,z1,depth=.3)=>{const r=w/2,p=[];for(const [a,b] of [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]])for(const d of [-.3,depth])p.push([u+a,vw+inward*d,b]);return hull(p)};
const cuts=[];
cuts.push(flatNiche(-.25,VC-.72,VC+.72,z(2.15),z(4.2),.3,-.4));
// Groot venster van drie bij drie ruiten (2,3 x 2,1 m, foto van recht voor, geschaald op goot en maaiveld).
cuts.push(flatNiche(0,VC-1.15,VC+1.15,z(5.5),z(7.6),.3,-.2));
// Zijgevels: spitsboogvensters van 1,2 m breed van NAP +3,3 tot +5,7 in de traveeën (foto's Reliwiki), aan de
// noordoostkant in de achterste travee een deur.
const BAY=NL/4;
for(let k=0;k<4;k++){const u=BAY*(k+.5);
  cuts.push(pointed(u,0,1,1.2,z(3.3),z(5.7)));
  if(k<3)cuts.push(pointed(u,NW,-1,1.2,z(3.3),z(5.7)));}
cuts.push(pointed(BAY*3.3,NW,-1,1.1,z(1.95),z(4.3)));
solid=solid.subtract(union(cuts));
solid=solid.translate([-9.375,-VC,0]);

// Maaiveldpunten 0,5..1 m buiten de muren (modelstelsel), voor de straatgevel, langs beide langsgevels van schip en
// tussenlid en rond de zaalvleugel.
const gp=[[-.8,1],[-.8,7.5],[4,9.2],[13,9.2],[14,-.8],[21.5,-.6],[23.8,13],[28.5,18],[33.1,14],[33.1,3],[28.5,-.9]].map(([u,v])=>[+(u-9.375).toFixed(3),+(v-VC).toFixed(3)]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Tsjongertsjerke Mildam',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0074100000332874'],description:'Bakstenen zaalkerk onder zadeldak met topgevel aan de straat (groot venster en wit ingangsportaal), lisenen en spitsboogvensters in de zijgevels, plat tussenlid met luifel en dwarse zaalvleugel onder zadeldak; oorsprong midden op de nok van het schip, X-as langs de nok van de straat naar achteren.',realWorld:{groundNapM:NAP,streetNapM:2.1,naveEaveNapM:6.44,naveRidgeNapM:10.88,linkRoofNapM:4.53,wingEaveNapM:4.52,wingRidgeNapM:9.3,naveM:[NL,NW],wingM:[+(WU1-WU0).toFixed(2),+(WV1-WV0).toFixed(2)],lengthM:WU1},sources:['https://reliwiki.nl/index.php/Mildam,_Schoterlandseweg_74_-_Tsjongertsjerke','https://dbnl.org/tekst/sten009monu06_01/sten009monu06_01_0112.php','https://commons.wikimedia.org/wiki/File:Mildaam,_Tsjongertsjerke.jpg','https://www.openstreetmap.org/way/282607111','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0074100000332874','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
