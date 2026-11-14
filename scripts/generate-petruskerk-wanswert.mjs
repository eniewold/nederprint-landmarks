import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Petruskerk (Petrustsjerke) in Wânswert (Noardeast-Fryslân), rijksmonument 15643: eenbeukige kerk op de terp, BAG-bouwjaar
// 1335, met een smaller en hoger gemuurd koor met een vijfzijdige sluiting onder schilden, spitse vensters, in de 18e eeuw een
// nieuwe kap; aan de westkant een zware zadeldaktoren (16e eeuw) met de topgevels west en oost, galmgaten, een uurwerk in de
// oostgevel en een ingang in de westgevel (Wikipedia, foto's Commons 2011-2022 en RCE, AHN, 3D BAG).
// Gebouwstelsel: u langs de as naar het koor (-3,8 graden in RD: zuidmuur van het schip -3,82, nok in de 3D BAG -3,83),
// v 90 graden linksom (naar het noorden), (u, v) = (0, 0) op RD 185836,0, 590595,9 midden in het schip, wat ook de
// oorsprong van het model is. Alle hoogtes in NAP; het maaiveld rond de kerk ligt op NAP +3,9 (west) tot 4,6 (zuid) (AHN
// dtm_05m); het model staat op NAP +4,2.
const slug='petruskerk-wanswert',deg=-3.8,rad=deg*Math.PI/180,O=[185836.0,590595.9],G0=4.2,B=G0-.3;
const axis=[+Math.cos(rad).toFixed(5),+Math.sin(rad).toFixed(5)];
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const zOf=(planes,u,v)=>Math.min(...planes.map(([a,b,c])=>a*u+b*v+c));
// Vlak z = a u + b v + c door drie punten.
const plane3=(p,q,r)=>{const m=[[p[0],p[1],1],[q[0],q[1],1],[r[0],r[1],1]],z=[p[2],q[2],r[2]];
  const det=(M)=>M[0][0]*(M[1][1]*M[2][2]-M[1][2]*M[2][1])-M[0][1]*(M[1][0]*M[2][2]-M[1][2]*M[2][0])+M[0][2]*(M[1][0]*M[2][1]-M[1][1]*M[2][0]);
  const D=det(m);return [0,1,2].map(k=>det(m.map((row,i)=>row.map((x,j)=>j===k?z[i]:x)))/D)};
// Convexe veelhoek (linksom) d meter naar buiten verschoven; keep[i] = false laat zijde i (van punt i naar i+1) op zijn plek.
const offset=(pts,d,keep=pts.map(()=>true))=>{const L=pts.map((p,i)=>{const q=pts[(i+1)%pts.length],l=Math.hypot(q[0]-p[0],q[1]-p[1]),n=[(q[1]-p[1])/l,(p[0]-q[0])/l],e=keep[i]?d:0;
  return [[p[0]+n[0]*e,p[1]+n[1]*e],[q[0]-p[0],q[1]-p[1]]]});
  return L.map((_,i)=>{const [p,r]=L[(i+L.length-1)%L.length],[q,s]=L[i],den=r[0]*s[1]-r[1]*s[0],t=((q[0]-p[0])*s[1]-(q[1]-p[1])*s[0])/den;return [p[0]+r[0]*t,p[1]+r[1]*t]})};
// Dak met kroonlijst: massief tot onder de dakvlakken, met een witte bakgoot 0,3 m buiten de gevel en een onderkant van 45
// graden (foto's); zijden met keep = false (tegen de toren of het schip) krijgen geen overstek.
const roofed=(foot,planes,keep)=>{const off=offset(foot,.3,keep);
  const kraag=hull([...foot.map(([u,v])=>[u,v,zOf(planes,u,v)-1.05]),...off.map(([u,v])=>[u,v,zOf(planes,u,v)-.3]),...off.map(([u,v])=>[u,v,32])]);
  return union([trim(prism(foot,B,32),planes),trim(kraag,planes)])};
// Schip (BAG-pand 1722100000004746): zuidmuur op v = -4,90, noordmuur op v = 4,58 (BAG 4,54-4,62), westgevel tegen de toren op
// u = -11,35, oostelijk tot de sprong naar het koor op u = 5,67 (zuid) en 6,24 (noord). Dak uit de 3D BAG (LoD2.2, rmse 0,05 m)
// en het AHN: nok op NAP +17,64 langs v = -0,25 (AHN 17,5-17,6), hellingen 56,1 graden (3D BAG 56,0 en 56,3; AHN 1,47-1,50 per
// meter), dus goten op NAP +10,7 (zuid) en 10,45 (noord); de nok loopt door over het koor tot u = 12,63.
const RIDGE=17.64,RV=-.25,K=1.49,S=[0,K,RIDGE-K*RV],N=[0,-K,RIDGE+K*RV];
const naveFoot=[[-11.35,-4.9],[5.67,-4.9],[6.24,4.58],[-11.35,4.58]];
const nave=roofed(naveFoot,[S,N],[true,false,true,false]);
// Koor: smaller dan het schip (zuidmuur v = -3,91 tot -4,17, noordmuur 3,77-3,81) onder dezelfde dakvlakken, dus met hogere
// goten (NAP +11,8-12,0, foto's: de koormuren staan hoger dan die van het schip). Vijfzijdige sluiting uit de BAG met
// hoekpunten (12,82, -4,17), (14,9, -3,15), (16,1, -1,2), (16,2, 1,1), (14,95, 2,95), (12,56, 3,81); de schilden lopen van de
// goot (NAP +11,7, AHN 11,9 op de rand) naar het nokeind op u = 12,63 (3D BAG), hellingen 55-62 graden.
const P1=[12.82,-4.17],P2=[14.9,-3.15],P3=[16.1,-1.2],P4=[16.2,1.1],P5=[14.95,2.95],P6=[12.56,3.81],R=[12.63,RV,RIDGE],EA=11.7;
const choirFoot=[[4.5,-3.88],P1,P2,P3,P4,P5,P6,[4.5,3.76]];
const choirPlanes=[S,N];const apse=[[P1,zOf([S,N],...P1)],[P2,EA],[P3,EA],[P4,EA],[P5,EA],[P6,zOf([S,N],...P6)]];
for(let k=0;k<5;k++)choirPlanes.push(plane3([...apse[k][0],apse[k][1]],[...apse[k+1][0],apse[k+1][1]],R));
const choir=roofed(choirFoot,choirPlanes,[true,true,true,true,true,true,true,false]);
// Toren (BAG, AHN): 7,17 bij 8,45 m (u = -18,52 tot -11,35, v = -4,55 tot 3,9), zadeldak met de nok langs de as op v = -0,85 op
// NAP +29,6 (3D BAG 29,67, AHN 29,4-29,5 in cellen van 0,5 m), zuidvlak 60 graden (AHN 1,73 per meter, 3D BAG 60,2), noordvlak
// 58 graden (3D BAG 58,4); goten op NAP +23,2 (zuid) en 22,0 (noord). Topgevels west en oost met een afdekking die 0,3 m boven
// het dak uitsteekt (foto's).
const TU0=-18.52,TU1=-11.35,TV0=-4.55,TV1=3.9,TR=29.6,TRV=-.85,TS=[0,1.73,TR-1.73*TRV],TN=[0,-1.6,TR+1.6*TRV];
const tower=union([trim(prism(rect(TU0,TV0,TU1,TV1),B,32),[TS,TN]),
  ...[[TU0,TU0+.45],[TU1-.45,TU1]].map(([a,b])=>trim(prism(rect(a,TV0,b,TV1),20,32),[[0,1.73,TS[2]+.3],[0,-1.6,TN[2]+.3]]))]);
// Vensters en deuren als blinde nissen met een spitse top van 45 graden.
// niche: breedte langs de gevel, diepte naar binnen vanaf 0,1 m buiten de gevel; n is de buitennormaal.
const niche=(x,y,w,z0,z1,n,depth=.4)=>{const r=w/2,p=[];for(const [a,b] of [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]])for(const d of [0,depth])p.push([a,d,b]);
  const l=Math.hypot(n[0],n[1]);return hull(p).rotate([0,0,Math.atan2(n[0],-n[1])*180/Math.PI]).translate([x+n[0]/l*.1,y+n[1]/l*.1,0])};
const NN=[0,1],SS=[0,-1],W=[-1,0],E=[1,0],cuts=[],g=4.5;
// Zuidgevel schip (frontale foto 2013, circa 19 px/m): vier spitse vensters van 1,05 m op u = -8,75, -4,95, -1,25 en 2,55, van
// 2,5 tot 4,9 m boven het maaiveld (NAP +4,6), onder het eerste een klein venster van 0,9 m van 0,7 tot 1,75 m.
for(const u of [-8.75,-4.95,-1.25,2.55])cuts.push(niche(u,-4.9,1.05,g+2.5,g+4.9,SS));
cuts.push(niche(-8.75,-4.9,.9,g+.7,g+1.75,SS));
// Zuidgevel koor: twee hoge spitse vensters van 1,4 m op u = 6,45 en 9,45, van 2,75 tot 6,1 m (zelfde foto, schuine foto's).
cuts.push(niche(6.45,-3.93,1.4,g+2.75,g+6.1,SS),niche(9.45,-4.0,1.4,g+2.75,g+6.1,SS));
// Noordgevel (RCE-foto's 1961 vanuit het noordoosten): koor één hoog venster op u = 7,6; schip twee vensters op u = -1,25 en
// -5,0 (posities geschat) en een deur van 1,1 m tot 2,4 m bij de toren op u = -9,3.
cuts.push(niche(7.6,3.79,1.4,G0+2.75,G0+6.1,NN),niche(-1.25,4.58,1.05,G0+2.5,G0+4.9,NN),niche(-5.0,4.58,1.05,G0+2.5,G0+4.9,NN),
  niche(-9.3,4.58,1.1,G0+.05,G0+2.4,NN,.6));
// Toren (foto's): in de westgevel de ingang als hoge rondboognis van 1,6 m tot 4,2 m boven het maaiveld (NAP +3,9) en drie
// smalle galmgaten van 0,7 m van NAP +19,4 tot 21,0; in de zuid-, oost- en noordgevel twee galmgaten van 0,95 m (noord
// geschat); in beide topgevels een klein venster van 0,6 m rond NAP +26.
const TUC=(TU0+TU1)/2,TVC=(TV0+TV1)/2;
cuts.push(niche(TU0,TVC,1.6,3.95,3.9+4.2,W,.6));
for(const dv of [-.9,0,.9])cuts.push(niche(TU0,TVC+dv,.7,19.4,21.0,W));
for(const du of [-1.35,1.35])cuts.push(niche(TUC+du,TV0,.95,19.3,21.0,SS),niche(TUC+du,TV1,.95,19.3,21.0,NN));
for(const dv of [-1.4,1.4])cuts.push(niche(TU1,TVC+dv,.95,19.3,21.0,E));
cuts.push(niche(TU0,TRV,.6,25.6,26.9,W,.3),niche(TU1,TRV,.6,25.6,26.9,E,.3));
const solid=union([nave,choir,tower]).subtract(union(cuts)).translate([0,0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,6-0,8 m buiten de gevels: langs beide langsmuren, voor het koor en voor de westgevel van de toren.
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Petruskerk Wânswert',origin:O,xAxis:axis,groundOffsetMetres:-.1,
  groundSamplePoints:[[-8,-5.6],[-2,-5.6],[4,-5.6],[10,-4.9],[-8,5.3],[-2,5.3],[4,5.3],[10,4.5],[16.9,0],[15.5,-3.6],[15.5,3.5],[-19.0,-3],[-19.0,2.5]],
  replacesBuildings:['NL.IMBAG.Pand.1722100000004746'],
  description:'Petruskerk (Petrustsjerke) in Wânswert op de terp: eenbeukig schip onder een zadeldak van 56 graden dat doorloopt over het smallere, hoger gemuurde koor met een vijfzijdige sluiting onder schilden, witte kroonlijst, spitse vensters als nissen, en een zware zadeldaktoren met topgevels west en oost, galmgaten en de ingang in de westgevel; X langs de as naar het koor (oost), Y naar het noorden, oorsprong op RD 185836,0, 590595,9 in het schip op het maaiveld (NAP +4,2).',
  realWorld:{groundNapM:G0,naveRidgeNapM:RIDGE,naveEavesNapM:[10.7,10.45],choirEavesNapM:[11.95,11.6],roofPitchDeg:56.1,towerEavesNapM:[23.2,22.0],towerRidgeNapM:TR,churchM:[+(16.2-TU1).toFixed(2),9.48],towerM:[7.17,8.45],bagBouwjaar:1335,rijksmonument:15643},
  sources:['https://nl.wikipedia.org/wiki/Petruskerk_(Wanswerd)','https://www.wikidata.org/wiki/Q2778146','https://monumentenregister.cultureelerfgoed.nl/monumenten/15643','https://commons.wikimedia.org/wiki/Category:Petruskerk_(W%C3%A2nswert)','https://www.openstreetmap.org/way/302086814','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1722100000004746','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
