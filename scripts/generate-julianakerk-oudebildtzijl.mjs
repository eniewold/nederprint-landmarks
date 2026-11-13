import {union,hull,prism,rect,ring3,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Julianakerk Oudebildtzijl (Dominee Schuilingstraat 6), rijksmonument 46547: doopsgezinde vermaning uit 1806, in 1860
// vergroot, met in 1906 de pastorie ervoor en daarop de houten Julianatoren (de Julianaklok hangt er sinds 1909). De
// vermaning is een bakstenen zaal met rondboogvensters en een oculus onder een pannen schilddak (driezijdig: de voorkant
// steekt als klein schild boven de pastorie uit). De pastorie heeft een mansardekap met plat dak, een middenrisaliet met
// rondboogdeur en twee rondboogvensters, en aan de westkant een opgaande muur met schoorsteen. Op de risaliet staat de toren:
// bakstenen voet, uurwerkgeleding met kroonlijst, omgang met balustrade, open klokkenkamer met rondbogen, kroonlijst en een
// ingesnoerde naaldspits. Aan de oostkant tussen pastorie en vermaning een platte gang. Alles is één BAG-pand: 0063100000006922.
// Gebouwstelsel: u langs de as van voor (straat, ZZW) naar achter (69,3 graden in RD, uit de langsgevels van het BAG-pand:
// 68,3..70,0, en de nok in de 3D BAG), v 90 graden linksom (WNW); (u, v) = (0, 0) op de zuidoosthoek van de pastorie,
// RD 177049,66 / 590522,95. De oorsprong ligt op de torenas (u 1,55, v 4,85); z boven maaiveld NAP +3,35 (AHN dtm_05m:
// straat 3,5..3,6, zijkanten 3,3..3,4, achter 3,0..3,1).
const slug='julianakerk-oudebildtzijl',B=-.3,G0=3.35,nap=z=>z-G0;
const deg=69.3,rad=deg*Math.PI/180,C0=[177049.66,590522.953],TC=[1.55,4.85];
const axis=[+Math.cos(rad).toFixed(5),+Math.sin(rad).toFixed(5)];
const O=[+(C0[0]+TC[0]*Math.cos(rad)-TC[1]*Math.sin(rad)).toFixed(2),+(C0[1]+TC[0]*Math.sin(rad)+TC[1]*Math.cos(rad)).toFixed(2)];
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const sq=(h,z,c=TC)=>ring3(rect(c[0]-h,c[1]-h,c[0]+h,c[1]+h),z);
const sqr=(h,c=TC)=>rect(c[0]-h,c[1]-h,c[0]+h,c[1]+h);
const oct=(r,z,c=TC)=>Array.from({length:8},(_,k)=>{const t=(k+.5)*Math.PI/4;return [c[0]+r*Math.cos(t),c[1]+r*Math.sin(t),z]});
// Kraag van 45 graden onder een lijst: van de muurlijn op z - d naar de buitenlijn op z.
const corbel=(inner,outer,z,d)=>hull([...ring3(inner,z-d),...ring3(outer,z)]);

// ---- Pastorie (1906), BAG u 0..6,27, v 0..9,78 ----
// Mansardekap (3D BAG LoD2.2 en AHN dsm_05m): plat dak op NAP +10,75, mansardevlakken met helling 2,0 (63 graden; 3D BAG
// oost 1,97, west 2,03, achter 1,93) vanaf de dakvoet op NAP +7,8 in het gevelvlak. Aan de westkant loopt de gevel tussen
// u 1,5 en 4,2 recht door tot het platte dak (3D BAG: plat tot v 9,79; DSM 10,0..10,5 op de gevellijn; foto's 2018 en 2023).
const PU=6.27,PV=9.78,EAVE=nap(7.8),TOP=nap(10.75),SM=2.0,WU=4.2;
const front=[SM,0,EAVE],east=[0,SM,EAVE],rear=[-SM,0,EAVE+SM*PU],west=[0,-SM,EAVE+SM*PV];
const pastorie=union([trim(prism(rect(0,0,WU,PV),B,TOP),[front,east,rear]),trim(prism(rect(WU,0,PU,PV),B,TOP),[front,east,rear,west])]);
// Witte kroonlijst op de dakvoet (foto's): NAP +7,45..7,8, 0,3 m overstek op een kraag van 45 graden, langs voor- en zijgevels.
const PW=rect(0,0,PU,PV),PO=rect(-.3,-.3,PU,PV+.3);
const pCornice=union([corbel(PW,PO,nap(7.45),.3),prism(PO,nap(7.45),EAVE)]);
// Westgevel: kroonlijst op de opgaande muur (NAP +10,45..10,8) en een venster; schoorsteen achter het venster (DSM 11,0 op
// u 3,0 / v 9,5; foto 2023: circa 1,1 m boven het platte dak).
const wCornice=union([corbel(rect(1.5,PV-.05,WU,PV),rect(1.5,PV-.05,WU,PV+.2),nap(10.45),.2),prism(rect(1.5,PV-.05,WU,PV+.2),nap(10.45),nap(10.8))]);
const chimney=prism(rect(2.55,8.9,3.45,9.8),nap(9.5),nap(11.85));
// Middenrisaliet (foto's): 3,0 m breed, 0,15 m voor de gevel, tot een kroonlijst op NAP +10,45..10,85 met 0,2 m overstek.
const RV0=3.35,RV1=6.35,RU=-.15;
const risalit=union([prism(rect(RU,RV0,3.1,RV1),B,nap(10.45)),corbel(rect(RU,RV0,3.1,RV1),rect(RU-.2,RV0-.2,3.1,RV1+.2),nap(10.45),.2),prism(rect(RU-.2,RV0-.2,3.1,RV1+.2),nap(10.45),nap(10.85))]);

// ---- Gang tussen pastorie en vermaning (BAG u 3,4..11,32, v -1,95..1,2), plat dak op NAP +6,6 (3D BAG 6,55..6,67) ----
const gang=prism(rect(3.4,-1.95,11.32,1.2),B,nap(6.6));

// ---- Vermaning (1806/1860), BAG u 6,27..21,5, v 1,2..8,45 ----
// Schilddak (3D BAG en DSM): nok op NAP +12,6 van u 6,15 tot 18,78 op v 4,83; zijvlakken helling 1,30 (52 graden; 3D BAG
// 1,314 en 1,277), achterschild 1,77 (3D BAG 1,772), voorschild 1,30 boven de pastorie (3D BAG 1,316, voet op u 5,0).
// Muren tot NAP +7,55, bakgoot 0,3 m buiten de gevels tot NAP +7,8 op een kraag van 45 graden (foto's: witte goot op klossen).
const HU0=5.0,HU1=21.5,HV0=1.2,HV1=8.45,R=nap(12.6),VR=4.83,UR1=6.15,UR2=18.78,SS=1.30,SR=1.77,GB=nap(7.55),GT=nap(7.8);
const HW=rect(HU0,HV0,HU1,HV1),HO=rect(HU0,HV0-.3,HU1+.3,HV1+.3);
const hplanes=[[0,SS,R-SS*VR],[0,-SS,R+SS*VR],[-SR,0,R+SR*UR2],[SS,0,R-SS*UR1]];
const hall=union([prism(HW,B,GB),corbel(HW,HO,GB,.3),prism(HO,GB,GT),trim(prism(HO,GB,R+1),hplanes)]);

// ---- Julianatoren (1906) op de risaliet, as op u 1,55 / v 4,85 ----
// Hoogtes uit het DSM (kroonlijst klokkenkamer 16,2..16,6, omgang 14,5..15,1, spitspunt 23,2 = windvaan), de 3D BAG (plat
// vlak 3,1 × 3,1 m op NAP +13,26) en de verhoudingen op de foto's van 1984/1987 (RCE) en 2018/2023: bakstenen voet tot 11,65,
// uurwerkgeleding 2,6 m tot 13,0, kroonlijst 3,1 m tot 13,3, omgang met dichte balustrade 2,9 m tot 14,3, klokkenkamer 2,2 m
// met twee rondbogen per zijde tot 16,0, kroonlijst 2,8 m tot 16,3, en een ingesnoerde naaldspits: vierkant op de lijst,
// via ingesnoerde hoeken naar een achtkant op 17,2 en een naald tot 21,6 inclusief de bol.
const tower=union([
  prism(sqr(1.45),nap(10.7),nap(11.5)),corbel(sqr(1.45),sqr(1.55),nap(11.5),.1),prism(sqr(1.55),nap(11.5),nap(11.65)),
  prism(sqr(1.3),nap(11.6),nap(13.0)),
  corbel(sqr(1.3),sqr(1.55),nap(13.0),.25),prism(sqr(1.55),nap(13.0),nap(13.3)),
  prism(sqr(1.45),nap(13.3),nap(14.3)),
  prism(sqr(1.1),nap(14.2),nap(16.0)),
  corbel(sqr(1.1),sqr(1.4),nap(16.0),.3),prism(sqr(1.4),nap(16.0),nap(16.3)),
  hull([...sq(1.2,nap(16.25)),...oct(.85,nap(17.2))]),hull([...oct(.85,nap(17.15)),[TC[0],TC[1],nap(21.6)]]),
]);

// ---- Blinde nissen ----
// niche: c op de gevel, n uitwendige normaal, breedte w, z0..z1, top van 45 graden; begint 0,1 m buiten de gevel.
const niche=(c,n,w,z0,z1,depth=.4)=>{const r=w/2,p=[];for(const [a,b] of [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]])for(const d of [0,depth])p.push([a,d,b]);
  return hull(p).rotate([0,0,Math.atan2(n[0],-n[1])*180/Math.PI]).translate([c[0]+n[0]*.1,c[1]+n[1]*.1,0])};
const F_=[-1,0],Bk=[1,0],E_=[0,-1],W_=[0,1],cuts=[],tcuts=[];
// Voorgevel pastorie (foto's): twee vensters van 1,1 m per vleugel met segmentbogen, NAP +4,2..7,0; in de risaliet de deur
// met bovenlicht en rondboog tot NAP +7,1 en daarboven twee rondboogvensters van 0,55 m tot NAP +10,1.
for(const v of [1.0,2.4,7.35,8.8])cuts.push(niche([0,v],F_,1.1,nap(4.2),nap(7.0)));
cuts.push(niche([RU,4.85],F_,1.4,0,nap(7.1),.45));
for(const v of [4.5,5.2])cuts.push(niche([RU,v],F_,.55,nap(8.3),nap(10.1),.35));
// Westgevel van de pastorie: venster in de opgaande muur (foto 2023).
cuts.push(niche([1.95,PV],W_,.9,nap(8.4),nap(10.1),.35));
// Gang: dubbele deur in de voorgevel (foto RCE 1987).
cuts.push(niche([3.4,-.4],F_,1.4,0,nap(5.9),.4));
// Vermaning (foto's RCE 1987): westgevel met deur, oculus en drie rondboogvensters van 1,6 m (NAP +4,7..7,1); oostgevel drie
// vensters (alleen de achterste twee op de foto); achtergevel twee vensters.
cuts.push(niche([7.3,HV1],W_,1.0,0,nap(5.7)));
for(const u of [12.4,15.5,18.6])cuts.push(niche([u,HV1],W_,1.6,nap(4.7),nap(7.1)),niche([u,HV0],E_,1.6,nap(4.7),nap(7.1)));
for(const v of [3.0,6.66])cuts.push(niche([HU1,v],Bk,1.5,nap(4.7),nap(7.0)));
const oc=Array.from({length:8},(_,k)=>{const t=k*Math.PI/4;return [.65*Math.cos(t),.65*Math.sin(t)]});
cuts.push(prism(oc,0,.45).rotate([-90,0,0]).translate([9.1,HV1-.35,nap(5.4)]));
// Klokkenkamer: twee rondbogen van 0,6 m per zijde, NAP +14,3..15,6.
for(const d of [-.45,.45]){const z0=nap(14.3),z1=nap(15.6);
  tcuts.push(niche([TC[0]-1.1,TC[1]+d],F_,.6,z0,z1,.3),niche([TC[0]+1.1,TC[1]+d],Bk,.6,z0,z1,.3),niche([TC[0]+d,TC[1]-1.1],E_,.6,z0,z1,.3),niche([TC[0]+d,TC[1]+1.1],W_,.6,z0,z1,.3))}
const body=union([pastorie,pCornice,wCornice,chimney,risalit,gang,hall]).subtract(union(cuts));
const solid=union([body,tower.subtract(union(tcuts))]).translate([-TC[0],-TC[1],0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));
// Maaiveldpunten 0,6..1 m buiten de gevels: voor de pastorie, langs de westgevel van pastorie en vermaning, langs de
// oostgevel van de vermaning en achter de vermaning (model-coördinaten: u - 1,55, v - 4,85).
const gp=[[-.8,1.2],[-.8,4.85],[-.8,8.6],[2,10.5],[6,10.5],[10,9.2],[15,9.2],[19,9.2],[13,.5],[17,.5],[22.2,3],[22.2,6.6]].map(([u,v])=>[+(u-TC[0]).toFixed(2),+(v-TC[1]).toFixed(2)]);
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Julianakerk Oudebildtzijl',origin:O,xAxis:axis,groundOffsetMetres:-.1,groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.0063100000006922'],
  description:'Julianakerk van Oudebildtzijl: doopsgezinde vermaning uit 1806/1860 met schilddak, rondboogvensters en oculus, ervoor de pastorie uit 1906 met mansardekap en middenrisaliet waarop de houten Julianatoren met uurwerkgeleding, omgang, open klokkenkamer en ingesnoerde naaldspits staat; oorsprong op de torenas op het maaiveld, X-as langs de kerk van de straat naar achteren.',
  realWorld:{groundNapM:G0,pastorieEaveNapM:7.8,pastorieTopNapM:10.75,mansardPitchDeg:63,hallEaveNapM:7.8,hallRidgeNapM:12.6,hallPitchDeg:52,towerClockCorniceNapM:13.3,towerBellCorniceNapM:16.3,spireTopNapM:21.6,ahnTopNapM:23.2,pastorieM:[PU,PV],hallM:[HU1-6.27,HV1-HV0],built:[1806,1860,1906],rijksmonument:46547},
  sources:['https://reliwiki.nl/index.php/Oudebildtzijl,_Dominee_Schuilingstraat_6_-_Julianakerk_(1806_-_1997)','https://monumentenregister.cultureelerfgoed.nl/monumenten/46547','https://commons.wikimedia.org/wiki/Category:Julianakerk,_Oudebildtzijl','https://commons.wikimedia.org/wiki/File:2023_Aldebiltsyl,_Julianatsjerke.jpg','https://commons.wikimedia.org/wiki/File:Doopsgezinde_kerk_Oudebildtzijl.JPG','https://commons.wikimedia.org/wiki/File:De_Julianakerk_in_Oudebildtzijl.jpg','https://commons.wikimedia.org/wiki/File:Exterieur_VOORGEVEL_-_Oudebildtzijl_-_20268176_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Exterieur_LINKERZIJGEVEL_-_Oudebildtzijl_-_20268181_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Exterieur_ACHTER_GEVEL_-_Oudebildtzijl_-_20268186_-_RCE.jpg','https://www.openstreetmap.org/way/302679548','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0063100000006922','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
