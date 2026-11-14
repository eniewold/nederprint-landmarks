import {union,hull,prism,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Oude Kerk van de Hervormde Gemeente, Kerkplein 11 in Putten (Gelderland); rijksmonument 32222.
// Laatgotische eenbeukige dorpskerk (15e eeuw) met een driezijdig gesloten koor, een rechtgesloten noordbeuk (vermoedelijk
// 16e eeuw) en een bakstenen westtoren in drie geledingen met een ingesnoerde naaldspits van leien. In 1932 zijn aan de
// zuidzijde een kapel en sacristie gesloopt en is het schip in quasi-gotische vormen uitgebreid: een brede zuidvleugel onder
// twee evenwijdige noord-zuid-daken met één gemeenschappelijk schild aan de zuidkant. Aan de noordzijde staat een vleugel van
// dezelfde opzet (twee noord-zuid-daken met een schild naar het noorden), met lessenaarsdaken over lage aanbouwen aan de west-
// en oostkant. Verder platte aanbouwen: tussen toren en noordbeuk, in de zuidwesthoek, ten noorden van het koor en (sinds
// 2024) ten zuiden van de toren. BAG-panden 0273100000017606 (kerk), 0273100000017605 (toren) en 0273100000064239 (aanbouw
// 2024).
// Gebouwstelsel: u langs de nok van schip en koor (-1,85 graden in RD; 3D BAG-nok van 170039,2/474766,1 naar 170061,1/
// 474765,4, de zuidgevel van de zuidvleugel ligt op -1,9 graden), van de oostgevel van de toren (u = 0, RD 170039,2/474766,1)
// naar het koor; v 90 graden linksom (noord), v = 0 op de nok van het schip. De oorsprong ligt op de nok bij u = 10.
// Hoogtes in NAP; het maaiveld (AHN dtm_05m) ligt rondom op +17,4 tot +17,6; de modelnul ligt op +17,5.
const slug='hervormde-gemeente-oude-kerk-putten',G0=17.5,B=G0-.3,UO=10;
const C0=[170039.2,474766.1],A=-1.85*Math.PI/180,ax=[Math.cos(A),Math.sin(A)],nx=[-ax[1],ax[0]];
const O=[+(C0[0]+UO*ax[0]).toFixed(2),+(C0[1]+UO*ax[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// z <= a u + b v + c voor elk vlak [a, b, c].
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const roofed=(poly,planes)=>trim(prism(poly,B,45),planes);
const unit=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};
const at=(poly,z)=>poly.map(([u,v])=>[u,v,z]);
const rect=(u0,v0,u1,v1)=>[[u0,v0],[u1,v0],[u1,v1],[u0,v1]];
const box=(u0,v0,u1,v1,z0,z1)=>prism(rect(u0,v0,u1,v1),z0,z1);
const sq=(c,h,z)=>at(rect(c[0]-h,c[1]-h,c[0]+h,c[1]+h),z);

// Schip en koor: één doorlopende nok op NAP +32,35 (3D BAG 32,35-32,4; AHN 32,3). Het zuidvlak heeft helling 1,457 (55,5
// graden, 3D BAG) en loopt in de westelijke travee door tot de zuidmuur op v = -7,0 (goot +22,15, 3D BAG 22,2); het noordvlak
// is steiler (1,645, 58,7 graden) en eindigt in de kilgoot met de noordbeuk op v = 4,57 (+24,85; 3D BAG 24,9-25,0).
// Het schip loopt van de toren (u = -0,85, inclusief het hoekje tussen toren en zuidwestaanbouw) tot de koorsluiting op
// u = 23,65; oostelijk van de zuidvleugel ligt de zuidmuur op v = -5,9 (BAG).
const R1=32.35,KS=1.457,KN=1.645,naveP=[[0,-KN,R1],[0,KS,R1]];
const nave=roofed([[-0.85,-5.2],[0.2,-5.2],[0.2,-7.0],[20.9,-7.0],[20.9,-5.9],[23.65,-5.9],[23.65,4.6],[-1.4,4.6],[-1.4,2.9],[-0.85,2.9]],naveP);
// Koor (BAG): 8,9 m breed (v = -4,45 tot 4,45), driezijdige sluiting van u = 23,65 tot de oostzijde op u = 25,87 (4,5 m
// breed). De nokvlakken van het schip lopen door; de drie schilden van de sluiting hebben helling 1,65 (3D BAG 58,3-59,4
// graden) vanaf een goot op +24,9 (3D BAG 24,3-24,9).
const EC=24.9,KC=1.65,CP=[[21.0,-4.45],[23.65,-4.45],[25.87,-2.25],[25.87,2.25],[23.65,4.45],[21.0,4.45]];
const normalOf=(p,q)=>{const t=unit([q[0]-p[0],q[1]-p[1]]);return [t[1],-t[0]]};
const apse=[1,2,3].map(i=>{const p=CP[i],n=normalOf(p,CP[i+1]);return [-KC*n[0],-KC*n[1],EC+KC*(p[0]*n[0]+p[1]*n[1])]});
const choir=roofed(CP,[...naveP,...apse]);

// Noordbeuk: v = 4,5 tot de noordmuur op v = 14,2 (BAG), van de westgevel op u = -1,4 tot de oostgevel op u = 21,9. Nok op
// v = 9,05 en NAP +31,55 (3D BAG 31,4-31,7); zuidvlak 1,5 (56,4 graden) tot de kilgoot, noordvlak 1,42 (54,5 graden) tot de
// goot op +24,25 (3D BAG 24,2-24,4). Beide topgevels zijn vlak met het dak.
const R2=31.55,VA=9.05,aisleP=[[0,1.5,R2-1.5*VA],[0,-1.42,R2+1.42*VA]];
const aisle=roofed(rect(-1.4,4.5,21.9,14.2),aisleP);

// Noordvleugel (BAG u = 3,53 tot 19,69, noordgevel v = 20,15) met lage aanbouwen aan de west- (u = 0,84) en oostkant
// (u = 22,4) tot v = 19,5-19,8. Twee evenwijdige daken met nokken op u = 8,95 en 14,05 en NAP +30,85 (3D BAG 30,8-30,9), een
// kilgoot op u = 11,5 (+27,7). De buitenvlakken (helling 1,08, 47 graden) lopen door over de aanbouwen tot de goot op
// +22,1 en +21,8 (3D BAG 21,9-22,1 en 21,5-21,8); de binnenvlakken zijn steiler (1,24, 51 graden). Eén schild aan de
// noordkant (1,21, 50,6 graden) vanaf de nokeinden op v = 14,8. De nokken komen bij v = 9,5 uit in het noordvlak van de
// noordbeuk.
const R3=30.85,NW=8.95,NE=14.05,nHip=[0,-1.21,R3+1.21*14.8];
const northW=roofed([[0.84,VA],[11.6,VA],[11.6,20.15],[3.53,20.15],[3.53,19.53],[0.84,19.53]],[[1.08,0,R3-1.08*NW],[-1.24,0,R3+1.24*NW],nHip]);
const northE=roofed([[11.4,VA],[21.9,VA],[21.9,14.3],[22.4,14.3],[22.4,19.82],[19.69,19.82],[19.69,20.15],[11.4,20.15]],[[1.24,0,R3-1.24*NE],[-1.08,0,R3+1.08*NE],nHip]);

// Zuidvleugel van 1932 (BAG u = 4,53 tot 20,9, zuidgevel v = -11,15): twee evenwijdige daken met nokken op u = 9,6 en 15,8
// (symmetrisch om de kilgoot op u = 12,7) en NAP +31,25 (3D BAG 31,2-31,3), buitenvlakken 1,27 (51,5 graden) tot de goot op
// +24,8, binnenvlakken 1,2 (51 graden), en één gemeenschappelijk schild naar het zuiden (1,41, 54,6 graden) vanaf de
// nokeinden op v = -6,59. De nokken lopen tot in het zuidvlak van het schip (v = -0,75).
const R4=31.25,SW=9.6,SE=15.8,sHip=[0,1.41,R4+1.41*6.59];
const southW=roofed(rect(4.53,-11.15,12.71,0),[[1.27,0,R4-1.27*SW],[-1.2,0,R4+1.2*SW],sHip]);
const southE=roofed(rect(12.69,-11.15,20.9,0),[[1.2,0,R4-1.2*SE],[-1.27,0,R4+1.27*SE],sHip]);
// Aanbouw met lessenaarsdak tegen de oostkant van de zuidvleugel (BAG u = 20,9 tot 23,9, v = -10,9 tot -5,87; 3D BAG 32
// graden van +24,4 naar +22,5).
const southLean=roofed(rect(20.6,-10.9,23.9,-5.87),[[-0.65,0,24.4+0.65*20.9]]);

// Platte aanbouwen (BAG-contour, dakhoogte uit het AHN): tussen toren en noordbeuk +21,05, in de zuidwesthoek +20,9, ten
// noorden van het koor +19,95. De aanbouw van 2024 ten zuiden van de toren staat niet in het AHN; hoogte geschat op 3 m.
const flats=[box(-7.0,2.9,-1.3,13.0,B,21.05),box(0.2,-11.12,4.6,-6.9,B,20.9),
  prism([[21.9,4.4],[23.6,4.4],[23.6,6.7],[25.9,6.7],[25.9,10.92],[21.9,10.92]],B,19.95),box(-6.4,-6.35,0.2,-3.3,B,20.5)];

// Toren (BAG 6,5 m in het vierkant, u = -6,5 tot 0, v = -3,49 tot 3,01): drie geledingen met tandlijsten op circa +24,5 en
// +29,7 (foto's RCE en 2016, geschaald op de goot op +35,0), als versnijdingen van 0,12 m onder 45 graden. Op de goot een
// overstek van 0,3 m met een onderkant van 45 graden, dan de ingesnoerde spits: een vierkante, flauw geknikte voet die in
// 2,4 m overgaat in een achtkant van 2,55 m over de vlakken, en de achtkante naald tot +58,0 (AHN 56,6 op 0,25 m van de as en
// 49,9 op 1 m; de bol, het kruis en de haan zijn dunner dan 0,9 m en weggelaten).
const TC=[-3.25,-0.24],T1=3.25,T2=3.13,T3=3.01,Z1=24.5,Z2=29.7,ZE=35.0,TE=3.31,ZF=35.55,TF=2.85,ZO=38.0,RO=2.55,ZA=58.0;
const oct=(r,z)=>Array.from({length:8},(_,k)=>{const a=k*Math.PI/4+Math.PI/8,f=r/Math.cos(Math.PI/8);return [TC[0]+f*Math.cos(a),TC[1]+f*Math.sin(a),z]});
const tower=union([hull([...sq(TC,T1,B),...sq(TC,T1,Z1-(T1-T2)),...sq(TC,T2,Z1)]),hull([...sq(TC,T2,Z1-.05),...sq(TC,T2,Z2-(T2-T3)),...sq(TC,T3,Z2)]),
  prism(rect(TC[0]-T3,TC[1]-T3,TC[0]+T3,TC[1]+T3),Z2-.05,ZE-.3),hull([...sq(TC,T3,ZE-.35),...sq(TC,TE,ZE-.05),...sq(TC,TE,ZE),...sq(TC,TF,ZF)]),
  hull([...sq(TC,TF,ZF-.05),...oct(RO,ZO)]),hull([...oct(RO,ZO-.02),[TC[0],TC[1],ZA]])]);

// Schoorstenen (AHN-pieken van 0,7-0,8 m op de nokken bij u = 11,5; foto RCE zuidwest): op de nok van het schip en van de
// noordbeuk; tegen de oostgevel van de noordbeuk een gemetselde schoorsteen tot +30,6 (AHN 30,5; foto's RCE noordoost en
// zuidoost).
const chimneys=[box(10.8,-0.5,12.2,0.5,30,33.3),box(11.1,VA-.5,12.1,VA+.5,29,32.3),box(21.8,10.4,22.75,11.35,B,30.6)];

// Steunberen: radiaal op de vier hoeken van de koorsluiting (BAG en foto RCE zuidoost), 1,0 m breed en 1,2 m diep met twee
// versnijdingen onder 45 graden en een afdekking tegen de muur onder de goot; als lisenen van 0,9 m breed en 0,5 m diep
// tegen de zuidgevel van de zuidvleugel en de noordgevel van de noordvleugel (tussen de vensters, foto's RCE zuid en
// noordoost), en schuin op de noordwesthoek van de noordbeuk (foto RCE west).
const buttress=([u,v],deg,steps,w=1.0)=>{const a=deg*Math.PI/180,n=[Math.cos(a),Math.sin(a)],t=[-n[1],n[0]],parts=[];
  const pt=(e,s,z)=>[u+e*n[0]+s*t[0],v+e*n[1]+s*t[1],z];
  steps.forEach(([D,z],k)=>{const Dn=k+1<steps.length?steps[k+1][0]:0,zt=z+(D-Dn),z0=k?steps[k-1][1]:B,p=[];
    for(const s of [-w/2,w/2])p.push(pt(-.6,s,z0),pt(D,s,z0),pt(D,s,z),pt(Dn,s,zt),pt(-.6,s,zt));parts.push(hull(p))});
  return union(parts)};
const normalDeg=i=>{const n=normalOf(CP[i],CP[(i+1)%CP.length]);return Math.atan2(n[1],n[0])*180/Math.PI};
const BC=[[1.2,G0+2.2],[0.85,G0+4.8],[0.5,EC-0.9]];
const buttresses=[];
for(const i of [1,2,3,4]){let a=normalDeg(i-1),b=normalDeg(i);if(b-a>180)b-=360;if(a-b>180)a-=360;buttresses.push(buttress(CP[i],(a+b)/2,BC))}
buttresses.push(buttress([23.65,-5.9],-45,[[1.0,G0+2.4],[0.6,G0+4.6]],0.9));
const PIL=[[0.5,24.1]];
for(const u of [8.45,12.7,16.95])buttresses.push(buttress([u,-11.15],-90,PIL,0.9));
for(const u of [9.3,13.9])buttresses.push(buttress([u,20.15],90,[[0.5,23.7]],0.9));
buttresses.push(buttress([-1.4,14.2],135,[[1.0,G0+2.4],[0.6,23.4]],0.9));

// Vensters en deuren als blinde nissen van 0,35 m; het profiel (s, z in NAP) op het gevelvlak wordt aan de achterkant
// evenveel verlaagd als de nis diep is, zodat het plafond onder 45 graden de muur in loopt. Maten geschat uit de foto's van
// de RCE (1980) en Commons (2009, 2016), geschaald op de goothoogtes uit de 3D BAG.
const pointed=(w,z0,z1)=>{const r=w/2;return [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]]};
const niche=([u,v],deg,prof,depth=.35,front=.1)=>{const a=deg*Math.PI/180,n=[Math.cos(a),Math.sin(a)],t=[-n[1],n[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[front,front],[-depth,-depth]])p.push([u+s*t[0]+e*n[0],v+s*t[1]+e*n[1],Math.max(z+dz,B+.05)]);return hull(p)};
const cuts=[];
// Zuidvleugel: vier hoge spitsboogvensters in de zuidgevel, twee kleinere in de westgevel boven de platte aanbouw.
for(const u of [6.6,10.5,14.9,18.8])cuts.push(niche([u,-11.15],-90,pointed(1.8,19.9,24.1)));
for(const v of [-10.0,-8.1])cuts.push(niche([4.53,v],180,pointed(1.3,21.3,24.1)));
// Noordvleugel: drie spitsboogvensters in de noordgevel; spitsboogdeuren in de west- en oostaanbouw en in de aanbouw tegen
// de zuidvleugel.
for(const u of [7.0,11.6,16.2])cuts.push(niche([u,20.15],90,pointed(2.0,19.9,23.6)));
cuts.push(niche([0.84,16.9],180,pointed(1.8,B+.3,20.9)),niche([22.4,17.0],0,pointed(1.4,B+.3,20.6)),niche([23.9,-8.4],0,pointed(1.8,B+.3,21.0)));
// Koor: spitsboogvensters in de drie zijden van de sluiting.
for(const i of [1,2,3]){const p=CP[i],q=CP[i+1];cuts.push(niche([(p[0]+q[0])/2,(p[1]+q[1])/2],normalDeg(i),pointed(1.5,19.6,23.8)))}
// Westgevel van de noordbeuk boven de platte aanbouw: twee spitsboogvensters met een spaarveld ertussen en een klein venster
// in de top; oostgevel: een spitsboogvenster boven de aanbouw en een klein venster in de top.
cuts.push(niche([-1.4,7.3],180,pointed(1.4,21.4,25.0)),niche([-1.4,10.85],180,pointed(1.4,21.4,25.0)),niche([-1.4,VA],180,pointed(1.0,21.7,24.6),.3),
  niche([-1.4,VA],180,pointed(0.9,26.0,27.7)));
cuts.push(niche([21.9,7.9],0,pointed(1.6,20.5,25.3)),niche([21.9,VA-.2],0,pointed(0.9,26.4,28.0)));
// Toren: galmgaten (dubbele spitsboog in een spitsboognis) in de west-, zuid- en noordzijde van de bovenste geleding; de
// oostzijde gaat tot boven de nok achter het schip schuil. Spitsboogdeur in de westzijde.
for(const [deg,c] of [[180,[TC[0]-T3,TC[1]]],[-90,[TC[0],TC[1]-T3]],[90,[TC[0],TC[1]+T3]]])cuts.push(niche(c,deg,pointed(1.7,30.4,33.9)));
cuts.push(niche([TC[0]-T1,TC[1]],180,pointed(1.5,B+.3,20.6)));

const solid=union([nave,choir,aisle,northW,northE,southW,southE,southLean,...flats,tower,...chimneys,...buttresses])
  .subtract(union(cuts)).translate([-UO,0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,8 m buiten de gevels (gebouwstelsel, omgerekend naar het model): langs de zuidgevel van de zuidvleugel,
// de noordgevel van de noordvleugel, voor de westgevel van de toren en de platte aanbouw ernaast, voor de oostzijde van het
// koor, de aanbouw ten noorden ervan en de aanbouw tegen de zuidvleugel. Met groundOffsetMetres -0,3 lag het PDOK-maaiveld
// binnen de muren in een 1:1000-export maar mediaan 0,40 m boven de voet (min 0,33); met -0,45 is dat 0,55 m (min 0,48).
const gp=[[6,-12],[12.7,-12],[19,-12],[6,21],[11.6,21],[17,21],[-7.3,-1.5],[-7.3,1.5],[-7.8,8],[26.7,0],[26.7,8.8],[24.7,-8.4]]
  .map(([u,v])=>[+(u-UO).toFixed(2),+v.toFixed(2)]);
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Oude Kerk Putten',origin:O,xAxis:axis,groundOffsetMetres:-.45,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.0273100000017606','NL.IMBAG.Pand.0273100000017605','NL.IMBAG.Pand.0273100000064239'],
  description:'Oude Kerk (Hervormde Gemeente) aan het Kerkplein in Putten: laatgotisch schip met driezijdig gesloten koor en steunberen onder één doorlopende nok, een noordbeuk met eigen zadeldak, zuid- en noordvleugels onder twee evenwijdige daken met een gemeenschappelijk schild, lessenaars- en platte aanbouwen, schoorstenen, en een bakstenen westtoren in drie geledingen met galmgaten en een ingesnoerde achtkante naaldspits op een vierkante voet; vensters en deuren als blinde nissen; oorsprong op de nok van het schip bij u = 10, x-as langs de nok (-1,85 graden), +y naar het noorden.',
  realWorld:{groundNapM:G0,baseNapM:B,naveRidgeNapM:R1,aisleRidgeNapM:R2,northWingRidgeNapM:R3,southWingRidgeNapM:R4,choirEavesNapM:EC,towerBandsNapM:[Z1,Z2],towerCorniceNapM:ZE,spireOctagonBaseNapM:ZO,spireTopNapM:ZA,towerSideM:2*T1,built:'schip en koor 15e eeuw, noordbeuk 16e eeuw, zuidvleugel 1932'},
  sources:['https://reliwiki.nl/index.php/Putten,_Kerkplein_11_-_Oude_Kerk','https://monumentenregister.cultureelerfgoed.nl/monumenten/32222','https://commons.wikimedia.org/wiki/File:20160707_Oude_Kerk_Putten.jpg','https://commons.wikimedia.org/wiki/File:Exterieur_ZUIDGEVEL_-_Putten_-_20279502_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Exterieur_OVERZICHT_ZUIDOOST_ZIJDE_-_Putten_-_20279504_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Exterieur_OVERZICHT_NOORDOOST_ZIJDE_-_Putten_-_20279505_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Exterieur_OVERZICHT_WESTGEVEL_-_Putten_-_20279501_-_RCE.jpg','https://www.openstreetmap.org/way/286076407','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0273100000017606','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0273100000017605','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
