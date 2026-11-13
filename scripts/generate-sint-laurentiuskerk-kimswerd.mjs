import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Eenbeukige kerk op de terp van Kimswerd: tufstenen schip (late 11e eeuw, later verhoogd en grotendeels in baksteen
// bekleed), koor uit de tweede helft van de 13e eeuw met driezijdige sluiting onder een schilddak, steunberen langs de
// zuidgevel en op de hoeken van de sluiting, en een 12e-eeuwse tufstenen zadeldaktoren, in 1516 in baksteen verhoogd,
// met topgevels west en oost en een pinakel op elke top. BAG-pand 0710100000154788 (bouwjaar 1517).
// Stelsel: u oost langs de nok (RD -5,96°, gemeten aan de nok in het AHN-DSM), v noord, u = 0 / v = 0 op de
// zuidwesthoek van het schip (RD 158454,39 / 572746,50); z boven maaiveld NAP +2,0 m (AHN-DTM rond de kerk 1,9..2,2).
// Aan het eind verschoven naar het midden van toren en koor (u 15,1, v 4,775).
const slug='sint-laurentiuskerk-kimswerd',B=-.3,NAP=2.0,O=[158469.904,572749.681],axis=[.994595,-.103834];
const roofed=(poly,planes,z=30)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Verschuif elke zijde van een convexe veelhoek (linksom) met d[i] naar buiten en snijd de nieuwe zijden.
const offset=(poly,d)=>{const m=poly.length,L=poly.map((p,i)=>{const q=poly[(i+1)%m],dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy),n=[dy/l,-dx/l];return {p:[p[0]+n[0]*d[i],p[1]+n[1]*d[i]],t:[dx/l,dy/l]}});
  return poly.map((_,i)=>{const a=L[(i+m-1)%m],b=L[i],den=a.t[0]*b.t[1]-a.t[1]*b.t[0],s=((b.p[0]-a.p[0])*b.t[1]-(b.p[1]-a.p[1])*b.t[0])/den;return [a.p[0]+a.t[0]*s,a.p[1]+a.t[1]*s]})};
const ring=(poly,z)=>poly.map(([x,y])=>[x,y,z]);
const normal=(p,q)=>{const l=Math.hypot(q[0]-p[0],q[1]-p[1]);return [(q[1]-p[1])/l,-(q[0]-p[0])/l]};

// Schip en koor: zuidmuur v 0,2 en noordmuur v 9,35 (BAG), westmuur u 0 tegen de toren, koorsluiting vanaf u 30,4 in
// drie zijden (BAG-contour, oostzijde u 34,85). Dakvlakken uit het AHN-DSM (kleinste kwadraten over u 3..29): zuid
// 1,317 en noord 1,350 m per m, dus 53°; nok NAP +15,5 (DSM met nokvorst 15,65; 3D BAG 15,5..15,6), goot NAP +9,4
// (3D BAG 9,0..9,8). De sluiting draagt schilden vanaf dezelfde goot: oost 1,48 m per m (DSM-fit), de schuine zijden
// 1,4 m per m; de nok eindigt rond u 30,6 (3D BAG 30,5).
const VS=.2,VN=9.35,S=1.333,E=9.4-NAP,R=E+S*(VN-VS)/2;
const nave=[[0,VS],[30.4,.35],[31.5,.65],[34.6,2.3],[34.85,2.6],[34.85,6.75],[34.6,7.1],[31.7,8.75],[30.6,9.1],[0,VN]];
const hip=(p,q,s)=>{const n=normal(p,q),d0=n[0]*p[0]+n[1]*p[1];return [-s*n[0],-s*n[1],E+s*d0]};
const slopes=[0,S,1.4,1.4,1.48,1.4,1.4,S];
const navePlanes=[[0,S,E-S*VS],[0,-S,E+S*VN],...[1,2,3,4,5,6,7].map(i=>hip(nave[i],nave[i+1],slopes[i]))];
const body=roofed(nave,navePlanes);
// Gootlijst: kraag van 45° tot 0,35 m buiten de muur, bovenkant 0,15 m boven de goot (foto's: forse bakgoot rondom);
// niet langs de westmuur achter de toren.
const OV=.35,lip=offset(nave,nave.map((_,i)=>i===nave.length-1?0:OV));
const cornice=hull([...ring(nave,E-.75),...ring(lip,E-.4),...ring(lip,E+.15),...ring(nave,E+.15)]);
// Luik in het oostelijke schild (foto oostgevel 1975): 1,2 m breed, onderkant op de goot, voorvlak 0,3 m achter de muur.
const hatch=prism(rect(32.6,(VS+VN)/2-.6,34.55,(VS+VN)/2+.6),B,E+1.35);

// Steunberen (BAG-contour en foto's): twee langs de zuidgevel (u 21,5 en 28,2, in de BAG 0,5..0,7 m breed en 0,6 m
// diep, hier 0,9 m breed) en één op elke hoek van de koorsluiting, met een afgeschuinde kop van 50°.
const buttress=(c,n,w,depth,h)=>{const t=[-n[1],n[0]],pts=[];for(const s of [-w/2,w/2])for(const d of [-.4,depth])for(const z of [B,h-Math.max(d,0)*1.2])pts.push([c[0]+t[0]*s+n[0]*d,c[1]+t[1]*s+n[1]*d,z]);return hull(pts)};
const bis=(i)=>{const a=normal(nave[i-1],nave[i]),b=normal(nave[i],nave[i+1]),l=Math.hypot(a[0]+b[0],a[1]+b[1]);return [(a[0]+b[0])/l,(a[1]+b[1])/l]};
const buttresses=[buttress([21.5,VS],[0,-1],.9,.6,5.6),buttress([28.2,VS+.05],[0,-1],.9,.6,6.6),
  ...[2,4,5,7].map(i=>buttress(nave[i],bis(i),.9,.55,6.1))];

// Noordelijke aanbouw (stookhok, BAG): u 15,3..18,1, v tot 11,2; lessenaarsdak van NAP +4,5 tegen de muur naar
// +3,85 aan de buitenzijde (3D BAG).
const annex=roofed(rect(15.3,VN-.4,18.1,11.2),[[0,-(4.5-3.85)/1.85,4.5-NAP+VN*(.65/1.85)]]);

// Toren: 5,05 x 6,0 m (BAG), u -4,75..0,3 en v 1,95..7,95, in de BAG 1,8° rechtsom gedraaid t.o.v. het schip.
// Onderbouw tot 9,5 m (foto westgevel: overgang tufsteen/baksteen boven de rondboogfries), daarboven 0,2 m
// ingesprongen. Goot NAP +19,5 (3D BAG 19,4..19,9; DSM 19,7), nok oost-west NAP +24,1 (3D BAG 24,1..24,3; DSM 23,9),
// dakhelling 58°. Topgevels west en oost 0,3 m boven het dak met een gemetselde pinakel op de top (foto's 1975 en 2019).
const TW=-4.75,TE=.3,TS=1.95,TN=7.95,TC=(TS+TN)/2,TH=(TN-TS)/2,SB=.2,TEAVE=19.5-NAP,TR=24.1-NAP,TSL=(TR-TEAVE)/(TH-SB);
const towerPlanes=(lift=0)=>[[0,TSL,TR+lift-TSL*TC],[0,-TSL,TR+lift+TSL*TC]];
const towerBase=prism(rect(TW,TS,TE,TN),B,9.5);
const tower=roofed(rect(TW+SB,TS+SB,TE,TN-SB),towerPlanes());
const gables=[TW+SB,TE-.9].map(u=>roofed(rect(u,TS+SB,u+.9,TN-SB),towerPlanes(.3)));
const pinnacles=[TW+SB,TE-.9].map(u=>prism(rect(u,TC-.45,u+.9,TC+.45),TR-.6,TR+.9));
const towerCornice=[[TS+SB,-1],[TN-SB,1]].map(([v,n])=>hull([[TW+SB,v-n*.1,TEAVE-.7],[TE,v-n*.1,TEAVE-.7],[TW+SB,v+n*.3,TEAVE-.4],[TE,v+n*.3,TEAVE-.4],
  [TW+SB,v+n*.3,TEAVE+.1],[TE,v+n*.3,TEAVE+.1],[TW+SB,v-n*.1,TEAVE+.1],[TE,v-n*.1,TEAVE+.1]]));

// Blinde nis: c is het midden op de gevel, n de uitwendige normaal, w de breedte, z0..z1 de hoogte en depth de
// diepte de muur in; spits of (bij rondbogen) met een afgeschuinde kop van 50°.
const niche=(c,n,w,z0,z1,depth=.35,pointed=false)=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  const prof=pointed?[[-r,z0],[r,z0],[r,z1-1.2*r],[0,z1],[-r,z1-1.2*r]]:[[-r,z0],[r,z0],[r,z1-.8*r],[r*.3,z1],[-r*.3,z1],[-r,z1-.8*r]];
  for(const dd of [-.3,depth])for(const [s,z] of prof)pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z]);return hull(pts)};
const N=[0,1],Sd=[0,-1],W=[-1,0],Ea=[1,0];
// Toren: rondboogdeur in de westgevel, twee galmgaten in elke zijde (foto's 1975 en 2019), boven het schip ook oost.
const TU=(TW+SB+0)/2,tcuts=[niche([TW,TC],W,1.3,0,2.7,.4)];
for(const d of [-1,1]){tcuts.push(niche([TW+SB,TC+d],W,.95,14.1,15.8,.4),niche([TE,TC+d],Ea,.95,14.1,15.8,.4),
  niche([TU+d,TS+SB],Sd,.95,14.1,15.8,.4),niche([TU+d,TN-SB],N,.95,14.1,15.8,.4))}
let towerSolid=union([towerBase,tower,...gables,...pinnacles,...towerCornice]).subtract(union(tcuts));
towerSolid=towerSolid.translate([-(TW+TE)/2,-TC,0]).rotate([0,0,-1.8]).translate([(TW+TE)/2,TC,0]);

let solid=union([body,cornice,hatch,...buttresses,annex,towerSolid]);
const cuts=[];
// Zuidgevel (foto's 1975 en 2019, luchtfoto): rond venstertje en rondboogdeur bij de toren, vijf rondboogvensters,
// een spaarnis tussen de oostelijke steunbeer en de koorsluiting.
cuts.push(niche([1.3,VS],Sd,.9,3,3.9,.35),niche([2.9,VS],Sd,1.3,0,2.8,.4));
for(const u of [5.3,9,13.9,18.9,24.5])cuts.push(niche([u,VS],Sd,1.4,2.8,6.2));
cuts.push(niche([29.8,VS],Sd,1.3,2.5,6.2,.3));
// Noordgevel: dichtgezette deur met het zandstenen timpaan bij de toren, twee smalle romaanse vensters, twee grote
// vensters (boven het stookhok en bij het koor).
cuts.push(niche([2.6,VN],N,1.3,0,2.8,.4),niche([6.5,VN],N,1,3.6,6.2),niche([10.5,VN],N,1,3.6,6.2));
for(const u of [16.7,24.5])cuts.push(niche([u,VN],N,1.4,3.1,6.2));
// Koorsluiting: groot rondboogvenster in beide schuine zijden; oostzijde blind.
const side=(i,w,z0,z1,depth)=>{const p=nave[i],q=nave[i+1];return niche([(p[0]+q[0])/2,(p[1]+q[1])/2],normal(p,q),w,z0,z1,depth)};
cuts.push(side(2,1.8,2.8,6.3,.4),side(6,1.8,2.8,6.3,.4));
solid=solid.subtract(union(cuts)).translate([-15.1,-4.775,0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveld: punten op het kerkhof langs beide gevels en voor de toren; het terrein zakt naar het oosten (DTM 1,8 bij
// het koor tegen 2,05 midden), zonder deze punten zakt de kerk aan de westzijde te diep weg.
const gp=[];for(const x of [-12,-6,6,12])gp.push([x,-5.4],[x,5.4]);gp.push([-20.5,-2],[-20.5,2]);
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Sint-Laurentiuskerk Kimswerd',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0710100000154788'],description:'Eenbeukige kerk met driezijdig gesloten koor onder een schilddak, steunberen en een zadeldaktoren met topgevels west en oost; oorsprong midden tussen toren en koor, X-as oost langs de nok.',realWorld:{groundNapM:NAP,eaveNapM:E+NAP,naveRidgeNapM:+(R+NAP).toFixed(2),towerEaveNapM:TEAVE+NAP,towerRidgeNapM:TR+NAP,lengthM:+(34.85-TW).toFixed(2),naveWidthM:VN-VS,towerM:[TE-TW,TN-TS]},sources:['https://www.dbnl.org/tekst/sten009monu06_01/sten009monu06_01_0095.php','https://commons.wikimedia.org/wiki/Category:Sint-Laurentiuskerk,_Kimswerd','https://www.openstreetmap.org/way/303031266','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0710100000154788','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
