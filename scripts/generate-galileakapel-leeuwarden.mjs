import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Galileakapel Leeuwarden (Droevendal 9; 1850 gebouwd als hervormd "Gebouw Oosterkade", Schipperskerkje; sinds 1987
// De Christengemeenschap): vrijstaande zaal van gele baksteen op een binnenterrein tussen Oosterkade en Tweebaksmarkt,
// onder een afgeknot schilddak (pannen, plat bovendak met witte boeiboord) met een licht opgewipte goot op klossen.
// Zuidgevel: twee hoge rondboogvensters en een rondboogdeur met bovenlicht; oostgevel vier rondboogvensters.
// Gebouwstelsel: x langs de lange as naar het noorden (83,9 graden in RD, gemeten op de BAG-langsgevels), y naar het
// westen; oorsprong in het midden van de muren op maaiveld NAP +1,40 (AHN dtm_05m rondom 1,2-1,6).
const slug='galileakapel-leeuwarden',B=-.3,O=[182727.368,579603.652],deg=83.9,axis=[+Math.cos(deg*Math.PI/180).toFixed(5),+Math.sin(deg*Math.PI/180).toFixed(5)];
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Muren: BAG-contour 0080100000340184 (14,82 x 10,56 m) op de lengte van de BAG, 0,3 m naar het zuiden geschoven op
// het AHN (dtm-gat en dakranden in dsm_05m liggen 0,3-0,4 m zuidelijker dan de BAG-contour) en 10,3 m breed, zodat
// de dakrand op de AHN-rand (y = +-5,45) valt.
const WX=7.41,WY=5.15,EX=WX+.3,EY=WY+.3;
// Dak uit AHN dsm_05m (vlakfits, rms 0,05-0,1 m): bovendak NAP +9,40 (z 8,0) binnen x = +-5,36, y = +-2,77;
// langsschilden 47 graden (helling 1,07), kopschilden 52 graden (1,30); onderaan over 0,75 m een opgewipte goot
// van 27 graden (0,5) tot de dakrand op NAP +6,95 (z 5,55). Dakvlak = planvergelijking z = a x + b y + c.
const ZE=5.55,KICK=.5,KW=.75,ZK=ZE+KICK*KW,SS=1.07,SE=1.30,TOP=8.0;
const kick=[[0,-KICK,ZE+KICK*EY],[0,KICK,ZE+KICK*EY],[-KICK,0,ZE+KICK*EX],[KICK,0,ZE+KICK*EX]];
const steep=[[0,-SS,ZK+SS*(EY-KW)],[0,SS,ZK+SS*(EY-KW)],[-SE,0,ZK+SE*(EX-KW)],[SE,0,ZK+SE*(EX-KW)]];
const eaveRect=rect(-EX,-EY,EX,EY),FZ=5.25;
const roof=trim(union([trim(prism(eaveRect,FZ,30),kick),trim(prism(eaveRect,FZ,30),steep)]),[[0,0,TOP]]);
// Gootlijst: boeiboord van 0,3 m (z 5,25-5,55) op een kraag van 45 graden naar de muur (klossen < 0,9 m vereenvoudigd).
const ring=(r,z)=>r.map(([x,y])=>[x,y,z]);
const collar=hull([...ring(rect(-WX,-WY,WX,WY),FZ-.3-.05),...ring(eaveRect,FZ),...ring(eaveRect,FZ+.05)]);
const walls=prism(rect(-WX,-WY,WX,WY),B,FZ-.3);
let solid=union([walls,collar,roof]);
// Vensters en deur als blinde nissen van 0,35 m met een top van 45 graden (rondbogen benaderd).
// niche(x, y, breedte, z0, z1, hoek): breedte langs de lokale x van de nis, diepte langs +y, daarna gedraaid.
const niche=(x,y,w,z0,z1,angle,depth=.45)=>{const r=w/2,p=[];for(const [a,b] of [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]])for(const d of [0,depth])p.push([a,d,b]);return hull(p).rotate([0,0,angle]).translate([x,y,0])};
const cuts=[];
// Zuidgevel (x = -WX; foto's Commons 2014 en Reliwiki): vensters 1,2 m breed van 1,1 tot 4,4 m op y = 1,75 en -1,45,
// deur met bovenlicht 1,8 m breed tot 3,6 m op y = -3,7 (posities met perspectiefcorrectie geschat).
for(const y of [1.75,-1.45])cuts.push(niche(-WX-.1,y,1.2,1.1,4.4,-90));
cuts.push(niche(-WX-.1,-3.7,1.8,0,3.6,-90));
// Oostgevel (y = -WY): vier vensters van 1,1 m breed op 2,3 / 5,3 / 8,3 / 11,3 m vanaf de zuidhoek (projectieve fit
// op twee foto's). Westgevel aan de tuin: geen foto, gespiegeld aangenomen.
for(const d of [2.3,5.3,8.3,11.3]){const x=-WX+d;cuts.push(niche(x,-WY-.1,1.1,1.1,4.4,0),niche(x,WY+.1,1.1,1.1,4.4,180))}
// Noordgevel: geen foto; twee vensters symmetrisch aangenomen.
for(const y of [-2,2])cuts.push(niche(WX+.1,y,1.2,1.1,4.4,90));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
await writeLandmark({slug,base:B,nodes:[['building:kapel',solid]],catalog:{name:'Galileakapel Leeuwarden',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:[[-8.2,-3],[-8.2,0],[-8.2,3],[8.2,-3],[8.2,0],[8.2,3],[-5,-5.9],[0,-5.9],[5,-5.9],[-5,5.9],[0,5.9],[5,5.9]],
  replacesBuildings:['NL.IMBAG.Pand.0080100000340184'],
  description:'Vrijstaande kapel uit 1850 (Schipperskerkje, sinds 1987 De Christengemeenschap) onder een afgeknot schilddak met opgewipte goot op een gootlijst, rondboogvensters en -deur als nissen; X langs de lange as naar het noorden, Y naar het westen, oorsprong in het midden van de muren op maaiveld.',
  realWorld:{groundNapM:1.4,eavesNapM:6.95,flatRoofNapM:9.4,sideRoofPitchDeg:47,endRoofPitchDeg:52,wallsM:[14.82,10.3],roofEdgeM:[15.42,10.9],builtYear:1850},
  sources:['https://nl.wikipedia.org/wiki/Galileakapel_(Leeuwarden)','https://fy.wikipedia.org/wiki/Galil%C3%A9akapel_(Ljouwert)','https://reliwiki.nl/index.php?title=Leeuwarden,_Droevendal_9_-_Galileakapel','https://commons.wikimedia.org/wiki/File:Ljouwert,_Galileakapel.jpg','https://www.wikidata.org/wiki/Q31750977','https://www.openstreetmap.org/way/302420381','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0080100000340184','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
