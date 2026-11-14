import {union,hull,prism,rect,writeLandmark,scale,downFaces,Manifold,CrossSection,ccw} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Noorderkerk in Groningen, Akkerstraat 28: gereformeerde kerk uit 1920 van Kuiler en Drewes, sinds 1944 vrijgemaakt, gesloten in
// 2008 en daarna verbouwd tot appartementen (Reliwiki). Kruiskerk op een centraliserende plattegrond: een schip naar de Akkerstraat
// (zuidwest) met twee lage vierkante torens op de hoeken van de voorgevel, steile leien tentdaken en op elke torenzijde een
// rondboogtopgevel; een korte koorarm naar het noordoosten met een driezijdige (3/8) sluiting; een smaller dwarsschip met aan beide
// koppen een vijfzijdige (5/12) sluiting met steunberen en rozetvensters; zadeldaken van 45 graden met een vlakke rand op de muren
// van schip en koor, en een dakruiter met galmborden en klokvormige kap op de kruising.
// Het BAG-pand 0014100010956271 omvat ook de nieuwbouw van de appartementen rond de koorarm: platte blokken van twee en drie lagen
// en een lange vleugel met zadeldak en dakkapellen langs de noordoostgrens. Die zitten als eenvoudige blokken in het model.
// Stelsel: u langs de kerkas van de voorgevel naar het koor (RD 36,9 graden vanaf oost: nok van schip en koorarm in het AHN, de
// torentoppen liggen er symmetrisch op v = -9,74 en +9,68), v haaks naar links (noordwest); (u, v) = (0, 0) op RD 233201,25 /
// 582981,75, de kruising van de nokken onder de dakruiter. z boven NAP +2,45: AHN-DTM van de Akkerstraat voor de kerk 2,4..2,45,
// langs de zijkanten 2,65..2,75.
const slug='noorderkerk-groningen',B=-.3,G=2.45,A=36.9*Math.PI/180,axis=[+Math.cos(A).toFixed(6),+Math.sin(A).toFixed(6)],O=[233201.25,582981.75];
const nap=z=>z-G;
const roofed=(poly,planes,z=40)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Dakvlak z = zr - s * (n·p - n·pr): door het nokpunt pr op hoogte zr, dalend met helling s in de richting van de normaal n.
const plane=([nx,ny],[pu,pv],zr,s)=>[-s*nx,-s*ny,zr+s*(nx*pu+ny*pv)];
const deg=Math.PI/180,R2=Math.SQRT1_2;

// Schip en koorarm (AHN-DSM): muren op v = ±9,4 (het DSM valt daar van de vlakke rand naar de straat), zadeldak van 45 graden
// (helling 1,0..1,03 aan beide kanten en over de hele lengte), nok NAP +21,97, de dakvoet op v = ±6,5 en daarbuiten tot de muur een
// vlakke rand op NAP +15,3 (3D BAG: vlakke dakvlakken op 15,24..15,61). Voorgevel op u = -21,4 (BAG). Koorsluiting als halve regelmatige
// achthoek om (7,2, 0) met apothema 9,4: kopgevel op u = 16,6 (AHN-rand en 3D BAG), schuine zijden u + |v| = 20,5 (AHN-randen op
// u = 13..16). De dakvlakken van de sluiting lopen door het eind van de nok (u = 8,5; 3D BAG-vlak -0,952u + 30,13): kopvlak 0,95,
// schuine vlakken 0,92 (3D BAG 0,90 en 0,91).
const RZ=nap(21.97),BAND=nap(15.3),WN=9.4,APEX=7.2+9.4*Math.SQRT2;
const longPoly=[[-21.4,-WN],[APEX-WN,-WN],[16.6,-(APEX-16.6)],[16.6,APEX-16.6],[APEX-WN,WN],[-21.4,WN]];
const longRoof=roofed(longPoly,[plane([0,1],[8.5,0],RZ,1),plane([0,-1],[8.5,0],RZ,1),plane([1,0],[8.5,0],RZ,.95),plane([R2,R2],[8.5,0],RZ,.92),plane([R2,-R2],[8.5,0],RZ,.92)]);
const longWalls=prism(longPoly,B,BAND);

// Dwarsschip: as op u = -0,25 (AHN-nok -0,13..-0,30), muren op 6,5 m van de as (BAG-gevels aan de noordwestkant -6,9 en 5,9 rond
// v = 9,5; de zuidoostgevels staan in de BAG ruim een meter te ver naar binnen, het AHN is aan beide koppen gelijk). Koppen als vijf
// zijden van een regelmatige twaalfhoek om v = ±8,1 met apothema 6,5: middenzijde op v = ±14,6, hoekpunten en steunberen op de BAG-
// steunberen (-5,9, 13,0), (-2,6, 15,0), (1,6, 15,0), (4,9, 12,9). Dak door het nokeind (v = ±6,85, NAP +21,97): zijvlakken 1,07
// (AHN 1,04..1,10), schuine vlakken 1,0 en 0,97, kopvlak 0,97 (AHN 0,97: 20,9 op v = 8 tot 15,1 op v = 14), goot NAP +14,4..15,0.
const TU=-.25,TA=6.5,TC=8.1;
const tPt=(x,d)=>[TU+x,d];
const endPts=sg=>{const R=TA/Math.cos(15*deg),p=[];for(const f of [-75,-45,-15,15,45,75])p.push(tPt(R*Math.sin(f*deg),sg*(TC+R*Math.cos(f*deg))));return sg>0?p.reverse():p};
const transPoly=[...endPts(-1),...endPts(1)];
const tPlanes=[plane([1,0],[TU,0],RZ,1.07),plane([-1,0],[TU,0],RZ,1.07)];
for(const sg of [1,-1])for(const [t,s] of [[0,.97],[30,.97],[-30,.97],[60,1],[-60,1]])tPlanes.push(plane([Math.sin(t*deg),sg*Math.cos(t*deg)],[TU,sg*6.85],RZ,s));
const transept=roofed(transPoly,tPlanes);
// Steunberen op de vier hoekpunten van elke kop (BAG 1,1..1,3 m breed, 1,0 m uit de gevel; AHN 7,5..10,1): schuine kop van 50 graden.
const buttress=(c,dir,w=1.15)=>{const t=[-dir[1],dir[0]],pts=[];for(const s of [-w/2,w/2])for(const [r,z0,z1] of [[-.6,B,nap(9.8)],[1.0,B,nap(8.5)]])for(const z of [z0,z1])pts.push([c[0]+dir[0]*r+t[0]*s,c[1]+dir[1]*r+t[1]*s,z]);return hull(pts)};
const buttresses=[];
for(const sg of [1,-1])for(const f of [-45,-15,15,45]){const R=TA/Math.cos(15*deg),dir=[Math.sin(f*deg),sg*Math.cos(f*deg)];buttresses.push(buttress(tPt(R*dir[0],sg*TC+R*dir[1]),dir))}

// Voorgevel: topgevel tussen de torens met een stenen afdekking van 0,35 m boven het dakvlak en 0,45 m diep.
const coping=roofed(rect(-21.4,-6.8,-20.95,6.8),[plane([0,1],[0,0],RZ+.35,1),plane([0,-1],[0,0],RZ+.35,1)]);
// Twee lage torens op de hoeken van de voorgevel: 5,9 m in het vierkant (BAG u -21,5..-15,65, v 6,83..12,72 en -6,84..-12,56), romp
// tot NAP +19,0, steil vierzijdig leien tentdak tot NAP +31,3 (AHN-top 31,33 en 31,35, helling 4,2 per m: 76 graden), op elke zijde
// een rondboogtopgevel van 4,0 m breed en 0,7 m diep tot NAP +21,6 (AHN-rand 20,7..21,5; foto's Reliwiki) met een rondboogopening.
const TW=2.95,TX=-18.58,TV=9.77,TS=nap(19.0),TT=nap(31.3),ARCH=2.0,SPRING=nap(19.6);
const towers=[],archCuts=[];
for(const sg of [1,-1]){
  const c=[TX,sg*TV];
  towers.push(prism(rect(c[0]-TW,c[1]-TW,c[0]+TW,c[1]+TW),B,TS));
  towers.push(hull([[c[0]-TW,c[1]-TW,TS-.05],[c[0]+TW,c[1]-TW,TS-.05],[c[0]+TW,c[1]+TW,TS-.05],[c[0]-TW,c[1]+TW,TS-.05],[c[0],c[1],TT]]));
  for(const n of [[1,0],[-1,0],[0,1],[0,-1]]){
    const t=[-n[1],n[0]],prof=[[-ARCH,TS-.1],[ARCH,TS-.1]];for(let k=0;k<=12;k++){const a=k*Math.PI/12;prof.push([ARCH*Math.cos(a),SPRING+ARCH*Math.sin(a)])}
    const pts=[];for(const d of [TW-.7,TW])for(const [s,z] of prof)pts.push([c[0]+n[0]*d+t[0]*s,c[1]+n[1]*d+t[1]*s,z]);
    towers.push(hull(pts));
  }
}
// Vlakke dakjes naast de torens op NAP +18,0 (3D BAG en AHN: u -18,5..-15,7, |v| 3,9..6,8).
const shoulders=[1,-1].map(sg=>prism(rect(-18.5,sg>0?3.9:-6.85,-15.7,sg>0?6.85:-3.9),B,nap(18.0)));
// Ingangsportalen voor de torens (BAG: 1,1 m uit de torengevel, 3,75 m breed; AHN 6,6..8,3): gemetseld met een topgevel van 49
// graden tot NAP +8,3.
const porches=[1,-1].map(sg=>{const vc=sg*TV,s=1.12,zr=nap(8.3);return roofed(rect(-22.55,vc-1.87,-21.3,vc+1.87),[[0,-s,zr+s*vc],[0,s,zr-s*vc]])});
// Portaal voor de zuidoostkop van het dwarsschip (BAG-uitbouw; AHN plat op NAP +7,1..7,3 van v -16 tot -17,2).
const sePorch=prism(rect(-2.65,-17.2,1.55,-14.0),B,nap(7.2));
// Dakruiter op de kruising (foto's Reliwiki; AHN 24,9 rond de lantaarn, top 27,0): vierkante leien voet van 2,6 m, achtzijdige witte
// lantaarn met galmborden tot NAP +25,0, een kroonlijst op een kraag van 45 graden en een klokvormige kap tot NAP +27,35. Het
// pinakeltje erop is weggelaten.
const DK=[-0.25,0],oct=(r,z)=>Array.from({length:8},(_,k)=>{const a=(k+.5)*Math.PI/4,q=r/Math.cos(Math.PI/8);return [DK[0]+q*Math.cos(a),DK[1]+q*Math.sin(a),z]});
const ruiter=[prism(rect(DK[0]-1.3,-1.3,DK[0]+1.3,1.3),nap(20.0),nap(23.4)),hull([...oct(1.12,nap(23.3)),...oct(1.12,nap(24.8))]),hull([...oct(1.12,nap(24.75)),...oct(1.35,nap(24.98)),...oct(1.35,nap(25.1))])];
{const prof=[[0,nap(25.05)],[1.35,nap(25.05)],[1.3,nap(25.4)],[1.12,nap(25.9)],[.85,nap(26.35)],[.5,nap(26.8)],[.2,nap(27.15)],[0,nap(27.35)]];
 ruiter.push(Manifold.revolve(new CrossSection([ccw(prof)]),16).translate([DK[0],DK[1],0]))}

// Nieuwbouw van de appartementen in hetzelfde BAG-pand (3D BAG-dakvlakken, AHN):
// platte laag blok rond de koorsluiting aan de zuidoostkant op NAP +7,05, een blok van drie lagen op NAP +9,75 en de lage strook aan
// de noordwestkant op NAP +6,9;
const annexLow=prism([[10.0,-13.6],[25.4,-14.0],[25.9,-5.4],[19.8,-4.7],[19.8,2.0],[16.2,2.0],[12.5,-4.5],[9.0,-9.0]],B,nap(7.05));
const annexHigh=prism(rect(20.3,-4.7,25.6,5.9),B,nap(9.75));
const annexNorth=prism([[10.0,9.0],[16.9,7.6],[17.6,6.9],[19.3,5.8],[26.0,5.8],[26.0,8.15],[17.0,8.15],[17.0,13.5],[11.1,13.6]],B,nap(6.9));
// de lange vleugel langs de noordoostgrens (u 17..39,8): zadeldak met de nok op v = 12,0 en NAP +13,0, hellingen 0,9 (AHN
// 9,5 op v = 8 tot 13,0 op v = 12), een schild aan de westkop (AHN 9,4 op u = 17 tot 13,0 op u = 20), vijf platte dakkapellen aan
// de zuidkant op NAP +12,1 en een doorlopende dakopbouw aan de noordkant op NAP +11,65.
const wing=roofed([[17.0,8.05],[39.6,8.05],[39.8,16.07],[17.1,15.28]],[[0,.9,nap(13.0)-.9*12],[0,-.9,nap(13.0)+.9*12],[1.17,0,nap(9.5)-1.17*17]]);
const wingDormers=[[21.7,23.8],[25.9,27.8],[29.3,31.5],[33.6,36.1],[37.2,39.5]].map(([a,b])=>prism(rect(a,8.15,b,10.9),nap(9.0),nap(12.1)));
const wingNorth=prism(rect(19.5,12.6,39.3,14.85),nap(9.0),nap(11.65));

let solid=union([longRoof,longWalls,transept,...buttresses,coping,...towers,...shoulders,...porches,sePorch,...ruiter,annexLow,annexHigh,annexNorth,wing,...wingDormers,wingNorth]);

// Blinde nissen (c op de gevel, n uitwendige normaal, w breedte, z0..z1 NAP) met een spitse top van 50 graden, zodat ze zonder steun
// printen.
const niche=(c,n,w,z0,z1,depth=.35)=>{const t=[-n[1],n[0]],r=w/2,pts=[];z0=nap(z0);z1=nap(z1);
  for(const dd of [-.3,depth])for(const [s,z] of [[-r,z0],[r,z0],[r,z1-1.2*r],[0,z1],[-r,z1-1.2*r]])pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z]);return hull(pts)};
const cuts=[];
// Voorgevel (foto's Reliwiki): groot rondboogvenster met maaswerk in het midden, twee smalle vensters ernaast, de middendeur.
cuts.push(niche([-21.4,0],[-1,0],3.8,8.0,15.6),niche([-21.4,4.1],[-1,0],1.5,8.5,13.2),niche([-21.4,-4.1],[-1,0],1.5,8.5,13.2),niche([-21.4,0],[-1,0],2.4,2.45,6.0));
// Torens: deur in het portaal, twee smalle hoge vensters op de voor- en buitenzijde, een rondboogopening in elke topgevel.
for(const sg of [1,-1]){const c=[TX,sg*TV];
  cuts.push(niche([-22.55,c[1]],[-1,0],1.6,2.45,5.6));
  for(const s of [-1,1])cuts.push(niche([TX-TW,c[1]+s*1.2],[-1,0],.9,10.0,16.6),niche([TX+s*1.2,c[1]+sg*TW],[0,sg],.9,10.0,16.6));
  for(const n of [[1,0],[-1,0],[0,1],[0,-1]])cuts.push(niche([c[0]+n[0]*TW,c[1]+n[1]*TW],n,1.7,19.4,21.0,.3));}
// Zijgevels van het schip tussen toren en dwarsschip: twee hoge rondboogvensters per kant (schatting).
for(const sg of [1,-1])for(const u of [-13.0,-9.6])cuts.push(niche([u,sg*WN],[0,sg],1.4,5.5,12.8));
// Koppen van het dwarsschip: in elke zijde een rozet in een rondboognis onder de goot en een venster daaronder (foto Reliwiki).
for(const sg of [1,-1])for(const t of [-60,-30,0,30,60]){const n=[Math.sin(t*deg),sg*Math.cos(t*deg)],c=[TU+TA*n[0],sg*TC+TA*n[1]];
  cuts.push(niche(c,n,2.3,9.6,13.6),niche(c,n,1.2,4.5,8.4));}
// Koorsluiting: drie rozetten boven de nieuwbouw (foto Reliwiki van de koorkant).
cuts.push(niche([16.6,0],[1,0],2.6,9.4,13.9));
for(const sg of [1,-1])cuts.push(niche([(APEX-WN+16.6)/2,sg*(WN+APEX-16.6)/2],[R2,sg*R2],2.6,9.4,13.9));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));
// Maaiveld: punten 0,6..1 m buiten de gevels: de Akkerstraat voor de voorgevel en de torens (AHN 2,37..2,46), de stegen langs het
// schip en de koppen van het dwarsschip (2,63..2,75), voor de zuidoostgevel van de nieuwbouw en op de binnenplaats achter de kerk
// (2,55..2,73). De voet zakt 0,7 m in (groundOffsetMetres): onder de nieuwbouw aan de noordkant zakt het PDOK-terrein in de
// hellingbanen naar de kelder (AHN-DTM 1,42..1,78), met 0,3 m zweefde de voet daar 0,18 m boven het terrein.
const gp=[[-24.0,0],[-24.0,5.0],[-24.0,-5.0],[-23.4,9.8],[-23.4,-9.8],[-18.6,13.4],[-10.0,10.4],[-0.25,15.6],[-0.25,-17.9],[5.0,-14.5],[-5.5,14.5],[18.0,-14.7],[27.0,2.0]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Noorderkerk Groningen',origin:O,xAxis:axis,groundOffsetMetres:-.7,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0014100010956271'],description:'Gereformeerde kruiskerk uit 1920 van Kuiler en Drewes (sinds 2008 appartementen): schip met voorgevel tussen twee lage vierkante torens met steile tentdaken en rondboogtopgevels, korte koorarm met driezijdige sluiting, dwarsschip met vijfzijdige koppen, steunberen en rozetten, zadeldaken van 45 graden, dakruiter met klokvormige kap op de kruising, en de nieuwbouw van de appartementen in hetzelfde BAG-pand; oorsprong op de kruising van de nokken, X-as langs de kerkas van de Akkerstraat naar het koor.',realWorld:{groundNapM:G,ridgeNapM:21.97,roofPitchDeg:45,eaveBandNapM:15.3,towerSquareM:5.9,towerShaftNapM:19.0,towerGableCrownNapM:21.6,towerPeakNapM:31.3,dakruiterTopNapM:27.35,naveWidthM:18.8,transeptWidthM:13.0,lengthM:38.0,widthAcrossTranseptM:29.2,annexRoofNapM:[6.9,7.05,9.75,13.0],built:1920,architect:'Kuiler en Drewes'},sources:['https://reliwiki.nl/index.php/Groningen,_Akkerstraat_28_-_Noorderkerk','https://www.openstreetmap.org/relation/3610658','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0014100010956271','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
