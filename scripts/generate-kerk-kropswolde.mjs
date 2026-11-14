import {union,hull,prism,rect,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Hervormde kerk van Kropswolde (rijksmonument 22272): driezijdig gesloten zaalkerk uit 1773 met ingezwenkte steunberen langs
// de muren, rondboogvensters en een schilddak in leien dat over de koorsluiting doorloopt. Tegen de westgevel (een topgevel die
// boven het dak uitsteekt, met een blinde boognis aan weerszijden van de toren) staat de toren van 1888 (G. Bonsema): vier
// geledingen met spitsboogdeur, lancetvensters, rozetten, uurwerk en galmgaten, een kroonlijst met balustrade en een achtkante
// spits. Alles is BAG-pand 0018100000070109.
// Stelsel: u langs de langsgevels (RD -0,234 graden vanaf oost, uit de BAG-contour en de nok), v haaks naar links (noord);
// (u, v) = (0, 0) is de oorsprong op RD 244450,42 / 574378,59, midden tussen de langsgevels van de zaal onder de nok.
// z boven NAP +1,8 (AHN-DTM langs de zuidgevel 1,7..1,9; noord 2,2..2,4, west 2,3, oost 2,2).
// Dakvlakken als planvergelijkingen z = a u + b v + c (NAP), gefit op het AHN4-DSM (0,5 m).
const slug='kerk-kropswolde',B=-.3,G=1.8,A=Math.atan2(-0.094,22.983),axis=[+Math.cos(A).toFixed(6),+Math.sin(A).toFixed(6)],O=[244450.42,574378.59];
const nap=z=>+(z-G).toFixed(3);
const P=(a,b,c)=>[a,b,c-G];
const roofed=(poly,planes,z=30)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const box=(u0,v0,u1,v1,z1,z0=B)=>prism(rect(u0,v0,u1,v1),z0,z1);
const norm=([x,y])=>{const l=Math.hypot(x,y);return [x/l,y/l]};

// Zaal: muren u -11,47..11,48, v -5,315..5,315 (BAG 10,63 m breed); koorsluiting met schuine vlakken naar (15,01, ±2,32).
const W=-11.47,E0=11.48,E1=15.01,HV=5.315,CV=2.32;
const hallPoly=[[W,-HV],[E0,-HV],[E1,-CV],[E1,CV],[E0,HV],[W,HV]];
// Dak: zijvlakken 1,05 (46,4 graden; fit zuid 1,055, noord 1,047), nok NAP +15,2 op v 0, goot NAP +9,6 op de muren.
// Oostvlak 1,372 (54 graden, fit), de schuine vlakken zo steil dat alle vlakken in één punt op de nok samenkomen (u 10,93).
const ZG=9.6,ZR=15.2,SIDE=1.05,EAST=1.372;
const apexU=E1-(ZR-ZG)/EAST;
// Vlak door een gootlijn p0-p1 (gootlijn op hoogte ZG) dat bij de top (apexU, 0) de nok raakt.
const facePlane=(p0,p1)=>{const d=norm([p1[0]-p0[0],p1[1]-p0[1]]),n=[d[1],-d[0]];const dist=(apexU-p0[0])*n[0]+(0-p0[1])*n[1];const s=(ZR-ZG)/-dist;
  // z = ZG - s*((u-p0u)*nu + (v-p0v)*nv)
  return P(-s*n[0],-s*n[1],ZG+s*(p0[0]*n[0]+p0[1]*n[1]))};
const hallPlanes=[P(0,SIDE,ZR),P(0,-SIDE,ZR),P(-EAST,0,ZG+EAST*E1),facePlane([E0,-HV],[E1,-CV]),facePlane([E1,CV],[E0,HV])];
const hall=roofed(hallPoly,hallPlanes);
// Overstekende goot met witte bakgoot langs zuid, noord en de sluiting: 0,3 m uit de muur, onderkant als kraag van 45 graden.
// De westgevel heeft geen overstek (topgevel).
const offsetConvex=(poly,d)=>{const n=poly.length,lines=poly.map((p,i)=>{const q=poly[(i+1)%n],t=norm([q[0]-p[0],q[1]-p[1]]),o=[t[1],-t[0]];return [[p[0]+o[0]*d,p[1]+o[1]*d],t]});
  return poly.map((_,i)=>{const [p1,t1]=lines[(i+n-1)%n],[p2,t2]=lines[i];const den=t1[0]*t2[1]-t1[1]*t2[0];const s=((p2[0]-p1[0])*t2[1]-(p2[1]-p1[1])*t2[0])/den;return [p1[0]+t1[0]*s,p1[1]+t1[1]*s]})};
const ccwHall=[[W,-HV],[E0,-HV],[E1,-CV],[E1,CV],[E0,HV],[W,HV]];
const CO=.3,cz=nap(8.9);
const outer=offsetConvex(ccwHall,CO).map(([u,v])=>[Math.max(u,W),v]);
const cornice=union([
  roofed(outer,hallPlanes).trimByPlane([0,0,1],cz),
  hull([...ccwHall.map(([u,v])=>[u,v,cz-CO]),...outer.map(([u,v])=>[u,v,cz])]),
]);
// Westgevel als topgevel: 0,5 m dik, 0,3 m boven het dak, met schouderstukken op de goothoogte (tot v ±5,6).
const gable=roofed(rect(W,-5.6,W+.5,5.6),hallPlanes.slice(0,2).map(([a,b,c])=>[a,b,c+.3]));

// Toren (1888): BAG u -14,63..-11,47, v -1,93..1,73; de oostgevel staat in de westgevel. Kroonlijst NAP +17,2 (AHN 17,2..17,7
// met de balustrade), 0,3 m overstek met een kraag van 45 graden; achtkante spits van 2,0 m over de vlakken tot NAP +25,0
// (AHN-top 24,7 op een cel van 0,5 m; foto: spits 6,8 m boven de kroonlijst).
const TW=-14.63,TE=-11.47,TS=-1.93,TN=1.73,TC=[(TW+TE)/2,(TS+TN)/2];
const tower=box(TW,TS,TE+.5,TN,nap(16.8));
const tOuter=rect(TW-.3,TS-.3,TE+.3,TN+.3),tInner=rect(TW,TS,TE,TN);
const tCornice=union([box(TW-.3,TS-.3,TE+.3,TN+.3,nap(17.2),nap(16.8)),hull([...tInner.map(([u,v])=>[u,v,nap(16.5)]),...tOuter.map(([u,v])=>[u,v,nap(16.8)])])]);
const oct=(r,z)=>Array.from({length:8},(_,k)=>{const a=Math.PI/8+k*Math.PI/4,R=r/Math.cos(Math.PI/8);return [TC[0]+R*Math.cos(a),TC[1]+R*Math.sin(a),z]});
const spire=hull([...oct(1.0,nap(17.15)),[TC[0],TC[1],nap(25.0)]]);

// Ingezwenkte steunberen: 0,9 m breed, schacht 0,35 m voor de muur tot 6,6 m boven het maaiveld met een afzaat van 45 graden;
// de voet zwenkt uit tot 0,8 m (onder 1,0 m, daarboven 45 graden terug naar de schacht).
const buttress=(p,n)=>{const t=[-n[1],n[0]],w=.45,pts=(prof)=>{const r=[];for(const s of [-w,w])for(const [e,z] of prof)r.push([p[0]+t[0]*s+n[0]*e,p[1]+t[1]*s+n[1]*e,z]);return r};
  return union([hull(pts([[-.2,B],[.35,B],[.35,6.6],[-.2,6.95]])),hull(pts([[-.2,B],[.8,B],[.8,1.0],[.35,1.45],[-.2,1.45]]))])};
const BU=[-5.74,0,5.74];
const dSE=norm([E1-E0,-CV+HV]),nSE=[dSE[1],-dSE[0]],nNE=[nSE[0],-nSE[1]];
const buttresses=[
  ...BU.map(u=>buttress([u,-HV],[0,-1])),...BU.map(u=>buttress([u,HV],[0,1])),
  buttress([W+.45,-HV],[0,-1]),buttress([W+.45,HV],[0,1]),
  buttress([E0,-HV],norm([nSE[0],nSE[1]-1])),buttress([E0,HV],norm([nNE[0],nNE[1]+1])),
  buttress([E1,-CV],norm([nSE[0]+1,nSE[1]])),buttress([E1,CV],norm([nNE[0]+1,nNE[1]])),
];
let solid=union([hall,cornice,gable,tower,tCornice,spire,...buttresses]);

// Vensters en deuren als blinde nissen van 0,35 m. Spitse bovenkant van 50 graden (de rondbogen ook, om printbaar te blijven);
// 'round' is een rozet of uurwerk: onderkant als achthoek, bovenkant spits. p = punt op de gevel, n = naar buiten; z boven maaiveld.
const niche=(p,n,w,z0,z1,shape='arch',depth=.35)=>{const r=w/2,t=[-n[1],n[0]],k=Math.tan(50*Math.PI/180);
  const prof=shape==='round'?(()=>{const zc=(z0+z1)/2-r*.1;return [[0,zc-r],[r*.71,zc-r*.71],[r,zc],[0,zc+r*k],[-r,zc],[-r*.71,zc-r*.71]]})():[[-r,z0],[r,z0],[r,z1-r*k],[0,z1],[-r,z1-r*k]];
  const q=[];for(const [a,z] of prof)for(const d of [-.1,depth])q.push([p[0]+t[0]*a-n[0]*d,p[1]+t[1]*a-n[1]*d,z]);return hull(q)};
const cuts=[];
// Zaal: vier rondboogvensters per langsgevel in het midden van de traveeën (Commons, RCE 20128077/79), 1,3 m breed, 2,1..5,3 m.
for(const u of [-8.61,-2.87,2.87,8.61]){cuts.push(niche([u,-HV],[0,-1],1.3,2.1,5.3),niche([u,HV],[0,1],1.3,2.1,5.3))}
// Sluiting: venster in beide schuine vlakken, blinde boognis in het oostvlak (RCE 20128078).
cuts.push(niche([(E0+E1)/2,-(HV+CV)/2],nSE,1.3,2.1,5.3),niche([(E0+E1)/2,(HV+CV)/2],nNE,1.3,2.1,5.3),niche([E1,0],[1,0],1.3,2.1,5.3));
// Westgevel: blinde boognis aan weerszijden van de toren (2,4..5,9 m boven het lagere maaiveld; het maaiveld ligt hier 0,4 m hoger).
for(const v of [-3.62,3.6])cuts.push(niche([W,v],[-1,0],1.3,2.4,5.9));
// Toren, hoogtes boven het maaiveld aan de westzijde (NAP +2,2, model +0,4): geledingen op 4,7 / 9,0 / 12,1 m, kroonlijst 15,0 m.
const tz=z=>z+.4;
// West: spitsboogdeur, twee lancetvensters, uurwerk, twee galmgaten.
cuts.push(niche([TW,TC[1]],[-1,0],1.5,tz(0),tz(4.0)));
for(const s of [-.6,.6])cuts.push(niche([TW,TC[1]+s],[-1,0],.75,tz(5.4),tz(8.2)),niche([TW,TC[1]+s],[-1,0],.8,tz(12.4),tz(14.4)));
cuts.push(niche([TW,TC[1]],[-1,0],1.1,tz(10.05),tz(11.15),'round'));
// Noord en zuid: rozet onderin, één lancetvenster, rozet in de derde geleding, twee galmgaten.
for(const [v,n] of [[TS,[0,-1]],[TN,[0,1]]]){
  cuts.push(niche([TC[0],v],n,1.1,tz(1.45),tz(2.55),'round'),niche([TC[0],v],n,.8,tz(5.4),tz(8.2)),niche([TC[0],v],n,1.1,tz(10.05),tz(11.15),'round'));
  for(const s of [-.65,.65])cuts.push(niche([TC[0]+s,v],n,.8,tz(12.4),tz(14.4)));
}
solid=solid.subtract(union(cuts));

if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(downFaces(solid,B));
const gs=[[-8.6,-6.0],[0,-6.0],[8.6,-6.0],[-8.6,6.0],[0,6.0],[8.6,6.0],[-12.2,-4.5],[-12.2,4.5],[-15.3,-.1],[13.7,-4.35],[13.7,4.35],[15.7,0]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Kerk van Kropswolde',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gs,replacesBuildings:['NL.IMBAG.Pand.0018100000070109'],
  description:'Driezijdig gesloten zaalkerk uit 1773 met ingezwenkte steunberen en een leien schilddak, tegen de westgevel de toren van 1888 met kroonlijst en achtkante spits; oorsprong midden in de zaal onder de nok, +X langs de langsgevels naar de koorsluiting (oost), +Y noord.',
  realWorld:{groundNapM:G,hallRidgeNapM:ZR,hallEavesNapM:ZG,hallSizeM:[26.5,10.63],roofPitchDeg:[46.4,54],towerCorniceNapM:17.2,spireTopNapM:25.0,towerSizeM:[3.16,3.66],builtYear:1773,towerYear:1888},
  sources:['https://nl.wikipedia.org/wiki/Kerk_van_Kropswolde','https://monumentenregister.cultureelerfgoed.nl/monumenten/22272','https://commons.wikimedia.org/wiki/Category:Kerk_van_Kropswolde','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
