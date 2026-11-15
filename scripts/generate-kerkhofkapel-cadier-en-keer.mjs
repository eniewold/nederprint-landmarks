import {union,hull,prism,rect,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Kerkhofkapel Cadier en Keer (kruiswegpark bij het Missiehuis, gemeente Eijsden-Margraten, Limburg), rijksmonument 491726:
// bidkapel en grafkapel van rond 1892 (BAG-bouwjaar 1894). Register: "vrijstaande kapel twee verdiepingen (kapel op grafkelder)
// met een rechthoekige plattegrond, in een bouwlaag en met een zadeldak met leien in Maasdekking"; baksteen en mergel,
// rondboogdeur en rondboogvensters, topgevel met een rondboogvormige nis en een kruis, mergel op de hoeken, rond vensters en deur
// en onder de daklijst. De kapel staat op de rand van het Maasdal: het maaiveld loopt van de voorgevel (zuidoost, NAP +108,45)
// 3,35 m af naar de achtergevel (noordwest, NAP +105,10), zodat de grafkelder achter en opzij boven het maaiveld uitkomt.
// Stelsel: x langs de nok naar de voorgevel (zuidoost, -36,1° vanaf oost; BAG-langsgevels -36,1°, 3D BAG-dakvlakken -37°),
// y haaks naar het noordnoordoosten; (0, 0) op RD 180891,99 / 316575,15, midden in de BAG-contour. z boven NAP +105,10, het
// maaiveld achter de kapel (AHN-DTM 105,04..105,20).
const slug='kerkhofkapel-cadier-en-keer',B=-.3,G=105.10,O=[180891.99,316575.15],ANG=-36.125*Math.PI/180;
const axis=[+Math.cos(ANG).toFixed(6),+Math.sin(ANG).toFixed(6)];
const nap=z=>+(z-G).toFixed(3);
const roofed=(poly,planes,z=30)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const at=(r,z)=>r.map(([x,y])=>[x,y,z]);

// Zaal volgens de BAG-contour: 8,17 m lang en 4,81 m breed. Zadeldak van 35,4° (3D BAG 35,3 en 35,6°) met de nok op NAP +113,72
// (AHN-DSM 113,6..113,74 langs de hele nok), dus de goot langs de muren op NAP +112,01 (3D BAG-dakrand 111,88..112,10).
const L=4.085,W=2.405,FL=nap(108.45),R=nap(113.72),K=Math.tan(35.4*Math.PI/180),EV=R-K*W;
const nave=roofed(rect(-L,-W,L,W),[[0,-K,R],[0,K,R]]);
// Bakgoot met de mergel daklijst langs beide langsgevels: 0,3 m overstek, bovenkant op de goot, kraag van 45° eronder.
const gutter=hull([...at(rect(-L,-W,L,W),EV-.55),...at(rect(-L,-W-.3,L,W+.3),EV-.25),...at(rect(-L,-W-.3,L,W+.3),EV)]);
// Mergel hoekblokken op de vier hoeken als hoekpilasters: 0,6 m langs elke gevel en 0,3 m uitspringend (in het echt ongeveer
// 0,05 m; opgehoogd zodat ze op 1:1000 te zien zijn), tot vlak onder de goot.
const quoin=(sx,sy)=>{const x0=sx>0?L-.6:-L-.3,x1=sx>0?L+.3:-L+.6,y0=sy>0?W-.6:-W-.3,y1=sy>0?W+.3:-W+.6;return prism(rect(x0,y0,x1,y1),B,EV-.05)};
const quoins=[quoin(1,1),quoin(1,-1),quoin(-1,1),quoin(-1,-1)];
// Klokkengevel op de top van de voorgevel (foto recht van voren, geschaald op de gevelbreedte van 4,81 m): bakstenen schacht van
// 1,12 m breed en 0,9 m diep, gelijk met de voorgevel, met een mergel afdekplaat die onder 45° 0,06 m uitkraagt; bovenkant
// NAP +114,75 (AHN-DSM 114,72 boven de voorgevel).
const BT=nap(114.75),bw=.56,bx0=L-.9;
const bell=union([prism(rect(bx0,-bw,L,bw),R-1.2,BT-.2),hull([...at(rect(bx0,-bw,L,bw),BT-.25),...at(rect(bx0-.06,-bw-.06,L+.06,bw+.06),BT-.19),...at(rect(bx0-.06,-bw-.06,L+.06,bw+.06),BT)])]);
// Mergel deuromlijsting om de rondboogdeur: 2,2 m breed, 0,2 m voor de gevel, met een spitse bovenkant tot de goothoogte.
const portal=hull([[L-.01,-1.1,B],[L+.2,-1.1,B],[L-.01,1.1,B],[L+.2,1.1,B],[L-.01,-1.1,EV-1.15],[L+.2,-1.1,EV-1.15],[L-.01,1.1,EV-1.15],[L+.2,1.1,EV-1.15],[L-.01,0,EV],[L+.2,0,EV]]);
let solid=union([nave,gutter,...quoins,bell,portal]);

// Blinde nissen met een spitse top van 50°: n = uitwendige normaal van de muur in (x, y), c = punt op het muurvlak.
const niche=(cu,cv,nu,nv,w,z0,z1,depth=.35)=>{const r=w/2,tu=-nv,tv=nu,p=[];for(const [a,b] of [[-r,z0],[r,z0],[r,z1-1.2*r],[0,z1],[-r,z1-1.2*r]])for(const d of [.4,-depth])p.push([cu+tu*a+nu*d,cv+tv*a+nv*d,b]);return hull(p)};
const cuts=[];
// Langsgevels: drie paren rondboogvensters per gevel (foto's van het zuidzuidwesten en het noordnoordoosten), vensters van 0,45 m
// met een penant van 0,3 m, 1,5 tot 2,95 m boven de vloer op het niveau van de voorgevel.
for(const x of [-2.45,0,2.45])for(const d of [-.375,.375])cuts.push(niche(x+d,W,0,1,.45,FL+1.5,FL+2.95,.3),niche(x+d,-W,0,-1,.45,FL+1.5,FL+2.95,.3));
// Voorgevel: deur van 1,4 m met rondboog tot 3,15 m boven de drempel (als spitse nis), 0,55 m diep in omlijsting en gevel.
cuts.push(niche(L+.2,0,1,0,1.4,FL,FL+3.15,.55));
// De open rondboognis in de klokkengevel (0,37 m breed) blijft dicht: als blinde nis laat hij twee stijlen van 0,33 m over die de
// export onder de afdekplaat tot 0,8 m verdikt, zodat de nis toch weer volloopt.
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(downFaces(solid,B));

// Maaiveldpunten 0,8..0,9 m buiten de muren: langs beide langsgevels bij elk vensterpaar, achter de achtergevel en voor de
// voorgevel. De lader neemt de laagste, en dat is het maaiveld achter de kapel.
const groundSamplePoints=[...[-2.45,0,2.45].flatMap(x=>[[x,3.25],[x,-3.25]]),[-4.95,-1.5],[-4.95,0],[-4.95,1.5],[5.0,-1.6],[5.0,1.6]];
await writeLandmark({slug,base:B,nodes:[['building:kapel',solid]],catalog:{name:'Kerkhofkapel Cadier en Keer',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints,
  replacesBuildings:['NL.IMBAG.Pand.0936100000005988'],
  description:'Bid- en grafkapel van rond 1892: bakstenen zaal op een grafkelder onder een leien zadeldak, mergel hoekblokken en daklijst, deuromlijsting en klokkengevel op de voorgevel; oorsprong midden in de zaal, X-as langs de nok naar de voorgevel (zuidoost), z boven NAP +105,10 (maaiveld achter de kapel, voorgevel NAP +108,45).',
  realWorld:{groundRearNapM:G,groundFrontNapM:108.45,eavesNapM:+(G+EV).toFixed(2),ridgeNapM:113.72,roofPitchDeg:35.4,lengthM:8.17,widthM:4.81,bellGableTopNapM:114.75,built:1892},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/491726','https://nl.wikipedia.org/wiki/Kerkhofkapel_(Cadier_en_Keer)','https://commons.wikimedia.org/wiki/Category:Kerkhofkapel,_Cadier_en_Keer','https://www.wikidata.org/wiki/Q17456655','https://www.openstreetmap.org/way/277126416','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0936100000005988','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
