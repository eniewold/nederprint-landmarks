import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Doopsgezinde Kerk (Vermaning) Winterswijk, Torenstraat 4: schuilkerk uit 1711 met het uiterlijk van een pakhuis,
// rijksmonument 39059. Bakstenen zaal op een bijna vierkante plattegrond onder een steil tentdak (leien, nu pannen) met één
// top en een haan; geprofileerde bakstenen waterlijst rond de muren, rondbogige vensters. De gepleisterde voorgevel (zuidoost)
// heeft een ingang met bovenlicht en twee vensters; de achtergevel (noordwest) twee vensters tussen hoekpijlers met een
// lessenaarskapje; de straatgevel (zuidwest, Torenstraat) is blind, met dichtgezette boogvensters in het metselwerk.
// Eén BAG-pand (0294100000397761, bouwjaar 1700) met de kerk en een laag aanbouwtje voor de oosthoek.
// Gebouwstelsel: u langs de langsgevels van noordwest naar zuidoost (-38,09 graden in RD, de richting van de BAG-gevels),
// v 90 graden linksom (noordoost). De westhoek van de straatgevel, RD 246537,65 / 443455,42, ligt op u = 0, v = 0.
// De oorsprong ligt midden in de zaal (u = 6,185, v = 4,18); het model staat in x = u - 6,185, y = v - 4,18; de voorgevel
// kijkt naar +x, de straatgevel naar -y.
// Hoogtes ten opzichte van het maaiveld: AHN dtm_05m NAP +35,55 tot +35,65 langs de straatgevel, +35,88 op het voorplein,
// +35,8 tot +36,3 in de tuin en de steeg achter en naast de kerk (3D BAG-grondvlak 35,48); de modelnul op NAP +35,65.
const slug='doopsgezinde-kerk-winterswijk',G0=35.65,B=-.3,UO=6.185,VO=4.18;
const C0=[246537.65,443455.42],A=-38.09*Math.PI/180,ax=[Math.cos(A),Math.sin(A)],nx=[-ax[1],ax[0]];
const O=[+(C0[0]+UO*ax[0]+VO*nx[0]).toFixed(2),+(C0[1]+UO*ax[1]+VO*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// z <= a u + b v + c voor elk vlak [a, b, c].
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const ring=(r,z)=>r.map(([u,v])=>[u,v,z]);
const grow=([[u0,v0],,[u1,v1]],d)=>rect(u0-d,v0-d,u1+d,v1+d);

// Zaal (BAG): u = 0,75 tot 11,62, v = 0 tot 8,36. Tentdak met één top op het midden (3D BAG: één top op u = 5,9, v = 3,9, NAP
// +51,5 tot +51,8; AHN 51,3 op de top) op NAP +51,60. Hellingen uit een vlakfit op het AHN-DSM: langsgevels 65,4-65,6 graden
// (3D BAG 65,2-65,5), kopgevels 57,9-59,4 graden (3D BAG 58,1-59,1). Gelijke goothoogte rondom op NAP +42,60 (gemiddelde van de
// vier gefitte dakvlakken op de muurlijn: 42,2 tot 43,1); daarmee helling 2,153 (65,1 graden) en 1,656 (58,9 graden).
const W=rect(.75,0,11.62,8.36),UC=(.75+11.62)/2,VC=4.18,TOP=51.60-G0,E=42.60-G0,KV=(TOP-E)/(8.36/2),KU=(TOP-E)/((11.62-.75)/2);
const roof=[[KU,0,TOP-KU*UC],[-KU,0,TOP+KU*UC],[0,KV,TOP-KV*VC],[0,-KV,TOP+KV*VC]];
const hall=trim(prism(W,B,20),roof);
// Dakoverstek (AHN: dakrand 0,3-0,4 m buiten de BAG-gevels, foto's: goot op een klossenlijst): 0,3 m, onderkant op 0,3 m
// buiten de muur op 0,85 m onder de goot, met een kraag onder 45 graden terug naar de muur.
const DS=.3,EU=E-.85;
const eaves=trim(hull([...ring(W,EU-DS),...ring(grow(W,DS),EU),...ring(grow(W,DS),20)]),roof);
// Waterlijst rondom (register: "geprofileerde bakstenen waterlijsten"; foto's: op circa 4 m, onder de vensters van voor- en
// achtergevel en op de kap van de zuidpijler): 0,25 m uitspringend, boven- en onderkant onder 45 graden.
const ledge=hull([...ring(W,3.85),...ring(grow(W,.25),4.1),...ring(W,4.35)]);

// Hoekpijlers van de achtergevel (BAG: u = 0 tot 0,75, v = 0 tot 0,89 en 7,69 tot 8,36; foto RCE 20215370): tot 6,2 m, met een
// pannen lessenaarskapje onder 45 graden dat tegen de dakrand aanloopt.
const pier=(v0,v1)=>union([prism(rect(0,v0,1.0,v1),B,6.2),hull([[0,v0,6.2],[0,v1,6.2],[1.0,v0,6.2],[1.0,v1,6.2],[.75,v0,6.95],[.75,v1,6.95],[1.0,v0,6.95],[1.0,v1,6.95]])]);
// Zuidpijler voor de voorgevel (BAG: u = 11,62 tot 12,50, v = 0 tot 1,04): de straatgevel loopt onder de waterlijst 0,88 m door
// voor de voorgevel; tot 3,9 m met een stenen afdekking die naar de gevel oploopt (foto's 2009 en 2023).
const southPier=union([prism(rect(11.5,0,12.5,1.04),B,3.9),hull([[11.5,0,3.9],[11.5,1.04,3.9],[12.5,0,3.9],[12.5,1.04,3.9],[11.5,0,4.3],[11.5,1.04,4.3]])]);
// Aanbouwtje voor de oosthoek (BAG-deel u = 11,6 tot 15,5, v = 6,3 tot 9,7): zadeldak met de nok langs u op v = 8,0 en NAP
// +39,27 (3D BAG; AHN 39,1-39,2), hellingen 34 graden (3D BAG 34,0-34,5), goten op 2,5 m.
const annexPoly=[[11.5,6.29],[15.46,6.53],[15.05,9.69],[11.5,9.57]],AR=39.27-G0,AK=.675;
const annex=trim(prism(annexPoly,B,10),[[0,AK,AR-AK*8.0],[0,-AK,AR+AK*8.0]]);

let solid=union([hall,eaves,ledge,pier(0,.89),pier(7.69,8.36),southPier,annex]);

// Vensters, deuren en dichtgezette vensters als blinde nissen met een spitse bovenkant van 45 graden (de rondbogen zijn zo
// benaderd). niche(u, v, hoek, breedte, z0, z1, diepte): (u, v) op het geveloppervlak, hoek = richting de muur in.
const niche=(u,v,ang,w,z0,z1,depth=.35)=>{const r=w/2,p=[];
  for(const [a,b] of [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]])for(const d of [-.6,depth])p.push([a,d,b]);
  return hull(p).rotate([0,0,ang-90]).translate([u,v,0])};
const cuts=[];
// Voorgevel (zuidoost, u = 11,62): ingang met rondboogbovenlicht in het midden tot onder de waterlijst (1,4 m, 0-3,7 m) en twee
// rondboogvensters boven de waterlijst (1,0 m, 4,4-6,1 m) op een kwart en driekwart van de gevel (foto's 1958, 2009, 2023).
cuts.push(niche(11.62,VC,180,1.4,0,3.7));
for(const v of [2.2,6.2])cuts.push(niche(11.62,v,180,1.0,4.4,6.1));
// Achtergevel (noordwest, u = 0,75, tussen de pijlers): twee rondboogvensters boven de waterlijst (foto RCE 20215370).
for(const v of [2.4,5.96])cuts.push(niche(.75,v,0,1.0,4.4,6.1));
// Straatgevel (zuidwest, v = 0): blind; drie dichtgezette rondboogvensters, in het metselwerk als boogomtrek zichtbaar (foto's
// 1958 en 2023), als ondiepe nis van 0,3 m.
for(const u of [2.6,6.2,9.8])cuts.push(niche(u,0,90,1.0,4.4,6.1,.3));
// Zijgevel aan de vluchtsteeg (noordoost, v = 8,36): de vluchtdeur (reliwiki: nog aan de buitenkant zichtbaar), 1,1 m, 0-2,4 m.
cuts.push(niche(2.0,8.36,-90,1.1,0,2.4,.3));
solid=solid.subtract(union(cuts)).translate([-UO,-VO,0]);

if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,5-1 m buiten de gevels: drie langs de straatgevel, twee langs de steeg, twee achter de achtergevel en drie op
// het voorplein (voor de ingang en voor de zuidpijler).
const groundSamplePoints=[[-4.2,-4.9],[-.2,-4.9],[3.8,-4.9],[-4.2,4.9],[-.2,4.9],[-6.9,-2.2],[-6.9,1.8],[6.2,-1.2],[6.2,.8],[7.0,-3.7]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Doopsgezinde Kerk Winterswijk',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints,
  replacesBuildings:['NL.IMBAG.Pand.0294100000397761'],
  description:'Schuilkerk uit 1711: bakstenen zaal onder een steil tentdak met één top, waterlijst, hoekpijlers, gepleisterde voorgevel (+x) met ingang en rondboogvensters, blinde straatgevel (-y) en laag aanbouwtje; oorsprong midden in de zaal.',
  realWorld:{groundNapM:G0,eavesNapM:+(E+G0).toFixed(2),roofTopNapM:+(TOP+G0).toFixed(2),pitchLongSidesDeg:+(Math.atan(KV)*180/Math.PI).toFixed(1),pitchEndsDeg:+(Math.atan(KU)*180/Math.PI).toFixed(1),hallM:[+(11.62-.75).toFixed(2),8.36],annexRidgeNapM:39.27},
  sources:['https://reliwiki.nl/index.php/Winterswijk,_Torenstraat_3_-_Doopsgezinde_Kerk','https://monumentenregister.cultureelerfgoed.nl/monumenten/39059','https://commons.wikimedia.org/wiki/Category:Schuilkerk_(Winterswijk)','https://www.openstreetmap.org/way/275450594','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0294100000397761','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
