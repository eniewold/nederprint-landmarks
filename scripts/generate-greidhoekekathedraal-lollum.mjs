import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Greidhoekekathedraal Lollum (Waaksenserwei; gereformeerde kerk uit 1915, buiten gebruik): recht gesloten kruiskerk van
// donkere baksteen met vier gelijke armen onder zadeldaken van 45 graden die elkaar in de viering kruisen, een
// ingangsportaal met eigen zadeldak voor de oostgevel, een ongelede vierkante toren met wimbergen, hoekblokken en een
// vierzijdige leien naaldspits tegen de zuidoosthoek, en platte aanbouwen (consistorie en zalen) west, noordoost en
// zuidoost. Gebouwstelsel: x langs de oost-westas naar de voorgevel (19,5 graden in RD, gemeten op de vier nokken in
// de 3D BAG), y naar het noordnoordwesten; oorsprong in de viering op maaiveld NAP +0,35 (AHN dtm_05m rondom: oost aan
// de straat 0,7-1,0, noord 0,5-0,6, zuid 0,3-0,5, westtuin -0,15).
const slug='greidhoekekathedraal-lollum',B=-.3,O=[164652.45,570903.5],deg=19.5,axis=[+Math.cos(deg*Math.PI/180).toFixed(5),+Math.sin(deg*Math.PI/180).toFixed(5)];
const G0=.35,nap=z=>z-G0;
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Kruis uit de BAG-contour 0710100000152393: oost-westarm van x = -7,3 (westgevel) tot 11,1 (voorgevel) tussen
// y = +-5,2; noord-zuidarm (transept) van y = -9,85 tot 10,05 tussen x = -5,12 en 5,2.
// Dakvlakken uit AHN dsm_05m (vlakfits, rms 0,03-0,06 m): hellingen 0,94-1,02, nokken NAP +13,2-13,3; samen genomen
// als 45 graden met nok op NAP +13,28 en goot op NAP +8,08 (3D BAG: goten 8,1-8,2).
const RIDGE=nap(13.28),EW=[-7.3,11.1,5.2],NS=[-5.12,5.2,-9.85,10.05],EAVE=RIDGE-5.2;
const ewArm=trim(prism(rect(EW[0],-EW[2],EW[1],EW[2]),B,30),[[0,1,RIDGE],[0,-1,RIDGE]]);
const nsMid=(NS[0]+NS[1])/2;
const nsArm=trim(prism(rect(NS[0],NS[2],NS[1],NS[3]),B,30),[[1,0,RIDGE-nsMid],[-1,0,RIDGE+nsMid]]);
// Hoekpijlers aan de voet van elke topgevel (foto's: schoorsteenachtige penanten die ~1 m boven de goot uitsteken),
// 0,9 x 0,9 m, tot NAP +9,2. De zuidoosthoek van de oostarm valt in de toren.
const pier=(x,y)=>prism(rect(x-.45,y-.45,x+.45,y+.45),B,nap(9.2));
const piers=[[EW[1],EW[2]],[EW[0],EW[2]],[EW[0],-EW[2]],[NS[0],NS[2]],[NS[1],NS[2]],[NS[0],NS[3]],[NS[1],NS[3]]].map(([x,y])=>pier(x,y));
// Ingangsportaal voor de voorgevel (BAG x 11,0-13,3, y -2,2..2,4): zadeldak met nok langs x op NAP +5,8 (3D BAG
// 5,6-5,9) en goten op NAP +3,6 (foto: schouderstukken op ~3,4 m boven de straat).
const PR=nap(5.8),PE=nap(3.6),PM=.1,PS=(PR-PE)/2.3;
const porch=trim(prism(rect(11.0,-2.2,13.3,2.4),B,30),[[0,PS,PR-PS*PM],[0,-PS,PR+PS*PM]]);
// Toren (BAG-uitsprong x 8,53-11,74, y -7,89..-4,66; foto: 3,4 m breed): romp tot de kroonlijst op NAP +17,7,
// op elke zijde een wimberg van 2,0 m tot NAP +19,0, hoekblokken van 0,9 m tot NAP +18,9, en een vierzijdige
// naaldspits met een voet van 2,7 m tot NAP +26,8 (AHN-top 26,5 op een pixel van 0,5 m; hoogtes van kroonlijst,
// wimbergen en spitsvoet uit foto-verhoudingen tegen de nok van de voorgevel).
const TX=[8.53,11.74],TY=[-7.89,-4.66],TC=[(TX[0]+TX[1])/2,(TY[0]+TY[1])/2],TOP=nap(17.7);
const tower=prism(rect(TX[0],TY[0],TX[1],TY[1]),B,TOP);
const corners=[[TX[0],TY[0]],[TX[1],TY[0]],[TX[1],TY[1]],[TX[0],TY[1]]].map(([x,y])=>{const sx=x<TC[0]?1:-1,sy=y<TC[1]?1:-1;return prism(rect(Math.min(x,x+.9*sx),Math.min(y,y+.9*sy),Math.max(x,x+.9*sx),Math.max(y,y+.9*sy)),TOP-.5,nap(18.9))});
const WG=nap(19.0),gw=1.0;
const gables=[
  hull([[TX[1],TC[1]-gw,TOP-.5],[TX[1],TC[1]+gw,TOP-.5],[TX[1],TC[1],WG],[TX[1]-.9,TC[1]-gw,TOP-.5],[TX[1]-.9,TC[1]+gw,TOP-.5],[TX[1]-.9,TC[1],WG]]),
  hull([[TX[0],TC[1]-gw,TOP-.5],[TX[0],TC[1]+gw,TOP-.5],[TX[0],TC[1],WG],[TX[0]+.9,TC[1]-gw,TOP-.5],[TX[0]+.9,TC[1]+gw,TOP-.5],[TX[0]+.9,TC[1],WG]]),
  hull([[TC[0]-gw,TY[0],TOP-.5],[TC[0]+gw,TY[0],TOP-.5],[TC[0],TY[0],WG],[TC[0]-gw,TY[0]+.9,TOP-.5],[TC[0]+gw,TY[0]+.9,TOP-.5],[TC[0],TY[0]+.9,WG]]),
  hull([[TC[0]-gw,TY[1],TOP-.5],[TC[0]+gw,TY[1],TOP-.5],[TC[0],TY[1],WG],[TC[0]-gw,TY[1]-.9,TOP-.5],[TC[0]+gw,TY[1]-.9,TOP-.5],[TC[0],TY[1]-.9,WG]]),
];
const SH=1.35,spire=hull([[TC[0]-SH,TC[1]-SH,TOP-.5],[TC[0]+SH,TC[1]-SH,TOP-.5],[TC[0]+SH,TC[1]+SH,TOP-.5],[TC[0]-SH,TC[1]+SH,TOP-.5],[TC[0],TC[1],nap(26.8)]]);
// Platte aanbouwen (3D BAG en AHN): west (zalen) x -12,0..-5,0 (tot in het transept, anders een spleet van 3 cm),
// y -6,3..6,6 tot NAP +4,85; noordwest x -8,17..-5,05, y 6,6..9,6 tot NAP +3,95; noordoost x 5,2..10,94, y 5,2..9,07 tot NAP +4,87; zuidoost tussen transept en toren
// x 5,15..8,6, y -7,9..-5,15 tot NAP +4,2.
const annexes=[prism(rect(-12.0,-6.3,-5.0,6.6),B,nap(4.85)),prism(rect(-8.17,6.55,-5.05,9.6),B,nap(3.95)),
  prism(rect(5.15,5.15,10.94,9.07),B,nap(4.87)),prism(rect(5.15,-7.9,8.6,-5.15),B,nap(4.2))];
let solid=union([ewArm,nsArm,...piers,porch,tower,...corners,...gables,spire,...annexes]);
// Vensters en deuren als blinde nissen van 0,35 m. niche(x, y, breedte, z0, z1, hoek): breedte langs de lokale x van
// de nis, diepte langs +y, daarna gedraaid; spitse top van 45 graden (rondbogen en rechte lateien benaderd, printbaar).
const niche=(x,y,w,z0,z1,angle,depth=.45)=>{const r=w/2,p=[];for(const [a,b] of [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]])for(const d of [0,depth])p.push([a,d,b]);return hull(p).rotate([0,0,angle]).translate([x,y,0])};
const disc=(x,y,d,zc,angle,depth=.45)=>{const p=[];for(let k=0;k<8;k++){const t=(k+.5)*Math.PI/4;for(const e of [0,depth])p.push([d/2*Math.cos(t),e,zc+d/2*Math.sin(t)])}return hull(p).rotate([0,0,angle]).translate([x,y,0])};
const cuts=[];
// Voorgevel (x = 11,1; foto Commons 2017 frontaal): groot venster met roos onder een rondboog, 5,0 m breed van NAP
// +6,1 (vrij van de portaalnok; foto 5,8) tot 10,6; per zijde van het portaal twee gekoppelde rondboogvensters als
// één nis van 1,4 m.
cuts.push(niche(EW[1]+.1,0,5.0,nap(6.1),nap(10.6),90));
for(const y of [3.6,-3.5])cuts.push(niche(EW[1]+.1,y,1.4,nap(2.3),nap(4.0),90));
// Portaal: rondboogdeur met bovenlicht, 2,3 m breed tot 4,3 m boven de stoep.
cuts.push(niche(13.4,PM,2.3,nap(.9),nap(5.2),90));
// Zuid- en noordgevel van het transept: groot rondboogvenster van vijf lichten (foto 2013 uit het zuidzuidwesten);
// de noordgevel is niet gefotografeerd en gelijk aangenomen. Daaronder twee lage vensterparen.
for(const [y,a] of [[NS[2]-.1,0],[NS[3]+.1,180]]){cuts.push(niche(nsMid,y,5.0,nap(5.6),nap(10.8),a));for(const dx of [-2.3,2.3])cuts.push(niche(nsMid+dx,y,1.4,nap(2.0),nap(3.8),a))}
// Westgevel boven de aanbouw: drie smalle lancetten als één nis van 1,8 m.
cuts.push(niche(EW[0]-.1,0,1.8,nap(6.0),nap(10.0),-90));
// Toren: galmgaten (twee galmborden als één nis van 2,0 m) en een rond uurwerkveld van 1,2 m op elke zijde, een hoog
// smal venster op de oost- en zuidzijde, een deur onderin de oostzijde.
for(const [x,y,a] of [[TX[1]+.1,TC[1],90],[TX[0]-.1,TC[1],-90],[TC[0],TY[0]-.1,0],[TC[0],TY[1]+.1,180]]){
  cuts.push(niche(x,y,2.0,nap(14.0),nap(15.7),a),disc(x,y,1.2,nap(16.6),a));
}
cuts.push(niche(TX[1]+.1,TC[1],0.9,nap(10.2),nap(12.3),90),niche(TC[0],TY[0]-.1,0.9,nap(10.2),nap(12.3),0));
cuts.push(niche(TX[1]+.1,TC[1],1.1,nap(.9),nap(3.2),90));
// Aanbouwen: noordoost (oostzijde) drie rondboogvensters als één nis van 2,4 m; west (westzijde) drie hoge
// rechthoekige vensters, zuidzijde een rondboogvenster en een rondboogdeur (foto 2013).
cuts.push(niche(10.94+.1,7.1,2.4,nap(2.3),nap(4.1),90));
for(const y of [-4,0,4])cuts.push(niche(-12.1,y,1.2,nap(1.2),nap(3.9),-90));
cuts.push(niche(-9.4,-6.4,1.4,nap(1.3),nap(4.0),0),niche(-6.2,-6.4,1.1,nap(.35),nap(3.2),0));
solid=solid.subtract(union(cuts));
// Maaiveldpunten 0,5-1 m voor de oost-, noord- en zuidgevel (AHN 0,3-1,0); niet in de westtuin (-0,15), die het
// model aan de straatkant 1 m zou laten zakken. groundOffset -0,4 houdt ook de westkant in het maaiveld (export:
// PDOK-maaiveld 0,30-1,05 m boven de voet, mediaan 0,58).
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Greidhoekekathedraal Lollum',origin:O,xAxis:axis,groundOffsetMetres:-.4,
  groundSamplePoints:[[13.9,-1.5],[13.9,1.5],[12.4,-6.5],[12,4],[8,9.7],[3,10.7],[-3,10.7],[3,-10.5],[-3,-10.5],[7,-8.6]],
  replacesBuildings:['NL.IMBAG.Pand.0710100000152393'],
  description:'Gereformeerde kruiskerk uit 1915 met vier gelijke armen onder kruisende zadeldaken, ingangsportaal, vierkante toren met wimbergen en naaldspits tegen de zuidoosthoek en platte aanbouwen; vensters als nissen; X langs de oost-westas naar de voorgevel, Y naar het noordnoordwesten, oorsprong in de viering op maaiveld.',
  realWorld:{groundNapM:G0,ridgeNapM:13.28,eavesNapM:8.08,roofPitchDeg:45,towerCorniceNapM:17.7,spireTopNapM:26.8,towerM:[3.21,3.23],crossM:[18.4,19.9],builtYear:1915},
  sources:['https://gereformeerdekerken.info/2026/02/12/greidhoekekathedraal-lollum-wordt-verbouwd/','https://dbnl.org/tekst/sten009monu06_01/sten009monu06_01_0103.php','https://commons.wikimedia.org/wiki/File:Lollum,_grifformearde_tsjerke.jpg','https://commons.wikimedia.org/wiki/File:Lollum,_grifformearde_tsjerke_1.jpg','https://commons.wikimedia.org/wiki/File:Lollum,_grifformearde_tsjerke,_tagong.jpg','https://commons.wikimedia.org/wiki/File:Gereformeerde_Kerk_in_Lollum_-_Religieus_Erfgoed,_14-05-1991,_signatuur_65904.jpg','https://www.openstreetmap.org/way/293013487','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0710100000152393','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
