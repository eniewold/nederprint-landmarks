import {union,hull,prism,rect,ring3,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Protestantse kerk van Scharsterbrug (Skarsterbrêge, De Fryske Marren), Hollandiastraat 8: hervormde kerk uit 1914 van
// G. Stapensea, met kosterswoning en vergaderruimte in één pand (Reliwiki), geen monument. Aan de straat (westkant) een
// slanke bakstenen toren met een gemetseld portaal met topgeveltje, een klokkenverdieping met twee rondboogvormige
// galmgaten per zijde, wijzerplaten en een leien tentdak (de geplande hoge spits is in 1914 niet gebouwd). Naast de toren
// twee lage vleugels met een dak evenwijdig aan de voorgevel en een opgemetselde topgevel aan de buitenkant. Daarachter
// het schip onder een steil zadeldak met rondboogvensters en een schoorsteen op de oostgevel. Aan de oostkant de lagere
// kosterswoning: een dwarsvleugel met een schilddak (lange oostschuinte tot een lage goot) en een woonvleugel met een
// zadeldak langs de as en een topgevel naar het oosten; aan de noordkant de platte vergaderruimte (Skarsterhonk, in 1980
// verdubbeld), aan de oostkant een plat portaal.
// Gebouwstelsel: u langs de as naar het oostzuidoosten (-24,95 graden in RD: de langsgevels van BAG-pand 0051100001229634
// lopen op -24,84 tot -24,95 graden, de oostgevels haaks daarop op 65,0), v naar het noordnoordoosten, (u, v) = (0, 0) op
// RD 181263,29, 550715,58 (de zuidwesthoek van het schip in de BAG). Alle hoogtes hieronder in NAP; het maaiveld rond de
// kerk ligt op NAP +0,6 tot 1,0 (AHN dtm_05m: west en noord 0,9-1,0, zuid 0,7-0,8, oost 0,6-0,7). De oorsprong ligt op de
// as op u = 6 op NAP +0,8.
const slug='protestantse-kerk-scharsterbrug',deg=-24.95,rad=deg*Math.PI/180,F0=[181263.29,550715.58],UM=6,VC=3.92,G0=.8,B=G0-.3;
const axis=[+Math.cos(rad).toFixed(5),+Math.sin(rad).toFixed(5)];
const O=[+(F0[0]+UM*Math.cos(rad)-VC*Math.sin(rad)).toFixed(2),+(F0[1]+UM*Math.sin(rad)+VC*Math.cos(rad)).toFixed(2)];
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Dakvlak dat vanaf een nok (z0 op de lijn u = u0 of v = v0) met helling s naar beneden loopt.
const slopeV=(v0,z0,s,dir)=>[0,-dir*s,z0+dir*s*v0];
const slopeU=(u0,z0,s,dir)=>[-dir*s,0,z0+dir*s*u0];
const OV=.3;
// Schip (BAG): v = 0 tot 7,84, van achter de toren (u = -2,3) tot de oostgevel op u = 14,1 (de nok van de dwarsvleugel
// en het eind van het zuidelijke dakvlak in de 3D BAG). Dak (AHN dsm_05m, vlakfit u = 0,5-13: zuid 1,327, noord 1,318,
// dus 53 graden; 3D BAG 52,5): nok op NAP +11,25 op de as v = 3,92 (fit 11,34, 3D BAG 11,2), goot NAP +6,1 in de
// gevels, 0,3 m overstek op een kraag van 45 graden. Het noordelijke dakvlak loopt aan de oostkant (u = 11,47-20,67) door
// tot v = 9,1 op NAP +4,4 (3D BAG 4,42) boven de kosterswoning.
const RIDGE=11.25,S1=1.32,UE=14.1,V1=7.84,EAVE=RIDGE-S1*VC,EO=EAVE-S1*OV;
const naveN=slopeV(VC,RIDGE,S1,1),naveS=slopeV(VC,RIDGE,S1,-1),navePlanes=[naveN,naveS];
const nave=union([prism(rect(-2.3,0,UE,V1),B,EO),hull([...ring3(rect(-2.3,0,11.47,V1),EO-.3),...ring3(rect(-2.3,-OV,11.47,V1+OV),EO)]),
  trim(prism([[-2.3,-OV],[11.47,-OV],[11.47,0],[UE,0],[UE,9.1],[11.47,9.1],[11.47,V1+OV],[-2.3,V1+OV]],EO,RIDGE+1),navePlanes),
  trim(prism(rect(11.47,V1,20.67,9.1),B,RIDGE),[naveN])]);
// Schoorsteen op de oostgevel van het schip (foto's uit het oosten; DSM 11,9 op de nok): 0,9 bij 1,1 m tot NAP +12,6.
const chimney=prism(rect(13.6,VC-.55,14.5,VC+.55),B,12.6);
// Dwarsvleugel van de kosterswoning (BAG): u = 11,47-18,93, v = -4,2 tot de woonvleugel. Schilddak met de nok langs v op
// u = 14,1 op NAP +8,3 (AHN: west 1,29, oost 0,97, zuid circa 1,45; 3D BAG 8,33): westschuinte 52 graden tot NAP +4,9,
// lange oostschuinte van 44 graden tot NAP +3,6, schild aan de zuidkant vanaf v = -2,0 tot NAP +5,1.
const CR=8.3,cross=trim(prism(rect(11.47,-4.2,18.93,5.97),B,CR+1),[slopeU(UE,CR,1.3,-1),slopeU(UE,CR,.97,1),slopeV(-2,CR,1.45,-1)]);
// Woonvleugel (BAG, AHN): u = 14,1-20,67, v = 3,21-9,1, zadeldak langs de as met de nok op v = 5,97 op NAP +8,53 (fit:
// zuid 1,271, noord 1,291 = het noordvlak van het schip) en een topgevel op u = 20,67.
const HR=RIDGE-S1*(5.97-VC),house=trim(prism(rect(UE,3.21,20.67,9.1),B,HR+1),[naveN,slopeV(5.97,HR,1.27,-1)]);
// Platte delen (AHN, 3D BAG): Skarsterhonk tot NAP +4,4 met een dakrand, een strook onder de oostschuinte tot +4,5 en
// het oostportaal tot +3,3.
const flats=union([prism(rect(11.47,9.0,20.67,14.57),B,4.4),prism(rect(17.9,.38,18.93,3.21),B,4.5),prism(rect(18.8,.38,22.41,3.21),B,3.3)]);
// Vleugels naast de toren (BAG): het voorblok u = -6,7 tot 0, v = -1,48 tot 9,34 met afgeschuinde hoeken van 1,15 m. Dak
// evenwijdig aan de voorgevel (AHN-fit en 3D BAG: 52 graden naar voren, 48 graden naar achteren) met de nok op u = -4,45
// op NAP +8,15 en de voorgoot op NAP +5,1; aan de buitenkant een topgevel met een rand 0,3 m boven de dakvlakken.
const WR=8.15,UR=-4.45,wingPlanes=(lift=0)=>[slopeU(UR,WR+lift,1.35,-1),slopeU(UR,WR+lift,1.15,1)];
const wingS=[[-6.7,-.33],[-5.58,-1.48],[-1.15,-1.48],[0,-.33],[0,1.72],[-6.7,1.72]];
const wingN=[[-6.7,6.12],[0,6.12],[0,8.18],[-1.15,9.34],[-5.58,9.34],[-6.7,8.18]];
const wings=union([trim(prism(wingS,B,WR+1),wingPlanes()),trim(prism(wingN,B,WR+1),wingPlanes()),
  trim(prism(rect(-5.58,-1.48,-1.15,-1.13),B,WR+1),wingPlanes(.3)),trim(prism(rect(-5.58,8.99,-1.15,9.34),B,WR+1),wingPlanes(.3))]);
// Toren (BAG, AHN, foto's): 4,4 m in het vierkant (u = -6,7 tot -2,3, voorgevel in het vlak van de vleugels), muren tot
// NAP +15,8, een gootlijst met 0,3 m overstek op NAP +16,1 (AHN 16,1-16,2 op de dakrand) en een leien tentdak met vier
// vlakken tot NAP +20,1 (3D BAG 20,09; 60 graden). Het portaal (foto's van de voorkant) springt 0,45 m voor de toren uit,
// 2,7 m breed, met een topgeveltje tot NAP +5,6.
const TC=[-4.5,VC],TH=2.2,sq=(h,z)=>ring3(rect(TC[0]-h,TC[1]-h,TC[0]+h,TC[1]+h),z),TW=15.8,TK=16.1,TT=20.1;
const tower=union([prism(rect(TC[0]-TH,TC[1]-TH,TC[0]+TH,TC[1]+TH),B,TW),hull([...sq(TH,TW),...sq(TH+OV,TK)]),hull([...sq(TH+OV,TK),[TC[0],TC[1],TT]]),
  trim(prism(rect(-7.15,VC-1.35,-6.4,VC+1.35),B,6.5),[slopeV(VC,5.6,1.2,1),slopeV(VC,5.6,1.2,-1)])]);
// Blinde nissen: rond- of spitsboog (45 graden) of rechthoekig; breedte langs de gevel, diepte naar binnen vanaf 0,1 m
// buiten de gevel; n is de buitennormaal.
const niche=(x,y,w,z0,z1,n,depth=.4,square=false)=>{const r=w/2,p=[];for(const [a,b] of square?[[-r,z0],[r,z0],[r,z1],[-r,z1]]:[[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]])for(const d of [0,depth])p.push([a,d,b]);
  return hull(p).rotate([0,0,Math.atan2(n[0],-n[1])*180/Math.PI]).translate([x+n[0]*.1,y+n[1]*.1,0])};
const S_=[0,-1],N_=[0,1],W_=[-1,0],E_=[1,0],cuts=[];
// Schip: drie rondboogvensters van 1,0 m per langsgevel, NAP +2,4 tot 5,3 (foto's uit het zuiden en noorden).
for(const u of [2.2,5.6,9.0])cuts.push(niche(u,0,1.0,2.4,5.3,S_),niche(u,V1,1.0,2.4,5.3,N_));
// Vleugels: twee vensters per voorgevel en een venster in elke topgevel (foto's van de voorkant).
for(const v of [.15,1.15,6.7,7.7])cuts.push(niche(-6.7,v,.65,2.0,3.3,W_,.35,true));
cuts.push(niche(-3.4,-1.48,1.0,2.0,3.6,S_,.35,true),niche(-3.4,9.34,1.0,2.0,3.6,N_,.35,true));
// Kosterswoning: vensters in de zuid- en oostgevel van de dwarsvleugel en de topgevel van de woonvleugel; deur en venster
// in de westgevel van de Skarsterhonk (foto's uit het oosten en noorden).
cuts.push(niche(13.0,-4.2,1.1,1.8,3.2,S_,.35,true),niche(16.6,-4.2,1.1,1.8,3.2,S_,.35,true),niche(18.93,-3.0,1.2,1.7,3.0,E_,.35,true),niche(18.93,-1.0,1.2,1.7,3.0,E_,.35,true),
  niche(20.67,4.4,1.0,1.7,3.3,E_,.35,true),niche(20.67,7.6,1.0,1.7,3.3,E_,.35,true),niche(20.67,5.97,.7,5.6,6.8,E_,.35,true),
  niche(11.47,9.9,1.1,G0,3.2,W_,.35),niche(11.47,12.4,.9,2.0,3.2,W_,.35,true));
// Toren: rondboogdeur in het portaal, twee kleine vensters boven elkaar in de voorgevel, wijzerplaten van 0,9 m op de
// west- en zuidzijde (NAP +11,9 tot 12,8) en per zijde twee galmgaten van 0,6 m, NAP +13,3 tot 15,1.
const tf=[[TC[0]-TH,TC[1],W_,[0,1]],[TC[0]+TH,TC[1],E_,[0,1]],[TC[0],TC[1]-TH,S_,[1,0]],[TC[0],TC[1]+TH,N_,[1,0]]],tcuts=[];
tcuts.push(niche(-7.15,VC,1.3,G0,3.6,W_,.4),niche(TC[0]-TH,VC,.45,7.4,8.3,W_,.3,true),niche(TC[0]-TH,VC,.45,10.0,10.9,W_,.3,true));
for(const [x,y,n,a] of tf){for(const d of [-.45,.45])tcuts.push(niche(x+a[0]*d,y+a[1]*d,.6,13.3,15.1,n,.35))}
for(const [x,y,n] of [tf[0],tf[2]])tcuts.push(niche(x,y,.9,11.9,12.8,n,.3,true));
const body=union([nave,chimney,cross,house,flats,wings]).subtract(union(cuts));
const solid=union([body,tower.subtract(union(tcuts))]).translate([-UM,-VC,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,75 m buiten de gevels: voor de vleugels en het portaal, langs beide langsgevels van het schip, voor de
// zuid- en oostgevel van de dwarsvleugel, de topgevel van de woonvleugel en de Skarsterhonk.
const gp=(u,v)=>[+(u-UM).toFixed(2),+(v-VC).toFixed(2)];
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Protestantse kerk Scharsterbrug',origin:O,xAxis:axis,groundOffsetMetres:-.35,
  groundSamplePoints:[gp(-7.45,.5),gp(-7.9,VC),gp(-7.45,7.3),gp(-3.4,-2.25),gp(-3.4,10.1),gp(4,-.75),gp(9,-.75),gp(5,8.6),gp(14,-4.95),gp(19.7,-2),gp(21.4,7),gp(16,15.3)],
  replacesBuildings:['NL.IMBAG.Pand.0051100001229634'],
  description:'Protestantse kerk van Scharsterbrug (De Fryske Marren): hervormde kerk uit 1914 van G. Stapensea met een westtoren met portaal en leien tentdak, twee lage vleugels naast de toren, een schip onder een steil zadeldak en aan de oostkant de kosterswoning (dwarsvleugel met schilddak, woonvleugel met topgevel) en de platte vergaderruimte; X langs de as naar het oostzuidoosten, Y naar het noordnoordoosten, oorsprong op de as 6 m achter de westgevel van het schip op het maaiveld.',
  realWorld:{groundNapM:G0,naveEavesNapM:+EAVE.toFixed(2),naveRidgeNapM:RIDGE,roofPitchDeg:52.9,naveM:[16.4,7.84],towerM:[4.4,4.4],towerCorniceNapM:TK,towerTopNapM:TT,ahnTowerTopNapM:19.7,wingRidgeNapM:WR,houseRidgeNapM:+HR.toFixed(2),crossRidgeNapM:CR,built:1914,architect:'G. Stapensea'},
  sources:['https://www.reliwiki.nl/index.php/Scharsterbrug,_Hollandiastraat_8_-_Protestantse_Kerk','https://commons.wikimedia.org/wiki/Category:Kerk_van_Scharsterbrug','https://www.openstreetmap.org/way/290772616','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0051100001229634','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
