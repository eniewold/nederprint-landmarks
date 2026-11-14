import {union,hull,prism,rect,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// De Verbinding (tot 2021 de Gereformeerde Kerk, sinds 1945 vrijgemaakt, nu NGK) in Hoogkerk, gemeente Groningen, Hoendiep 232.
// Kerk uit 1861, in 1908 uitgebreid met de huidige toren, in 1920 een oostvleugel (L-vorm), in 1960 verenigingsgebouw 't Anker aan
// de westkant en in 1990 een nieuwe oostvleugel: de huidige T-vorm, met een nieuw verenigingsgebouw op het parkeerterrein erachter
// (Reliwiki). Smalle voorkerk met een topgevel aan het Hoendiep, de vierkante toren midden in die gevel met een witte kroonlijst en
// een achtzijdige naaldspits met uitgezwaaide voet, een geel gemetseld ingangsportaal; daarachter een brede dwarsvleugel met een
// afgeplat zadeldak en topgevels aan beide koppen, een lager blok achter de kruising en platte zalen tot 47 m achter de straat.
// De kerk ligt in twee BAG-panden: 0014100010922166 (voorkerk, toren, oostarm en de oostelijke zalen) en 0014100010922165 (de
// westarm, de westelijke zalen en de pastorie uit 1908 links van de kerk). Beide panden zitten in het model.
// Stelsel: u langs de straatgevel naar het oostnoordoosten (RD 21,2° vanaf oost: BAG-gevels 20,6..21,5°), v haaks naar achteren;
// (u, v) = (0, 0) op RD 229170,0 / 581560,0. De oorsprong van het model ligt op de kruising van de nokken (u, v) = (0,4, 11,2);
// z boven NAP +0,10 (AHN-DTM voor de kerk en langs de zijkanten 0,05..0,35; het parkeerterrein achter ligt op -0,3).
const slug='de-verbinding-groningen',B=-.3,G=.1,U0=.4,V0=11.2,A=21.2*Math.PI/180,axis=[+Math.cos(A).toFixed(6),+Math.sin(A).toFixed(6)];
const O=[+(229170+U0*axis[0]-V0*axis[1]).toFixed(3),+(581560+U0*axis[1]+V0*axis[0]).toFixed(3)];
const roofed=(poly,planes,z=30)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const nap=z=>z-G;

// Voorkerk (BAG u -4,2 .. 5,25, voorgevel v -3,03; het dak loopt door tot de achtergevel van de dwarsvleugel op v 16,65). Zadeldak
// van 46,4° (1,05 per m: 3D BAG-vlakken 46,3 en 45,7°, AHN-DSM 1,04..1,08), nok NAP +10,85 op u 0,3 (3D BAG 10,87 op u 0,2;
// AHN 10,8 op u 0,25), goten NAP +6,2 (west) en +5,8 (oost).
const S=1.05,R=nap(10.85),UR=.3,UW=-4.2,UE=5.25,VF=-3.03,VB=16.65;
const naveP=(d=0)=>[[S,0,R+d-S*UR],[-S,0,R+d+S*UR]];
const nave=roofed(rect(UW,VF,UE,VB),naveP());
// Opstaande gevelrand van de voorgevel: 0,45 m diep, 0,25 m boven het dakvlak (foto's 2016 en 2024: stenen afdekking).
const coping=roofed(rect(UW,VF,UE,VF+.45),naveP(.25));
// Dwarsvleugel (1920/1990): u -14,8 .. 14,3 (BAG en 3D BAG), zuidgevel v 4,94 (west) en 5,53 (oost), noordgevel v 16,65.
// Afgeplat zadeldak: twee vlakken van 45,6° (1,02 per m; AHN 1,0..1,07 aan beide armen) die op NAP +10,85 worden afgevlakt
// (3D BAG en AHN: een vlakke strook van v 10,3 tot 12,1); topgevels op beide koppen (geen schildvlakken in de 3D BAG of het AHN).
const ST=1.02,trP=(d=0)=>[[0,ST,nap(6.45)+d-ST*6],[0,-ST,nap(9.95)+d+ST*13],[0,0,R+d]];
const transept=union([roofed(rect(-14.8,4.94,UW+.2,VB),trP()),roofed(rect(UE-.2,5.53,14.3,VB),trP())]);
// Lager blok achter de kruising (3D BAG-vlakken met 47,3 en 43°, AHN-nok 8,45): u -3,85 .. 4,0, v tot 18,55, afgeplat op NAP +8,45
// tussen u -0,7 en 1,25, goten NAP +5,1 en +5,6.
const rear=roofed(rect(-3.85,VB-.2,4.0,18.55),[[1.05,0,nap(8.45)+1.05*.7],[-1.05,0,nap(8.45)+1.05*1.25],[0,0,nap(8.45)]]);

// Toren uit 1908 midden in de voorgevel: 2,88 m breed (BAG u -1,06 .. 1,82), 0,6 m voor de gevel (v -3,63), achterkant op v -0,75
// (AHN: vlak op 12,2..12,3 tussen v -3,5 en -1). Romp tot NAP +11,65, witte kroonlijst van 0,65 m hoog en 0,2 m uit op een kraag
// van 45° tot NAP +12,3 (AHN 12,2..12,3; foto Reliwiki: band van 0,65 m). Achtzijdige leien naaldspits met een uitgezwaaide voet
// (graat naar voren: foto's 2016), van 1,35 m straal op de kroonlijst naar 0,75 m op NAP +13,2 en de top op NAP +18,0 (frontale
// foto: 5,65 m boven de kroonlijst; AHN ziet de naald niet, hoogste punt 15,6). Het windhaantje is weggelaten.
const TU0=-1.06,TU1=1.82,TV0=-3.63,TV1=-.75,TC=[(TU0+TU1)/2,(TV0+TV1)/2],TS=nap(11.65),TK=nap(12.3),CO=.2;
const tower=prism(rect(TU0,TV0,TU1,TV1),B,TS);
const ring=(r,z,n=8,ph=0)=>Array.from({length:n},(_,k)=>[TC[0]+r*Math.cos(ph+2*Math.PI*k/n),TC[1]+r*Math.sin(ph+2*Math.PI*k/n),z]);
const sq=(o,z)=>[[TU0-o,TV0-o,z],[TU1+o,TV0-o,z],[TU1+o,TV1+o,z],[TU0-o,TV1+o,z]];
const cornice=hull([...sq(0,TS-.05),...sq(CO,TS+CO),...sq(CO,TK)]);
const spire=hull([...ring(1.35,TK-.05,8,Math.PI/2),...ring(.75,nap(13.2),8,Math.PI/2),[TC[0],TC[1],nap(18.0)]]);
// Geel gemetseld ingangsportaal voor de toren: 0,3 m uit, tot NAP +4,6 met een schuine stenen afdekking van 45° (foto's 2016).
const portal=hull([[TU0,TV0-.3,B],[TU1,TV0-.3,B],[TU0,TV0+.1,B],[TU1,TV0+.1,B],[TU0,TV0-.3,nap(4.6)],[TU1,TV0-.3,nap(4.6)],[TU0,TV0+.1,nap(5.0)],[TU1,TV0+.1,nap(5.0)]]);
// Zij-ingang tussen voorkerk en oostarm (foto 2016 'zij-ingang (2)', BAG u 5,25 .. 7,19, v 3,83 .. 5,57): gemetseld blokje met een
// leien lessenaarsdak tegen de oostarm, van NAP +3,4 naar +4,3.
const sideEntry=roofed(rect(UE-.1,3.83,7.19,5.6),[[0,.5,nap(3.4)-.5*3.83]]);

// Pastorie uit 1908 (BAG-pand 0014100010922165): u -17,8 .. -6,0, v -5,19 .. 4,9 tegen de westarm. Afgeknot schilddak van 59,5°
// (1,7 per m; 3D BAG 57,7..59,3°) met de goot rondom op NAP +5,3 en het platte deel op +7,6. Midden in de straatgevel een dakkapel
// met fronton (foto Reliwiki 2024: 2,4 m breed; AHN tot 8,1).
const PU0=-17.8,PU1=-6.0,PV0=-5.19,PV1=4.97,PS=1.7,PE=nap(5.3);
const pastorie=roofed(rect(PU0,PV0,PU1,PV1),[[PS,0,PE-PS*PU0],[-PS,0,PE+PS*PU1],[0,PS,PE-PS*PV0],[0,-PS,PE+PS*PV1],[0,0,nap(7.6)]]);
const DC=-11.9,dormer=roofed(rect(DC-1.2,PV0,DC+1.2,-2.6),[[.667,0,nap(8.1)-.667*DC],[-.667,0,nap(8.1)+.667*DC]]).intersect(prism(rect(DC-1.2,PV0,DC+1.2,-2.6),nap(4.5),30));
const pastAnnex=prism(rect(-16.42,4.84,-14.7,6.34),B,nap(3.5));

// Platte zalen achter de kerk (3D BAG-dakvlakken; AHN 3,15..4,65): verenigingsgebouw uit 1990 en de rest van 't Anker (1960).
const halls=[
  prism(rect(-4.1,VB-.2,5.3,27.07),B,nap(3.17)),
  prism(rect(-4.05,27.0,6.15,33.06),B,nap(3.33)),
  prism([[-3.98,33.0],[7.37,33.0],[7.41,46.2],[1.1,46.2],[1.1,46.81],[-1.89,46.81],[-1.89,46.22],[-3.86,46.22]],B,nap(4.45)),
  prism([[-14.42,16.5],[-6.41,16.5],[-6.64,25.52],[-14.42,24.7]],B,nap(4.1)),
  prism([[-6.5,16.5],[-4.0,16.5],[-3.95,31.21],[-9.26,30.85],[-9.98,31.74],[-10.01,33.41],[-15.14,33.55],[-18.45,28.05],[-14.42,25.64],[-14.42,24.7],[-6.64,25.52]],B,nap(3.3)),
  prism([[-3.95,31.1],[-3.86,46.22],[-8.21,46.24],[-8.23,37.09],[-10.15,37.09],[-10.16,33.53],[-11.17,33.54],[-10.01,33.41],[-9.98,31.74],[-9.26,30.85]],B,nap(4.4)),
];

let solid=union([nave,coping,transept,rear,tower,cornice,spire,portal,sideEntry,pastorie,dormer,pastAnnex,...halls]);

// Blinde nissen (c op de gevel, n uitwendige normaal, w breedte, z0..z1 NAP): rondbogen als spitse top (50°), zodat ze zonder steun
// printen.
const niche=(c,n,w,z0,z1,depth=.35)=>{const t=[-n[1],n[0]],r=w/2,pts=[];z0=nap(z0);z1=nap(z1);
  for(const dd of [-.3,depth])for(const [s,z] of [[-r,z0],[r,z0],[r,z1-1.2*r],[0,z1],[-r,z1-1.2*r]])pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z]);return hull(pts)};
const W_=[-1,0],E_=[1,0],S_=[0,-1],cuts=[];
// Voorgevel (foto's 2016 en 2024): aan elke kant van de toren een hoog rondboogvenster en daaronder een gekoppeld venster.
for(const u of [TC[0]-2.5,TC[0]+2.5])cuts.push(niche([u,VF],S_,.95,4.2,6.4),niche([u,VF],S_,1.1,1.9,3.1));
// Toren: deur met bovenlicht in het portaal, gekoppeld rondboogvenster en het roosvenster.
cuts.push(niche([TC[0],TV0-.3],S_,1.25,G,3.3),niche([TC[0],TV0],S_,1.1,5.85,8.5),niche([TC[0],TV0],S_,.9,10.05,10.95,.3));
// Zijgevels van de voorkerk: rondboogdeur en hoog venster aan de oostkant (foto's 2016), een hoog venster aan de westkant (geschat).
cuts.push(niche([UE,-1.8],E_,1.0,G,2.9),niche([UE,1.6],E_,.9,2.6,5.3),niche([UW,.8],W_,.9,2.6,5.6));
// Oostarm: twee vensters in de zuidgevel (foto 2016), in de oostkop twee hoge vensters en een klein venster in de top (geschat).
for(const u of [9.0,12.5])cuts.push(niche([u,5.53],S_,1.1,1.2,4.6));
cuts.push(niche([14.3,8.5],E_,1.1,1.5,5.0),niche([14.3,13.6],E_,1.1,1.5,5.0),niche([14.3,11.2],E_,.9,7.4,8.6,.3));
// Westkop: twee hoge rondboogvensters en een klein venster in de top (foto 2016 van de pastorie).
cuts.push(niche([-14.8,8.6],W_,1.0,1.5,5.2),niche([-14.8,13.2],W_,1.0,1.5,5.2),niche([-14.8,10.9],W_,.9,7.3,8.5,.3));
// Pastorie: straatgevel met vier vensters en de voordeur in het midden (foto Reliwiki 2024).
for(const u of [-16.26,-14.04,-9.6,-7.54])cuts.push(niche([u,PV0],S_,1.0,.7,3.6,.3));
cuts.push(niche([DC,PV0],S_,1.0,.3,3.4,.3),niche([DC,PV0],S_,1.1,5.9,7.3,.3));
solid=solid.subtract(union(cuts)).translate([-U0,-V0,0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));
// Maaiveld: punten 0,6..1 m buiten de gevels van kerk en pastorie (straat, het steegje tussen pastorie en kerk, de tuinen langs
// beide koppen van de dwarsvleugel) en twee achter de zalen op het parkeerterrein (AHN -0,26..-0,30). Zonder die twee stond de
// voet aan de achterkant maar 0,07 m in het PDOK-terrein (mediaan 0,35 m).
const gp=[[-2.5,-4.6],[3.5,-4.6],[-15,-6.0],[-9,-6.0],[-5.1,-1.0],[-5.1,3.0],[6.0,-1.0],[6.2,2.5],[15.0,8.0],[15.0,14.0],[-15.6,9.0],[-15.6,14.0],[1.0,47.4],[-6.0,47.0]].map(([u,v])=>[+(u-U0).toFixed(2),+(v-V0).toFixed(2)]);
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'De Verbinding Hoogkerk',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0014100010922166','NL.IMBAG.Pand.0014100010922165'],description:'Gereformeerde kerk uit 1861 (toren 1908, dwarsvleugel 1920 en 1990): voorkerk met topgevel en zadeldak van 46°, vierkante toren midden in de voorgevel met witte kroonlijst en achtzijdige naaldspits met uitgezwaaide voet, geel ingangsportaal, brede dwarsvleugel met afgeplat zadeldak en topgevels, lager blok achter de kruising, platte zalen erachter en de pastorie uit 1908 met afgeknot schilddak en dakkapel; oorsprong op de kruising van de nokken, X-as oostnoordoost langs de straatgevel.',realWorld:{groundNapM:G,naveRidgeNapM:10.85,roofPitchDeg:46.4,transeptRoofFlatNapM:10.85,towerCorniceNapM:12.3,spireTopNapM:18.0,rearBlockRoofNapM:8.45,hallRoofNapM:[3.17,3.33,4.1,4.45],pastorieRoofNapM:7.6,built:1861,tower:1908,extended:[1920,1960,1990]},sources:['https://reliwiki.nl/index.php/Hoogkerk,_Hoendiep_232_-_De_Verbinding','https://nl.wikipedia.org/wiki/Gereformeerde_kerk_(Hoogkerk)','https://commons.wikimedia.org/wiki/Category:Gereformeerde_kerk_(Hoogkerk)','https://www.openstreetmap.org/way/268584179','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0014100010922166','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0014100010922165','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
