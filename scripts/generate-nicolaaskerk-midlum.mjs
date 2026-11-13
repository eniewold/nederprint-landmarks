import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Witgepleisterde zaalkerk op de terp van Midlum: romaans schip met vijfzijdig gesloten koor en
// schilddak, westtoren (in 1810 ommetseld, omloop met ingesnoerde spits), consistoriekamer (1912)
// met plat dak aan de noordzijde en een lessenaarsaanbouw tegen de noordkant van de toren.
// Stelsel: u oost langs de nok (7,07 graden ten zuiden van RD-oost), v noord, z = NAP - Z0.
const slug='nicolaaskerk-midlum',B=-.3,O=[159079.81,577311.5],axis=[.99239,-.12309];
// Z0: laagste maaiveldpunt rond de kerk (NAP +4,25 m, AHN-DTM) plus groundOffsetMetres -0,3.
const Z0=3.95,Z=nap=>nap-Z0;
const roofed=(poly,planes,z=40)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const ring=(pts,z)=>pts.map(([x,y])=>[x,y,z]);
// Convexe veelhoek (linksom) met per zijde een eigen verschuiving naar buiten.
const offset=(pts,d)=>{const n=pts.length,L=pts.map((p,i)=>{const q=pts[(i+1)%n],l=Math.hypot(q[0]-p[0],q[1]-p[1]),nx=(q[1]-p[1])/l,ny=-(q[0]-p[0])/l;return {p:[p[0]+nx*d[i],p[1]+ny*d[i]],t:[(q[0]-p[0])/l,(q[1]-p[1])/l],nx,ny}});
  return L.map((b,i)=>{const a=L[(i+n-1)%n],den=a.t[0]*b.t[1]-a.t[1]*b.t[0],k=((b.p[0]-a.p[0])*b.t[1]-(b.p[1]-a.p[1])*b.t[0])/den;return [a.p[0]+a.t[0]*k,a.p[1]+a.t[1]*k]})};
// Dakvlak dat vanaf de gootlijn p→q (linksom) met helling S naar binnen stijgt vanaf hoogte z.
const inward=([px,py],[qx,qy],S,z)=>{const l=Math.hypot(qx-px,qy-py),nx=-(qy-py)/l,ny=(qx-px)/l;return [S*nx,S*ny,z-S*(nx*px+ny*py)]};

// Schip en koor (BAG-contour, koor gespiegeld om de as): muren v=±4,295, koor tot u=14,6.
// Dak uit AHN-DSM: nok NAP +16,84 m op de as, helling 1,48 (56 graden) aan beide zijden en in de
// koorvlakken, gootlijst 0,6 m buiten de muur op NAP +9,59 m met een kraag van 45 graden eronder.
const W=4.295,S=1.48,RIDGE=Z(16.84),OV=.6,EAVE=RIDGE-S*(W+OV),CORNICE=EAVE-OV;
const wall=[[-8.07,-W],[10.02,-W],[12.53,-3.765],[14.6,-1.685],[14.6,1.685],[12.53,3.765],[10.02,W],[-8.07,W]];
const eavePoly=offset(wall,[OV,OV,OV,OV,OV,OV,OV,0]);
const roofPlanes=eavePoly.slice(0,-1).map((p,i)=>inward(p,eavePoly[i+1],S,EAVE));
const shell=union([prism(wall,B,CORNICE+.01),hull([...ring(wall,CORNICE),...ring(eavePoly,EAVE),...ring(eavePoly,40)])]);
let body=roofPlanes.reduce((s,[a,b,c])=>{const n=Math.hypot(a,b,1);return s.trimByPlane([a/n,b/n,-1/n],-c/n)},shell);

// Toren 4,35 x 4,85 m (BAG), muren tot de omloop op NAP +20,4 m (AHN), witte lijst op een kraag.
const TU0=-12.42,TU1=-8.0,TV=2.425,TTOP=Z(20.4),TC=(-12.42-8.07)/2;
const tower=union([prism(rect(TU0,-TV,TU1,TV),B,TTOP-.55),
  hull([...ring(rect(TU0,-TV,TU1,TV),TTOP-.56),...ring(rect(TU0-.3,-TV-.3,TU1+.3,TV+.3),TTOP-.26),...ring(rect(TU0-.3,-TV-.3,TU1+.3,TV+.3),TTOP)])]);
// Ingesnoerde vierzijdige spits: voet 3,2 m binnen de omloop, licht uitlopend, top NAP +27,7 m.
const sq=(h,z)=>ring(rect(TC-h,-h,TC+h,h),z);
const spire=union([hull([...sq(1.6,TTOP-.05),...sq(1.32,TTOP+.6)]),hull([...sq(1.32,TTOP+.55),[TC,0,Z(27.7)]])]);
// Lessenaarsaanbouw tegen de noordkant van de toren: NAP +8,6 m aan de toren, +6,75 m aan de buitenmuur.
const LS=(8.6-6.75)/(3.935-TV);
const leanTo=roofed(rect(TU0,TV-.1,-8.0,3.935),[[0,-LS,Z(8.6)+LS*TV]]);
// Consistoriekamer (1912): 8,1 x 6,0 m, plat dak op NAP +9,1 m met een lijst op een kraag.
const CR=rect(4.31,3.7,12.42,W+6),CT=Z(9.1);
const consistory=union([prism(CR,B,CT-.5),hull([...ring(CR,CT-.51),...ring(rect(4.06,3.7,12.67,W+6.25),CT-.26),...ring(rect(4.06,3.7,12.67,W+6.25),CT)])]);

let solid=union([body,tower,spire,leanTo,consistory]);

// Blinde nissen: o punt op de muur, t richting langs de muur, d de muur in; spitse kop (≥ 50 graden)
// voor rondboogvensters, of een vlakke kop die naar binnen afschuint.
const niche=(o,t,d,s0,s1,z0,z1,depth,pointed=true)=>{const sm=(s0+s1)/2,r=(s1-s0)/2,pts=[];
  const prof=pointed?[[s0,z0],[s1,z0],[s1,z1-1.2*r],[sm,z1],[s0,z1-1.2*r]]:null;
  for(const dd of [-.1,depth]){const p2=pointed?prof:[[s0,z0],[s1,z0],[s1,z1-Math.max(dd,0)],[s0,z1-Math.max(dd,0)]];
    for(const [s,z] of p2)pts.push([o[0]+t[0]*s+d[0]*dd,o[1]+t[1]*s+d[1]*dd,z])}
  return hull(pts)};
const S_=[[0,-W],[1,0],[0,1]],N_=[[0,W],[1,0],[0,-1]];
const onEdge=(p,q)=>{const l=Math.hypot(q[0]-p[0],q[1]-p[1]),t=[(q[0]-p[0])/l,(q[1]-p[1])/l];return [[(p[0]+q[0])/2,(p[1]+q[1])/2],t,[-t[1],t[0]]]};
const cuts=[];
// Zuidgevel (foto's): rondboogdeur met oculus erboven bij de westhoek, drie hoge rondboogvensters.
cuts.push(niche(...S_,-7.15,-6.05,Z(4.3),Z(7.2),.4),niche(...S_,-7.0,-6.2,Z(7.75),Z(8.75),.35));
for(const u of [-1.6,2.75,7.1])cuts.push(niche(...S_,u-.65,u+.65,Z(5.6),Z(8.75),.4));
// Noordgevel: vensters gespiegeld waar de consistoriekamer ze niet bedekt (geschat).
for(const u of [-1.6,2.75])cuts.push(niche(...N_,u-.65,u+.65,Z(5.5),Z(8.75),.4));
cuts.push(niche(...N_,-7.0,-6.2,Z(7.75),Z(8.75),.35));
// Koor: brede rondboogvensters in de schuine zuidoost- en noordoostzijde, oostzijde blind.
for(const [p,q] of [[wall[1+1],wall[2+1]],[wall[4],wall[5]]]){const [o,t,d]=onEdge(p,q);cuts.push(niche(o,t,d,-1,1,Z(5.6),Z(8.8),.45))}
// Toren: twee rondboogvormige galmgaten per zijde, rondboogvenster laag in de westzijde.
const TW=[[TU0,0],[0,1],[1,0]],TS=[[TC,-TV],[1,0],[0,1]],TN=[[TC,TV],[-1,0],[0,-1]],TE=[[-8.07-.02,0],[0,-1],[-1,0]];
for(const f of [TW,TS,TN])for(const s of [-.7,.7])cuts.push(niche(...f,s-.36,s+.36,Z(17.3),Z(19.2),.35));
for(const s of [-.7,.7])cuts.push(niche(TE[0],TE[1],TE[2],s-.36,s+.36,Z(17.3),Z(19.2),.35));
cuts.push(niche(...TW,-.42,.42,Z(5.5),Z(7.9),.35));
// Consistoriekamer: hoge vensters met een vlakke kop, twee in de oostgevel, drie in de noordgevel.
const CE=[[12.42,0],[0,1],[-1,0]],CN=[[0,W+6],[-1,0],[0,-1]];
for(const v of [6.0,8.6])cuts.push(niche(...CE,v-.5,v+.5,Z(5.4),Z(7.9),.3,false));
for(const u of [-6,-8.35,-10.7])cuts.push(niche(...CN,u-.5,u+.5,Z(5.4),Z(7.9),.3,false));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());

// Maaiveldpunten 0,5-1 m buiten de muren (AHN-DTM NAP +4,25 tot +4,9 m; de terp loopt af naar het noordwesten).
const groundSamplePoints=[[-6,-5],[0,-5],[6,-5],[11,-5],[15.4,0],[13.5,4.4],[3.5,5],[-3,5],[-6,5],[-11,4.7],[-13.2,1],[-13.2,-1.5]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Nicolaaskerk Midlum',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints,replacesBuildings:['NL.IMBAG.Pand.0072100000291232'],description:'Zaalkerk op de terp met vijfzijdig gesloten koor en schilddak, westtoren met omloop en ingesnoerde spits, consistoriekamer met plat dak en aanbouw tegen de toren.',realWorld:{groundNapM:[4.25,4.9],eaveNapM:9.59,naveRidgeNapM:16.84,roofSlopeDeg:56,towerTopNapM:20.4,spireTopNapM:27.7,consistoryRoofNapM:9.1,lengthM:27.0,naveWidthM:8.59,towerM:[4.35,4.85]},sources:['https://nl.wikipedia.org/wiki/Nicolaaskerk_(Midlum)','https://monumentenregister.cultureelerfgoed.nl/monumenten/20808','https://commons.wikimedia.org/wiki/Category:Nicolaaskerk,_Midlum','https://www.openstreetmap.org/way/302303452','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0072100000291232','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
