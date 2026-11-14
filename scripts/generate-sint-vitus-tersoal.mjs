import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Sint-Vituskerk (Fitustsjerke) in Tersoal (Súdwest-Fryslân), protestantse (PKN) kerk; BAG-bouwjaar 1838. Een zaalkerk met
// een driezijdig gesloten oosteinde onder een zadeldak dat met drie steile schilden over de sluiting doorloopt, spitsboog-
// vensters (twee per langsgevel, een groot venster in elke schuine zijde van de sluiting, de oostzijde blind), en een
// vierkante westtoren met een terugliggende band, een zadeldak met de nok langs de as tussen twee tuitgevels, pinakels op
// de vier hoeken en op beide toppen, galmgaten in alle vier zijden en de ingang in de westgevel (foto's Commons, RCE
// 20207896 en 20345811).
// Gebouwstelsel: u langs de as naar het oosten (-0,4 graden in RD: de nok van het schip in de 3D BAG loopt op -0,39, de
// langsmuren van BAG-pand 0055100000254879 op -0,6 en +0,2, de torengevels op -0,63), v 90 graden linksom (naar het
// noorden), (u, v) = (0, 0) op RD 178382,68, 565355,42: de westgevel van het schip (de oostgevel van de toren) in de as,
// wat ook de oorsprong van het model is. Alle hoogtes in NAP; het maaiveld langs het schip ligt op NAP +1,4 tot 1,6, aan de
// westkant van de toren loopt het af tot 0,9 (AHN dtm_05m); het model staat op NAP +1,45.
const slug='sint-vitus-tersoal',deg=-0.4,rad=deg*Math.PI/180,O=[178382.68,565355.42],G0=1.45,B=G0-.3;
const axis=[+Math.cos(rad).toFixed(5),+Math.sin(rad).toFixed(5)];
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Dakvlak dat vanaf een gootlijn door (u0, v0) met buitennormaal (nu, nv) en goothoogte z0 met helling k naar binnen stijgt.
const eave=(u0,v0,nu,nv,z0,k)=>{const l=Math.hypot(nu,nv),a=-k*nu/l,b=-k*nv/l;return [a,b,z0-a*u0-b*v0]};
// Onderkant van een overstek onder 45 graden: houdt z >= z0 + afstand buiten de gevellijn door (u0, v0) met normaal (nu, nv).
const under=(s,u0,v0,nu,nv,z0)=>{const l=Math.hypot(nu,nv),a=nu/l,b=nv/l,n=Math.SQRT2;return s.trimByPlane([-a/n,-b/n,1/n],(z0-a*u0-b*v0)/n)};
// Schip (BAG): westgevel tegen de toren op u = 0, langsmuren op v = -3,72 en 3,77 (7,5 m), tot u = 11,85; de driezijdige
// sluiting met schuine zijden onder 32,5 graden tot de oostgevel op u = 14,9, die 3,6 m breed is (BAG 3,5-3,7).
// Dak uit de 3D BAG (LoD2.2) en het AHN: nok op NAP +11,85 (3D BAG 11,74-11,87, AHN 11,5-11,7 op 0,5 m), helling 1,4
// (54,5 graden; AHN 1,4 aan beide zijden), dus de goot op NAP +6,61 (3D BAG 6,5-6,9). De schilden over de sluiting zijn
// steiler: de schuine zijden 1,75 (3D BAG 1,63), de oostzijde 1,9 (AHN 1,9-2,0, 3D BAG 1,74), zodat de drie schilden en de
// twee langsvlakken in één punt op de nok samenkomen (u = 12,14; 3D BAG 12,4). Een overstek van 0,3 m met de witte
// gootlijst als kraag onder 45 graden langs de langsgevels en de sluiting.
const VS=-3.72,VN=3.77,VC=(VS+VN)/2,HW=(VN-VS)/2,RIDGE=11.85,K=1.4,EV=+(RIDGE-K*HW).toFixed(3),UA=11.85,UE=14.9,EH=1.8,KO=1.75,KE=1.9,OV=.3;
const navePlan=[[0,VS],[UA,VS],[UE,VC-EH],[UE,VC+EH],[UA,VN],[0,VN]];
const obS=[UE-UA,VC-EH-VS],obN=[UE-UA,VC+EH-VN];// richtingen van de schuine zijden
const nS=[-obS[1],obS[0]].map(x=>-x),nN=[obN[1],-obN[0]].map(x=>-x);// buitennormalen
const navePlanes=[eave(0,VS,0,-1,EV,K),eave(0,VN,0,1,EV,K),eave(UA,VS,nS[0],nS[1],EV,KO),eave(UA,VN,nN[0],nN[1],EV,KO),eave(UE,0,1,0,EV,KE)];
// Overstekrand: alle gevels behalve de westgevel 0,3 m naar buiten (snijpunten van de verschoven gevellijnen).
const off=(p,n,d)=>{const l=Math.hypot(n[0],n[1]);return [p[0]+n[0]/l*d,p[1]+n[1]/l*d]};
const meet=(p,d,q,e)=>{const den=d[0]*e[1]-d[1]*e[0],t=((q[0]-p[0])*e[1]-(q[1]-p[1])*e[0])/den;return [p[0]+d[0]*t,p[1]+d[1]*t]};
const offPlan=(d,u0=0)=>{const L=[[off([0,VS],[0,-1],d),[1,0]],[off([UA,VS],nS,d),obS],[off([UE,0],[1,0],d),[0,1]],[off([UA,VN],nN,d),obN],[off([0,VN],[0,1],d),[1,0]]];
  return [[u0,VS-d],...L.slice(1).map((l,i)=>meet(L[i][0],L[i][1],l[0],l[1])),[u0,VN+d]]};
const outPlan=offPlan(OV);
const walls=trim(prism(navePlan,B,RIDGE+1),navePlanes);
let eaves=trim(prism(outPlan,EV-1.5,RIDGE+1),navePlanes);
for(const [p,n] of [[[0,VS],[0,-1]],[[UA,VS],nS],[[UE,0],[1,0]],[[UA,VN],nN],[[0,VN],[0,1]]])eaves=under(eaves,p[0],p[1],n[0],n[1],EV-1.0);
// De kraag steekt 0,05 m in de muur, zodat er geen samenvallende vlakken zijn.
eaves=eaves.subtract(prism(offPlan(-.05,-1),EV-2,EV-.02));
// Toren (BAG): u = -5,43 tot 0, v = -2,67 tot 2,83. Onderste geleding tot een terugliggende band op NAP +9,8 (geschat uit
// foto's van de zuidgevel); daarboven 0,15 m in aan de noord-, zuid- en westzijde (de oostgevel blijft in het vlak van de
// schipgevel). Zadeldak met de nok langs de as op NAP +21,65 (3D BAG 21,69, AHN 21,3-21,5 op 0,5 m) en helling 1,68
// (59 graden; AHN 1,63-1,75, 3D BAG 1,65); de nok ligt op v = 0,4, iets noordelijk van het midden (AHN en 3D BAG), zodat de
// noordgoot op NAP +17,8 en de zuidgoot op NAP +16,7 ligt (3D BAG 17,7-17,9 en 16,3-16,6). Tuitgevels oost en west.
const T0=-5.43,T1=0,TS=-2.67,TN=2.83,BAND=9.8,IN=.15,TR=21.65,TK=1.68,TV=.4;
const U0=T0+IN,US=TS+IN,UN=TN-IN;
const tRoof=[[0,-TK,TR+TK*TV],[0,TK,TR-TK*TV]];// z <= TR - TK |v - TV|
const tower=union([prism(rect(T0,TS,T1,TN),B,BAND-.15),
  hull([[T0,TS,BAND-.16],[T1,TS,BAND-.16],[T1,TN,BAND-.16],[T0,TN,BAND-.16],[U0,US,BAND],[T1,US,BAND],[T1,UN,BAND],[U0,UN,BAND]]),
  trim(prism(rect(U0,US,T1,UN),BAND-.01,TR+1),tRoof)]);
const zAt=(v)=>TR-TK*Math.abs(v-TV);
// Pinakels (foto's): op de vier hoeken op de goot en op de top van beide tuitgevels; in het echt circa 0,6 m, in het model
// 0,9 m in het vierkant en 0,9 m (hoeken) en 1,0 m (toppen) hoog, zodat ze op 1:1000 printbaar blijven.
const P=.9,pinn=[];
for(const [u0,u1] of [[U0,U0+P],[T1-P,T1]]){for(const [v0,v1] of [[US,US+P],[UN-P,UN]]){const z=zAt(v0<0?v0:v1);pinn.push(prism(rect(u0,v0,u1,v1),z-1.2,z+.9))}
  pinn.push(prism(rect(u0,TV-P/2,u1,TV+P/2),TR-1.2,TR+1.0))}
// Vensters, galmgaten en de deur als blinde nissen met een spitse top van 45 graden (de rondbogen zouden een overhang
// geven). niche: breedte langs de gevel, diepte naar binnen vanaf out (0,1 m) buiten de gevel; n is de buitennormaal. De vensters
// van het schip reiken tot boven de onderkant van de gootlijst en beginnen daarom 0,02 m buiten de gevel, zodat ze de
// kraag niet inkepen.
const niche=(x,y,w,z0,z1,n,depth=.4,out=.1)=>{const r=w/2,p=[];for(const [a,b] of [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]])for(const d of [0,depth])p.push([a,d,b]);
  const l=Math.hypot(n[0],n[1]);return hull(p).rotate([0,0,Math.atan2(n[0],-n[1])*180/Math.PI]).translate([x+n[0]/l*out,y+n[1]/l*out,0])};
const N=[0,1],S=[0,-1],E=[1,0],Wd=[-1,0],cuts=[];
// Schip (foto's): twee spitsboogvensters van 1,5 m per langsgevel op u = 2,6 en 7,8, NAP +2,7 tot 6,1; een groot venster van
// 1,9 m in elke schuine zijde van de sluiting, NAP +2,5 tot 6,2. De oostzijde van de sluiting is blind.
for(const u of [2.6,7.8])cuts.push(niche(u,VS,1.5,2.7,6.1,S,.4,.02),niche(u,VN,1.5,2.7,6.1,N,.4,.02));
cuts.push(niche((UA+UE)/2,(VS+VC-EH)/2,1.9,2.5,6.2,nS,.4,.02),niche((UA+UE)/2,(VN+VC+EH)/2,1.9,2.5,6.2,nN,.4,.02));
// Toren (foto's): spitsboogdeur van 1,3 m in de westgevel tot NAP +4,3; galmgaten van 1,0 m, NAP +12,9 tot 15,2: twee in de
// oostgevel, één in het midden van de noord-, zuid- en westgevel; een venstertje van 0,6 m in beide tuitgevels, NAP +17,7
// tot 18,9.
const tcuts=[niche(T0,.3,1.3,G0+.1,4.3,Wd)],TC=(US+UN)/2;
tcuts.push(niche(U0,TC,1.0,12.9,15.2,Wd),niche((U0+T1)/2,US,1.0,12.9,15.2,S),niche((U0+T1)/2,UN,1.0,12.9,15.2,N));
for(const d of [-1.25,1.25])tcuts.push(niche(T1,TC+d,1.0,12.9,15.2,E));
tcuts.push(niche(U0,TV,.6,17.7,18.9,Wd,.3),niche(T1,TV,.6,17.7,18.9,E,.3));
const body=union([walls,eaves]).subtract(union(cuts));
const solid=union([body,union([tower,...pinn]).subtract(union(tcuts))]).translate([0,0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,7-0,9 m buiten de gevels: langs beide langsmuren van het schip, voor de sluiting en langs de oostelijke
// helft van de toren. Niet aan de westkant van de toren, waar het pad afloopt tot NAP +0,9.
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Sint-Vituskerk Tersoal',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:[[2,-4.5],[6,-4.5],[10,-4.5],[2,4.55],[6,4.55],[10,4.55],[15.7,.03],[14.1,-3.2],[14.1,3.25],[-1.5,-3.4],[-1.5,3.6],[-3,-3.4],[-3,3.6]],
  replacesBuildings:['NL.IMBAG.Pand.0055100000254879'],
  description:'Sint-Vituskerk (Fitustsjerke) in Tersoal, protestantse kerk uit 1838 (BAG): zaalkerk met driezijdig gesloten oosteinde onder een zadeldak met steile schilden over de sluiting, overstek met gootlijst, spitsboogvensters als nissen, en een westtoren met terugliggende band, zadeldak tussen twee tuitgevels, zes pinakels, galmgaten en de ingang in de westgevel; X langs de as naar het oosten, Y naar het noorden, oorsprong op RD 178382,68, 565355,42 tegen de oostgevel van de toren in de as, op het maaiveld (NAP +1,45).',
  realWorld:{groundNapM:G0,naveRidgeNapM:RIDGE,naveEavesNapM:EV,navePitch:K,apsePitch:[KO,KE],towerBandNapM:BAND,towerRidgeNapM:TR,towerPitch:TK,towerEavesNapM:[+zAt(US).toFixed(2),+zAt(UN).toFixed(2)],pinnacleTopNapM:TR+1,towerM:[+(T1-T0).toFixed(2),+(TN-TS).toFixed(2)],churchM:[+(UE-T0).toFixed(2),+(VN-VS).toFixed(2)],bagBouwjaar:1838},
  sources:['https://commons.wikimedia.org/wiki/Category:Hervormde_kerk,_Tersoal','https://commons.wikimedia.org/wiki/File:Exterieur_naar_het_noord-westen_-_Tersoal_-_20207896_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Overzicht_noordoostgevel_met_kerktoren_en_kerkhof_-_Tersoal_-_20345811_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Fitustsjerke_(Tersoal).jpg','https://commons.wikimedia.org/wiki/File:Tersoal,_Fitustsjerke.jpg','https://www.openstreetmap.org/way/292996415','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0055100000254879','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
