import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// H. Fredericuskerk (Sint-Fredericuskerk) in Sloten (De Fryske Marren), Kapelstreek 223: rooms-katholieke kerk uit 1933
// van A. Witteveen in traditionalistische vormen, op de plek van een voorganger uit 1818 (de BAG geeft bouwjaar 1918). Een
// zaalkerk onder een steil zadeldak met een recht gesloten, smaller koor aan de westkant, een laag portaal met spitsboogdeur
// voor de oostgevel en aan de zuidkant een vierkante toren met een zadeldak tussen twee topgevels, hoekpijlers, galmgaten
// en wijzerplaten (DBNL, Monumenten in Nederland: Fryslân; foto's Commons en RCE 20345799). Tegen de zuidkant liggen een
// sacristie met een dwars zadeldak en lage aanbouwen met platte daken; daarachter de pastorie (eigen BAG-pand).
// Gebouwstelsel: u langs de as naar het oosten (12,3 graden in RD: de langsgevels van BAG-pand 0653100000148073 lopen op
// 12,30, 12,44 en 12,22 graden), v 90 graden linksom (naar het noorden), (u, v) = (0, 0) op RD 172324,0, 545411,5, wat ook
// de oorsprong van het model is. Alle hoogtes in NAP; het maaiveld rond de kerk ligt op NAP +1,5 tot 1,8 (AHN dtm_05m,
// 3D BAG 1,40); het model staat op NAP +1,6.
const slug='h-fredericus-kerk-sloten',deg=12.3,rad=deg*Math.PI/180,O=[172324.0,545411.5],G0=1.6,B=G0-.3;
const axis=[+Math.cos(rad).toFixed(5),+Math.sin(rad).toFixed(5)];
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Dakvlak z = a u + b v + c als zadeldak met nok op hoogte top langs u (v = vr) of langs v (u = ur), helling k.
const ridgeU=(vr,top,k)=>[[0,-k,top+k*vr],[0,k,top-k*vr]];
const ridgeV=(ur,top,k)=>[[-k,0,top+k*ur],[k,0,top-k*ur]];
// Schip en koor (BAG): het schip van u = -8,9 tot de oostgevel op u = 10,46, tussen de lage langsmuren op v = -3,64 en
// v = 7,09; het koor van u = -12,08 tot -7,29, smaller tussen v = -1,7 en 5,66, onder hetzelfde dak. Dak uit de 3D BAG
// (LoD2.2, vlakfit in dit stelsel: hellingen 1,482 en 1,468, nok op v = 1,725 op NAP +15,09; AHN-nok 14,9-15,1): helling
// 1,475 (55,9 graden). Daarmee ligt de goot van het schip op NAP +7,18 (3D BAG 7,12-7,3) en die van het koor op 9,29 (3D BAG
// 9,27) aan de noordkant en 10,04 aan de zuidkant (3D BAG 9,99-10,13).
const VR=1.725,RIDGE=15.09,K=1.475,NW=7.09,SW=-3.64,UE=10.46;
const plan=[[-8.9,SW],[UE,SW],[UE,NW],[-7.29,NW],[-7.29,5.66],[-12.08,5.66],[-12.08,-1.7],[-8.9,-1.7]];
const nave=trim(prism(plan,B,RIDGE+1),ridgeU(VR,RIDGE,K));
// Schoorstenen op de nok van beide topgevels (foto's): 0,9 bij 1,05 m, tot NAP +16,6 (oost) en 16,3 (west).
const chimneys=union([prism(rect(UE-.9,VR-.52,UE,VR+.52),RIDGE-1,16.6),prism(rect(-12.08,VR-.52,-11.18,VR+.52),RIDGE-1,16.3)]);
// Steunberen tegen de noordmuur van het schip (foto's): 0,9 m breed en 0,7 m diep, tot NAP +5,6 met een afzaat van 50
// graden tot 6,45 tegen de muur, tussen vier traveeën van 4,44 m vanaf de oostgevel en op de hoek bij het koor.
const BAY=4.44,buttress=u=>union([prism(rect(u-.45,NW-.1,u+.45,NW+.7),B,5.6),hull([[u-.45,NW-.1,5.59],[u+.45,NW-.1,5.59],[u-.45,NW+.7,5.59],[u+.45,NW+.7,5.59],[u-.45,NW-.1,6.45],[u+.45,NW-.1,6.45]])]);
const buttresses=union([1,2,3].map(k=>buttress(UE-k*BAY)).concat([buttress(-6.85)]));
// Portaal voor de oostgevel (BAG en 3D BAG): u = 10,3 tot 13,14, v = -2,07 tot 5,45; zadeldak met de nok in de as van het
// schip op NAP +11,3 (3D BAG 11,21-11,48), helling 1,5 (goot 5,7; 3D BAG 5,64-5,74). Op de top een pijler van 0,9 m tot
// NAP +12,4 (foto's).
const PE=13.14,PR=11.3;
const portal=union([trim(prism(rect(10.3,-2.07,PE,5.45),B,PR+1),ridgeU(VR,PR,1.5)),prism(rect(PE-.9,VR-.45,PE,VR+.45),PR-1.2,12.4)]);
// Toren (BAG, 3D BAG): u = 6,1 tot 10,42, v = -7,78 tot -3,35. Zadeldak met de nok langs de as op NAP +23,13 (3D BAG
// 23,12-23,13; AHN 22,8-23,5) en de goten op NAP +20,0 (3D BAG 19,98-20,16); topgevels op de oost- en westzijde.
// Hoekpijlers van 0,9 m op de vier hoeken tot NAP +21,3 (foto's: circa 1,2 m boven de goot).
const T0=6.1,T1=10.42,TS=-7.78,TN=-3.35,TC=[(T0+T1)/2,(TS+TN)/2],TE=20.0,TR=23.13,TK=(TR-TE)/((TN-TS)/2);
const corners=[[T0,TS],[T1-.9,TS],[T0,TN-.9],[T1-.9,TN-.9]];
const tower=union([trim(prism(rect(T0,TS,T1,TN),B,TR+1),ridgeU(TC[1],TR,TK)),...corners.map(([u,v])=>prism(rect(u,v,u+.9,v+.9),TE-1,21.3))]);
// Sacristie tegen de zuidkant van het koor (BAG en 3D BAG): u = -8,7 tot -2,1, v = -7,27 tot -1,7, zadeldak dwars op de as
// met de nok op u = -5,4 op NAP +8,15 en de goten op 4,95 (helling 0,967, 44 graden). De zuidgevel staat tegen de pastorie.
const sacristy=trim(prism(rect(-8.7,-7.27,-2.1,-1.7),B,9),ridgeV(-5.4,8.15,.967));
// Lage aanbouwen met platte daken (3D BAG, AHN): tussen sacristie en toren tot NAP +4,45, en ten zuiden daarvan tot NAP
// +5,0 met aan de oostkant een lessenaarsdak van NAP +7,2 op u = 5,9 naar 5,0 op u = 7,5 (3D BAG 7,0-7,38, AHN 6,9-7,2).
const annexes=union([prism(rect(-2.1,-7.1,T0+.1,SW+.1),B,4.45),prism(rect(1.5,-11.5,5.95,-7),B,5.0),
  trim(prism(rect(5.9,-11.5,7.5,-7.0),B,7.2),[[-1.375,0,7.2+1.375*5.9]])]);
// Vensters en deuren als blinde nissen met een spitse top van 45 graden. niche: breedte langs de gevel, diepte naar binnen
// vanaf 0,1 m buiten de gevel; n is de buitennormaal.
const niche=(x,y,w,z0,z1,n,depth=.4)=>{const r=w/2,p=[];for(const [a,b] of [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]])for(const d of [0,depth])p.push([a,d,b]);
  return hull(p).rotate([0,0,Math.atan2(n[0],-n[1])*180/Math.PI]).translate([x+n[0]*.1,y+n[1]*.1,0])};
const N=[0,1],S=[0,-1],E=[1,0],W=[-1,0],cuts=[];
// Noordmuur van het schip (foto's): spitsboogvensters van 0,6 m, NAP +3,0 tot 6,0: drie in de oostelijke travee, twee in de
// andere drie.
for(const u of [-.8,0,.8])cuts.push(niche(UE-BAY/2+u,NW,.6,3.0,6.0,N,.35));
for(let k=1;k<4;k++)for(const u of [-.4,.4])cuts.push(niche(UE-(k+.5)*BAY+u,NW,.6,3.0,6.0,N,.35));
// Koor, noordmuur: twee hogere spitsboogvensters van 0,7 m, NAP +4,0 tot 8,2 (geschat).
for(const u of [-10.1,-9.2])cuts.push(niche(u,5.66,.7,4.0,8.2,N,.35));
// Portaal (foto's): spitsboogdeur in een getrapte omlijsting van 2,6 m, NAP +1,7 tot 6,5, en daarboven een rond venster
// (als spitse nis van 1,2 m, NAP +7,4 tot 8,8); rechts twee kleine spitsboogvensters in de oostgevel en twee in de noordgevel.
cuts.push(niche(PE,VR,2.6,1.7,6.5,E,.5),niche(PE,VR,1.2,7.4,8.8,E,.35));
for(const v of [3.9,4.7])cuts.push(niche(PE,v,.55,2.7,4.5,E,.3));
for(const u of [11.3,12.2])cuts.push(niche(u,5.45,.55,2.7,4.5,N,.3));
const body=union([nave,chimneys,buttresses,portal,sacristy,annexes]).subtract(union(cuts));
// Toren: per zijde twee galmgaten van 0,75 m, NAP +13,2 tot 16,2, en in de oostgevel onderaan een hoog spitsboogvenster van
// 1,0 m, NAP +2,4 tot 6,6 (foto's).
const tcuts=[];
for(const d of [-.5,.5])tcuts.push(niche(T1,TC[1]+d,.75,13.2,16.2,E,.3),niche(T0,TC[1]+d,.75,13.2,16.2,W,.3),niche(TC[0]+d,TS,.75,13.2,16.2,S,.3),niche(TC[0]+d,TN,.75,13.2,16.2,N,.3));
tcuts.push(niche(T1,TC[1],1.0,2.4,6.6,E,.3));
const solid=union([body,tower.subtract(union(tcuts))]).translate([0,0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,8-0,9 m buiten de gevels: langs de noordmuur, voor het portaal, rond de toren en langs het koor.
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'H. Fredericuskerk Sloten',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:[[-6,8.0],[-1,8.0],[4,8.0],[9,8.0],[-10,6.5],[14,0],[14,4],[11.3,-4.5],[11.3,-7],[8.5,-8.6]],
  replacesBuildings:['NL.IMBAG.Pand.0653100000148073'],
  description:'H. Fredericuskerk in Sloten (De Fryske Marren): rooms-katholieke zaalkerk uit 1933 van A. Witteveen onder een steil zadeldak met smaller recht gesloten koor, laag portaal met spitsboogdeur, steunberen en spitsboogvensters, sacristie en lage aanbouwen, en een zuidtoren met zadeldak, topgevels en hoekpijlers; X langs de as naar het oosten (naar het portaal), Y naar het noorden, oorsprong op RD 172324,0, 545411,5 in het schip op het maaiveld (NAP +1,6).',
  realWorld:{groundNapM:G0,naveRidgeNapM:RIDGE,naveEavesNapM:7.18,choirEavesNapM:9.29,roofPitchDeg:55.9,portalRidgeNapM:PR,towerEavesNapM:TE,towerRidgeNapM:TR,towerM:[+(T1-T0).toFixed(2),+(TN-TS).toFixed(2)],churchM:[+(PE+12.08).toFixed(2),+(NW-SW).toFixed(2)],built:1933,architect:'A. Witteveen',bagBouwjaar:1918},
  sources:['https://dbnl.org/tekst/sten009monu06_01/sten009monu06_01_0165.php','https://gcatholic.org/churches/europe-west/66000','https://commons.wikimedia.org/wiki/File:20190627_Sint-Fredericuskerk_Sloten.jpg','https://commons.wikimedia.org/wiki/File:Overzicht_zuidwest_gevel_met_kerktoren_-_Sloten_-_20345799_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Sloten_Friesland_Kapelstreek_223.JPG','https://www.openstreetmap.org/way/286968324','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0653100000148073','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
