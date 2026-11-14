import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Mauritiuskerk in Marsum (Marsumerweg 12, Appingedam; rijksmonument 8252): eenbeukige romaanse zaalkerk van
// baksteen (traditioneel 12e eeuw, kap begin 14e eeuw) op de afgegraven wierde van het verdwenen dorp Marsum, met een
// iets terugspringend halfrond koor onder een kegelvormig schild dat de nok van het schip voortzet, en een
// zadeldaktoren aan de westkant met de nok evenwijdig aan het schip (topgevels west en oost).
// Stelsel: u langs de nok (toren -> koor, 5,4 graden in RD), v haaks daarop naar het noorden; u=0,v=0 is
// RD (254094,0; 595824,0) midden in het schip. Maten: BAG-pand 0003100000118534 (contour schip en koor), 3D BAG LoD2.2
// (dakvlakken schip 50-52 graden, koorschild 58 graden, torendak 60-64 graden) en AHN dsm_05m/dtm_05m:
// wierdetop rond het schip NAP 2,72-2,9 (maaiveld van het model 2,75), pad voor de torendeur NAP 2,2;
// nok schip NAP 12,65 op v=-0,35, helling 1,24; koorschild vanaf nokeinde u=8,0 naar de goot NAP 7,75;
// toren u -10,9..-6,4 en v -2,85..1,55 (AHN: 0,4 m zuidelijker dan de BAG-contour), nok NAP 19,4, goot NAP 15,1.
// Galmgaten, deur, vensters, dichtgezette zuidingang en rondboogfries (als kraag) geschat uit foto's (Commons, RCE).
const slug='mauritiuskerk-appingedam',B=-.6,O=[254094.0,595824.0],ANG=5.4*Math.PI/180,axis=[+Math.cos(ANG).toFixed(5),+Math.sin(ANG).toFixed(5)];
const roofed=(poly,planes,z=30)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes)s=trim(s,a,b,c);return s};
const trim=(s,a,b,c)=>{const n=Math.hypot(a,b,1);return s.trimByPlane([a/n,b/n,-1/n],-c/n)}; // houdt z <= a u + b v + c
// Schip: BAG-muren u -6,8..6,9, v -4,25..3,67; zadeldak met nok op 9,9 m boven maaiveld.
const NW=-6.8,NE=6.9,NS=-4.25,NN=3.67,VR=-.35,RIDGE=9.9,K=1.24;
const north=[0,-K,RIDGE+K*VR],south=[0,K,RIDGE-K*VR];
const eave=v=>RIDGE-K*Math.abs(v-VR);
const nave=roofed(rect(NW,NS,NE,NN),[north,south]);
// Koor: halve cirkel om (6,9; -0,3) met straal 3,55 (BAG), goot 5,0 m; schild = omhulsel van het nokeinde (u 6,9..8,0)
// en de gootring van 3,75 m (over de fries heen).
const AC=[6.9,-.3],AR=3.55,AE=5.0,arc=(r,z,n=24)=>Array.from({length:n+1},(_,k)=>{const t=-Math.PI/2+Math.PI*k/n;return [AC[0]+r*Math.cos(t),AC[1]+r*Math.sin(t),z]});
const apseWall=prism(arc(AR,0).map(([u,v])=>[u,v]),B,AE);
const apseRoof=hull([...arc(AR+.2,AE),[AC[0],VR,RIDGE],[8.0,VR,RIDGE]]);
// Rondboogfries als kraag: 0,2 m uit de muur op 45 graden, bovenkant onder het doorgetrokken dakvlak.
const navBand=(v0,dir,plane)=>trim(hull([NW+.05,NE].flatMap(u=>[[u,v0-dir*.1,4.15],[u,v0,4.15],[u,v0+dir*.2,4.35],[u,v0+dir*.2,7],[u,v0-dir*.1,7]])),...plane);
const apseBand=hull([...arc(AR-.1,4.15),...arc(AR,4.15),...arc(AR+.2,4.35),...arc(AR+.2,AE)]);
// Toren: zadeldak met nok evenwijdig aan het schip, topgevels west en oost.
const TW=-10.9,TE=-6.4,TS=-2.85,TN=1.55,TV=-.65,TR=16.65,TK=1.95;
const tower=roofed(rect(TW,TS,TE,TN),[[0,-TK,TR+TK*TV],[0,TK,TR-TK*TV]]);
let solid=union([nave,apseWall,apseRoof,navBand(NN,1,north),navBand(NS,-1,south),apseBand,tower]);
// Blinde nissen van 0,35 m met een spitse top van 59 graden. Lokaal: s langs de muur, d naar buiten, z omhoog.
const niche=(at,dirOut,s,w,z0,z1,depth=.35)=>{const [ou,ov]=dirOut,tu=-ov,tv=ou,r=w/2,p=[];
  for(const [a,b] of [[-r,z0],[r,z0],[r,z1-1.7*r],[0,z1],[-r,z1-1.7*r]])for(const d of [.3,-depth])p.push([at[0]+tu*(s+a)+ou*d,at[1]+tv*(s+a)+ov*d,b]);return hull(p)};
const cuts=[];
// Schip: vier vensters hoog in beide langsmuren, dichtgezette romaanse ingang in de zuidmuur.
for(const u of [-3.6,-.6,2.4,5.2]){cuts.push(niche([0,NS],[0,-1],u,.9,2.5,4.05),niche([0,NN],[0,1],-u,.9,2.5,4.05))}
cuts.push(niche([0,NS],[0,-1],-2.1,1.1,-.2,2.2));
// Koor: drie vensters, radiaal.
for(const deg of [-55,0,55]){const t=deg*Math.PI/180,o=[Math.cos(t),Math.sin(t)];cuts.push(niche([AC[0]+AR*o[0],AC[1]+AR*o[1]],o,0,.85,2.3,3.95))}
// Toren: gekoppelde galmgaten onder één boog (west, zuid, noord), deur en venster in de westgevel.
const tc=(TS+TN)/2,tm=(TW+TE)/2;
cuts.push(niche([TW,0],[-1,0],-TV,1.2,9.7,11.6),niche([0,TS],[0,-1],tm,1.2,9.7,11.6),niche([0,TN],[0,1],-tm,1.2,9.7,11.6));
cuts.push(niche([TW,0],[-1,0],-TV,1.0,-.5,1.9),niche([TW,0],[-1,0],-TV,.7,4.2,5.5));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,6-0,8 m buiten de muren op de wierdetop (NAP 2,72-2,9): langs beide langsmuren, om het koor en
// naast de toren. Het pad voor de torendeur ligt 0,5 m lager (NAP 2,2); de voet loopt daarom 0,6 m door.
const GS=[[-5,4.4],[0,4.4],[5,4.4],[-5,-5],[0,-5],[5,-5],[11.1,-.3],[9.9,3],[9.9,-3.6],[-7.3,4.3],[-7.3,-4.9],[-8.6,2.3],[-8.6,-3.6]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Mauritiuskerk Marsum',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:GS,replacesBuildings:['NL.IMBAG.Pand.0003100000118534'],description:'Romaanse zaalkerk op de wierde van Marsum (Appingedam) met halfrond koor onder een kegelschild en zadeldaktoren in het westen (-X); vensters, galmgaten, deur en dichtgezette zuidingang als nissen, rondboogfries als kraag; gevelindeling geschat uit foto\'s.',realWorld:{groundNapM:2.75,towerDoorPathNapM:2.2,naveRidgeNapM:12.65,naveEaveNapM:[7.7,7.8],roofPitchDeg:51,apseEaveNapM:7.75,towerRidgeNapM:19.4,towerEaveNapM:15.1,naveM:[13.7,7.9],apseRadiusM:3.55,towerM:[4.5,4.4]},sources:['https://nl.wikipedia.org/wiki/Mauritiuskerk_(Marsum)','https://monumentenregister.cultureelerfgoed.nl/monumenten/8252','https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk_(Marsum,_Groningen)','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0003100000118534','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
