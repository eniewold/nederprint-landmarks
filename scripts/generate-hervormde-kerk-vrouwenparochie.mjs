import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Hervormde kerk (Bordenakerk) in Vrouwenparochie (Waadhoeke), Kerkplein 2, rijksmonument 9525: eenbeukige zaalkerk uit
// 1670 (eerste steen 19 april 1670) met een vijfzijdige koorsluiting onder schilden, rondboogvensters met een licht spitse
// boog, een witte kroonlijst op klossen, en boven de westgevel een met lei beklede houten geveltoren met een klokgevelvormige
// voet en een achtkante naaldspits. In de westgevel het ingangsportaal met pilasters, een fronton en een oculus erboven
// (Reliwiki/RCE-omschrijving, DBNL, foto's Commons 2011-2023, AHN, 3D BAG).
// Gebouwstelsel: u langs de as naar het koor (4,1 graden in RD: de langsmuren van BAG-pand 0063100000004665 lopen op 4,06 en
// 4,12 graden, de nok in de 3D BAG op 4,16), v 90 graden linksom (naar het noorden), (u, v) = (0, 0) op RD 176076,0,
// 588260,04 midden in het schip, wat ook de oorsprong van het model is. Alle hoogtes in NAP; het maaiveld rond de kerk
// ligt op NAP +1,4 (west) tot 1,9 (noordoost) (AHN dtm_05m); het model staat op NAP +1,6.
const slug='hervormde-kerk-vrouwenparochie',deg=4.1,rad=deg*Math.PI/180,O=[176076.0,588260.04],G0=1.6,B=G0-.3;
const axis=[+Math.cos(rad).toFixed(5),+Math.sin(rad).toFixed(5)];
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Vlak z = a u + b v + c door drie punten.
const plane3=(p,q,r)=>{const m=[[p[0],p[1],1],[q[0],q[1],1],[r[0],r[1],1]],z=[p[2],q[2],r[2]];
  const det=(M)=>M[0][0]*(M[1][1]*M[2][2]-M[1][2]*M[2][1])-M[0][1]*(M[1][0]*M[2][2]-M[1][2]*M[2][0])+M[0][2]*(M[1][0]*M[2][1]-M[1][1]*M[2][0]);
  const D=det(m);return [0,1,2].map(k=>det(m.map((row,i)=>row.map((x,j)=>j===k?z[i]:x)))/D)};
// Convexe veelhoek (linksom) d meter naar buiten verschoven.
const offset=(pts,d)=>{const L=pts.map((p,i)=>{const q=pts[(i+1)%pts.length],l=Math.hypot(q[0]-p[0],q[1]-p[1]),n=[(q[1]-p[1])/l,(p[0]-q[0])/l];
  return [[p[0]+n[0]*d,p[1]+n[1]*d],[q[0]-p[0],q[1]-p[1]]]});
  return L.map((_,i)=>{const [p,r]=L[(i+L.length-1)%L.length],[q,s]=L[i],den=r[0]*s[1]-r[1]*s[0],t=((q[0]-p[0])*s[1]-(q[1]-p[1])*s[0])/den;return [p[0]+r[0]*t,p[1]+r[1]*t]})};
// Schip (BAG): langsmuren op v = -4,84 en 4,84 (BAG -4,81 tot -4,80 en 4,87 tot 4,88; 9,68 m), westgevel op u = -11,92
// (BAG -12,06 zuid tot -11,78 noord), koor vanaf u = 11,3 met vijf zijden over (14,1, -/+3,9) en (15,93, -/+1,5)
// (BAG 14,01/-3,94, 15,87/-1,60, 15,98/1,38, 14,18/3,86). Dak uit het AHN en de 3D BAG (LoD2.2): nok op NAP +14,4 langs
// v = 0 (AHN 14,2-14,4, 3D BAG 14,39), helling 53,5 graden (3D BAG 53,1-53,6, AHN 1,38 per meter), dus goot op NAP +7,85
// (3D BAG 7,78-8,01). Het koor: vijf schilden van dezelfde goot naar het nokeind op u = 11,09, waar het oostschild dezelfde
// helling krijgt (3D BAG nokeind u = 10,6-11,4, koorschilden 52-54 graden).
const VS=-4.84,VN=4.84,RIDGE=14.4,EV=7.85,K=(RIDGE-EV)/VN,UW=-11.92,UE=11.3,RU=15.93-(RIDGE-EV)/K;
const A=[UE,VS],Bp=[14.1,-3.9],C=[15.93,-1.5],C2=[15.93,1.5],B2=[14.1,3.9],A2=[UE,VN],R=[RU,0,RIDGE];
const foot=[[UW,VS],A,Bp,C,C2,B2,A2,[UW,VN]];
const planes=[[0,K,EV-K*VS],[0,-K,EV+K*VN]];
for(const [p,q] of [[A,Bp],[Bp,C],[C,C2],[C2,B2],[B2,A2]])planes.push(plane3([...p,EV],[...q,EV],R));
// Kroonlijst (foto's): witte bakgoot op klossen rondom, 0,3 m buiten de gevel, met een onderkant van 45 graden vanaf
// 0,7 m onder de goot; het dak loopt in dezelfde vlakken door tot de rand. De westgevel heeft geen overstek.
const off=offset(foot,.3).map(([u,v],i)=>[i===0||i===foot.length-1?UW:u,v]);
const roof=trim(hull([...foot.map(([u,v])=>[u,v,EV-.7]),...off.map(([u,v])=>[u,v,EV-.4]),...off.map(([u,v])=>[u,v,RIDGE+1])]),planes);
const walls=prism(foot,B,EV-.6);
// Lisenen op de koorhoeken (foto's): 0,7 m breed, 0,15 m vooruit, tot onder de kroonlijst.
const lisene=(p,prev,next)=>{const pts=[];for(const q of [prev,next]){const l=Math.hypot(q[0]-p[0],q[1]-p[1]),d=[(q[0]-p[0])/l,(q[1]-p[1])/l];
  const n=q===next?[d[1],-d[0]]:[-d[1],d[0]];for(const o of [0,.15])pts.push([p[0]+d[0]*.35+n[0]*o,p[1]+d[1]*.35+n[1]*o])}
  pts.push([p[0],p[1]]);const c=[pts.reduce((s,x)=>s+x[0],0)/pts.length,pts.reduce((s,x)=>s+x[1],0)/pts.length];
  // naar binnen aanvullen zodat het blok in de muur verankerd is
  pts.push([p[0]+(c[0]-p[0])*3,p[1]+(c[1]-p[1])*3]);
  return hull([...pts.map(([u,v])=>[u,v,B]),...pts.map(([u,v])=>[u,v,EV-.75])])};
const lisenen=union([lisene(A,[UW,VS],Bp),lisene(Bp,A,C),lisene(C,Bp,C2),lisene(C2,C,B2),lisene(B2,C2,A2),lisene(A2,B2,[UW,VN])]);
// Geveltoren (AHN, luchtfoto, foto's): leibeklede houten toren van 3,2 bij 3,2 m op de westgevel, westvlak in het vlak van
// de gevel (u = -11,92 tot -8,72, v = -1,6 tot 1,6; AHN-top op u = -10,5, v = 0). Romp tot NAP +16,5 (AHN 16,3-16,7 op de
// rand), daarop een vierzijdige voet van 36 graden tot NAP +17,0 en een achtkante naald tot NAP +26,2 (AHN 26,0 in een
// cel van 0,5 m; schatting uit de zuidfoto 25,8).
const TU0=UW,TU1=UW+3.2,TV=1.6,TT=16.5,TS=17.0,TOP=26.2,TUC=(TU0+TU1)/2;
const oct=Array.from({length:8},(_,k)=>[TUC+Math.cos(Math.PI/8+k*Math.PI/4),Math.sin(Math.PI/8+k*Math.PI/4)]);
const tower=union([prism(rect(TU0,-TV,TU1,TV),EV,TT),
  hull([...rect(TU0,-TV,TU1,TV).map(([u,v])=>[u,v,TT-.01]),...oct.map(([u,v])=>[u,v,TS])]),
  hull([...oct.map(([u,v])=>[u,v,TS-.01]),[TUC,0,TOP]])]);
// Ingangsportaal in de westgevel (foto 2018, circa 140 px/m): omlijsting met pilasters van 2,5 m breed en 0,3 m vooruit
// tot 3,6 m boven het maaiveld, fronton tot 4,4 m; deur met bovenlicht 1,4 m breed tot 3,1 m; oculus van 1,1 m op 5,0 m.
const portal=union([prism(rect(UW-.3,-1.25,UW+.1,1.25),B,G0+3.6),
  hull([...[UW-.3,UW+.1].flatMap(u=>[[u,-1.25,G0+3.59],[u,1.25,G0+3.59],[u,0,G0+4.4]])])]);
// Vensters en deuren als blinde nissen met een spitse top van 45 graden.
// niche: breedte langs de gevel, diepte naar binnen vanaf 0,1 m buiten de gevel; n is de buitennormaal.
const niche=(x,y,w,z0,z1,n,depth=.4)=>{const r=w/2,p=[];for(const [a,b] of [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]])for(const d of [0,depth])p.push([a,d,b]);
  const l=Math.hypot(n[0],n[1]);return hull(p).rotate([0,0,Math.atan2(n[0],-n[1])*180/Math.PI]).translate([x+n[0]/l*.1,y+n[1]/l*.1,0])};
const N=[0,1],S=[0,-1],W=[-1,0],E=[1,0],cuts=[];
// Schip (frontale zuidfoto 2011, circa 30 px/m): vijf vensters van 1,5 m op u = -9,25, -5,6, -1,15, 2,65 en 7,2, van 1,85
// tot 5,5 m boven het maaiveld, en tussen het laatste venster en het koor een blinde muur van 3,3 m. De noordmuur is
// alleen van ver gefotografeerd en krijgt dezelfde vijf vensters (geschat).
for(const u of [-9.25,-5.6,-1.15,2.65,7.2])cuts.push(niche(u,VS,1.5,G0+1.85,G0+5.5,S),niche(u,VN,1.5,G0+1.85,G0+5.5,N));
// Koor (schuine zuidfoto's): in de eerste zijde een breed venster van 1,6 m, in de zuidoostzijde een deur van 1,0 m tot 2,3 m;
// aan de noordkant gespiegeld met een venster in plaats van de deur (geschat); de oostzijde is blind.
const mid=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2],nrm=(p,q)=>[q[1]-p[1],p[0]-q[0]];
cuts.push(niche(...mid(A,Bp),1.6,G0+1.85,G0+5.5,nrm(A,Bp)),niche(...mid(B2,A2),1.6,G0+1.85,G0+5.5,nrm(B2,A2)),
  niche(...mid(Bp,C),1.0,G0+.05,G0+2.3,nrm(Bp,C),.6),niche(...mid(C2,B2),1.4,G0+1.85,G0+5.5,nrm(C2,B2)));
// Westgevel: deur in het portaal en de oculus erboven als ruit (een ronde nis zou een overhang geven).
cuts.push(niche(UW-.3,0,1.4,G0+.05,G0+3.1,W,.6),hull([...[UW-.1,UW+.3].flatMap(u=>[[u,0,G0+4.45],[u,-.55,G0+5.0],[u,.55,G0+5.0],[u,0,G0+5.55]])]));
// Toren: galmgaten van 0,8 m in alle vier zijden van NAP +14,9 tot 16,1 (boven de nok van het schip).
cuts.push(niche(TUC,-TV,.8,14.9,16.1,S,.3),niche(TUC,TV,.8,14.9,16.1,N,.3),niche(TU0,0,.8,14.9,16.1,W,.3),niche(TU1,0,.8,14.9,16.1,E,.3));
const solid=union([walls,roof,lisenen,tower,portal]).subtract(union(cuts)).translate([0,0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,7-0,9 m buiten de gevels: langs beide langsmuren, voor het koor en voor de westgevel naast het portaal.
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Hervormde kerk Vrouwenparochie',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:[[-9,-5.6],[-3,-5.6],[3,-5.6],[9,-5.6],[-9,5.6],[-3,5.6],[3,5.6],[9,5.6],[16.7,0],[14.6,-4.6],[14.6,4.6],[-12.8,-3],[-12.8,3]],
  replacesBuildings:['NL.IMBAG.Pand.0063100000004665'],
  description:'Hervormde kerk of Bordenakerk (1670) in Vrouwenparochie, Kerkplein 2: zaalkerk onder een zadeldak van 53,5 graden met een vijfzijdig gesloten koor onder schilden, witte kroonlijst, vensters als spitse nissen, lisenen op de koorhoeken en het ingangsportaal met fronton en oculus in de westgevel; op de westgevel een leibeklede houten geveltoren met galmgaten, een vierzijdige voet en een achtkante naald; X langs de as naar het koor (oost), Y naar het noorden, oorsprong op RD 176076,0, 588260,04 in het schip op het maaiveld (NAP +1,6).',
  realWorld:{groundNapM:G0,naveRidgeNapM:RIDGE,naveEavesNapM:EV,roofPitchDeg:53.5,towerBodyTopNapM:TT,spirePeakNapM:TOP,churchM:[+(15.93-UW).toFixed(2),+(VN-VS).toFixed(2)],towerM:[3.2,3.2],built:1670,bagBouwjaar:1670,rijksmonument:9525},
  sources:['https://reliwiki.nl/index.php/Vrouwenparochie,_Kerkplein_2_-_Hervormde_kerk','https://dbnl.org/tekst/sten009monu06_01/sten009monu06_01_0187.php','https://monumentenregister.cultureelerfgoed.nl/monumenten/9525','https://commons.wikimedia.org/wiki/Category:Bordenakerk_(Vrouwenparochie)','https://www.openstreetmap.org/way/302681422','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0063100000004665','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
