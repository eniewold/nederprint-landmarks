import {union,hull,prism,rect,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Sixtuskerk Sexbierum (Seisbierrum, rijksmonument 8654): eenbeukige tufstenen kerk, in 1772 bepleisterd, met een
// vijfzijdige oostsluiting (halve twaalfhoek) onder een schild van vijf vlakken, een westtoren die in 1904 een mantel van
// rode baksteen kreeg (speklagen, galmgaten, wijzerplaten, boogfries met hoekpinakels en een achtkante spits met vier
// wimbergen), een consistoriekamer aan de noordzijde onder een zadeldak met topgevel en schoorsteen en een laag
// aanbouwtje met lessenaarsdak in de hoek tussen consistorie en schip. Twee BAG-panden: kerk 0070100000319236 en toren
// 0070100000322297.
// Stelsel: u oost langs de nok van het schip (RD 5,5° vanaf oost, uit de BAG-gevels en de nok in het AHN-DSM), v noord;
// u = 0 / v = 0 op RD 161520,0 / 581386,1; z boven maaiveld NAP +2,2 m (AHN-DTM 2,2..2,5 aan de noord-, west- en
// oostkant, 2,8..3,0 aan de zuidkant).
const slug='sixtuskerk-sexbierum',B=-.6,NAP=2.2,O=[161520.0,581386.1],axis=[.995396,.095846];
const nap=z=>z-NAP;
const roofed=(poly,planes,z=40,s=null)=>{s=s??prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Dakvlak boven een gevel met uitwendige normaal n op afstand d (n·p = d), goot op hoogte E, helling s: z = E + s (d - n·p).
const face=([nx,ny],d,E,s)=>[-s*nx,-s*ny,E+s*d];
const deg=Math.PI/180,unit=a=>[Math.cos(a*deg),Math.sin(a*deg)];

// Schip: westgevel u -20,9, zuidgevel v -5,85, noordgevel v 6,0 (BAG). Dak (AHN-DSM, vlakfit over u -18..16): helling
// 1,26 per m (51,6°) aan beide kanten, nok NAP +19,35 m, goot NAP +11,89 (3D BAG 11,8..11,9).
const UW=-20.9,VS=-5.85,VN=6.0,VC=(VS+VN)/2,A=(VN-VS)/2,S=1.26,ZR=nap(19.35),E=ZR-S*A;
// Oostsluiting (luchtfoto: zes graten vanuit het eind van de nok, vijf dakvlakken): halve twaalfhoek met dezelfde apothema
// als het schip om het middelpunt u 18,2 (eind van de nok in het AHN; oostzijde op u 24,1 zoals BAG en DSM).
const UC=18.2,R=A/Math.cos(15*deg),FA=[60,30,0,-30,-60];
const corner=a=>[UC+R*Math.cos(a*deg),VC+R*Math.sin(a*deg)];
const CO=[75,45,15,-15,-45,-75].map(corner);
const FAC=FA.map(a=>{const n=unit(a);return [n,n[0]*UC+n[1]*VC+A]});
const naveFoot=[[UW,VS],...[...CO].reverse(),[UW,VN]];
const nave=roofed(naveFoot,[face([0,-1],-VS,E,S),face([0,1],VN,E,S),...FAC.map(([n,d])=>face(n,d,E,S))]);

// Consistoriekamer (BAG, AHN): u -0,92..6,53, noordgevel v 13,55, zadeldak met de nok op u 2,95 op NAP +11,35, hellingen
// 1,39 (west, goot NAP +6,0) en 1,36 (oost, goot NAP +6,5), topgevel naar het noorden met schoorsteen (DSM NAP +12,1).
const AW=-.92,AE=6.53,AN=13.55,AU=2.95,AZ=nap(11.35),SAW=1.39,SAE=1.36,EAW=AZ-SAW*(AU-AW),EAE=AZ-SAE*(AE-AU);
const annex=roofed(rect(AW,VN-1,AE,AN),[[SAW,0,AZ-SAW*AU],[-SAE,0,AZ+SAE*AU]]);
// Topgevel (foto's): opstaande rand 0,35 m boven het dak, 0,45 m dik, met schouderstukken op de hoeken; schoorsteen op de top.
const annexEdge=(()=>{const pts=[];for(const v of [AN-.45,AN])for(const [u,z] of [[AW,B],[AW,EAW+.35],[AU,AZ+.35],[AE,EAE+.35],[AE,B]])pts.push([u,v,z]);return hull(pts)})();
const annexShoulders=[prism(rect(AW-.1,AN-.6,AW+.6,AN+.1),B,EAW+.9),prism(rect(AE-.6,AN-.6,AE+.1,AN+.1),B,EAE+.9)];
const chimney=prism(rect(AU-.45,AN-1.1,AU+.45,AN-.2),AZ-1,nap(12.15));

// Aanbouwtje in de hoek tussen consistorie en schip (BAG u -3,64..-0,92, v tot 9,29): lessenaarsdak van NAP +6,15 tegen de
// consistorie naar +5,05 aan de westkant (AHN 5,2..6,3; 3D BAG 4,9..6,1).
const LW=-3.64,LN=9.29,leanTo=roofed(rect(LW,VN-.5,AW+.1,LN),[[.4,0,nap(6.15)-.4*AW]]);

// Westgevel van het schip naast de toren (foto's: bakstenen schouders met een afdekking langs het dak): rand van 0,4 m
// dik, 0,3 m boven het dak.
const gableEdge=(()=>{const pts=[],t=(ZR-E-.3)/S;for(const u of [UW,UW+.4])for(const [v,z] of [[VS,B],[VS,E+.3],[VC-A+t,ZR],[VC+A-t,ZR],[VN,E+.3],[VN,B]])pts.push([u,v,z]);return hull(pts)})();

// Toren (BAG en AHN-DSM, bovenkant): 7,0 × 7,0 m, u -27,45..-20,45, v -4,2..2,8; borstwering met boogfries tot NAP +29,2
// (DSM 29,1..29,3), fries vanaf NAP +27,2 (foto). Speklagen op NAP +5,3, +11,35, +18,3 en +23,2 (foto, schaal op de
// torenhoogte).
const TW=-27.45,TE=-20.45,TS=-4.2,TN=2.8,TU=(TW+TE)/2,TV=(TS+TN)/2,TT=nap(29.2),TF=nap(27.2);
const tower=prism(rect(TW,TS,TE,TN),B,TT);
const band=(z,o=.15)=>hull([...rect(TW-o,TS-o,TE+o,TN+o).flatMap(([u,v])=>[[u,v,z-.15],[u,v,z+.1]]),...rect(TW,TS,TE,TN).map(([u,v])=>[u,v,z-.15-o])]);
const bands=[5.3,11.35,18.3,23.2].map(z=>band(nap(z)));
const cornice=hull([...rect(TW-.25,TS-.25,TE+.25,TN+.25).flatMap(([u,v])=>[[u,v,TF],[u,v,TT]]),...rect(TW,TS,TE,TN).map(([u,v])=>[u,v,TF-.25])]);
// Hoekpinakels (foto: vierkant, circa 0,6 m boven de borstwering), als blok van 0,9 m met een piramidetop.
const pinnacles=rect(TW-.25,TS-.25,TE+.25,TN+.25).map(([u,v])=>{const su=u<TU?1:-1,sv=v<TV?1:-1,q=rect(u,v,u+su*.9,v+sv*.9);
  return hull([...q.flatMap(([a,b])=>[[a,b,TT-.1],[a,b,TT+.5]]),[u+su*.45,v+sv*.45,TT+1.0]])});
// Achtkante spits (AHN: top NAP +39,6 in één pixel, flank 4,7 per m; foto: 1,5 maal zo hoog als de fries tot de voet van
// de windvaan): apothema 2,1 m op de borstwering, top NAP +39,4; windvaan en kruis weggelaten. Wimbergen op de vier
// zijden (foto): 1,6 m breed, top 1,6 m boven de voet.
const SR=2.1/Math.cos(22.5*deg),ST=nap(39.4);
const spire=hull([...Array.from({length:8},(_,k)=>{const a=(22.5+45*k)*deg;return [TU+SR*Math.cos(a),TV+SR*Math.sin(a),TT-.1]}),[TU,TV,ST]]);
const gablets=[[1,0],[-1,0],[0,1],[0,-1]].map(([nu,nv])=>{const pts=[];
  for(const r of [1.2,2.5])for(const [t,z] of [[-.8,TT-.1],[.8,TT-.1],[.8,TT+.7],[0,TT+1.6],[-.8,TT+.7]])pts.push([TU+nu*r-nv*t,TV+nv*r+nu*t,z]);return hull(pts)});

// Bakgoten (foto's: donkere goot op klossen, circa 0,3 m uit de gevel): kraag van 47° langs elke goot.
const gutter=(P,Q,n,E,e0=.3,e1=.3)=>{const d=[Q[0]-P[0],Q[1]-P[1]],L=Math.hypot(...d),t=[d[0]/L,d[1]/L],pts=[];
  for(const [e,p] of [[-e0,P],[e1,Q]]){const b=[p[0]+t[0]*e,p[1]+t[1]*e];for(const [dn,z] of [[-.3,E-.85],[.3,E-.2],[.3,E+.1],[-.3,E+.1]])pts.push([b[0]+n[0]*dn,b[1]+n[1]*dn,z])}
  return hull(pts)};
const gutters=[gutter([UW+.4,VS],CO[5],[0,-1],E,0),gutter([UW+.4,VN],CO[0],[0,1],E,0)];
for(let k=0;k<5;k++)gutters.push(gutter(CO[k],CO[k+1],FAC[k][0],E));
gutters.push(gutter([AW,VN],[AW,AN],[-1,0],EAW,0,0),gutter([AE,VN],[AE,AN],[1,0],EAE,0,0));

let solid=union([nave,annex,annexEdge,...annexShoulders,chimney,leanTo,gableEdge,tower,...bands,cornice,...pinnacles,spire,...gablets,...gutters]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1 in NAP. Spitse top (50°) of rechte bovenkant met
// een plafond van 45° naar binnen, zodat elke nis zonder steun print.
const niche=(c,n,w,z0,z1,depth=.35,pointed=true)=>{z0=nap(z0);z1=nap(z1);const t=[-n[1],n[0]],r=w/2,pts=[];
  for(const dd of [-.3,0,depth]){const prof=pointed?[[-r,z0],[r,z0],[r,z1-1.2*r],[0,z1],[-r,z1-1.2*r]]:[[-r,z0],[r,z0],[r,z1-Math.max(0,dd)],[-r,z1-Math.max(0,dd)]];
    for(const [s,z] of prof)pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z])}return hull(pts)};
const E_=[1,0],W_=[-1,0],N_=[0,1],S_=[0,-1],cuts=[];
// Zuidgevel (foto's van zuidwest en zuidoost): van west naar oost een smal spitsboogvenster, de ingang met een spitsboogomlijsting
// en een venster erboven, en vier spitsboogvensters die naar het oosten groter worden.
cuts.push(niche([-17.8,VS],S_,.9,5.0,9.0));
cuts.push(niche([-13.3,VS],S_,1.6,2.4,6.0),niche([-13.3,VS],S_,1.3,7.0,9.3));
for(const [u,w,z0,z1] of [[-8.5,1.3,5.0,9.8],[-2.8,1.5,4.8,10.2],[4.3,2.0,5.0,10.6],[12.0,2.3,5.0,10.6]])cuts.push(niche([u,VS],S_,w,z0,z1));
// Noordgevel: twee hoge blinde nissen bij de toren, de noordingang met venster erboven, een smalle nis bij het aanbouwtje,
// en oostelijk van de consistorie twee hoge nissen.
for(const u of [-17.8,-14.0,11.0,16.3])cuts.push(niche([u,VN],N_,1.0,4.4,10.0));
cuts.push(niche([-9.0,VN],N_,1.5,1.9,5.3),niche([-9.0,VN],N_,1.5,6.2,9.6),niche([-5.6,VN],N_,.8,4.8,9.0));
// Oostsluiting: spitsboogvensters in de schuine vlakken (foto van noordoost), blinde nissen in de andere drie.
FAC.forEach(([n,d],k)=>{const c=[UC+n[0]*A,VC+n[1]*A];cuts.push(k===1||k===3?niche(c,n,1.4,4.8,10.2):niche(c,n,1.0,4.4,10.0))});
// Consistorie: noordgevel twee rondboogvensters en twee kleine vensters in de top, oost twee vensters, west een groot venster.
for(const u of [.8,4.75])cuts.push(niche([u,AN],N_,1.2,3.5,5.5));
for(const u of [1.2,4.2])cuts.push(niche([u,AN],N_,.6,7.6,8.4,.3,false));
for(const v of [9.0,11.5])cuts.push(niche([AE,v],E_,1.0,3.6,5.4));
cuts.push(niche([AW,11.5],W_,1.5,3.4,5.6));
// Aanbouwtje: deur in de westgevel.
cuts.push(niche([LW,8.0],W_,.9,2.2,4.3,.3,false));
// Toren (foto's): drie galmgaten per zijde, wijzerplaat op elke zijde, westdeur onder een spitsboog, op de westzijde een hoog
// venster en een venster eronder, op de zuid- en noordzijde twee keer een paar smalle vensters.
const tFaces=[[[TW,TV],W_,1],[[TE,TV],E_,1],[[TU,TS],S_,-1],[[TU,TN],N_,1]];
for(const [c,n] of tFaces){const t=[-n[1],n[0]];
  for(const s of [-1.3,0,1.3])cuts.push(niche([c[0]+t[0]*s,c[1]+t[1]*s],n,.8,24.1,26.35,.4));
  cuts.push(niche(c,n,1.0,20.75,21.85,.2));
  if(n===S_||n===N_)for(const z of [[16.0,17.55],[8.4,10.5]])for(const s of [-.45,.45])cuts.push(niche([c[0]+t[0]*s,c[1]+t[1]*s],n,.6,...z,.3));}
cuts.push(niche([TW,TV],W_,1.8,2.2,6.2,.45),niche([TW,TV],W_,1.0,12.2,15.8),niche([TW,TV],W_,.8,8.4,10.5));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));
// Maaiveld: punten 0,6..1 m buiten de gevels langs beide langsgevels, de sluiting, de consistorie, de toren.
const gp=[[-15,-6.7],[-5,-6.7],[5,-6.7],[14,-6.7],[25,VC],[-15,6.8],[-8,6.8],[10,6.8],[17,6.8],[AU,14.4],[-28.3,TV],[-24,TN+.8],[-24,TS-.8]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Sixtuskerk Sexbierum',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0070100000319236','NL.IMBAG.Pand.0070100000322297'],description:'Eenbeukige bepleisterde kerk onder een zadeldak van 52° met een vijfzijdige oostsluiting onder een schild, bakgoten, spitsboogvensters en blinde nissen, een bakstenen westtoren uit 1904 (speklagen, galmgaten, wijzerplaten, boogfries met hoekpinakels, achtkante spits met wimbergen), een consistoriekamer met topgevel en schoorsteen aan de noordzijde en een aanbouwtje met lessenaarsdak; oorsprong op de as van het schip, X-as oost langs de nok.',realWorld:{groundNapM:NAP,naveRidgeNapM:19.35,naveEaveNapM:+(E+NAP).toFixed(2),naveRoofPitchDeg:51.6,consistoryRidgeNapM:11.35,towerParapetNapM:29.2,spireTopNapM:39.4,naveM:[+(CO[2][0]+R*Math.cos(15*deg)-UW).toFixed(2),VN-VS],towerM:[TE-TW,TN-TS],consistoryM:[AE-AW,AN-VN],towerMantle:1904,plastered:1772},sources:['https://nl.wikipedia.org/wiki/Sixtuskerk','https://www.wikidata.org/wiki/Q1846612','https://monumentenregister.cultureelerfgoed.nl/monumenten/8654','https://commons.wikimedia.org/wiki/Category:Sixtuskerk','https://www.openstreetmap.org/way/302336344','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0070100000319236','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0070100000322297','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
