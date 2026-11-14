import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Sint-Hubertuskerk in Alem (gemeente Maasdriel), Sint Odradastraat 7: eenbeukige neogotische kruiskerk van A. van Veggel
// (1872-1875, gemeentelijk monument, sinds 2017 'Het Alems Kerkje'). Schip onder een zadeldak van 51 graden, korte
// dwarsarmen met topgevels (64 graden), een smaller koor met driezijdige sluiting (63 graden, apsis 70-72 graden), een
// sacristie met zadeldak en een lessenaarsaanbouw aan de zuidoostkant, en een westtoren met vier wimbergen en een achtzijdige
// naaldspits (Reliwiki, Commons-foto's 2010-2018, RCE-foto van de noordgevel, AHN, 3D BAG).
// Gebouwstelsel: u langs de nok naar het koor (5,0 graden in RD: vlakfit van de schipdaken in het AHN, rms 0,06, en de 3D
// BAG 5,3; de BAG-muren staan op 3,9), v 90 graden linksom (noord), (u, v) = (0, 0) op de zuidwestelijke BAG-hoek van het
// schip, RD 151693,16, 422207,52. De oorsprong van het model ligt op (u, v) = (12, 5,8) in het schip. Alle hoogtes in NAP;
// het maaiveld rond de kerk ligt op NAP +8,0 tot 8,3 (AHN dtm_05m), het model staat op NAP +8,2.
const slug='hubertuskerk-alem',deg=5.0,rad=deg*Math.PI/180,G0=8.2,B=G0-.3,U0=12,V0=5.8;
const C0=[151693.16,422207.52],ax=[Math.cos(rad),Math.sin(rad)],nx=[-ax[1],ax[0]];
const O=[+(C0[0]+U0*ax[0]+V0*nx[0]).toFixed(2),+(C0[1]+U0*ax[1]+V0*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// Dakvlak z = a u + b v + c; het prisma wordt boven elk vlak afgesneden.
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Dakvlak dat op de lijn door p0 de hoogte z0 heeft en met helling k stijgt tegen de buitennormaal n in.
const edgePlane=(p0,n,k,z0)=>{const l=Math.hypot(n[0],n[1]),a=n[0]/l,b=n[1]/l;return [-k*a,-k*b,z0+k*(a*p0[0]+b*p0[1])]};
const pyramid=(u0,v0,u1,v1,z0,z1)=>hull([[u0,v0,z0],[u1,v0,z0],[u1,v1,z0],[u0,v1,z0],[(u0+u1)/2,(v0+v1)/2,z1]]);

// Schip (BAG): westgevel u = -0,45, tot de dwarsarmen op u = 14,4; zuidmuur v = -0,06, noordmuur v = 11,66 (de BAG-muren
// staan 1,1 graden scheef op de nok). Zadeldak uit het AHN: helling 1,25 (51,3 graden; 3D BAG 51,2), nok op v = 5,8 en
// NAP +27,49, goten op +20,2.
const NW=-.45,NE=14.4,NS=-.06,NN=11.66,RV=5.8,RZ=27.49,NK=1.25;
const nave=trim(prism(rect(NW,NS,NE+.5,NN),B,RZ+1),[[0,NK,RZ-NK*RV],[0,-NK,RZ+NK*RV]]);
const naveEave=RZ-NK*(RV-NS);

// Dwarsarmen (BAG): u = 14,35 tot 20,45, zuidgevel v = -0,95, noordgevel v = 12,05; samen één dwarsdak met de nok langs v
// op u = 17,4 en NAP +27,68, helling 2,03 (63,8 graden; AHN-fit 1,94-2,14), goten op +21,5; topgevels aan beide kanten.
const TW=14.35,TE=20.45,TS=-.95,TN=12.05,TU=(TW+TE)/2,TZ=27.68,TK=2.03;
const transept=trim(prism(rect(TW,TS,TE,TN),B,TZ+1),[[TK,0,TZ-TK*TU],[-TK,0,TZ+TK*TU]]);
const transEave=TZ-TK*(TU-TW);

// Koor (BAG): v = 2,1 tot 9,5 (smaller dan het schip), tot u = 26,75 en een driezijdige sluiting met de oostzijde op
// u = 28,8 (v = 4,3 tot 7,3). Zadeldak van 63,4 graden (helling 2,0; AHN-fit noordvlak 2,03) met de nok op de hoogte van het
// schip, goten op +20,05; de sluiting met drie schilden van 70 tot 72 graden (3D BAG 69,3-72,2; AHN-lengteprofiel ~3 per m).
const CW=20.3,CS=2.1,CN=9.5,CE=26.75,AE=28.8,AS=4.3,AN=7.3,CK=2.0,CZ=27.45,cEave=CZ-CK*(RV-CS);
const choirPoly=[[CW,CS],[CE,CS],[AE,AS],[AE,AN],[CE,CN],[CW,CN]];
const choir=trim(prism(choirPoly,B,CZ+1),[[0,CK,CZ-CK*RV],[0,-CK,CZ+CK*RV],
  edgePlane([AE,AS],[1,0],3.0,cEave),edgePlane([CE,CS],[AS-CS,-(AE-CE)],2.8,cEave),edgePlane([CE,CN],[CN-AN,AE-CE],2.8,cEave)]);

// Sacristie aan de zuidkant van het koor (BAG): u = 20,45 tot 26,76, zuidmuur v = -1,92. Zadeldak langs u met de nok op
// v = 0,05 en NAP +13,6, helling 0,8 (38,7 graden; 3D BAG 35,8 en 39,9), goten op +12,0; topgevels aan beide kopse kanten.
// Ten oosten een lessenaarsaanbouw (u tot 28,4, v = -1,19 tot 1,13) met het dak van NAP +11,8 aflopend naar +10,6.
const SW=20.45,SE=26.76,SS=-1.92,SV=.05,SZ=13.6,SK=.8;
const sacristy=trim(prism(rect(SW,SS,SE,CS+.3),B,SZ+1),[[0,SK,SZ-SK*SV],[0,-SK,SZ+SK*SV]]);
const annex=trim(prism(rect(SE-.1,-1.19,28.4,1.13),B,12),[[.73,0,11.8+.73*SE]]);

// Westtoren. Onderbouw (BAG): voorgevel u = -2,6, zijkanten v = 2,5 en 8,5, tot NAP +20,5, met hoekpijlers aan de voorkant
// (zuid u = -4,0 tot -2,6, v = 2,3 tot 3,55; noord u = -3,6 tot -2,6, v = 7,75 tot 8,95) en pinakels tot +23,5 (AHN 22-25).
// Toren tot de versnijding op +28,0: u = -2,45 tot 0,85, v = 3,75 tot 7,95 (rand van de AHN-punten boven de nok; de toren is
// in het AHN breder dan diep). Klokkenverdieping 0,15 m ingesprongen tot de goot van de wimbergen op +31,6 (AHN 30,5-32,8),
// vier wimbergen tot +36,0, achtzijdige naaldspits van +33,0 tot +44,5 (AHN-maximum 43,6 op 0,45 m van de top; het kruis
// is weggelaten).
const TF=-2.6,TC=[-.8,5.85];
const towerBase=union([prism(rect(TF,2.5,-.3,8.5),B,20.5),prism(rect(-4.0,2.3,TF+.1,3.55),B,19.8),prism(rect(-3.6,7.75,TF+.1,8.95),B,19.8),
  pyramid(-4.0,2.3,TF,3.55,19.79,23.5),pyramid(-3.6,7.75,TF,8.95,19.79,23.5)]);
const L0=[-2.45,3.75,.85,7.95],L1=[-2.3,3.9,.7,7.8],ZS=28.0,ZG=31.6,ZW=36.0,ZT=44.5;
const sq=(r,z)=>[[r[0],r[1],z],[r[2],r[1],z],[r[2],r[3],z],[r[0],r[3],z]];
const kA=(ZW-ZG)/((L1[3]-L1[1])/2),kB=(ZW-ZG)/((L1[2]-L1[0])/2);
const belfry=prism(rect(L1[0],L1[1],L1[2],L1[3]),ZS,ZW+.5);
const tower=union([prism(rect(L0[0],L0[1],L0[2],L0[3]),B,ZS),hull([...sq(L0,ZS-.01),...sq(L1,ZS+.15)]),
  trim(belfry,[[0,kA,ZW-kA*TC[1]],[0,-kA,ZW+kA*TC[1]]]),trim(belfry,[[kB,0,ZW-kB*TC[0]],[-kB,0,ZW+kB*TC[0]]]),
  hull([...Array.from({length:8},(_,i)=>{const a=Math.PI/8+i*Math.PI/4;return [TC[0]+1.5*Math.cos(a),TC[1]+1.5*Math.sin(a),33.0]}),[TC[0],TC[1],ZT]])]);

// Hoekpijlers met pinakels: schip-westgevel (BAG, 1 m) tot +17,0 en pinakel tot +19,0 (AHN 18,3); dwarsarmen op de vier
// buitenhoeken (BAG 0,8-0,9 m) tot +21,0 en pinakel tot +24,0 (RCE-foto noordgevel: pinakels op de gevelschouders).
const corners=union([
  prism(rect(-1.0,-.65,0,.29),B,17),pyramid(-1.0,-.65,0,.29,16.99,19),prism(rect(-1.0,10.75,0,11.88),B,17),pyramid(-1.0,10.75,0,11.88,16.99,19),
  ...[[13.55,-1.6,14.45,-.6],[20.45,-1.6,21.3,-.6],[13.55,11.6,14.45,12.6],[20.45,11.0,21.35,12.55]].flatMap(([a,b,c,d])=>[prism(rect(a,b,c,d),B,21),pyramid(a,b,c,d,20.99,24)])]);

// Lisenen tussen de traveeën (RCE-foto noordgevel): 0,7 m breed, 0,35 m diep, tot 1,5 m onder de goot met een schuine kop
// van 45 graden. Schip in vier traveeën van 3,7 m, koor in twee, en op de hoeken van de sluiting.
const lis=(u,v,n,w=.7,d=.35,zt=naveEave-1.5)=>{const l=Math.hypot(n[0],n[1]),a=[n[0]/l,n[1]/l],t=[-a[1],a[0]],p=[];
  for(const s of [-w/2,w/2])for(const [o,z] of [[-.05,B],[d,B],[d,zt],[-.05,zt+d+.05]])p.push([u+t[0]*s+a[0]*o,v+t[1]*s+a[1]*o,z]);return hull(p)};
const N=[0,1],S=[0,-1],W=[-1,0],E=[1,0],bays=[3.25,6.95,10.65];
const strips=union([...bays.flatMap(u=>[lis(u,NN,N),lis(u,NS,S)]),lis(23.6,CN,N,.7,.35,cEave-1.5),
  lis(CE+.2,CN-.2,[1,1],.7,.35,cEave-1.5),lis(AE,AS+.1,[1,-.4],.6,.35,cEave-1.5),lis(AE,AN-.1,[1,.4],.6,.35,cEave-1.5)]);

// Vensters, portaal en galmgaten als blinde nissen met een spitse top van 45 graden (de spitsboogvensters van de foto's).
// niche: breedte langs de gevel, diepte naar binnen vanaf 0,1 m buiten de gevel; n is de buitennormaal.
const niche=(x,y,w,z0,z1,n,depth=.4)=>{const r=w/2,p=[];for(const [a,b] of [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]])for(const d of [0,depth])p.push([a,d,b]);
  const l=Math.hypot(n[0],n[1]);return hull(p).rotate([0,0,Math.atan2(n[0],-n[1])*180/Math.PI]).translate([x+n[0]/l*.1,y+n[1]/l*.1,0])};
const diamond=(x,y,r,z,n,depth=.4)=>{const p=[];for(const [a,b] of [[-r,0],[0,-r],[r,0],[0,r]])for(const d of [0,depth])p.push([a,d,z+b]);
  const l=Math.hypot(n[0],n[1]);return hull(p).rotate([0,0,Math.atan2(n[0],-n[1])*180/Math.PI]).translate([x+n[0]/l*.1,y+n[1]/l*.1,0])};
const cuts=[];
// Schip: per travee een spitsboogvenster van 1,3 m, van 4 tot 10 m boven het maaiveld, aan beide langsgevels.
for(const u of [1.4,5.1,8.8,12.5])cuts.push(niche(u,NN,1.3,G0+4,G0+10,N),niche(u,NS,1.3,G0+4,G0+10,S));
// Dwarsarmen: groot maaswerkvenster van 2,6 m (3,9 tot 10,4 m boven het maaiveld) en een oculus (als ruit) in de topgevel.
for(const [v,n] of [[TN,N],[TS,S]])cuts.push(niche(TU,v,2.6,G0+3.9,G0+10.4,n),diamond(TU,v,.6,23.2,n));
// Koor: twee vensters aan de noordzijde, twee boven de sacristie aan de zuidzijde, één in elk schuin vlak van de sluiting.
for(const u of [22.0,25.2])cuts.push(niche(u,CN,1.2,G0+4,G0+10,N),niche(u,CS,1.2,14.2,G0+10,S));
cuts.push(niche((CE+AE)/2,(CS+AS)/2,1.1,G0+4,G0+9.6,[AS-CS,-(AE-CE)]),niche((CE+AE)/2,(CN+AN)/2,1.1,G0+4,G0+9.6,[CN-AN,AE-CE]),niche(AE,RV,1.1,G0+4,G0+9.6,E));
// Sacristie: twee vensters in de zuidmuur.
for(const u of [22.4,24.9])cuts.push(niche(u,SS,1.0,G0+1.2,G0+3.2,S));
// Toren: portaal en venster in de voorgevel, een spitsboogvenster boven de onderbouw op drie zijden, galmgaten op vier zijden.
cuts.push(niche(TF,TC[1],1.8,G0+.05,G0+4.2,W,.6),niche(TF,TC[1],1.4,G0+6,G0+10.5,W));
cuts.push(niche(L0[0],TC[1],1.0,21.6,26.6,W),niche(-1.5,L0[3],.9,21.6,26.6,N),niche(-1.5,L0[1],.9,21.6,26.6,S));
cuts.push(niche(L1[0],TC[1],1.1,28.7,31.4,W,.35),niche(L1[2],TC[1],1.1,28.7,31.4,E,.35),niche(TC[0],L1[3],1.1,28.7,31.4,N,.35),niche(TC[0],L1[1],1.1,28.7,31.4,S,.35));

const solid=union([nave,transept,choir,sacristy,annex,towerBase,tower,corners,strips]).subtract(union(cuts)).translate([-U0,-V0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,7-0,9 m buiten de gevels (modelcoördinaten): langs beide langsgevels van schip en koor, voor de
// dwarsarmen, de sacristie, de aanbouw, de koorsluiting en de toren.
const gp=[[2,-.9],[8.8,-1.0],[17.4,-1.8],[23.5,-2.75],[29.1,0],[29.6,RV],[24,10.3],[17.4,12.9],[9,12.45],[2,12.45],[-4.8,TC[1]],[-1.7,-.9]]
  .map(([u,v])=>[+(u-U0).toFixed(2),+(v-V0).toFixed(2)]);
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Sint-Hubertuskerk Alem',origin:O,xAxis:axis,groundOffsetMetres:-.36,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.0263100000014781'],
  description:'Sint-Hubertuskerk (1872-1875, A. van Veggel) in Alem, Sint Odradastraat 7: eenbeukige neogotische kruiskerk met zadeldak van 51 graden, dwarsarmen met topgevels, maaswerkvenster en pinakels, smaller koor met driezijdige sluiting, sacristie met aanbouw, lisenen en spitsboogvensters als nissen, en een westtoren met vier wimbergen en een achtzijdige naaldspits; X langs de nok naar het koor (oost), Y naar het noorden, oorsprong in het schip op het maaiveld (NAP +8,2).',
  realWorld:{groundNapM:G0,naveRidgeNapM:RZ,naveEavesNapM:+naveEave.toFixed(2),naveRoofPitchDeg:51.3,transeptRidgeNapM:TZ,transeptEavesNapM:+transEave.toFixed(2),choirRidgeNapM:CZ,choirEavesNapM:+cEave.toFixed(2),sacristyRidgeNapM:SZ,towerSetOffNapM:ZS,belfryEavesNapM:ZG,towerGablesNapM:ZW,spireTopNapM:ZT,churchM:[+(AE-TF).toFixed(2),+(TN-TS).toFixed(2)],built:'1872-1875',architect:'A. van Veggel'},
  sources:['https://reliwiki.nl/index.php/Alem,_Sint_Odradastraat_7_-_Hubertus','https://commons.wikimedia.org/wiki/Category:Sint-Hubertuskerk_(Alem)','https://commons.wikimedia.org/wiki/File:Exterieur_-_Alem_-_20005534_-_RCE.jpg','https://www.openstreetmap.org/way/272026648','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0263100000014781','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
