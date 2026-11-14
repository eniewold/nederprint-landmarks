import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Protestantse kerk (Nederlands Hervormde kerk) van de Protestantse Gemeente Eefde-Epse-Gorssel, Hoofdstraat 27 in Gorssel
// (gemeente Lochem). De bakstenen toren is 15e-eeuws met een bovengeleding van 1632 en een ingesnoerde naaldspits
// (rijksmonument 16706); de kerk zelf werd na de oorlogsschade van 1945 nieuw gebouwd en in 1949 in gebruik genomen
// (M.A. van Nieukerken, A.J. van der Steur): een hallenkerk onder een hoog zadeldak met aan elke kant vier dwarse zadeldaken
// met topgevels, steunberen ertussen, een dakruiter op de nok en aan de noordkant een later bijgebouw (kerkelijk centrum) met
// een plat dak binnen steile dakschilden (Wikipedia, Reliwiki; foto's Commons 2013 en RCE 20295294-20295297). Eén BAG-pand
// (0262100000000564, bouwjaar 1600) voor kerk, toren en bijgebouw.
// Gebouwstelsel: u langs de zuidgevel naar het oosten (1,65 graden in RD: BAG-zuidgevels 1,68 en 1,69, noordgevel bijgebouw
// 1,59 en 1,70 graden), v 90 graden linksom (noord, langs de nok); (u, v) = (0, 0) op de zuidwesthoek van de westbeuk,
// RD 210503,252 / 468091,972. De oorsprong van het model ligt op (u, v) = (9,25, 9,0) midden in de kerk. Hoogtes in NAP; het
// maaiveld ligt op NAP +8,45 voor de toren, +8,7 langs de westgevel en +8,8 langs de oostgevel (AHN dtm_05m, 3D BAG 8,42);
// het model staat op NAP +8,6.
const slug='protestantse-gemeente-eefde-epse-gorssel',deg=1.65,rad=deg*Math.PI/180,G0=8.6,B=G0-.3,U0=9.25,V0=9.0;
const C0=[210503.252,468091.972],ax=[Math.cos(rad),Math.sin(rad)],nx=[-ax[1],ax[0]];
const O=[+(C0[0]+U0*ax[0]+V0*nx[0]).toFixed(2),+(C0[1]+U0*ax[1]+V0*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// Dakvlak z = a u + b v + c; het prisma wordt boven elk vlak afgesneden.
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const unit=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};
const at=(poly,z)=>poly.map(([u,v])=>[u,v,z]);
const oct=(cu,cv,a,z)=>Array.from({length:8},(_,i)=>{const t=Math.PI/8+i*Math.PI/4,r=a/Math.cos(Math.PI/8);return [cu+r*Math.cos(t),cv+r*Math.sin(t),z]});
const N=[0,1],S=[0,-1],W=[-1,0],E=[1,0];
const inset=([u0,v0,u1,v1],d)=>rect(u0+d,v0+d,u1-d,v1-d);
// Bouwdeel met een profiel [s, z] (s = afstand voor de gevel, z in NAP) over een breedte w langs de gevel: steunberen.
const butt=([u,v],n,w,prof)=>{const a=unit(n),t=[-a[1],a[0]],p=[];for(const [s,z] of prof)for(const e of [-w/2,w/2])p.push([u+s*a[0]+e*t[0],v+s*a[1]+e*t[1],z]);return hull(p)};

// Schip (middenbeuk): zadeldak met de nok op u = 9,25 en NAP +23,3 (AHN 23,2-23,4; 3D BAG nok 23,38) en een helling van 1,4
// (AHN-vlakken 1,4 aan beide kanten). Het schip loopt van de toren (v = -2,05; BAG-stukken naast de toren tot v = -2,11 en
// -1,88) tot de noordgevel op v = 23,2; ten noorden van de zijbeuken (v > 17,9) is het 10,7 m breed (BAG u = 3,85, AHN-goot
// op u = 3,9 en 14,6, NAP +16,0) met een overstek van 0,3 m.
const RZ=23.3,K=1.4,RU=9.25,NU0=3.9,NU1=14.6,NV0=-2.05,NV1=23.2;
const mainPlanes=[[K,0,RZ-K*RU],[-K,0,RZ+K*RU]];
const navePoly=[[4.99,NV0],[14.03,NV0],[14.03,-.25],[NU1,-.25],[NU1,NV1],[NU0,NV1],[NU0,-.3],[4.99,-.3]];
const EZN=RZ-K*(RU-NU0);
const naveEaves=trim(hull([...at(rect(NU0,17.9,NU1,NV1),EZN-.85),...at(rect(NU0-.3,17.9,NU1+.3,NV1),EZN-.55),...at(rect(NU0-.3,17.9,NU1+.3,NV1),RZ+1)]),mainPlanes);
const nave=union([trim(prism(navePoly,B,RZ+1),mainPlanes),naveEaves]);
// Topgevels van het schip: 0,3 m boven het dak, 0,5 m dik (foto's Commons 2013: muurafdekking naast de toren).
const naveGables=union([trim(prism(rect(4.99,NV0,14.03,NV0+.5),EZN-1,RZ+1),mainPlanes.map(([a,b,c])=>[a,b,c+.3])),
  trim(prism(rect(NU0-.3,NV1-.5,NU1+.3,NV1),EZN-1,RZ+1),mainPlanes.map(([a,b,c])=>[a,b,c+.3]))]);

// Zijbeuken: aan elke kant vier traveeën met een dwars zadeldak en een topgevel. Traveegrenzen uit de BAG-steunberen (west
// v = 4,15, 8,75, 13,3; oost 4,62, 9,2, 13,73; de oostkant ligt 0,45 m noordelijker, ook in het AHN), gevels op u = 0,05 en
// 18,5. Nok op NAP +19,35 midden in elke travee (AHN 19,3-19,6), helling 1,4 (AHN: 0,7 per halve meter), daartussen een
// vlakke goot op NAP +16,6 (AHN 16,6-16,7 in de kilgoten). De dwarsdaken lopen door tot in het hoofddak.
const RB=19.35,EB=16.6,WU=.05,EU=18.5;
const WB=[-.3,4.15,8.75,13.3,17.95],EBV=[-.21,4.62,9.2,13.73,17.86];
const bayPlanes=(v0,v1)=>{const m=(v0+v1)/2;return [[0,K,RB-K*m],[0,-K,RB+K*m]]};
const bay=(u0,u1,v0,v1)=>union([prism(rect(u0,v0,u1,v1),B,EB),trim(prism(rect(u0,v0,u1,v1),B,RB+1),bayPlanes(v0,v1))]);
const bayGable=(u0,u1,v0,v1)=>trim(prism(rect(u0,v0,u1,v1),EB-.6,RB+1),bayPlanes(v0,v1).map(([a,b,c])=>[a,b,c+.3]));
const bays=[],gables=[];
for(let i=0;i<4;i++){
  bays.push(bay(WU,RU,WB[i],WB[i+1]),bay(RU,EU,EBV[i],EBV[i+1]));
  gables.push(bayGable(WU,WU+.5,WB[i],WB[i+1]),bayGable(EU-.5,EU,EBV[i],EBV[i+1]));
}

// Steunberen (BAG: west 0,6-0,65 m breed en 0,85 m diep, oost 0,7 m breed en 1,0 m diep; hier 0,9 m breed om te printen) tussen
// de traveeën, met een versnijding op 4 m en een schuine afdekking onder de goot (foto's RCE 20295296/20295297), en
// diagonale steunberen op de vier hoeken van de zijbeuken (BAG).
const sideProf=(d)=>[[-.4,B],[d,B],[d,G0+4],[d-.35,G0+4.35],[d-.35,EB-.9],[-.4,EB-.9+d+.05]];
const buttresses=[];
for(const v of WB.slice(1,4))buttresses.push(butt([WU,v],W,.9,sideProf(.85)));
for(const v of EBV.slice(1,4))buttresses.push(butt([EU,v],E,.9,sideProf(1.0)));
for(const [p,n] of [[[WU,WB[0]],[-1,-1]],[[EU,EBV[0]],[1,-1]],[[EU,EBV[4]],[1,1]],[[WU+.1,WB[4]],[-1,1]]])buttresses.push(butt(p,n,.9,sideProf(1.0)));

// Toren (BAG: u = 6,74 tot 12,04, v = -7,15 tot -1,88; AHN-DSM u 6,75-12,25, v -7,0 tot -2,0) in drie geledingen met een
// versnijding van 0,15 m op 11,0 en 14,1 m boven het maaiveld (foto's Commons 2013 en RCE 20295297, geschaald op de
// torenbreedte), muren tot NAP +25,9 (AHN: dakvoet 25,5-26,5). Daarop de ingesnoerde leien spits: een vierkante voet die 0,35
// m overkraagt, achtkantige naald met hoekbroches tot 1,5 m boven de voet, top op NAP +37,4 (AHN-DSM 37,2 op 0,5 m van de as;
// windhaan en kruis zijn te dun).
const TU0=6.74,TU1=12.04,TV0=-7.15,TV1=-1.88,TCU=(TU0+TU1)/2,TCV=(TV0+TV1)/2,T1=G0+11.0,T2=G0+14.1,TZ=G0+17.3,TT=37.4;
const R0=rect(TU0,TV0,TU1,TV1),R1=inset([TU0,TV0,TU1,TV1],.15),R2=inset([TU0,TV0,TU1,TV1],.3);
const tEave=inset([TU0,TV0,TU1,TV1],-.05),SA=Math.min(TU1-TU0,TV1-TV0)/2-.3,SZ=TZ+.4,HB=1.5;
const sec=(z)=>SA*(TT-z)/(TT-SZ);
const tower=union([prism(R0,B,T1),hull([...at(R0,T1-.01),...at(R1,T1+.15)]),prism(R1,T1,T2),hull([...at(R1,T2-.01),...at(R2,T2+.15)]),prism(R2,T2,TZ),
  hull([...at(R2,TZ-.4),...at(tEave,TZ-.05),...at(tEave,TZ+.05)]),hull([...at(tEave,TZ+.04),...at(R2,SZ)]),
  hull([...oct(TCU,TCV,SA,SZ-.01),[TCU,TCV,TT]]),hull([...at(R2,SZ-.01),...oct(TCU,TCV,sec(SZ+HB),SZ+HB)])]);
// Torensteunberen: een diagonale op de zuidwesthoek (BAG 1,1 m uit de hoek) met een versnijding op 4 m tot 7,5 m hoog, en een
// steunbeer van 1,9 m diep op de zuidoosthoek tot 6 m (BAG 0,66 m breed, hier 0,94 m tot de oostgevel; foto RCE 20295296).
const towerButts=union([butt([TU0,TV0],[-1,-1],.9,[[-.5,B],[1.2,B],[1.2,G0+4],[.7,G0+4.5],[.7,G0+7.5],[-.5,G0+8.7]]),
  butt([(11.1+TU1)/2,TV0],S,TU1-11.1,[[-.5,B],[1.91,B],[1.91,G0+3],[1.0,G0+3.9],[1.0,G0+6],[-.5,G0+7.5]])]);

// Dakruiter op de nok bij v = 13,3 (luchtfoto; AHN-piek NAP +25,5): achtkantige lantaarn met een apothema van 0,6 m tot NAP
// +24,7, een uitkragende kap en een achtkantige naald tot NAP +29,0 (verhoudingen uit foto Commons 2013).
const DV=13.3;
const ridgeTurret=union([hull([...oct(RU,DV,.6,21.5),...oct(RU,DV,.6,24.6)]),hull([...oct(RU,DV,.6,24.5),...oct(RU,DV,.82,24.72),...oct(RU,DV,.82,24.8)]),
  hull([...oct(RU,DV,.82,24.78),...oct(RU,DV,.45,25.4)]),hull([...oct(RU,DV,.45,25.38),[RU,DV,29.0]])]);
// Schoorsteen op de noordelijke topgevel (AHN NAP +24,7-25,1 op u = 8,5-9,5, v = 22,5; foto RCE 20295294).
const chimney=prism(rect(RU-.5,22.2,RU+.5,NV1),21,25.0);

// Bijgebouw (BAG: u = 12,65 tot 35,7, v = 18,7 tot 32,9, ten oosten en noorden van het schip): plat dak op NAP +14,9 (AHN)
// binnen steile dakschilden met een helling van 1,4 en de goot op 3 tot 3,4 m; aan de zuidkant een dakrand met de nok op NAP
// +16,5 (v = 22,3), aan de noordkant een met de nok op NAP +15,9 (v = 29,7), beide met een binnenhelling naar het platte dak
// (AHN; luchtfoto: dakramen in het noordschild).
const FZ=14.9,AU0=12.65,AU1=35.7,AV0=19.03,AV1=32.9;
const AP=[[NU1,17.86],[18.45,17.86],[19.54,18.69],[21.13,18.69],[21.13,AV0],[AU1,AV0],[AU1,AV1],[AU0,AV1],[AU0,NV1],[NU1,NV1]];
const pW=[K,0,12.0-K*AU0],pE=[-K,0,12.0+K*AU1],pS=[0,K,11.9-K*AV0],pN=[0,-K,11.4+K*AV1];
const annex=union([trim(prism(AP,B,FZ),[pW,pE,pS,pN]),
  trim(prism(rect(NU1,AV0,AU1,23.8),B,17),[pS,[0,-1.3,16.5+1.3*22.3],pE]),
  trim(prism(rect(AU0,28.7,AU1,AV1),B,17),[pN,[0,K,15.9-K*29.7],pW,pE])]);

// Vensters, deuren en galmgaten als blinde nissen; het profiel (s, z boven het maaiveld) op het gevelvlak wordt aan de
// achterkant evenveel verlaagd als de nis diep is (niet onder de onderkant), zodat het plafond onder 45 graden de muur in loopt.
const pointed=(w,z0,z1)=>{const r=w/2;return [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]]};
const round=(w,z0,z1)=>{const r=w/2,p=[[-r,z0],[r,z0]];for(let k=0;k<=6;k++){const t=k*Math.PI/6;p.push([r*Math.cos(t),z1-r+r*Math.sin(t)])}return p};
const box=(w,z0,z1)=>[[-w/2,z0],[w/2,z0],[w/2,z1],[-w/2,z1]];
const niche=([u,v],n,prof,depth=.35,front=.1)=>{const a=unit(n),t=[-a[1],a[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[front,front],[-depth,-depth]])p.push([u+s*t[0]+e*a[0],v+s*t[1]+e*a[1],Math.max(G0+z+dz,B+.05)]);return hull(p)};
const cuts=[];
// Topgevels van de zijbeuken: één hoog rondboogvenster van 1,2 m (2,3-7,9 m); in de zuidelijke travee een kortere en een
// rondboogdeur van 1,5 m eronder (foto's RCE 20295296 en Commons 2013).
for(let i=0;i<4;i++){
  for(const [u,v0,v1,n] of [[WU,WB[i],WB[i+1],W],[EU,EBV[i],EBV[i+1],E]]){
    const m=(v0+v1)/2;
    if(i===0){cuts.push(niche([u,m],n,round(1.2,3.6,7.9)),niche([u,m],n,round(1.5,0,2.7),.4))}
    else cuts.push(niche([u,m],n,round(1.2,2.3,7.9)));
  }
}
// Toren: spitsboogdeur van 1,8 m in de zuidgevel, blinde spitsboog van 1,5 m in de westgevel, spitsboogvensters van 0,9 m in de
// middelste geleding (west, oost) en galmgaten van 0,9 m in de bovenste (zuid, west, oost) (foto's Commons 2013, RCE 20295297).
cuts.push(niche([TCU,TV0],S,pointed(1.8,0,4.2),.5),niche([TU0,TCV],W,pointed(1.5,0,4.4),.35));
for(const [p,n] of [[[TU0+.15,TCV],W],[[TU1-.15,TCV],E]])cuts.push(niche(p,n,pointed(.9,11.6,13.5),.35));
for(const [p,n] of [[[TCU,TV0+.3],S],[[TU0+.3,TCV],W],[[TU1-.3,TCV],E]])cuts.push(niche(p,n,box(.9,14.4,15.8),.35));
// Bijgebouw: vijf vensters van 1,2 m in de zuidgevel naar het kerkplein (foto RCE 20295294).
for(const u of [22.5,25,27.5,30,32.5])cuts.push(niche([u,AV0],S,box(1.2,.9,2.4),.3));

const solid=union([nave,naveGables,...bays,...gables,...buttresses,tower,towerButts,ridgeTurret,chimney,annex]).subtract(union(cuts)).translate([-U0,-V0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,8-0,9 m buiten de gevels (modelcoördinaten): langs de westgevel en de oostgevel tussen de steunberen, voor
// de zuidgevels van de zijbeuken, voor de torendeur, voor de noordgevel van het schip, en voor de zuid-, noord- en oostgevel
// van het bijgebouw.
const gp=[[-.8,2.0],[-.8,11.0],[19.3,2.2],[19.3,11.45],[2.5,-1.1],[16.5,-1.05],[TCU,-8.0],[6.5,24.0],[27,18.2],[24,33.7],[36.5,26]]
  .map(([u,v])=>[+(u-U0).toFixed(2),+(v-V0).toFixed(2)]);
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Protestantse kerk Gorssel',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.0262100000000564'],
  description:'Protestantse kerk van de Protestantse Gemeente Eefde-Epse-Gorssel in Gorssel: 15e-eeuwse toren (bovengeleding 1632) in drie geledingen met steunberen en een ingesnoerde achtkante naaldspits, en de na de oorlog herbouwde hallenkerk (1949) onder een hoog zadeldak met aan elke kant vier dwarse zadeldaken met topgevels, steunberen, rondboogvensters als nissen, een dakruiter en een schoorsteen, plus het bijgebouw met plat dak binnen steile schilden; oorsprong midden in de kerk, x-as naar het oosten, de nok loopt langs de y-as naar het noorden.',
  realWorld:{groundNapM:G0,ridgeNapM:RZ,naveEavesNapM:+EZN.toFixed(2),aisleRidgeNapM:RB,aisleGutterNapM:EB,towerLedgesNapM:[T1,T2],towerEavesNapM:TZ,spireTopNapM:TT,ridgeTurretTopNapM:29.0,annexFlatRoofNapM:FZ,churchM:[EU-WU,NV1-NV0],towerM:[+(TU1-TU0).toFixed(2),+(TV1-TV0).toFixed(2)],annexM:[+(AU1-AU0).toFixed(2),+(AV1-18.69).toFixed(2)],towerCentury:15,towerTop:1632,churchRebuilt:1949},
  sources:['https://nl.wikipedia.org/wiki/Nederlands_Hervormde_kerk_(Gorssel)','https://reliwiki.nl/index.php/Gorssel,_Hoofdstraat_27_-_Protestantse_Kerk','https://monumentenregister.cultureelerfgoed.nl/monumenten/16706','https://www.openstreetmap.org/way/54498955','https://commons.wikimedia.org/wiki/File:Gorssel,_de_Nederlands_Hervormde_kerk_RM16706_positie2_foto9_2013-08-01_12.04.jpg','https://commons.wikimedia.org/wiki/File:Exterieur_ZUIDWEST_GEVEL_-_Gorssel_-_20295297_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Exterieur_NOORDGEVEL_-_Gorssel_-_20295296_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Exterieur_OVERZICHT_-_Gorssel_-_20295294_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Protestant_church_of_Gorssel_-_panoramio.jpg','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0262100000000564','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
