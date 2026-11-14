import {union,hull,prism,rect,circle,writeLandmark,scale,CrossSection} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Johannes de Doperkerk in Warns (Súdwest-Fryslân), Buorren 37, rijksmonument 21492: bakstenen zaalkerk uit 1682
// (eerste steen 15 april 1682) met een driezijdige sluiting, tegen een 12e-eeuwse tufstenen westtoren met spaarvelden,
// die in 1729 een ingesnoerde spits kreeg; klassieke ingangspartij aan de zuidzijde, rondboogvensters; tegen de oostzijde
// een lagere consistorie onder een schilddak met een portaal aan de zuidkant (register, Reliwiki, Wikipedia, foto's
// Commons 2009-2018 en RCE 1920-1965, AHN, 3D BAG). Het BAG-bouwjaar 1922 is een registratiewaarde.
// Gebouwstelsel: u langs de as naar het koor (9,8 graden in RD: nok in de 3D BAG op 9,8, langsmuren van BAG-pand
// 0104100000132151 op 9,75 en 9,82 graden), v 90 graden linksom (naar het noordnoordwesten), (u, v) = (0, 0) op
// RD 156632,98, 542935,11 midden tussen de langsmuren, wat ook de oorsprong van het model is.
// Alle hoogtes in NAP; het maaiveld rond de kerk ligt op NAP +4,0 tot 4,5 (AHN dtm_05m: zuid 4,3, noord 4,4-4,5,
// west 4,0-4,1, oost 4,2-4,4); het model staat op NAP +4,25.
const slug='johannes-de-doperkerk-warns',deg=9.8,rad=deg*Math.PI/180,O=[156632.98,542935.11],G0=4.25,B=G0-.3;
const axis=[+Math.cos(rad).toFixed(5),+Math.sin(rad).toFixed(5)];
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Vlak z = a u + b v + c door drie punten.
const plane3=(p,q,r)=>{const m=[[p[0],p[1],1],[q[0],q[1],1],[r[0],r[1],1]],z=[p[2],q[2],r[2]];
  const det=(M)=>M[0][0]*(M[1][1]*M[2][2]-M[1][2]*M[2][1])-M[0][1]*(M[1][0]*M[2][2]-M[1][2]*M[2][0])+M[0][2]*(M[1][0]*M[2][1]-M[1][1]*M[2][0]);
  const D=det(m);return [0,1,2].map(k=>det(m.map((row,i)=>row.map((x,j)=>j===k?z[i]:x)))/D)};
const ring3=(poly,z)=>poly.map(([x,y])=>[x,y,z]);
const grow=(poly,d)=>new CrossSection([poly]).offset(d,'Miter').toPolygons()[0];
// Dak met overstek: muren tot de goot, een kraag van 45 graden onder het overstek en de dakvlakken over de vergrote
// plattegrond; planes snijden alles af. De kraag eindigt op de hoogte waar het steilste dakvlak de rand van het
// overstek snijdt (helling k).
const roofed=(foot,eave,over,k,planes)=>{const wide=grow(foot,over),low=eave-over*k;
  return union([prism(foot,B,eave+20),hull([...ring3(foot,low-over),...ring3(wide,low),...ring3(wide,eave+20)])]).intersect(trim(prism(wide,B,eave+20),planes))};

// Schip en koor (BAG): westmuur op u = -10,45, langsmuren op v = -4,31 en 4,31 (8,62 m breed), driezijdige sluiting met
// schuine zijden van 34 graden vanaf u = 10,3 naar de oostmuur op u = 13,2 (v = -2,33 tot 2,33; 3D BAG en BAG: zuid
// 10,5 tot 13,1, noord 10,1 tot 13,3, gesymmetriseerd). Zadeldak uit de 3D BAG (LoD2.2) en het AHN (dsm_05m): nok op
// NAP +15,33 (3D BAG 15,32-15,33, AHN 15,2-15,4) boven v = 0, helling 1,27 (51,8 graden; 3D BAG 50,6-52,3), goot aan
// de muur op NAP +9,86 (3D BAG 9,95-10,05) met een overstek van 0,3 m. Boven de sluiting een schilddak met drie vlakken
// van de goot naar het nokeind op u = 10,05 (3D BAG 10,08).
const UW=-10.45,HW=4.31,RIDGE=15.33,K=1.27,EH=RIDGE-K*HW;
const A1=[10.3,-HW],A2=[13.2,-2.33],A3=[13.2,2.33],A4=[10.3,HW],R=[10.05,0,RIDGE];
const foot=[[UW,-HW],A1,A2,A3,A4,[UW,HW]];
const nave=roofed(foot,EH,.3,1.8,[[0,-K,RIDGE],[0,K,RIDGE],plane3([...A1,EH],[...A2,EH],R),plane3([...A2,EH],[...A3,EH],R),plane3([...A3,EH],[...A4,EH],R)]);

// Toren (BAG, AHN): u = -14,4 tot -9,8 (het oostelijke deel staat in het schip), v = -2,4 tot 2,4. Muren tot de
// kroonlijst op NAP +20,0 (AHN 19,9-20,0 over het hele torenvlak; 3D BAG 19,93-19,96), met een kraag van 0,3 m.
// Ingesnoerde spits (1729): een vierzijdige voet die van de kroonlijst tot NAP +21,6 insnoert naar een achtzijdige
// naald met straal 1,75 m, met de top op NAP +28,7 (AHN 28,2 op 0,25 m van de as, 27,2 op 0,4 m en 23,0 op 1,5 m).
const TU0=-14.4,TU1=-9.8,TV=2.4,TC=[(TU0+TU1)/2,0],TTOP=20.0,TK=21.6,TR=1.75,TIP=28.7;
const tfoot=rect(TU0,-TV,TU1,TV),twide=grow(tfoot,.3);
const tower=union([prism(tfoot,B,TTOP),hull([...ring3(tfoot,TTOP-.3),...ring3(twide,TTOP)])]);
const oct=circle(TC,TR/Math.cos(Math.PI/8),8,Math.PI/8);
const spire=union([hull([...ring3(twide,TTOP-.01),...ring3(oct,TK)]),hull([...ring3(oct,TK-.01),[...TC,TIP]])]);

// Consistorie tegen de oostmuur (BAG): u = 13,2 tot 17,76, v = -2,5 tot 2,3; goot op NAP +7,3 (3D BAG 7,2-7,5) met
// 0,25 m overstek, schilddak met de nok op NAP +10,12 (3D BAG 10,07-10,16, AHN 10,0-10,2) van u = 14,25 tot 16,0.
// Portaal aan de zuidkant (BAG-uitsprong u = 13,15 tot 15,0, 1,2 m diep): goot op NAP +7,1, dak met de nok haaks op de
// consistorie tot NAP +8,7 (3D BAG-vlakken tot 8,7) dat in het consistoriedak loopt.
const CU0=13.2,CU1=17.76,CV0=-2.5,CV1=2.3,CE=7.3,CR=10.12,CM=(CV0+CV1)/2;
const cfoot=rect(CU0-.5,CV0,CU1,CV1),cwide=grow(cfoot,.25);
const annex=union([prism(cfoot,B,CE),hull([...ring3(cfoot,CE-.25),...ring3(cwide,CE)]),hull([...ring3(cwide,CE-.01),[14.25,CM,CR],[16.0,CM,CR]])]);
const pfoot=rect(13.15,-3.6,15.0,CV0+.2),pwide=grow(pfoot,.2),PE=7.1,PM=(13.15+15.0)/2;
const porch=union([prism(pfoot,B,PE),hull([...ring3(pfoot,PE-.2),...ring3(pwide,PE)]),hull([...ring3(pwide,PE-.01),[PM,-3.25,8.7],[PM,-1.0,8.7]])]);

// Vensters, deuren, galmgaten en spaarvelden als blinde nissen met een spitse top van 45 graden (rondbogen in het echt).
// niche: breedte langs de gevel, diepte naar binnen vanaf 'out' m buiten de gevel; n is de buitennormaal.
const niche=(x,y,w,z0,z1,n,depth=.35,out=.1)=>{const r=w/2,p=[];for(const [a,b] of [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]])for(const d of [0,depth+out])p.push([a,d-out,b]);
  const l=Math.hypot(n[0],n[1]);return hull(p).rotate([0,0,Math.atan2(n[0],-n[1])*180/Math.PI]).translate([x,y,0])};
const N=[0,1],S=[0,-1],W=[-1,0],E=[1,0],cuts=[];
// Langsgevels (foto's zuidzijde 1920-2010): vijf rondboogvensters van 1,2 m op u = -4,2 tot 6,4 (steek 2,65 m), van
// 1,6 tot 4,6 m boven het maaiveld; de noordgevel is op dezelfde manier ingedeeld (geen foto, aangenomen).
for(const u of [-4.2,-1.55,1.1,3.75,6.4])cuts.push(niche(u,-HW,1.2,G0+1.6,G0+4.6,S),niche(u,HW,1.2,G0+1.6,G0+4.6,N));
// Ingangspartij zuid (RCE-foto's): omlijsting van 2,6 m breed en 0,3 m diep op u = -8,3 tot 4,2 m boven het maaiveld,
// met de deur in een nis van 1,4 m tot 2,9 m.
const portal=prism(rect(-9.6,-HW-.3,-7.0,-HW+.1),B,G0+4.2);
cuts.push(niche(-8.3,-HW-.3,1.4,G0+.05,G0+2.9,S,.5));
// Sluiting: in de twee schuine zijden een groot rondboogvenster van 1,3 m, van 1,7 tot 4,6 m (foto zuidoost).
for(const [p,q] of [[A1,A2],[A3,A4]]){const n=[q[1]-p[1],p[0]-q[0]],l=Math.hypot(...n);
  cuts.push(niche((p[0]+q[0])/2,(p[1]+q[1])/2,1.3,G0+1.7,G0+4.6,[-n[0]/l,-n[1]/l]))}
// Toren (foto's 1920-2010): galmgaten van 1,0 m in alle vier gevels (NAP +16,35 tot 18,05), een klein venster van
// 0,9 m in de zuid- en westgevel (NAP +12,5 tot 13,7) en een hoog spaarveld van 1,1 m in de zuid-, west- en noordgevel
// (NAP +5,7 tot 10,8).
const tm=TC[0];
cuts.push(niche(tm,-TV,1,16.35,18.05,S),niche(tm,TV,1,16.35,18.05,N),niche(TU0,0,1,16.35,18.05,W),niche(TU1,0,1,16.35,18.05,E));
cuts.push(niche(tm,-TV,.9,12.5,13.7,S),niche(TU0,0,.9,12.5,13.7,W));
cuts.push(niche(tm,-TV,1.1,5.7,10.8,S,.3),niche(tm,TV,1.1,5.7,10.8,N,.3),niche(TU0,0,1.1,5.7,10.8,W,.3));
// Consistorie (foto zuidoost): deur van 1,0 m in het portaal (tot 2,4 m), rondboogvenster van 0,9 m in de zuidgevel
// en in de oostgevel (1,3 tot 2,6 m boven het maaiveld).
cuts.push(niche(PM,-3.6,1.0,G0+.05,G0+2.4,S),niche(16.4,CV0,.9,G0+1.3,G0+2.6,S),niche(CU1,CM,.9,G0+1.3,G0+2.6,E));

const solid=union([nave,tower,spire,annex,porch,portal]).subtract(union(cuts)).translate([0,0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,6-0,8 m buiten de gevels: langs beide langsmuren, voor de toren en rond de sluiting en consistorie.
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Johannes de Doperkerk Warns',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:[[-7,-5],[-1,-5],[5,-5],[-7,5],[-1,5],[5,5],[-15.1,-1.5],[-15.1,1.5],[12.2,-4.2],[12.2,4.0],[18.4,-1.2],[18.4,1.2]],
  replacesBuildings:['NL.IMBAG.Pand.0104100000132151'],
  description:'Johannes de Doperkerk (zaalkerk 1682, toren 12e eeuw, spits 1729) in Warns, Buorren 37: zaalkerk onder een zadeldak van 52 graden met een driezijdige sluiting onder een schilddak, rondboogvensters en ingangspartij als nissen; tufstenen westtoren met kroonlijst, ingesnoerde achtzijdige spits, galmgaten en spaarvelden; consistorie met portaal onder schilddaken tegen de oostzijde; X langs de as naar het koor (oost), Y naar het noordnoordwesten, oorsprong op RD 156632,98, 542935,11 midden in het schip, op het maaiveld (NAP +4,25).',
  realWorld:{groundNapM:G0,naveRidgeNapM:RIDGE,naveEavesNapM:+EH.toFixed(2),roofPitchDeg:51.8,towerCorniceNapM:TTOP,spireTipNapM:TIP,consistoryEavesNapM:CE,consistoryRidgeNapM:CR,churchM:[+(A2[0]-UW).toFixed(2),2*HW],towerM:[+(TU1-TU0).toFixed(2),2*TV],built:'toren 12e eeuw, schip 1682, spits 1729',bagBouwjaar:1922,rijksmonument:21492},
  sources:['https://www.reliwiki.nl/index.php/Warns,_Buorren_37_-_Johannes_de_Doperkerk','https://nl.wikipedia.org/wiki/Johannes_de_Doperkerk_(Warns)','https://monumentenregister.cultureelerfgoed.nl/monumenten/21492','https://commons.wikimedia.org/wiki/Category:Johannes_de_Doperkerk,_Warns','https://www.openstreetmap.org/way/287503053','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0104100000132151','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
