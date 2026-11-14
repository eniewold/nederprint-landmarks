import {union,hull,prism,rect,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Kerk van Vinkega (Noordwolderweg 23): voormalige hervormde kerk uit 1899 (architect B. Rouwkema), zaalkerk met driezijdig
// gesloten oostkant, consistorie met schilddak aan de oostgevel en een westtoren met twee lage hoekportalen. De open
// lantaarn met spits ging in 1969 van de toren (daarna een zadeldak, zo staat hij in het AHN); in 2022 kwam er een houten
// lantaarn met achtkante leien spits van het voormalige Johannes de Deo-ziekenhuis in Haarlem op. Eén BAG-pand: 0098100000017652.
// Stelsel: u oost langs de nok (RD 9,4° vanaf oost, uit de BAG-langsgevels en de 3D BAG-nok), v noord,
// u = 0 / v = 0 op RD 203894,79 / 543283,98 (midden van de westgevel van het schip); z boven maaiveld NAP +2,35 (AHN-DTM 2,3..2,5).
const slug='kerk-van-vinkega',B=-.3,NAP=2.35,O=[203894.79,543283.98],axis=[.986572,.163326];
const roofed=(poly,planes,z=40)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const nap=z=>z-NAP;
// Dakvlak vanaf een gootlijn p0→p1 (veelhoek linksom, buitennormaal rechts van de lijn): goot E op de muur, helling S naar binnen.
const edge=(p0,p1)=>{const dx=p1[0]-p0[0],dy=p1[1]-p0[1],l=Math.hypot(dx,dy);return {p0,p1,d:[dx/l,dy/l],n:[dy/l,-dx/l]}};
const plane=(p0,p1,E,S)=>{const {n}=edge(p0,p1);return [-S*n[0],-S*n[1],E+S*(n[0]*p0[0]+n[1]*p0[1])]};
// Bakgoot (witte goten op de foto's) langs een gootlijn: kraag van 45° tot 0,3 m buiten de muur, bovenkant langs het dakvlak.
const gutter=(p0,p1,E,S)=>{const {d,n}=edge(p0,p1),pts=[];
  for(const [p,s] of [[p0,-.3],[p1,.3]])for(const [o,z] of [[-.1,E-.9],[.3,E-.45],[.3,E-S*.3-.01],[-.1,E+S*.1-.01]])pts.push([p[0]+d[0]*s+n[0]*o,p[1]+d[1]*s+n[1]*o,z]);return hull(pts)};

// Schip: wanden v ±3,6 (BAG 3,42..3,78), westgevel op u 2,0 achter toren en hoekportalen, driezijdige sluiting met schuine
// zijden van u 17,45 naar u 19,85 (BAG). Zadeldak 43,8° (3D BAG 42..45°), nok NAP +11,2 (AHN-DSM 11,1..11,2, 3D BAG 11,1..11,3),
// goot NAP +7,74 (AHN 7,7..8,0 op de bakgoot); de sluiting krijgt drie schilden met dezelfde helling.
const S=.96,R=nap(11.2),W=3.6,E=R-S*W;
const naveP=[[2,-W],[17.45,-W],[19.85,-2.4],[19.85,2.4],[17.45,W],[2,W]];
const naveEaves=[[naveP[0],naveP[1]],[naveP[1],naveP[2]],[naveP[2],naveP[3]],[naveP[3],naveP[4]],[naveP[4],naveP[5]]];
const nave=roofed(naveP,naveEaves.map(([a,b])=>plane(a,b,E,S)));
const naveGutters=naveEaves.map(([a,b])=>gutter(a,b,E,S));

// Consistorie aan de oostgevel (BAG u 19,7..24,07, v -2,51..2,39, schuine oosthoeken): schilddak, goot NAP +5,3
// (3D BAG 5,1..5,5), nok NAP +7,2 (3D BAG 7,16..7,22) bij een helling van 0,85.
const CE=nap(5.3),CS=.85;
const consP=[[19.7,-2.47],[22.9,-2.5],[23.95,-1.6],[24.05,1.2],[23.15,2.25],[19.7,2.35]];
const consEaves=[[consP[0],consP[1]],[consP[1],consP[2]],[consP[2],consP[3]],[consP[3],consP[4]],[consP[4],consP[5]]];
const consistory=roofed(consP,consEaves.map(([a,b])=>plane(a,b,CE,CS)));
const consGutters=consEaves.map(([a,b])=>gutter(a,b,CE,CS));

// Westtoren (BAG u -1,33..2,1, 3,98 m breed; AHN tot u 2,5): metselwerk tot NAP +12,2 (gootlijn van het oude zadeldak in het
// AHN-DSM, nok 13,8). Daarop sinds 2022 (foto maart 2022, schaal uit goot en nok van het schip): een overgang met schuine
// zijden, een vierkante houten lantaarn van 2,5 m tot ~13,2 m, een klokvormige kap met overstek tot 13,5 m en een achtkante
// leien spits tot ~23,1 m boven maaiveld (NAP ~25,5); 8 zijden geteld op de foto van de spits bij de aannemer.
const TU0=-1.3,TU1=2.3,TW=1.9,TC=(TU0+TU1)/2,TT=nap(12.2);
const tower=prism(rect(TU0,-TW,TU1,TW),B,TT);
const sq=(h,z)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>[TC+a*h,b*h,z]);
const oct=(ap,z)=>{const r=ap/Math.cos(Math.PI/8);return Array.from({length:8},(_,k)=>{const t=Math.PI/8+k*Math.PI/4;return [TC+r*Math.cos(t),r*Math.sin(t),z]})};
const LH=1.25,L0=10.9,L1=13.2,CAP=13.5,SB=15.9,TOP=23.1;
const base=hull([...sq(TW-.05,TT-.1),...sq(1.4,L0)]);
const lantern=prism(rect(TC-LH,-LH,TC+LH,LH),L0-.1,L1);
const capKraag=hull([...sq(LH,L1-.35),...oct(1.9,CAP)]);
const cap=hull([...oct(1.9,CAP),...oct(1.15,SB)]);
const spire=hull([...oct(1.15,SB-.05),[TC,0,TOP]]);
// Steunberen aan weerszijden van de torendeur (foto 2018): 0,9 m breed, 0,55 m vooruit, versneden tot 5,2 m.
const towerButt=d=>hull([[TU0+.05,d*1.0,B],[TU0+.05,d*1.9,B],[TU0-.55,d*1.0,B],[TU0-.55,d*1.9,B],[TU0-.55,d*1.0,3.8],[TU0-.55,d*1.9,3.8],[TU0+.05,d*1.0,5.2],[TU0+.05,d*1.9,5.2]]);

// Lage hoekportalen naast de toren voor de westgevel (BAG u 0..2,1, v ±1,83..3,43; foto 2018): afgeschuinde buitenhoek en een
// schilddak tegen toren en gevel, goot ~3,4 m, top NAP +7,2..7,4 (AHN).
const PE=3.4,PS=1;
const portal=d=>{const p=d<0?[[0,-TW],[0,-3.0],[.6,-W],[2.05,-W],[2.05,-TW]]:[[0,TW],[2.05,TW],[2.05,W],[.6,W],[0,3.0]];
  const eav=d<0?[[p[0],p[1]],[p[1],p[2]],[p[2],p[3]]]:[[p[3],p[4]],[p[4],p[0]],[p[2],p[3]]];
  return [roofed(p,eav.map(([a,b])=>plane(a,b,PE,PS))),...eav.map(([a,b])=>gutter(a,b,PE,PS))]};

// Steunberen langs de langsgevels (foto 2022: zes per zijde, met versnijding): 0,9 m breed, 0,6 m diep tot 2,9 m,
// versmald tot 0,35 m op 4,6 m en schuin tegen de muur tot 5,0 m.
const butt=(u,d)=>{const pts=[];for(const s of [-.45,.45])for(const [o,z0,z1] of [[-.05,B,5.0],[.35,B,4.6],[.6,B,2.9]])pts.push([u+s,d*(W+o),z0],[u+s,d*(W+o),z1]);return hull(pts)};
const BU=[2.5,4.4,7.7,11,14.2,17];
const buttresses=BU.flatMap(u=>[butt(u,1),butt(u,-1)]);

let solid=union([nave,...naveGutters,consistory,...consGutters,tower,base,lantern,capKraag,cap,spire,towerButt(1),towerButt(-1),...portal(1),...portal(-1),...buttresses]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1 hoogte, top van 50°.
const niche=(c,n,w,z0,z1,depth=.35)=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  for(const dd of [-.3,depth])for(const [s,z] of [[-r,z0],[r,z0],[r,z1-1.2*r],[0,z1],[-r,z1-1.2*r]])pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z]);return hull(pts)};
// Rechthoekig venster: bovenkant onder 50° naar binnen, zodat de nis zonder steun print.
const win=(c,n,w,z0,z1,depth=.3)=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  for(const [dd,zt] of [[-.3,z1],[depth,z1-.25]])for(const [s,z] of [[-r,z0],[r,z0],[r,zt],[-r,zt]])pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z]);return hull(pts)};
const Wn=[-1,0],En=[1,0],Nn=[0,1],Sn=[0,-1],cuts=[];
// Schip (foto's 1965 en 2022): vier rondboogvensters per zijde tussen de steunberen (1,45 m, 1,75..4,9 m) en een smal venster
// in elke schuine zijde van de sluiting.
for(const d of [1,-1]){const n=d>0?Nn:Sn;
  for(const u of [6.05,9.35,12.6,15.6])cuts.push(niche([u,d*W],n,1.45,1.75,4.9));
  const ch=d<0?edge(naveP[1],naveP[2]):edge(naveP[3],naveP[4]);
  cuts.push(niche([(ch.p0[0]+ch.p1[0])/2,(ch.p0[1]+ch.p1[1])/2],ch.n,.8,1.75,4.9));
// Consistorie: breed rechthoekig venster in de langsgevel (foto 2022).
  cuts.push(win([21.6,d>0?2.3:-2.48],n,1.8,1.0,2.2))}
// Toren: deur met bovenlicht in een rondboog (1,6 m, tot 4,0 m), twee vensters (5,2..6,3 m), twee galmgaten per vrije zijde
// (7,6..9,3 m) en een spitsboog in elke zijde van de lantaarn.
cuts.push(niche([TU0,0],Wn,1.6,0,4.0));
for(const s of [-.85,.85]){cuts.push(win([TU0,s],Wn,.6,5.2,6.3),niche([TU0,s],Wn,.6,7.6,9.3));
  for(const d of [1,-1])cuts.push(niche([TC+s,d*TW],d>0?Nn:Sn,.6,7.6,9.3))}
for(const [c,n] of [[[TC-LH,0],Wn],[[TC+LH,0],En],[[TC,LH],Nn],[[TC,-LH],Sn]])cuts.push(niche(c,n,1.5,L0+.25,L1-.45,.3));
// Hoekportalen: venster in de voorgevel.
for(const d of [1,-1])cuts.push(win([0,d*2.5],Wn,.7,1.2,2.4));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));
// Maaiveld: punten 0,6..1 m buiten de gevels (voor toren en portalen, langs beide langsgevels, consistorie); verder naar het
// oosten (u > 26) ligt een sloot.
const gp=[[-2.4,-1],[-2.4,1],[-.8,-3],[-.8,3],[5,4.5],[5,-4.5],[11,4.5],[11,-4.5],[16,4.5],[16,-4.5],[22,3],[22,-3.2],[24.8,0]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Kerk van Vinkega',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0098100000017652'],description:'Zaalkerk uit 1899 met driezijdig gesloten oostkant onder zadeldak met schilden, steunberen, consistorie met schilddak, westtoren met lage hoekportalen en sinds 2022 een houten lantaarn met achtkante leien spits; oorsprong midden op de westgevel van het schip, X-as oost langs de nok.',realWorld:{groundNapM:NAP,eaveNapM:+(E+NAP).toFixed(2),ridgeNapM:11.2,consistoryRidgeNapM:+(CE+CS*2.4+NAP).toFixed(2),towerMasonryNapM:12.2,lanternTopNapM:+(L1+NAP).toFixed(2),spireTopNapM:+(TOP+NAP).toFixed(2),naveM:[19.85,7.2],lengthM:25.35,built:1899,spire:2022},sources:['https://reliwiki.nl/index.php/Vinkega,_Noordwolderweg_23_-_Ned._Herv._Kerk','https://commons.wikimedia.org/wiki/File:Vinkega_kerk_herbouw_kerktoren_2022.jpg','https://commons.wikimedia.org/wiki/File:Finkegea,_tsjerke.jpg','https://commons.wikimedia.org/wiki/File:Torenspits_uit_Haarlem_voor_kerk_in_Vinkega.jpg','https://commons.wikimedia.org/wiki/File:Aanzicht,_Kerk_%3F_-_Vinkega_-_20242547_-_RCE.jpg','https://www.openstreetmap.org/way/282423691','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0098100000017652','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
