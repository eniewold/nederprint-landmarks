import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Maranathakerk in 't Loo (gemeente Oldebroek), Verlengde Looweg 25: hervormde zaalkerk van 1918 (eerste steen
// 12 april 1918) onder een zadeldak van 43 graden met de voorgevel naar de weg (oostnoordoost), daarop sinds 1995 een
// klokkenstoel met leien spits, en een ingangsportaal met een eigen zadeldakje. Aan de noordzijde een dwarsvleugel met een
// zadeldak en een schild naar het noorden, daarachter een plat gedekte tussenbouw en een lange vleugel onder een zadeldak
// met schilden (BAG 1996), die het dak van de kerk aan de westzijde deelt (Reliwiki, Commons-foto 2023, AHN, 3D BAG).
// Gebouwstelsel: u langs de nok van de kerk naar de voorgevel (31,4 graden in RD: nok in de 3D BAG 31,3, noord- en
// westmuren in de BAG 31,4), v 90 graden linksom (noordnoordwest), (u, v) = (0, 0) op de zuidwestelijke BAG-hoek van pand
// 0269100000006491, RD 192824,36, 495844,95. De oorsprong van het model ligt op (u, v) = (8, 4,5) in de kerkzaal. Alle
// hoogtes in NAP; het maaiveld rond de kerk ligt op NAP +5,0 tot 5,3 (AHN dtm_05m), het model staat op NAP +5,05.
const slug='maranathakerk-t-loo-oldebroek',deg=31.4,rad=deg*Math.PI/180,G0=5.05,B=G0-.3,U0=8,V0=4.5;
const C0=[192824.36,495844.95],ax=[Math.cos(rad),Math.sin(rad)],nx=[-ax[1],ax[0]];
const O=[+(C0[0]+U0*ax[0]+V0*nx[0]).toFixed(2),+(C0[1]+U0*ax[1]+V0*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// Dakvlak z = a u + b v + c; het prisma wordt boven elk vlak afgesneden.
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};

// Kerkzaal (BAG 6491 en 6485): zuidmuur v = 0,05, noordmuur v = 8,92, westgevel u = -2,5 (het dak loopt 2,5 m door in het
// BAG-pand van 1996), voorgevel u = 18,07. Zadeldak uit het AHN (dsm_05m, vlakfit rms 0,04): helling 0,94 (43,2 graden;
// 3D BAG 42,7), nok op v = 4,49 en NAP +13,28, goten op +9,1 (3D BAG 9,07-9,31). Topgevels aan beide kopse kanten.
const HS=.05,HN=8.92,HW=-2.5,HE=18.07,HV=4.49,HR=13.28,HK=.94;
const hallPlanes=[[0,HK,HR-HK*HV],[0,-HK,HR+HK*HV]];
const hall=trim(prism(rect(HW,HS,HE,HN),B,HR+1),hallPlanes);
const hallEave=HR-HK*(HV-HS);

// Dwarsvleugel aan de noordzijde (BAG 6491): u = 4,6 tot 10,88, v tot 17,08. Zadeldak van 45 graden (AHN-fit 1,00 en
// -1,00) met de nok op u = 7,45 en NAP +12,6 (3D BAG 12,65), lager dan de nok van de zaal; aan het noordeinde een schild van
// 56 graden tot de nok op v = 14,95 (AHN 1,4-2,0 per m, ruis door de goot).
const XW=4.6,XE=10.88,XN=17.08,XU=7.45,XR=12.6;
const cross=trim(prism(rect(XW,5,XE,XN),B,XR+1),[[1,0,XR-XU],[-1,0,XR+XU],[0,-1.5,9.4+1.5*XN]]);

// Plat gedekte tussenbouw (BAG 6485 en een strook van 6491): u = -10,07 tot 4,6 tussen de kerkzaal (v = 8,4) en de
// westvleugel (v = 20,91), met een uitloper tot v = 22,87 naast de oostkant van de westvleugel; dak op NAP +8,22 (AHN-fit,
// rms 0,08).
const FR=8.22;
const flat=prism([[-10.07,8.4],[XW,8.4],[XW,22.87],[2.52,22.87],[2.52,20.91],[-10.07,20.91]],B,FR);

// Westvleugel (BAG 6485, de oostpunt in 6491): u = -16,72 tot 2,52, v = 20,91 tot 30,46. Zadeldak van 45 graden (AHN-fit
// 0,99 en -1,00) met de nok op v = 25,77 en NAP +13,12, goten op +8,3; aan beide uiteinden een schild (AHN 1,70 west en 1,61
// oost per m), met de goot rondom op dezelfde hoogte.
const LW=-16.72,LE=2.52,LS=20.91,LN=30.46,LV=25.77,LR=13.12,LK=.99,LG=8.3;
const left=trim(prism(rect(LW,LS,LE,LN),B,LR+1),[[0,LK,LR-LK*LV],[0,-LK,LR+LK*LV],[1.7,0,LG+1.7*-LW],[-1.61,0,LG+1.61*LE]]);

// Klokkenstoel (1995) op de top van de voorgevel, uit de frontale Commons-foto van 2023 (schaal op de gevelbreedte van
// 8,87 m, 75 px per m): gemetselde voet van 1,23 m tot 0,55 m boven de nok, open klokkenstoel van 1,0 m breed en 1,8 m hoog
// (als dicht blok: galmgaten als nis lieten op 1:1000 hoekstijlen van 0,2 m over, die de export opvult), een witte lijst van 1,23 m en een vierzijdige leien spits met uitlopende voet
// tot 4,1 m boven de nok (NAP +17,35). Het AHN ziet de open stoel maar half (hoogste punt NAP +14,9).
const KU=HE-.62,KV=(HS+HN)/2,sq=(u,v,h,z)=>[[u-h,v-h,z],[u+h,v-h,z],[u+h,v+h,z],[u-h,v+h,z]];
const K0=HR+.55,K1=K0+1.77,K2=K1+.12,K3=K2+.26,K4=K3+.32,KT=17.35;
const bell=union([
  prism(rect(KU-.615,KV-.615,KU+.615,KV+.615),HR-1.2,K0),
  prism(rect(KU-.5,KV-.5,KU+.5,KV+.5),K0-.1,K1),
  hull([...sq(KU,KV,.5,K1),...sq(KU,KV,.615,K2)]),
  prism(rect(KU-.615,KV-.615,KU+.615,KV+.615),K2,K3),
  hull([...sq(KU,KV,.615,K3),...sq(KU,KV,.375,K4)]),
  hull([...sq(KU,KV,.375,K4-.01),[KU,KV,KT]])]);

// Ingangsportaal voor de voorgevel (foto 2023): 3,5 m breed in het midden van de gevel, 1,5 m diep (geschat), goot 2,4 m en
// nok 3,77 m boven het maaiveld (37 graden).
const PV=KV,PW=1.75,PD=1.5,PG=G0+2.4,PR=G0+3.77,PK=(PR-PG)/PW;
const porch=trim(prism(rect(HE-.1,PV-PW,HE+PD,PV+PW),B,PR+1),[[0,PK,PR-PK*PV],[0,-PK,PR+PK*PV]]);

// Schoorsteen op de noordmuur bij de westgevel (AHN NAP +13,2 op u = 0,1, v = 9,06; foto 2008 met kap) en een ontluchting
// op het noordvlak naast de nok (AHN NAP +14,3 op u = 6,1, v = 5,4).
const chimney=prism(rect(-.35,8.6,.55,9.5),FR-.5,13.3);
const vent=prism(rect(5.6,4.85,6.5,5.75),HR-1.5,14.2);

// Vensters, deuren en galmgaten als blinde nissen met een spitse top van 45 graden (de rondboogvensters van de foto's).
// niche: breedte langs de gevel, diepte naar binnen vanaf 0,1 m buiten de gevel; n is de buitennormaal.
const niche=(x,y,w,z0,z1,n,depth=.4)=>{const r=w/2,p=[];for(const [a,b] of [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]])for(const d of [0,depth])p.push([a,d,b]);
  const l=Math.hypot(n[0],n[1]);return hull(p).rotate([0,0,Math.atan2(n[0],-n[1])*180/Math.PI]).translate([x+n[0]/l*.1,y+n[1]/l*.1,0])};
const N=[0,1],S=[0,-1],W=[-1,0],E=[1,0],cuts=[];
// Voorgevel (frontale foto 2023): twee rondboogvensters van 1,1 m naast het portaal op v = 2,11 en 6,95, van 1,45 tot
// 3,45 m boven het maaiveld; in het portaal de open voorzijde (2,4 m breed, tot 2,3 m).
for(const v of [2.11,6.95])cuts.push(niche(HE,v,1.1,G0+1.45,G0+3.45,E));
cuts.push(niche(HE+PD,PV,2.4,G0+.05,G0+2.3,E,.45));
// Noordmuur van de zaal tussen dwarsvleugel en voorgevel: twee hoge rondboogvensters van 1,0 m (foto 2008) op u = 13 en
// 16; zuidmuur: zes vensters op dezelfde steek van 3 m (u = 1 tot 16, aangenomen; de zuidkant staat achter bomen).
for(const u of [13,16])cuts.push(niche(u,HN,1.0,G0+1.5,G0+3.6,N));
for(const u of [1,4,7,10,13,16])cuts.push(niche(u,HS,1.0,G0+1.5,G0+3.6,S));
// Dwarsvleugel oost: een venster van 1,0 m vlak naast de zaal (foto 2023).
cuts.push(niche(XE,10.4,1.0,G0+1.3,G0+3.1,E));

const solid=union([hall,cross,flat,left,bell,porch,chimney,vent]).subtract(union(cuts)).translate([-U0,-V0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,7 m buiten de gevels (modelcoördinaten): langs de zuidmuur en voor de voorgevel van de zaal, langs de
// dwarsvleugel, de noord- en westkant van de westvleugel en de zuidkant van de tussenbouw.
const gp=[[1,-.65],[8,-.65],[15,-.65],[18.77,1.5],[20.27,KV],[18.77,7.5],[14,9.62],[11.58,14],[8,17.78],[-6,31.16],[-17.42,25.7],[-10.77,14],[-13.5,20.21],[-6,7.7],[-3.2,4.5]]
  .map(([u,v])=>[+(u-U0).toFixed(2),+(v-V0).toFixed(2)]);
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:"Maranathakerk 't Loo",origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.0269100000006491','NL.IMBAG.Pand.0269100000006485'],
  description:"Maranathakerk (1918) in 't Loo, Verlengde Looweg 25: zaalkerk onder een zadeldak van 43 graden met topgevels, rondboogvensters als nissen, ingangsportaal met zadeldakje en klokkenstoel (1995) met vierzijdige spits op de voorgevel; dwarsvleugel met schild, plat gedekte tussenbouw en westvleugel met schilden (1996); X langs de nok naar de voorgevel (oostnoordoost), Y naar het noordnoordwesten, oorsprong in de kerkzaal op het maaiveld (NAP +5,05).",
  realWorld:{groundNapM:G0,hallRidgeNapM:HR,hallEavesNapM:+hallEave.toFixed(2),hallRoofPitchDeg:43.2,crossWingRidgeNapM:XR,flatRoofNapM:FR,westWingRidgeNapM:LR,westWingEavesNapM:LG,bellCoteTopNapM:KT,porchRidgeNapM:+PR.toFixed(2),hallM:[+(HE-HW).toFixed(2),+(HN-HS).toFixed(2)],complexM:[+(HE+PD-LW).toFixed(2),+(LN-HS).toFixed(2)],built:1918,bellCote:1995,westWingBagBouwjaar:1996},
  sources:["https://reliwiki.nl/index.php/'t_Loo_-_Verlengde_Looweg_21_-_Maranatha",'https://commons.wikimedia.org/wiki/File:Oldebroek_Het_Loo_Kerk_Maranatha.jpg','https://www.openstreetmap.org/way/282392083','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0269100000006491','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
