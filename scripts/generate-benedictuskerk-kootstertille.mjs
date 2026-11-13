import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Benedictuskerk Kootstertille: driezijdig gesloten zaalkerk met neoclassicistische details uit 1882-1886 (BAG-bouwjaar
// 1886), vijf traveeën met rondboogvensters tussen lisenen, een bakgoot met tandlijst rondom, een westgevel als
// topgevel tegen de toren, en een westtoren van vijf geledingen met hoeklisenen, een fronton op elke zijde en een
// achtkantige leien spits. BAG-pand 0059100000823360 (kerk en toren in één pand).
// Stelsel: u oost langs de nok (RD 43,72°, de langsgevels in de BAG en de nok in het AHN-DSM), v noordwest, u = 0 /
// v = 0 op RD 202152,30 / 580802,74 (zuidhoek van de westgevel in de BAG); z boven maaiveld NAP +1,3 m (AHN-DTM rond
// de kerk 1,2..1,5). Aan het eind verschoven naar u 8,9 / v 4,36 (midden tussen torenfront en koorsluiting, op de nok).
const slug='benedictuskerk-kootstertille',B=-.3,NAP=1.3,O=[202155.719,580812.042],axis=[.722726,.691135];
const roofed=(poly,planes,z=40)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const normal=(p,q)=>{const l=Math.hypot(q[0]-p[0],q[1]-p[1]);return [(q[1]-p[1])/l,-(q[0]-p[0])/l]};
const ring=(poly,z)=>poly.map(([x,y])=>[x,y,z]);
// Verschuif elke zijde van een convexe veelhoek (linksom) met d[i] naar buiten en snijd de nieuwe zijden.
const offset=(poly,d)=>{const m=poly.length,L=poly.map((p,i)=>{const q=poly[(i+1)%m],dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy),n=[dy/l,-dx/l];return {p:[p[0]+n[0]*d[i],p[1]+n[1]*d[i]],t:[dx/l,dy/l]}});
  return poly.map((_,i)=>{const a=L[(i+m-1)%m],b=L[i],den=a.t[0]*b.t[1]-a.t[1]*b.t[0],s=((b.p[0]-a.p[0])*b.t[1]-(b.p[1]-a.p[1])*b.t[0])/den;return [a.p[0]+a.t[0]*s,a.p[1]+a.t[1]*s]})};

// Zaal: langsgevels v 0 en 8,72, westgevel u 0, oostelijke sluiting vanaf u 18,9 in drie zijden met de oostzijde op
// u 22,0 (BAG; de sluiting symmetrisch om de nok gelegd, oostzijde v 2,5..6,22). Dak uit het AHN-DSM (mediaan over
// u 2..17): goot NAP +8,9 (bakgoot 0,45 m buiten de muur op 8,89), nok NAP +12,6 op v 4,36, dus 0,85 m per m (40°).
// Schilden op de sluiting door de goot van elke zijde en het einde van de nok op u 19,0 (DSM: nok tot u 19, daarna
// dalend tot de goot op u 22; oostschild 51°).
const VS=0,VN=8.72,VC=4.36,E=8.9-NAP,R=12.6-NAP,RU=19.0;
const body=[[0,VS],[18.9,VS],[22.0,2.5],[22.0,6.22],[18.9,VN],[0,VN]];
const plane=(i)=>{const p=body[i],n=normal(p,body[i+1]),d0=n[0]*p[0]+n[1]*p[1],s=(R-E)/(d0-n[0]*RU-n[1]*VC);return [-s*n[0],-s*n[1],E+s*d0]};
const nave=roofed(body,[0,1,2,3,4].map(plane));
// Westgevel: topgevel met een afdekking 0,3 m boven het dak (foto's: tandlijst onder de schuine afdekking naast de
// toren) en hoekpijlers van 1,0 m die 0,8 m boven de goot uitkomen met een afgeschuinde kap.
const S=(R-E)/VC,coping=roofed(rect(-.05,VS,.45,VN),[[0,S,E+.3],[0,-S,E+.3+S*VN]]);
const pier=(v0,v1)=>union([prism(rect(-.3,v0,1.0,v1),B,E+.6),hull([...ring(rect(-.3,v0,1.0,v1),E+.6),...ring(rect(0,v0+.3,.7,v1-.3),E+.9)])]);
const piers=[pier(VS-.3,VS+.9),pier(VN-.9,VN+.3)];
// Bakgoot met tandlijst rondom: kraag van 45° tot 0,45 m buiten de muur, niet langs de westgevel.
const lip=offset(body,body.map((_,i)=>i===body.length-1?0:.45));
const cornice=hull([...ring(body,E-.75),...ring(lip,E-.3),...ring(lip,E+.1),...ring(body,E+.1)]);
// Plint (foto's: lagere, uitspringende onderrand tot circa 0,9 m) met een afgeschuinde bovenkant.
const plinthPoly=offset(body,body.map(()=>.15));
const plinth=union([prism(plinthPoly,B,.8),hull([...ring(plinthPoly,.8),...ring(body,.95)])]);
// Schoorsteen op de nok boven de tweede travee (foto's 2009-2012 van zuid en noord).
const chimney=prism(rect(7.0,VC-.45,7.9,VC+.45),R-1.5,R+.9);

// Lisenen tussen de traveeën en op de hoeken van de sluiting (foto's): 0,9 m breed, 0,25 m diep, tot in de bakgoot.
const lisene=(c,n,w=.9,depth=.25)=>{const t=[-n[1],n[0]],pts=[];
  for(const s of [-w/2,w/2])for(const d of [-.3,depth])for(const z of [B,E-.3])pts.push([c[0]+t[0]*s+n[0]*d,c[1]+t[1]*s+n[1]*d,z]);return hull(pts)};
const bis=(i)=>{const a=normal(body[i-1],body[i]),b=normal(body[i],body[(i+1)%body.length]),l=Math.hypot(a[0]+b[0],a[1]+b[1]);return [(a[0]+b[0])/l,(a[1]+b[1])/l]};
const LU=[2.6,5.86,9.12,12.38,15.64],WU=[4.23,7.49,10.75,14.01,17.27];
const lisenes=[...LU.map(u=>lisene([u,VS],[0,-1])),...LU.map(u=>lisene([u,VN],[0,1])),...[1,2,3,4].map(i=>lisene(body[i],bis(i)))];

// Toren (BAG: u -4,16..0, v 2,14..6,51; AHN): vijf geledingen met hoeklisenen van 0,95 m die 0,25 m uitspringen,
// kroonlijst op NAP +20,6 (DSM op de hoeken 20,5..20,6), op elke zijde een fronton van 31° tot NAP +21,9 (DSM midden
// op de westzijde 22,1) en een achtkantige leien spits tot NAP +29,6 (DSM: hoogste punt 29,6; 23,3 op 2 m en 26,5 op
// 1 m van het hart).
const TW=-4.16,TE=0,TS=2.14,TN=6.51,TU=(TW+TE)/2,TV=(TS+TN)/2,LS=.25,LW=.95,CT=20.6-NAP,PK=1.3/((TN-TS)/2);
const outer=rect(TW,TS,TE,TN);
const towerCore=prism(rect(TW+LS,TS+LS,TE-LS,TN-LS),B,CT);
const towerLisenes=[[TW,TS],[TE-LW,TS],[TW,TN-LW],[TE-LW,TN-LW]].map(([u,v])=>prism(rect(u,v,u+LW,v+LW),B,CT));
// Vulling tussen de oostzijde van de toren en de topgevel, onder de afdekking.
const towerFill=roofed(rect(-LS-.1,TS+.5,.45,TN-.5),[[0,S,E+.3],[0,-S,E+.3+S*VN]]);
const towerPlinth=union([prism(offset(outer,[.15,.15,.15,.15]),B,.8),hull([...ring(offset(outer,[.15,.15,.15,.15]),.8),...ring(outer,.95)])]);
const towerCornice=hull([...ring(rect(TW+LS,TS+LS,TE-LS,TN-LS),CT-.6),...ring(offset(outer,[.25,.25,.25,.25]),CT-.1),...ring(offset(outer,[.25,.25,.25,.25]),CT)]);
const pediments=union([roofed(outer,[[0,PK,CT-PK*TS],[0,-PK,CT+PK*TN]]),roofed(outer,[[PK,0,CT-PK*TW],[-PK,0,CT+PK*TE]])]);
const oct=(r,z)=>Array.from({length:8},(_,k)=>[TU+r*Math.cos(Math.PI/8+k*Math.PI/4),TV+r*Math.sin(Math.PI/8+k*Math.PI/4),z]);
const SR=2.05/Math.cos(Math.PI/8),spire=hull([...oct(SR,CT-.1),...oct(SR,CT+1.3),[TU,TV,29.6-NAP]]);

let solid=union([nave,coping,...piers,cornice,plinth,chimney,...lisenes,towerCore,...towerLisenes,towerFill,towerPlinth,towerCornice,pediments,spire]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1 hoogte, boogtop van minstens 50°.
const niche=(c,n,w,z0,z1,depth=.35)=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  for(const dd of [-.3,depth])for(const [s,z] of [[-r,z0],[r,z0],[r,z1-1.2*r],[0,z1],[-r,z1-1.2*r]])pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z]);return hull(pts)};
const N=[0,1],Sd=[0,-1],W=[-1,0],Ea=[1,0],cuts=[];
// Langsgevels (foto's RCE 2009 zuid en noord): vijf rondboogvensters van 1,7 m tussen de lisenen, in de westelijke
// travee een deur met een rondboogvenster erboven.
for(const u of WU)cuts.push(niche([u,VS],Sd,1.7,2.5,6.6),niche([u,VN],N,1.7,2.5,6.6));
for(const [c,n] of [[[1.65,VS],Sd],[[1.65,VN],N]])cuts.push(niche(c,n,1.0,0,2.4,.3),niche(c,n,1.0,3.4,5.9,.3));
// Sluiting: grote rondboogvensters in de twee schuine zijden, oostzijde blind (foto's zuidoost).
const side=(i,w,z0,z1,depth=.35)=>{const p=body[i],q=body[i+1];return niche([(p[0]+q[0])/2,(p[1]+q[1])/2],normal(p,q),w,z0,z1,depth)};
cuts.push(side(1,1.9,2.5,6.6),side(3,1.9,2.5,6.6));
// Toren: deur met bovenlicht in de westzijde, rondboogpanelen in de tweede geleding (west, zuid, noord), galmgaten
// in de bovenste geleding op alle vier zijden (foto's 2009).
cuts.push(niche([TW+LS,TV],W,1.3,0,3.4,.4));
for(const [c,n] of [[[TW+LS,TV],W],[[TU,TS+LS],Sd],[[TU,TN-LS],N]])cuts.push(niche(c,n,1.5,5.4,9.6,.3));
for(const [c,n] of [[[TW+LS,TV],W],[[TU,TS+LS],Sd],[[TU,TN-LS],N],[[TE-LS,TV],Ea]])cuts.push(niche(c,n,1.1,15.9,18.7,.4));
solid=solid.subtract(union(cuts)).translate([-8.9,-VC,0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveld: punten 0,8 m buiten de langsgevels, voor de oostzijde en voor de toren.
const gp=[];for(const u of [2,8,14,19])gp.push([u-8.9,VS-VC-1.0],[u-8.9,VN-VC+1.0]);gp.push([22.8-8.9,0],[TW-.8-8.9,0],[-1.0-8.9,VS+.8-VC],[-1.0-8.9,VN-.8-VC]);
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Benedictuskerk Kootstertille',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0059100000823360'],description:'Driezijdig gesloten zaalkerk met rondboogvensters tussen lisenen, bakgoot, topgevel tegen de westtoren en toren met hoeklisenen, frontons en achtkantige spits; oorsprong midden op de nok, X-as oost langs de nok.',realWorld:{groundNapM:NAP,eaveNapM:+(E+NAP).toFixed(2),ridgeNapM:+(R+NAP).toFixed(2),towerCorniceNapM:+(CT+NAP).toFixed(2),pedimentNapM:+(CT+1.3+NAP).toFixed(2),spireTopNapM:29.6,lengthM:+(22.0-TW).toFixed(2),widthM:VN-VS,towerM:[+(TE-TW).toFixed(2),+(TN-TS).toFixed(2)]},sources:['https://nl.wikipedia.org/wiki/Benedictuskerk_(Kootstertille)','https://commons.wikimedia.org/wiki/Category:Benedictuskerk,_Kootstertille','https://www.openstreetmap.org/way/49371588','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0059100000823360','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
