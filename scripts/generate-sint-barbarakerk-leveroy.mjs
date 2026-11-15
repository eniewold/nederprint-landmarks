import {union,hull,prism,rect,circle,ring3,writeLandmark,scale,downFaces,toStl} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Sint-Barbarakerk Leveroy (gemeente Nederweert, Dorpstraat 2): bakstenen kruiskerk van Jos Wielders, herbouwd en in 1949 in
// gebruik genomen op de fundamenten van zijn kerk uit 1923-1925 die in 1944 werd opgeblazen. Schip, dwarsschip en koor hebben
// dezelfde nok en goot, zodat de daken in de viering in vier kilgoten samenkomen; een noordbeuk onder een doorgeschoten dakvlak,
// een lage gang voor de zuidelijke dwarsarm met een aanbouw in de zuidoosthoek, een halfronde apsis onder een halve kegel, een
// sacristie met zadeldak aan de noordoostkant met een platte verbinding naar de apsis, en een vierkante toren in de zuidwesthoek
// tussen schip en dwarsarm (met de ingang) onder een tentdak met overstek en een ingesnoerde naaldspits met vier dakkapelletjes.
// Stelsel: u langs de nok van het schip van de westgevel naar de apsis (7,35° boven de RD-x-as; BAG-gevels en 3D BAG-dakvlakken),
// v haaks naar het noorden; (0, 0) op RD 187029,347 / 362383,369, het midden van de viering. z boven NAP +30,2 (AHN-DTM 30,1-30,3).
const slug='sint-barbarakerk-leveroy',G=30.2,B=-0.6,O=[187029.347,362383.369],TH=7.35*Math.PI/180;
const axis=[+Math.cos(TH).toFixed(6),+Math.sin(TH).toFixed(6)];
const nap=z=>+(z-G).toFixed(3);
const roofed=(poly,planes,z=40,z0=B)=>{let s=prism(poly,z0,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Dakvlak dat op hoogte E op de muurlijn door p (uitwendige normaal n) begint en met k per meter naar binnen stijgt.
const pl=(p,n,E,k)=>{const l=Math.hypot(...n),m=[n[0]/l,n[1]/l];return [-k*m[0],-k*m[1],E+k*(p[0]*m[0]+p[1]*m[1])]};
const at=(r,z)=>r.map(([x,y])=>[x,y,z]);
const sq=(c,h)=>rect(c[0]-h,c[1]-h,c[0]+h,c[1]+h);
const N=[0,1],S=[0,-1],E=[1,0],W=[-1,0];

// ---------- Kruis van schip, koor en dwarsschip ----------
// BAG: schip v ±6,78 van de westgevel u -18,6 tot de oostgevel van het koor u 9,53; dwarsschip u ±6,65, de kopgevels op v ±10,25
// (3D BAG-dakvlakken). AHN-DSM en 3D BAG: alle nokken NAP +44,65, goten +38,2 op de muren (44°).
const NV=6.78,TU=6.65,TV=10.25,WU=-18.6,CU=9.53,R=nap(44.65),EV=nap(38.2),K=(R-EV)/NV;
const nave=roofed(rect(WU,-NV,CU,NV),[pl([0,NV],N,EV,K),pl([0,-NV],S,EV,K)]);
const transept=roofed(rect(-TU,-TV,TU,TV),[pl([TU,0],E,EV,K),pl([-TU,0],W,EV,K)]);
// Noordbeuk u -13,06 .. 2,8 tot v 11,75 (BAG): het dakvlak van het schip loopt door met een knik op de muurlijn (AHN-DSM 0,77
// per meter), goot NAP +34,4.
const AV=11.75,AE=nap(34.4),AK=(EV-AE)/(AV-NV);
const aisleN=roofed(rect(-13.06,NV-.1,2.8,AV),[pl([0,AV],N,AE,AK)]);
// Lage gang voor de zuidelijke dwarsarm tot v -11,79 (BAG; 3D BAG: aanzet NAP +35,7 tegen de kopgevel, goot +34,4) en de aanbouw
// in de zuidoosthoek tegen de oostmuur van de dwarsarm, aflopend naar het oosten (aanzet +35,8, goot +34,3 op u 9,27).
const SV=-11.79,galleryS=roofed(rect(-6.54,SV,9.27,-TV+.1),[pl([0,SV],S,AE,(nap(35.7)-AE)/(-TV-SV))]);
const annexSE=roofed(rect(TU-.1,SV,9.27,-NV),[pl([9.27,0],E,nap(34.3),(nap(35.8)-nap(34.3))/(9.27-TU))]);
// Apsis: halve cirkel met straal 5,29 om (9,53, -0,06) (BAG), muur tot NAP +37,3, lijst op een kraag van 45°, halve kegel met
// overstek tot +42,6 (3D BAG en AHN-DSM: 0,95 per meter).
const AC=[CU,-0.06],AR=5.29,AW=nap(37.3),AN=64;
const apse=prism(circle(AC,AR,AN),B,AW);
const apseRoof=hull([...ring3(circle(AC,AR-.05,AN),AW-.35),...ring3(circle(AC,AR+.3,AN),AW),[AC[0],AC[1],AW+(AR+.3)*.95]]);
// Sacristie u 2,8 .. 9,04 tot v 19,78 (BAG) onder een zadeldak met de topgevel naar het noorden (3D BAG en AHN-DSM: goten NAP
// +34,3, nok +37,45 op u 5,92); platte verbinding naar de apsis u 9,04 .. 12,0, dak NAP +32,6.
const SAU=[2.8,9.04],SAV=19.78,SAE=nap(34.3),SAR=nap(37.45),SAK=(SAR-SAE)/((SAU[1]-SAU[0])/2);
const sacristy=roofed(rect(SAU[0],NV-.1,SAU[1],SAV),[pl([SAU[0],0],W,SAE,SAK),pl([SAU[1],0],E,SAE,SAK)]);
const link=prism(rect(SAU[1]-.1,4.0,12.0,11.74),B,nap(32.6));
// Schoorsteen op de top van de noordelijke kopgevel (foto van het noordwesten; AHN-DSM NAP +45,6).
const chimney=prism(rect(-.45,TV-1.2,.45,TV-.3),R-2,nap(45.7));

// ---------- Toren ----------
// BAG: u -13,45 .. -6,55, v -13,41 .. -6,51, in de hoek van schip en zuidelijke dwarsarm. AHN-DSM en 3D BAG: lijst NAP +52,0
// met een tentdak met 0,5 m overstek (goot +52,05) tot de voet van de naald op +54,3, naaldspits tot +60,6 (DSM-piek +60,5).
const TC=[-10.0,-9.96],TH2=3.45,TT=nap(51.6),TE=nap(52.05),TN=nap(54.3),TTOP=nap(60.6),NR=1.5;
const tower=prism(sq(TC,TH2),B,TT);
const cornice=hull([...at(sq(TC,TH2-.05),TT-.55),...at(sq(TC,TH2+.5),TE-.05),...at(sq(TC,TH2+.5),TE)]);
const tent=hull([...at(sq(TC,TH2+.5),TE-.05),...ring3(circle(TC,NR,8,Math.PI/8),TN)]);
const needle=hull([...ring3(circle(TC,NR,8,Math.PI/8),TN-.05),[TC[0],TC[1],TTOP]]);
// Hoeklisenen 1,0 m breed en 0,25 m voor de gevels, tot onder de kraag.
const lisenes=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>{const x=TC[0]+a*TH2,y=TC[1]+b*TH2;
  return prism(rect(Math.min(x-a*.75,x+a*.25),Math.min(y-b*.75,y+b*.25),Math.max(x-a*.75,x+a*.25),Math.max(y-b*.75,y+b*.25)),B,TT-.3)});
// Vier dakkapelletjes aan de voet van de naald (foto's van het zuiden en noordwesten): 0,9 m breed, front op 2,0 m van de as.
const lucarne=d=>{const t=[-d[1],d[0]],pts=[];for(const r of [.6,2.0]){const c=[TC[0]+d[0]*r,TC[1]+d[1]*r];
  for(const s of [-.45,.45])pts.push([c[0]+t[0]*s,c[1]+t[1]*s,nap(53.3)],[c[0]+t[0]*s,c[1]+t[1]*s,nap(54.5)]);pts.push([c[0],c[1],nap(55.0)])}return hull(pts)};
const lucarnes=[E,W,N,S].map(lucarne);

// Lisenen op de hoeken van de kopgevels: 0,9 m breed, 0,3 m uit de muur, bovenkant onder 45° tot ztop.
const pier=(c,n,ztop,w=.9,d=.3)=>{const t=[-n[1],n[0]],pts=[];for(const s of [-w/2,w/2]){const b=[c[0]+t[0]*s,c[1]+t[1]*s];
  pts.push([b[0]-n[0]*.1,b[1]-n[1]*.1,B],[b[0]+n[0]*d,b[1]+n[1]*d,B],[b[0]+n[0]*d,b[1]+n[1]*d,ztop-d],[b[0]-n[0]*.1,b[1]-n[1]*.1,ztop])}return hull(pts)};
const piers=[pier([WU,NV-.45],W,EV),pier([WU,-NV+.45],W,EV),pier([-TU+.45,TV],N,EV),pier([TU-.45,TV],N,EV),pier([-TU+.45,-TV],S,EV),pier([TU-.45,-TV],S,EV)];

let solid=union([nave,transept,aisleN,galleryS,annexSE,apse,apseRoof,sacristy,link,chimney,tower,cornice,tent,needle,...lisenes,...lucarnes,...piers]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1; rondboog of recht, met een plafond dat onder 45° de
// muur in loopt zodat de nis zonder steun print.
const opening=(c,n,w,z0,z1,{depth=.35,out=.1,arch='round'}={})=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  const prof=arch==='round'?[[-r,z0,0],[r,z0,0],...Array.from({length:9},(_,k)=>{const a=Math.PI*k/8;return [r*Math.cos(a),z1-r+r*Math.sin(a),1]})]:[[-r,z0,0],[r,z0,0],[r,z1,1],[-r,z1,1]];
  for(const [dd,dz] of [[-out,out],[depth,-depth]])for(const [s,z,up] of prof)pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,up?z+dz:z]);return hull(pts)};
const cuts=[];
// Westgevel: drie rondboogvensters (het middelste hoger) in de topgevel en drie kleine vensters eronder (foto van het noordwesten).
cuts.push(opening([WU,0],W,1.5,nap(34.4),nap(41.6)),opening([WU,-1.7],W,.9,nap(34.4),nap(40.0)),opening([WU,1.7],W,.9,nap(34.4),nap(40.0)));
for(const v of [-1.5,0,1.5])cuts.push(opening([WU,v],W,.7,nap(31.3),nap(33.0)));
// Zuidelijke kopgevel boven de gang: drie rondboogvensters (foto's van het zuiden en zuidoosten); noordelijke kopgevel: twee.
cuts.push(opening([0,-TV],S,1.5,nap(36.2),nap(42.3)),opening([-1.7,-TV],S,.9,nap(36.2),nap(40.8)),opening([1.7,-TV],S,.9,nap(36.2),nap(40.8)));
cuts.push(opening([-.85,TV],N,.9,nap(36.4),nap(41.6)),opening([.85,TV],N,.9,nap(36.4),nap(41.6)));
// Westelijke travee van het schip: een hoog venster in de noord- en de zuidmuur.
cuts.push(opening([-15.8,NV],N,1.2,nap(33.5),nap(37.3)),opening([-16.0,-NV],S,1.2,nap(33.5),nap(37.3)));
// Noordbeuk en zuidgang: rijen kleine rondboogvensters.
for(const u of [-12.0,-10.2,-8.4,-4.6,-2.8,-1.0,.8])cuts.push(opening([u,AV],N,.7,nap(31.6),nap(33.5)));
for(const u of [-5.0,-3.0,-1.0,1.0,3.0,5.0])cuts.push(opening([u,SV],S,.7,nap(31.6),nap(33.5)));
// Aanbouw in de zuidoosthoek: een rondboogvenster in de oostmuur en de zuidmuur.
cuts.push(opening([9.27,-9.3],E,.9,nap(31.7),nap(33.6)),opening([8.0,SV],S,.7,nap(31.6),nap(33.5)));
// Apsis: vijf kleine rechthoekige vensters vlak boven het maaiveld (foto van het zuidoosten).
for(const a of [-60,-30,0,30,60]){const r=a*Math.PI/180,n=[Math.cos(r),Math.sin(r)];cuts.push(opening([AC[0]+n[0]*AR,AC[1]+n[1]*AR],n,.8,nap(30.7),nap(31.7),{arch:'flat',depth:.35}))}
// Toren: drie rondboogige galmgaten in elke gevel, een klein venster halverwege (niet aan de kant van het schip) en de ingang met
// rondboog in de zuidgevel.
for(const [n,c] of [[S,[TC[0],TC[1]-TH2]],[N,[TC[0],TC[1]+TH2]],[W,[TC[0]-TH2,TC[1]]],[E,[TC[0]+TH2,TC[1]]]]){const t=[-n[1],n[0]];
  for(const s of [-1.15,0,1.15])cuts.push(opening([c[0]+t[0]*s,c[1]+t[1]*s],n,.65,nap(48.3),nap(50.6),{depth:.4}));
  if(n!==N)cuts.push(opening(c,n,.6,nap(41.0),nap(42.6),{depth:.3}))}
cuts.push(opening([TC[0],TC[1]-TH2],S,1.7,0,nap(33.9),{depth:.45}),opening([TC[0]-TH2,TC[1]],W,.6,nap(35.0),nap(36.6),{depth:.3}));
// Sacristie: deur en twee vensters in de westmuur, twee vensters in de noordgevel en drie in de oostmuur.
cuts.push(opening([SAU[0],15.6],W,1.2,0,nap(32.7),{depth:.4}),opening([SAU[0],13.2],W,.8,nap(31.6),nap(33.4)),opening([SAU[0],18.0],W,.8,nap(31.6),nap(33.4)));
for(const u of [4.6,7.2])cuts.push(opening([u,SAV],N,.8,nap(31.6),nap(33.4)));
for(const v of [13.6,15.8,18.0])cuts.push(opening([SAU[1],v],E,.8,nap(31.6),nap(33.4)));
solid=solid.subtract(union(cuts));
solid=union(solid.decompose().filter(c=>c.volume()>.05));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));

// Maaiveld: punten 0,6 tot 1 m buiten de westgevel, beide langsgevels, de kopgevels, de toren, de apsis en de sacristie
// (AHN-DTM NAP +30,1 tot +30,3). groundOffsetMetres -0,55: met -0,3 lag het PDOK-maaiveld binnen de muren in de export op een
// punt 0,04 m onder de voet (mediaan 0,46).
const gp=[[-19.4,0],[-19.4,-4.5],[-16.0,7.6],[-8.0,12.6],[0,12.6],[5.9,20.6],[12.8,8.0],[15.6,-0.06],[10.1,-9.0],[0,-12.6],[-10.0,-14.2],[-14.3,-10.0]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Sint-Barbarakerk Leveroy',origin:O,xAxis:axis,groundOffsetMetres:-.55,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0946100000201163'],description:'Rooms-katholieke Sint-Barbarakerk in Leveroy (Nederweert): bakstenen kruiskerk van Jos Wielders (1949, op de fundamenten van zijn kerk uit 1923-1925) met gelijke nokken voor schip, dwarsschip en koor, noordbeuk onder een doorgeschoten dakvlak, lage gang en hoekaanbouw aan de zuidkant, halfronde apsis onder een halve kegel, sacristie met zadeldak, en een vierkante toren met ingang onder een tentdak met overstek en een ingesnoerde achtkante naaldspits met dakkapelletjes; oorsprong in het midden van de viering, X-as langs de nok van west naar oost.',realWorld:{groundNapM:G,ridgeNapM:44.65,eaveNapM:38.2,naveWidthM:13.56,transeptM:[13.3,20.5],lengthM:32.8,aisleEaveNapM:34.4,apseRadiusM:AR,apseEaveNapM:37.3,sacristyRidgeNapM:37.45,towerM:[6.9,6.9],towerCorniceNapM:52.0,needleBaseNapM:54.3,spireTopNapM:60.6,built:'1923-1925 (Jos Wielders), opgeblazen 1944, herbouwd en in gebruik 1949 (Jos Wielders)'},sources:['https://nl.wikipedia.org/wiki/Sint-Barbarakerk_(Leveroy)','https://commons.wikimedia.org/wiki/Category:Barbarakerk_(Leveroy)','https://www.openstreetmap.org/way/278435740','https://www.wikidata.org/wiki/Q24258348','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0946100000201163','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug);
// De los te printen STL krijgt een vlakke onderkant op het maaiveld.
await writeFile(path.join(dir,`${slug}-1-${scale}.stl`),toStl(solid.trimByPlane([0,0,1],0),`NederPrint Sint-Barbarakerk Leveroy 1:${scale} mm Z-up`).buffer);
const input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
