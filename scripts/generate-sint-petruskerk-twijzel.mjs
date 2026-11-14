import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Sint-Petruskerk in Twijzel (Achtkarspelen), Tsjerkebuorren 15, rijksmonument 7054: zaalkerk uit 1692 met een driezijdige
// koorsluiting en spitsboogvensters in diepe spitsboognissen, met aan de westkant een vroeg-13e-eeuwse bakstenen toren die
// in 1787 deels herbouwd is en een zadeldak tussen twee topgevels kreeg. Aan de zuidkant het ingangsportaal uit 1692: een
// deuromlijsting met een frontonnetje (Wikipedia, Reliwiki/RCE-omschrijving, foto's Commons 2014-2021, AHN, 3D BAG).
// Gebouwstelsel: u langs de as naar het koor (5,6 graden in RD: de langsmuren van BAG-pand 0059100000822851 lopen op 5,54 en
// 5,61 graden, de nok in de 3D BAG op 5,85, de torennok op 5,53), v 90 graden linksom (naar het noorden),
// (u, v) = (0, 0) op RD 202817,0, 583929,3 in het schip, wat ook de oorsprong van het model is. Alle hoogtes in NAP; het
// maaiveld rond de kerk ligt op NAP +4,1 tot 4,5 (AHN dtm_05m, iets hoger bij de toren); het model staat op NAP +4,3.
const slug='sint-petruskerk-twijzel',deg=5.6,rad=deg*Math.PI/180,O=[202817.0,583929.3],G0=4.3,B=G0-.3;
const axis=[+Math.cos(rad).toFixed(5),+Math.sin(rad).toFixed(5)];
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Vlak z = a u + b v + c door drie punten.
const plane3=(p,q,r)=>{const m=[[p[0],p[1],1],[q[0],q[1],1],[r[0],r[1],1]],z=[p[2],q[2],r[2]];
  const det=(M)=>M[0][0]*(M[1][1]*M[2][2]-M[1][2]*M[2][1])-M[0][1]*(M[1][0]*M[2][2]-M[1][2]*M[2][0])+M[0][2]*(M[1][0]*M[2][1]-M[1][1]*M[2][0]);
  const D=det(m);return [0,1,2].map(k=>det(m.map((row,i)=>row.map((x,j)=>j===k?z[i]:x)))/D)};
// Schip (BAG): zuidmuur op v = -4,57, noordmuur op v = 3,92 (8,49 m, as op v = -0,325), westmuur scheef van u = -9,36
// (zuid) tot -9,96 (noord) tegen de toren, koor vanaf u = 9,95 met drie zijden: zuidoost naar (13,2, -2,05), oost naar
// (13,15, 1,85) en noordoost terug naar (9,95, 3,92). Dak uit de 3D BAG (LoD2.2) en het AHN: nok op NAP +15,8 (3D BAG
// 15,72-15,82, AHN 15,7-15,8), goot op NAP +10,25 (3D BAG 10,12-10,38), dus helling 1,31 (52,6 graden; 3D BAG 52,0 en
// 52,8). De koorzijden zijn schilden van dezelfde goot naar het nokeind op u = 9,6 (3D BAG: 56-58 graden).
const VS=-4.57,VN=3.92,VC=(VS+VN)/2,RIDGE=15.8,EV=10.25,K=(RIDGE-EV)/(VN-VC),UE=9.95,RU=9.6;
const A=[UE,VS],Bp=[13.2,-2.05],C=[13.15,1.85],D=[UE,VN],R=[RU,VC,RIDGE];
const naveFoot=[[-9.36,VS],A,Bp,C,D,[-9.96,VN]];
const nave=trim(prism(naveFoot,B,RIDGE+1),[[0,K,EV-K*VS],[0,-K,EV+K*VN],
  plane3([...A,EV],[...Bp,EV],R),plane3([...Bp,EV],[...C,EV],R),plane3([...C,EV],[...D,EV],R)]);
// Lisenen op de hoeken tussen schip en koor (foto's): 0,6 m breed, 0,2 m vooruit, tot onder de goot.
const lisenen=union([prism(rect(UE-.35,VS-.2,UE+.25,VS+.3),B,EV-.15),prism(rect(UE-.35,VN-.3,UE+.25,VN+.2),B,EV-.15)]);
// Toren (BAG, AHN): u = -14,1 tot -9,4 (oostgevel in het AHN tussen u = -9,5 en -9,0), v = -3,0 tot 2,17 (5,17 m, as op
// v = -0,415). Zadeldak tussen twee topgevels op west en oost: nok langs de as op NAP +27,2 (3D BAG 27,18-27,28, AHN
// 26,9-27,1), helling 1,45 (55 graden; 3D BAG 55,0-55,6, AHN 1,5 per meter), goten op NAP +23,45 (3D BAG 23,1-24,2).
const TU0=-14.1,TU1=-9.4,TVS=-3.0,TVN=2.17,TVC=(TVS+TVN)/2,TK=1.45,TEV=23.45,TR=TEV+TK*(TVN-TVC);
const tower=trim(prism(rect(TU0,TVS,TU1,TVN),B,TR+1),[[0,TK,TEV-TK*TVS],[0,-TK,TEV+TK*TVN]]);
// Topstukken (foto's): een blok op de top van beide topgevels (0,9 m langs de as, 1,0 m breed, 0,9 m boven de nok, AHN
// 27,8 op de oostgevel) en een hoekblok op de vier gevelhoeken op de goot (0,9 x 0,9 m, tot NAP +24,9).
const pinnacles=union([prism(rect(TU0,TVC-.5,TU0+.9,TVC+.5),TR-1.5,TR+.9),prism(rect(TU1-.9,TVC-.5,TU1,TVC+.5),TR-1.5,TR+.9),
  ...[[TU0,TVS],[TU0,TVN-.9],[TU1-.9,TVS],[TU1-.9,TVN-.9]].map(([u,v])=>prism(rect(u,v,u+.9,v+.9),TEV-.5,24.9))]);
// Ingangsportaal uit 1692 in de zuidmuur (foto's, 25,9 px/m op de frontale zuidfoto): deuromlijsting van 1,9 m breed en
// 0,3 m vooruit tot 2,9 m boven het maaiveld, met een fronton tot 3,6 m; deur 1,0 m breed tot 2,3 m.
const PU=-7.2,portal=union([prism(rect(PU-.95,VS-.3,PU+.95,VS+.05),B,G0+2.9),
  hull([...[VS-.3,VS+.05].flatMap(v=>[[PU-.95,v,G0+2.89],[PU+.95,v,G0+2.89],[PU,v,G0+3.6]])])]);
// Vensters en deuren als blinde nissen met een spitse top van 45 graden (de diepe spitsboognissen van de vensters).
// niche: breedte langs de gevel, diepte naar binnen vanaf 0,1 m buiten de gevel; n is de buitennormaal.
const niche=(x,y,w,z0,z1,n,depth=.4)=>{const r=w/2,p=[];for(const [a,b] of [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]])for(const d of [0,depth])p.push([a,d,b]);
  const l=Math.hypot(n[0],n[1]);return hull(p).rotate([0,0,Math.atan2(n[0],-n[1])*180/Math.PI]).translate([x+n[0]/l*.1,y+n[1]/l*.1,0])};
const N=[0,1],S=[0,-1],W=[-1,0],E=[1,0],cuts=[];
// Schip (frontale zuidfoto): vier vensternissen van 1,5 m op u = -4,35, -0,45, 3,7 en 7,95, van 2,0 tot 5,3 m boven het
// maaiveld (goot 5,95 m); de noordmuur is niet goed gefotografeerd en krijgt dezelfde vier (geschat).
for(const u of [-4.35,-.45,3.7,7.95])cuts.push(niche(u,VS,1.5,G0+2.0,G0+5.3,S),niche(u,VN,1.5,G0+2.0,G0+5.3,N));
// Koor: een nis per zijde (zuidoost en noordoost met glas in lood, oost blind).
for(const [p,q] of [[A,Bp],[Bp,C],[C,D]]){const n=[q[1]-p[1],p[0]-q[0]];cuts.push(niche((p[0]+q[0])/2,(p[1]+q[1])/2,1.5,G0+2.0,G0+5.3,n))}
cuts.push(niche(PU,VS-.3,1.0,G0+.05,G0+2.3,S,.6));
// Toren (foto's): galmgaten van 1,0 m in de zuid-, west- en noordgevel en de oostgevel boven het schipdak, van NAP +19,5
// tot 21,4, en in de oostgevel een tweede opening vlak boven de nok van het schip (NAP +16,4 tot 17,9).
const TUC=(TU0+TU1)/2;
cuts.push(niche(TUC,TVS,1.0,19.5,21.4,S),niche(TUC,TVN,1.0,19.5,21.4,N),niche(TU0,TVC,1.0,19.5,21.4,W),niche(TU1,TVC,1.0,19.5,21.4,E),niche(TU1,TVC,.9,16.4,17.9,E));
const solid=union([nave,lisenen,tower,pinnacles,portal]).subtract(union(cuts)).translate([0,0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,7-0,8 m buiten de gevels: langs beide langsmuren, voor het koor en rond de toren.
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Sint-Petruskerk Twijzel',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:[[-6,-5.3],[0,-5.3],[6,-5.3],[-6,4.7],[0,4.7],[6,4.7],[11.5,-4.4],[11.5,3.7],[13.9,-.1],[-14.9,-.4],[-12,-3.7],[-12,2.9]],
  replacesBuildings:['NL.IMBAG.Pand.0059100000822851'],
  description:'Sint-Petruskerk (1692) in Twijzel, Tsjerkebuorren 15: zaalkerk onder een zadeldak van 53 graden met een driezijdig gesloten koor onder schilden, spitsboogvensters als nissen, lisenen op de koorhoeken en het ingangsportaal met fronton aan de zuidkant; westtoren (13e eeuw, 1787) met zadeldak tussen topgevels, topstukken, hoekblokken en galmgaten; X langs de as naar het koor (oost), Y naar het noorden, oorsprong op RD 202817,0, 583929,3 in het schip op het maaiveld (NAP +4,3).',
  realWorld:{groundNapM:G0,naveRidgeNapM:RIDGE,naveEavesNapM:EV,roofPitchDeg:52.6,towerRidgeNapM:+TR.toFixed(2),towerEavesNapM:TEV,towerRoofPitchDeg:55.4,towerPinnacleNapM:+(TR+.9).toFixed(2),churchM:[+(13.2+9.66).toFixed(2),+(VN-VS).toFixed(2)],towerM:[+(TU1-TU0).toFixed(2),+(TVN-TVS).toFixed(2)],built:1692,towerRebuilt:1787,bagBouwjaar:1692,rijksmonument:7054},
  sources:['https://nl.wikipedia.org/wiki/Sint-Petruskerk_(Twijzel)','https://reliwiki.nl/index.php/Twijzel,_Tsjerkebuorren_15_-_Petruskerk','https://monumentenregister.cultureelerfgoed.nl/monumenten/7054','https://commons.wikimedia.org/wiki/Category:Sint-Petruskerk_(Twijzel)','https://www.openstreetmap.org/way/49375333','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0059100000822851','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
