import {union,hull,prism,rect,writeLandmark,scale,Manifold} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Christelijke Gereformeerde Kerk Aalten (Berkenhovestraat 9), Reliwiki/Sonneveld 10822. Zaalkerk van 1924 (B.H. Kolenbrander)
// met de voorgevel en dakruiter naar het noordnoordoosten, in 1998 uitgebreid met twee smallere zadeldakvleugels aan de westkant
// en een plat foyer met een gebogen glazen gevel en een bakstenen trommel aan de zuidkant. Alles is één BAG-pand: 0197100000028243.
// Stelsel: u langs de nok naar de voorgevel (RD 12,5 graden oost van noord, uit de nokken en langsmuren in BAG en 3D BAG, die
// in dit stelsel recht op elkaar staan), v naar het westnoordwesten; u = 0 / v = 0 op RD 237012,1 / 438552,6 (midden van de
// oude kerk); z = 0 op NAP +36,85, het maaiveld rondom (AHN-DTM 36,83..36,95, 3D BAG 36,80).
const slug='christelijke-gereformeerde-kerk-aalten',B=-.3,NAP=36.85,O=[237012.1,438552.6],axis=[.21635,.97632];
const nap=z=>z-NAP;
// Dakvlakken als z <= a u + b v + c (z boven NAP +36,85).
const roofed=(poly,planes,z=30)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const saddle=(v0,ridge,slope)=>[[0,-slope,ridge+slope*v0],[0,slope,ridge-slope*v0]];

// Kerk van 1924 (BAG): u -8,18..8,13, v -5,42..5,27 (10,7 x 16,3 m). Zadeldak 44,4 graden: nok NAP +47,63 op v -0,075
// (3D BAG 47,62..47,65, AHN 47,55..47,6), goten NAP +42,40 (3D BAG 42,38..42,43). Topgevels zonder overstek.
const CH=saddle(-.075,nap(47.63),.978);
const church=roofed(rect(-8.18,-5.42,8.13,5.27),CH);
// Tussenstrook tussen kerk en noordvleugel (BAG v 5,27..6,77, aan de voorkant 0,63 m terug): plat op de goothoogte NAP +42,4.
const strip=prism(rect(-8.18,5.2,7.49,6.85),B,nap(42.4));
// Noordvleugel (1998, BAG u -8,18..8,12, v 6,77..13,47): zadeldak 43 graden, nok NAP +45,67 op v 10,12 (3D BAG 45,66..45,67).
const WN=saddle(10.12,nap(45.67),.93);
const wingN=roofed(rect(-8.18,6.77,8.12,13.47),WN);
// Schoorsteen op het oostelijke dakvlak van de noordvleugel (luchtfoto, AHN-DSM-piek NAP +45,5 op u 1,2 / v 9,3).
const chimney=prism(rect(.75,8.85,1.65,9.75),nap(44),nap(45.9));
// Zuidvleugel (1998, BAG u -29,79..-12,2, v 6,84..13,48): zadeldak 43 graden, nok NAP +45,70 op v 10,16 (3D BAG 45,69..45,74).
const WS=saddle(10.16,nap(45.7),.93);
const wingS=roofed(rect(-29.79,6.84,-12.1,13.48),WS);
// Lage tussenschakel tussen beide vleugels (BAG u -12,2..-8,18, v tot 12,47): plat op NAP +40,9.
const link=prism(rect(-12.3,6.8,-8.1,12.47),B,nap(40.9));
// Foyer (1998): plat dak op NAP +40,8 (AHN 40,7..41,0, 3D BAG 40,76..40,83), gebogen gevel op een cirkel door de BAG-punten
// (middelpunt u -8,183 / v 34,266, straal 38,95; afwijking < 1 mm), van de trommel tot de zuidoosthoek van de kerk.
const C=[-8.183,34.266],R=38.946,a0=Math.atan2(.2-C[1],-27.06-C[0]),a1=-Math.PI/2;
const ARC=[];for(let i=0;i<=12;i++){const a=a0+(a1-a0)*i/12;ARC.push([C[0]+R*Math.cos(a),C[1]+R*Math.sin(a)])}
const FOYER=[...ARC.slice().reverse(),[-28.28,1.9],[-28.28,5.34],[-27.13,5.34],[-27.13,6.9],[-8.0,6.9],[-8.0,-4.68]];
let foyer=prism(FOYER,B,nap(40.8));
// Glazen gevel 0,4 m terug onder de witte daklijst van 0,8 m (foto's uit het zuidoosten), met een kraag van 45 graden.
const recess=[];for(let i=0;i<ARC.length-1;i++){const [p,q]=[ARC[i],ARC[i+1]],L=Math.hypot(q[0]-p[0],q[1]-p[1]),n=[(q[1]-p[1])/L,-(q[0]-p[0])/L],
  out=[n[0]*(C[0]-p[0])+n[1]*(C[1]-p[1])>0?-1:1],o=n.map(x=>x*out[0]);const pts=[];
  for(const [x,y] of [p,q])pts.push([x-o[0]*.4,y-o[1]*.4,-1],[x-o[0]*.4,y-o[1]*.4,nap(40.8)-1.2],[x+o[0]*.2,y+o[1]*.2,-1],[x+o[0]*.2,y+o[1]*.2,nap(40.8)-.6]);
  recess.push(hull(pts))}
foyer=foyer.subtract(union(recess));
// Bakstenen trommel op de zuidoosthoek van de zuidvleugel (BAG: cirkel om u -28,28 / v 3,73, straal 1,6), iets boven de daklijst.
const drum=Manifold.cylinder(nap(41.0)-B,1.6,1.6,40).translate([-28.28,3.73,B]);

// Dakruiter op de voorgevel (foto's van voren en de luchtfoto): bakstenen schacht van 1,35 m tot NAP +48,35, achtkante
// lantaarn tot NAP +49,6 (AHN-DSM 48,5..49,2) en een achtkante leien spits tot NAP +51,25 (AHN-DSM 50,7 op 0,4 m van de as).
const RV=-.075,RU=7.43,oct=(r,z)=>Array.from({length:8},(_,k)=>{const a=Math.PI/8+k*Math.PI/4;return [RU+r*Math.cos(a),RV+r*Math.sin(a),z]});
const shaft=prism(rect(6.75,RV-.675,8.13,RV+.675),9.9,nap(48.35));
const ro=.675/Math.cos(Math.PI/8);
const lantern=hull([...oct(ro,nap(48.3)),...oct(ro,nap(49.6))]);
const spire=hull([...oct(ro,nap(49.55)),[RU,RV,nap(51.25)]]);

let solid=union([church,strip,wingN,chimney,wingS,link,foyer,drum,shaft,lantern,spire]);

// Vensters en deuren als blinde nissen van 0,4 m met een spitse (45 graden) top; maten uit de foto's van Reliwiki (2010, 2019).
const niche=(x,y,w,z0,z1,angle=0,depth=.5)=>{const r=w/2,p=[];for(const [a,b] of [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]])for(const d of [0,depth])p.push([a,d,b]);return hull(p).rotate([0,0,angle]).translate([x,y,0])};
const cuts=[];
// Voorgevel kerk (u 8,13): deur met waaiervenster, twee hoge vensters, drie vensters in de gevel en een venstertje onder de dakruiter.
const FU=8.13-.4;
cuts.push(niche(FU,RV,1.8,.05,3.9,-90),niche(FU,RV-3.3,1.3,2.0,4.9,-90),niche(FU,RV+3.3,1.3,2.0,4.9,-90),
  niche(FU,RV,1.2,5.3,8.0,-90),niche(FU,RV-1.3,.7,5.6,7.7,-90),niche(FU,RV+1.3,.7,5.6,7.7,-90),niche(FU,RV,.55,9.0,9.8,-90));
// Oostgevel kerk (v -5,42): vijf hoge rondboogvensters.
for(const u of [-6.4,-3.2,0,3.2,6.4])cuts.push(niche(u,-5.52,1.0,1.8,5.0));
// Achtergevel kerk (u -8,18) boven het foyer: rond venster.
// Als druppel (onderste helft rond, top op 45 graden) zodat de nis zonder steun print.
{const p=[];for(let k=0;k<=8;k++){const a=Math.PI+k*Math.PI/8;for(const d of [0,.5])p.push([d,.55*Math.cos(a),8.2+.55*Math.sin(a)])}for(const d of [0,.5])p.push([d,0,8.2+.55*Math.SQRT2]);cuts.push(hull(p).translate([-8.28,RV,0]))}
// Noordvleugel: voorgevel met twee vensters op twee verdiepingen en een gevelvenster, westgevel met vensters op twee verdiepingen.
for(const v of [8.6,11.6])cuts.push(niche(8.12-.4,v,1.0,.8,2.4,-90),niche(8.12-.4,v,1.0,3.2,4.8,-90));
cuts.push(niche(8.12-.4,10.12,.8,5.8,7.4,-90));
for(const u of [5.5,2.5,-.5,-3.5,-6.5])cuts.push(niche(u,13.47-.4,1.0,.8,2.2),niche(u,13.47-.4,1.0,3.2,4.6));
// Zuidvleugel: smalle hoge sleuf in de zuidgevel, bovenlichten boven het foyerdak aan de oostkant.
cuts.push(niche(-29.79-.1,10.16,.45,3.0,7.6,-90));
for(const u of [-14.2,-16.7,-19.2,-21.7,-24.2])cuts.push(niche(u,6.84-.1,.9,4.3,5.35));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());

// Maaiveldpunten 0,7..0,9 m buiten de gevels (AHN-DTM overal NAP +36,83..36,95). Het PDOK-maaiveld is hier vlak en ligt
// onder de muren maar 0,06 m boven die punten; met een groundOffset van -0,5 staat de voet net als elders 0,55 m in het terrein.
const groundSamplePoints=[[-6,-6.2],[0,-6.2],[6,-6.2],[8.9,-3],[8.9,3],[8.9,10],[4,14.3],[-4,14.3],[-16,14.3],[-26,14.3],[-30.6,10],[-22.9,-2.7]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Christelijke Gereformeerde Kerk Aalten',origin:O,xAxis:axis,groundOffsetMetres:-.5,groundSamplePoints,
  replacesBuildings:['NL.IMBAG.Pand.0197100000028243'],
  description:'Zaalkerk van 1924 met dakruiter op de voorgevel, met twee zadeldakvleugels en een plat foyer met gebogen glasgevel en trommel uit 1998; X langs de nok naar de voorgevel, oorsprong midden in de oude kerk op NAP +36,85.',
  realWorld:{groundNapM:NAP,churchRidgeNapM:47.63,churchEavesNapM:42.4,wingRidgeNapM:45.7,foyerRoofNapM:40.8,ridgeTurretTopNapM:51.25},
  sources:['https://reliwiki.nl/index.php/Aalten,_Berkenhovestraat_9_-_Christelijke_Gereformeerde_Kerk','https://www.openstreetmap.org/way/44125802','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0197100000028243','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
