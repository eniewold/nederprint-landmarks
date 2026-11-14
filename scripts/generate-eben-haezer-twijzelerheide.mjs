import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Eben Haëzer in Twijzelerheide (Achtkarspelen), Smitswei 1: hervormde kerk uit 1878 (PKN), geen monument. Een T-vormige
// kerk (Stenvert e.a., Monumenten in Nederland: Fryslân) met een houten dakruiter op de voorgevel; het schip heeft steunberen,
// de kerk is later verbouwd met twee zijvleugels (Reliwiki): het dwarse zadeldak aan de oostkant en aan de noordkant een
// plat afgedekte gang naar het zaaltje met een eigen zadeldak. Kerk, gang, entree en zaaltje vormen één BAG-pand
// (0059100000831754, bouwjaar 1878). De schuur met zonnepanelen ten noordoosten is een eigen pand en blijft PDOK.
// Gebouwstelsel: u langs de as van het schip naar het oosten (-21,46 graden in RD: de BAG-muren van schip en dwarsvleugel
// lopen op -21,46 en 68,55 graden, de nok in de 3D BAG op -21,5), v 90 graden linksom (naar het noordnoordoosten),
// (u, v) = (0, 0) op RD 198769,66, 583934,61: midden van de westgevel onder de nok, ook de oorsprong van het model.
// Alle hoogtes in NAP; het maaiveld rond de kerk ligt op NAP +1,1 tot 1,3 (AHN dtm_05m); het model staat op NAP +1,2.
const slug='eben-haezer-twijzelerheide',deg=-21.46,rad=deg*Math.PI/180,O=[198769.66,583934.61],G0=1.2,B=G0-.3;
const axis=[+Math.cos(rad).toFixed(5),+Math.sin(rad).toFixed(5)];
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Dakvlak dat vanaf een gootlijn door (u0, v0) met buitennormaal (nu, nv) en goothoogte z0 met helling k naar binnen stijgt.
const eave=(u0,v0,nu,nv,z0,k)=>{const l=Math.hypot(nu,nv),a=-k*nu/l,b=-k*nv/l;return [a,b,z0-a*u0-b*v0]};
// Plattegrond (BAG, in het gebouwstelsel op 0,05 m gelijk aan de BAG-contour):
// schip u 0 tot 12,63, v -4,18 tot 4,05; dwarsvleugel u 12,63 tot 18,32, v -8,04 tot 7,85; platte gang tussen schip,
// dwarsvleugel en zaaltje; entree u -2,27 tot 0,53, v 8,55 tot 11,57; zaaltje u -4,09 tot 8,93, v 11,07 tot 19,84.
const NS=-4.18,NN=4.05,NE=12.63,TW=12.63,TE=18.32,TS=-8.04,TN=7.85;
// Schip (3D BAG LoD2.2, AHN): nok op NAP +9,38 (AHN 9,3-9,4), goten op de muren op NAP +5,9 (3D BAG 5,88-5,95):
// helling 0,846 (40,2 graden; 3D BAG 40,0-40,3). De nok ligt midden tussen de langsmuren (v = -0,065).
const RN=9.38,EN=5.9,KN=(RN-EN)/((NN-NS)/2);
const NAVE=[eave(0,NS,0,-1,EN,KN),eave(0,NN,0,1,EN,KN)];
// Dwarsvleugel: nok op NAP +9,37 (3D BAG 9,34-9,40, AHN 9,2-9,3) boven het midden (u = 15,475; 3D BAG 15,5), goten
// op NAP +5,93: helling 1,209 (50,4 graden; 3D BAG 49,2-51,0). Beide nokken even hoog: de nok van het schip loopt door
// tot de nok van de dwarsvleugel, met kilgoten vanaf de hoeken.
const RT=9.37,ET=5.93,KT=(RT-ET)/((TE-TW)/2),TC=(TW+TE)/2;
const TRANS=[eave(TW,0,-1,0,ET,KT),eave(TE,0,1,0,ET,KT)];
const nave=trim(prism(rect(0,NS,TC,NN),B,RN+1),NAVE);
const trans=trim(prism(rect(TW,TS,TE,TN),B,RT+1),TRANS);
// Overstek met goot langs de langsmuren (foto's), niet over de topgevels: 0,25 m, met een kraag van 45 graden eronder.
const OV=.25,eaveBand=(r0,r1,planes,z0)=>union([trim(prism(r1,z0,12),planes),hull([...r0.map(([u,v])=>[u,v,z0-OV]),...r1.map(([u,v])=>[u,v,z0])])]);
const naveEaves=eaveBand(rect(0,NS,TW,NN),rect(0,NS-OV,TW,NN+OV),NAVE,EN-KN*OV-.15);
const transEaves=eaveBand(rect(TW,TS,TE,TN),rect(TW-OV,TS,TE+OV,TN),TRANS,ET-KT*OV-.15);
// Steunberen (foto's van het zuidwesten; plaats van de ortho, 8 cm): vier tegen de zuidmuur van het schip op u = 3,36,
// 5,78, 8,27 en 10,79 en drie tegen de oostmuur van de dwarsvleugel op v = 4,3, 0,2 en -3,9. 0,7 m breed, onderaan
// 0,7 m diep tot 1 m boven het maaiveld, daarboven schuin teruglopend tot 0,25 m onder de goot.
const buttress=(c,dir,top)=>{const [cu,cv]=c,[du,dv]=dir,su=-dv,sv=du,w=.35,p=[];
  for(const [d,z] of [[0,B],[.7,B],[.7,G0+1],[.25,top],[0,top]])for(const s of [-w,w])p.push([cu+du*d+su*s,cv+dv*d+sv*s,z]);return hull(p)};
const buttresses=[...[3.36,5.78,8.27,10.79].map(u=>buttress([u,NS],[0,-1],EN-KN*OV-.1)),...[4.3,.2,-3.9].map(v=>buttress([TE,v],[1,0],ET-KT*OV-.1))];
// Platte gang tussen schip, dwarsvleugel en zaaltje: dak op NAP +4,75 (3D BAG 4,74-4,82, AHN 4,8).
const corridor=prism([[.53,NN-.2],[TW,NN-.2],[TW,TN-.2],[16.49,TN-.2],[16.49,11.89],[8.8,11.89],[8.8,11.2],[.53,11.2]],B,4.75);
// Entree met witte luifel tussen de westgevel en het zaaltje: dak op NAP +4,25 (3D BAG 4,22-4,29, AHN 4,3).
const entrance=prism([[-2.27,8.55],[.6,8.55],[.6,11.57],[-2.27,11.57]],B,4.25);
// Zaaltje (3D BAG, AHN): zadeldak met de nok op v = 14,78 op NAP +8,05 (AHN 7,9-8,0), noordgoot op NAP +3,5 bij
// v = 19,84 (helling 0,9, 42 graden); het westelijke deel (u < -1) heeft een even steil zuidvlak tot NAP +4,73 boven de
// entree, de rest van de zuidkant een flauw dak van 10 graden van NAP +7,6 naar 6,94 (AHN 7,5-7,0).
const RH=8.05,VH=14.78,KH=.9;
const HALLN=eave(0,19.84,0,1,RH-KH*(19.84-VH),KH),HALLS=eave(0,11.08,0,-1,RH-KH*(VH-11.08),KH);
const hall=trim(prism([[-4.09,11.57],[-2.27,11.57],[-2.27,11.08],[8.93,11.08],[8.93,19.84],[-4.09,19.84]],B,RH+1),[HALLN,HALLS]);
const hallLow=trim(prism(rect(-1,11.08,8.93,VH),B,RH),[eave(0,11.08,0,-1,6.94,(7.6-6.94)/(VH-11.08)),HALLN]);
// Dakruiter op de nok bij de westgevel (frontale foto, 63 px/m, schaal op de nok; AHN tot NAP +12,6 op de spits): houten
// onderbouw van 1,5 m in het vierkant, de westzijde 0,05 m achter de gevel, tot NAP +11,22; kroonlijst die 0,15 m rondom
// uitsteekt op een kraag van 45 graden, tot NAP +11,45; vierzijdige spits tot NAP +13,45 (zonder kruis).
const DU=.05,DW=1.5,DC=[DU+DW/2,(NS+NN)/2],DH=DW/2;
const sq=(h,z)=>[[DC[0]-h,DC[1]-h,z],[DC[0]+h,DC[1]-h,z],[DC[0]+h,DC[1]+h,z],[DC[0]-h,DC[1]+h,z]];
const turretBody=prism(rect(DC[0]-DH,DC[1]-DH,DC[0]+DH,DC[1]+DH),RN-1.5,11.22);
const turretCornice=union([hull([...sq(DH,11.07),...sq(DH+.15,11.22)]),hull([...sq(DH+.15,11.21),...sq(DH+.15,11.45)])]);
const turretSpire=hull([...sq(DH+.15,11.44),[DC[0],DC[1],13.45]]);
// Vensters en deuren als blinde nissen met een spitse top van 45 graden (de rondbogen zouden een overhang geven).
// niche: breedte langs de gevel, diepte naar binnen vanaf 0,1 m buiten de gevel; n is de buitennormaal.
const niche=(x,y,w,z0,z1,n,depth=.35)=>{const r=w/2,p=[];for(const [a,b] of [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]])for(const d of [0,depth])p.push([a,d,b]);
  const l=Math.hypot(n[0],n[1]);return hull(p).rotate([0,0,Math.atan2(n[0],-n[1])*180/Math.PI]).translate([x+n[0]/l*.1,y+n[1]/l*.1,0])};
const W=[-1,0],E=[1,0],S=[0,-1],N=[0,1],cuts=[];
// Westgevel (foto's uit het zuidwesten, 63 px/m): twee rondboogvensters van 1,0 m op 2,2 m uit het midden, NAP +3,6 tot
// 6,0; een rond venster van 1,0 m met het midden op NAP +7,07 (als ruit); een lage rondboogdeur van 1,0 m, 0,9 m ten
// noorden van het midden, tot NAP +3,8.
for(const s of [-1,1])cuts.push(niche(0,DC[1]+s*2.2,1.0,3.6,6.0,W));
cuts.push(hull([-.1,.3].flatMap(u=>[[u,DC[1],7.07-.5],[u,DC[1],7.07+.5],[u,DC[1]-.5,7.07],[u,DC[1]+.5,7.07]])));
cuts.push(niche(0,DC[1]+.9,1.0,G0+.1,3.8,W,.4));
// Dwarsvleugel: in de westmuur van de zuidarm een spitsboogvenster van 1,0 m (NAP +2,7 tot 5,2), in de zuidgevel twee
// smalle spitsboogvensters van 0,7 m op 0,9 m uit de nok (NAP +3,0 tot 5,4).
cuts.push(niche(TW,-6.3,1.0,2.7,5.2,W));
for(const s of [-1,1])cuts.push(niche(TC+s*.9,TS,.7,3.0,5.4,S));
// Galmgaten van de dakruiter als nissen van 0,55 m (NAP +9,95 tot 11,0), op alle vier de zijden.
for(const [x,y,n] of [[DC[0]-DH,DC[1],W],[DC[0]+DH,DC[1],E],[DC[0],DC[1]-DH,S],[DC[0],DC[1]+DH,N]])cuts.push(niche(x,y,.55,9.95,11.0,n,.3));
const solid=union([nave,trans,naveEaves,transEaves,...buttresses,corridor,entrance,hall,hallLow,turretBody,turretCornice,turretSpire]).subtract(union(cuts)).translate([0,0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,6-0,9 m buiten de gevels: voor de westgevel en het zaaltje, langs de zuidmuur buiten de steunberen,
// voor de zuidgevel en de oostmuur van de dwarsvleugel, langs de noordgevel van het zaaltje en de oostkant van de gang.
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Eben Haëzer Twijzelerheide',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:[[-.7,-2.5],[-.7,2.5],[2,-5.1],[7,-5.1],[11.6,-5.1],[14,-8.8],[17,-8.8],[19.3,-6],[19.3,2.2],[17.2,10],[2,20.6],[7,20.6],[-4.8,13],[-4.8,18]],
  replacesBuildings:['NL.IMBAG.Pand.0059100000831754'],
  description:'Eben Haëzer in Twijzelerheide (1878): T-vormige hervormde kerk met een schip onder een zadeldak van 40 graden en een dwarsvleugel onder een zadeldak van 50 graden met even hoge nokken, overstekken met goot, steunberen tegen de zuidmuur en de oostmuur, rondboog- en spitsboogvensters, rond venster en deur als nissen, houten dakruiter met galmgaten, kroonlijst en vierzijdige spits op de westgevel, en aan de noordkant de platte gang, de entree en het zaaltje onder een eigen zadeldak; X langs de as naar het oosten (-21,46 graden in RD), Y naar het noorden, oorsprong op RD 198769,66, 583934,61 midden in de westgevel op het maaiveld (NAP +1,2).',
  realWorld:{groundNapM:G0,naveRidgeNapM:RN,naveEavesNapM:EN,naveRoofPitchDeg:40.2,transeptRidgeNapM:RT,transeptEavesNapM:ET,transeptRoofPitchDeg:50.4,dakruiterCorniceNapM:11.45,spireTopNapM:13.45,naveM:[12.63,8.23],transeptM:[5.69,15.89],hallRidgeNapM:RH,corridorRoofNapM:4.75,built:1878,bagBouwjaar:1878},
  sources:['https://reliwiki.nl/index.php/Twijzelerheide,_Smitswei_1_-_Eben_Ha%C3%ABzer','https://www.dbnl.org/tekst/sten009monu06_01/sten009monu06_01_0179.php','https://en.wikipedia.org/wiki/Twijzelerheide','https://www.openstreetmap.org/way/275030814','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0059100000831754','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
