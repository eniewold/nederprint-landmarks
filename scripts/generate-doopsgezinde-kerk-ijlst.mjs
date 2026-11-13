import {CrossSection,union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Doopsgezinde kerk IJlst (Eegracht 28, 1857, M.N. Molenaar; rijksmonument 39856; BAG-bouwjaar 1898): gepleisterde
// zaalkerk met driezijdig gesloten westkant onder één steil pannendak, aan de straat (oost) een bakstenen halsgevel
// met hoekpilasters, holle schouders, hals met segmentvormige kap en een portiek. Ter weerszijden van het voorplein
// twee dienstgebouwtjes onder een zadeldak met schild voor en achter, met dakkapel en twee schoorstenen; achter het
// zuidelijke een lage aanbouw met lessenaarsdak.
// Gebouwstelsel: u langs de nok van west (driezijdige sluiting) naar oost (halsgevel), 7,4 graden in RD; v naar het noorden.
const slug='doopsgezinde-kerk-ijlst',B=-.3,O=[170843.506,558096.45],deg=7.4,axis=[+Math.cos(deg*Math.PI/180).toFixed(5),+Math.sin(deg*Math.PI/180).toFixed(5)];
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Hoogtes in m boven maaiveld NAP +1,20 (AHN dtm_05m rond de kerk: 1,0 west tot 1,4 zuid en voorplein).
// Kerk uit AHN dsm_05m en 3D BAG LoD2.2: nok NAP +12,25 over de hele lengte, langsdakvlakken 1,04 (46 graden),
// goot NAP +7,47 op de zijmuren; de schilden van de driezijdige sluiting lopen naar een nokpunt op u = -7,5.
// BAG-contour 0683100000290829 (kerkdeel) in het gebouwstelsel, tegen de klok: zuidwestschuinte, zuidmuur,
// halsgevel, noordmuur, noordwestschuinte, westzijde.
const FP=[[-10.72,-1.9],[-7.2,-4.6],[7.42,-4.6],[7.42,4.6],[-7.2,4.6],[-10.72,1.9]];
const E=6.27,RIDGE=11.05,S=1.04,APEX=[-7.5,0],OV=.25,GABLE=7.42;
const edges=FP.map((p,i)=>{const q=FP[(i+1)%FP.length],dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy);return {p,q,l,d:[dx/l,dy/l],n:[dy/l,-dx/l]}});
// Dakvlak per muur (niet de halsgevel): z = E + s * afstand naar binnen; de schilden gaan door het nokpunt.
const slope=e=>Math.abs(e.n[1])>.999?S:(RIDGE-E)/((e.n[0]*e.p[0]+e.n[1]*e.p[1])-(e.n[0]*APEX[0]+e.n[1]*APEX[1]));
const planes=edges.filter((e,k)=>k!==2).map(e=>{const s=slope(e);return [-s*e.n[0],-s*e.n[1],E+s*(e.n[0]*e.p[0]+e.n[1]*e.p[1])]});
const SMAX=Math.max(...edges.filter((e,k)=>k!==2).map(slope));
// Overstek van 0,25 m (gootlijst op de foto's) op een kraag van 45 graden; aan de oostkant staat de halsgevel.
const off=new CrossSection([FP]).offset(OV,'Miter',4).intersect(CrossSection.square([40,40]).translate([GABLE-40,-20])).toPolygons()[0];
const zFas=E-SMAX*OV-.1,zK=zFas-OV;
const nave=trim(hull([...FP.flatMap(([u,v])=>[[u,v,B],[u,v,zK]]),...off.flatMap(([u,v])=>[[u,v,zFas],[u,v,30]])]),planes);
// Halsgevel (frontale foto RCE 20119355, schaal uit de gevelbreedte 9,2 m en de kaphoogte NAP +13,3 uit het AHN):
// hoekpilasters 0,9 m breed tot 7,9 m, holle schouders naar een hals van 3,0 m breed vanaf 10,85 m, kroonlijst
// op een schuinte van 45 graden en een segmentvormige kap tot 12,1 m. Gevel 0,47 m dik, pilasters 0,2 m voor de gevel.
const half=[[4.6,7.9],[3.7,7.9],[3.1,8.05],[2.6,8.35],[2.2,8.8],[1.9,9.35],[1.68,10.0],[1.55,10.5],[1.5,10.85],[1.5,11.0],[1.75,11.25],[1.75,11.4],[1.45,11.7],[1.0,11.92],[.5,12.05]];
const outline=[[-4.6,B],[4.6,B],...half,[0,12.1],...half.slice().reverse().map(([v,z])=>[-v,z])];
const T=.47;
const gable=prism(outline,0,T).warp(p=>{const [v,z,w]=p;p[0]=GABLE-T+w;p[1]=v;p[2]=z});
const pilasters=[-1,1].map(s=>prism(rect(GABLE-.1,s>0?3.7:-4.6,GABLE+.2,s>0?4.6:-3.7),B,7.9));
// Portiek met zuilen en segmentfronton: 3,5 m breed, kroonlijst 4,55 m, fronton tot 5,4 m, 0,6 m voor de gevel.
const arc=[[1.75,4.55],[1.75,4.75],[1.2,5.1],[.6,5.3],[0,5.4]];
const portal=hull([GABLE-.1,GABLE+.6].flatMap(u=>[[u,-1.75,B],[u,1.75,B],...arc.flatMap(([v,z])=>[[u,v,z],[u,-v,z]])]));
// Lisenen tussen de traveeën en op de hoeken van de zijmuren: 0,9 m breed, 0,15 m voor de muur, tot onder de kraag.
const lis=[];for(const u of [-6.75,-3.9,-.5])for(const s of [-1,1])lis.push(prism(rect(u-.45,s>0?4.5:-4.75,u+.45,s>0?4.75:-4.5),B,zK));
lis.push(prism(rect(2.45,4.5,3.35,4.75),B,zK));
// Dienstgebouwtjes: 6,3 x 4,4 m, goot NAP +4,95, nok NAP +7,40 op v = +-6,8 van u = 7,35 tot 10,43 (3D BAG en AHN),
// zijvlakken 1,11 (48 graden), schilden voor en achter 1,51 (56 graden); ze staan 4,6 m voor de halsgevel uit.
const AU0=5.73,AU1=12.05,AV=6.8,AW=2.2,AE=3.75,AR=6.2,AS=(AR-AE)/AW,AH=(AR-AE)/1.62;
const annex=s=>{const vc=s*AV;return trim(prism(rect(AU0,vc-AW,AU1,vc+AW),B,20),[[0,-AS,AR+AS*vc],[0,AS,AR-AS*vc],[AH,0,AE-AH*AU0],[-AH,0,AE+AH*AU1]])};
// De binnenzijde valt 0,2 m in het schip zodat de delen overlappen.
const annexBody=s=>union([annex(s),prism(rect(AU0,s>0?4.4:-4.8,7.2,s>0?4.8:-4.4),B,AE-.2)]);
// Twee schoorstenen per gebouwtje op de nokeinden (AHN-pieken NAP +8,2 bij 0,5 m raster), 0,9 x 0,9 m tot NAP +8,4.
const chimneys=[];for(const s of [-1,1])for(const u of [7.6,10.2])chimneys.push(prism(rect(u-.45,s*AV-.45,u+.45,s*AV+.45),4.5,7.2));
// Dakkapel in het voorschild (foto's, 3D BAG-vlak tot NAP +6,4): 1,3 m breed, zadeldakje tot 5,4 m.
const dormers=[-1,1].map(s=>{const vc=s*AV,pts=[];for(const u of [10.3,11.75]){pts.push([u,vc-.65,3.6],[u,vc+.65,3.6],[u,vc-.65,4.95],[u,vc+.65,4.95],[u,vc,5.4])}return hull(pts)});
// Achter het zuidelijke gebouwtje een lage aanbouw met lessenaarsdak (oplopend naar het oosten, 22 graden, goot
// NAP +3,8) en langs de zuidkant een lage strook tot de BAG-grens (dak NAP +4,4 naar +4,1).
const rear=trim(prism([[3.04,-9.97],[5.9,-10.26],[5.9,-4.4],[3.04,-4.4]],B,20),[[.41,0,2.6-.41*3.04]]);
const strip=trim(prism([[5.73,-10.25],[12.0,-10.89],[12.0,-8.7],[5.73,-8.7]],B,20),[[0,.3,3.2+.3*8.9]]);
let solid=union([nave,gable,...pilasters,portal,...lis,annexBody(1),annexBody(-1),...chimneys,...dormers,rear,strip]);
// Vensters en deuren als blinde nissen met een spitse top (spitsboogvensters; rechte vensters benaderd).
const niche=(u,v,n,w,z0,z1,depth=.35)=>{const r=w/2,t=[-n[1],n[0]],p=[];for(const [a,b] of [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]])for(const d of [-.3,depth])p.push([u-n[0]*d+t[0]*a,v-n[1]*d+t[1]*a,b]);return hull(p)};
const cuts=[];
// Zijmuren: drie spitsboogvensters per kant (foto's zuidgevel en zuidwesthoek), 1,4 m breed, 2,0 tot 5,3 m.
for(const u of [-5.3,-2.2,1.2]){cuts.push(niche(u,-4.6,[0,-1],1.4,2.0,5.3),niche(u,4.6,[0,1],1.4,2.0,5.3))}
// Schuine zijden van de sluiting: één breed spitsboogvenster; de westzijde is blind.
for(const k of [0,4]){const e=edges[k];cuts.push(niche((e.p[0]+e.q[0])/2,(e.p[1]+e.q[1])/2,e.n,1.5,2.0,4.9))}
// Halsgevel: twee spitsboogvensters naast de portiek, een hoog venster in de hals, deur in de portiek.
for(const s of [-1,1])cuts.push(niche(GABLE,s*2.6,[1,0],1.3,2.05,4.9));
cuts.push(niche(GABLE,0,[1,0],1.5,5.9,9.1),niche(GABLE+.6,0,[1,0],1.3,0,3.3,.4));
// Dienstgebouwtjes: twee vensters in de voorgevel, twee in de noordgevel van het noordelijke.
for(const s of [-1,1])for(const dv of [-1.05,1.05])cuts.push(niche(AU1,s*AV+dv,[1,0],1.0,.9,2.7));
for(const u of [8.0,10.3])cuts.push(niche(u,AV+AW,[0,1],1.0,.9,2.7));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Doopsgezinde Kerk IJlst',origin:O,xAxis:axis,groundOffsetMetres:-.3,replacesBuildings:['NL.IMBAG.Pand.0683100000290829'],
  description:'Zaalkerk uit 1857 met driezijdig gesloten westkant onder een steil pannendak, bakstenen halsgevel met portiek aan de Eegracht en twee dienstgebouwtjes met schilddak naast het voorplein; X langs de nok van de sluiting naar de halsgevel.',
  realWorld:{groundNapM:1.2,eavesNapM:7.47,ridgeNapM:12.25,roofPitchDeg:46,gableTopNapM:13.3,annexEavesNapM:4.95,annexRidgeNapM:7.4,planM:[18.1,9.2],forecourtM:[4.6,9.2]},
  sources:['https://reliwiki.nl/index.php/IJlst,_Eegracht_28-29_-_Doopsgezinde_Kerk','https://monumentenregister.cultureelerfgoed.nl/monumenten/39856','https://commons.wikimedia.org/wiki/Category:Doopsgezinde_kerk,_IJlst','https://commons.wikimedia.org/wiki/File:Voorgevel,_Elandsgracht_28_-_IJlst_-_20119355_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Westgevel_-_IJlst_-_20119350_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Zuidgevel_-_IJlst_-_20119351_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Noord-oost_gevel_-_IJlst_-_20119352_-_RCE.jpg','https://www.openstreetmap.org/way/293049616','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0683100000290829','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
