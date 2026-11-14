import {union,hull,prism,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Rehoboth in Teuge (gemeente Voorst, Gelderland), rijksmonument 523350: een klein evangelisatiegebouw (zaalkerk) uit 1907 van
// F.G. Haverkamp in overgangsarchitectuur. Eén bouwlaag onder een zadeldak met overstekende windveren, de topgevel met ingang naar
// de Rijksstraatweg; achter de zaal een plat afgedekte aanbouw uit 1936 (wachtkamer en vergaderzaal), aan de noordkant breder dan
// de zaal, en daarachter een blinde aanbouw uit 1976. Alles is één BAG-pand (0285100000107059, bouwjaar 1907).
// Gebouwstelsel: u langs de zijgevels (-27,9 graden in RD, de richting van de BAG-langsgevels en van de nok in AHN en 3D BAG),
// van de voorgevel naar achteren (oost-zuidoost); v 90 graden linksom (noord-noordoost). De zuidwesthoek van de voorgevel,
// RD 200068,16 / 471945,57, ligt op u = 0, v = 0. De oorsprong ligt op het midden van de zaal (u = 4,65, v = 3,01); het model
// staat in x = u - 4,65, y = v - 3,01, de voorgevel kijkt naar -x.
// Hoogtes ten opzichte van het maaiveld; dat ligt in het AHN (dtm_05m) op NAP +5,57 tot +5,76 rond het gebouw, de modelnul op +5,65.
const slug='rehoboth-teuge',G0=5.65,B=-.3,UO=4.65,VO=3.01;
const C0=[200068.16,471945.574],A=Math.atan2(-4.417,8.34),ax=[Math.cos(A),Math.sin(A)],nx=[-ax[1],ax[0]];
const O=[+(C0[0]+UO*ax[0]+VO*nx[0]).toFixed(2),+(C0[1]+UO*ax[1]+VO*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// z <= a x + b y + c voor elk vlak [a, b, c]; keep z >= ... met 'above'.
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const above=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([-a/n,-b/n,1/n],c/n)}return s};
const rect=(x0,y0,x1,y1)=>[[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
const at=(poly,z)=>poly.map(([x,y])=>[x,y,z]);

// Zaal (BAG): voorgevel op u = 0, achtergevel op u = 9,3 (BAG 9,16 tot 9,44), zijgevels op v = 0 en 6,02. Zadeldak met helling
// 0,96 (43,8 graden; 3D BAG 0,95 en 0,97, AHN 0,95-1,0) tot de nok op NAP +12,30 (3D BAG 12,29-12,31, AHN 12,2-12,3) midden op
// v = 3,01; het dakvlak snijdt de zijgevels op +9,41 (3D BAG 9,38-9,41).
const X0=-4.65,X1=4.65,HW=3.01,K=.96,R=12.30-G0,E=R-K*HW;
const roofs=[[0,K,R],[0,-K,R]];
const nave=trim(prism(rect(X0,-HW,X1,HW),B,20),roofs);
// Overstek langs de zijgevels: 0,35 m (foto's: bakgoot met gele gootlijst), onderkant onder 45 graden vanaf E - 1,0 aan de muur.
const DS=.35;
const eaves=[-1,1].map(s=>{const yw=s*(HW-.1),yo=s*(HW+DS);
  return trim(hull([...at([[X0,yw],[X1,yw]],E-1.1),...at([[X0,yo],[X1,yo]],E-1.0+DS),...at([[X0,yo],[X1,yo],[X0,yw],[X1,yw]],R+1)]),roofs)});
// Windveren: het dak steekt 0,35 m voor de voorgevel uit (foto's; AHN-dak tot u = -0,5) en 0,2 m achter de achtergevel; de
// dakplaat is aan de buitenrand 0,35 m dik en de onderkant loopt onder 54 graden terug naar de gevel.
const verge=(xw,d,s)=>[-1,1].map(side=>{const xo=xw+s*d,y0=side<0?-HW-DS:-.1,y1=side<0?.1:HW+DS;
  const p=trim(prism(rect(Math.min(xo,xw-s*.05),y0,Math.max(xo,xw-s*.05),y1),B,20),roofs);
  // onderkant z >= R - K|y| - 0,35 - s (xo - x)
  return above(p,[[s*1,-side*K,R-.35-s*xo]])});
const verges=[...verge(X0,.35,-1),...verge(X1,.2,1)];
// Schoorsteen aan de noordkant van de achtergevel (foto 2019; AHN-piek NAP +11,8 op u = 9,0, v = 5,5), 0,9 x 0,9 m.
const chimney=prism(rect(3.95,2.14,4.85,3.04),B,11.8-G0);

// Aanbouw 1936 (BAG): u = 9,2 tot 13,6, v = 0,31 tot 7,41 (aan de noordkant 1,39 m breder dan de zaal), plat dak op NAP +9,35
// (AHN 9,2-9,4; 3D BAG 9,05-9,53). Aanbouw 1976 (BAG): u = 13,5 tot 15,77, v = 2,16 tot 5,31, plat dak op NAP +8,95 (AHN 8,8-9,1).
const annex36=prism(rect(4.55,.31-VO,13.6-UO,7.41-VO),B,9.35-G0);
const annex76=prism(rect(13.5-UO,2.16-VO,15.77-UO,5.31-VO),B,8.95-G0);

let solid=union([nave,...eaves,...verges,chimney,annex36,annex76]);

// Vensters en deuren als blinde nissen, 0,35 m diep, met een spitse bovenkant van 45 graden (printbaar): rondboogvensters in de
// voorgevel (0,95 m) en de zijgevels (zuid: één brede van 1,0 m en twee smalle van 0,7 m; noord: drie van 0,75 m), de ingang
// met bovenlicht en boogtrommel (1,2 m), het halfronde venster in de geveltop, en de gekoppelde ramen en de deur van de aanbouw.
// Maten van de frontale foto (138 px/m op de voorgevel) en de zijfoto's.
// wall: 'S' (y = -HW, naar -y), 'N' (y = +HW), 'W' (x = X0, naar -x); c = positie langs de gevel.
const niche=(face,c,w,z0,z1,depth=.35)=>{const r=w/2,p=[];
  for(const [a,b] of [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]])for(const d of [-.05,depth])p.push([a,d,b]);
  const [x,y,rot]=face;return hull(p).rotate([0,0,rot]).translate([x+(rot===0||rot===180?c:0),y+(rot===90||rot===-90?c:0),0])};
// local d (depth) points along +y before rotation; rot 0 => into +y (south wall at y = -HW), 180 => into -y (north wall),
// -90 => into +x (west wall).
const S=(y)=>[0,y,0],N=(y)=>[0,y,180],W=(x)=>[x,0,-90];
const cuts=[];
for(const [x,w,z0] of [[-1.8,1.0,1.1],[1.3,.7,1.35],[3.29,.7,1.35]])cuts.push(niche(S(-HW),x,w,z0,3.0));
for(const x of [-1.8,1.3,3.29])cuts.push(niche(N(HW),x,.75,1.3,3.0));
cuts.push(niche(W(X0),-1.79,.95,1.0,2.95),niche(W(X0),1.82,.95,1.0,2.95),niche(W(X0),0,1.2,.05,3.1),niche(W(X0),0,1.0,4.55,5.3));
// Aanbouw 1936: zuidgevel (y = -2,70) gekoppelde ramen op u = 10,3; noordgevel (y = 4,40) ramen op u = 11,2; deur in de westgevel
// van het noordelijke uitstek (x = 4,55, y = 3,01 tot 4,40).
cuts.push(niche(S(.31-VO),10.3-UO,1.1,1.1,2.75),niche(N(7.41-VO),11.2-UO,1.0,1.0,2.7),niche(W(4.55),3.72,.85,.05,2.4));
solid=solid.subtract(union(cuts));

if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,5-1 m buiten de gevels: voorgevel, beide zijgevels van zaal en aanbouw, achterkant.
const groundSamplePoints=[[-5.4,-2.2],[-5.4,2.2],[-3,-3.8],[1,-3.8],[4,-3.8],[7,-3.5],[-3,3.8],[1,3.8],[7,5.2],[9.6,-1.6],[9.6,3.2],[11.9,.7]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Rehoboth Teuge',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints,
  replacesBuildings:['NL.IMBAG.Pand.0285100000107059'],
  description:'Kleine zaalkerk (1907) onder een zadeldak met windveren, voorgevel met ingang naar de Rijksstraatweg (-x), platte aanbouwen uit 1936 en 1976 achter de zaal; oorsprong midden in de zaal.',
  realWorld:{groundNapM:G0,ridgeNapM:12.30,eavesWallNapM:+(E+G0).toFixed(2),roofPitchDeg:43.8,chimneyTopNapM:11.8,annex1936RoofNapM:9.35,annex1976RoofNapM:8.95,naveLengthM:9.3,naveWidthM:6.02},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/523350','https://www.wikidata.org/wiki/Q17600654','https://commons.wikimedia.org/wiki/Category:Rehoboth,_Teuge','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0285100000107059','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
