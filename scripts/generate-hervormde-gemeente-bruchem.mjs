import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Hervormde Kerk aan het Kerkplein 1 in Bruchem (gemeente Zaltbommel): rijksmonument 23613. Gepleisterde eenbeukige gotische
// kerk: schip mogelijk van ca. 1300, hoger koor (14e eeuw) met een driezijdige sluiting, steunberen en een vierkant
// klokkentorentje met ingesnoerde achtkante spits op het koordak (klok van Van Trier, 1650), en een rechthoekige 15e-eeuwse
// kapel aan de zuidzijde. Bij de verbouwing van 2005-2006 is het schip naar het westen verlengd met een iets lagere kap
// (drie rechthoekige vensters in de noordgevel) en kwam er een zuidvleugel met een topgevel naar het Kerkplein, waarvoor het
// ingangsportaal van ca. 1800 met zijn ingezwenkte gevel is verplaatst (Reliwiki, rijksmonumentenregister, DBNL, RCE-foto's
// 1930-2005, Commons-foto's 2007-2018, AHN, 3D BAG, BAG). BAG-bouwjaar 1645.
// Gebouwstelsel: u langs de nok van west naar oost (5,7 graden in RD: alle BAG-gevels), v 90 graden linksom (noordnoordwest),
// (u, v) = (0, 0) op de zuidwesthoek van het schip, RD 144665,37, 422034,48. De oorsprong van het model ligt op (14, 4,1) in het
// schip. Alle hoogtes in NAP; het maaiveld loopt van NAP +4,25 (west, zuid) naar +3,8 (oost) (AHN dtm_05m), het model staat
// op NAP +4,0.
const slug='hervormde-gemeente-bruchem',deg=5.7,rad=deg*Math.PI/180,G0=4.0,B=G0-.3,U0=14,V0=4.1;
const C0=[144665.37,422034.48],ax=[Math.cos(rad),Math.sin(rad)],nx=[-ax[1],ax[0]];
const O=[+(C0[0]+U0*ax[0]+V0*nx[0]).toFixed(2),+(C0[1]+U0*ax[1]+V0*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// Dakvlak z = a u + b v + c; het prisma wordt boven elk vlak afgesneden.
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Dakvlak dat op de lijn door p0 de hoogte z0 heeft en met helling k stijgt tegen de buitennormaal n in.
const edgePlane=(p0,n,k,z0)=>{const l=Math.hypot(n[0],n[1]),a=n[0]/l,b=n[1]/l;return [-k*a,-k*b,z0+k*(a*p0[0]+b*p0[1])]};
// Zadeldak met de nok evenwijdig aan u (op v = rv) of aan v (op u = ru), nokhoogte rz en helling k.
const ridgeV=(rv,rz,k)=>[[0,k,rz-k*rv],[0,-k,rz+k*rv]];
const ridgeU=(ru,rz,k)=>[[k,0,rz-k*ru],[-k,0,rz+k*ru]];
const sq=(cu,cv,h,z)=>[[cu-h,cv-h,z],[cu+h,cv-h,z],[cu+h,cv+h,z],[cu-h,cv+h,z]];

// Schip (BAG): zuidmuur op v = 0, noordmuur op v = 8,2, westgevel op u = 0, tot het koor op u = 20,74. Zadeldak van 53 graden
// (3D BAG 1,33-1,36 per m, AHN) met de nok op v = 4,1. Het oude deel (u = 10,9 tot 20,74) heeft de nok op NAP +15,45 (AHN
// 15,1-15,5, 3D BAG 15,47); de westelijke verlenging van 2006 ligt 0,3 m lager (3D BAG 15,15), dus met lagere goten.
const NW=8.2,RV=4.1,KN=1.3,NE=20.74;
const naveW=trim(prism(rect(0,0,11.0,NW),B,17),ridgeV(RV,15.15,KN));
const naveE=trim(prism(rect(10.9,0,NE,NW),B,17),ridgeV(RV,15.45,KN));

// Koor (BAG): muren op v = 0,28 en 8,11, van het schip tot u = 29,0, met een driezijdige sluiting tot u = 31,6. Zadeldak van
// 57 graden (3D BAG 1,53 per m) vanaf de goten op NAP +11,45 (3D BAG 11,2-11,7), nok op +17,44 (AHN 17,2-17,5). De sluiting
// onder drie schilden van 62 graden (3D BAG 1,82-2,05 per m), waardoor de nok bij u = 28,4 eindigt (3D BAG 28,5-28,9). De
// westgevel van het koor steekt boven het schip uit (met het uurwerk).
const CS=.28,CN=8.11,CV=(CS+CN)/2,ZE=11.45,KC=1.53,KA=1.9;
const apse=[[29.0,CS],[31.6,CV-1.945],[31.6,CV+1.945],[29.0,CN]];
const choirPoly=[[20.6,CS],...apse,[20.6,CN]];
const facetNormal=(p,q)=>[q[1]-p[1],-(q[0]-p[0])];
const apsePlanes=apse.slice(0,-1).map((p,i)=>edgePlane(p,facetNormal(p,apse[i+1]),KA,ZE));
const choirRidge=ZE+KC*(CN-CS)/2;
const choir=trim(prism(choirPoly,B,20),[...ridgeV(CV,choirRidge,KC),...apsePlanes]);

// Zuidvleugel van 2006 (BAG): u = 1,25 tot 9,95, tot v = -8,27, met de nok noord-zuid op u = 5,6 en NAP +14,4 en dakvlakken van
// 47,5 graden (3D BAG 1,1 per m, AHN 14,1-14,4); topgevel naar het zuiden. De nok loopt door tot in het dak van het schip.
const wing=trim(prism(rect(1.25,-8.27,9.95,RV),B,16),ridgeU(5.6,14.4,1.1));
// Ingangsportaal van ca. 1800 voor de topgevel (BAG: u = 3,35 tot 7,85, 1,06 m diep): muren tot NAP +8,7 en een ingezwenkte
// gevel tot +11,0 (AHN 9,5-11,0; vorm van de foto's van 1930 en 1974). Profiel in (u, z), geëxtrudeerd over de diepte.
const portalProfile=[[3.35,B],[7.85,B],[7.85,8.7],[7.35,9.0],[6.95,9.7],[6.6,10.3],[6.3,10.75],[6.2,11.0],[5.0,11.0],[4.9,10.75],[4.6,10.3],[4.25,9.7],[3.85,9.0],[3.35,8.7]];
// Het profiel is hol-bol, dus geëxtrudeerd in plaats van een omhulsel: draaien om X zet (u, z, d) op (u, -d, z).
const portal=prism(portalProfile,0,1.43).rotate([90,0,0]).translate([0,-7.9,0]);

// Verbindingsbouw met plat dak (BAG, 3D BAG en AHN: NAP +7,5) tussen de zuidvleugel en de kapel.
const link=prism(rect(9.9,-4.56,15.25,.2),B,7.5);

// Kapel aan de zuidzijde (15e eeuw; BAG): u = 15,18 tot 21,97, tot v = -5,94, zadeldak noord-zuid met de nok op u = 18,58 en
// NAP +13,3 (3D BAG 13,3, AHN 13,1-13,2), dakvlakken van 50 graden (3D BAG 1,16-1,25), goten op +9,2; topgevel naar het zuiden.
const chapel=trim(prism(rect(15.18,-5.94,21.97,4.0),B,15),ridgeU(18.58,13.3,1.2));

// Steunberen (BAG 0,55-0,95 m breed en 0,6-1,0 m diep, hier 0,9 m breed; foto's: afzaat met leien kap halverwege, schuine
// kap onder de goot): koor zuid op u = 25,38, noord op u = 24,93 en op de overgang naar het schip (u = 21,0), op de vier
// hoekpunten van de sluiting, en twee haaks op elke zuidhoek van de kapel.
const buttress=(u,v,n,{w=.9,d0=1.0,d1=.6,zm=G0+3.8,zt=10.9}={})=>{const l=Math.hypot(n[0],n[1]),a=[n[0]/l,n[1]/l],t=[-a[1],a[0]],p=[];
  for(const s of [-w/2,w/2])for(const [o,z] of [[-.3,B],[d0,B],[d0,zm],[d1,zm+(d0-d1)],[d1,zt-d1],[-.3,zt+.3]])p.push([u+t[0]*s+a[0]*o,v+t[1]*s+a[1]*o,z]);return hull(p)};
const unit=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};
const vertexNormal=i=>{const p=apse[i],nIn=i>0?unit(facetNormal(apse[i-1],p)):[0,-1],nOut=i<apse.length-1?unit(facetNormal(p,apse[i+1])):[0,1];return [nIn[0]+nOut[0],nIn[1]+nOut[1]]};
const cb={zm:G0+3.0,zt:8.6,d0:.85,d1:.5};
const buttresses=union([buttress(25.38,CS,[0,-1]),buttress(24.93,CN,[0,1]),buttress(21.0,NW,[0,1]),
  ...apse.map((p,i)=>buttress(p[0],p[1],vertexNormal(i))),
  buttress(15.7,-5.94,[0,-1],cb),buttress(15.18,-5.5,[-1,0],cb),buttress(21.45,-5.94,[0,-1],cb),buttress(21.97,-5.5,[1,0],cb)]);

// Klokkentorentje op de koornok (AHN: top van de voet NAP +18,6 over 1,6 m, galmverdieping tot +20,3, spits tot circa +24,2
// in het AHN; foto's: spits 2,7 keer zo hoog als voet en galmverdieping samen boven de nok): vierkante leien voet van 1,6 m,
// galmverdieping van 1,4 m met galmgaten als nissen, een kraag, en een ingesnoerde achtkante spits tot NAP +25,0.
const DU=24.9,DV=CV,oct=(r,z)=>Array.from({length:8},(_,k)=>{const a=Math.PI/8+k*Math.PI/4;return [DU+r*Math.cos(a),DV+r*Math.sin(a),z]});
const ridgeTurret=union([prism(rect(DU-.8,DV-.8,DU+.8,DV+.8),15.5,18.6),prism(rect(DU-.7,DV-.7,DU+.7,DV+.7),18.55,20.1),
  hull([...sq(DU,DV,.7,20.05),...sq(DU,DV,.85,20.3)]),hull([...sq(DU,DV,.85,20.29),...oct(.75,20.6)]),
  hull([...oct(.75,20.55),...oct(.38,21.6)]),hull([...oct(.38,21.55),[DU,DV,25.0]])]);

// Dakkapellen op het noordvlak van het koor (foto's 2005-2018: twee, circa 1 m breed) en schoorstenen (AHN-pieken: op de
// westgevel van het schip, op de overgang naar het verlengde deel en op de westgevel van het koor).
const roofC=v=>choirRidge-KC*Math.abs(v-CV);
const dormer=u=>{const v0=5.6,v1=6.9,z0=roofC(v1)-.3,zt=roofC(v0)+.5;return union([prism(rect(u-.5,v0,u+.5,v1),z0,zt),
  hull([[u-.5,v0,zt-.01],[u+.5,v0,zt-.01],[u+.5,v1,zt-.01],[u-.5,v1,zt-.01],[u,v0,zt+.5],[u,v1,zt+.5]])])};
const chimneys=union([prism(rect(.3,RV-.45,1.2,RV+.45),14,16.0),prism(rect(10.6,RV-.45,11.5,RV+.45),14,16.2),prism(rect(20.65,4.4,21.55,5.3),15,17.9)]);

// Vensters, deuren en nissen. niche: breedte langs de gevel, diepte naar binnen vanaf 0,1 m buiten de gevel, spitse top van
// 45 graden (flat=true: rechthoekig); n is de buitennormaal.
const niche=(x,y,w,z0,z1,n,depth=.4,flat=false)=>{const r=w/2,p=[];for(const [a,b] of flat?[[-r,z0],[r,z0],[r,z1],[-r,z1]]:[[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]])for(const d of [0,depth])p.push([a,d,b]);
  const l=Math.hypot(n[0],n[1]);return hull(p).rotate([0,0,Math.atan2(n[0],-n[1])*180/Math.PI]).translate([x+n[0]/l*.1,y+n[1]/l*.1,0])};
const S=[0,-1],N=[0,1];
const cuts=[];
// Schip noord: drie rechthoekige vensters in de verlenging, twee hoge rondboogvensters in het oude deel (foto's 2007-2018).
for(const u of [2.7,5.5,8.3])cuts.push(niche(u,NW,1.0,G0+1.6,G0+4.0,N,.35,true));
for(const u of [13.6,17.6])cuts.push(niche(u,NW,1.3,G0+2.6,G0+6.2,N));
// Koor: hoge vensters tussen de steunberen (noord één venster en één blindnis), in elk vlak van de sluiting, en de deur onder
// het venster in het oostvlak.
for(const u of [23.4,27.3])cuts.push(niche(u,CS,1.3,G0+2.8,G0+6.6,S));
for(const u of [23.0,26.9])cuts.push(niche(u,CN,1.3,G0+2.8,G0+6.6,N));
apse.slice(0,-1).forEach((p,i)=>{const q=apse[i+1],m=[(p[0]+q[0])/2,(p[1]+q[1])/2],n=facetNormal(p,q);
  cuts.push(niche(m[0],m[1],1.3,G0+(i===1?3.3:2.8),G0+6.6,n));if(i===1)cuts.push(niche(m[0],m[1],1.2,G0+.4,G0+2.7,n,.5,true))});
// Kapel: rondboogvenster in de zuidelijke topgevel (foto 1974). Portaal: rondboogdeur.
cuts.push(niche(18.58,-5.94,1.3,G0+2.0,G0+5.6,S));
cuts.push(niche(5.6,-9.33,2.3,G0+.05,G0+3.4,S,.5));
// Klokkentorentje: galmgaten aan vier zijden.
for(const [x,y,n] of [[DU,DV-.7,S],[DU,DV+.7,N],[DU-.7,DV,[-1,0]],[DU+.7,DV,[1,0]]])cuts.push(niche(x,y,.6,18.8,19.9,n,.3));

const solid=union([naveW,naveE,choir,wing,portal,link,chapel,buttresses,ridgeTurret,dormer(23.3),dormer(26.6),chimneys])
  .subtract(union(cuts)).translate([-U0,-V0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,5-1 m buiten de gevels (modelcoördinaten): west van schip en zuidvleugel, langs de noordgevel, voor de
// sluiting, langs de zuidgevel van het koor, voor de kapel, de verbindingsbouw en het portaal.
const gp=[[-.8,2],[-.8,6.5],[4,9],[12,9],[19,9],[27,8.9],[32.4,4.2],[30.3,-.3],[23.5,-.6],[18.6,-6.8],[12.5,-5.3],[5.6,-10.0],[.5,-4]]
  .map(([u,v])=>[+(u-U0).toFixed(2),+(v-V0).toFixed(2)]);
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Hervormde Kerk Bruchem',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.0297100000003473'],
  description:'Hervormde Kerk aan het Kerkplein in Bruchem: gepleisterde eenbeukige gotische kerk met een schip onder een zadeldak van 53 graden (in 2006 naar het westen verlengd), een hoger koor met steunberen, dakkapellen en een driezijdige sluiting onder drie schilden, een vierkant klokkentorentje met ingesnoerde achtkante spits op de koornok, de 15e-eeuwse kapel en de zuidvleugel van 2006 met topgevels naar het zuiden, het verplaatste ingangsportaal van ca. 1800 met ingezwenkte gevel en een platte verbindingsbouw; X langs de nok van west naar oost, Y naar het noordnoordwesten, oorsprong in het schip op het maaiveld (NAP +4,0).',
  realWorld:{groundNapM:G0,naveRidgeNapM:[15.15,15.45],naveEavesNapM:[+(15.15-KN*RV).toFixed(2),+(15.45-KN*RV).toFixed(2)],navePitchDeg:52.4,choirRidgeNapM:+choirRidge.toFixed(2),choirEavesNapM:ZE,choirPitchDeg:56.8,apsePitchDeg:62.2,wingRidgeNapM:14.4,chapelRidgeNapM:13.3,linkRoofNapM:7.5,portalTopNapM:11.0,turretTopNapM:25.0,churchM:[31.6,NW],built:'schip ca. 1300, koor 14e eeuw, kapel 15e eeuw, portaal ca. 1800, verlenging en zuidvleugel 2006; BAG-bouwjaar 1645'},
  sources:['https://reliwiki.nl/index.php/Bruchem,_Kerkplein_1_-_Hervormde_Kerk','https://monumentenregister.cultureelerfgoed.nl/monumenten/23613','https://dbnl.org/tekst/sten009monu05_01/sten009monu05_01_0044.php','https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_Bruchem','https://commons.wikimedia.org/wiki/File:Bruchem_-_Hervormde_Kerk.jpg','https://commons.wikimedia.org/wiki/File:NHkerk_Bruchem.JPG','https://commons.wikimedia.org/wiki/File:Exterieur_naar_het_oosten_-_Bruchem_-_20044427_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Exterieur_-_Bruchem_-_20044437_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Exterieur_NOORDGEVEL,_TIJDENS_RESTAURATIE_-_Bruchem_-_20268935_-_RCE.jpg','https://www.openstreetmap.org/way/272678102','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0297100000003473','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
