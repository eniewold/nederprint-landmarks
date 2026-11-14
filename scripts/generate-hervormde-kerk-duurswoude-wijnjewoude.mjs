import {union,hull,prism,rect,circle,writeLandmark,scale,CrossSection} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Hervormde kerk (Jehannestsjerke) van Duurswoude in Wijnjewoude (Opsterland), Breeberchspaed 1, rijksmonument 31839:
// laatgotische eenbeukige kerk uit de 15e eeuw, herbouwd met kloostermoppen van een 13e-eeuwse voorganger, met een
// driezijdig gesloten koor onder een schilddak, 18e-eeuwse steunberen tegen de langsgevels en op de westgevel een houten
// geveltoren uit 1783 met een ingesnoerde naaldspits (Wikipedia, register, foto's Commons 2016-2023 en RCE, AHN, 3D BAG).
// Gebouwstelsel: u langs de as naar het koor (23,2 graden in RD: langsmuren van BAG-pand 0086100000357577 op 23,15
// graden, nok in de 3D BAG op 23,5), v 90 graden linksom (naar het noordnoordwesten), (u, v) = (0, 0) op RD 210854,97,
// 564327,97 midden tussen de langsmuren, wat ook de oorsprong van het model is.
// Alle hoogtes in NAP; het maaiveld rond de kerk ligt op NAP +5,0 tot 5,6 (AHN dtm_05m: west 5,0, zuid 5,2-5,4, noord
// 5,5-5,6, oost 5,4); het model staat op NAP +5,3.
const slug='hervormde-kerk-duurswoude-wijnjewoude',deg=23.2,rad=deg*Math.PI/180,O=[210854.97,564327.97],G0=5.3,B=G0-.3;
const axis=[+Math.cos(rad).toFixed(5),+Math.sin(rad).toFixed(5)];
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Vlak z = a u + b v + c door drie punten.
const plane3=(p,q,r)=>{const m=[[p[0],p[1],1],[q[0],q[1],1],[r[0],r[1],1]],z=[p[2],q[2],r[2]];
  const det=(M)=>M[0][0]*(M[1][1]*M[2][2]-M[1][2]*M[2][1])-M[0][1]*(M[1][0]*M[2][2]-M[1][2]*M[2][0])+M[0][2]*(M[1][0]*M[2][1]-M[1][1]*M[2][0]);
  const D=det(m);return [0,1,2].map(k=>det(m.map((row,i)=>row.map((x,j)=>j===k?z[i]:x)))/D)};
const ring3=(poly,z)=>poly.map(([x,y])=>[x,y,z]);
// Plattegrond vergroot met d, behalve aan de westkant (u < umin blijft dicht): de topgevel heeft geen overstek.
const grow=(poly,d,umin=-1e9)=>new CrossSection([poly]).offset(d,'Miter').intersect(new CrossSection([rect(umin,-50,50,50)])).toPolygons()[0];
// Dak met overstek: muren tot boven de nok, een kraag van 45 graden onder het overstek en de dakvlakken over de vergrote
// plattegrond; planes snijden alles af. De kraag eindigt op de hoogte waar het steilste dakvlak de rand van het overstek
// snijdt (helling k) onder de laagste goot.
const roofed=(foot,wide,eave,over,k,planes)=>{const low=eave-over*k;
  return union([prism(foot,B,eave+20),hull([...ring3(foot,low-over),...ring3(wide,low),...ring3(wide,eave+20)])]).intersect(trim(prism(wide,B,eave+20),planes))};

// Schip en koor (BAG): westgevel op u = -8,29, langsmuren op v = -3,77 en 3,77 (7,54 m breed), driezijdige sluiting met
// schuine zijden vanaf u = 8,15 naar de oostmuur op u = 10,88 (v = -1,62 tot 1,62; BAG zuid -1,65, noord 1,58,
// gesymmetriseerd). Zadeldak uit het AHN (dsm_05m, vlakfit over u = -4 tot 6,5: 52,1 en 51,3 graden, rms 0,07 m) en de
// 3D BAG (LoD2.2: 51,5 en 52,4 graden): helling 1,27 (51,8 graden), nok op NAP +14,47 (3D BAG 14,41-14,47, AHN 14,4-14,5)
// boven v = -0,05. Daarmee ligt de goot aan de zuidmuur op NAP +9,75 en aan de noordmuur op 9,62 (3D BAG zuid 9,68-9,82,
// noord 9,48-9,63); overstek 0,25 m (AHN: dakrand op v = -3,95 tot 4,0). Boven de sluiting een schilddak met drie
// vlakken van de goot naar het nokeind op u = 7,56 (3D BAG 7,54-7,58). Op de westgevel een rechte topgevel zonder
// overstek tot de nok (foto zuidwest 2023).
const UW=-8.29,HW=3.77,RIDGE=14.47,RV=-.05,K=1.27,UC=8.15,UE=10.88,EV=1.62;
const ES=RIDGE-K*(HW+RV),EN=RIDGE-K*(HW-RV),EE=9.8;
const A1=[UC,-HW,ES],A2=[UE,-EV,EE],A3=[UE,EV,EE],A4=[UC,HW,EN],R=[7.56,RV,RIDGE];
const foot=[[UW,-HW],[UC,-HW],[UE,-EV],[UE,EV],[UC,HW],[UW,HW]];
const nave=roofed(foot,grow(foot,.25,UW),EN,.25,1.8,[[0,K,RIDGE+K*RV],[0,-K,RIDGE-K*RV],plane3(A1,A2,R),plane3(A2,A3,R),plane3(A3,A4,R)]);

// Geveltoren (1783) op de westgevel (AHN, 3D BAG, foto's): houten romp van 2,6 bij 2,6 m vanaf de westgevel (u = -8,29
// tot -5,69, v = -1,45 tot 1,15; AHN: spitsvoet u = -8,55 tot -5,6 en v = -1,7 tot 1,3) tot de kroonlijst op NAP +16,3
// (3D BAG-spitsvlakken vanaf 16,31-16,36), met een kraag van 0,17 m. Ingesnoerde spits: een vierzijdige voet die tot
// NAP +17,6 insnoert naar een achtzijdige naald met straal 0,7 m, top op NAP +21,4 (AHN 21,1-21,2 rond de as, 3D BAG
// 18,9 op 0,9 m). Bol, windwijzer (paard) en makelaar zijn te dun voor 1:1000.
const TU0=UW,TU1=-5.69,TV0=-1.45,TV1=1.15,TC=[(TU0+TU1)/2,(TV0+TV1)/2],TTOP=16.3,TK=17.6,TR=.7,TIP=21.4;
const tfoot=rect(TU0,TV0,TU1,TV1),twide=new CrossSection([tfoot]).offset(.17,'Miter').toPolygons()[0];
const tower=union([prism(tfoot,B,TTOP),hull([...ring3(tfoot,TTOP-.17),...ring3(twide,TTOP)])]);
const oct=circle(TC,TR/Math.cos(Math.PI/8),8,Math.PI/8);
const spire=union([hull([...ring3(twide,TTOP-.01),...ring3(oct,TK)]),hull([...ring3(oct,TK-.01),[...TC,TIP]])]);

// Steunberen (18e eeuw; foto's noord RCE en 2019, zuid RCE en 2023): vijf per langsgevel op u = -5,55, -2,9, -0,2, 2,5
// en 5,4 (noord gemeten -5,4 tot 5,6, zuid -5,7 tot 5,2), 0,9 m breed, tot de goot. Aan de noordkant 0,9 m diep met een
// schuin aflopende voorkant vanaf 2,6 m naar 0,25 m onder de goot; aan de zuidkant ondieper (0,45 naar 0,25 m).
// Op beide westhoeken een hoekbeer van 1,0 m langs de gevel en 0,9 m diep, schuin afgedekt.
const pier=(u,side,d0,d1,w=.9)=>{const v0=side*HW,a=[u-w/2,u+w/2];
  return hull([...[[a[0],v0-side*.2],[a[1],v0-side*.2],[a[1],v0+side*d0],[a[0],v0+side*d0]].map(([x,y])=>[x,y,B]),
    ...[[a[0],v0-side*.2],[a[1],v0-side*.2],[a[1],v0+side*d0],[a[0],v0+side*d0]].map(([x,y])=>[x,y,G0+2.6]),
    ...[[a[0],v0-side*.2],[a[1],v0-side*.2],[a[1],v0+side*d1],[a[0],v0+side*d1]].map(([x,y])=>[x,y,(side>0?EN:ES)-.25])])};
const piers=[];for(const u of [-5.55,-2.9,-.2,2.5,5.4])piers.push(pier(u,1,.9,.25),pier(u,-1,.45,.25));
piers.push(pier(UW+.5,1,.9,.25,1.0),pier(UW+.5,-1,.9,.25,1.0));

// Vensters, deuren en galmgaten als blinde nissen met een spitse top van 45 graden (rondbogen in het echt).
// niche: breedte langs de gevel, diepte naar binnen vanaf 'out' m buiten de gevel; n is de buitennormaal.
const niche=(x,y,w,z0,z1,n,depth=.35,out=.1)=>{const r=w/2,p=[];for(const [a,b] of [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]])for(const d of [0,depth+out])p.push([a,d-out,b]);
  return hull(p).rotate([0,0,Math.atan2(n[0],-n[1])*180/Math.PI]).translate([x,y,0])};
const N=[0,1],S=[0,-1],W=[-1,0],E=[1,0],cuts=[];
// Langsgevels: vier rondboogvensters van 1,1 m per kant in de oostelijke traveeën (u = -1,55, 1,15, 3,85 en 6,6), van
// 2,0 tot 3,6 m boven het maaiveld (foto's zuid en noord); de westelijke traveeën zijn dicht, op een dichtgemetselde
// rondboog van 1,3 m in de noordgevel na (u = -4,2, tot 2,6 m).
for(const u of [-1.55,1.15,3.85,6.6])cuts.push(niche(u,-HW,1.1,G0+2.0,G0+3.6,S),niche(u,HW,1.1,G0+2.0,G0+3.6,N));
cuts.push(niche(-4.2,HW,1.3,G0+.3,G0+2.6,N,.3));
// Sluiting: groot rondboogvenster van 1,3 m in de oost- en de zuidoostzijde, van 1,6 tot 3,7 m (foto's oost en zuidoost).
const mid=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2],out2=(p,q)=>{const n=[q[1]-p[1],p[0]-q[0]],l=Math.hypot(...n);return [-n[0]/l,-n[1]/l]};
cuts.push(niche(...mid(A1,A2),1.3,G0+1.6,G0+3.7,out2(A1,A2)),niche(UE,0,1.3,G0+1.6,G0+3.7,E));
// Westgevel (foto zuidwest 2023): rondboogdeur van 1,2 m tot 2,5 m en daarboven een rondboogvenster van 0,9 m (3,0 tot
// 4,2 m boven het maaiveld).
cuts.push(niche(UW,TC[1],1.2,G0+.05,G0+2.5,W,.5),niche(UW,TC[1],.9,G0+3.0,G0+4.2,W));
// Geveltoren: een rondboog-galmgat van 0,9 m in elke zijde, NAP +14,9 tot 16,0.
cuts.push(niche(TC[0],TV0,.9,14.9,16.0,S,.3),niche(TC[0],TV1,.9,14.9,16.0,N,.3),niche(TU0,TC[1],.9,14.9,16.0,W,.3),niche(TU1,TC[1],.9,14.9,16.0,E,.3));

const solid=union([nave,tower,spire,...piers]).subtract(union(cuts)).translate([0,0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,6-0,8 m buiten de gevels: in de traveeën langs beide langsmuren, voor de westgevel en rond de sluiting.
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Hervormde kerk Duurswoude',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:[[-4.2,-4.5],[-1.55,-4.5],[1.15,-4.5],[3.9,-4.5],[-4.2,4.5],[-1.55,4.5],[1.15,4.5],[3.9,4.5],[-9,-2],[-9,2],[11.6,0],[10,-3.3]],
  replacesBuildings:['NL.IMBAG.Pand.0086100000357577'],
  description:'Hervormde kerk (Jehannestsjerke) van Duurswoude in Wijnjewoude, Breeberchspaed 1: laatgotische eenbeukige kerk (15e eeuw) onder een zadeldak van 52 graden met een driezijdig koor onder een schilddak, steunberen langs beide langsgevels, rondboogvensters, deur en dichtgemetselde boog als nissen; houten geveltoren (1783) op de westgevel met galmgaten en een ingesnoerde achtzijdige naaldspits; X langs de as naar het koor (oostnoordoost), Y naar het noordnoordwesten, oorsprong op RD 210854,97, 564327,97 midden in het schip, op het maaiveld (NAP +5,3).',
  realWorld:{groundNapM:G0,naveRidgeNapM:RIDGE,naveEavesNapM:[+ES.toFixed(2),+EN.toFixed(2)],roofPitchDeg:51.8,towerCorniceNapM:TTOP,spireTipNapM:TIP,churchM:[+(UE-UW).toFixed(2),2*HW],towerM:[+(TU1-TU0).toFixed(2),+(TV1-TV0).toFixed(2)],built:'13e eeuw, herbouwd 15e eeuw, steunberen 18e eeuw, geveltoren 1783',bagBouwjaar:1250,rijksmonument:31839},
  sources:['https://nl.wikipedia.org/wiki/Kerk_van_Duurswoude','https://www.wikidata.org/wiki/Q4793983','https://monumentenregister.cultureelerfgoed.nl/monumenten/31839','https://commons.wikimedia.org/wiki/Category:Kerk_van_Duurswoude','https://www.openstreetmap.org/way/289392478','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0086100000357577','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
