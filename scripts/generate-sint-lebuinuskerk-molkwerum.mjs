import {union,hull,prism,rect,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Sint-Lebuïnuskerk Molkwerum (Tsjerkestrjitte 14): hervormde zaalkerk van circa 1850 (Reliwiki, Wikipedia; de BAG noemt
// 1815) met een driezijdig gesloten oostkoor onder een schilddak, en een oudere zadeldaktoren in het westen (17e eeuw, deels
// 13e eeuw; rijksmonument 21484 is de toren). Gevels met rondboogvensters in diepe rondboogvelden tussen lisenen, op het
// oostvlak van de sluiting een blind veld; in de westelijke travee van de noordgevel het witte ingangsportaal met een
// halfrond bovenlicht ("Die Godt vertrowt had wol gebowt", 1597). De toren heeft topgevels op west en oost met een nok
// evenwijdig aan het schip, galmgaten in alle vier de vlakken en een uurwerk op noord en zuid. Eén BAG-pand: 0104100000128993.
// Stelsel: u oost langs de nok (RD 10,74° vanaf oost, uit de BAG-langsgevels), v noord, u = 0 / v = 0 op RD 155757,037 /
// 545885,604 (as van de toren, 0,6 m west van de westgevel van het schip); z boven maaiveld NAP +1,35 m (AHN-DTM 1,2..1,6).
const slug='sint-lebuinuskerk-molkwerum',B=-.3,NAP=1.35,O=[155757.037,545885.604],axis=[.98248,.18634];
const roofed=(poly,planes,z=30)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Dakvlak dat vanaf de goot op hoogte E langs een muur (punt c, uitwendige normaal n) met helling s naar binnen oploopt.
const eavePlane=(c,n,E,s)=>[-s*n[0],-s*n[1],E+s*(n[0]*c[0]+n[1]*c[1])];

// Schip en koorsluiting: BAG u 0,6..16,1, v ±3,72; de sluiting heeft drie zijden met de oostzijde op u 19,65 (v ±1,89).
// Dak 43° (AHN-DSM 0,95 per m, 3D BAG 0,90..0,95; sluiting 1,0) met de goot op NAP +7,95 rondom en de nok op NAP +11,45
// (3D BAG 11,51, AHN 11,3..11,5); het schilddak van de sluiting heeft dezelfde helling.
const U0=.6,U1=16.1,UE=19.65,W=3.72,VE=1.89,E=7.95-NAP,S=.94;
const len=Math.hypot(UE-U1,W-VE),tS=[(UE-U1)/len,(W-VE)/len];
const nSE=[tS[1],-tS[0]],nNE=[tS[1],tS[0]];
const walls=[ // [punt a, punt b, normaal]
  [[U0,W],[U1,W],[0,1]],[[U1,W],[UE,VE],nNE],[[UE,VE],[UE,-VE],[1,0]],[[UE,-VE],[U1,-W],nSE],[[U1,-W],[U0,-W],[0,-1]]];
const body=roofed([[U0,-W],[U1,-W],[UE,-VE],[UE,VE],[U1,W],[U0,W]],walls.map(([a,,n])=>eavePlane(a,n,E,S)));
// Witte bakgoot rondom (foto's): kraag van 47° tot 0,3 m buiten de muur, aan de hoeken iets doorgezet.
const gutter=(a,b,n,E,ext=.15)=>{const d=[b[0]-a[0],b[1]-a[1]],l=Math.hypot(...d),t=[d[0]/l,d[1]/l],p=[];
  for(const [q,s] of [[a,-ext],[b,ext]])for(const [dn,z] of [[-.3,E-.85],[.3,E-.2],[.3,E+.1],[-.3,E+.1]])p.push([q[0]+t[0]*s+n[0]*dn,q[1]+t[1]*s+n[1]*dn,z]);return hull(p)};
const gutters=walls.map(([a,b,n])=>gutter(a,b,n,E));

// Toren: BAG u -2,25..1,65 (steekt 1 m in het schip), v ±2,6. Zadeldak van 58° met de nok langs u op NAP +17,95
// (3D BAG 17,95, AHN 17,9) en de goot op NAP +13,8 (3D BAG 13,9; AHN 14..14,9 op v ±2). Topgevels op west en oost,
// 0,9 m dik; het dakvlak ligt 0,3 m onder de gevelrand (foto's: gemetselde gevelrand met hardstenen schouderstukken).
const TU0=-2.25,TU1=1.65,TV=2.6,TE=13.8-NAP,TR=17.95-NAP,TS=(TR-TE)/TV;
const tower=roofed(rect(TU0,-TV,TU1,TV),[[0,TS,TR-.3],[0,-TS,TR-.3]]);
const gables=[TU0,TU1-.9].map(u=>roofed(rect(u,-TV,u+.9,TV),[[0,TS,TR],[0,-TS,TR]]));
const tGutters=[gutter([TU0,TV],[TU1,TV],[0,1],TE,0),gutter([TU0,-TV],[TU1,-TV],[0,-1],TE,0)];

// Ingangsportaal in de westelijke travee van de noordgevel (foto's 2010..2018): wit omlijst, 3,5 m breed, 0,3 m voor de
// gevel, hoofdgestel tot 4,4 m en daarboven een halfrond bovenlicht tot 6,15 m.
const PU=2.54,PR=1.75,PE=4.4;
const portal=union([prism(rect(PU-PR,W-.05,PU+PR,W+.3),B,PE),
  hull(Array.from({length:17},(_,k)=>{const t=Math.PI*k/16;return [[PU+PR*Math.cos(t),W-.05,PE+PR*Math.sin(t)],[PU+PR*Math.cos(t),W+.3,PE+PR*Math.sin(t)]]}).flat())]);

let solid=union([body,...gutters,tower,...gables,...tGutters,portal]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1 hoogte, top van 50°.
const niche=(c,n,w,z0,z1,depth=.35)=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  for(const dd of [-.3,depth])for(const [s,z] of [[-r,z0],[r,z0],[r,z1-1.2*r],[0,z1],[-r,z1-1.2*r]])pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z]);return hull(pts)};
const at=(a,b,f)=>[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f];
const N=[0,1],Sd=[0,-1],Wd=[-1,0],Ed=[1,0],cuts=[];
// Langsgevels: vier traveeën van 3,875 m. Rondboogveld 0,3 m diep tussen lisenen van 0,8 m (0,5..5,9 m) met daarin een
// rondboogvenster van 1,4 m (1,7..5,1 m); in de westelijke travee aan de noordkant het portaal.
const bays=[0,1,2,3].map(k=>U0+(U1-U0)*(k+.5)/4),bw=(U1-U0)/4-.8;
for(const [k,u] of bays.entries())for(const [v,n] of [[W,N],[-W,Sd]]){
  if(k===0&&v>0)continue;
  cuts.push(niche([u,v],n,bw,.5,5.9,.3),niche([u,v],n,1.4,1.7,5.1,.6))}
// Koorsluiting: rondboogvelden op alle drie de zijden, vensters in de schuine zijden, het oostvlak blind (foto's).
for(const [a,b,n] of walls.slice(1,4)){const c=at(a,b,.5),l=Math.hypot(b[0]-a[0],b[1]-a[1]);cuts.push(niche(c,n,l-.8,.5,5.9,.3));if(n!==walls[2][2])cuts.push(niche(c,n,1.4,1.7,5.1,.6))}
// Portaal: dubbele deur 1,7 m breed tot 3 m en het blauwe bovenlicht als ondiepe nis in de boog.
cuts.push(niche([PU,W+.3],N,1.7,0,3,.3),niche([PU,W+.3],N,2.6,4.6,5.75,.2));
// Toren (foto's 2005..2018): twee galmgaten van 0,75 m in elk vlak (noord en zuid 10,4..11,9 m, in de topgevels 11,0..12,5 m),
// een klein rondboogvenster naast het uurwerk op noord en zuid, op zuid een rond venster van 1 m laag in de toren, op noord
// een klein venster boven het portaal, in de westgevel een deur en een venster.
const TC=(TU0+TU1)/2;
for(const [v,n] of [[TV,N],[-TV,Sd]])for(const du of [-.65,.65])cuts.push(niche([TC+du,v],n,.75,10.4,11.9));
for(const [u,n] of [[TU0,Wd],[TU1,Ed]])for(const dv of [-.65,.65])cuts.push(niche([u,dv],n,.75,11.0,12.5));
cuts.push(niche([TC-1.15,TV],N,.6,8.3,9.4),niche([TC-1.15,-TV],Sd,.6,8.3,9.4),niche([-.2,TV],N,.7,3.6,4.8));
cuts.push(hull(Array.from({length:8},(_,k)=>{const t=Math.PI/8+k*Math.PI/4;return [[-.8+.5*Math.cos(t),-TV+.3,3.3+.5*Math.sin(t)],[-.8+.5*Math.cos(t),-TV-.3,3.3+.5*Math.sin(t)]]}).flat()));
cuts.push(niche([TU0,0],Wd,1.1,0,2.6),niche([TU0,0],Wd,.7,6.2,7.4));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));
// Maaiveld: punten 0,6..1 m buiten de gevels, langs beide langsgevels, voor de koorsluiting en voor de toren.
const gp=[[-3.1,-1.5],[-3.1,1.5],[3,4.6],[8,4.6],[13,4.6],[3,-4.6],[8,-4.6],[13,-4.6],[18.5,3.1],[18.5,-3.1],[20.5,0]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Sint-Lebuïnuskerk Molkwerum',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0104100000128993'],description:'Hervormde zaalkerk van circa 1850 met driezijdig gesloten koor onder een schilddak, rondboogvensters in rondboogvelden tussen lisenen en een wit ingangsportaal op het noorden, en een oudere zadeldaktoren met topgevels in het westen; oorsprong op de as van de toren, X-as oost langs de nok.',realWorld:{groundNapM:NAP,eaveNapM:7.95,ridgeNapM:+(E+S*W+NAP).toFixed(2),towerEaveNapM:13.8,towerRidgeNapM:17.95,naveM:[15.5,7.44],lengthM:21.9,towerM:[3.9,5.2],built:1850},sources:['https://reliwiki.nl/index.php/Molkwerum,_Tsjerkestrjitte_14_-_Lebuinuskerk','https://nl.wikipedia.org/wiki/Lebu%C3%AFnuskerk_(Molkwerum)','https://monumentenregister.cultureelerfgoed.nl/monumenten/21484','https://commons.wikimedia.org/wiki/Category:Sint-Lebu%C3%AFnuskerk,_Molkwerum','https://www.openstreetmap.org/way/293121354','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0104100000128993','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
