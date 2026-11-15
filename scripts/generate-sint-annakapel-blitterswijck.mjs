import {union,hull,prism,rect,circle,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Sint-Annakapel Blitterswijck (Beeteweg 1, gemeente Venray, Limburg), rijksmonument 28432: rooms-katholieke kapel, gesticht
// in 1510, na een brand herbouwd in 1638 en in de huidige vorm herbouwd in 1833. Register: "rechthoekig gebouw, 1833, met
// driezijdige sluiting, hoeklisenen, spitsboogvensters en een ingangsomlijsting met gemetselde pilasters; midden op het dak
// een achthoekig klokkespitsje". Bakstenen zaal van vier traveeën met lisenen, leien zadeldak dat in het oosten overgaat in
// drie schilden boven de koorsluiting, witte bakgoot langs de langsgevels; westelijke topgevel met een ingangsomlijsting
// (pilasters en hoofdgestel) om de rondboogdeur, een ovaal venster en een pinakel op de top; dakruiter met vierkante voet,
// achtkante open lantaarn en achtkante spits.
// Stelsel: u langs de nok naar het koor (oost, -0,9° vanaf oost; BAG-noordgevel -1,0°, 3D BAG-nok -0,9°), v haaks naar het
// noorden; (0, 0) op RD 204963,90 / 393637,34, midden tussen de langsgevels. z boven NAP +16,28 (AHN-DTM langs de muren
// 16,24..16,35; 3D BAG-maaiveld 16,08).
const slug='sint-annakapel-blitterswijck',B=-.3,G=16.28,O=[204963.90,393637.34],ANG=-0.9*Math.PI/180;
const axis=[+Math.cos(ANG).toFixed(6),+Math.sin(ANG).toFixed(6)];
const nap=z=>+(z-G).toFixed(3);
const roofed=(poly,planes,z=30)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const at=(r,z)=>r.map(([x,y])=>[x,y,z]);
const oct=(c,rin,z)=>circle(c,rin/Math.cos(Math.PI/8),8,Math.PI/8).map(([x,y])=>[x,y,z]);

// Zaal en koorsluiting (BAG, muurvlakken tussen de lisenen): west u -7,48, langsgevels v ±3,28 (6,56 m breed), langsgevels tot
// u 5,10, schuine koorwanden onder 36° naar de oostwand op u 7,60 (2,90 m breed). De BAG-contour ligt 0,09 m naar het zuiden
// en de oostwand 0,2 m; hier symmetrisch gemaakt.
const W=3.28,UW=-7.48,UD=5.1,UE=7.6,HE=1.45;
const P=[[UW,-W],[UD,-W],[UE,-HE],[UE,HE],[UD,W],[UW,W]];
// Dak: nok NAP +23,97 (3D BAG 23,95..23,99; AHN 23,9), goot langs de muren NAP +20,53 (3D BAG 20,45..20,61), dus 46,4°
// (3D BAG 45,2 en 46,5°; AHN-raster per halve meter volgt de helling binnen 0,1 m). De drie schilden boven de koorsluiting
// beginnen op dezelfde goot en komen samen in het oosteinde van de nok op u 4,95 (AHN: nok vlak tot u 4,85, daarna 1,2 per m
// omlaag; 3D BAG-nok tot u 5,04): oostschild 52,4°, schuine schilden 51,5° (3D BAG 50,3, 48,5 en 49,3°).
const EV=nap(20.53),R=nap(23.97),K=(R-EV)/W,UR=4.95,KE=(R-EV)/(UE-UR);
const dl=Math.hypot(UE-UD,W-HE),NX=(W-HE)/dl,NY=(UE-UD)/dl,D0=UD*NX+W*NY,KD=(R-EV)/(D0-UR*NX);
const roofPlanes=[[0,-K,R],[0,K,R],[-KE,0,EV+KE*UE],[-KD*NX,-KD*NY,EV+KD*D0],[-KD*NX,KD*NY,EV+KD*D0]];
const nave=roofed(P,roofPlanes);
// Topgevel: de westmuur steekt 0,25 m boven de leien uit (stenen afdekking op de foto's), met op de top een gemetselde
// pinakel van 0,9 m in het vierkant tot 0,5 m boven de nok (foto's van het zuidwesten; in het AHN niet te zien).
const gable=roofed(rect(UW,-W,UW+.35,W),[[0,-K,R+.25],[0,K,R+.25]]);
const pinnacle=prism(rect(UW,-.45,UW+.9,.45),R-1.2,R+.5);
// Bakgoot langs de langsgevels en de koorsluiting: 0,3 m overstek, bovenkant op de goothoogte, kraag van 45° eronder.
const gu=.3,QX=(D0+gu-(W+gu)*NY)/NX,QY=(D0+gu-(UE+gu)*NX)/NY;
const Q=[[UW,-W-gu],[QX,-W-gu],[UE+gu,-QY],[UE+gu,QY],[QX,W+gu],[UW,W+gu]];
const gutter=hull([...at(P,EV-.55),...at(Q,EV-.25),...at(Q,EV)]);
// Lisenen (BAG: 0,66 m breed, uitsprong 0,12 m; hier 0,3 m zodat ze op 1:1000 te zien zijn): op u -4,2, -1,25 en 1,74 langs
// beide langsgevels, op de hoeken van zaal en koorsluiting, op de oosthoeken (op de bissectrice) en op de westhoeken.
const pil=(cu,cv,nu,nv,w=.66,d=.3,zt=EV-.1)=>{const tu=-nv,tv=nu,p=[];for(const s of [-1,1]){const a=[cu+tu*s*w/2,cv+tv*s*w/2];for(const z of [B,zt])p.push([a[0]-nu*.1,a[1]-nv*.1,z],[a[0]+nu*d,a[1]+nv*d,z])}return hull(p)};
const bis=Math.hypot(1+NX,NY),BX=(1+NX)/bis,BY=NY/bis;
const lisenen=[...[-4.2,-1.25,1.74,4.77].flatMap(u=>[pil(u,W,0,1),pil(u,-W,0,-1)]),pil(UE,HE,BX,BY,.8),pil(UE,-HE,BX,-BY,.8),
  prism(rect(UW-.3,W-.66,UW+.66,W+.3),B,EV-.1),prism(rect(UW-.3,-W-.3,UW+.66,-W+.66),B,EV-.1)];
// Ingangsomlijsting (foto recht van voren, geschaald op de hoogte van 4,0 m uit de zijfoto): 2,8 m breed en 0,3 m voor de
// gevel, met een hoofdgestel dat onder 45° 0,15 m verder uitkraagt tot 3,1 m breed.
const FU=UW-.3,FW=1.4;
const portal=union([prism(rect(FU,-FW,UW+.01,FW),B,3.55),hull([...at(rect(FU,-FW,UW+.05,FW),3.5),...at(rect(FU-.15,-FW-.15,UW+.05,FW+.15),3.65),...at(rect(FU-.15,-FW-.15,UW+.05,FW+.15),4.0)])]);
// Dakruiter op de nok bij u -1,2 (AHN-piek tot NAP +25,2 op u -1,15): vierkante leien voet van 1,0 m tot 0,4 m boven de nok,
// achtkante lantaarn van 0,9 m tot 1,05 m, kraag onder 45° tot 1,1 m breed, achtkante spits tot 2,95 m boven de nok
// (verhoudingen van de foto's uit het zuidwesten en het noorden; de dunne spits staat niet in het AHN van 0,5 m).
const TU=-1.2;
const turret=union([prism(rect(TU-.5,-.5,TU+.5,.5),R-.7,R+.4),prism(oct([TU,0],.45,0).map(([x,y])=>[x,y]),R+.39,R+1.05),
  hull([...oct([TU,0],.45,R+1.04),...oct([TU,0],.55,R+1.14),...oct([TU,0],.55,R+1.25)]),hull([...oct([TU,0],.45,R+1.24),[TU,0,R+2.95]])]);
let solid=union([nave,gable,pinnacle,gutter,...lisenen,portal,turret]);

// Blinde nissen met een spitse top van 50°: n = uitwendige normaal van de muur in (u, v), c = punt op het muurvlak.
const niche=(cu,cv,nu,nv,w,z0,z1,depth=.35)=>{const r=w/2,tu=-nv,tv=nu,p=[];for(const [a,b] of [[-r,z0],[r,z0],[r,z1-1.2*r],[0,z1],[-r,z1-1.2*r]])for(const d of [.4,-depth])p.push([cu+tu*a+nu*d,cv+tv*a+nv*d,b]);return hull(p)};
const cuts=[];
// Langsgevels: per travee een spitsboogvenster van 1,0 m, 1,5 tot 3,65 m boven het maaiveld (foto's zuid en noord).
for(const u of [-5.68,-2.73,.25,3.26])cuts.push(niche(u,W,0,1,1.0,1.5,3.65),niche(u,-W,0,-1,1.0,1.5,3.65));
// Koorsluiting: deur met spitsboogbovenlicht in de oostwand (1,0 m, tot 3,1 m), blinde spitsboogvensters in de schuine wanden.
const dm=[(UD+UE)/2,(W+HE)/2];
cuts.push(niche(UE,0,1,0,1.0,.05,3.1),niche(dm[0],dm[1],NX,NY,.9,1.5,3.5),niche(dm[0],-dm[1],NX,-NY,.9,1.5,3.5));
// Westgevel: rondboogdeur van 1,5 m tot 2,9 m in de omlijsting (als spitse nis), ovaal venster van 1,0 m rond 4,5 m in de top.
cuts.push(niche(FU,0,-1,0,1.5,.05,2.9,.6),niche(UW,0,-1,0,1.0,4.15,4.95));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(downFaces(solid,B));

// Maaiveldpunten 0,8..0,9 m buiten de muren: midden in elke travee langs beide langsgevels, naast de ingangsomlijsting en
// voor de oostwand.
const groundSamplePoints=[...[-5.68,-2.73,.25,3.26].flatMap(u=>[[u,4.1],[u,-4.1]]),[-8.4,2.3],[-8.4,-2.3],[8.5,0]];
await writeLandmark({slug,base:B,nodes:[['building:kapel',solid]],catalog:{name:'Sint-Annakapel Blitterswijck',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints,
  replacesBuildings:['NL.IMBAG.Pand.0984100001094293'],
  description:'Kapel uit 1833: bakstenen zaal met lisenen en driezijdige koorsluiting onder een leien dak, topgevel met ingangsomlijsting en pinakel, achtkante dakruiter; oorsprong midden in de zaal, X-as langs de nok naar het koor (oost), z boven NAP +16,28.',
  realWorld:{groundNapM:G,eavesNapM:20.53,ridgeNapM:23.97,roofPitchDeg:46.4,lengthM:15.08,widthM:6.56,turretSpireTopNapM:+(G+R+2.95).toFixed(2),pinnacleTopNapM:+(G+R+.5).toFixed(2),built:1833},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/28432','https://reliwiki.nl/index.php/Blitterswijck,_Beeteweg_1_-_St._Annakapel','https://nl.wikipedia.org/wiki/Sint-Annakapel_(Blitterswijck)','https://commons.wikimedia.org/wiki/Category:Sint-Annakapel_(Blitterswijck)','https://www.wikidata.org/wiki/Q17430012','https://www.openstreetmap.org/way/270033618','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0984100001094293','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
