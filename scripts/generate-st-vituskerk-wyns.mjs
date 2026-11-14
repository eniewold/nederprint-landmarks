import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// St. Vituskerk in Wyns (Wijns, gemeente Tytsjerksteradiel), Wyns 31, rijksmonument 35690: eenbeukige laatromaanse kerk
// van grote moppen van omstreeks 1200 op een afgegraven terp, met een smaller en hoger koor dat uitwendig vijfzijdig is
// gesloten (binnen halfrond) onder een doorlopend dak met een schild per zijde. Iets jongere vierkante westtoren met
// zadeldak tussen twee topgevels (oost en west), in 1862 ommetseld; aan de noordzijde van de toren een lijkenhuisje van
// circa 1890 onder een flauw zadeldak met een topgevel naar het westen (register, Reliwiki/SKKN, foto's Commons en RCE,
// AHN, 3D BAG).
// Gebouwstelsel: u langs de as naar het koor (4,61 graden in RD: de langsmuren van BAG-pand 0737100000002950 lopen op 4,61
// en 4,61 graden, de koormuur op 4,61, de westmuur van de toren haaks daarop), v 90 graden linksom (naar het noorden),
// (u, v) = (0, 0) op RD 184706,0, 585105,5 in het schip, wat ook de oorsprong van het model is. Alle hoogtes in NAP; het
// maaiveld rond de kerk ligt op NAP +2,2 tot 2,6 (AHN dtm_05m) en loopt verder weg af naar 1,4 tot 0,4 (terprest); het
// model staat op NAP +2,4.
const slug='st-vituskerk-wyns',deg=4.61,rad=deg*Math.PI/180,O=[184706.0,585105.5],G0=2.4,B=G0-.3;
const axis=[+Math.cos(rad).toFixed(5),+Math.sin(rad).toFixed(5)];
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Vlak z = a u + b v + c door drie punten.
const plane3=(p,q,r)=>{const m=[[p[0],p[1],1],[q[0],q[1],1],[r[0],r[1],1]],z=[p[2],q[2],r[2]];
  const det=(M)=>M[0][0]*(M[1][1]*M[2][2]-M[1][2]*M[2][1])-M[0][1]*(M[1][0]*M[2][2]-M[1][2]*M[2][0])+M[0][2]*(M[1][0]*M[2][1]-M[1][1]*M[2][0]);
  const D=det(m);return [0,1,2].map(k=>det(m.map((row,i)=>row.map((x,j)=>j===k?z[i]:x)))/D)};
const ring3=(poly,z)=>poly.map(([x,y])=>[x,y,z]);

// Schip (BAG): zuidmuur op v = -3,74, noordmuur op v = 3,61 (7,35 m), van de toren (u = -4,56) tot de koorstap op u = 5,34.
// Koor (BAG): 6,17 m breed (v = -3,14 tot 3,03), zelfde as; rechte deel tot u = 10,6, daarna de vijfzijdige sluiting tot de
// oostzijde op u = 13,15, symmetrisch gemaakt om de as (BAG-hoeken (12,28, -2,29) en (11,78, 2,44)).
// Zadeldak uit het AHN (dsm_05m) en de 3D BAG (LoD2.2): nok op NAP +12,7 (AHN 12,5-12,7, 3D BAG 12,69-12,74) over de hele
// lengte van schip en koor, helling 1,59 (57,9 graden; AHN-noordschild 1,55-1,63 met rms 0,06, 3D BAG 56,5-57,4). Het koor
// is smaller onder hetzelfde dakvlak, dus de goot ligt er hoger: schip NAP +6,85, koor +7,8 (register: "muren van het koor
// iets verhoogd en versmald"). In het AHN ligt de nok circa 0,5 m noordelijker dan het midden van de BAG-contour; het
// model volgt de BAG.
const VS=-3.74,VN=3.61,CS=-3.14,CN=3.03,VC=(CS+CN)/2,RIDGE=12.7,K=1.59,US=5.34,UW=-4.56;
const eave=(v)=>RIDGE-K*Math.abs(v-VC);
const nPlane=[0,-K,RIDGE+K*VC],sPlane=[0,K,RIDGE-K*VC];
// Sluiting: hoeken op (10,6, ±3,085), (12,15, ±2,33) en (13,15, ±1,16) om de as; vijf schilden naar het nokeind op u = 9,4
// (oostschild 52 graden; 3D BAG 53,6, AHN-oostschild 1,3 per m).
const HW=(CN-CS)/2,R=[9.4,VC,RIDGE],EC=eave(CS);
const closure=[[10.6,-HW],[12.15,-2.33],[13.15,-1.16],[13.15,1.16],[12.15,2.33],[10.6,HW]].map(([u,v])=>[u,VC+v]);
const facets=[];for(let i=0;i<closure.length-1;i++)facets.push(plane3([...closure[i],EC],[...closure[i+1],EC],R));
const churchFoot=[[UW-.15,VS],[US,VS],[US,CS],...closure,[US,CN],[US,VN],[UW-.15,VN]];
const church=trim(prism(churchFoot,B,RIDGE+1),[nPlane,sPlane,...facets]);

// Toren (BAG): u = -8,51 tot -4,56, v = -1,67 tot 2,25 (3,95 bij 3,92 m; noordmuur uit de 3D BAG, want BAG telt het
// lijkenhuisje mee). Zadeldak met de nok langs de as: goot NAP +15,1 (3D BAG 15,10-15,15), nok +18,5 (3D BAG 18,53, AHN
// 18,2-18,3), 60 graden. Topgevels oost en west staan 0,3 m boven het dak met een deklijst van 0,5 m; op de top van beide
// gevels een pinakel van 0,9 m (foto's; west met windwijzer) tot NAP +19,4 en +19,2.
const TW0=-8.51,TW1=-4.56,TS=-1.67,TN=2.25,TC=(TS+TN)/2,TE=15.1,TR=18.5,TK=(TR-TE)/((TN-TS)/2);
const tPlanes=[[0,-TK,TR+TK*TC],[0,TK,TR-TK*TC]];
const tower=trim(prism(rect(TW0,TS,TW1,TN),B,TR+1),tPlanes);
const coping=(u0,u1)=>trim(prism(rect(u0,TS,u1,TN),TE-1,TR+1.5),tPlanes.map(([a,b,c])=>[a,b,c+.3]));
const pinnacle=(u,top)=>prism(rect(u-.45,TC-.45,u+.45,TC+.45),TR-1,top);
const towerTop=[coping(TW0,TW0+.5),coping(TW1-.5,TW1),pinnacle(TW0+.45,19.4),pinnacle(TW1-.45,19.2)];

// Lijkenhuisje (circa 1890, BAG/3D BAG): tegen de noordmuur van de toren en de westhoek van het schip, u = -8,51 tot -3,83,
// v = 2,25 tot 5,13. Flauw zadeldak met de nok langs de as op v = 3,69 en NAP +5,7 (AHN 5,6-5,65), 27 graden, goot +4,97;
// topgevel met witte windveren naar het westen (foto's), daarin de deur.
const AV0=TN,AV1=5.13,AC=(AV0+AV1)/2,AR=5.7,AK=.5;
const annex=trim(prism(rect(TW0,AV0-.2,-3.83,AV1),B,AR+1),[[0,-AK,AR+AK*AC],[0,AK,AR-AK*AC]]);

// Vensters, deuren, galmgaten en spaarvelden als blinde nissen met een spitse top van 45 graden.
// niche: breedte langs de gevel, diepte naar binnen vanaf 0,1 m buiten de gevel; n is de buitennormaal.
const niche=(x,y,w,z0,z1,n,depth=.4)=>{const r=w/2,p=[];for(const [a,b] of [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]])for(const d of [0,depth])p.push([a,d,b]);
  const l=Math.hypot(n[0],n[1]);return hull(p).rotate([0,0,Math.atan2(n[0],-n[1])*180/Math.PI]).translate([x+n[0]/l*.1,y+n[1]/l*.1,0])};
const N=[0,1],S=[0,-1],W=[-1,0],E=[1,0],cuts=[];
// Schip zuid (foto's van het zuidoosten en zuidwesten): rondboogdeur naast de toren (u = -3,7, 1,2 m, tot 2,6 m) en twee
// vensters van 1,0 m op u = -1,0 en 2,8 (1,6 tot 3,8 m boven het maaiveld); koor zuid: één groot venster van 1,4 m op
// u = 7,9 (1,5 tot 4,8 m).
cuts.push(niche(-3.7,VS,1.2,G0+.05,G0+2.6,S,.5));
for(const u of [-1.0,2.8])cuts.push(niche(u,VS,1.0,G0+1.6,G0+3.8,S));
cuts.push(niche(7.9,CS,1.4,G0+1.5,G0+4.8,S));
// Schip noord (frontale RCE-foto): één venster van 1,0 m op u = 3,7 (1,45 tot 3,4 m) en een dichtgemetselde deur op
// u = -1,0 (0,9 m, tot 2,0 m, ondiep).
cuts.push(niche(3.7,VN,1.0,G0+1.45,G0+3.4,N),niche(-1.0,VN,1.0,G0+.05,G0+2.1,N,.3));
// Sluiting: in elk van de drie oostelijke zijden een spaarveld van 1,1 m (ondiep, 1,2 tot 4,6 m), in de vlakken tussen de
// lisenen op de foto's van het zuidoosten.
for(let i=1;i<4;i++){const [p,q]=[closure[i],closure[i+1]],n=[q[1]-p[1],p[0]-q[0]],l=Math.hypot(...n);
  cuts.push(niche((p[0]+q[0])/2,(p[1]+q[1])/2,1.1,G0+1.2,G0+4.6,[-n[0]/l,-n[1]/l],.3))}
// Toren (frontale foto van het zuidwesten, geschaald op de goot): in de westgevel een spitsboogvenster laag (0,9 m, 2,4
// tot 3,6 m) en een galmgat (0,9 m, 10,0 tot 11,6 m); in de zuid- en noordgevel een galmgat op dezelfde hoogte.
cuts.push(niche(TW0,TC,.9,G0+2.4,G0+3.6,W),niche(TW0,TC,.9,G0+10.0,G0+11.6,W,.6));
for(const [y,n] of [[TS,S],[TN,N]])cuts.push(niche((TW0+TW1)/2,y,.9,G0+10.0,G0+11.6,n,.6));
// Lijkenhuisje: deur van 1,2 m in de westgevel (tot 2,2 m).
cuts.push(niche(TW0,AC,1.2,G0+.05,G0+2.2,W,.3));

const solid=union([church,tower,...towerTop,annex]).subtract(union(cuts)).translate([0,0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,7 m buiten de gevels: langs beide langsmuren van schip en koor, rond de koorsluiting, voor de toren en
// het lijkenhuisje.
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'St. Vituskerk Wyns',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:[[-2,-4.45],[2,-4.45],[8,-3.85],[-1,4.3],[3,4.3],[8,3.75],[12.7,-3.0],[13.85,-.06],[12.7,2.9],[-9.2,.3],[-6.5,-2.37],[-6,5.83]],
  replacesBuildings:['NL.IMBAG.Pand.0737100000002950'],
  description:'St. Vituskerk (circa 1200) in Wyns, Wyns 31: laatromaans eenbeukig schip en smaller, hoger koor met vijfzijdige sluiting onder één zadeldak van 58 graden met schilden, vensters en spaarvelden als nissen; westtoren met zadeldak tussen topgevels met pinakels en galmgaten; lijkenhuisje onder een flauw zadeldak tegen de noordzijde van de toren; X langs de as naar het koor (oost), Y naar het noorden, oorsprong op RD 184706,0, 585105,5 in het schip op het maaiveld (NAP +2,4).',
  realWorld:{groundNapM:G0,ridgeNapM:RIDGE,naveEavesNapM:+eave(VS).toFixed(2),choirEavesNapM:+EC.toFixed(2),roofPitchDeg:57.9,towerEavesNapM:TE,towerRidgeNapM:TR,towerPinnacleNapM:19.4,annexRidgeNapM:AR,churchM:[+(13.15-UW).toFixed(2),+(VN-VS).toFixed(2)],towerM:[+(TW1-TW0).toFixed(2),+(TN-TS).toFixed(2)],built:'circa 1200',towerRecased:1862,annexBuilt:'circa 1890',bagBouwjaar:1300,rijksmonument:35690},
  sources:['https://reliwiki.nl/index.php/Wyns,_Wyns_31_-_Vituskerk','https://monumentenregister.cultureelerfgoed.nl/monumenten/35690','https://commons.wikimedia.org/wiki/Category:Sint-Vituskerk_(Wyns)','https://www.openstreetmap.org/way/277545412','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0737100000002950','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
