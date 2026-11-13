import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Maartenskerk Kollum: gotische kerk uit het midden van de 15e eeuw met schip en koor onder één zadeldak (koor met
// vijfzijdige sluiting onder schilden), een noordbeuk onder een lessenaarsdak in het verlengde van het schipdak,
// getrapte steunberen, een consistoriekamer uit 1853 tegen de noordzijde van het koor, en een toren met een 13e-eeuwse
// tufstenen onderbouw, in de 15e eeuw in baksteen verhoogd, met een naaldspits uit na 1661 (klokvormige voet met vier
// dakkapelletjes, achtzijdige naald). BAG-pand 0079100000357791 (bouwjaar 1400).
// Stelsel: u oost langs de nok (RD 15,4°, gemeten aan de nok in het AHN-DSM), v noord, u = 0 / v = 0 op RD
// 205807,38 / 588433,96 (zuidwesthoek van het schip in de BAG); z boven maaiveld NAP +3,0 m (AHN-DTM rond de kerk:
// zuid en west 3,0..3,3, noord 2,8..2,9, oost 2,6..2,9). De BAG-contour ligt in dit stelsel ruim 0,5 m zuidelijker dan
// de nok, de dakranden en de toren in het AHN; de muren volgen het AHN (symmetrisch om de nok op v 6,2), de lengtematen
// en de steunberen de BAG. Aan het eind verschoven naar u 17 / v 6,2.
const slug='maartenskerk-kollum',B=-.3,NAP=3.0,O=[205822.123,588444.452],axis=[.964095,.265556];
const roofed=(poly,planes,z=50)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const normal=(p,q)=>{const l=Math.hypot(q[0]-p[0],q[1]-p[1]);return [(q[1]-p[1])/l,-(q[0]-p[0])/l]};
const ring=(poly,z)=>poly.map(([x,y])=>[x,y,z]);
// Verschuif elke zijde van een convexe veelhoek (linksom) met d[i] naar buiten en snijd de nieuwe zijden.
const offset=(poly,d)=>{const m=poly.length,L=poly.map((p,i)=>{const q=poly[(i+1)%m],dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy),n=[dy/l,-dx/l];return {p:[p[0]+n[0]*d[i],p[1]+n[1]*d[i]],t:[dx/l,dy/l]}});
  return poly.map((_,i)=>{const a=L[(i+m-1)%m],b=L[i],den=a.t[0]*b.t[1]-a.t[1]*b.t[0],s=((b.p[0]-a.p[0])*b.t[1]-(b.p[1]-a.p[1])*b.t[0])/den;return [a.p[0]+a.t[0]*s,a.p[1]+a.t[1]*s]})};

// Schip en koor: zuidmuur v 1,1 en noordmuur v 11,3 (AHN: dakranden op v 1,2 en 11,3, nok op v 6,2), westgevel u 0
// (BAG), koorsluiting vanaf u 34,9 in vijf zijden (BAG-contour: 14°, 50°, oostzijde op u 40,1, 50°, 14°).
// Dakvlakken uit het AHN-DSM (kleinste kwadraten over u 2..34): 1,45 m per m (55°) aan beide zijden en op het
// oostschild; nok NAP +21,15 (DSM 20,8..21,1; 3D BAG 21,0), goot NAP +13,75 op de muren (DSM 13,8..13,9 op de goot).
const VS=1.1,VN=11.3,VC=6.2,S=1.45,E=13.75-NAP,R=E+S*(VC-VS);
const body=[[0,VS],[34.9,VS],[37.8,1.85],[40.1,4.6],[40.1,7.8],[37.8,10.55],[34.9,VN],[0,VN]];
const plane=(p,q,s)=>{const n=normal(p,q),d0=n[0]*p[0]+n[1]*p[1];return [-s*n[0],-s*n[1],E+s*d0]};
const nave=roofed(body,[0,1,2,3,4,5,6].map(i=>plane(body[i],body[i+1],S)));
// Gootlijst rondom met een kraag van 45° tot 0,35 m buiten de muur (foto's: brede bakgoot, op de koorsluiting met
// een looprand); niet langs de westgevel tegen de toren.
const lip=offset(body,body.map((_,i)=>i===body.length-1?0:.35));
const cornice=hull([...ring(body,E-.75),...ring(lip,E-.4),...ring(lip,E+.15),...ring(body,E+.15)]);
// Dakkapelletjes (luiken met zadeldakje, ortho en foto's): twee in elk dakvlak van het schip, rond u 9,3 en 26,4.
const dormer=(u,dir)=>{const v0=dir<0?VS+.9:VN-.9,v1=v0-dir*1.6,zr=E+S*.9;
  return union([prism(rect(u-.5,Math.min(v0,v1),u+.5,Math.max(v0,v1)),zr-.6,zr+1.0),
    hull([[u-.5,v0,zr+1.0],[u+.5,v0,zr+1.0],[u-.5,v1,zr+1.0],[u+.5,v1,zr+1.0],[u,v0,zr+1.55],[u,v1,zr+1.55]])])};
const dormers=[dormer(9.3,-1),dormer(26.2,-1),dormer(9.4,1),dormer(26.6,1)];

// Noordbeuk (BAG: westmuur u -1,0, oostmuur u 25,3; AHN: buitenmuur v 15,7): lessenaarsdak van 0,8 m per m (39°)
// vanaf de goot van het schip (knik in het DSM op v 11,2, NAP +13,85) tot de goot op v 15,7 (NAP +10,25; DSM 9,9..10,0
// op de bakgoot 0,4 m verder). Topgevel aan de oostzijde 0,4 m boven het dak (foto noordoost 1965).
const AW=-1.0,AE=25.3,AN=15.7,AS=.8,aisleRoof=(lift=0)=>[[0,-AS,E+.1+lift+AS*11.2]];
const aisle=roofed(rect(AW,VN-1.2,AE,AN),aisleRoof());
const aisleGable=roofed(rect(AE-.9,VN-.2,AE,AN),aisleRoof(.4));
const aisleLip=[[AW,AN],[AE,AN],[AE,AN+.35],[AW,AN+.35]],AEv=E+.1-AS*(AN-11.2);
const aisleCornice=hull([...ring(rect(AW,AN-.4,AE,AN),AEv-.75),...ring(aisleLip,AEv-.4),...ring(aisleLip,AEv+.1),...ring(rect(AW,AN-.4,AE,AN),AEv+.1)]);

// Consistoriekamer (1853, BAG en AHN): muren u 25,5..33,6, v tot 16,6; schilddak van 45° met 0,4 m overstek, goot
// NAP +6,9 en nok NAP +9,95 (DSM), zuidschild tegen de koormuur.
const CW=25.5,CE=33.6,CN=16.6,CO=.4,CEave=6.9-NAP;
const cr=rect(CW-CO,VN-.4,CE+CO,CN+CO),cplanes=[[0,1,CEave-(VN-.4)],[0,-1,CEave+CN+CO],[1,0,CEave-(CW-CO)],[-1,0,CEave+CE+CO]];
const consistory=union([prism(rect(CW,VN-.4,CE,CN),B,CEave-.2),roofed(cr,cplanes).subtract(prism(cr,B-1,CEave-.2)),
  hull([...ring(rect(CW,VN-.4,CE,CN),CEave-.6),...ring(cr,CEave-.2)])]);

// Steunberen (BAG-contour en foto's): getrapt, met afgeschuinde koppen van 50°. Zuidgevel en koor: 1,1 m diep tot
// 5 m, 0,75 m tot 7,4 m en 0,4 m tot onder de goot (DSM: koppen 2..6 m op de buitenrand); noordbeuk 1,0 en 0,6 m.
const buttress=(c,n,w,stages)=>{const t=[-n[1],n[0]];return union(stages.map(([depth,h])=>{const pts=[];
  for(const s of [-w/2,w/2])for(const d of [-.4,depth])for(const z of [B,h+1.2*(depth-Math.max(d,0))])pts.push([c[0]+t[0]*s+n[0]*d,c[1]+t[1]*s+n[1]*d,z]);return hull(pts)}))};
const bis=(i)=>{const a=normal(body[i-1],body[i]),b=normal(body[i],body[i+1]),l=Math.hypot(a[0]+b[0],a[1]+b[1]);return [(a[0]+b[0])/l,(a[1]+b[1])/l]};
const tall=[[1.1,5.0],[.75,7.4],[.4,9.6]],choirB=[[1.0,5.6],[.65,8.0],[.35,9.9]];
const buttresses=[...[.45,4.6,9.77,14.7,19.6,24.5,29.47,34.43].map(u=>buttress([u,VS],[0,-1],.9,tall)),
  ...[2,3,4,5].map(i=>buttress(body[i],bis(i),.9,choirB)),buttress([34.6,VN],[0,1],.9,choirB),
  ...[4.76,9.85,14.86,19.8].map(u=>buttress([u,AN],[0,1],.9,[[1.0,3.6],[.6,5.8]]))];
// Schuine hoeksteunberen aan de noordbeuk (BAG: 2,4 m uit de muur, foto's noord): kop van de goot tot 1,3 m boven
// maaiveld op 3,3 m (west) en 2,3 m (oost) uit de muur.
const raking=(u,len,w=.9)=>hull([[u-w/2,AN-.4,B],[u+w/2,AN-.4,B],[u-w/2,AN+len,B],[u+w/2,AN+len,B],
  [u-w/2,AN-.4,AEv-.3],[u+w/2,AN-.4,AEv-.3],[u-w/2,AN+len,1.3],[u+w/2,AN+len,1.3]]);
buttresses.push(raking(AW+.45,3.3),raking(AE-.45,2.3));

// Toren: AHN-DSM en BAG: u -6,25..0,95, v 3,15..10,15 (7,2 x 7,0 m), goot NAP +25,2. Onderbouw tot 18 m, daarboven
// 0,2 m ingesprongen met een kraag van 45° (foto's 1965). Spits: klokvormige voet met 0,5 m overstek boven een kraag,
// die op 1,4 m boven de goot overgaat in een vierkant met zijde 6,0 m; achtzijdige naald vanaf NAP +30 (DSM: straal
// 2,3 m) tot de top op NAP +49,3 (DSM 49,1), met de top 0,6 m zuidelijker en 0,2 m oostelijker dan het hart van de
// toren (DSM; de naald staat op foto's iets scheef). Vier dakkapelletjes op de voet, één per zijde.
const TW=-6.25,TE=.95,TS=3.15,TN=10.15,TU=(TW+TE)/2,TV=(TS+TN)/2,TEAVE=25.2-NAP,SB=.2;
const towerBase=prism(rect(TW,TS,TE,TN),B,18);
const towerSet=hull([...ring(rect(TW,TS,TE,TN),17.8),...ring(rect(TW+SB,TS+SB,TE-SB,TN-SB),18.0)]);
const towerTop=prism(rect(TW+SB,TS+SB,TE-SB,TN-SB),17.9,TEAVE);
const oct=(r,z,c=[TU,TV])=>Array.from({length:8},(_,k)=>[c[0]+r*Math.cos(Math.PI/8+k*Math.PI/4),c[1]+r*Math.sin(Math.PI/8+k*Math.PI/4),z]);
const skirt0=rect(TW+SB-.5,TS+SB-.5,TE-SB+.5,TN-SB+.5),skirt1=rect(TU-3,TV-3,TU+3,TV+3);
const spireKraag=hull([...ring(rect(TW+SB,TS+SB,TE-SB,TN-SB),TEAVE-.6),...ring(skirt0,TEAVE-.1),...ring(skirt0,TEAVE)]);
const skirt=hull([...ring(skirt0,TEAVE),...ring(skirt1,TEAVE+1.4)]);
const broach=hull([...ring(skirt1,TEAVE+1.4),...oct(2.45,30-NAP)]);
const needle=hull([...oct(2.45,30-NAP),...oct(1.05,42-NAP,[TU+.1,TV-.35]),[TU+.2,TV-.6,49.3-NAP]]);
const lucarne=(n)=>{const t=[-n[1],n[0]],c=[TU+n[0]*3.5,TV+n[1]*3.5],pts=[],z0=TEAVE+.2,z1=TEAVE+1.9;
  for(const s of [-.45,.45])for(const d of [-1.6,0])for(const z of [z0,z1])pts.push([c[0]+t[0]*s+n[0]*d,c[1]+t[1]*s+n[1]*d,z]);
  const roof=[];for(const d of [-1.6,0]){for(const s of [-.45,.45])roof.push([c[0]+t[0]*s+n[0]*d,c[1]+t[1]*s+n[1]*d,z1]);roof.push([c[0]+n[0]*d,c[1]+n[1]*d,z1+.55])}
  return union([hull(pts),hull(roof)])};
const lucarnes=[[1,0],[-1,0],[0,1],[0,-1]].map(lucarne);

let solid=union([nave,cornice,...dormers,aisle,aisleGable,aisleCornice,consistory,...buttresses,towerBase,towerSet,towerTop,spireKraag,skirt,broach,needle,...lucarnes]);

// Blinde nissen: c midden op de gevel, n uitwendige normaal, w breedte, z0..z1 hoogte, spitsboog van minstens 50°.
const niche=(c,n,w,z0,z1,depth=.35)=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  for(const dd of [-.3,depth])for(const [s,z] of [[-r,z0],[r,z0],[r,z1-1.2*r],[0,z1],[-r,z1-1.2*r]])pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z]);return hull(pts)};
const N=[0,1],Sd=[0,-1],W=[-1,0],Ea=[1,0],cuts=[];
// Zuidgevel (foto's 1965, 2021, 2023): ingang met spitsboog in de westelijke travee met een venster erboven, smallere
// vensters in de travees 2..4 en brede tweelichtvensters in de oostelijke drie travees.
cuts.push(niche([2.5,VS],Sd,1.6,0,3.3,.4),niche([2.5,VS],Sd,1.1,5.2,9.4));
for(const u of [7.2,12.2,17.15])cuts.push(niche([u,VS],Sd,1.4,4.0,9.8));
for(const u of [22.05,27.0,31.95])cuts.push(niche([u,VS],Sd,1.9,3.8,9.9));
// Koorsluiting: grote vensters in de vier schuine zijden, oostzijde blind (foto zuidoost 1965).
const side=(i,w,z0,z1,depth=.4)=>{const p=body[i],q=body[i+1];return niche([(p[0]+q[0])/2,(p[1]+q[1])/2],normal(p,q),w,z0,z1,depth)};
cuts.push(side(1,1.8,4.4,10.0),side(2,1.8,4.4,10.0),side(3,1.6,4.6,9.6,.3),side(4,1.8,4.4,10.0),side(5,1.8,4.4,10.0));
// Noordzijde koor: venster boven de consistoriekamer (foto noordoost 1965).
cuts.push(niche([29.5,VN],N,1.6,7.6,9.8));
// Noordbeuk: vier spitsboogvensters en in de westelijke travee een deur (foto noord 1965).
for(const u of [7.3,12.35,17.3,22.5])cuts.push(niche([u,AN],N,1.6,2.3,5.9));
cuts.push(niche([2.0,AN],N,1.2,0,2.6,.4));
// Consistoriekamer: deur aan de westkant en drie spitsboogvensters in de noordgevel, één in de oostgevel.
cuts.push(niche([26.5,CN],N,1.1,0,2.4,.3));for(const u of [28.4,30.2,32.0])cuts.push(niche([u,CN],N,.95,1.0,3.0,.3));
cuts.push(niche([CE,13.9],Ea,.95,1.0,3.0,.3));
// Toren: galmgat op elke zijde (spitsboog), tweelichtvenster en twee kleine vensters in de westgevel, venster in de
// zuidgevel onder de wijzerplaat.
cuts.push(niche([TW+SB,TV],W,1.3,19.0,21.6,.4),niche([TE-SB,TV],Ea,1.3,19.0,21.6,.4),niche([TU,TS+SB],Sd,1.3,19.0,21.6,.4),niche([TU,TN-SB],N,1.3,19.0,21.6,.4));
cuts.push(niche([TW,TV],W,1.3,13.6,16.4,.4),niche([TW,TV],W,.9,3.0,5.4,.35),niche([TW,TV],W,.9,7.8,10.0,.35),niche([TU,TS],Sd,.9,9.0,11.4,.35));
solid=solid.subtract(union(cuts)).translate([-17,-VC,0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveld: punten op het kerkhof langs beide lange zijden en voor de toren.
const gp=[];for(const x of [-14,-6,2,10,18])gp.push([x,VS-VC-2.2],[x,AN-VC+2.6]);gp.push([TW-17-2,TV-VC-2],[TW-17-2,TV-VC+2]);
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Maartenskerk Kollum',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0079100000357791'],description:'Gotische kerk met schip en vijfzijdig gesloten koor onder één zadeldak, noordbeuk onder een lessenaarsdak, getrapte steunberen, consistoriekamer en westtoren met naaldspits; oorsprong midden op de nok, X-as oost langs de nok.',realWorld:{groundNapM:NAP,eaveNapM:E+NAP,ridgeNapM:+(R+NAP).toFixed(2),aisleEaveNapM:+(AEv+NAP).toFixed(2),towerEaveNapM:TEAVE+NAP,spireTopNapM:49.3,lengthM:+(40.1-TW).toFixed(2),widthM:+(AN-VS).toFixed(2),towerM:[TE-TW,TN-TS]},sources:['https://nl.wikipedia.org/wiki/Maartenskerk_(Kollum)','https://commons.wikimedia.org/wiki/Category:Maartenskerk_(Kollum)','https://www.openstreetmap.org/way/45351105','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0079100000357791','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
