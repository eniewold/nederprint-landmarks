import {union,hull,prism,rect,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// De Nijhúzumer Tsjerke, Nijhuizum 7 (Súdwest-Fryslân): klein zaalkerkje op een lage terp, oorspronkelijk katholiek en
// sinds 1789 hervormd; het bouwjaar is onbekend (de luidklok van Ciprianus Crans is van 1729, de BAG noemt 1729). Bakstenen
// zaal van 12,1 × 6,2 m onder een pannen zadeldak met een schild op het oosten en een eenvoudige topgevel op het westen.
// Op de westgevel staat een vierkante houten dakruiter (rood) met twee rondboogvormige galmgaten per zijde, een witte
// kroonlijst en een vierzijdige spits met uitgezwenkte voet. Witte bakgoot langs beide langsgevels en het schild. Zuidgevel:
// rechthoekig venster bij de westgevel en drie rondboogvensters; noordgevel één rondboogvenster in het oosten; oostgevel
// blind; deur midden in de westgevel. Eén BAG-pand: 0104100000132032.
// Stelsel: u oost langs de nok (RD -10,99° vanaf oost, uit de BAG-langsgevels), v noord, u = 0 / v = 0 op RD 161556,010 /
// 554682,658 (midden van de BAG-contour); z boven maaiveld NAP +0,70 m (AHN-DTM 0,6..0,77 langs de muren).
const slug='de-nijhuzumer-tsjerke-nijhuizum',B=-.3,NAP=.7,O=[161556.01,554682.658],axis=[.98168,-.19056];
const roofed=(poly,planes,z=30)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Dakvlak dat vanaf de goot op hoogte E langs een muur (punt c, uitwendige normaal n) met helling s naar binnen oploopt.
const eavePlane=(c,n,E,s)=>[-s*n[0],-s*n[1],E+s*(n[0]*c[0]+n[1]*c[1])];

// Zaal: BAG u ±6,05, v ±3,11. Dak 50° (AHN-DSM 1,2 per m op beide vlakken en het schild) met de goot op NAP +4,40 langs de
// muren (3D BAG 4,16..4,54) en de nok op NAP +8,15 (3D BAG 8,20..8,25, AHN 8,0..8,2); het schild op het oosten heeft
// dezelfde helling, zodat de nok op u 2,94 eindigt (AHN: 3,0).
const U=6.05,W=3.11,E=4.4-NAP,R=8.15-NAP,S=(R-E)/W;
const walls=[[[-U,W],[U,W],[0,1]],[[U,W],[U,-W],[1,0]],[[U,-W],[-U,-W],[0,-1]]]; // [punt a, punt b, normaal]
const body=roofed(rect(-U,-W,U,W),walls.map(([a,,n])=>eavePlane(a,n,E,S)));
// Topgevel op het westen: 0,6 m dik en 0,2 m boven het dakvlak (foto's: gemetselde gevelrand boven de pannen).
const GT=.6,gable=roofed(rect(-U,-W,-U+GT,W),[eavePlane([0,W],[0,1],E+.2,S),eavePlane([0,-W],[0,-1],E+.2,S)]);
// Witte bakgoot langs de langsgevels en het schild (foto's 1969..2018): kraag van 47° tot 0,3 m buiten de muur.
const gutter=(a,b,n,E,e0=.15,e1=.15)=>{const d=[b[0]-a[0],b[1]-a[1]],l=Math.hypot(...d),t=[d[0]/l,d[1]/l],p=[];
  for(const [q,s] of [[a,-e0],[b,e1]])for(const [dn,z] of [[-.3,E-.85],[.3,E-.2],[.3,E+.1],[-.3,E+.1]])p.push([q[0]+t[0]*s+n[0]*dn,q[1]+t[1]*s+n[1]*dn,z]);return hull(p)};
const gutters=[gutter([-U,W],[U,W],[0,1],E,0,.15),gutter([U,W],[U,-W],[1,0],E),gutter([U,-W],[-U,-W],[0,-1],E,.15,0)];

// Dakruiter (AHN-DSM: kroonlijst u -6,0..-4,2, v -1,0..0,8, bovenkant NAP +9,2..+9,4; foto's 1969..2018 voor de
// verhoudingen): vierkante kast van 1,65 m die net achter de topgevel op de nok staat, met de onderkant van de kroonlijst
// 1,9 m boven het dak aan de noordzijde; kroonlijst 0,3 m dik en 0,15 m uitkragend op een kraag van 53°; spits van 2,7 m
// met een uitgezwenkte voet tot NAP +12,1 (AHN-maximum 12,1, het topje met bol en haan valt erbuiten).
const DC=-5.1,DH=.825,DK=.975,DZ=8.4,DT=8.7,DP=11.4;
const sq=(h,z,c=DC)=>[[c-h,-h,z],[c+h,-h,z],[c+h,h,z],[c-h,h,z]];
const turret=union([prism(rect(DC-DH,-DH,DC+DH,DH),5.5,DZ-.2),hull([...sq(DH,DZ-.2),...sq(DK,DZ),...sq(DK,DT)]),
  hull([...sq(.9,DT-.01),...sq(.58,DT+.4)]),hull([...sq(.58,DT+.39),[DC,0,DP]])]);

let solid=union([body,gable,...gutters,turret]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1 hoogte; spitse top van 50° of recht (flat).
const niche=(c,n,w,z0,z1,depth=.35,flat=false)=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  const prof=flat?[[-r,z0],[r,z0],[r,z1],[-r,z1]]:[[-r,z0],[r,z0],[r,z1-1.2*r],[0,z1],[-r,z1-1.2*r]];
  // Een rechte bovenkant loopt naar achteren 50° af, zodat de nis zonder steun print.
  for(const dd of [-.3,depth])for(const [s,z] of prof)pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,flat&&z===z1?z1-1.2*dd:z]);return hull(pts)};
const N=[0,1],Sd=[0,-1],Wd=[-1,0],cuts=[];
// Zuidgevel (Reliwiki 2008..2011, Commons 1969 en 2013): rechthoekig venster van 0,9 m bij de westgevel (1,5..2,6 m) en drie
// rondboogvensters van 1,0 m (1,5..3,35 m) op gelijke afstand; noordgevel één rondboogvenster in de oostelijke helft.
cuts.push(niche([-5.0,-W],Sd,.9,1.5,2.6,.35,true));
for(const u of [-2.6,.5,3.6])cuts.push(niche([u,-W],Sd,1,1.5,3.35));
cuts.push(niche([3.7,W],N,1,1.55,3.35));
// Westgevel: dubbele deur met witte omlijsting midden in de gevel, 1,2 × 2,4 m.
cuts.push(niche([-U,0],Wd,1.2,0,2.4,.35,true));
// Dakruiter: twee rondboogvormige galmgaten van 0,42 m (7,35..8,2 m) in elke zijde, 0,2 m diep (zodat de hoeken dicht blijven).
for(const [n,c] of [[[0,1],[DC,DH]],[[0,-1],[DC,-DH]],[[1,0],[DC+DH,0]],[[-1,0],[DC-DH,0]]]){const t=[-n[1],n[0]];
  for(const s of [-.38,.38])cuts.push(niche([c[0]+t[0]*s,c[1]+t[1]*s],n,.42,7.35,8.2,.2))}
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));
// Maaiveld: punten 0,6..0,9 m buiten de gevels, langs beide langsgevels en voor de kopse kanten.
const gp=[[-4,3.9],[0,3.9],[4,3.9],[-4,-3.9],[0,-3.9],[4,-3.9],[-6.9,1.6],[-6.9,-1.6],[6.9,1.6],[6.9,-1.6]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'De Nijhúzumer Tsjerke Nijhuizum',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0104100000132032'],description:'Klein zaalkerkje (klok 1729) onder een zadeldak met schild op het oosten, topgevel met deur op het westen en daarop een vierkante dakruiter met kroonlijst en vierzijdige spits; rondboogvensters in de zuidgevel en één in de noordgevel, witte bakgoot; oorsprong in het midden van de BAG-contour, X-as oost langs de nok.',realWorld:{groundNapM:NAP,eaveNapM:4.4,ridgeNapM:8.15,turretCorniceNapM:+(DT+NAP).toFixed(2),spireTopNapM:+(DP+NAP).toFixed(2),hallM:[12.1,6.22],turretM:1.65,bell:1729},sources:['https://reliwiki.nl/index.php/Nijhuizum,_Nijhuizum_7_-_Nijh%C3%BAzumer_Tsjerke','https://commons.wikimedia.org/wiki/Category:Kerk,_Nijhuizum','https://www.openstreetmap.org/way/293111975','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0104100000132032','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
