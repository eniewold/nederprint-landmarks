import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Koepelkerk Leeuwarden (Vredeman de Vriesstraat 24a; 1923, Tjeerd Kuipers; gereformeerde kerk, sinds 2015 Koepeltheater;
// rijksmonument 520002). Centraalbouw op een vijfhoek: twee wanden aan weerszijden van het liturgisch centrum (achter) lopen
// tot onder de koepel door, de drie andere zijden openen naar twee transepten en een kort schip, alle drie met een topgevel
// met roosvenster. Boven de bogen gaat de vijfhoek over in een tienhoek met afwisselend lange en korte zijden (4 en 3
// vensters) onder een tienzijdige koperen koepel. Naast het schip twee trappenhuizen met een halfrond eind en koperen dak,
// voor het schip een tochtportaal onder een zadeldak; achter de vergaderzaal (een laag) en de kosterswoning (drie lagen,
// deels onder een steil schilddak).
// Gebouwstelsel: x naar het oosten en y naar de voorgevel (noorden), 1,0 graad linksom gedraaid t.o.v. RD (gemeten op de
// BAG-gevels van schip en trappenhuizen); oorsprong in het hart van de koepel (AHN-bolfit) op de as van het schip, op
// maaiveld NAP +0,88 (AHN dtm_05m rondom 0,82-0,94). Hoogtes z = NAP - 0,88.
const slug='koepelkerk-leeuwarden',B=-.3,O=[183210.766,579411.605],deg=1.0,axis=[+Math.cos(deg*Math.PI/180).toFixed(5),+Math.sin(deg*Math.PI/180).toFixed(5)];
const R=Math.PI/180,c18=Math.cos(18*R),s18=Math.sin(18*R);
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const ring=(pts,z)=>pts.map(([x,y])=>[x,y,z]);
const mirror=(m)=>m.mirror([1,0,0]);
// Vijfhoek (punt naar achteren): apothema 8,15 m (BAG-gevels van de achterwanden en de aanzet van de transepten);
// zijden met normaal 18 (oosttransept), 90 (schip), 162 (westtransept), 234 en 306 graden (achterwanden).
const AP=8.15,pent=[270,342,54,126,198].map(a=>[AP/Math.cos(36*R)*Math.cos(a*R),AP/Math.cos(36*R)*Math.sin(a*R)]);
// Tamboer: tienhoek met de lange zijden (40,8 graden) op de vijfhoekzijden en de korte zijden (31,2 graden) over de
// afgestoken hoeken, lengteverhouding 4 : 3 zoals de vensters; hoekpuntstraal 8,70 m (AHN-rand van de koepel 8,2-8,5).
const RV=AP/Math.cos(20.4*R),decaAng=[];for(let k=0;k<5;k++)decaAng.push(18+72*k-20.4,18+72*k+20.4);
const deca=decaAng.map(a=>[RV*Math.cos(a*R),RV*Math.sin(a*R)]);
// Hoogtes uit AHN dsm_05m en 3D BAG LoD2.2: nok schip en transepten NAP +15,05, dakhelling 0,62 (32 graden); vlakke hoeken
// van de vijfhoek NAP +14,75; tamboer tot NAP +18,0; koepel = bol met straal 8,47 m en middelpunt NAP +15,28 (fit op het
// DSM binnen 7,3 m, rms 0,08 m), top NAP +23,75.
const RIDGE=14.17,S=.62,PENT=13.87,DRUM=17.12,SPH=[14.40,8.47];
// Kernvolume: vijfhoek tot de vlakke hoeken (de voorste hoeken liggen onder de schilddaken naast het schip), tamboer,
// gootlijst van 0,3 m op een kraag van 45 graden, en de koepel als omhulsel van tienhoeken op de bol (tien vlakke gores).
const core=prism(pent,B,PENT).trimByPlane([0,-1,0],-4);
const drum=prism(deca,B,DRUM);
const cornice=hull([...ring(deca,DRUM-.3),...ring(deca.map(([x,y])=>[x*1.035,y*1.035]),DRUM)]);
const r0=Math.sqrt(SPH[1]**2-(DRUM-SPH[0])**2),domePts=[];
for(let i=0;i<=14;i++){const z=DRUM+(SPH[0]+SPH[1]-DRUM-.05)*(1-Math.cos(i/14*Math.PI/2)),r=Math.sqrt(Math.max(SPH[1]**2-(z-SPH[0])**2,0)),f=.98*r/r0;domePts.push(...ring(deca.map(([x,y])=>[x*f,y*f]),z))}
domePts.push([0,0,SPH[0]+SPH[1]]);
const dome=hull(domePts);
// Schip: muren x = +-5,10 (BAG), voorgevel y = 17,70, zadeldak langs de as; topgevel 0,4 m boven het dak (natuursteen
// beitelingen als doorlopende rand, treden < 0,9 m).
const NW=5.1,NL=17.7;
const nave=trim(prism(rect(-NW,0,NW,NL),B,30),[[S,0,RIDGE],[-S,0,RIDGE]]);
const naveGable=trim(prism(rect(-NW,NL-.9,NW,NL),B,30),[[S,0,RIDGE+.4],[-S,0,RIDGE+.4]]);
// Transept (oost; west gespiegeld) in een eigen stelsel: d langs de as op 18 graden, p dwars. Topgevel op d = 13,92 m,
// breedte 11,84 m = een vijfhoekzijde (BAG-gevel 11,8 m), zelfde nok en helling als het schip, goot NAP +11,4.
const TD=13.92,TW=5.92;
const transeptLocal=union([trim(prism(rect(0,-TW,TD,TW),B,30),[[0,S,RIDGE],[0,-S,RIDGE]]),trim(prism(rect(TD-.9,-TW,TD,TW),B,30),[[0,S,RIDGE+.4],[0,-S,RIDGE+.4]])]);
// Hoekbouw tussen schip en transept (galerijen): voorgevel y = 13,30 boven het trappenhuis, zijgevel op d18 = 13,12
// (BAG), schilddak met twee vlakken van 0,58 (30 graden) die van de tamboer aflopen naar voren en langs de transeptas,
// met een graat op 54 graden en kilgoten tegen schip en transept (3D BAG-vlakken 319/326, AHN-goot NAP +11,1-11,4).
const HC=18.02,SC=.58;
const corner=trim(prism([[0,0],[12.48,4.05],[10.65,9.67],[9.47,13.3],[0,13.3]],B,30),[[0,-SC,HC],[-SC*c18,-SC*s18,HC]]);
// Trappenhuis: rechthoek x 5,10-9,65, y 11,56-15,09 met halfrond eind (straal 1,77) naar buiten; koperen dak van
// de goot NAP +6,4 tot een nok NAP +8,2 tegen de hoekbouw (3D BAG 308/321/329/335).
const ST=[9.65,13.33,1.77],stairPoly=[[5.1,11.56],[ST[0],11.56]];
for(let k=1;k<12;k++){const a=-Math.PI/2+k*Math.PI/12;stairPoly.push([ST[0]+ST[2]*Math.cos(a),ST[1]+ST[2]*Math.sin(a)])}
stairPoly.push([ST[0],15.09],[5.1,15.09]);
const stair=union([prism(stairPoly,B,5.52),hull([...ring(stairPoly,5.52),[5.1,ST[1],7.32],[ST[0],ST[1],7.32]])]);
// Tochtportaal: x +-2,90, tot y = 20,25 (BAG), goot NAP +4,9, nok NAP +6,6 (3D BAG 291/331, helling 0,58).
const porch=trim(prism(rect(-2.9,17,2.9,20.25),B,30),[[.58,0,5.72],[-.58,0,5.72]]);
// Vergaderzaal en kosterswoning achter de kerk: platte daken als blokken op hun hoogte (3D BAG-dakvlakken, vereenvoudigd),
// het middendeel van de kosterswoning onder een steil afgeknot schilddak (vlakken 311/314/318, plat bovenvlak NAP +13,2).
const flat=[
  [3.72,[[-6.6,-4.2],[-11.0,-2.2],[-12.3,-5.6],[-11.1,-8.9],[-9.5,-8.6],[-7.3,-8.5],[-4.0,-6.6]]],
  [5.32,[[-4.0,-6.6],[-7.3,-8.5],[-9.5,-8.6],[-9.3,-9.0],[-15.1,-11.3],[-12.8,-17.9],[-3.7,-14.3],[-5.8,-8.6]]],
  [8.95,[[-2.2,-7.6],[-4.0,-6.6],[-5.8,-8.6],[-3.7,-14.3],[-0.7,-13.4],[-2.5,-10.1]]],
  [8.42,[[5.5,-13.7],[1.5,-15.0],[0.3,-15.4],[-0.3,-15.2],[0.0,-17.6],[6.8,-17.0],[6.8,-16.3]]],
  [4.27,[[9.2,-2.6],[5.4,-5.2],[2.8,-7.4],[3.9,-9.6],[5.5,-13.7],[6.7,-16.4],[8.1,-14.3],[6.5,-8.3],[10.5,-5.3]]],
  [5.47,[[8.1,-14.3],[13.6,-14.2],[14.9,-10.2],[17.2,-5.2],[15.1,-1.0],[9.2,-2.6],[10.5,-5.3],[6.5,-8.3]]],
  [4.22,[[13.6,-14.2],[15.3,-16.3],[14.9,-10.2]]],
];
const annex=flat.map(([z,p])=>prism(p,B,z));
const koster=trim(prism([[-2.6,-7.6],[3.0,-7.6],[3.9,-9.6],[5.5,-13.7],[0.3,-15.4],[-0.7,-13.4],[-2.5,-10.1]],B,12.32),[[1.461,.769,20.38],[-1.621,-.819,7.06],[-.86,1.176,28.94]]);
// Halve onderdelen (oostkant) en hun spiegelbeeld.
const eastHalf=union([transeptLocal.rotate([0,0,18]),corner,stair]);
let solid=union([core,drum,cornice,dome,nave,naveGable,porch,eastHalf,mirror(eastHalf),koster,...annex]);
// Vensters en deuren als blinde nissen van 0,35 m. Lokaal stelsel: breedte langs x, diepte langs +y (naar binnen), daarna
// gedraaid met (normaal + 90) graden naar een gevel met de gegeven buitennormaal en 0,1 m buiten de gevel gezet.
const atFace=(m,[x,y],nrm)=>m.rotate([0,0,nrm+90]).translate([x+.1*Math.cos(nrm*R),y+.1*Math.sin(nrm*R),0]);
// Spitse nis (rondboog benaderd met een top van 45 graden), rechte nis met een plafond van 45 graden, ronde nis met
// randen van 45 graden (roosvensters en oculi).
const arch=(w,z0,z1,depth=.45)=>{const r=w/2,p=[];for(const [a,b] of [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]])for(const d of [0,depth])p.push([a,d,b]);return hull(p)};
const box45=(w,z0,z1,depth=.45)=>{const r=w/2;return hull([[-r,0,z0],[r,0,z0],[r,0,z1],[-r,0,z1],[-r,depth,z0],[r,depth,z0],[r,depth,z1-depth],[-r,depth,z1-depth]])};
const roundel=(r,zc,depth=.45)=>{const p=[];for(let k=0;k<24;k++){const a=2*Math.PI*k/24;p.push([r*Math.cos(a),0,zc+r*Math.sin(a)],[(r-depth)*Math.cos(a),depth,zc+(r-depth)*Math.sin(a)])}return hull(p)};
const onSide=(nrm,ap,t)=>[ap*Math.cos(nrm*R)-t*Math.sin(nrm*R),ap*Math.sin(nrm*R)+t*Math.cos(nrm*R)];
const cuts=[],eastCuts=[];
// Tamboer: 4 vensters per lange zijde en 3 per korte zijde (register), 0,7 m breed, NAP +15,5 tot +17,6 (foto's).
for(let k=0;k<5;k++){
  const nl=18+72*k,ns=54+72*k,as=RV*Math.cos(15.6*R);
  for(const t of [-2.1,-.7,.7,2.1])cuts.push(atFace(arch(.7,14.6,16.7),onSide(nl,AP,t),nl));
  for(const t of [-1.3,0,1.3])cuts.push(atFace(arch(.7,14.6,16.7),onSide(ns,as,t),ns));
}
// Voorgevel: groot roosvenster (diameter 3,7 m, hart 9,8 m boven maaiveld) en vijf gekoppelde wigvormige vensters als
// een nis van 2,7 x 1,0 m; portaal met rondboogingang (2,0 m breed); hoog venster in de zijmuren van het schip naast het
// trappenhuis. Maten geschat op RCE-foto's 20333695/20333696 met de BAG-breedte van de gevel als maatstok.
cuts.push(atFace(roundel(1.85,9.8),[0,NL],90),atFace(box45(2.7,5.8,6.8),[0,NL],90),atFace(arch(2.0,0,3.4),[0,20.25],90));
eastCuts.push(atFace(arch(.9,4.0,8.6),[NW,16.4],0));
// Hoekbouw: twee oculi (diameter 1,2 m) boven het trappenhuis; trappenhuis: rondboogdeur in de voorgevel.
eastCuts.push(atFace(roundel(.6,8.9),[6.3,13.3],90),atFace(roundel(.6,8.9),[8.4,13.3],90),atFace(arch(1.3,0,2.9),[7.4,15.09],90));
// Transeptgevel: roosvenster (diameter 3,4 m, hart 8,5 m) en zeven rechthoekige vensters van 0,9 m op de begane grond.
const tc=[atFace(roundel(1.7,8.5),[TD,0],0)];for(let i=-3;i<=3;i++)tc.push(atFace(box45(.9,.9,3.1),[TD,i*1.5],0));
eastCuts.push(union(tc).rotate([0,0,18]));
// Achterwanden naast het liturgisch centrum: drie klimmende rondboogvensters naast het transept, boven de vergaderzaal
// (RCE-foto 20333697; hoogtes en volgorde geschat).
for(const [t,z0] of [[-5.0,6.0],[-3.2,6.6],[-1.4,7.2]])eastCuts.push(atFace(arch(.9,z0,z0+4.6),onSide(306,AP,-t),306));
const ec=union(eastCuts);
solid=solid.subtract(union([...cuts,ec,mirror(ec)]));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Koepelkerk Leeuwarden',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:[[-4.2,18.4],[4.2,18.4],[0,21.4],[-12.2,13.3],[12.2,13.3],[-14.1,4.6],[14.1,4.6],[-15.4,-3.0],[-16.0,-11.4],[3.4,-18.0]],
  replacesBuildings:['NL.IMBAG.Pand.0080100000358215'],
  description:'Vijfzijdige centraalbouw uit 1923 (Tj. Kuipers) met tienzijdige tamboer en koperen koepel, twee transepten en een kort schip met topgevels en roosvensters, trappenhuizen met halfrond eind, tochtportaal en lage achterbouw met kosterswoning; X naar het oosten, Y naar de voorgevel (noorden), oorsprong in het hart van de koepel op maaiveld.',
  realWorld:{groundNapM:.88,ridgeNapM:15.05,pentagonCornersNapM:14.75,drumTopNapM:18.0,domeTopNapM:23.75,domeSphereRadiusM:8.47,pentagonApothemM:8.15,transeptGableWidthM:11.84,naveWidthM:10.2,builtYear:1923},
  sources:['https://nl.wikipedia.org/wiki/Koepelkerk_(Leeuwarden)','https://monumentenregister.cultureelerfgoed.nl/monumenten/520002','https://commons.wikimedia.org/wiki/Category:Koepelkerk_(Leeuwarden)','https://www.wikidata.org/wiki/Q2690846','https://www.openstreetmap.org/way/302421291','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0080100000358215','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
