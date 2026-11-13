import {union,hull,prism,rect,spire,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// It Anker, Moddergat (Paesens-Moddergat, Seewei 40): gereformeerde zaalkerk uit 1889 met houten geveltoren en omlijste
// ingangspartij, neoclassicistische en gotiserende details; in 1924 vergroot (Reliwiki 09479). Geen monumentstatus.
// BAG-pand 0058100000204054 omvat het schip, een smal afdak langs de noordwestgevel en de platte zalen achter de kerk.
// Stelsel: u langs de nok van de straatgevel (noordoost) naar achteren (RD -127,69°: langsgevels in de BAG en de
// dakvlakken van de 3D BAG), v linksom (zuidoost); u = 0 / v = 0 op RD 201209,70 / 602055,75 (oosthoek van de
// voorgevel). z boven NAP +1,45 m (AHN-DTM voor de voorgevel; achter de kerk +1,6). Aan het eind verschoven naar
// u 11,2 / v -5,48 (midden van het schip op de nok).
const slug='it-anker-moddergat',B=-.3,NAP=1.45,O=[201198.515,602050.239],axis=[-.611473,-.791265];
const z=(nap)=>nap-NAP;
const roofed=(poly,planes,top=25)=>{let s=prism(poly,B,top);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};

// Schip: u 0..22,45, v -10,96..0 (BAG). Zadeldak uit de 3D BAG (LoD2.2) en het AHN-DSM: nok NAP +11,64 op v -5,48,
// goot NAP +7,1 aan beide zijden, dus 0,828 m per m (39,6°). Achter een wolfseinde: de nok houdt op bij u 19,8 en het
// schild daalt 0,864 m per m tot NAP +9,35 op de achtergevel; daaronder staat de achtergevel recht.
const L=22.45,W0=-10.96,VC=-5.48,K=.828,RZ=z(11.64),KH=.864,HU=19.8;
const sides=[[0,K,RZ-K*VC],[0,-K,RZ+K*VC]],hip=[-KH,0,RZ+KH*HU];
const nave=roofed(rect(0,W0,L,0),[...sides,hip]);
const roofZ=(v)=>RZ-K*Math.abs(v-VC);
// Overstek met witte bakgoot op klossen langs beide langsgevels (foto's): 0,3 m uit de muur, 0,12 m dik aan de rand,
// onderkant onder 45° terug naar de muur; bovenkant in het dakvlak. Aan de achterkant ingekort tot onder het schild.
const eave=(u0,u1,vw,out)=>{const vo=vw+out*.3,vi=vw-out*.1,pts=[];
  for(const u of [u0,u1])pts.push([u,vi,roofZ(vi)],[u,vo,roofZ(vo)],[u,vo,roofZ(vo)-.12],[u,vi,roofZ(vo)-.12-.4]);return hull(pts)};
const eaves=[eave(0,L,W0,-1),eave(0,L,0,1)];
// Afdak langs de noordwestgevel (BAG u 9,7..13,55 tot v -12,38; 3D BAG: het dakvlak van het schip loopt door tot
// NAP +5,9).
const leanTo=roofed(rect(9.7,-12.38,13.55,W0+.1),[sides[0]]);

// Voorgevel: middenrisaliet van 3,9 m (lisenen in de foto van recht voor) 0,25 m naar voren, tot in de top onder de
// toren; hoeklisenen van 0,6 m om de hoek; lijst met dubbele witte band op gootHoogte (onderkant onder 45°).
const risalit=roofed(rect(-.25,VC-1.95,.05,VC+1.95),sides);
const lisenen=[];
for(const [v0,v1] of [[W0-.2,W0+.6],[-.6,.2]])lisenen.push(prism(rect(-.2,v0,.6,v1),B,z(6.85)));
// Zijgevels: vijf traveeën van 4,49 m met lisenen tot onder de goot (foto's van de zuidoostgevel).
const BAY=L/5;
for(let k=1;k<5;k++){const u=BAY*k;for(const [v0,v1] of [[W0-.2,W0+.05],[-.05,.2]])lisenen.push(prism(rect(u-.25,v0,u+.25,v1),B,z(6.55)))}
for(const [v0,v1] of [[W0-.2,W0+.05],[-.05,.2]])lisenen.push(prism(rect(L-.6,v0,L,v1),B,z(6.55)));
const cornice=hull([W0-.15,.15].flatMap(v=>[[-.45,v,z(7.12)],[0,v,z(7.12)],[-.45,v,z(6.9)],[.05,v,z(6.4)]]));

// Houten geveltoren op de top van de voorgevel (3D BAG: blok van 2,4 m, AHN-DSM rond de toren NAP +13,0..14,1):
// romp tot NAP +13,35, kroonlijst 0,2 m uit (onderkant 45°) tot +13,6, daarop een achtkante naaldspits tot NAP +19,0
// (AHN-DSM 18,6 op een pixel naast de top; schuine foto's: spits ongeveer 2,2 maal de rompbreedte boven de lijst).
const TU=1.0,TH=1.2;
const tower=prism(rect(TU-TH-.05,VC-TH,TU+TH,VC+TH),z(10),z(13.35));
const cap=hull([[TH,z(13.15)],[TH+.2,z(13.35)],[TH+.2,z(13.6)]].flatMap(([r,h])=>[[TU-r,VC-r,h],[TU+r,VC-r,h],[TU+r,VC+r,h],[TU-r,VC+r,h]]));
const needle=spire([TU,VC],.76,z(13.6)-.02,z(19.0),8,0);

// Ingangspartij in het risaliet: witte omlijsting van 2,0 m, 0,2 m voor het risaliet, tot NAP +4,45.
const portal=prism(rect(-.45,VC-1.0,-.2,VC+1.0),B,z(4.45));

let solid=union([nave,...eaves,leanTo,risalit,...lisenen,cornice,tower,cap,needle,portal]);

// Platte zalen achter de kerk (1924 en later; 3D BAG en AHN-DSM): zaal A om de achtergevel heen tot NAP +4,62 met zes
// lichtkoepels (ortho), zaal B daarachter tot NAP +5,27 met twee lichtstroken.
const hallA=union([prism(rect(18.55,-.1,26.5,5.59),B,z(4.62)),prism(rect(17.88,2.8,18.6,5.29),B,z(4.62)),
  prism(rect(22.3,W0+.05,26.5,0),B,z(4.62)),prism(rect(21.0,-15.13,26.64,W0+.1),B,z(4.62))]);
const hallB=prism(rect(26.4,-10.84,33.87,5.59),B,z(5.27));
const dome=(u,v)=>hull([[.55,z(4.6)],[.35,z(5.05)]].flatMap(([r,h])=>[[u-r,v-r,h],[u+r,v-r,h],[u+r,v+r,h],[u-r,v+r,h]]));
const domes=[[20.75,1.75],[24.65,1.75],[23.75,-1.75],[23.75,-4.25],[23.75,-6.75],[25.15,-9.15]].map(([u,v])=>dome(u,v));
const strips=[prism(rect(26.8,1.0,29.2,1.9),z(5.2),z(5.6)),prism(rect(27.0,-7.1,29.4,-6.2),z(5.2),z(5.6))];
solid=union([solid,hallA,hallB,...domes,...strips]);

// Nissen (0,3 m diep). Spitsboog: breedte w, van z0 tot de top z1 met schouders onder 45°. 'face' is het muurvlak,
// 'n' de normaal naar buiten (in u of v).
const pointed=(c,face,n,axisU,w,z0,z1,depth=.3)=>{const r=w/2,p=[];
  for(const [a,b] of [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]])for(const d of [-.4,depth]){const off=face-n*d;p.push(axisU?[off,c+a,b]:[c+a,off,b])}return hull(p)};
const flat=(c,face,n,axisU,w,z0,z1,depth=.3)=>{const r=w/2,p=[];
  for(const [a,b] of [[-r,z0],[r,z0],[r,z1],[-r,z1]])for(const d of [-.6,depth]){const off=face-n*d;p.push(axisU?[off,c+a,b]:[c+a,off,b])}return hull(p)};
const cuts=[];
// Voorgevel (foto van recht voor, schaal op gevelbreedte 11 m en goot): twee tweelichtvensters van 2,0 m van NAP +2,55
// tot +5,95 naast het risaliet, de deur 1,4 m breed tot +4,15, drie kleine spitsboogvensters van 0,45 m erboven
// (+5,25..6,2) en twee hoge vensters van 0,45 m in de top (+7,6..9,9).
for(const s of [-1,1])cuts.push(pointed(VC+s*3.57,0,-1,true,2.0,z(2.55),z(5.95)));
cuts.push(flat(VC,-.45,-1,true,1.4,B,z(4.15),.35));
for(const s of [-.84,0,.84])cuts.push(pointed(VC+s,-.25,-1,true,.45,z(5.25),z(6.2)));
for(const s of [-.48,.48])cuts.push(pointed(VC+s,-.25,-1,true,.45,z(7.6),z(9.9)));
// Zijgevels: spitsboogvensters van 1,6 m van NAP +2,9 tot +6,3 midden in elke travee (foto's van de zuidoostgevel; de
// noordwestgevel aangenomen gelijk, behalve achter het afdak; de achterste travee aan de zuidoostkant zit achter zaal A).
for(let k=0;k<5;k++){const u=BAY*(k+.5);if(k!==4)cuts.push(pointed(u,0,1,false,1.6,z(2.9),z(6.3)));if(k!==2)cuts.push(pointed(u,W0,-1,false,1.6,z(2.9),z(6.3)))}
// Galmgaten: twee per zijde in de voorkant en beide zijkanten van de toren (0,45 m breed, NAP +11,4..12,4).
for(const s of [-.5,.5]){cuts.push(pointed(VC+s,TU-TH-.05,-1,true,.45,z(11.4),z(12.4)));
  cuts.push(pointed(TU+s,VC-TH,-1,false,.45,z(11.4),z(12.4)),pointed(TU+s,VC+TH,1,false,.45,z(11.4),z(12.4)))}
solid=solid.subtract(union(cuts));
const CU=11.2;
solid=solid.translate([-CU,-VC,0]);

// Maaiveldpunten 0,5..1 m buiten de muren (modelstelsel): voor de straatgevel, in het steegje tussen kerk en pastorie,
// langs de zuidoostgevel en rond de zalen.
const gp=[[-.8,-2],[-.8,-9],[4,-11.7],[7,-11.7],[3,.8],[15.5,.8],[17.2,3.5],[20.4,-13],[28,-11.5],[34.6,-5],[34.6,3],[30,6.2]].map(([u,v])=>[+(u-CU).toFixed(3),+(v-VC).toFixed(3)]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'It Anker Moddergat',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0058100000204054'],description:'Bakstenen zaalkerk uit 1889 onder zadeldak met wolfseinde, voorgevel met middenrisaliet, ingangsomlijsting, tweelichtvensters en houten geveltoren met achtkante naaldspits, spitsboogvensters tussen lisenen in de zijgevels, afdak aan de noordwestkant en platte zalen met lichtkoepels achter de kerk; oorsprong midden op de nok van het schip, X-as langs de nok van de straat naar achteren.',realWorld:{groundNapM:NAP,naveEaveNapM:7.1,naveRidgeNapM:11.64,hipFootNapM:9.35,towerCorniceNapM:13.6,spireTopNapM:19.0,hallANapM:4.62,hallBNapM:5.27,naveM:[L,-W0],lengthM:33.87},sources:['https://reliwiki.nl/index.php/Paesens-Moddergat,_Seewei_40_-_Gereformeerde_Kerk','https://www.openstreetmap.org/way/273751068','https://commons.wikimedia.org/wiki/File:Gereformeerde_kerk_Moddergat.jpg','https://commons.wikimedia.org/wiki/File:2023_Moddergat,_grifformearde_tsjerke_It_Anker.jpg','https://commons.wikimedia.org/wiki/File:2023_Moddergat,_griff._tsjerke_%27t_Anker.jpg','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0058100000204054','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
