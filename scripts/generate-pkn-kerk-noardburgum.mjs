import {union,hull,prism,rect,ring3,dome,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Protestantse kerk (voorheen hervormd) van Noardburgum, Rijksstraatweg 15, rijksmonument 512526: een zaalkerk van vier
// traveeën uit 1850-1851 in bruine baksteen onder een schilddak van zwarte Friese golfpannen, met hoekpilasters, een
// gepleisterde fries en een kroonlijst, vier grote spitsboogvensters tussen pilasters in elke zijgevel, een omlijste
// rondboogingang tussen twee kleine spitsboogvensters in de voorgevel en een blinde achtergevel. Op het voorste eind van
// de nok staat een houten klokkentorentje op een vierkant grondplan met wijzerplaten, spitsboogvormige galmgaten en
// een koepeltje met een windvaan. BAG-pand 0737100000025605 omvat ook de lage aanbouwen aan de westkant: een plat
// verbindingsdeel (na 2017 in de plaats van een laag schilddakgebouw), een zaal met schilddak en een plat blok erachter,
// en een kleine aanbouw met lessenaarsdak tegen de achtergevel.
// Gebouwstelsel: u langs de voorgevel naar het oosten (11,42 graden in RD, de zuid- en oostgevel van het BAG-pand),
// v langs de as naar het noorden, (u, v) = (0, 0) op de zuidwesthoek van de kerk RD 195954,35, 581801,576. De oorsprong
// ligt midden in de kerk op NAP +1,75: het maaiveld rond de kerk (AHN dtm_05m: oost 1,72-1,76, voor 1,9-2,1, west
// 1,78-1,86, achter 1,55-1,72).
const slug='pkn-kerk-noardburgum',B=-.3,deg=11.42,rad=deg*Math.PI/180;
const SW=[195954.35,581801.576],W=10.16,L=18.52,UM=W/2,VM=L/2;
const axis=[+Math.cos(rad).toFixed(5),+Math.sin(rad).toFixed(5)];
const O=[+(SW[0]+UM*Math.cos(rad)-VM*Math.sin(rad)).toFixed(2),+(SW[1]+UM*Math.sin(rad)+VM*Math.cos(rad)).toFixed(2)];
const G0=1.75,nap=z=>z-G0;
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Kerk: 10,16 × 18,52 m uit de BAG-contour. Gevels tot NAP +8,3, daarop een kroonlijst van 0,35 m overstek tot NAP +8,55
// op een kraag van 45 graden (foto's: de lijst loopt rondom op dezelfde hoogte).
const plan=rect(0,0,W,L),OV=.35,outPlan=rect(-OV,-OV,W+OV,L+OV),GB=nap(8.3),GT=nap(8.55);
const walls=prism(plan,B,GB);
const cornice=union([hull([...ring3(plan,GB-.35),...ring3(outPlan,GB)]),prism(outPlan,GB,GT)]);
// Schilddak als vier planvergelijkingen uit de 3D BAG (LoD2.2), bevestigd in AHN dsm_05m: langsdaken met helling 0,77
// (37,6 graden; 3D BAG 0,771 en 0,775) tot de nok op NAP +12,75 (DSM 12,4-12,8, 3D BAG 12,78) op de as, de nok van
// v = 3,73 tot 13,70 (3D BAG), dus een voorschild met helling 1,04 en een achterschild met 0,82 vanaf de dakvoet op de
// kroonlijst (3D BAG 0,96 en 0,89 met een iets hogere voet; DSM voor 11,4 op v = 2, achter 10,8 op v = 16).
const EAVE=GT,RIDGE=nap(12.75),sS=(RIDGE-EAVE)/(UM+OV),sF=(RIDGE-EAVE)/(3.73+OV),sR=(RIDGE-EAVE)/(L+OV-13.70);
const roof=trim(prism(outPlan,GT-.01,RIDGE+1),[[sS,0,EAVE+sS*OV],[-sS,0,EAVE+sS*(W+OV)],[0,sF,EAVE+sF*OV],[0,-sR,EAVE+sR*(L+OV)]]);
// Pilasters van 0,7 m breed en 0,3 m diep: op de vier hoeken en tussen de vensters van de zijgevels (foto's van het
// zuidoosten), tot onder de kraag.
const PW=.7,PD=.3,pil=[];
for(const k of [1,2,3]){const v=L*k/4;pil.push(prism(rect(-PD,v-PW/2,0,v+PW/2),B,GB),prism(rect(W,v-PW/2,W+PD,v+PW/2),B,GB))}
for(const [u0,v0,u1,v1] of [[-PD,-PD,PW-PD,0],[W-PW+PD,-PD,W+PD,0],[-PD,L,PW-PD,L+PD],[W-PW+PD,L,W+PD,L+PD],[-PD,-PD,0,PW-PD],[W,-PD,W+PD,PW-PD],[-PD,L-PW+PD,0,L+PD],[W,L-PW+PD,W+PD,L+PD]])pil.push(prism(rect(u0,v0,u1,v1),B,GB));
// Ingang in het midden van de voorgevel (frontale foto 2015): een witte omlijsting van 3,0 m breed, 0,3 m voor de gevel,
// tot NAP +6,05 met een schuine bovenkant terug naar de gevel; daarin de dubbele deur met rondboogvormig bovenlicht.
const portal=hull([...ring3(rect(UM-1.5,-.3,UM+1.5,.05),B),[UM-1.5,-.3,nap(6.05)],[UM+1.5,-.3,nap(6.05)],[UM-1.5,.05,nap(6.4)],[UM+1.5,.05,nap(6.4)]]);
// Vensters en deuren als blinde nissen met een top van 45 graden (spits- en rondbogen benaderd). niche: breedte langs de
// gevel, diepte naar binnen vanaf 0,1 m buiten de gevel.
const niche=(x,y,w,z0,z1,n,depth=.4)=>{const r=w/2,p=[];for(const [a,b] of [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]])for(const d of [0,depth])p.push([a,d,b]);
  return hull(p).rotate([0,0,Math.atan2(n[0],-n[1])*180/Math.PI]).translate([x+n[0]*.1,y+n[1]*.1,0])};
const S_=[0,-1],N_=[0,1],W_=[-1,0],E_=[1,0],cuts=[];
// Zijgevels: vier spitsboogvensters van 1,3 m per travee, NAP +3,95 tot 7,45 (foto's van het zuidoosten: van een derde
// tot vijf zesde van de gevelhoogte). Aan de westkant vallen de onderste delen van de twee achterste vensters achter
// het platte verbindingsdeel.
for(let k=0;k<4;k++){const v=L*(k+.5)/4;cuts.push(niche(W,v,1.3,nap(3.95),nap(7.45),E_),niche(0,v,1.3,nap(3.95),nap(7.45),W_))}
// Voorgevel: twee kleine spitsboogvensters van 1,2 m op 2,65 m naast de as, NAP +4,05 tot 5,3, en de deur van 1,6 m
// tot NAP +5,25 in de omlijsting.
cuts.push(niche(UM-2.65,0,1.2,nap(4.05),nap(5.3),S_),niche(UM+2.65,0,1.2,nap(4.05),nap(5.3),S_),niche(UM,-.3,1.6,0,nap(5.25),S_,.6));
// Klokkentorentje (foto's 2010-2022, AHN, 3D BAG): een houten onderbouw van 1,8 m in het vierkant op het voorste eind van
// de nok (3D BAG u = 4,2-6,35, v = 2,6-5,0 met de lijst), boven het dak een klokverdieping met wijzerplaten en een
// galmverdieping met een spitsboogvormig galmgat per zijde tot een kroonlijst van 2,3 m op NAP +16,55-17,05 met een kraag
// van 45 graden, en daarop een loden koepeltje tot NAP +17,65 (3D BAG 17,65, DSM 17,1-18,1). De verhoudingen komen uit
// een frontale foto van de voorgevel.
const TU=UM,TV=3.8,TH=.9,TC=1.15,CB=nap(16.55),CT=nap(17.05);
const sq=(h,z)=>ring3(rect(TU-h,TV-h,TU+h,TV+h),z);
const turret=union([
  prism(rect(TU-TH,TV-TH,TU+TH,TV+TH),nap(11.0),CB),
  hull([...sq(TH,CB-.25),...sq(TC,CB)]),prism(rect(TU-TC,TV-TC,TU+TC,TV+TC),CB,CT),
  dome([TU,TV],[[.98,CT-.02],[.95,CT+.2],[.8,CT+.4],[.5,CT+.55],[.2,CT+.6]],16),
]);
const tcuts=[];for(const [x,y,n] of [[TU-TH,TV,W_],[TU+TH,TV,E_],[TU,TV-TH,S_],[TU,TV+TH,N_]])tcuts.push(niche(x,y,.9,nap(14.7),nap(16.3),n,.3));
// Aanbouw tegen de achtergevel (BAG u = 2,97-7,22, v tot 20,46): lessenaarsdak van NAP +4,35 tegen de gevel naar
// +3,25 aan de noordkant (3D BAG helling 0,56; DSM 3,6-4,6).
const annex=trim(prism(rect(2.97,L-.3,7.22,20.46),B,nap(5)),[[0,-.56,nap(4.35)+.56*L]]);
// Westelijke aanbouwen uit de BAG-contour en de 3D BAG. Het platte verbindingsdeel tussen kerk en zaal op NAP +4,6
// (3D BAG 4,52-4,72, DSM 4,6-4,7), met een voortuitspringend ingangsdeel aan de zuidkant en een schuine hoek naar de kerk.
const link=prism([[-9.54,8.48],[-5.63,8.48],[-5.63,9.88],[-3.6,9.88],[-.8,12.74],[.2,12.74],[.2,18.16],[-6.31,18.16],[-6.31,20.17],[-8.9,20.17],[-8.9,10.99],[-9.54,10.99]],B,nap(4.6));
// Zaal met schilddak: u = -15,78 tot -8,68, v = 10,99 tot 24,3; goten op NAP +5,0 en de nok op NAP +7,55 (3D BAG 7,56-7,59,
// DSM 7,4-7,6) op u = -12,23, langsdaken met helling 0,72 (3D BAG 0,70 en 0,72), schilden met helling 1,0 en 1,03 tot de
// nokeinden op v = 13,0 en 21,6 (3D BAG).
const HU0=-15.78,HU1=-8.68,HC=(HU0+HU1)/2,HE=nap(5.0),HR=nap(7.55),hs=(HR-HE)/(HC-HU0);
const hall=trim(prism(rect(HU0,10.99,HU1,24.3),B,HR+1),[[hs,0,HR-hs*HC],[-hs,0,HR+hs*HC],[0,1.0,HR-1.0*13.0],[0,-1.03,HR+1.03*21.6]]);
// Plat blok achter de zaal: u = -15,47 tot -8,93, v = 24,3 tot 28,85, NAP +4,6 (3D BAG 4,57-4,66).
const back=prism(rect(-15.47,24.2,-8.93,28.85),B,nap(4.6));
const church=union([walls,cornice,roof,...pil,portal]).subtract(union(cuts));
const solid=union([church,turret.subtract(union(tcuts)),annex,link,hall,back]).translate([-UM,-VM,0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,8-0,9 m buiten de kerkgevels: langs de oostgevel, langs het vrije deel van de westgevel, voor de
// voorgevel en naast de aanbouw achter.
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'PKN-kerk Noardburgum',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:[[5.95,-7],[5.95,-2.5],[5.95,2],[5.95,6.5],[-5.95,-8],[-5.95,-4],[-3,-10.1],[0,-10.1],[3,-10.1],[-4,10.1],[4,10.1]],
  replacesBuildings:['NL.IMBAG.Pand.0737100000025605'],
  description:'Protestantse (voorheen hervormde) zaalkerk van 1850-1851 in Noardburgum: schilddak, spitsboogvensters tussen pilasters, omlijste rondboogingang en een houten klokkentorentje met koepel op de nok, met de lage aanbouwen van het BAG-pand (plat verbindingsdeel, zaal met schilddak, plat blok, aanbouw met lessenaarsdak); X langs de voorgevel naar het oosten, Y langs de as naar het noorden, oorsprong midden in de kerk op het maaiveld.',
  realWorld:{groundNapM:G0,corniceNapM:8.55,ridgeNapM:12.75,roofPitchDeg:37.6,churchM:[W,L],turretCorniceNapM:17.05,domeTopNapM:17.65,hallRidgeNapM:7.55,linkRoofNapM:4.6,builtYear:1850,rijksmonument:512526},
  sources:['https://reliwiki.nl/index.php/Noardburgum,_Rijksstraatweg_15_-_Protestantse_Kerk','https://monumentenregister.cultureelerfgoed.nl/monumenten/512526','https://commons.wikimedia.org/wiki/File:Noardburgum,_PKN-tsjerke_(eardere_herfoarme_tsjerke).jpg','https://commons.wikimedia.org/wiki/File:Noardburgum,_PKN-tsjerke.jpg','https://commons.wikimedia.org/wiki/File:Noardburgum,_Protestanske_tsjerke.jpg','https://commons.wikimedia.org/wiki/File:Hervormde_Kerk_Noordburgum.JPG','https://www.openstreetmap.org/way/277129869','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0737100000025605','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
