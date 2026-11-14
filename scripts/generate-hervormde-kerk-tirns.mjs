import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Hervormde kerk van Tirns (Súdwest-Fryslân), Tsjerkepaed 14, rijksmonument 39817: een driezijdig gesloten zaalkerk uit
// 1699 (bouwmeester Oeds Yges, in opdracht van grietman Burmania) op een verhoogd kerkhof met gracht; de westgevel en de
// houten dakruiter erboven zijn van 1827 (BAG-bouwjaar 1800). Steil zadeldak van 54 graden met een drievlakkig schild
// boven de oostsluiting; de dakruiter heeft een vierkante, deels met lei beklede onderbouw met klokwijzerplaat en een
// kroonlijst, een open achtkante lantaarn met eigen kroonlijst en een achtkant koepeldak (Wikipedia, Reliwiki, foto's RCE
// 2008 van alle kanten).
// Gebouwstelsel: u langs de as naar het oosten (1,3 graden in RD: de nok in de 3D BAG loopt op 1,28 graden, de nok in
// het AHN-DSM ligt over de hele lengte op dezelfde v bij 1,3 graden; de BAG-langsmuren lopen op 0,5 en 3,1 graden),
// v 90 graden linksom (naar het noorden), (u, v) = (0, 0) op RD 171016,00, 563597,50 onder de nok, wat ook de oorsprong
// van het model is. Alle hoogtes in NAP; het maaiveld rond de kerk ligt op NAP +1,6 tot 1,7 (AHN dtm_05m); het model
// staat op NAP +1,65.
const slug='hervormde-kerk-tirns',deg=1.3,rad=deg*Math.PI/180,O=[171016.0,563597.5],G0=1.65,B=G0-.3;
const axis=[+Math.cos(rad).toFixed(5),+Math.sin(rad).toFixed(5)];
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Dakvlak dat vanaf een gootlijn door (u0, v0) met buitennormaal (nu, nv) en goothoogte z0 met helling k naar binnen stijgt.
const eave=(u0,v0,nu,nv,z0,k)=>{const l=Math.hypot(nu,nv),a=-k*nu/l,b=-k*nv/l;return [a,b,z0-a*u0-b*v0]};
// Convexe veelhoek (linksom) per zijde d[i] naar buiten verschoven, hoeken als snijpunt van de verschoven zijden.
const offsetPoly=(P,d)=>{const n=P.length,L=P.map((p,i)=>{const q=P[(i+1)%n],dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy),nx=dy/l,ny=-dx/l;
  return {p:[p[0]+nx*d[i],p[1]+ny*d[i]],r:[dx,dy]}});
  return P.map((_,i)=>{const a=L[(i+n-1)%n],b=L[i],det=a.r[0]*b.r[1]-a.r[1]*b.r[0],t=((b.p[0]-a.p[0])*b.r[1]-(b.p[1]-a.p[1])*b.r[0])/det;return [a.p[0]+a.r[0]*t,a.p[1]+a.r[1]*t]})};
// Plattegrond (BAG, symmetrisch rond de nok gemaakt): langsmuren op v = -3,85 en 3,85 (7,7 m; BAG 7,3-7,9, AHN-goten op
// ±4,1 met de overstek), westgevel op u = -8,35 (BAG -8,2 tot -8,3), driezijdige sluiting met de oostwand op u = 9,25 van
// v = -1,85 tot 1,85 (BAG 9,2-9,3; v -2,0 tot 1,7) en schuine zijden vanaf u = 6,0 (BAG 5,8 en 6,2).
const W=4-.15,UW=-8.35,UC=6.0,UE=9.25,VE=1.85;
const FP=[[UW,-W],[UC,-W],[UE,-VE],[UE,VE],[UC,W],[UW,W]];
// Dak (3D BAG LoD2.2 en AHN): nok op NAP +11,74 (3D BAG 11,80-11,82, AHN 11,5-11,7), goot op de muur op NAP +6,5
// (3D BAG 6,37-6,74), dus helling 1,36 (53,7 graden; 3D BAG 53,3-54,5). Het schild boven de sluiting is steiler: 1,48
// (56 graden; 3D BAG 54,3-56,1, AHN 1,4-1,5 m per meter); de nok eindigt daardoor op u = 5,7 (AHN 5,5-6,0).
const RIDGE=11.74,EV=6.5,K=(RIDGE-EV)/W,KE=1.48;
const PLANES=[eave(0,-W,0,-1,EV,K),eave(UC,-W,W-VE,-(UE-UC),EV,KE),eave(UE,0,1,0,EV,KE),eave(UC,W,W-VE,UE-UC,EV,KE),eave(0,W,0,1,EV,K)];
const nave=trim(prism(FP,B,RIDGE+1),PLANES);
// Overstek met witte gootlijst (foto's): 0,2 m buiten de langsmuren en de sluiting, niet over de westgevel; een kraag van
// 45 graden vanaf NAP +5,8 op de muur, boord van NAP +6,0 tot het dakvlak (6,23).
const OV=.2,OFP=offsetPoly(FP,[OV,OV,OV,OV,OV,0]);
const eaves=union([trim(prism(OFP,6.0,RIDGE+1),PLANES),hull([...FP.map(([u,v])=>[u,v,5.8]),...OFP.map(([u,v])=>[u,v,6.0])])]);
// Dakruiter boven de westgevel (foto's van noord en west, schaal op de nok; AHN tot NAP +16,6, 3D BAG 16,9): vierkante
// onderbouw van 2,1 m, met de westzijde in het vlak van de gevel, tot NAP +13,41; kroonlijst 0,33 m rondom op een kraag
// van 45 graden, tot NAP +14,15 (AHN-randen 13,4-13,7); achtkante lantaarn van 1,47 m over de vlakken tot NAP +15,56,
// kroonlijst 0,19 m rondom tot NAP +16,09, achtkant koepeldak tot NAP +16,65.
const TU0=UW,TU1=UW+2.1,TC=(TU0+TU1)/2,TH=1.05,CO=.33;
const base=prism(rect(TU0,-TH,TU1,TH),9.8,13.41);
const sq=(h,z)=>[[TC-h,-h,z],[TC+h,-h,z],[TC+h,h,z],[TC-h,h,z]];
const cornice=union([hull([...sq(TH,13.41),...sq(TH+CO,13.74)]),prism(rect(TC-TH-CO,-TH-CO,TC+TH+CO,TH+CO),13.73,14.15)]);
const oct=(apothem,z)=>{const r=apothem/Math.cos(Math.PI/8);return Array.from({length:8},(_,k)=>{const a=Math.PI/8+k*Math.PI/4;return [TC+r*Math.cos(a),r*Math.sin(a),z]})};
const lantern=hull([...oct(.735,14.1),...oct(.735,15.56)]);
const lanternCornice=union([hull([...oct(.735,15.56),...oct(.925,15.75)]),hull([...oct(.925,15.74),...oct(.925,16.09)])]);
const domeRoof=hull([...oct(.72,16.08),...oct(.62,16.35),...oct(.38,16.55),...oct(.12,16.65)]);
// Vensters en deuren als blinde nissen met een spitse top van 45 graden (de rondbogen zouden een overhang geven).
// niche: breedte langs de gevel, diepte naar binnen vanaf 0,1 m buiten de gevel; n is de buitennormaal.
const niche=(x,y,w,z0,z1,n,depth=.4)=>{const r=w/2,p=[];for(const [a,b] of [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]])for(const d of [0,depth])p.push([a,d,b]);
  const l=Math.hypot(n[0],n[1]);return hull(p).rotate([0,0,Math.atan2(n[0],-n[1])*180/Math.PI]).translate([x+n[0]/l*.1,y+n[1]/l*.1,0])};
// Rond venster in de westgevel als ruit (schuine zijden van 45 graden).
const diamondW=(v,zc,r,depth=.35)=>hull([UW-.1,UW+depth].flatMap(u=>[[u,v,zc-r],[u,v,zc+r],[u,v-r,zc],[u,v+r,zc]]));
const N=[0,1],S=[0,-1],cuts=[];
// Langsgevels (foto's RCE, 50 px/m): rondboogvensters van 1,3 m breed, NAP +3,3 tot 5,75 (in werkelijkheid tot ca. 6,0,
// onder de gootlijst afgetopt); noord op u = -3,4 en 1,9 met een rondboogdeur van 1,3 m op u = -6,7 (tot NAP +4,0), zuid
// op u = -4,2 en 0,8; in elke schuine zijde van de sluiting één venster in het midden; de oostwand is blind.
for(const u of [-3.4,1.9])cuts.push(niche(u,W,1.3,3.3,5.75,N));
for(const u of [-4.2,.8])cuts.push(niche(u,-W,1.3,3.3,5.75,S));
cuts.push(niche(-6.7,W,1.3,G0+.1,4.0,N,.45));
for(const s of [-1,1])cuts.push(niche((UC+UE)/2,s*(W+VE)/2,1.3,3.3,5.75,[W-VE,s*(UE-UC)]));
// Westgevel (frontale foto, 39 px/m): twee ronde vensters van 0,85 m op v = ±1,33 met het midden op NAP +3,1, en een
// halfrond venster van 2,4 m breed in de top (NAP +7,9 tot 9,1) als driehoekige nis.
for(const s of [-1,1])cuts.push(diamondW(s*1.33,3.1,.42));
cuts.push(hull([UW-.1,UW+.4].flatMap(u=>[[u,-1.2,7.9],[u,1.2,7.9],[u,0,9.1]])));
const solid=union([nave,eaves,base,cornice,lantern,lanternCornice,domeRoof]).subtract(union(cuts)).translate([0,0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,75 m buiten de gevels: langs beide langsmuren, voor de westgevel, de oostwand en de schuine zijden.
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Hervormde Kerk Tirns',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:[[-7,-4.6],[-2,-4.6],[3,-4.6],[-7,4.6],[-2,4.6],[3,4.6],[-9.1,-2],[-9.1,2],[10,0],[8.2,-3.4],[8.2,3.4]],
  replacesBuildings:['NL.IMBAG.Pand.0683100000292087'],
  description:'Hervormde kerk van Tirns (1699, westgevel en dakruiter 1827): driezijdig gesloten zaalkerk onder een zadeldak van 54 graden met een drievlakkig schild boven de sluiting, overstek met gootlijst, rondboogvensters en deur als nissen, westgevel met twee ronde vensters en een halfrond venster in de top, houten dakruiter met vierkante onderbouw, kroonlijst, achtkante lantaarn en achtkant koepeldak; X langs de as naar het oosten, Y naar het noorden, oorsprong op RD 171016,00, 563597,50 onder de nok op het maaiveld (NAP +1,65).',
  realWorld:{groundNapM:G0,ridgeNapM:RIDGE,eavesNapM:EV,roofPitchDeg:53.7,apseRoofPitchDeg:56,dakruiterCorniceNapM:14.15,lanternTopNapM:16.09,domeTopNapM:16.65,churchM:[+(UE-UW).toFixed(2),2*W],built:1699,westFrontAndDakruiter:1827,builder:'Oeds Yges',bagBouwjaar:1800,rijksmonument:39817},
  sources:['https://nl.wikipedia.org/wiki/Kerk_van_Tirns','https://reliwiki.nl/index.php/Tirns,_Tsjerkepaed_14_-_Hervormde_Kerk','https://monumentenregister.cultureelerfgoed.nl/monumenten/39817','https://commons.wikimedia.org/wiki/File:Overzicht_van_de_noordgevel_met_dakruiter,_kerkhof_op_de_voorgrond_-_Tirns_-_20399815_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Overzicht_van_de_westgevel_met_dakruiter_en_zicht_op_het_kerkhof_-_Tirns_-_20399803_-_RCE.jpg','https://www.openstreetmap.org/way/293004308','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0683100000292087','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
