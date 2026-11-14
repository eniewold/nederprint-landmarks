import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Sint-Vituskerk in Tytsjerk (Tietjerksteradeel), Buorren 42, rijksmonument 512578: zaalkerk uit 1716-1726 die in 1892
// naar een ontwerp van W.C. de Groot is verbouwd tot kruiskerk met korte transeptarmen onder zadeldaken tussen
// schoudergevels en een vijfzijdige apsis onder een vijfzijdig schilddak; in de schipdaken vier kajuiten onder tentdakjes.
// Westtoren uit 1905 (De Groot): vierkant, bakstenen spaarvelden met galmgaten, gootlijst op klossen, achtzijdig tentdak met
// vier uurwerkkajuiten onder een fronton, achtkantige uivormige insnoering en slanke spits (register, Wikipedia, Reliwiki,
// foto's Commons 2008-2014 en RCE, AHN, 3D BAG).
// Gebouwstelsel: u langs de as naar de apsis (1,45 graden in RD: de langsmuren van BAG-pand 0737100000025036 lopen op 1,44
// en 1,46 graden, de transeptgevels op 1,43), v 90 graden linksom (naar het noorden), (u, v) = (0, 0) op RD 190216,0,
// 580079,6 in het schip, wat ook de oorsprong van het model is. Alle hoogtes in NAP; het maaiveld rond de kerk ligt op NAP
// +1,2 tot 1,4 (AHN dtm_05m; bij de apsis 0,9 tot 1,0); het model staat op NAP +1,25.
const slug='sint-vituskerk-tytsjerk',deg=1.45,rad=deg*Math.PI/180,O=[190216.0,580079.6],G0=1.25,B=G0-.3;
const axis=[+Math.cos(rad).toFixed(5),+Math.sin(rad).toFixed(5)];
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Vlak z = a u + b v + c door drie punten.
const plane3=(p,q,r)=>{const m=[[p[0],p[1],1],[q[0],q[1],1],[r[0],r[1],1]],z=[p[2],q[2],r[2]];
  const det=(M)=>M[0][0]*(M[1][1]*M[2][2]-M[1][2]*M[2][1])-M[0][1]*(M[1][0]*M[2][2]-M[1][2]*M[2][0])+M[0][2]*(M[1][0]*M[2][1]-M[1][1]*M[2][0]);
  const D=det(m);return [0,1,2].map(k=>det(m.map((row,i)=>row.map((x,j)=>j===k?z[i]:x)))/D)};
// Regelmatige veelhoek (n zijden, vlak naar de assen) met apothema a rond (u, v).
const ngon=(u,v,a,n=8)=>{const R=a/Math.cos(Math.PI/n);return Array.from({length:n},(_,i)=>{const t=Math.PI/n+2*Math.PI*i/n;return [u+R*Math.cos(t),v+R*Math.sin(t)]})};
const ring=(u,v,a,z,n=8)=>ngon(u,v,a,n).map(([x,y])=>[x,y,z]);

// Schip (BAG): zuidmuur op v = -3,40, noordmuur op v = 3,51 (6,91 m), westmuur op u = -8,7 tegen de toren. Zadeldak uit het
// AHN (dsm_05m, mediaan per 0,5 m) en de 3D BAG (LoD2.2): nok op NAP +11,2 (AHN 11,0-11,2, 3D BAG 11,21-11,37) boven
// v = 0,05, helling 1,32 (52,8 graden; AHN 1,28-1,36, 3D BAG 51,8-53,4), goot op de muren op NAP +6,6.
const VS=-3.40,VN=3.51,VC=.05,RIDGE=11.2,K=1.32,UW=-8.7;
const nPlane=[0,-K,RIDGE+K*VC],sPlane=[0,K,RIDGE-K*VC];
const eave=(v)=>RIDGE-K*Math.abs(v-VC);
// Apsis (BAG): vijf zijden vanaf de oostmuur van het transept (u = 8,85): noord tot (11,31, 3,36), noordoost naar
// (13,40, 1,39), oost naar (13,40, -1,36), zuidoost naar (11,72, -3,45) en zuid terug. Het vijfzijdige schilddak heeft de
// noord- en zuidzijde in het vlak van het schipdak en drie schilden naar het nokeind op u = 9,6 (luchtfoto: de graten komen
// samen op RD x 190225,5; 3D BAG 51-52,5 graden).
const AN=[11.31,3.36],ANE=[13.40,1.39],ASE=[13.40,-1.36],AS=[11.72,-3.45],R=[9.6,VC,RIDGE];
const cNE=[...AN,eave(AN[1])],cE1=[...ANE,6.65],cE2=[...ASE,6.65],cSE=[...AS,eave(AS[1])];
const naveFoot=[[UW,VS],[8.7,VS],[8.7,-3.45],AS,ASE,ANE,AN,[8.7,3.36],[8.7,VN],[UW,VN]];
const nave=trim(prism(naveFoot,B,RIDGE+1),[nPlane,sPlane,plane3(cNE,cE1,R),plane3(cE1,cE2,R),plane3(cE2,cSE,R)]);
// Transept (BAG): armen van u = 2,64-2,96 tot 8,64-8,85, geregulariseerd op 2,8 tot 8,8, van v = -5,09 (zuidgevel) tot
// 4,56 (noordgevel). Zadeldak tussen de schoudergevels met de nok langs u = 5,8 op dezelfde hoogte als het schip (AHN 11,0-
// 11,2), helling 1,62 (58 graden; AHN 1,7-1,85, 3D BAG 58,1-59,8), goot op NAP +6,35. De kilgoten ontstaan uit de kruising.
const TU0=2.8,TU1=8.8,TUC=(TU0+TU1)/2,TVS=-5.09,TVN=4.56,TK=1.62,TEV=RIDGE-TK*(TUC-TU0);
const tPlaneW=[TK,0,TEV-TK*TU0],tPlaneE=[-TK,0,TEV+TK*TU1];
const transept=trim(prism(rect(TU0,TVS,TU1,TVN),B,RIDGE+1),[tPlaneW,tPlaneE]);
// Schoudergevels van het transept (foto's): de gevel staat 0,35 m boven het dak met een witte deklijst; op de hoeken
// pilasters tot 0,9 m boven de goot met een topje, halverwege elke schuine kant een schouderblok met sierbol (1,6 m uit de
// hoek, tot NAP +10,6) en in de top een tuit van 1,6 m breed tot NAP +12,5 met een fronton tot 13,0 (DSM 11,9-12,0 op de
// noordgevel; de smalle tuit valt deels tussen de punten). Blokken tot 0,9 m verbreed.
const gables=[];
for(const [face,dir] of [[TVS,1],[TVN,-1]]){
  const v0=face,v1=face+dir*.55,vlo=Math.min(v0,v1),vhi=Math.max(v0,v1);
  gables.push(trim(prism(rect(TU0,vlo,TU1,vhi),B,RIDGE+1),[[TK,0,TEV-TK*TU0+.35],[-TK,0,TEV+TK*TU1+.35]]));
  const w0=face-dir*.15,w1=face+dir*.75,wl=Math.min(w0,w1),wh=Math.max(w0,w1);
  for(const u of [TU0+.45,TU1-.45])gables.push(prism(rect(u-.45,wl,u+.45,wh),B,TEV+.9),hull([...ring3(rect(u-.45,wl,u+.45,wh),TEV+.89),[u,(wl+wh)/2,TEV+1.4]]));
  // Schouderblokken en tuit staan in het gevelvlak op de gevel (vanaf onder de deklijst), niet op de grond.
  const f0=face,f1=face+dir*.9,fl=Math.min(f0,f1),fh=Math.max(f0,f1);
  for(const u of [TU0+1.6,TU1-1.6])gables.push(prism(rect(u-.45,fl,u+.45,fh),8.0,10.6),hull([...ring3(rect(u-.45,fl,u+.45,fh),10.59),[u,(fl+fh)/2,11.0]]));
  gables.push(prism(rect(TUC-.8,fl,TUC+.8,fh),9.5,12.5),hull([...[fl,fh].flatMap(v=>[[TUC-.8,v,12.49],[TUC+.8,v,12.49],[TUC,v,13.0]])]));
}
function ring3(poly,z){return poly.map(([x,y])=>[x,y,z])}
// Westgevel van het schip (register: geveltop met vlechtingen en witte dekplaten; foto's): deklijst 0,4 m boven het dak,
// 0,5 m dik, met witte aanzetstenen op de goothoeken (0,9 m, tot 0,5 m boven de goot).
const westGable=union([trim(prism(rect(UW,VS,UW+.5,VN),B,RIDGE+1),[[0,-K,RIDGE+K*VC+.4],[0,K,RIDGE-K*VC+.4]]),
  ...[[VS-.1,VS+.8],[VN-.8,VN+.1]].map(([a,b])=>prism(rect(UW-.1,a,UW+.8,b),B,eave((a+b)/2)+.5))]);
// Vier kajuiten onder tentdakjes in de schipdaken (register, luchtfoto, AHN-pieken): op u = -4,8 en -0,65 aan beide kanten,
// 0,9 m in het vierkant met de voorkant op 2,3 m uit de nok, 0,8 m hoog boven het dak en een tentdakje tot 0,55 m erboven.
const dormers=[];
for(const u of [-4.8,-.65])for(const s of [-1,1]){const vo=VC+s*2.3,vi=VC+s*1.4,lo=Math.min(vo,vi),hi=Math.max(vo,vi),top=eave(vo)+.8;
  dormers.push(prism(rect(u-.45,lo,u+.45,hi),eave(vo)-.3,top),hull([...ring3(rect(u-.45,lo,u+.45,hi),top-.01),[u,(lo+hi)/2,top+.55]]))}
// Toren (BAG): u = -12,16 tot -8,6 (oostgevel 0,1 m in het schip), v = -1,75 tot 1,85 (3,56 bij 3,6 m), as op (-10,38, 0,05). Gootlijst op klossen met
// de bovenkant op NAP +15,0 (AHN 15,0-15,1 op de noordrand; frontale zuidfoto 14,4-15,0), 0,45 m uitkragend op een kraag van
// 45 graden. Daarboven het achtzijdige tentdak (foto's: steil, van 3,6 m op de goot tot 1,5 m op NAP +19,2), vier
// uurwerkkajuiten op de gevels (2,0 m breed, NAP +15,0 tot 17,25, fronton tot 18,2; AHN-ring 17,5-17,9), de uivormige
// insnoering (NAP +19,2 tot 21,1, 2,3 m breed; AHN 21,0 binnen 1 m van de as) en de achtkantige spits tot NAP +27,25 (AHN
// 26,2 op 0,5 m; frontale zuidfoto 26,2-27,3). Hoogtes boven de goot uit de frontale zuidfoto, geschaald op de schipnok.
const TW0=-12.16,TW1=-8.6,TS=-1.75,TN=1.85,TCU=(TW0+TW1)/2,TCV=(TS+TN)/2,CT=15.0,CO=.45;
const body=prism(rect(TW0,TS,TW1,TN),B,CT-.5);
const cornice=union([hull([...ring3(rect(TW0,TS,TW1,TN),CT-.95),...ring3(rect(TW0-CO,TS-CO,TW1+CO,TN+CO),CT-.5)]),
  prism(rect(TW0-CO,TS-CO,TW1+CO,TN+CO),CT-.5,CT)]);
const tent=hull([...ring(TCU,TCV,1.75,CT-.01),...ring(TCU,TCV,.75,19.2)]);
const onion=hull([...ring(TCU,TCV,.75,19.19),...ring(TCU,TCV,1.05,19.6),...ring(TCU,TCV,1.15,20.2),...ring(TCU,TCV,.9,20.7),...ring(TCU,TCV,.55,21.1)]);
const spire=hull([...ring(TCU,TCV,.55,21.09),[TCU,TCV,27.25]]);
// Uurwerkkajuiten: blok van 2,0 m breed en 1,0 m diep met de voorkant 0,1 m binnen de gevel, met een fronton (zadeldakje
// haaks op de gevel, 32 graden).
const clocks=[];
for(const [nu,nv] of [[1,0],[-1,0],[0,1],[0,-1]]){
  const half=nu?(TW1-TW0)/2:(TN-TS)/2,fu=TCU+nu*(half-.1),fv=TCV+nv*(half-.1),bu=TCU+nu*(half-1.1),bv=TCV+nv*(half-1.1);
  const pts=[];for(const s of [-1,1])for(const [pu,pv] of [[fu,fv],[bu,bv]]){const wu=nv?s*1.0:0,wv=nu?s*1.0:0;pts.push([pu+wu,pv+wv,CT-.01],[pu+wu,pv+wv,17.25])}
  clocks.push(hull(pts));
  const ped=[];for(const [pu,pv] of [[fu,fv],[bu,bv]]){for(const s of [-1,1]){const wu=nv?s*1.0:0,wv=nu?s*1.0:0;ped.push([pu+wu,pv+wv,17.24])}ped.push([pu,pv,18.2])}
  clocks.push(hull(ped));
}
// Vensters, deuren, spaarvelden en galmgaten als blinde nissen met een spitse top van 45 graden.
// niche: breedte langs de gevel, diepte naar binnen vanaf 0,1 m buiten de gevel; n is de buitennormaal.
const niche=(x,y,w,z0,z1,n,depth=.4)=>{const r=w/2,p=[];for(const [a,b] of [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]])for(const d of [0,depth])p.push([a,d,b]);
  const l=Math.hypot(n[0],n[1]);return hull(p).rotate([0,0,Math.atan2(n[0],-n[1])*180/Math.PI]).translate([x+n[0]/l*.1,y+n[1]/l*.1,0])};
const N=[0,1],S=[0,-1],W=[-1,0],E=[1,0],cuts=[];
// Schip (frontale zuidfoto, noordfoto): drie rondboogvensters per langsmuur op u = -7,0, -2,6 en 1,7, 1,2 m breed, van
// 1,7 tot 4,6 m boven het maaiveld.
for(const u of [-7.0,-2.6,1.7])cuts.push(niche(u,VS,1.2,G0+1.7,G0+4.6,S),niche(u,VN,1.2,G0+1.7,G0+4.6,N));
// Transept: één groot venster per kopgevel, 1,8 m breed, van 1,5 m boven het maaiveld tot boven de goot (NAP +7,6).
cuts.push(niche(TUC,TVS,1.8,G0+1.5,7.6,S),niche(TUC,TVN,1.8,G0+1.5,7.6,N));
// Apsis: in elke zijde een (gedicht) venster als nis van 1,4 m, van 1,6 tot 4,6 m boven het maaiveld.
for(const [p,q] of [[[8.85,3.36],AN],[AN,ANE],[ANE,ASE],[ASE,AS],[AS,[8.65,-3.45]]]){const n=[q[1]-p[1],p[0]-q[0]];
  const l=Math.hypot(...n);cuts.push(niche((p[0]+q[0])/2,(p[1]+q[1])/2,1.4,G0+1.6,G0+4.6,[-n[0]/l,-n[1]/l]))}
// Toren: in de zuid-, west- en noordgevel een spaarveld van 2,0 m breed en 0,3 m diep van 5,5 tot 12,8 m boven het
// maaiveld, met daarin twee galmgaten van 0,7 m (NAP +10,8 tot 12,6) die ook in de oostgevel boven het schipdak zitten (daar vanaf 11,7);
// in de zuidgevel de rondboogdeur (1,2 m, tot 2,7 m).
for(const [x,y,n] of [[TCU,TS,S],[TCU,TN,N],[TW0,TCV,W]])cuts.push(niche(x,y,2.0,G0+5.5,G0+12.8,n,.3));
for(const [x,y,n,du,dv] of [[TCU,TS,S,1,0],[TCU,TN,N,1,0],[TW0,TCV,W,0,1],[TW1,TCV,E,0,1]])for(const s of [-.5,.5])
  cuts.push(niche(x+du*s,y+dv*s,.7,n===E?11.7:10.8,12.6,n,.65));
cuts.push(niche(TCU,TS,1.2,G0+.05,G0+2.7,S,.6));
const solid=union([nave,transept,...gables,westGable,...dormers,body,cornice,tent,onion,spire,...clocks]).subtract(union(cuts)).translate([0,0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,7 m buiten de gevels: langs beide langsmuren van het schip, voor beide transeptgevels, rond de apsis en
// rond de toren.
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Sint-Vituskerk Tytsjerk',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:[[-6,-4.1],[-1,-4.1],[-6,4.2],[-1,4.2],[5.8,-5.8],[5.8,5.3],[12.8,2.9],[14.1,0],[12.9,-3.1],[-12.9,0],[-10.4,-2.5],[-10.4,2.6]],
  replacesBuildings:['NL.IMBAG.Pand.0737100000025036'],
  description:'Sint-Vituskerk (1716-1726, in 1892 kruiskerk, toren 1905) in Tytsjerk, Buorren 42: schip onder een zadeldak van 53 graden met vier kajuiten, korte transeptarmen onder zadeldaken tussen schoudergevels met pilasters, schouderblokken en tuit, vijfzijdige apsis onder een vijfzijdig schilddak, vensters als nissen; westtoren met spaarvelden en galmgaten, gootlijst, achtzijdig tentdak met vier uurwerkkajuiten, uivormige insnoering en achtkantige spits; X langs de as naar de apsis (oost), Y naar het noorden, oorsprong op RD 190216,0, 580079,6 in het schip op het maaiveld (NAP +1,25).',
  realWorld:{groundNapM:G0,naveRidgeNapM:RIDGE,naveEavesNapM:+eave(VS).toFixed(2),roofPitchDeg:52.8,transeptRidgeNapM:RIDGE,transeptEavesNapM:+TEV.toFixed(2),transeptRoofPitchDeg:58.3,transeptGableTopNapM:13.0,towerCorniceNapM:CT,towerClockPedimentNapM:18.2,towerOnionTopNapM:21.1,towerSpireTipNapM:27.25,churchM:[+(13.40-UW).toFixed(2),+(TVN-TVS).toFixed(2)],towerM:[+(TW1-TW0).toFixed(2),+(TN-TS).toFixed(2)],built:'1716-1726',rebuilt:1892,towerBuilt:1905,bagBouwjaar:1720,rijksmonument:512578},
  sources:['https://nl.wikipedia.org/wiki/Sint-Vituskerk_(Tietjerk)','https://reliwiki.nl/index.php/Tytsjerk,_Buorren_42_-_Sint-Vituskerk','https://monumentenregister.cultureelerfgoed.nl/monumenten/512578','https://commons.wikimedia.org/wiki/Category:Sint-Vituskerk,_Tytsjerk','https://www.openstreetmap.org/way/277549506','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0737100000025036','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
