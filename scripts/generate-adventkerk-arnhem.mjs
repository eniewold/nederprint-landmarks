import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Adventkerk Arnhem (Parkstraat 46): het rechter herenhuis van een blok van twee (Parkstraat 46-48, rijksmonument 516917,
// circa 1880-1890, eclectisch met neorenaissance-invloeden), sinds lang kerkgebouw van de Zevende-dags Adventisten. Souterrain,
// bel-etage, verdieping en zolder onder een afgeplat schilddak; vier vensterassen, de tweede van links (gezien van de straat)
// risaleert met de ingang op een bordestrap en een balkon erboven; twee dakkapellen met fronton in het voorschild; achter een
// moderne aanbouw met plat dak (dakterras). Alleen BAG-pand 0202100000244539 (nr. 46); nr. 48 (oost) en nr. 44 (west) blijven PDOK.
// Stelsel: u langs de voorgevel naar het oostnoordoosten (RD 73,4 graden, uit de BAG-voorgevel), v naar de straat (noordnoordwest);
// u = 0 / v = 0 op RD 191614,4 / 443791,0; z = 0 op NAP +13,1, het maaiveld rondom (AHN-DTM 13,0..13,3, 3D BAG 12,95).
const slug='adventkerk-arnhem',B=-.3,NAP=13.1,O=[191614.4,443791.0],axis=[.95846,.28524];
const nap=z=>+(z-NAP).toFixed(3);
// Dakvlakken als z <= a u + b v + c.
const roofed=(poly,planes,z=30)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};

// Hoofdhuis (BAG: voorgevel v = 5,6, achtergevel v = -7,06, westelijke scheidingsmuur met nr. 44 op u = -3,76, oostelijke met
// nr. 48 op u = 7,15). Afgeplat schilddak (AHN-DSM 0,5 m en 3D BAG LoD2.2):
// - voorschild 52 graden vanaf de voorgevel (DSM 25,3 op v = 5, 26,0 op 4,5, 26,3 op 4);
// - achterschild 49 graden (3D BAG) van de goot op NAP +23,6 (3D BAG 23,49..23,70) tot de afplatting;
// - westschild 54 graden (3D BAG) van NAP +23,7 op de scheidingsmuur; in het DSM een kilgoot op NAP +24,6 tegen het hogere dak
//   van nr. 44, het oosten loopt door in het dak van nr. 48 en is op de scheidingsmuur recht afgesneden;
// - afplatting als flauwe piramide naar het midden van het blok: NAP +26,9 op v = -0,5 / u = 7,2, 26,35 aan de voorkant en
//   26,4 aan de achterkant (DSM), 26,35 bij de westelijke knik (6,5 graden naar voor en achter, 3,5 graden naar het westen).
const FRONT=5.6,REAR=-7.06,CORNICE=nap(25.0);
const house=roofed([[-3.76,FRONT],[7.15,FRONT],[7.27,REAR],[-3.91,REAR]],[
  [0,-1.3,CORNICE-.1+1.3*5.0],          // voorschild
  [0,1.15,nap(23.6)-1.15*REAR],         // achterschild
  [1.38,0,nap(23.7)+1.38*3.76],         // westschild
  [0,-.115,nap(26.9)-.115*.5],          // afplatting voor
  [0,.11,nap(26.9)+.11*.5],             // afplatting achter
  [.06,0,nap(26.9)-.06*7.2]]);          // afplatting west
// Voorgevel met hoofdgestel: de gevel loopt als lijstgevel op tot NAP +25,0 (foto van voren: kroonlijst 11,9 m boven het maaiveld,
// dakkapellen 1,4 m daarboven; DSM-pieken van de kapellen op NAP +26,3); het voorschild begint achter de kroonlijst.
const facade=prism(rect(-3.76,4.9,7.15,FRONT),B,CORNICE);
// Risaliet van de tweede as (foto: 2,3 m breed, geschat 0,3 m voor de gevel) tot in het hoofdgestel, met de ingang.
const RIS=[1.5,3.8],RF=FRONT+.3;
const risalit=prism(rect(RIS[0],FRONT-.2,RIS[1],RF),B,CORNICE);
// Kroonlijst: 0,4 m uitkraging op een schuine kraag van 45 graden, ook om het risaliet.
const cornice=(u0,u1,f,d=.4,h=.8)=>hull([[u0,f-.05,CORNICE-h-d],[u1,f-.05,CORNICE-h-d],[u0,f+d,CORNICE-h],[u1,f+d,CORNICE-h],[u0,f+d,CORNICE],[u1,f+d,CORNICE],[u0,f-.05,CORNICE],[u1,f-.05,CORNICE]]);
// Cordonlijst onder de vensters van de verdieping (0,25 m, kraag 45 graden) en de gepleisterde plint van het souterrain tot de
// bel-etage met een schuine waterlijst.
const cordon=(u0,u1,f)=>hull([[u0,f-.05,5.05],[u1,f-.05,5.05],[u0,f+.25,5.3],[u1,f+.25,5.3],[u0,f+.25,5.6],[u1,f+.25,5.6],[u0,f-.05,5.6],[u1,f-.05,5.6]]);
const plinth=(u0,u1,f)=>hull([[u0,f-.05,B],[u1,f-.05,B],[u0,f+.2,B],[u1,f+.2,B],[u0,f+.2,1.8],[u1,f+.2,1.8],[u0,f-.05,2.05],[u1,f-.05,2.05]]);
// Bordestrap tussen gepleisterde muurtjes recht voor de deur (register; foto's van de straat): bordes op de bel-etage (+2,0 m),
// trap naar de straat (DTM-gat tot v = 7,5..8).
const stoop=union([prism(rect(RIS[0]+.15,RF-.05,RIS[1]-.15,6.6),B,2.0),hull([[RIS[0]+.15,6.55,B],[RIS[1]-.15,6.55,B],[RIS[0]+.15,6.55,2.0],[RIS[1]-.15,6.55,2.0],[RIS[0]+.15,7.9,B],[RIS[1]-.15,7.9,B]])]);
// Balkon boven de deur op consoles (als kraag van 45 graden); de houten balustrade is weggelaten (leuning).
const balcony=hull([[RIS[0]+.1,RF-.05,4.75],[RIS[1]-.1,RF-.05,4.75],[RIS[0]+.1,RF+.9,5.6],[RIS[1]-.1,RF+.9,5.6],[RIS[0]+.1,RF+.9,5.95],[RIS[1]-.1,RF+.9,5.95],[RIS[0]+.1,RF-.05,5.95],[RIS[1]-.1,RF-.05,5.95]]);
// Twee houten dakkapellen met pilasters en fronton boven de ingangsas en de as ernaast (foto van voren: 1,6..1,75 m breed, top
// 1,4 m boven de kroonlijst; DSM-pieken op u 2,5 en 5,5).
const dormer=uc=>{const w=.85,f=FRONT-.15,b=3.2,e=nap(25.95),t=nap(26.45);
  return union([prism(rect(uc-w,b,uc+w,f),9.5,e),hull([[uc-w,b,e],[uc+w,b,e],[uc-w,f,e],[uc+w,f,e],[uc,b,t],[uc,f,t]])])};
// Schoorstenen op de scheidingsmuren (DSM-pieken NAP +27,0..27,2 op de kilgoot met nr. 44 en 27,4..27,6 op de muur met nr. 48;
// het 0,5 m-raster vlakt de toppen af, dus 0,2..0,3 m hoger).
const chimney=(u0,v0,top)=>prism(rect(u0,v0,u0+.9,v0+.9),8,nap(top));
// Achteraanbouw (BAG v -7,06..-10,86) met plat dak / dakterras op NAP +19,5 (3D BAG 19,46..19,53, DSM 19,5).
const annex=prism([[-3.91,REAR+.2],[7.27,REAR+.2],[7.28,-8.41],[7.29,-10.86],[-3.44,-10.84],[-3.45,-8.57],[-3.93,-8.55]],B,nap(19.5));

let solid=union([house,facade,risalit,cornice(-3.76,7.15,FRONT),cornice(RIS[0],RIS[1],RF),cordon(-3.76,7.15,FRONT),cordon(RIS[0],RIS[1],RF),
  plinth(-3.76,7.15,FRONT),plinth(RIS[0],RIS[1],RF),stoop,balcony,dormer(2.65),dormer(5.65),
  chimney(-3.76,2.65,27.4),chimney(-3.76,-3.75,27.4),chimney(6.25,.85,27.7),chimney(6.25,-2.45,27.7),annex]);

// Vensters en deuren als blinde nissen van 0,35 m: rechthoekig van voren, het plafond loopt onder 45 graden de muur in zodat de
// nis zonder steun print. c = [u, v] op het gevelvlak, n = buitenwaartse normaal.
const niche=([u,v],n,w,z0,z1,depth=.35)=>{const t=[-n[1],n[0]],p=[];for(const s of [-w/2,w/2])for(const [e,top] of [[.1,z1+.1],[-depth,z1-depth]])for(const z of [z0,top])p.push([u+s*t[0]+e*n[0],v+s*t[1]+e*n[1],z]);return hull(p)};
const cuts=[];
// Voorgevel (foto van voren): vensterassen op u -2,3 / -0,2 / 5,68 en de ingangsas op 2,65. Bel-etage 1,25 x 2,5 m vanaf +2,5 m,
// verdieping 1,25 x 2,3 m vanaf +6,2 m, getoogde souterrainvensters 1,0 x 1,1 m in de plint; deur 1,3 x 2,5 m op het bordes,
// balkondeur 1,2 x 2,5 m.
for(const u of [-2.3,-.2,5.68])cuts.push(niche([u,FRONT],[0,1],1.25,2.5,5.0),niche([u,FRONT],[0,1],1.25,6.2,8.5),niche([u,FRONT+.2],[0,1],1.0,.3,1.4,.3));
cuts.push(niche([2.65,RF],[0,1],1.3,2.02,4.55),niche([2.65,RF],[0,1],1.2,6.0,8.5));
// Hoofdgestel: fries boven het risaliet met festoenen als ondiep veld.
cuts.push(niche([2.65,RF],[0,1],1.8,9.35,10.6,.3));
// Dakkapellen: stolpraam.
for(const u of [2.65,5.65])cuts.push(niche([u,FRONT-.15],[0,1],1.0,nap(25.0)+.1,nap(25.8),.3));
// Achtergevel boven de aanbouw (gewijzigd; drie vensters op de verdieping, geschat) en de aanbouw zelf: vensters op de
// bel-etage en een deur en vensters op tuinniveau (geschat, geen foto van de achterkant), één venster in de vrije oostzijde.
for(const u of [-1.2,1.8,4.8])cuts.push(niche([u,REAR],[0,-1],1.2,7.1,9.3));
for(const u of [-1.6,1.9,5.2])cuts.push(niche([u,-10.85],[0,-1],1.4,3.4,5.6),niche([u,-10.85],[0,-1],1.2,.3,2.6));
cuts.push(niche([7.285,-9.7],[1,0],1.0,3.4,5.6));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());

// groundOffsetMetres -0,5: met -0,3 lag de voet in de export maar 0,40 m (mediaan) onder het PDOK-maaiveld binnen de muren.
// Maaiveldpunten 0,6..0,8 m buiten de gevels: voortuin (naast de trap), achtertuin en langs de vrije zijden van de aanbouw
// (AHN-DTM overal NAP +13,0..13,3).
const groundSamplePoints=[[-3,6.3],[.4,6.3],[5.6,6.3],[6.6,6.3],[-2.5,-11.6],[1.5,-11.6],[6,-11.6],[8,-9.2],[8,-10.4],[-4.2,-9.6]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Adventkerk Arnhem',origin:O,xAxis:axis,groundOffsetMetres:-.5,groundSamplePoints,
  replacesBuildings:['NL.IMBAG.Pand.0202100000244539'],
  description:'Herenhuis Parkstraat 46 (circa 1880-1890), kerkgebouw van de Zevende-dags Adventisten: lijstgevel met kroonlijst, risaliet met bordestrap en balkon, afgeplat schilddak met twee dakkapellen en schoorstenen, platte achteraanbouw; X langs de voorgevel naar het oostnoordoosten, Y naar de straat, oorsprong in het hoofdhuis op NAP +13,1.',
  realWorld:{groundNapM:NAP,corniceNapM:25.0,rearEavesNapM:23.6,roofTopNapM:26.9,dormerTopNapM:26.45,chimneyTopNapM:27.7,annexRoofNapM:19.5,frontWidthM:10.91,depthM:16.47},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/516917','https://www.wikidata.org/wiki/Q17593146','https://www.openstreetmap.org/way/266772518','https://commons.wikimedia.org/wiki/File:Arnhem_Rijksmonument_516917_Parkstraat_46.JPG','https://commons.wikimedia.org/wiki/File:Overzicht_evenzijde_-_Arnhem_-_20025530_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Overzicht_evenzijde_-_Arnhem_-_20025529_-_RCE.jpg','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0202100000244539','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
