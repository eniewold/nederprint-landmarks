import {union,hull,prism,rect,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Kandelaarkerk in Schildwolde, Hoofdweg 32: gereformeerde kerk uit 1911 (S. Blokzijl, Ten Boer), nu NGK, gemeentelijk monument.
// T-vormig: een schip met de ingangsgevel naar de Hoofdweg (OZO) en een dwarsschip aan de achterkant, beide met zadeldaken en
// dezelfde nok (NAP +11,6). Midden in de ingangsgevel staat de geveltoren: een vierkante schacht met een open klokkenverdieping,
// daarop een ingesnoerde, achtkante naaldspits op een vierkante voet. Tegen de zuidflank ligt een lage aanbouw met plat dak.
// Achter het dwarsschip liggen verenigingsgebouw De Kandelaar (plat dak), een zaal met flauw zadeldak en een lage vleugel met
// lessenaarsdak; ze horen bij hetzelfde BAG-pand 0040100000016725 en staan daarom in het model.
// Stelsel: u langs het schip naar de ingangsgevel (RD 124,09 graden vanaf noord, uit de BAG-contour), v haaks naar links (NNO).
// Alle maten staan in het stelsel van het AHN: de BAG-contour ligt daar 0,4 m naar -v naast (nok en gevels in het DSM), en is
// daarom met +0,4 m in v verschoven. z = hoogte boven NAP; het maaiveld rond de kerk ligt op NAP -0,1..+0,1 (AHN-DTM), bij de
// zaal op -0,3..-0,5 en bij de lage vleugel op -0,6..-0,8; de onderkant loopt daarom tot NAP -1,2 door.
// Dakvlakken als planvergelijkingen, gefit op de 3D BAG (LoD2.2) en gecontroleerd tegen het AHN4-DSM (0,5 m).
const slug='kandelaarkerk-schildwolde',B=-1.2,A=-34.09*Math.PI/180,axis=[+Math.cos(A).toFixed(6),+Math.sin(A).toFixed(6)];
// Oorsprong in het stelsel: op de as van het schip (v = -1,21), 8 m voor de as van het dwarsschip.
const U0=8,VC=-1.21,ORD=[249790,582725];
const O=[+(ORD[0]+U0*Math.cos(A)-VC*Math.sin(A)).toFixed(2),+(ORD[1]+U0*Math.sin(A)+VC*Math.cos(A)).toFixed(2)];
const roofed=(poly,planes,z=40)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const box=(u0,v0,u1,v1,z1,z0=B)=>prism(rect(u0,v0,u1,v1),z0,z1);
// Zadeldak met de nok langs u (op v = r) of langs v (op u = r), helling k, nokhoogte h.
const ridgeU=(r,h,k)=>[[0,-k,h+k*r],[0,k,h-k*r]];
const ridgeV=(r,h,k)=>[[-k,0,h+k*r],[k,0,h-k*r]];
const R=11.6;

// Schip: van het dwarsschip tot de ingangsgevel op u 17,53, muren v -6,93..4,51 (11,44 m), nok NAP +11,6 op de as (3D BAG
// 11,56..11,62, AHN 11,5..11,6), dakvlakken van 45 graden, goten NAP +5,9 (3D BAG 5,6..6,3).
const NS=-6.93,NN=4.51,FR=17.53;
const nave=roofed(rect(0,NS,FR,NN),ridgeU(VC,R,1.0));
// Dwarsschip: u -4,03..4,85, v -9,71..7,29 (AHN -9,4..7,25), nok NAP +11,6 op u 0,41, dakvlakken 52 graden (3D BAG 51,7..51,9),
// goten NAP +6,0.
const UT=0.41,TW=-4.03,TE=4.85,TS=-9.71,TN=7.29,KT=1.27;
const transept=roofed(rect(TW,TS,TE,TN),ridgeV(UT,R,KT));
// Plat afgedekte uitbouw op het westelijke dakvlak van het dwarsschip, achter de kansel (AHN en 3D BAG: NAP +9,2).
const organ=box(TW-0.2,-3.0,-1.0,0.6,9.2);
// Lage aanbouw met plat dak tegen de zuidflank, tussen dwarsschip en derde travee (AHN NAP +3,0..3,1).
const annex=box(TE-0.1,-9.08,10.45,NS+0.1,3.05);

// Geveltoren: 3,5 x 3,5 m, springt 1,08 m voor de ingangsgevel uit (BAG). Schacht tot de waterlijst op NAP +11,0, open
// klokkenverdieping tot NAP +13,9, kroonlijst als kraag van 45 graden tot NAP +14,2 (3D BAG: voet van de spits 14,5..15,45,
// AHN 14,1..15,4). Spits: vierkante, ingesnoerde voet tot NAP +15,3 en een achtkante naald tot NAP +21,3 (AHN-DSM 20,7 op een
// cel van 0,5 m naast de top; verhouding klokkenverdieping/spits van foto's).
const TU0=15.11,TU1=18.61,TV0=VC-1.75,TV1=VC+1.75,tc=[(TU0+TU1)/2,VC];
const shaft=box(TU0,TV0,TU1,TV1,13.9);
const kraag=hull([[TU0,TV0,13.9],[TU1,TV0,13.9],[TU1,TV1,13.9],[TU0,TV1,13.9],
  [TU0-.2,TV0-.2,14.1],[TU1+.2,TV0-.2,14.1],[TU1+.2,TV1+.2,14.1],[TU0-.2,TV1+.2,14.1],
  [TU0-.2,TV0-.2,14.2],[TU1+.2,TV0-.2,14.2],[TU1+.2,TV1+.2,14.2],[TU0-.2,TV1+.2,14.2]]);
const oct=(r,z)=>Array.from({length:8},(_,k)=>[tc[0]+r*Math.cos((k+.5)*Math.PI/4),tc[1]+r*Math.sin((k+.5)*Math.PI/4),z]);
const flare=hull([[TU0-.2,TV0-.2,14.2],[TU1+.2,TV0-.2,14.2],[TU1+.2,TV1+.2,14.2],[TU0-.2,TV1+.2,14.2],...oct(1.05,15.3)]);
const needle=hull([...oct(1.05,15.3),[tc[0],tc[1],21.3]]);
// Waterlijst onder de klokkenverdieping als kraag van 45 graden, 0,15 m.
const band=hull([[TU0,TV0,10.75],[TU1,TV0,10.75],[TU1,TV1,10.75],[TU0,TV1,10.75],
  [TU0-.15,TV0-.15,10.9],[TU1+.15,TV0-.15,10.9],[TU1+.15,TV1+.15,10.9],[TU0-.15,TV1+.15,10.9],
  [TU0-.15,TV0-.15,11.0],[TU1+.15,TV0-.15,11.0],[TU1+.15,TV1+.15,11.0],[TU0-.15,TV1+.15,11.0]]);

// Hoekposten met witte afdekking op de schouders van de ingangsgevel (foto's: circa 2,5 m boven de goot), knielers op de
// goothoeken van het dwarsschip en een post op de top van beide dwarsgevels.
const posts=[box(FR-1.0,NS,FR,NS+1.0,8.4),box(FR-1.0,NN-1.0,FR,NN,8.4)];
for(const v of [TS,TN-0.9])for(const u of [TW,TE-0.9])posts.push(box(u,v,u+0.9,v+0.9,7.0));
for(const v of [TS,TN-0.9])posts.push(box(UT-0.5,v,UT+0.5,v+0.9,12.6));
// Lisenen tussen de travees van het schip (0,6 m breed, 0,3 m diep), aan beide langsgevels.
const lisenes=[];for(const u of [9.78,13.4])lisenes.push(box(u-.3,NS-.3,u+.3,NS+.1,5.55),box(u-.3,NN-.1,u+.3,NN+.3,5.55));

// Achterbouw (zelfde BAG-pand). Verenigingsgebouw met plat dak op NAP +3,75 (AHN 3,7..3,8) tussen dwarsschip en zaal.
const hallFlat=prism([[TW+.1,-7.40],[TW+.1,TN],[-5.43,TN],[-5.35,13.04],[-20.3,13.25],[-20.3,-5.83],[-16.14,-5.83],[-7.44,-5.83],[-7.44,-7.40]],B,3.75);
// Zaal met flauw zadeldak: nok NAP +6,95 op v 3,5 (AHN 6,7..6,8, 3D BAG 6,84..7,02), dakvlakken 0,34 (19 graden); het
// zuidvlak loopt door over de lage strook tot v -8,8 (NAP +2,65) en tot u -16,14 (3D BAG).
const hall=roofed([[-44.65,-7.23],[-38.88,-7.23],[-38.88,-8.80],[-16.14,-8.80],[-16.14,-5.83],[-20.2,-5.83],[-20.1,15.33],[-29.77,15.47],[-29.79,14.04],[-44.66,14.23]],ridgeU(3.5,6.95,0.34));
// Lage vleugel aan de westkant: lessenaarsdak van NAP +1,95 (west) tot 3,65 (oost) en een platte strook op NAP +1,95.
const wingLean=roofed(rect(-51.57,-6.67,-46.6,13.95),[[0.34,0,3.65+0.34*46.6]]);
const wingFlat=box(-46.7,-6.67,-44.55,13.95,1.95);

let solid=union([nave,transept,organ,annex,shaft,kraag,flare,needle,band,...posts,...lisenes,hallFlat,hall,wingLean,wingFlat]);

// Vensters en deuren als blinde nissen van 0,35 m met een spitse bovenkant (45 graden; in het echt rondbogen).
// face: 'u-' / 'u+' / 'v-' / 'v+' = buitenkant van een gevel op u = c of v = c; s = midden langs de gevel; z in NAP.
const niche=(face,c,s,w,z0,z1,depth=.35)=>{const r=w/2,o=.1,p=[];const prof=[[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]];
  const sg=face[1]==='-'?1:-1,d0=c-sg*o,d1=c+sg*depth;
  for(const [a,b] of prof)for(const d of [d0,d1])p.push(face[0]==='u'?[d,s+a,b]:[s+a,d,b]);return hull(p)};
const pair=(f,c,s,w,z0,z1,gap=1.1)=>[niche(f,c,s-gap/2,w,z0,z1),niche(f,c,s+gap/2,w,z0,z1)];
const cuts=[];
// Langsgevels van het schip: per travee twee rondboogvensters (rel. foto zuidzijde; noordzijde gelijk aangenomen).
// In de eerste travee aan de zuidzijde beginnen de vensters boven de lage aanbouw.
for(const u of [7.96,11.6,15.2])cuts.push(...pair('v-',NS,u,.8,u<10?3.4:2.2,5.4),...pair('v+',NN,u,.8,2.2,5.4));
// Dwarsgevels: onder twee paren vensters, in de gevelspits een hoog middenvenster met twee lagere ernaast.
for(const [f,c] of [['v-',TS],['v+',TN]]){
  cuts.push(...pair(f,c,UT-2.3,.85,1.4,4.6),...pair(f,c,UT+2.3,.85,1.4,4.6));
  cuts.push(niche(f,c,UT,1.0,5.4,9.3),niche(f,c,UT-1.25,.7,6.3,8.4),niche(f,c,UT+1.25,.7,6.3,8.4));
}
// Oostgevel van de noordarm van het dwarsschip: één venster.
cuts.push(niche('u+',TE,5.9,.85,1.4,4.6));
// Ingangsgevel: naast de toren een paar hoge rondboogvensters; in de toren de hoofdingang, het grote rondboogvenster
// erboven en twee kleine vensters onder de waterlijst.
cuts.push(...pair('u+',FR,VC-3.6,.8,1.3,5.0),...pair('u+',FR,VC+3.6,.8,1.3,5.0));
cuts.push(niche('u+',TU1,VC,1.6,0,3.1),niche('u+',TU1,VC,1.3,4.0,7.6),...pair('u+',TU1,VC,.4,8.6,9.8,.9));
// Klokkenverdieping: twee rondboogopeningen per zijde, 0,6 m diep.
for(const [f,c] of [['u+',TU1],['u-',TU0]])cuts.push(niche(f,c,VC-.6,.65,11.5,13.5,.6),niche(f,c,VC+.6,.65,11.5,13.5,.6));
for(const [f,c] of [['v-',TV0],['v+',TV1]])cuts.push(niche(f,c,tc[0]-.6,.65,11.5,13.5,.6),niche(f,c,tc[0]+.6,.65,11.5,13.5,.6));
// Lage aanbouw: twee vensters en een deur.
cuts.push(...pair('v-',-9.08,8.2,.8,0.9,2.3,1.2),niche('v-',-9.08,5.9,1.4,0,2.5));
solid=solid.subtract(union(cuts)).translate([-U0,-VC,0]);

if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(downFaces(solid,B));
// Maaiveldpunten 0,7..0,9 m buiten de muren van de kerk (niet bij de achterbouw, die op een lager maaiveld staat): voor de
// ingangsgevel, langs beide langsgevels van het schip en voor beide dwarsgevels.
const gs=[[18.3,-5.0],[18.3,3.2],[12,-7.7],[15.5,-7.7],[8,5.3],[12,5.3],[15.5,5.3],[-2,-10.5],[3,-10.5],[-1.5,8.1],[3,8.1]].map(([u,v])=>[+(u-U0).toFixed(2),+(v-VC).toFixed(2)]);
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Kandelaarkerk Schildwolde',origin:O,xAxis:axis,groundOffsetMetres:-.5,groundSamplePoints:gs,replacesBuildings:['NL.IMBAG.Pand.0040100000016725'],
  description:'T-vormige gereformeerde kerk uit 1911 met zadeldaken (schip 45, dwarsschip 52 graden), geveltoren met open klokkenverdieping en ingesnoerde achtkante naaldspits, hoekposten, lisenen en rondboogvensters als nissen, plus de lage zuidaanbouw, verenigingsgebouw, zaal en lage vleugel van hetzelfde BAG-pand; oorsprong op de as van het schip, +X naar de ingangsgevel (OZO, Hoofdweg), modelhoogte 0 is NAP 0.',
  realWorld:{groundNapM:0,ridgeNapM:R,eavesNapM:5.9,navePitchDeg:45,transeptPitchDeg:52,naveWidthM:11.44,transeptSizeM:[8.88,17.0],towerSizeM:3.5,belfryNapM:[11.0,13.9],spireBaseNapM:14.2,spireTopNapM:21.3,annexRoofNapM:3.05,hallFlatRoofNapM:3.75,hallRidgeNapM:6.95,builtYear:1911,architect:'S. Blokzijl'},
  sources:['https://reliwiki.nl/index.php/Schildwolde,_Hoofdweg_32_-_Kandelaarkerk','https://commons.wikimedia.org/wiki/File:SchildwoldeGKVrijgemaakt.jpg','https://www.openstreetmap.org/way/52818277','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0040100000016725','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
