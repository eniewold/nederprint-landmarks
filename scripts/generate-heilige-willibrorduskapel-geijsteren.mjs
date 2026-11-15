import {union,hull,prism,rect,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Sint-Willibrorduskapel Geijsteren (bij St. Wilbertsweg 30, gemeente Venray, Limburg), rijksmonument 28440: rooms-katholieke
// bedevaartkapel in de bossen van landgoed Geijsteren, bij de put die als heilige bron geldt. Register: "gebouw met driezijdige
// sluiting, steunberen, een westelijke topgevel en een open klokkespitsje op het dak, XVI, hersteld 1641, 1770 en 1896"; de
// open bidhal die in 1896 tegen de westgevel kwam (RCE-foto) is inmiddels weer weg. Bakstenen zaal onder een steil leien
// zadeldak dat aan de oostkant overgaat in drie schilden boven de koorsluiting; steunberen met leien afdekking; deur met
// rondboog en gedenksteen (1641) in de noordgevel; hoge rondboogvensters in de zuidgevel; westelijke topgevel met een
// rondboogvenster boven de goot en een gemetselde pinakel op de top; vierkante open dakruiter met geknikte spits.
// Stelsel: u langs de nok naar het koor (oost, +5,65° vanaf oost; BAG-langsgevels 5,6 en 5,7°, 3D BAG-goten 5,65°), v haaks
// naar het noorden; (0, 0) op RD 199698,59 / 396124,99, midden tussen de langsgevels. z boven NAP +17,70 (AHN-DTM 0,9 m
// buiten de muren 17,49..17,88, mediaan 17,73; 3D BAG-maaiveld 17,35).
const slug='heilige-willibrorduskapel-geijsteren',B=-.3,G=17.70,O=[199698.59,396124.99],ANG=5.65*Math.PI/180;
const axis=[+Math.cos(ANG).toFixed(6),+Math.sin(ANG).toFixed(6)];
const nap=z=>+(z-G).toFixed(3);
const roofed=(poly,planes,z=30)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const at=(r,z)=>r.map(([x,y])=>[x,y,z]);

// Zaal en koorsluiting (BAG en 3D BAG, muurvlakken zonder de steunberen): westgevel u -4,91, langsgevels v ±2,45 (4,90 m
// breed) tot u 3,66, schuine koorwanden onder 44° naar de oostwand op u 5,07 (2,20 m breed). Symmetrisch om de as gemaakt
// (BAG-hoeken van de oostwand v -1,06 en +1,13).
const W=2.45,UW=-4.91,UD=3.66,UE=5.07,HE=1.1;
const P=[[UW,-W],[UD,-W],[UE,-HE],[UE,HE],[UD,W],[UW,W]];
// Dak: nok NAP +25,93 (3D BAG 25,93; snijlijn van de AHN-dakvlakken 25,96 op v +0,1), goot langs de muren NAP +22,01
// (3D BAG 21,9..22,1), dus 58,0° (3D BAG 56,3 en 59,0°; AHN 56,7 en 60,0°, symmetrisch gemaakt). De drie schilden boven de
// koorsluiting beginnen op dezelfde goot en komen samen in het oosteinde van de nok op u 3,05 (3D BAG u 2,9..3,0; AHN langs
// de nok 1,9..2,0 per m omlaag): oostschild 62,7°, schuine schilden (3D BAG 62,8 en 64,0°).
const EV=nap(22.01),R=nap(25.93),K=(R-EV)/W,UR=3.05,KE=(R-EV)/(UE-UR);
const dl=Math.hypot(UE-UD,W-HE),NX=(W-HE)/dl,NY=(UE-UD)/dl,D0=UD*NX+W*NY,KD=(R-EV)/(D0-UR*NX);
const roofPlanes=[[0,-K,R],[0,K,R],[-KE,0,EV+KE*UE],[-KD*NX,-KD*NY,EV+KD*D0],[-KD*NX,KD*NY,EV+KD*D0]];
const nave=roofed(P,roofPlanes);
// Pinakel op de top van de westgevel: gemetseld blokje van circa 0,5 m (foto uit het noordwesten), opgehoogd tot 0,9 m in het
// vierkant en tot 0,5 m boven de nok, zodat hij op 1:1000 print.
const pinnacle=prism(rect(UW,-.45,UW+.9,.45),R-1.2,R+.5);
// Bakgoot langs de langsgevels en de koorsluiting: 0,25 m overstek, bovenkant op de goothoogte, kraag van 45° eronder.
const gu=.25,QX=(D0+gu-(W+gu)*NY)/NX,QY=(D0+gu-(UE+gu)*NX)/NY;
const Q=[[UW,-W-gu],[QX,-W-gu],[UE+gu,-QY],[UE+gu,QY],[QX,W+gu],[UW,W+gu]];
const gutter=hull([...at(P,EV-.3),...at(Q,EV-.05),...at(Q,EV)]);
// Steunberen (foto's van het zuiden, het noordwesten en het oosten): 0,65 m breed, onderste deel 0,6 m voor de muur tot 1,5 m,
// via een schuin vlak naar 0,4 m, bovenkant met een leien afdekking die van 0,2 m onder de goot aan de muur naar 0,6 m onder
// de goot aan de voorkant zakt. Zuidgevel: één in het midden (u -0,16); noordgevel: twee (u -2,1 en 1,1) met de deur in de
// westelijke travee; verder op de hoeken tussen langsgevels en koorsluiting en op de twee oosthoeken, op de bissectrice.
const buttress=(cu,cv,nu,nv,w=.65)=>{const tu=-nv,tv=nu,p=[],q=[];for(const s of [-1,1]){const a=[cu+tu*s*w/2,cv+tv*s*w/2],o=d=>[a[0]+nu*d,a[1]+nv*d];
  for(const [d,z] of [[-.1,B],[.6,B],[.6,1.5],[.4,1.7],[-.1,1.7]])p.push([...o(d),z]);
  for(const [d,z] of [[-.1,1.5],[.4,1.5],[.4,EV-.6],[-.1,EV-.15]])q.push([...o(d),z])}return union([hull(p),hull(q)])};
const bis=(ax,ay,bx,by)=>{const l=Math.hypot(ax+bx,ay+by);return [(ax+bx)/l,(ay+by)/l]};
const [JX,JY]=bis(0,1,NX,NY),[EX,EY]=bis(1,0,NX,NY);
const buttresses=[buttress(-.16,-W,0,-1),buttress(-2.1,W,0,1),buttress(1.1,W,0,1),
  buttress(UD,W,JX,JY,.75),buttress(UD,-W,JX,-JY,.75),buttress(UE,HE,EX,EY,.75),buttress(UE,-HE,EX,-EY,.75)];
// Dakruiter op de nok bij u -1,8 (AHN-piek tot NAP +26,85 op u -1,9..-1,5): vierkante open lantaarn van 0,9 m tot 0,85 m boven
// de nok, uitlopende voet van de spits onder 45° tot 1,2 m breed, vierkante spits tot 2,3 m boven de nok (verhoudingen van de
// foto uit het noordwesten; de dunne spits staat niet in het AHN van 0,5 m).
const TU=-1.8;
const turret=union([prism(rect(TU-.45,-.45,TU+.45,.45),R-1.2,R+.85),
  hull([...at(rect(TU-.45,-.45,TU+.45,.45),R+.84),...at(rect(TU-.6,-.6,TU+.6,.6),R+.99),...at(rect(TU-.6,-.6,TU+.6,.6),R+1.05)]),
  hull([...at(rect(TU-.6,-.6,TU+.6,.6),R+1.04),[TU,0,R+2.3]])]);
let solid=union([nave,pinnacle,gutter,...buttresses,turret]);

// Blinde nissen met een spitse top van 50°: n = uitwendige normaal van de muur in (u, v), c = punt op het muurvlak.
const niche=(cu,cv,nu,nv,w,z0,z1,depth=.35)=>{const r=w/2,tu=-nv,tv=nu,p=[];for(const [a,b] of [[-r,z0],[r,z0],[r,z1-1.2*r],[0,z1],[-r,z1-1.2*r]])for(const d of [.7,-depth])p.push([cu+tu*a+nu*d,cv+tv*a+nv*d,b]);return hull(p)};
const cuts=[];
// Zuidgevel: drie hoge rondboogvensters van 0,75 m (u -2,0; 0,9; 2,3), 2,75 tot 3,9 m boven het maaiveld (foto recht van het
// zuiden). Noordgevel: rondboogdeur van 1,0 m tot 2,4 m op u -3,2 (foto's uit het noordwesten).
for(const u of [-2.0,.9,2.3])cuts.push(niche(u,-W,0,-1,.8,2.75,3.9));
cuts.push(niche(-3.2,W,0,1,1.0,.05,2.4,.5));
// Westgevel: rondboogvenster van 1,1 m boven de goot (4,45 tot 6,3 m) en een klein venster van 0,5 m laag in de zuidhelft.
cuts.push(niche(UW,0,-1,0,1.1,4.45,6.3),niche(UW,-1.5,-1,0,.5,1.6,2.3));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(downFaces(solid,B));

// Maaiveldpunten 0,9 m buiten de muren: langs beide langsgevels tussen de steunberen, voor de westgevel en rond de koorsluiting.
const groundSamplePoints=[[-3.9,3.35],[-0.5,3.35],[2.4,3.35],[-3.6,-3.35],[-1.2,-3.35],[0.9,-3.35],[2.4,-3.35],[-5.8,1.3],[-5.8,-1.3],[6.0,0],[4.9,2.3],[4.9,-2.3]];
await writeLandmark({slug,base:B,nodes:[['building:kapel',solid]],catalog:{name:'Sint-Willibrorduskapel Geijsteren',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints,
  replacesBuildings:['NL.IMBAG.Pand.0984100001146206'],
  description:'Bedevaartkapel uit de 16e eeuw: bakstenen zaal met steunberen en driezijdige koorsluiting onder een steil leien dak, westelijke topgevel met pinakel, vierkante open dakruiter; oorsprong midden in de zaal, X-as langs de nok naar het koor (oost), z boven NAP +17,70.',
  realWorld:{groundNapM:G,eavesNapM:22.01,ridgeNapM:25.93,roofPitchDeg:58.0,lengthM:9.98,widthM:4.9,turretSpireTopNapM:+(G+R+2.3).toFixed(2),pinnacleTopNapM:+(G+R+.5).toFixed(2),built:'XVI, hersteld 1641, 1770 en 1896'},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/28440','https://commons.wikimedia.org/wiki/Category:Sint-Willibrorduskapel_(Geijsteren)','https://www.openstreetmap.org/way/328146720','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0984100001146206','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
