import {union,hull,prism,rect,writeLandmark,scale,downFaces,Manifold} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Sint-Georgiuskerk Suwâld (Hervormde kerk, rijksmonument 35684): gepleisterde kruiskerk. Het schip bevat mogelijk
// twaalfde-eeuws tufsteenwerk; dwarsschip en recht gesloten koor zijn van 1922 (A.A. Veeninga) op de plaats van het
// romaanse koor. In de westgevel staat de ingebouwde houten toren van 1889: gepleisterde schacht tot de nok, daarboven
// twee met lei beklede geledingen (wijzerplaten, gekoppelde galmgaten), vier wimbergen en een achtkante spits.
// Eén BAG-pand 0737100000024255 (schip, toren, dwarsschip en koor).
// Stelsel: u oost langs de nok (RD 6,5° vanaf oost, uit de BAG-langsgevels en de nok in het AHN-DSM), v noord;
// u = 0 / v = 0 op RD 191117,16 / 577073,535 (midden van de westgevel); z boven maaiveld NAP +1,4 m (AHN-DTM 1,2..1,6).
const slug='sint-georgiuskerk-suwald',B=-.5,NAP=1.4,O=[191117.16,577073.535],axis=[.993572,.113203];
const nap=z=>z-NAP;
const roofed=(poly,planes,z=40)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const deg=Math.PI/180;

// Kap: alle nokken op NAP +11,07 m (AHN-DSM 11,0..11,1 over de hele lengte en dwars over het dwarsschip; 3D BAG
// 11,03..11,2); de vier daken ontmoeten elkaar in de kruising op u 16,8 (ortho: vier kilgoten naar één punt).
const ZR=nap(11.07);
// Schip (BAG): u 0..13, v ∓3,92; dak 46,4° (AHN 1,05 per m, 3D BAG 46..47°), goot NAP +6,95.
const A=3.92,SN=1.05,EN=ZR-SN*A;
const nave=roofed(rect(0,-A,16.8,A),[[0,SN,ZR],[0,-SN,ZR]]);
// Dwarsschip (BAG): u 13,0..19,4, v -4,72..5,40; nok dwars op u 16,8 (AHN, 3D BAG), helling 51,3° (3D BAG 51..52°), dus
// een lage westgoot (NAP +6,3; 3D BAG 6,41) en een hogere oostgoot (NAP +7,8; 3D BAG 7,71): asymmetrische topgevels.
const TW=13.0,TE=19.4,TS=-4.72,TN=5.40,TR=16.8,ST=1.25,ETW=ZR-ST*(TR-TW),ETE=ZR-ST*(TE-TR);
const transept=roofed(rect(TW,TS,TE,TN),[[ST,0,ZR-ST*TR],[-ST,0,ZR+ST*TR]]);
// Koor (BAG): u 19,4..21,06, v -3,17..4,13; nok op v 0,3 (3D BAG), helling 48° (goot NAP +7,2 zuid, +6,8 noord); de
// oostgevel loopt als afgeknotte topgevel door tot NAP +9,44 (3D BAG 9,32..9,50) met daarboven een schild van 58°.
const CE=21.06,CS=-3.17,CN=4.13,CV=.3,SC=1.12,HIP=1.6,UH=20.04;
const choir=roofed(rect(TR,CS,CE,CN),[[0,SC,ZR-SC*CV],[0,-SC,ZR+SC*CV],[HIP,0,ZR-HIP*UH]]);
const ZE=ZR-HIP*(CE-UH);

// Toren (BAG-westgevel, ortho, AHN-DSM): 3,4 × 3,4 m in de westgevel, voorzijde in het gevelvlak. Gepleisterde schacht met
// kroonlijst op NAP +10,9, leien geleding met wijzerplaten tot een lijst op +13,9, galmgeleding tot de kroonlijst op
// +16,6 (DSM-hoeken 16,3..17,2), vier wimbergen tot +18,7 (3D BAG 18,72), achtkante spits tot +24,8 (DSM 22,3 op 0,5 m
// van de top; hoogtes uit de noordwestfoto geschaald op de nok en de wimbergen).
const T0=0,T1=3.4,TH=1.7,TU=(T0+T1)/2,TC1=nap(10.9),TB=nap(13.9),TC=nap(16.6),TG=nap(18.7),TTOP=nap(24.8);
const tower=prism(rect(T0,-TH,T1,TH),B,TC);
const band=(z,o)=>hull([...rect(T0-o,-TH-o,T1+o,TH+o).flatMap(([u,v])=>[[u,v,z],[u,v,z+.15]]),...rect(T0,-TH,T1,TH).map(([u,v])=>[u,v,z-1.25*o])]);
const towerBands=[band(TC1,.2),band(TB,.15)];
// Kroonlijst 0,25 m met een onderkant van 45°, daarop het kruisdak van de wimbergen (twee zadeldakjes van 45° over de
// verbrede kop) en de achtkante spits met de hoofdvlakken boven de wimbergen.
const CO=.25,cornice=hull([...rect(T0-CO,-TH-CO,T1+CO,TH+CO).map(([u,v])=>[u,v,TC+.3]),...rect(T0,-TH,T1,TH).map(([u,v])=>[u,v,TC-CO])]);
const H=TH+CO,ZG=TC+.3;
const gableU=hull([[TU-H,-H,ZG],[TU+H,-H,ZG],[TU+H,H,ZG],[TU-H,H,ZG],[TU-H,0,TG],[TU+H,0,TG]]);
const gableV=hull([[TU-H,-H,ZG],[TU+H,-H,ZG],[TU+H,H,ZG],[TU-H,H,ZG],[TU,-H,TG],[TU,H,TG]]);
const SA=1.45,SR=SA/Math.cos(22.5*deg);
const spire=hull([...Array.from({length:8},(_,k)=>{const a=(22.5+45*k)*deg;return [TU+SR*Math.cos(a),SR*Math.sin(a),ZG]}),[TU,0,TTOP]]);

// Topgevels met een afgedekte rand 0,3 m boven het dak en 0,4 m dik: westgevel van het schip en beide kopgevels van het
// dwarsschip (foto's van het noordwesten, zuidoosten en noordoosten).
const edge=(prof,fix)=>{const pts=[];for(const [s,z] of prof)for(const f of fix)pts.push(f(s,z));return hull(pts)};
const westEdge=edge([[-A,B],[-A,EN+.3],[0,ZR+.3],[A,EN+.3],[A,B]],[(v,z)=>[-.05,v,z],(v,z)=>[.35,v,z]]);
const tProf=[[TW,B],[TW,ETW+.3],[TR,ZR+.3],[TE,ETE+.3],[TE,B]];
const transeptEdges=[edge(tProf,[(u,z)=>[u,TS-.05,z],(u,z)=>[u,TS+.35,z]]),edge(tProf,[(u,z)=>[u,TN+.05,z],(u,z)=>[u,TN-.35,z]])];
// Hoeklisenen met schouderstukken: 0,6 m breed, 0,2 m voor de gevel, tot 0,3 m boven de goot, op de hoeken van de
// westgevel, het dwarsschip en de oostgevel van het koor (foto's).
const pier=(u,v,du,dv,top)=>prism(rect(Math.min(u,u+du),Math.min(v,v+dv),Math.max(u,u+du),Math.max(v,v+dv)),B,top);
const piers=[
  pier(-.2,-A-.2,.8,.8,EN+.3),pier(-.2,A+.2,.8,-.8,EN+.3),
  pier(TW-.2,TS-.2,.8,.8,ETW+.3),pier(TE+.2,TS-.2,-.8,.8,ETE+.3),pier(TW-.2,TN+.2,.8,-.8,ETW+.3),pier(TE+.2,TN+.2,-.8,-.8,ETE+.3),
  pier(CE+.2,CS-.2,-.8,.8,ZR-SC*(CV-CS)+.3),pier(CE+.2,CN+.2,-.8,-.8,ZR-SC*(CN-CV)+.3),
];
// Bakgoten op klossen (foto's, circa 0,3 m uit de gevel): kraag van 45° langs elke goot.
const gutter=(P,Q,n,E)=>{const pts=[];for(const p of [P,Q])for(const [dn,z] of [[-.3,E-.95],[.3,E-.25],[.3,E+.1],[-.3,E+.1]])pts.push([p[0]+n[0]*dn,p[1]+n[1]*dn,z]);return hull(pts)};
// De goten lopen 0,3 m door in de aangrenzende muur, zodat geen eindvlak samenvalt met een gevel.
const gutters=[gutter([0,-A],[TW+.3,-A],[0,-1],EN),gutter([0,A],[TW+.3,A],[0,1],EN),
  gutter([TW,TS],[TW,-A+.3],[-1,0],ETW),gutter([TW,A-.3],[TW,TN],[-1,0],ETW),gutter([TE,TS],[TE,CS+.3],[1,0],ETE),gutter([TE,CN-.3],[TE,TN],[1,0],ETE),
  gutter([TE-.3,CS],[CE,CS],[0,-1],ZR-SC*(CV-CS)),gutter([TE-.3,CN],[CE,CN],[0,1],ZR-SC*(CN-CV))];
// Lijst op de afgeknotte oostgevel van het koor (foto van het zuidoosten): kraag van 45°, 0,25 m uit de gevel.
const vE=v=>ZR-SC*Math.abs(v-CV);const vHip=ZE;const vh=(ZR-vHip)/SC;
const choirCornice=hull([[CE,CV-vh,vHip-.4],[CE,CV+vh,vHip-.4],[CE+.25,CV-vh,vHip-.15],[CE+.25,CV+vh,vHip-.15],[CE+.25,CV-vh,vHip+.1],[CE+.25,CV+vh,vHip+.1],[CE-.1,CV-vh,vHip+.1],[CE-.1,CV+vh,vHip+.1]]);
// Portaal in de westgevel (foto van het noordwesten): omlijsting 2,2 m breed en 0,3 m diep tot NAP +4,1 met een
// getoogd fronton tot +4,6.
const portal=hull([[-.3,-1.1,B],[-.3,1.1,B],[0,-1.1,B],[0,1.1,B],[-.3,-1.1,nap(4.1)],[-.3,1.1,nap(4.1)],[0,-1.1,nap(4.1)],[0,1.1,nap(4.1)],[-.3,-.6,nap(4.5)],[-.3,.6,nap(4.5)],[0,-.6,nap(4.6)],[0,.6,nap(4.6)],[-.3,0,nap(4.6)],[0,0,nap(4.6)]]);

let solid=union([nave,transept,choir,tower,...towerBands,cornice,gableU,gableV,spire,westEdge,...transeptEdges,...piers,...gutters,choirCornice,portal]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1 in NAP. Spitse top (50°) of rechte bovenkant met
// een plafond van 45° naar binnen, zodat elke nis zonder steun print.
const niche=(c,n,w,z0,z1,depth=.35,pointed=true)=>{z0=nap(z0);z1=nap(z1);const t=[-n[1],n[0]],r=w/2,pts=[];
  for(const dd of [-.5,0,depth]){const prof=pointed?[[-r,z0],[r,z0],[r,z1-1.2*r],[0,z1],[-r,z1-1.2*r]]:[[-r,z0],[r,z0],[r,z1-Math.max(0,dd)],[-r,z1-Math.max(0,dd)]];
    for(const [s,z] of prof)pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z])}return hull(pts)};
// Ronde nis (oculus, wijzerplaat): achtkant in het gevelvlak.
const roundNiche=(c,n,d,zc,depth=.3)=>{zc=nap(zc);const t=[-n[1],n[0]],r=d/2,pts=[];for(const dd of [-.5,depth])for(let k=0;k<8;k++){const a=(22.5+45*k)*deg;pts.push([c[0]+t[0]*r*Math.cos(a)-n[0]*dd,c[1]+t[1]*r*Math.cos(a)-n[1]*dd,zc+r*Math.sin(a)])}return hull(pts)};
const W_=[-1,0],E_=[1,0],N_=[0,1],S_=[0,-1],cuts=[];
// Langsgevels van het schip (foto's van het noordwesten en zuidoosten, beide kanten gelijk): bij de toren een lunet hoog
// in de muur, dan een smal spitsboogvenster en twee rondboogvensters.
for(const n of [S_,N_]){const v=n[1]*A;cuts.push(niche([2.2,v],n,1.3,5.0,6.0),niche([4.8,v],n,.8,3.4,6.0));for(const u of [7.7,10.6])cuts.push(niche([u,v],n,1.2,3.3,6.0))}
// Kopgevels van het dwarsschip: groot rondboogvenster onder de top; smal venster in de oostmuur naast het koor.
for(const [v,n] of [[TS,S_],[TN,N_]])cuts.push(niche([TR,v],n,2.0,3.4,8.2,.4));
cuts.push(niche([TE,-3.6],E_,.5,3.6,6.6),niche([TE,4.47],E_,.5,3.6,6.6));
// Oostgevel van het koor: oculus (foto's van het noordoosten en zuidoosten).
cuts.push(roundNiche([CE,CV],E_,1.4,7.3));
// Westgevel: deur in het portaal, blinde spitsboognissen aan weerszijden, oculus boven het portaal.
cuts.push(niche([-.3,0],W_,1.2,1.4,3.7,.6,false));
for(const v of [-2.45,2.45])cuts.push(niche([0,v],W_,1.4,3.4,5.7,.3));
cuts.push(roundNiche([0,0],W_,1.2,7.5));
// Toren: wijzerplaten west, noord en zuid; twee gekoppelde spitsboogvormige galmgaten in elke zijde.
for(const [c,n] of [[[T0,0],W_],[[TU,-TH],S_],[[TU,TH],N_]])cuts.push(roundNiche(c,n,1.1,12.3,.2));
for(const [c,n] of [[[T0,0],W_],[[T1,0],E_],[[TU,-TH],S_],[[TU,TH],N_]]){const t=[-n[1],n[0]];for(const s of [-.5,.5])cuts.push(niche([c[0]+t[0]*s,c[1]+t[1]*s],n,.65,14.3,16.3,.3))}
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));
// Maaiveld: punten 0,7..0,8 m buiten de gevels langs beide langsgevels, de kopgevels van het dwarsschip, het koor en de
// westgevel (AHN-DTM 1,2..1,6).
const gp=[[-.8,-2.5],[-.8,2.5],[3,-4.7],[8,-4.7],[12,-4.7],[3,4.7],[8,4.7],[12,4.7],[16.8,-5.5],[16.8,6.2],[21.8,.5],[20.2,-4],[20.2,4.9]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Sint-Georgiuskerk Suwâld',origin:O,xAxis:axis,groundOffsetMetres:-.4,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0737100000024255'],description:'Gepleisterde kruiskerk: middeleeuws schip onder een zadeldak van 46°, dwarsschip en recht gesloten koor van 1922 met asymmetrische topgevels, afgeknotte oostgevel onder een schild, lisenen, bakgoten, rondboogvensters en oculi, portaal in de westgevel en de ingebouwde houten toren van 1889 met wijzerplaten, galmgaten, vier wimbergen en een achtkante spits; oorsprong midden op de westgevel, X-as oost langs de nok.',realWorld:{groundNapM:NAP,ridgeNapM:11.07,naveEaveNapM:+(EN+NAP).toFixed(2),naveRoofPitchDeg:46.4,transeptEavesNapM:[+(ETW+NAP).toFixed(2),+(ETE+NAP).toFixed(2)],choirEastGableNapM:+(ZE+NAP).toFixed(2),towerCorniceNapM:16.6,gableletsNapM:18.7,spireTopNapM:24.8,naveM:[13,2*A],transeptM:[TE-TW,TN-TS],towerM:[T1-T0,2*TH],built:'12e eeuw (schip), 1889 (toren), 1922 (dwarsschip en koor)',architect:'A.A. Veeninga (1922)'},sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/35684','https://dbnl.org/tekst/sten009monu06_01/sten009monu06_01_0172.php','https://commons.wikimedia.org/wiki/Category:Sint-Georgiuskerk_(Suw%C3%A2ld)','https://www.openstreetmap.org/way/277608786','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0737100000024255','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
