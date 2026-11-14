import {union,hull,prism,rect,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Gereformeerde Kerk (Hoeksteenkerk) Middelstum, Burchtstraat 23 (gemeente Eemsdelta), rijksmonument 517379: zaalkerk uit
// 1869-1870 van A. Schotanus op de wierde, eclectisch, bruine baksteen met pilasters en rondboogvensters, zadeldak van 38° met
// een schild aan de westkant; aan de oostkant (voorgevel) een middenrisaliet met ingang, roosvenster en gepleisterde bekroning,
// waarop een vierkante, met zink beklede klokkentoren met rondboogvormige galmgaten en een achtkante koperen spits. Aan de
// noordkant een vleugel uit 1923-24 (P. en J. Tilbusscher) onder een zadeldak met noordschild en een ventilatielantaarn op de nok,
// met aan weerszijden een platte aanbouw en daarnaast de stookkelder uit 1935. Aan de zuidkant, via een lage hals, de pastorie
// uit 1869 (schilddak met plat, dakkapel aan de straat) en de naoorlogse aanbouw (lage mansardekap); die zijn geen monument,
// maar horen bij hetzelfde BAG-pand 0024100000145258 en staan dus in het model.
// Stelsel: u langs de nok naar het oosten (RD +8,04° vanaf oost, uit de zuidgevel in de BAG en de nokken in de 3D BAG), v haaks
// naar het noorden; (u, v) = (0, 0) op RD 238657,59 / 596381,28 (BAG: zuidwesthoek van de kerkzaal). De oorsprong van het model
// ligt midden in de kerkzaal op (u, v) = (16,6, 7,14); z boven NAP +3,0 (AHN-DTM rondom 2,9..3,1 op de wierde).
const slug='gereformeerde-kerk-middelstum',B=-.3,G=3.0,U0=16.6,V0=7.14,O=[238673.029,596390.67],axis=[.990181,.139795];
const roofed=(poly,planes,z=40)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const nap=z=>z-G;

// Kerkzaal (BAG): u 0 .. 33,2 (oostgevel), v 0 .. 14,28. Nok op v 7,14, NAP +17,6 (AHN-DSM 17,4..17,6, 3D BAG 17,60); goot
// NAP +12,0 (AHN 12,0..12,3 aan de muur), helling 0,784 (38,1°, 3D BAG 38,3..39,0°). Westschild van 49,5° (3D BAG 48,1°, AHN
// 1,15..1,2 per m) van de goot op de westgevel tot de nok.
const UE=33.2,VC=7.14,VN=14.28,E=nap(12.0),R=nap(17.6),S=(R-E)/VC,H=Math.tan(49.5*Math.PI/180);
const sideP=(d=0)=>[[0,S,R+d-S*VC],[0,-S,R+d+S*VC]];
const hall=roofed(rect(0,0,UE,VN),[...sideP(),[H,0,E]]);
// Oostgevel: gemetselde gevelrand 0,35 m boven de pannen (foto's: opklimmend fries), hoekpilasters met kap tot NAP +12,9.
const gableRim=roofed(rect(UE-.5,0,UE,VN),sideP(.35));
const cornerCaps=[prism(rect(UE-.4,-.3,UE+.3,.5),B,nap(12.9)),prism(rect(UE-.4,VN-.5,UE+.3,VN+.3),B,nap(12.9))];

// Vleugel 1923-24 (BAG u 9,69 .. 23,66 tot v 21,15): zadeldak van 38,3° (3D BAG) met de nok NAP +17,55 op u 16,675 tot de nok
// van de kerkzaal, noordschild van 50° (3D BAG 50,2°), goot NAP +12,0.
const WU0=9.69,WU1=23.66,WN=21.15,WC=(WU0+WU1)/2,RW=nap(17.55),SW=(RW-E)/(WC-WU0),HW=Math.tan(50*Math.PI/180);
const wing=roofed(rect(WU0,VC,WU1,WN),[[SW,0,RW-SW*WC],[-SW,0,RW+SW*WC],[0,-HW,E+HW*WN]]);
// Ventilatielantaarn op de top van het noordschild (foto's 2015, RCE; AHN-DSM 19,1): kast van 1,2 m tot NAP +18,4 met een
// piramidedakje tot NAP +19,2. Windvaan weggelaten.
const LV=WN-(RW-E)/HW,lantern=union([prism(rect(WC-.6,LV-.6,WC+.6,LV+.6),nap(16.3),nap(18.4)),
  hull([[WC-.6,LV-.6,nap(18.4)],[WC+.6,LV-.6,nap(18.4)],[WC+.6,LV+.6,nap(18.4)],[WC-.6,LV+.6,nap(18.4)],[WC,LV,nap(19.2)]])]);
// Platte aanbouwen aan weerszijden van de vleugel, NAP +8,0 (3D BAG 7,94..8,10, AHN 8,0), en de stookkelder uit 1935 tegen de
// noordgevel, NAP +5,3 (3D BAG 5,23..5,30). Kroonlijst als kraag van 45°, 0,25 m buiten de gevel.
const annexE=[23.56,17.63,26.52,20.7],annexW=[6.6,17.76,9.79,20.95],boiler=[3.84,14.18,9.79,17.86];
const flat=([a,b,c,d],z)=>prism(rect(a,b,c,d),B,nap(z));
const edge=([x0,y0,x1,y1],z,o=.25)=>hull([...rect(x0,y0,x1,y1).map(([x,y])=>[x,y,nap(z)-.6]),...rect(x0-o,y0-o,x1+o,y1+o).flatMap(([x,y])=>[[x,y,nap(z)-o-.1],[x,y,nap(z)]])]);
const annexes=[flat(annexE,8.0),flat(annexW,8.0),flat(boiler,5.3),edge([23.66,17.63,26.52,20.7],8.0),edge([6.6,17.76,9.69,20.95],8.0)];

// Middenrisaliet (BAG u 33,2 .. 35,41, v 4,79 .. 9,85), boven het dak doorgetrokken tot de toren (AHN-DSM 18,1 aan beide kanten
// van de toren), plat tot NAP +18,1; voorop een gepleisterde bekroning tot NAP +18,6 en hoekpilasters met kap tot NAP +18,9.
const RU1=35.41,RV0=4.79,RV1=9.85,RVC=(RV0+RV1)/2;
const risalit=prism(rect(31.0,RV0,RU1,RV1),B,nap(18.1));
const crown=roofed(rect(RU1-.6,RV0,RU1,RV1),[[0,.2,nap(18.6)-.2*RVC],[0,-.2,nap(18.6)+.2*RVC]]);
const pin=(v0,v1)=>union([prism(rect(RU1-.6,v0,RU1+.2,v1),B,nap(18.4)),hull([...rect(RU1-.6,v0,RU1+.2,v1).map(([x,y])=>[x,y,nap(18.4)]),[RU1-.2,(v0+v1)/2,nap(18.95)]])]);
const pinnacles=[pin(RV0-.1,RV0+.7),pin(RV1-.7,RV1+.1)];

// Klokkentoren (AHN-DSM: romp u 31,3 .. 34,7, v 5,3 .. 8,9, plat NAP +25,2..25,4; foto 2023 recht van voren): met zink beklede
// voet van 3,6 m tot NAP +20,6, klokkenverdieping van 2,9 m met een rondboogvormig galmgat aan elke kant tot NAP +24,9,
// kroonlijst van 3,3 m tot NAP +25,3 (kraag van 45°), achtkante spits van 1,1 m breed tot NAP +29,2 (AHN-piek 30,1 op de
// windvaan; bol, windvaan en makelaar weggelaten).
const TU=33.0,TV=7.2,sq=(w,z0,z1)=>prism(rect(TU-w/2,TV-w/2,TU+w/2,TV+w/2),z0,z1);
const towerBase=sq(3.6,nap(17.5),nap(20.6)),belfry=sq(2.9,nap(20.5),nap(24.9));
const cornice=union([sq(3.3,nap(24.9),nap(25.3)),hull([...rect(TU-1.45,TV-1.45,TU+1.45,TV+1.45).map(([x,y])=>[x,y,nap(24.7)]),...rect(TU-1.65,TV-1.65,TU+1.65,TV+1.65).map(([x,y])=>[x,y,nap(24.91)])])]);
const oct=(r,z)=>Array.from({length:8},(_,k)=>[TU+r*Math.cos(Math.PI/8+k*Math.PI/4),TV+r*Math.sin(Math.PI/8+k*Math.PI/4),z]);
const spire=hull([...oct(.6,nap(25.2)),[TU,TV,nap(29.2)]]);

// Hals en naoorlogse aanbouw aan de zuidkant: lage strook met plat dak NAP +6,5 (3D BAG 6,44..6,51) en een blok met een
// mansardekap van 51° (3D BAG 49,4..51,3°) van de goot NAP +6,7 tot een plat NAP +8,5 (3D BAG 8,48..8,51).
const link=[[22.39,-3.4,33.3,-1.06],[22.39,-1.06,26.69,.2],[29.9,-15.73,33.3,-3.2]].map(r=>flat(r,6.5));
const NU0=22.2,NU1=30.0,NV0=-16.32,NV1=-3.3,NE=nap(6.7),NS=1.25;
const annex50=roofed(rect(NU0,NV0,NU1,NV1),[[NS,0,NE-NS*NU0],[-NS,0,NE+NS*NU1],[0,NS,NE-NS*NV0],[0,-NS,NE+NS*NV1]],nap(8.5));
// Pastorie (BAG u 33,08 .. 47,84, v -16,09 .. -2,9): goot NAP +8,0, schilddak van 37,5° (3D BAG 37,1..37,8°) tot een plat
// NAP +10,4 (3D BAG 10,23..10,46), vier schoorstenen op de hoeken van het plat (AHN 11,0), en aan de straat (oostgevel) een
// dakkapel met topgevel tot NAP +10,8 (AHN 10,8; RCE-foto vanaf de Burchtstraat).
const PU0=33.08,PU1=47.84,PV0=-16.09,PV1=-2.9,PE=nap(8.0),PS=Math.tan(37.5*Math.PI/180);
const pastorie=roofed(rect(PU0,PV0,PU1,PV1),[[PS,0,PE-PS*PU0],[-PS,0,PE+PS*PU1],[0,PS,PE-PS*PV0],[0,-PS,PE+PS*PV1]],nap(10.4));
const DV=-9.5,dormer=roofed(rect(44.6,DV-1.3,PU1,DV+1.3),[[0,.92,nap(10.8)-.92*DV],[0,-.92,nap(10.8)+.92*DV]]);
const chimneys=[[35.6,-6.0],[35.6,-13.0],[45.3,-6.0],[45.3,-13.0]].map(([u,v])=>prism(rect(u-.45,v-.45,u+.45,v+.45),nap(9.5),nap(11.0)));
chimneys.push(prism(rect(26.8,-12.0,27.7,-11.1),nap(8.0),nap(9.2)));

// Bakgoten op klossen: kraag van 45° tot 0,45 m buiten de muur (AHN 11,7 een halve meter buiten de zuidgevel).
const gut=([a0,a1],[b0,b1],n,e,o=.45)=>{const p=[];for(const [x,y] of [[a0,a1],[b0,b1]])for(const [d,z] of [[-.3,e-o-.5],[o,e-.2],[o,e+.1],[-.3,e+.1]])p.push([x+n[0]*d,y+n[1]*d,z]);return hull(p)};
const gutters=[gut([-.45,0],[UE,0],[0,-1],E),gut([0,-.45],[0,VN+.45],[-1,0],E),gut([-.45,VN],[WU0,VN],[0,1],E),gut([WU1,VN],[UE,VN],[0,1],E),
  gut([WU0,VN],[WU0,WN+.45],[-1,0],E),gut([WU1,VN],[WU1,WN+.45],[1,0],E),gut([WU0-.45,WN],[WU1+.45,WN],[0,1],E),
  gut([PU0,PV0],[PU1+.45,PV0],[0,-1],PE),gut([PU0,PV1],[PU1+.45,PV1],[0,1],PE),gut([PU1,PV0-.45],[PU1,PV1+.45],[1,0],PE),
  gut([NU0-.3,NV0],[NU1,NV0],[0,-1],NE,.3),gut([NU0,NV0-.3],[NU0,NV1],[-1,0],NE,.3)];
// Pilasters: acht in de zuidgevel (zeven traveeën van 4,74 m), drie aan weerszijden van de vleugel in de noordgevel.
const BAY=UE/7,pil=(u,side)=>prism(side<0?rect(u-.35,-.25,u+.35,.05):rect(u-.35,VN-.05,u+.35,VN+.25),B,E-.25);
const pilasters=[...[0,1,2,3,4,5,6].map(k=>pil(k*BAY+(k?0:.35),-1)),pil(.35,1),pil(BAY,1),pil(2*BAY,1),pil(5*BAY,1),pil(6*BAY,1)];

let solid=union([hall,gableRim,...cornerCaps,wing,lantern,...annexes,risalit,crown,...pinnacles,towerBase,belfry,cornice,spire,
  ...link,annex50,pastorie,dormer,...chimneys,...gutters,...pilasters]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1 NAP; rondboog als spitse top (50°), rechthoekig
// venster met een bovenkant onder 50° naar binnen, zodat de nis zonder steun print.
const niche=(c,n,w,z0,z1,depth=.35)=>{const t=[-n[1],n[0]],r=w/2,pts=[];z0=nap(z0);z1=nap(z1);
  for(const dd of [-.4,depth])for(const [s,z] of [[-r,z0],[r,z0],[r,z1-1.2*r],[0,z1],[-r,z1-1.2*r]])pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z]);return hull(pts)};
const win=(c,n,w,z0,z1,depth=.3)=>{const t=[-n[1],n[0]],r=w/2,pts=[];z0=nap(z0);z1=nap(z1);
  for(const [dd,zt] of [[-.4,z1+.48],[depth,z1-1.2*depth]])for(const [s,z] of [[-r,z0],[r,z0],[r,zt],[-r,zt]])pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z]);return hull(pts)};
const N_=[0,1],S_=[0,-1],E_=[1,0],W_=[-1,0],cuts=[];
const bays=[0,1,2,3,4,5,6].map(k=>(k+.5)*BAY);
// Zuidgevel: zes rondboogvensters en midden een nis even groot (foto's 2015, 2023), in de westelijke travee een deur onder een
// lager venster; het venster boven de hals begint hoger.
bays.forEach((u,k)=>cuts.push(niche([u,0],S_,1.7,k===0?7.4:k===5?6.9:6.0,10.9)));
cuts.push(win([bays[0],0],S_,1.1,3.0,5.6));
// Noordgevel: twee rondboogvensters aan elke kant van de vleugel (RCE-foto's).
for(const u of [bays[0],bays[1],bays[5],bays[6]])cuts.push(niche([u,VN],N_,1.7,6.0,10.9));
// Westgevel: vier keer twee rondboogvensters met midden een nis (monumentomschrijving).
for(const v of [1.75,4.6,9.68,12.53])cuts.push(niche([0,v],W_,1.2,4.2,6.5),niche([0,v],W_,1.4,7.4,10.9));
cuts.push(niche([0,VC],W_,1.4,4.2,10.9));
// Oostgevel naast het risaliet: hoog rondboogvenster boven een getoogd venster (foto 2023).
for(const v of [2.4,12.05])cuts.push(niche([UE,v],E_,1.5,7.0,11.0),win([UE,v],E_,1.3,5.0,6.2));
// Risaliet: ingang met rondboog, hoog venster en roosvenster (als spitse nis) in de voorgevel, deur onder rondboog in beide zijgevels.
cuts.push(niche([RU1,RVC],E_,1.7,3.0,6.4),niche([RU1,RVC],E_,1.5,8.2,13.0));
cuts.push(niche([RU1,RVC],E_,1.4,13.95,15.6));
cuts.push(niche([34.3,RV0],S_,1.1,3.0,5.9),niche([34.3,RV1],N_,1.1,3.0,5.9));
// Klokkenverdieping: rondboogvormig galmgat aan elke kant als nis van 0,4 m.
for(const [c,n] of [[[TU+1.45,TV],E_],[[TU-1.45,TV],W_],[[TU,TV+1.45],N_],[[TU,TV-1.45],S_]])cuts.push(niche(c,n,1.1,21.2,24.3,.4));
// Vleugel: twee rondboogvensters boven elkaar in de zijgevels, boven twee en beneden twee in de noordgevel (RCE-foto's).
for(const v of [15.9,19.4])cuts.push(niche([WU1,v],E_,1.5,8.6,11.0),niche([WU0,v],W_,1.5,8.6,11.0));
cuts.push(niche([WU1,15.9],E_,1.3,5.2,7.4),niche([WU0,15.9],W_,1.3,5.6,7.4));
for(const u of [13.3,20.05])cuts.push(niche([u,WN],N_,1.5,8.6,11.0),niche([u,WN],N_,1.3,5.2,7.4));
// Aanbouwen: deuren en vensters (foto's 2015, RCE).
cuts.push(win([26.52,19.17],E_,1.3,5.0,7.0),win([25.1,20.7],N_,1.0,3.0,5.6),win([6.6,19.4],W_,1.0,3.0,5.8),win([8.15,20.95],N_,1.3,5.0,7.0),
  win([5.2,17.86],N_,1.2,3.6,4.7),win([3.84,16.0],W_,1.2,3.6,4.7));
// Pastorie: grote vensters rondom, venster in de dakkapel; naoorlogse aanbouw: deur en vensters; deur in de hals.
for(const v of [-4.6,-7.0,-12.0,-14.4])cuts.push(win([PU1,v],E_,1.3,4.2,6.9));
cuts.push(win([PU1,DV],E_,1.3,4.2,6.9),win([PU1,DV],E_,1.0,8.6,9.9));
for(const u of [36.2,39.3,42.4,45.5])cuts.push(win([u,PV1],N_,1.3,4.2,6.9),win([u,PV0],S_,1.3,4.2,6.9));
cuts.push(win([23.4,NV0],S_,1.0,3.0,5.3));
for(const u of [25.0,26.5,28.0])cuts.push(win([u,NV0],S_,1.0,4.0,5.8));
for(const v of [-6.0,-9.0,-12.0])cuts.push(win([NU0,v],W_,1.2,4.0,5.8));
cuts.push(win([33.3,-1.98],E_,1.0,3.0,5.4));
solid=solid.subtract(union(cuts)).translate([-U0,-V0,0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));

// Maaiveld: punten 0,6..1 m buiten de gevels rondom (wierde, AHN-DTM 2,9..3,1).
const gp=[[-.8,3],[-.8,11],[8,-.8],[18,-.8],[2,15.1],[16.7,22.0],[36.2,7.3],[34.0,12.5],[26,-17.1],[48.7,-9.5],[40,-16.9],[40,-2.1]].map(([u,v])=>[+(u-U0).toFixed(2),+(v-V0).toFixed(2)]);
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Gereformeerde Kerk Middelstum',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0024100000145258'],description:'Zaalkerk uit 1869-1870 (A. Schotanus) met westschild, middenrisaliet en zinken klokkentoren met achtkante spits aan de oostkant, vleugel uit 1923-24 met lantaarn en platte aanbouwen aan de noordkant, pastorie en naoorlogse aanbouw via een hals aan de zuidkant; oorsprong midden in de kerkzaal, X-as oost langs de nok.',realWorld:{groundNapM:G,eaveNapM:12.0,ridgeNapM:17.6,roofPitchDeg:+(Math.atan(S)*180/Math.PI).toFixed(1),hipPitchDeg:49.5,towerCorniceNapM:25.3,spireTopNapM:29.2,wingRidgeNapM:17.55,pastorieFlatNapM:10.4,hallM:[33.2,14.28],built:1869,extended:1924,architect:'A. Schotanus',rijksmonument:517379},sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/517379','https://reliwiki.nl/index.php/Middelstum,_Burchtstraat_23_-_Hoeksteenkerk','https://commons.wikimedia.org/wiki/Category:Gereformeerde_kerk,_Middelstum','https://commons.wikimedia.org/wiki/File:Middelstum,_Hoekstientsjerke.jpg','https://commons.wikimedia.org/wiki/File:Middelstum,_grifformearde_tsjerke.jpg','https://www.openstreetmap.org/way/50983696','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0024100000145258','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
