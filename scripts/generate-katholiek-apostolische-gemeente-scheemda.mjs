import {union,hull,prism,rect,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Katholiek Apostolische Kerk in Scheemda, Stationsstraat 77: eenbeukige zaalkerk zonder toren uit 1918 (BAG-bouwjaar 1925) in een
// expressionistische trant onder invloed van de Amsterdamse School. Zadeldak van 51 graden tussen twee opgemetselde topgevels;
// de voorgevel (oost) heeft hoekpenanten die boven de goot uitsteken, een verdiept portaal met de deur, twee paar smalle vensters
// en een ruitvormig venster met kruis. Twee lage ossenogen (wenkbrauwdakkapellen) per dakschild, overstekende goten met witte
// boeiboorden, lisenen tussen de traveeën. Tegen de westgevel een lagere aanbouw met zadeldak (nok oost-west, topgevel op het
// westen), daarop een smal hoger bouwdeel met een dwarskap (topgevel op het noorden), ten zuiden ervan een plat afgedekt deel en
// langs de noordgevel een lage platte gang. Alles hoort bij BAG-pand 1895100000016003.
// Stelsel: u langs de langsgevels (RD 2,55 graden vanaf oost, uit de BAG-contour), v haaks naar links (noord); de voorgevel staat
// op u = 10,41. (u, v) = (0, 0) ligt op RD 261280,0 / 576768,3. z boven NAP +0,2, het laagste maaiveld rond de kerk (AHN-DTM:
// zuid en west 0,0..0,2, noord en oost 0,3..0,4).
// Dakvlakken als planvergelijkingen uit de 3D BAG (LoD2.2), gecontroleerd tegen het AHN4-DSM (0,5 m).
const slug='katholiek-apostolische-gemeente-scheemda',B=-.5,G=.2,A=2.55*Math.PI/180,axis=[+Math.cos(A).toFixed(6),+Math.sin(A).toFixed(6)],O=[261280.0,576768.3];
const nap=z=>+(z-G).toFixed(3);
const roofed=(poly,planes,z=20)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const box=(u0,v0,u1,v1,z1,z0=B)=>prism(rect(u0,v0,u1,v1),z0,z1);
// Verticaal profiel (v, z) uitgetrokken langs u van u0 tot u1 (alleen convexe profielen).
const alongU=(prof,u0,u1)=>hull(prof.flatMap(([v,z])=>[[u0,v,z],[u1,v,z]]));

// Schip: muren u -7,0..10,41, v -4,65..4,24 (BAG). Nok NAP +9,86 op v -0,2 (3D BAG 9,84..9,88), dakvlakken 51 graden (1,235).
const S=-4.65,N=4.24,E=10.41,W=-7.0,R=9.86,VR=-.2,K=1.235;
const roofZ=v=>R-K*Math.abs(v-VR);
const nave=roofed(rect(W,S,E,N),[[0,K,nap(R)-K*VR],[0,-K,nap(R)+K*VR]]);
// Overstekende goten: 0,45 m buiten de muur met een iets vlakkere opschieter en een boeiboord van 0,2 m, onderkant van 45 graden
// terug naar de muur (AHN: dakrand NAP +4,5 op 0,4 m buiten de muur).
const zw=roofZ(S);
const eave=(c,sg)=>alongU([[c-sg*.3,nap(zw-.2)],[c,nap(zw)],[c+sg*.45,nap(zw-.15)],[c+sg*.45,nap(zw-.35)],[c,nap(zw-.8)],[c-sg*.3,nap(zw-.8)]],W,E-.3);
// Opgemetselde topgevels. Voorgevel (oost, 0,5 m dik): hoekpenanten tot NAP +5,23, gevelrand naar NAP +10,1 boven de nok
// (frontale foto: 47 graden). Westgevel: rand 0,3..0,4 m boven het dak (AHN NAP +10,1).
const zc=5.23,zp=10.1;
const front=alongU([[S,B],[N,B],[N,nap(zc)],[VR,nap(zp)],[S,nap(zc)]],E-.5,E);
const westGable=alongU([[S,B],[N,B],[N,nap(zw+.4)],[VR,nap(zp)],[S,nap(zw+.4)]],W-.3,W+.2);
// Lisenen tussen de vijf traveeën (0,5 m breed, 0,25 m voor de gevel), tot in de goot.
const bays=[W,-3.52,-.04,3.44,6.93,E];
const lisenes=[];for(const u of bays.slice(1,-1))for(const [c,sg] of [[S,-1],[N,1]])lisenes.push(box(u-.25,Math.min(c,c+sg*.25),u+.25,Math.max(c,c+sg*.25),nap(zw-.6)));
// Ossenogen: twee per dakschild op u 4,3 en -2,7 (luchtfoto), 3 m breed, voorkant 0,5 m hoog op 2,6 m van de nok.
const eyebrow=(u,sg)=>{const d=2.6,vf=VR+sg*d,zf=nap(roofZ(vf)),vb=VR+sg*1.4,zb=nap(roofZ(vb)),p=[];
  for(let k=0;k<=8;k++){const t=Math.PI*k/8;p.push([u+1.5*Math.cos(t),vf,zf+.5*Math.sin(t)])}
  p.push([u-1.5,vf,zf-.3],[u+1.5,vf,zf-.3],[u-1.0,vb,zb],[u+1.0,vb,zb],[u-1.0,vb,zb-.3],[u+1.0,vb,zb-.3]);return hull(p)};
const eyebrows=[eyebrow(4.3,1),eyebrow(-2.7,1),eyebrow(4.3,-1),eyebrow(-2.7,-1)];

// Westelijke aanbouw (3D BAG): zadeldak met nok oost-west op v 1,70, NAP +7,02, dakvlakken 51 graden; zuidgoot NAP +3,7 tegen
// het platte deel, noordgoot NAP +2,7. Topgevel op het westen (u -10,55).
const AW=-10.55,K2=1.24;
const annex=roofed(rect(AW,-1.0,W,5.13),[[0,K2,nap(7.02)-K2*1.70],[0,-K2,nap(7.02)+K2*1.70]]);
// Plat deel ten zuiden ervan op NAP +3,70.
const flat=box(AW,S,W+.05,-1.0,nap(3.70));
// Hoger bouwdeel met dwarskap: u -9,6..-6,3, tot v 5,3 (topgevel op het noorden), nok noord-zuid op u -7,95, NAP +7,0,
// dakvlakken 49,5 graden, goten NAP +5,07 (3D BAG). Steekt aan de oostkant door het noordschild van het schip.
const K3=1.17,TU=-7.95;
const block=roofed(rect(-9.6,2.5,-6.3,5.3),[[K3,0,nap(7.0)-K3*TU],[-K3,0,nap(7.0)+K3*TU]]);
// Lage gang met plat dak langs de noordgevel (u -6,42..-0,52, NAP +2,66).
const corridor=box(-6.42,N-.2,-.52,5.13,nap(2.66));
let solid=union([nave,eave(S,-1),eave(N,1),front,westGable,...lisenes,...eyebrows,annex,flat,block,corridor]);

// Vensters en deuren als blinde nissen van 0,35 m; bovenkant loopt 45 graden schuin de diepte in (rechthoekige vensters).
// face: 'u-' / 'u+' / 'v-' / 'v+' = buitenkant van een gevel op u = c of v = c; s = midden langs de gevel; z in NAP.
const niche=(face,c,s,w,z0,z1,depth=.35)=>{const r=w/2,sg=face[1]==='-'?1:-1,d0=c-sg*.1,d1=c+sg*depth,p=[];
  for(const a of [-r,r])for(const [d,zt] of [[d0,nap(z1)+.1],[d1,nap(z1)-depth]])for(const z of [nap(z0),zt])p.push(face[0]==='u'?[d,s+a,z]:[s+a,d,z]);return hull(p)};
// Ruitvormige nis (kanten van 45 graden) rond (s, zc) met halve diagonaal r.
const diamond=(face,c,s,zcen,r,depth=.35)=>{const sg=face[1]==='-'?1:-1,p=[];for(const [a,b] of [[-r,0],[r,0],[0,-r],[0,r]])for(const d of [c-sg*.1,c+sg*depth])p.push(face[0]==='u'?[d,s+a,nap(zcen)+b]:[s+a,d,nap(zcen)+b]);return hull(p)};
const cuts=[];
// Voorgevel (frontale foto, maaiveld NAP +0,35): verdiept portaal 3,2 m breed tot NAP +3,55, daarin de deur 1,9 m breed tot
// NAP +2,35; twee paar smalle vensters naast het portaal; ruitvormig venster met kruis rond NAP +5,5.
cuts.push(niche('u+',E,VR,3.2,.2,3.55,.35),niche('u+',E-.3,VR,1.9,.2,2.35,.35));
for(const s of [S+1.29,S+1.95,N-1.29,N-1.95])cuts.push(niche('u+',E,s,.34,1.35,2.25,.3));
cuts.push(diamond('u+',E,VR,5.5,.9));
// Zuidgevel: één hoog tweelichtvenster per travee. Noordgevel: brede vensters onder de goot in de traveeën 1, 2 en 4 (van de
// voorgevel af), een smal venster in travee 5, travee 3 dicht.
for(let i=0;i<5;i++)cuts.push(niche('v-',S,(bays[i]+bays[i+1])/2,1.3,1.85,3.5));
for(const [i,w] of [[4,2.1],[3,2.1],[1,2.1],[0,1.0]])cuts.push(niche('v+',N,(bays[i]+bays[i+1])/2,w,2.9,3.55));
// Hoger bouwdeel, noordgevel: twee vensters boven, twee verspringende (trap)vensters onder.
cuts.push(niche('v+',5.3,TU-.45,.5,3.7,4.6),niche('v+',5.3,TU+.45,.5,3.7,4.6),niche('v+',5.3,TU+.45,.45,2.1,3.1),niche('v+',5.3,TU-.45,.45,1.4,2.4));
// Gang: deur bij het hogere bouwdeel en twee kleine vensters.
cuts.push(niche('v+',5.13,-5.6,1.0,.3,2.3,.3),niche('v+',5.13,-3.6,.6,1.3,2.2,.3),niche('v+',5.13,-2.3,.6,1.3,2.2,.3));
// Westgevel van de aanbouw: drie hoge smalle vensters en een venster in de gevelspits.
cuts.push(niche('u-',AW,1.0,.45,.9,3.2),niche('u-',AW,1.7,.45,.9,3.5),niche('u-',AW,2.4,.45,.9,3.2),niche('u-',AW,1.7,.45,4.3,5.3));
solid=solid.subtract(union(cuts));

if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(downFaces(solid,B));
// Maaiveldpunten 0,75..1,1 m buiten de muren: langs de zuidgevel, langs de noordgevel van schip en aanbouw, voor de voorgevel en
// voor de westgevel van de aanbouw.
const gs=[[-9,-5.6],[-4,-5.6],[2,-5.6],[8,-5.6],[3,5.2],[8,5.2],[-8,6.2],[-3.5,6.0],[11.3,-3],[11.3,2.5],[-11.4,-3],[-11.4,2.5]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Katholiek Apostolische Kerk Scheemda',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gs,replacesBuildings:['NL.IMBAG.Pand.1895100000016003'],
  description:'Expressionistische zaalkerk uit 1918 met zadeldak tussen opgemetselde topgevels, voorgevel met hoekpenanten, verdiept portaal en ruitvenster, ossenogen in beide dakschilden, en een lagere westelijke aanbouw met dwarskap, plat deel en lage gang; oorsprong midden in het schip, +X langs de langsgevels naar de voorgevel (oost).',
  realWorld:{groundNapM:G,ridgeNapM:R,eavesNapM:+zw.toFixed(2),roofPitchDeg:51,gableTopNapM:zp,frontCornerNapM:zc,naveSizeM:[17.41,8.89],annexRidgeNapM:7.02,crossGableRidgeNapM:7.0,flatRoofNapM:3.70,corridorRoofNapM:2.66,builtYear:1918,bagBuiltYear:1925},
  sources:['https://reliwiki.nl/index.php/Scheemda,_Stationsstraat_77_-_Katholiek_Apostolische_Kerk','https://commons.wikimedia.org/wiki/File:Apostolische_kerk_Scheemda_-_voorzijde.jpg','https://commons.wikimedia.org/wiki/File:Apostolische_kerk_Scheemda_-_zijzijde.jpg','https://commons.wikimedia.org/wiki/File:Apostolische_kerk_Scheemda.jpg','https://www.openstreetmap.org/way/191470660','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1895100000016003','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
