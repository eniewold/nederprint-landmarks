import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Oude Kerk in Ermelo, Putterweg 16 / Kerkbrink, rijksmonument 15365. Eenbeukige laatgotische dorpskerk: romaanse tufstenen
// westtoren van omstreeks 1200 met boogfriezen, gekoppelde nissen en galmgaten en een forse, ingesnoerde naaldspits; het schip
// (romaanse kern, in de 15e eeuw verhoogd) met steunberen en hoge spitsboogvensters; het lagere en smallere, driezijdig gesloten
// koor met steunberen (Rijksmonumentenregister via Reliwiki, Wikipedia). Restauratie 1970-1973 (T. van Hoogevest); aan de
// noordkant een overdekte gang naar kerkcentrum De Hoeve. Eén BAG-pand (0233100000015589) voor kerk, toren en gang.
// Gebouwstelsel: u langs de zuidgevel van het schip naar het oosten (3,6 graden boven oost in RD: BAG-gevels 3,6-3,7, nok in het
// AHN 4,0), v 90 graden linksom (noord); (u, v) = (0, 0) op de zuidwesthoek van het BAG-pand, RD 171620,69 / 479054,40. Het AHN
// legt nokken, goten en toren 0,22 m zuidelijker dan de BAG; de maten hieronder volgen het AHN. De oorsprong van het model ligt
// midden in het schip, (u, v) = (18, 4,15). Alle hoogtes in NAP; het maaiveld loopt van NAP +15,9 aan de westkant (toren) tot
// +16,4 tot 16,9 aan de oost- en noordoostkant (AHN dtm_05m); het model staat op NAP +16,0 en reikt 1,0 m daaronder.
const slug='oude-kerk-ermelo',deg=3.6,rad=deg*Math.PI/180,G0=16.0,B=G0-1.0,U0=18,V0=4.15;
const C0=[171620.69,479054.4],ax=[Math.cos(rad),Math.sin(rad)],nx=[-ax[1],ax[0]];
const O=[+(C0[0]+U0*ax[0]+V0*nx[0]).toFixed(2),+(C0[1]+U0*ax[1]+V0*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// Dakvlak z = a u + b v + c; het prisma wordt boven elk vlak afgesneden.
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const roofed=(poly,planes,top,z0=B)=>trim(prism(poly,z0,top),planes);
// Dakvlak dat op de lijn door p0 de hoogte z0 heeft en met helling k stijgt tegen de buitennormaal n in.
const edgePlane=(p0,n,k,z0)=>{const l=Math.hypot(n[0],n[1]),a=n[0]/l,b=n[1]/l;return [-k*a,-k*b,z0+k*(a*p0[0]+b*p0[1])]};
const facetNormal=(p,q)=>[q[1]-p[1],-(q[0]-p[0])];
// Zadeldak met nok langs u op v = rv, hoogte rz en helling k; en langs v op u = ru.
const ridgeU=(rv,rz,k)=>[[0,k,rz-k*rv],[0,-k,rz+k*rv]];
const ridgeV=(ru,rz,k)=>[[k,0,rz-k*ru],[-k,0,rz+k*ru]];
// Regelmatige achthoek (apothema a, vlakken evenwijdig aan de gevels) als punten op hoogte z.
const oct=(cu,cv,a,z)=>Array.from({length:8},(_,i)=>{const t=Math.PI/8+i*Math.PI/4,r=a/Math.cos(Math.PI/8);return [cu+r*Math.cos(t),cv+r*Math.sin(t),z]});
const ring=(r,z,d=0)=>rect(r[0]+d,r[1]+d,r[2]-d,r[3]-d).map(([u,v])=>[u,v,z]);
const N=[0,1],S=[0,-1],W=[-1,0],E=[1,0];

// Westtoren (AHN: dakrand u = 0,25-7,75, v = 0,5-8,3, spits gecentreerd op u = 4,0-4,2, v = 4,1; BAG: westgevel u = 0, het
// oostelijke deel van de toren staat in het schip): tufstenen schacht van 7,6 x 8,25 m tot de goot op NAP +37,9 (AHN 38,0-38,4
// aan de rand), een kraag van 45 graden onder de overstekende dakvoet. De ingesnoerde naaldspits: een vierkante, flauwe voet
// (helling circa 1, AHN 38,2-39,5 op 0,5-1,5 m binnen de rand) waar een achtkante naald uit oprijst, apothema 3,6 m op NAP +39,0
// en de top op NAP +56,1 (AHN-naald helling 4,4 per m tot 55,1 op 0,3 m naast de as; foto's: naald 17-18 m boven de goot).
// Bol, kruis en haan zijn te dun om te printen.
const TR=[.1,0,7.7,8.25],TU=3.9,TV=4.12,TE=37.9,TA=56.1;
const tower=union([
  prism(rect(...TR),B,TE),hull([...ring(TR,TE-.25),...ring(TR,TE,-.2)]),
  hull([...ring(TR,TE-.01,-.2),...ring(TR,TE+1.4,1.1)]),
  hull([...oct(TU+.1,TV,3.6,TE-.1),...oct(TU+.1,TV,3.6,39.0),[TU+.1,TV,TA]])]);

// Schip (BAG: u = 6,2 tot 30,45, muren v = -2,02 en 10,35 na de AHN-verschuiving): zadeldak van 53 graden (AHN-vlakken: helling
// 1,33 en 1,35, nok op v = 4,15 op NAP +33,85; 3D BAG nok 33,85), goten op NAP +25,6. De nok loopt tegen de toren; de oostgevel
// steekt 0,3 m boven het dak uit en draagt op de top een schoorsteenvormig blok (foto's vanuit het zuidoosten en noordoosten).
const NV0=-2.02,NV1=10.35,NR=4.15,NZ=33.85,NK=1.34,NU1=30.45;
const nave=roofed(rect(6.2,NV0,NU1,NV1),ridgeU(NR,NZ,NK),NZ+1);
const gable=union([roofed(rect(30.2,NV0,30.7,NV1),ridgeU(NR,NZ+.3,NK),NZ+1),prism(rect(30.0,NR-.45,30.9,NR+.45),32.5,35.3)]);

// Koor (BAG: u = 30,2 tot 40,86, muren v = 0,78 en 7,88): zadeldak van 51,5 graden (AHN: helling 1,24 en 1,27, nok op v = 4,3 op
// NAP +28,43, goten op +24,0) met een driezijdige sluiting als halve achthoek; alle schilden door het nokeinde op u = 38,55 (AHN:
// oostschild helling 1,86).
const CR=4.3,CZ=28.43,CK=1.257,CE=24.0,CRU=38.55;
const apse=[[30.2,.78],[38.75,.78],[40.86,2.89],[40.86,5.71],[38.75,7.82],[30.2,7.82]];
const apsePlanes=[1,2,3].map(i=>{const p=apse[i],q=apse[i+1],n=facetNormal(p,q),l=Math.hypot(...n),d=Math.abs((CRU-p[0])*n[0]/l+(CR-p[1])*n[1]/l);return edgePlane(p,n,(CZ-CE)/d,CE)});
const choir=roofed(apse,[...ridgeU(CR,CZ,CK),...apsePlanes],CZ+1);

// Overdekte gang naar De Hoeve aan de noordkant (BAG-strook van 2,7 m; AHN: zadeldakje over u = 13,9-17,3 met de nok op u = 15,6
// op NAP +19,75 en goten op +18,3, tot v = 22 waar het kerkcentrum begint). In het echt open tussen houten stijlen; als dicht blok.
const gang=roofed(rect(13.9,NV1-.05,17.3,22.0),ridgeV(15.6,19.75,.85),20.5);

// Steunberen (BAG-uitstulpingen): schip zuid 1,6 m diep, noord 1,2 m, met een versnijding van 45 graden op 3 m boven het maaiveld
// en een schuine kap onder de goot; koor 1,2 m (noord 0,75 m) en diagonaal op de hoeken van de sluiting (foto's vanuit het
// zuidoosten en noordoosten).
const buttress=(u,v,n,{w=1.0,d0=1.6,step=.4,z1=G0+3,zs=G0+7.6,cap=1.3}={})=>{const l=Math.hypot(n[0],n[1]),a=[n[0]/l,n[1]/l],t=[-a[1],a[0]],d1=d0-step;
  const pts=(prof)=>{const p=[];for(const s of [-w/2,w/2])for(const [o,z] of prof)p.push([u+t[0]*s+a[0]*o,v+t[1]*s+a[1]*o,z]);return hull(p)};
  return union([pts([[-.3,B],[d0,B],[d0,z1],[d1,z1+step],[-.3,z1+step]]),pts([[-.3,z1],[d1,z1],[d1,zs],[0,zs+cap*d1],[-.3,zs+cap*d1+.3]])])};
const bisect=(a,b)=>{const la=Math.hypot(...a),lb=Math.hypot(...b);return [a[0]/la+b[0]/lb,a[1]/la+b[1]/lb]};
const buttresses=union([
  ...[7.64,12.42,17.16,21.95,29.72].map(u=>buttress(u,NV0,S)),
  ...[8.15,12.82,17.85,22.5,29.74].map(u=>buttress(u,NV1,N,{d0:1.2,step:.3})),
  buttress(NU1,-1.6,E,{d0:1.4,step:.4}),
  buttress(36.0,.78,S,{d0:1.2,step:.3,z1:G0+2.8,zs:G0+6.2,cap:1.2}),buttress(36.05,7.82,N,{w:.9,d0:.9,step:.2,z1:G0+2.8,zs:G0+6.2,cap:1.2}),
  ...[1,2,3,4].map(i=>{const p=apse[i];return buttress(p[0],p[1],bisect(facetNormal(apse[i-1],p),facetNormal(p,apse[i+1])),{d0:1.2,step:.3,z1:G0+2.8,zs:G0+6.2,cap:1.2})})]);

// Vensters, deuren en spaarvelden als blinde nissen. Het profiel (s, z) op het gevelvlak wordt aan de achterkant evenveel verlaagd
// als de nis diep is, zodat het plafond onder 45 graden de muur in loopt en zonder steun print.
const pointed=(w,z0,z1)=>{const r=w/2;return [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]]};
const round=(w,z0,z1)=>{const r=w/2,p=[[-r,z0],[r,z0]];for(let k=0;k<=6;k++){const t=k*Math.PI/6;p.push([r*Math.cos(t),z1-r+r*Math.sin(t)])}return p};
const niche=([u,v],n,prof,depth=.35)=>{const l=Math.hypot(n[0],n[1]),a=[n[0]/l,n[1]/l],t=[-a[1],a[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[.1,.1],[-depth,-depth]])p.push([u+s*t[0]+e*a[0],v+s*t[1]+e*a[1],z+dz]);return hull(p)};
const cuts=[];
// Toren (foto's van west, zuidwest en zuidoost): rondboogportaal in de westgevel, drie romaanse spaarbogen in de middelste
// geleding van de west-, zuid- en noordgevel, gekoppelde nissen daarboven en gekoppelde galmgaten onder de goot op elke zijde.
cuts.push(niche([TR[0],TV],W,round(2.4,G0,G0+3.6),.5));
for(const s of [-2.5,0,2.5])cuts.push(niche([TR[0],TV+s],W,round(2.0,G0+8.5,G0+12.6),.3));
for(const u of [1.25,3.15,5.05])cuts.push(niche([u,TR[1]],S,round(1.5,G0+8.5,G0+12.2),.3),niche([u,TR[3]],N,round(1.5,G0+8.5,G0+12.2),.3));
cuts.push(niche([TR[0],TV],W,round(1.8,G0+15.0,G0+17.6)),niche([3.1,TR[1]],S,round(1.8,G0+15.0,G0+17.6)),niche([3.1,TR[3]],N,round(1.8,G0+15.0,G0+17.6)));
cuts.push(niche([TR[0],TV],W,round(1.8,G0+18.6,G0+21.4)),niche([3.1,TR[1]],S,round(1.8,G0+18.6,G0+21.4)),
  niche([3.1,TR[3]],N,round(1.8,G0+18.6,G0+21.4)),niche([TR[2],TV],E,round(1.8,G0+18.6,G0+21.4)));
// Schip: per travee een hoog spitsboogvenster (foto's van zuid, zuidoost en noordwest); aan de noordkant boven de gang hoger.
for(const u of [10.03,14.79,19.56,25.84])cuts.push(niche([u,NV0],S,pointed(2.2,G0+3.4,24.9),.4));
for(const u of [10.49,20.18,26.12])cuts.push(niche([u,NV1],N,pointed(2.2,G0+3.4,24.9),.4));
cuts.push(niche([15.34,NV1],N,pointed(2.2,20.2,24.9),.4));
// Koor: een spitsboogvenster in de zuid- en noordmuur en in elk vlak van de sluiting.
cuts.push(niche([33.8,.78],S,pointed(1.6,G0+3.6,23.4)),niche([33.8,7.82],N,pointed(1.6,G0+3.6,23.4)));
for(const i of [1,2,3]){const p=apse[i],q=apse[i+1];cuts.push(niche([(p[0]+q[0])/2,(p[1]+q[1])/2],facetNormal(p,q),pointed(1.4,G0+3.6,23.4)))}

const solid=union([tower,nave,gable,choir,gang,buttresses]).subtract(union(cuts)).translate([-U0,-V0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,7-0,9 m buiten de gevels (modelcoördinaten): voor de toren, langs de zuid- en noordgevel van het schip tussen
// de steunberen, langs het koor en voor de sluiting. Het laagste punt (west, NAP +15,9) bepaalt de hoogte.
const gp=[[-.7,1.5],[-.7,6.7],[3.1,-.8],[10.0,-2.85],[19.6,-2.85],[25.8,-2.85],[33.8,0],[41.7,4.3],[33.8,8.6],[26.1,11.15],[20.2,11.15],[10.5,11.15]]
  .map(([u,v])=>[+(u-U0).toFixed(2),+(v-V0).toFixed(2)]);
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Oude Kerk Ermelo',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.0233100000015589'],
  description:'Oude Kerk in Ermelo (rijksmonument 15365): romaanse tufstenen westtoren van omstreeks 1200 met rondboogportaal, spaarbogen, gekoppelde nissen en galmgaten en een ingesnoerde achtkante naaldspits tot NAP +56,1, het laatgotische schip onder een zadeldak van 53 graden met steunberen, hoge spitsboogvensters en een oostgevel met schoorsteenblok, het lagere driezijdig gesloten koor met steunberen en de overdekte gang naar De Hoeve; vensters en deuren als nissen; X langs de zuidgevel van het schip naar het koor (oost), Y naar het noorden, oorsprong midden in het schip op het maaiveld (NAP +16,0).',
  realWorld:{groundNapM:G0,naveRidgeNapM:NZ,naveEavesNapM:25.6,choirRidgeNapM:CZ,choirEavesNapM:CE,roofPitchDeg:{nave:53.3,choir:51.5},
    towerEavesNapM:TE,spireTopNapM:TA,towerM:[7.6,8.25],naveM:[24.25,12.37],choirM:[10.66,7.04],churchLengthM:40.96,built:'toren circa 1200, koor 12e-14e eeuw, schip verhoogd 15e eeuw, restauratie 1970-1973'},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/15365','https://www.reliwiki.nl/index.php/Ermelo,_Kerkbrink_1_-_Oude_Kerk',
    'https://nl.wikipedia.org/wiki/Oude_Kerk_(Ermelo)','https://www.wikidata.org/wiki/Q17372746','https://www.openstreetmap.org/way/285528739',
    'https://commons.wikimedia.org/wiki/Category:Oude_Kerk_(Ermelo)',
    'https://commons.wikimedia.org/wiki/File:Ermelo_oude_kerk_2008_002.jpg','https://commons.wikimedia.org/wiki/File:Ermelo-Oude_kerk.JPG',
    'https://commons.wikimedia.org/wiki/File:Toren_westzijde_-_Ermelo_-_20072240_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Overzicht_zuidoostgevel_-_Ermelo_-_20359718_-_RCE.jpg',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0233100000015589','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
