import {union,hull,prism,rect,writeLandmark,scale,downFaces,Manifold} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Semsstraatkerk in Stadskanaal, Semsstraat 2: de oudste kerk van Stadskanaal, in 1830 gebouwd als hervormde kerk (zaalkerk
// met vier rondboogvensters per zijde tussen lisenen en een schilddak), met een toren uit circa 1850 voor de westgevel:
// drie bakstenen geledingen met een uurwerkgeleding, een kroonlijst met balustrade, een achtkante open lantaarn en een
// achtkante, ingezwenkte spits. De gevel naast de toren heeft gebogen schouders. Tegen de oostkant staat een nieuwere zaal
// met een plat dak en mansardekanten, met aan de zuidkant een aanbouw onder een lessenaarsdak.
// Stelsel: x langs de nok naar het noordoosten (44,0 graden linksom vanaf RD-oost, uit beide langsgevels en de nok in de
// 3D BAG), y naar het noordwesten. (0, 0) ligt midden in het schip op RD 258180,64 / 558750,26. z boven NAP +6,4, het
// maaiveld langs de langsgevels en voor de toren (AHN-DTM 6,4..6,6; achter de zaal 6,1).
// Dakvlakken als planvergelijkingen uit de 3D BAG (LoD2.2), gecontroleerd tegen het AHN4-DSM (0,5 m). De zuidvleugel van
// het BAG-pand (x 11,6..21,9, y -28,9..-15,5) staat nog in het AHN en de 3D BAG, maar is op de luchtfoto van nu gesloopt
// (zandvlakte) en is daarom niet gemodelleerd.
const slug='semsstraatkerk-stadskanaal',B=-0.6,G=6.4,O=[258180.64,558750.26],axis=[0.71934,0.69466];
const nap=z=>+(z-G).toFixed(3);
const roofed=(poly,planes,z=40)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const box=(u0,v0,u1,v1,z1,z0=B)=>prism(rect(u0,v0,u1,v1),z0,z1);
// Vensters, deuren en spaarvelden als blinde nissen van 0,35 m met een spitse bovenkant (45 graden); oculi als achthoek
// met een spitse top, zodat ook hun bovenkant 45 graden houdt.
const niche=(face,c,s,w,z0,z1,depth=.35)=>{const r=w/2,o=.1,p=[];const prof=[[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]];
  const sg=face[1]==='-'?1:-1,d0=c-sg*o,d1=c+sg*depth;
  for(const [a,b] of prof)for(const d of [d0,d1])p.push(face[0]==='u'?[d,s+a,b]:[s+a,d,b]);return hull(p)};
const oculus=(face,c,s,zc,r,depth=.3)=>{const o=.1,sg=face[1]==='-'?1:-1,p=[];for(let k=0;k<8;k++){const a=Math.cos(k*Math.PI/4)*r,b=Math.sin(k*Math.PI/4)*r*(k===2?Math.SQRT2:1);for(const d of [c-sg*o,c+sg*depth])p.push(face[0]==='u'?[d,s+a,zc+b]:[s+a,d,zc+b])}return hull(p)};

// ---------- schip ----------
// Muren x -12,95..12,95 (BAG: westgevel -12,9..-13,0, oostgevel 12,55..13,1), y -6,08..6,08 (zuidoost -6,03..-6,15,
// noordwest 5,84..6,12). Zadeldak met nok NAP +19,58 op y 0 (3D BAG 19,58, AHN 19,5..19,6) en vlakken van 1,24 (51 graden);
// goten NAP +12,0. Oostkant een schild van 1,338 (53 graden) tot de oostgevel, waar de zaal ertegenaan staat.
const UW=-12.95,UE=12.95,VW=6.08,RZ=nap(19.58),KS=1.24,KH=1.338;
const roofZ=v=>RZ-KS*Math.abs(v);
let nave=roofed(rect(UW,-VW,UE,VW),[[0,KS,RZ],[0,-KS,RZ],[-KH,0,nap(32.22)]]);
// Lisenen tussen de vier traveeën (foto's uit zuid en noordwest): 0,6 m breed, 0,25 m voor de gevel, tot net onder de goot.
const BAYS=[-5.9,1.15,8.2];
const lisenen=BAYS.flatMap(u=>[box(u-.3,-VW-.25,u+.3,-VW+.1,5.35),box(u-.3,VW-.1,u+.3,VW+.25,5.35)]);
// Westgevel: staat 0,4 m boven het dakvlak uit, met vlakke schouders van 0,6 m op de hoeken (foto's).
const gable=(()=>{const pts=[[-VW,B]];for(let v=-VW;v<=VW+1e-9;v+=.25){const z=Math.max(roofZ(v)+.4,6.75);pts.push([v,Math.min(z,roofZ(0)+.4)])}pts.push([VW,B]);
  return prism(pts,0,.4).rotate([90,0,90]).translate([UW,0,0])})();
nave=union([nave,...lisenen,gable]);
const cuts=[];
// Langsgevels: vier rondboogvensters per zijde, midden in de traveeën; zuidoost en noordwest gelijk (foto's).
for(const u of [-9.4,-2.4,4.7,10.6])cuts.push(niche('v-',-VW,u,1.4,2.2,5.1),niche('v+',VW,u,1.4,2.2,5.1));
// Westgevel naast de toren: twee rondboogvensters op 2,1 m van de hoeken.
for(const v of [-3.98,3.98])cuts.push(niche('u-',UW,v,1.3,1.5,4.1));
nave=nave.subtract(union(cuts));

// ---------- toren ----------
// Hart x -14,6, y 0 (top van de spits in het AHN); voorgevel x -16,4 (BAG -16,35). Ingangsgeleding 4,0 m breed tot
// NAP +12,1, daarboven drie geledingen die telkens iets terugspringen, een kroonlijst tot NAP +24,4 (AHN-plat 24,4..24,5),
// een achtkante lantaarn tot NAP +27,4 en een ingezwenkte achtkante spits tot NAP +33,8 (AHN 32,7 op 0,5 m; foto's).
const TU=-14.6,TF=-16.4;
const sq=(h,z0,z1)=>box(TU-h,-h,TU+h,h,z1,z0);
const portal=box(TF,-2.0,-12.6,2.0,nap(12.1));
const st2=box(TF,-1.9,TU+1.85,1.9,nap(15.3),nap(12.1)-.01);
const st3=sq(1.75,nap(15.3)-.01,nap(20.8));
const st4=sq(1.7,nap(20.8)-.01,nap(23.75));
// Kroonlijst: 0,25 m uitkraging onder 45 graden.
const cornice=hull([...[[1.7,nap(23.75)],[1.95,nap(24.0)],[1.95,nap(24.4)]].flatMap(([h,z])=>[[TU-h,-h,z],[TU+h,-h,z],[TU+h,h,z],[TU-h,h,z]])]);
const R8=a=>a/Math.cos(Math.PI/8);
const oct=(a,z)=>Array.from({length:8},(_,k)=>{const t=Math.PI/8+k*Math.PI/4;return [TU+R8(a)*Math.cos(t),R8(a)*Math.sin(t),z]});
// Lantaarn: achtkant met 2,6 m tussen de vlakken, open rondbogen als blinde nissen; kroonlijst en de uitgezwenkte voet
// van de spits onder 45 graden.
const lantern=hull([...oct(1.3,nap(24.4)-.01),...oct(1.3,nap(27.4))]);
const prof=[[1.3,nap(27.4)],[1.55,nap(27.65)],[1.7,nap(27.8)],[1.7,nap(27.95)],[1.25,nap(28.5)],[0.95,nap(29.2)],[0.7,nap(30.2)],[0.45,nap(31.4)],[0.22,nap(32.7)],[0.05,nap(33.8)]];
const spire=union(prof.slice(1).map((p,i)=>hull([...oct(prof[i][0],prof[i][1]),...oct(p[0],p[1])])));
let tower=union([portal,st2,st3,st4,cornice,lantern,spire]);
const tc=[];
// Voorgevel (x-): deur, oculus, blinde rondboog met lantaarn, hoog rondboogvenster, klein venster en wijzerplaat.
tc.push(niche('u-',TF,0,1.5,0,2.75),oculus('u-',TF,0,nap(10.45),.55),niche('u-',TF,0,1.3,nap(12.6),nap(14.9)),niche('u-',TF+.1,0,1.15,nap(16.0),nap(19.6)),oculus('u-',TU-1.7,0,nap(22.6),.6,.25));
// Zijgevels (y+ en y-): zijdeur, oculus in de tweede geleding, rondboogvenster en wijzerplaat; de achterkant boven het dak
// alleen een wijzerplaat.
for(const s of [-1,1]){const f=s<0?'v-':'v+';tc.push(niche(f,s*2.0,-14.9,1.0,0,2.6),oculus(f,s*1.9,TU,nap(13.7),.4),niche(f,s*1.75,TU,1.15,nap(16.0),nap(19.6)),oculus(f,s*1.7,TU,nap(22.6),.6,.25))}
tc.push(oculus('u+',TU+1.7,0,nap(22.6),.6,.25));
// Lantaarn: acht rondbogen van 0,6 m als nis van 0,25 m.
for(let k=0;k<8;k++)tc.push(niche('u+',TU+1.3,0,.6,nap(24.8),nap(27.0),.25).translate([-TU,0,0]).rotate([0,0,k*45]).translate([TU,0,0]));
tower=tower.subtract(union(tc));

// ---------- zaal en aanbouw ----------
// Zaal tegen de oostgevel (BAG): plat dak NAP +13,54 met mansardekanten van 50 graden: noordoost z = -1,182x - 0,279y +
// 37,26, noordwest -0,408x - 1,039y + 27,05 (NAP), en een dakvlak dat naar het schip afloopt (1,255x - 4,70) tot een
// kilgoot op NAP +12,0..12,5 tegen het schild. Ten noorden van het schip loopt de zaal tot x 10,98 door, daar vlak.
const P=[[12.6,-9.75],[24.95,-9.75],[22.2,1.56],[21.55,4.3],[20.9,6.1],[13.4,9.65],[11.6,9.64],[10.98,8.8],[10.98,6.0],[12.6,6.0]];
const flat=[0,0,nap(13.54)],ne=[-1.182,-.279,nap(37.26)],nw=[-.408,-1.039,nap(27.05)],sw=[1.255,0,nap(-4.70)];
const hall=union([roofed(P,[flat,ne,nw,sw]),roofed(P,[flat,ne,nw]).intersect(box(10.9,6.0,14.5,10,20))]);
// Aanbouw aan de zuidkant onder een lessenaarsdak z = 0,272y + 14,68 (NAP, 15 graden), van NAP +12,0 tegen de zaal tot
// 10,4 aan de zuidgevel (3D BAG en AHN).
const leanTo=roofed(rect(12.1,-15.9,24.2,-9.7),[[0,.272,nap(14.68)]]);

let church=union([nave,tower,hall,leanTo]);
if(process.argv.includes('--components'))for(const c of church.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(downFaces(church,B));
// Maaiveldpunten 0,7..0,8 m buiten de muren: langs beide langsgevels, voor de westgevel en achter de zaal, waar het
// maaiveld het laagst is (AHN-DTM 6,1 tegen 6,4..6,6 rond het schip); zonder die twee bleef de zaal boven het terrein.
const gs=[[-10,-6.8],[-3,-6.8],[4,-6.8],[10,-6.8],[-10,6.8],[-3,6.8],[4,6.8],[9,6.8],[-13.7,-4.5],[-13.7,4.5],[25.6,-5],[22.9,2.5]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',church]],catalog:{name:'Semsstraatkerk Stadskanaal',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gs,
  replacesBuildings:['NL.IMBAG.Pand.0037100000013413'],
  description:'Semsstraatkerk (1830) in Stadskanaal: zaalkerk met schilddak, lisenen en rondboogvensters, westtoren uit circa 1850 met kroonlijst, achtkante lantaarn en ingezwenkte spits, en een nieuwere zaal met plat dak en mansardekanten tegen de oostkant; oorsprong midden in het schip, +X langs de nok naar het noordoosten.',
  realWorld:{groundNapM:G,naveSizeM:[25.9,12.16],naveRidgeNapM:19.58,naveEavesNapM:12.0,naveRoofPitchDeg:[51,53],towerSizeM:[4.0,3.7],towerCorniceNapM:24.4,lanternTopNapM:27.4,spireTopNapM:33.8,hallRoofNapM:13.54,hallEavesNapM:[10.4,11.6],leanToRoofNapM:[10.4,12.0],builtYear:1830,towerBuiltYear:1850,clockYear:1866},
  sources:['https://reliwiki.nl/index.php/Stadskanaal,_Semsstraat_2_-_Semsstraatkerk','https://commons.wikimedia.org/wiki/Category:Semsstraatkerk_(Stadskanaal)','https://www.openstreetmap.org/way/286548998','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0037100000013413','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
