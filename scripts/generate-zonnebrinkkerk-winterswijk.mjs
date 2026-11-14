import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Zonnebrinkkerk Winterswijk, Zonnebrink 61: gereformeerde kerk uit 1905-1906 van Tjeerd Kuipers, geen monument. Bakstenen
// kruiskerk: schip en dwarsschip met zadeldaken van dezelfde nokhoogte, een topgevel met pinakel naar de straat (noordwest)
// met een ingangsportaal ervoor, links daarvan een slanke toren met uurwerkfrontons en een achtkante leien naaldspits met
// hoekbroches, een lage aanbouw met lessenaarsdak tussen toren en noordarm, een plat aanbouwtje achter het koor (1950,
// kerkenraadskamer) en het kerkcentrum van 1981 aan de zuidzijde: platte daken, afgeknotte schilddaken met pannen rondom en
// een glazen frontontje naar de straat. Eén BAG-pand (0294100000411401) voor kerk en centrum samen.
// Gebouwstelsel: u langs het schip van de straatgevel naar achteren (-31,8 graden in RD, de richting van de BAG-gevels van
// de kerk), v 90 graden linksom (noordoost). De westhoek van de toren, RD 246804,07 / 443241,41, ligt op u = 0, v = 0.
// De oorsprong ligt op de kruising van de nokken (u = 13,85, v = -6,3); het model staat in x = u - 13,85, y = v + 6,3; de
// straatgevel kijkt naar -x, het kerkcentrum ligt naar -y.
// Hoogtes ten opzichte van het maaiveld: AHN dtm_05m NAP +34,34 tot +34,47 rond de kerk, +34,57 tot +34,69 aan de oostkant
// (3D BAG-maaiveld 34,31); de modelnul op NAP +34,40.
const slug='zonnebrinkkerk-winterswijk',G0=34.40,B=-.3,UO=13.85,VO=-6.3;
const C0=[246804.07,443241.41],A=-31.8*Math.PI/180,ax=[Math.cos(A),Math.sin(A)],nx=[-ax[1],ax[0]];
const O=[+(C0[0]+UO*ax[0]+VO*nx[0]).toFixed(2),+(C0[1]+UO*ax[1]+VO*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// RD → gebouwstelsel.
const toUV=([x,y])=>{const d=[x-C0[0],y-C0[1]];return [d[0]*ax[0]+d[1]*ax[1],d[0]*nx[0]+d[1]*nx[1]]};
// z <= a u + b v + c voor elk vlak [a, b, c].
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const roofed=(poly,planes,top=30)=>trim(prism(poly,B,top),planes);

// Schip en dwarsschip (3D BAG LoD2.2 en AHN-DSM): beide nokken op NAP +46,05, alle dakvlakken 41,6 graden (helling 0,887;
// 3D BAG 41,1-43,4, AHN 41-45). Schip u = 2,25 (topgevel) tot 21,4 (oostgevel), v = -1,0 tot -11,6, nok op v = -6,3,
// goten op NAP +41,35. Dwarsschip u = 8,9 tot 19,1, v = 3,5 (noordgevel) tot -16,1 (zuidgevel), nok op u = 13,85 (DSM en 3D BAG:
// 13,75-13,9); het westelijke dakvlak van de zuidarm loopt over het kerkcentrum door tot u = 8,0 (3D BAG: 7,8-8,4).
const K=.887,RIDGE=46.05-G0;
const naveRoof=[[0,-K,RIDGE+K*VO],[0,K,RIDGE-K*VO]];
const transRoof=[[K,0,RIDGE-K*UO],[-K,0,RIDGE+K*UO]];
const nave=roofed(rect(2.25,-11.6,21.4,-1.0),naveRoof);
const transept=roofed([[8.9,3.5],[8.9,-11.6],[8.0,-11.6],[8.0,-16.1],[19.1,-16.1],[19.1,3.5]],transRoof);
// Pinakel op de top van de straatgevel (foto's: gemetselde pinakel met stenen kapje, ruim 1 m boven de nok): 0,9 m breed.
const pinnacle=union([prism(rect(1.95,VO-.45,2.85,VO+.45),B,RIDGE+.85),hull([[1.95,VO-.45,RIDGE+.85],[2.85,VO-.45,RIDGE+.85],[2.85,VO+.45,RIDGE+.85],[1.95,VO+.45,RIDGE+.85],[2.4,VO,RIDGE+1.4]])]);
// Schoorsteen tegen de noordhelft van de oostgevel (foto 2009 vanaf het oosten): 0,9 m, 1 m boven het dakvlak.
const chimney=prism(rect(20.6,-4.0,21.55,-3.1),B,RIDGE-K*(-3.55-VO)+1.0);

// Toren (BAG: u = 0 tot 2,9, v = -3,67 tot 0, de voorkant in de rooilijn van het portaal): schacht tot de kroonlijst op NAP
// +48,7, op elke zijde een uurwerkfronton tot NAP +50,1, daarboven een achtkante leien naaldspits met vier hoekbroches tot
// NAP +58,6 (AHN-DSM: 57,66 op een cel van 0,5 m naast de top; kroonlijst en frontons uit de frontale foto, geschaald op
// maaiveld en nok).
const TU0=0,TU1=2.9,TV0=-3.67,TV1=0,TC=[(TU0+TU1)/2,(TV0+TV1)/2],CORN=48.7-G0,FRONT=50.1-G0,TIP=58.6-G0,CH=.55;
const shaft=prism(rect(TU0,TV0,TU1,TV1),B,CORN);
const oct=[[TU0+CH,TV0],[TU1-CH,TV0],[TU1,TV0+CH],[TU1,TV1-CH],[TU1-CH,TV1],[TU0+CH,TV1],[TU0,TV1-CH],[TU0,TV0+CH]];
const spire=hull([...oct.map(([u,v])=>[u,v,CORN]),[TC[0],TC[1],TIP]]);
const broaches=[0,2,4,6].map(i=>{const p1=oct[(i+7)%8],p2=oct[i],c=[p1[0]===p2[0]?p1[0]:p2[0],p1[1]===p2[1]?p1[1]:p2[1]];
  // hoekpunt van de rechthoek tussen de twee afgeschuinde punten
  const corner=[[TU0,TV0],[TU1,TV0],[TU1,TV1],[TU0,TV1]].reduce((b,q)=>Math.hypot(q[0]-(p1[0]+p2[0])/2,q[1]-(p1[1]+p2[1])/2)<Math.hypot(b[0]-(p1[0]+p2[0])/2,b[1]-(p1[1]+p2[1])/2)?q:b);
  const m=[(p1[0]+p2[0])/2,(p1[1]+p2[1])/2],t=.17;
  return hull([[corner[0],corner[1],CORN],[p1[0],p1[1],CORN],[p2[0],p2[1],CORN],[m[0]+(TC[0]-m[0])*t,m[1]+(TC[1]-m[1])*t,CORN+(TIP-CORN)*t]])});
// Uurwerkfrontons (foto's: wijzerplaat in een driehoekig fronton midden op elke zijde, ongeveer 1,7 m breed): driehoekige
// prisma's van de gevel 1,3 m de spits in.
const pediment=(along,at,w,dir)=>{const p=[];for(const s of [-w/2,w/2])for(const d of [0,1.3])p.push(along==='u'?[at-dir*d,TC[1]+s,CORN]:[TC[0]+s,at-dir*d,CORN]);
  for(const d of [0,1.3])p.push(along==='u'?[at-dir*d,TC[1],FRONT]:[TC[0],at-dir*d,FRONT]);return hull(p)};
const pediments=[pediment('u',TU0,1.7,-1),pediment('u',TU1,1.7,1),pediment('v',TV0,1.7,-1),pediment('v',TV1,1.7,1)];

// Ingangsportaal voor de topgevel (BAG: u = 0 tot 2,25, v = -3,67 tot -10,3): lessenaarsdak van NAP +37,6 aan de straat tot
// +39,0 tegen de gevel (3D BAG 31 graden), met in het midden een eigen topgeveltje boven de deur, 3,5 m breed, nok op NAP
// +39,8 (foto's).
const porch=roofed(rect(0,-10.3,2.3,TV0),[[(4.6-3.2)/2.25,0,3.2]],8);
const porchGable=roofed(rect(0,VO-1.75,2.3,VO+1.75),[[0,-1.03,5.4+1.03*VO],[0,1.03,5.4-1.03*VO]],8);
// Lage aanbouw tussen toren en noordarm (BAG: u = 5,5 tot 8,9, v = -1,0 tot 5,6): lessenaarsdak van NAP +40,0 aan de
// straatkant tot +41,6 tegen het dwarsschip (3D BAG 25,7 graden, AHN 40,1-41,4).
const annex=roofed([[5.5,-1.0],[8.95,-1.0],[8.95,5.6],[7.4,5.2],[5.5,4.8]],[[.47,0,5.6-.47*5.5]],10);

// Kerkcentrum (1981) en kerkenraadskamer (1950): dakvlakken uit de 3D BAG (LoD2.2), elk als planvergelijking boven zijn
// veelhoek; platte daken op hun gemiddelde hoogte. Zie centreFaces() onderaan. Afgeknotte schilddaken met goten op NAP
// +37,9..38,3 en platte toppen op +39,5 (noordwestblok, lantaarn, oostblok) en +39,95 (zuidblok); platte daken op +38,2..38,4
// en het aanbouwtje achter het koor op +37,65.
const fitPlane=(pts)=>{let s=[[0,0,0],[0,0,0],[0,0,0]],r=[0,0,0];for(const [u,v,z] of pts){const q=[u,v,1];for(let i=0;i<3;i++){r[i]+=q[i]*z;for(let k=0;k<3;k++)s[i][k]+=q[i]*q[k]}}
  const det=(m)=>m[0][0]*(m[1][1]*m[2][2]-m[1][2]*m[2][1])-m[0][1]*(m[1][0]*m[2][2]-m[1][2]*m[2][0])+m[0][2]*(m[1][0]*m[2][1]-m[1][1]*m[2][0]);
  const D=det(s);return [0,1,2].map(i=>det(s.map((row,j)=>row.map((x,k)=>k===i?r[j]:x)))/D)};
const centre=centreFaces().map(face=>{const pts=face.map(([x,y,z])=>[...toUV([x+246800,y+443200]),z-G0]);const poly=pts.map(([u,v])=>[u,v]);
  let [a,b,c]=fitPlane(pts);const zs=pts.map(p=>p[2]),zmean=zs.reduce((s,z)=>s+z,0)/zs.length;
  if(Math.atan(Math.hypot(a,b))<3*Math.PI/180){a=0;b=0;c=zmean}
  return roofed(poly,[[a,b,c]],Math.max(...zs)+1)});
// Vulstukken langs schip en dwarsschip waar de 3D BAG het kerkdak over het centrum liet doorlopen.
const fills=[prism(rect(5.55,-16.15,8.95,-11.55),B,39.52-G0),prism(rect(18.5,-12.1,21.45,-11.55),B,38.24-G0)];
// Glazen frontontje in het westelijke dakschild van het noordwestblok (foto's 2009 en 2023; 3D BAG: vlakke strook in het
// dakschild): 2,4 m breed, nok tegen het platte dak.
const dormer=roofed(rect(6.95,-21.5,9.0,-19.1),[[0,-1.2,5.0-1.2*20.3],[0,1.2,5.0+1.2*20.3]],8);
// Plint onder het hele BAG-pand tot 3,0 m, zodat er tussen de delen geen gaten vallen.
const base=prism(bagFootprint().map(([x,y])=>toUV([x+246800,y+443200])),B,3.0);

let solid=union([base,nave,transept,pinnacle,chimney,shaft,spire,...broaches,...pediments,porch,porchGable,annex,...centre,...fills,dormer]);

// Vensters, deuren en blinde nissen met een spitse bovenkant van 45 graden. niche(u, v, hoek, breedte, z0, z1, diepte): (u, v)
// op het geveloppervlak, hoek = richting de muur in.
const niche=(u,v,ang,w,z0,z1,depth=.35)=>{const r=w/2,p=[];
  for(const [a,b] of [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]])for(const d of [-.6,depth])p.push([a,d,b]);
  return hull(p).rotate([0,0,ang-90]).translate([u,v,0])};
const cuts=[];
// Toren: deur en spitsboogvenster in de straatgevel, galmgaten op alle vier zijden, venster in de noordzijde.
cuts.push(niche(TU0,TC[1],0,1.1,0,2.8),niche(TU0,TC[1],0,1.0,5.2,9.0));
cuts.push(niche(TU0,TC[1],0,.9,11.0,12.9),niche(TU1,TC[1],180,.9,11.0,12.9),niche(TC[0],TV0,90,.9,11.0,12.9),niche(TC[0],TV1,-90,.9,11.0,12.9));
cuts.push(niche(TC[0],TV1,-90,.9,5.2,8.6));
// Topgevel (u = 2,25): drie spitsboogvensters boven het portaal, het middelste hoger.
cuts.push(niche(2.25,VO,0,1.0,5.0,8.9),niche(2.25,VO-1.25,0,.9,5.2,8.4),niche(2.25,VO+1.25,0,.9,5.2,8.4));
// Portaal: deur onder het topgeveltje en een venster rechts.
cuts.push(niche(0,VO,0,1.6,0,3.0),niche(0,-9.2,0,.9,1.0,2.6));
// Aanbouw: twee hoge vensters en een deur in de straatgevel (u = 5,5).
cuts.push(niche(5.5,3.4,0,.9,3.9,5.1),niche(5.5,2.2,0,.9,3.9,5.1),niche(5.5,.1,0,1.0,0,2.4));
// Dwarsschip: in beide kopgevels vijf spitsboogvensters, in het midden het hoogst; in de noordgevel daaronder vijf lage
// vensters en een deur, in de zuidgevel staat het kerkcentrum ervoor (vensters pas boven het platte dak).
const lanc=[[-2.5,8.3],[-1.25,9.0],[0,9.6],[1.25,9.0],[2.5,8.3]],TCU=14.0;
for(const [du,top] of lanc){cuts.push(niche(TCU+du,3.5,-90,.9,4.4,top),niche(TCU+du,3.5,-90,.9,1.2,2.9),niche(TCU+du,-16.1,90,.9,5.7,top))}
cuts.push(niche(9.7,3.5,-90,1.0,0,2.3));
// Schip, zuidmuur boven het kerkcentrum: vier rondboogvensters tussen topgevel en dwarsschip.
for(const u of [3.4,4.7,6.0,7.3])cuts.push(niche(u,-11.6,90,.9,5.4,6.6));
// Oostgevel van het schip: drie blinde spitsboognissen boven het platte aanbouwtje.
cuts.push(niche(21.4,VO,180,.9,4.2,9.0),niche(21.4,VO-1.3,180,.9,4.2,8.4),niche(21.4,VO+1.3,180,.9,4.2,8.4));
// Een dakvlak van de 3D BAG laat bij het koppelen een plat restje zonder volume achter; alleen echte delen houden.
solid=union(solid.subtract(union(cuts)).decompose().filter(c=>c.volume()>.01)).translate([-UO,-VO,0]);

if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,5-1 m buiten de gevels: twee voor de straatgevel, vier langs de noordkant, twee aan de oostkant, vier
// langs de straatkant en de zuidpunt van het kerkcentrum (in het gebouwstelsel u, v; hieronder als x = u - 13,85, y = v + 6,3).
const groundSamplePoints=[[-.7,-1.8],[-.7,-7],[7,6.2],[11,4.2],[22.1,-3],[27,-12],[36.9,-22],[3.4,-14],[6.3,-20],[12,-24.6],[20.6,-42],[30,-49.4]].map(([u,v])=>[+(u-UO).toFixed(2),+(v-VO).toFixed(2)]);
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Zonnebrinkkerk Winterswijk',origin:O,xAxis:axis,groundOffsetMetres:-.45,groundSamplePoints,
  replacesBuildings:['NL.IMBAG.Pand.0294100000411401'],
  description:'Kruiskerk van Tjeerd Kuipers (1906): schip en dwarsschip met zadeldaken, topgevel met pinakel en ingangsportaal naar de straat (-x), toren met uurwerkfrontons en achtkante naaldspits, lage aanbouwen en het kerkcentrum van 1981 met afgeknotte schilddaken naar -y; oorsprong op de kruising van de nokken.',
  realWorld:{groundNapM:G0,ridgeNapM:46.05,eavesNapM:+(RIDGE-K*5.3+G0).toFixed(2),roofPitchDeg:+(Math.atan(K)*180/Math.PI).toFixed(1),towerCorniceNapM:+(CORN+G0).toFixed(2),spireTipNapM:+(TIP+G0).toFixed(2),naveM:[19.15,10.6],transeptM:[10.2,19.6],towerM:[2.9,3.67]},
  sources:['https://reliwiki.nl/index.php/Winterswijk,_Zonnebrink_61_-_Zonnebrinkkerk','https://nl.wikipedia.org/wiki/Zonnebrinkkerk','https://www.wikidata.org/wiki/Q2617346','https://commons.wikimedia.org/wiki/Category:Zonnebrinkkerk_(Winterswijk)','https://www.openstreetmap.org/way/275456767','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0294100000411401','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));

// BAG-contour van pand 0294100000411401 (PDOK BAG WFS), RD min 246800 / 443200.
function bagFootprint(){return [[6.43,39.95],[4.07,41.41],[2.17,38.27],[-1.33,32.83],[0.62,31.16],[0.1,30.28],[1.43,29.46],[-1.85,23.92],[0.49,22.41],[-1.51,19.15],[-0.91,16.49],[7.02,11.31],[6.1,9.96],[9.06,8.2],[8.31,0.84],[6.41,1.03],[6.03,-2.74],[2.94,-2.43],[0.86,-4.13],[-0.11,-13.32],[1.58,-15.4],[10.33,-16.26],[10.55,-14.51],[17.69,-15.17],[19.85,-13.47],[20.43,-9.35],[21.83,-9.37],[24.19,13.22],[19.74,13.63],[19.53,13.27],[18.14,14.21],[20.47,18.17],[20.68,21.26],[19.05,22.22],[19.95,23.67],[18.74,24.44],[21.72,29.22],[19.76,30.43],[22.16,34.31],[13.49,39.67],[14.6,41.48],[11.21,42.59],[8.22,37.65],[5.89,39.1]]}
// Dakvlakken van het kerkcentrum en de kerkenraadskamer uit de 3D BAG (LoD2.2, AHN4 2021), [x, y, z] met x, y in RD min
// 246800 / 443200 en z in NAP. 3D BAG: CC BY 4.0, 3DGI / TU Delft.
function centreFaces(){return [[[0.14,24.4,39.51],[2.8,28.68,39.52],[2.37,28.94,39.04],[1.38,29.39,38.01],[-1.38,24.73,38.1],[-0.23,24.31,39.25]],[[-1.38,24.73,38.99],[-1.86,23.91,38.09],[0.48,22.39,38.09],[0.41,22.29,37.97],[1.78,22.72,39.01],[0.91,23.92,39.52],[0.14,24.4,39.51],[-0.23,24.31,39.25]],[[-0.68,17.92,39.52],[-0.02,18.97,39.52],[-0.88,20.18,37.99],[-1.52,19.13,38],[-1.22,17.79,39.08]],[[2,14.57,37.93],[2.61,15.24,38.93],[1.84,16.33,39.51],[1.61,16.51,39.54],[-0.68,17.92,39.52],[-1.22,17.79,39.08],[-0.92,16.48,38.01]],[[19.68,-9.42,38.68],[18.95,-10.13,39.51],[18.59,-13.92,39.49],[18.82,-14.29,39.15],[19.84,-13.48,37.97],[20.33,-10.02,37.78],[20,-9.71,38.24]],[[2.07,22.31,39.53],[1.78,22.72,39.01],[0.41,22.29,37.97],[-0.49,20.82,37.99],[0.28,20.25,39.05],[1.65,21.63,39.53]],[[14.13,-9.62,39.51],[18.95,-10.13,39.51],[19.68,-9.42,38.68],[19.17,-8.95,38.24],[14.26,-8.44,38.25],[14.17,-9.22,39.08]],[[9.8,-4.91,39.94],[11.59,-3.38,38.28],[2.86,-2.5,38.29],[1.92,-3.27,39.12],[2.66,-4.17,39.93]],[[-0.12,-13.33,38.13],[0.74,-14.39,39.07],[1.71,-13.63,39.93],[2.66,-4.17,39.93],[1.92,-3.27,39.12],[0.85,-4.14,38.16]],[[8.83,-14.34,39.95],[1.71,-13.63,39.93],[0.74,-14.39,39.07],[1.57,-15.41,38.13],[10.32,-16.28,38.16],[10.38,-15.86,38.59],[9.88,-15.65,38.75]],[[8.83,-14.34,39.95],[9.8,-4.91,39.94],[2.66,-4.17,39.93],[1.71,-13.63,39.93]],[[12.4,-14.47,38.2],[12.5,-14.48,38.31],[13.72,-13.41,39.49],[14.13,-9.62,39.51],[14.17,-9.22,39.51],[13.01,-8.88,38.24]],[[18.59,-13.92,39.49],[13.72,-13.41,39.49],[12.5,-14.48,38.31],[12.4,-14.47,38.31],[12.39,-14.58,38.2],[12.38,-14.7,38.08],[17.68,-15.19,38.15],[18.82,-14.29,39.15]],[[10.54,-14.53,38.19],[11.59,-3.38,38.28],[9.8,-4.91,39.94],[8.83,-14.34,39.95],[9.88,-15.65,38.75],[10.38,-15.86,38.22],[10.49,-14.94,38.2]],[[13.72,-13.41,39.49],[18.59,-13.92,39.49],[18.95,-10.13,39.51],[14.13,-9.62,39.51]],[[6.94,13.23,39.6],[10.31,18.65,39.62],[7.36,20.53,39.59],[3.57,22.94,39.54],[3.12,23.11,39.54],[3.19,23.18,39.54],[2.78,23.44,39.53],[3.72,24.95,39.54],[4.34,27.06,39.54],[4.51,27.64,39.54],[2.8,28.68,39.52],[0.14,24.4,39.51],[0.91,23.92,39.52],[1.78,22.72,39.53],[2.07,22.31,39.53],[1.65,21.63,39.53],[0.28,20.25,39.52],[-0.49,20.82,39.51],[-0.88,20.18,39.51],[-0.02,18.97,39.52],[-0.68,17.92,39.52],[1.61,16.51,39.54],[1.84,16.33,39.55],[2.61,15.24,39.56],[2,14.57,39.55],[3.39,13.66,39.57],[3.85,14.2,39.57],[5.88,13.88,39.59]],[[6.8,11.44,37.82],[7.05,11.78,38.29],[7.54,12.43,39.2],[7.05,12.83,39.29],[6.94,13.23,39.6],[5.88,13.88,39.59],[3.85,14.2,38.68],[3.39,13.66,37.9]],[[15.53,0.02,38.73],[15.93,-0.1,38.31],[16.04,-0.14,38.19],[16.8,7.86,38.28],[16.63,7.88,38.46],[16.41,7.49,38.65],[15.47,6.63,39.52],[14.9,1.39,39.53]],[[9.8,7.4,38.25],[9.62,8.67,38.26],[16.63,7.88,38.28],[16.8,7.86,38.28],[16.04,-0.14,38.19],[19.97,-1.36,38.18],[22.62,-1.77,38.19],[24.17,13.12,38.37],[23.87,13.14,38.36],[23.87,13.23,38.37],[19.74,13.62,38.36],[19.52,13.25,38.35],[18.13,14.19,38.36],[20.46,18.15,38.41],[20.49,18.58,38.42],[16.53,20.95,38.43],[16.11,20.24,38.42],[13.63,21.36,38.42],[11.95,17.6,38.37],[11.31,18.01,38.38],[9.44,14.95,38.34],[7.54,12.43,38.3],[7.05,11.78,38.29],[6.8,11.44,38.29],[7.01,11.3,38.29],[6.09,9.94,38.27],[9.05,8.18,38.26],[8.99,7.64,38.25],[9.38,7.52,38.25]],[[14.69,-0.53,38.31],[14.78,0.25,38.8],[15.53,0.02,38.73],[14.9,1.39,39.53],[10.15,2.14,39.53],[9.58,1.48,39.07],[9.17,0.33,38.31]],[[22.62,-1.77,38.3],[19.97,-1.36,38.3],[16.04,-0.14,38.31],[15.93,-0.1,38.31],[15.53,0.02,38.31],[14.78,0.25,38.31],[14.69,-0.53,38.31],[9.17,0.33,38.31],[8.66,0.41,38.31],[8.51,0.44,38.31],[8.63,1.4,38.32],[8.35,1.26,38.32],[8.3,0.82,38.31],[6.4,1.01,38.32],[6.02,-2.76,38.29],[2.94,-2.44,38.29],[2.86,-2.5,38.29],[11.59,-3.38,38.28],[10.54,-14.53,38.2],[12.38,-14.7,38.2],[12.39,-14.58,38.2],[12.4,-14.47,38.2],[13.01,-8.88,38.24],[14.17,-9.22,38.24],[14.26,-8.44,38.25],[19.17,-8.95,38.24],[19.68,-9.42,38.24],[20,-9.71,38.24],[20.33,-10.02,38.24],[20.42,-9.36,38.24],[21.83,-9.39,38.24]],[[11.31,18.01,38.38],[10.31,18.65,39.62],[6.94,13.23,39.6],[7.05,12.83,39.29],[7.54,12.43,38.63],[9.44,14.95,38.34]],[[9.8,7.4,38.65],[9.38,7.52,38.25],[8.99,7.64,37.87],[8.35,1.26,37.92],[8.63,1.4,38.18],[8.51,0.44,38.17],[8.66,0.41,38.31],[9.17,0.33,38.8],[9.58,1.48,39.07],[10.15,2.14,39.53],[10.67,7.15,39.51]],[[15.47,6.63,39.52],[10.67,7.15,39.52],[10.15,2.14,39.53],[14.9,1.39,39.53]],[[9.62,8.67,38.26],[9.8,7.4,39.38],[10.67,7.15,39.52],[15.47,6.63,39.52],[16.41,7.49,38.65],[16.63,7.88,38.28]],[[18.89,24.85,37.65],[16.53,20.95,37.74],[20.49,18.58,37.66],[20.68,21.25,37.63],[19.04,22.21,37.67],[19.95,23.65,37.63],[18.73,24.42,37.66],[18.97,24.8,37.65]]]}
