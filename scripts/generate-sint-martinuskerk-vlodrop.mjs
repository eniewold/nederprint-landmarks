// Sint-Martinuskerk, Vlodrop. De lokale +X-as wijst van de toren naar het koor.
import { Manifold, CrossSection, ccw, flag, hull, prism, ring3,
  scale, toStl, union, writeLandmark } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const SLUG = "sint-martinuskerk-vlodrop";
const ORIGIN = [203208,349303];
const AXIS = -71.575*Math.PI/180;
const GROUND = 29.29;
const BASE = -.48;
const CROWN = 68.74;
const TORCH = [-22.305,.815];
const z=nap=>nap-GROUND;
const rad=degrees=>degrees*Math.PI/180;

function rect(x1,y1,x2,y2) {
  return [[x1,y1],[x2,y1],[x2,y2],[x1,y2]];
}

function square([x,y],halfX,halfY=halfX) {
  return rect(x-halfX,y-halfY,x+halfX,y+halfY);
}

function arc([x,y],radius,from,to,n) {
  return Array.from({length:n+1},(_,i)=>{
    const a=rad(from+(to-from)*i/n);
    return [x+radius*Math.cos(a),y+radius*Math.sin(a)];
  });
}

function roundPlan(centre,radius,n,start=0) {
  return arc(centre,radius,start,start+360-360/n,n-1);
}

function frustum(foot,low,head,high) {
  return hull([...ring3(foot,z(low)),...ring3(head,z(high))]);
}

function loft(stations) {
  return union(stations.slice(1).map(([high,last],i) =>
    frustum(stations[i][1],stations[i][0],last,high)));
}

function roofed(plan,planes,low=GROUND+BASE) {
  const block=prism(plan,z(low),z(73.1));
  return planes.reduce((body,[a,b,c])=>{
    const n=Math.hypot(a,b,1);
    return body.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },block);
}

function gableX(y,peak,grade) {
  return [[0,grade,peak-grade*y],[0,-grade,peak+grade*y]];
}

function gableY(x,peak,grade) {
  return [[grade,0,peak-grade*x],[-grade,0,peak+grade*x]];
}

function sectionAt([x,y,angle],profile,depth,shift=0,incline=0) {
  const a=rad(angle);
  return Manifold.extrude(new CrossSection([ccw(profile.map(([u,nap])=>[u,z(nap)]))]),depth)
    .transform([0,1,0,0,0,0,1,0,1,0,-incline,0,0,0,0,1])
    .rotate([0,0,angle]).translate([x+shift*Math.cos(a),y+shift*Math.sin(a),0]);
}

function recess(face,profile,floor,depth=.53,offset=-.11) {
  return sectionAt(face,profile,depth,offset,1.10).trimByPlane([0,0,1],z(floor));
}

function arch(face,width,floor,spring,peak,depth=.53,offset=-.11) {
  const points=[[-width/2,floor-.13],[width/2,floor-.13]];
  for(let i=0;i<=12;i++){
    const t=Math.PI*i/12;
    points.push([width*Math.cos(t)/2,spring+(peak-spring)*Math.sin(t)]);
  }
  return recess(face,points,floor,depth,offset);
}

function wallPlan(x,y,inward,width,extent) {
  const out=rad(inward+180),c=Math.cos(out),s=Math.sin(out);
  return rect(-width/2,-.37,width/2,extent).map(([u,d])=>
    [x+d*c-u*s,y+d*s+u*c]);
}

function sill(face,width,floor,height=.12,reach=.125) {
  const [x,y,a]=face;
  const inner=wallPlan(x,y,a,width,-.14);
  const outer=wallPlan(x,y,a,width,reach);
  return loft([[floor-reach-.26,inner],[floor,outer],[floor+height,outer]]);
}

const parts=[];
const cuts=[];

// BAG-contouren en afzonderlijke dakvlakken (PDOK en 3D BAG LoD2.2, CC BY 4.0).
const NAVE=rect(-20.04,-5.76,13.50,6.76);
const CHOIR=[[13.45,-4.55],[20.18,-4.55],[20.18,4.78],[19.89,4.91],[19.89,6.60],[13.45,6.60]];
const NAVE_PLANES=[[-.00061,.901553,48.691981],[-.000584,-.899716,50.277717]];
const CHOIR_PLANES=[[.002010,.897344,46.319602],[.000004,-.908397,47.983852]];
parts.push(roofed(NAVE,NAVE_PLANES),roofed(CHOIR,CHOIR_PLANES));

// De lagere lessenaarsdaken en de zelfstandige dwars geplaatste topgevels.
const SW_AISLE=[
  [-19.49,-8.96],[-14.64,-9.285],[-9.94,-9.264],[-9.93,-8.947],
  [4.30,-8.92],[4.29,-8.733],[13.31,-8.685],[13.45,-4.27],[-19.47,-4.36],
];
const ENE_AISLE=[
  [-19.50,6.38],[13.39,6.38],[13.37,10.56],[-1.004,10.56],
  [-14.45,10.54],[-14.96,10.78],[-19.50,10.74],
];
parts.push(roofed(SW_AISLE,[[-.004651,.602764,43.486673]]),
  roofed(ENE_AISLE,[[-.000252,-.595255,44.496474]]));

for(const [x0,x1,outside,inside,axis,high,slope] of [
  [-19.48,-14.53,-9.06,-4.80,-16.72,40.77,.929],
  [-9.95,-5.14,-9.865,-6.29,-7.39,40.52,.936],
  [-.765,4.305,-10.00,-6.29,1.66,40.52,.935],
  [-19.44,-14.43,10.65,6.37,-16.71,40.71,.918],
  [-18.93,-14.95,11.622,10.54,-16.71,38.17,.958],
  [-1.017,3.789,11.573,8.07,1.665,40.50,.926],
]){
  const body=rect(x0,Math.min(outside,inside),x1,Math.max(outside,inside));
  parts.push(roofed(body,gableY(axis,high,slope)));
}

// Lage toegangen vooraan met eigen schilddaken.
const SW_ENTRY=rect(-22.005,-8.18,-19.438,-4.91);
const ENE_ENTRY=rect(-22.120,6.28,-19.47,9.979);
parts.push(
  roofed(SW_ENTRY,[[.824,-.022,53.271],[-.855,.0,20.10],[.085,.745,43.24596],[.0,-.83,32.06]]),
  roofed(ENE_ENTRY,[[.784,.0237,52.3128],[-.852,.0,20.15],[-.0347,.79425,29.62496],[.038,-.77225,43.8221]]),
);
cuts.push(arch([-22.0,-6.61,0],.99,31.54,33.38,33.72,.60),
  arch([-22.11,8.14,0],1.02,31.55,33.35,33.70,.57),
  arch([-20.75,-8.177,90],.59,32.02,33.30,33.69,.39));

// Ronde doopkapel op de ZW-flank en hogere ronde koorapsis.
const SIDE_APSE=[-16.842,-9.039];
const MAIN_APSE=[19.8466,.9014];
const westArc=(radius)=>arc(SIDE_APSE,radius,178.8,354.1,28);
const eastArc=(radius)=>[[19.46,-2.16],...arc(MAIN_APSE,radius,-52.056,88.709,32),[19.42,4.786]];
const WEST_APSE=westArc(2.2089);
parts.push(prism(rect(-18.87,-9.41,-14.91,-8.70),BASE,z(35.91)),prism(WEST_APSE,BASE,z(35.75)),
  loft([[35.47,WEST_APSE],[35.76,westArc(2.329)],
    [38.10,square([-16.84,-8.86],.149)]]));
const EAST_APSE=eastArc(3.8873);
parts.push(prism(EAST_APSE,BASE,z(40.43)),
  loft([[40.32,EAST_APSE],[40.60,eastArc(4.022)],
    [44.18,square([20.11,.90],.135)]]));

// Sacristievleugels langs het koor en de lage toegang met stenen buitentrap.
const SW_VESTRY=[ [13.16,-9.425],[23.817,-9.549],[23.892,-4.51],
  [23.835,-2.74],[13.36,-2.75] ];
const ENE_VESTRY=[ [13.16,4.73],[19.934,4.765],[19.902,10.344],[13.18,10.348] ];
parts.push(
  roofed(SW_VESTRY,[[.00063,.885756,45.181623],[-.000074,-.898228,33.228408]]),
  roofed(ENE_VESTRY,[[.003306,-.889644,45.902803],[-.002121,.880024,31.759896]]),
);
const backLanding=rect(22.17,-4.52,24.055,-2.15);
parts.push(prism(backLanding,BASE,z(35.15)),prism(rect(19.47,-3.93,23.05,-1.79),BASE,z(34.56)));
cuts.push(recess([23.40,-2.145,-90],rect(-.405,32.02,.405,34.34),32.16,.52),
  recess([24.050,-3.235,180],rect(-.22,30.18,.22,31.23),30.29,.40),
  recess([24.050,-3.235,180],rect(-.22,32.95,.22,33.90),33.06,.40));
const staircase=[23.64,-2.20];
for(let i=0;i<12;i++){
  const t=(12-i)/12;
  const stepX=staircase[0]+.73*t*t;
  const stepY=staircase[1]+2.16*t;
  const near=stepX-.51,far=stepX+.45;
  parts.push(prism(rect(near,staircase[1]-.14,far,stepY),BASE,z(29.42+(i+1)*.228)));
}
const cheekLow=[24.54,-.055],cheekTop=[24.145,-2.21];
const cheek=[[cheekLow[0],cheekLow[1]],[cheekTop[0],cheekTop[1]],
  [cheekTop[0]+.30,cheekTop[1]],[cheekLow[0]+.18,cheekLow[1]]];
parts.push(roofed(cheek,[[0,-1.23,30.13]]));

// Spits en romp van de westtoren. De voet van de vierzijdige kap
// buigt naar de brede dakrand toe. De kleine bol heeft een verdikte steel.
const TOWER=[
  [-25.856,-2.548],[-18.900,-2.625],[-18.897,4.321],[-25.748,4.300],
];
parts.push(prism(TOWER,BASE,z(56.82)),
  loft([[56.52,TOWER],[57.38,square(TORCH,3.85,3.84)],
    [58.75,square(TORCH,2.52,2.53)],[67.91,square(TORCH,.245,.245)]]),
  loft([[67.86,roundPlan(TORCH,.25,12)],[68.08,roundPlan(TORCH,.26,12)],
    [68.27,roundPlan(TORCH,.378,12)],[68.53,roundPlan(TORCH,.374,12)],
    [CROWN,roundPlan(TORCH,.225,12)]]));
const STAIR_TOWER=[-20.28,-3.48];
parts.push(loft([[GROUND+BASE,roundPlan(STAIR_TOWER,1.37,20)],
  [46.27,roundPlan(STAIR_TOWER,1.37,20)],[46.65,roundPlan(STAIR_TOWER,1.52,20)],
  [47.23,roundPlan(STAIR_TOWER,1.18,8,22.5)],[49.32,roundPlan(STAIR_TOWER,.45,8,22.5)],
  [49.62,roundPlan(STAIR_TOWER,.28,8,22.5)]]));
for(const [h,a] of [[35.25,-102],[39.35,-92],[43.50,-90]]){
  const pt=[STAIR_TOWER[0]+1.37*Math.cos(rad(a)),STAIR_TOWER[1]+1.37*Math.sin(rad(a)),a+180];
  cuts.push(arch(pt,.365,h,h+.64,h+.80,.39));
}

// Rondbogen op de toren, op de zijbeuken en op een rondlopende frieze.
function frieze(face,low,high,width=.61) {
  cuts.push(arch(face,width,low,high-.245,high,.31,-.07));
}

function linearFrieze(faces,low,step,count,width=.61) {
  for(let i=0;i<count;i++) frieze(faces(i*step),low,low+.56,width);
}

const WEST_FACE=[-25.83,.878,0];
const towerFaces=[
  WEST_FACE,[-18.90,.83,180],[-22.44,-2.588,90],[-22.42,4.309,-90],
];
for (const [x,y,a] of towerFaces){
  const tangent=[-Math.sin(rad(a)),Math.cos(rad(a))];
  const face=d=>[x+tangent[0]*d,y+tangent[1]*d,a];
  for(const s of [-1,1]){
    const slot=face(s*1.50);
    cuts.push(arch(slot,1.54,51.58,53.19,54.02,.70,-.16));
    // De twee kleine galmgaten worden door een gemetselde middenstijl gescheiden.
    for(const o of [-.40,.40]){
      cuts.push(arch(face(s*1.50+o),.53,51.63,52.75,53.14,.91,-.16));
    }
    if(a!==180){
      for(const h of [39.34,45.73]){
        const lower=face(s*.585);
        cuts.push(arch(lower,.78,h,h+1.26,h+1.70,.56,-.155));
        parts.push(sill(lower,.90,h-.10,.105,.07));
      }
    }
  }
  const clock=roundPlan([0,55.25],.673,20);
  cuts.push(recess(face(0),clock,54.52,.375,-.13));
  for(let i=0;i<11;i++) cuts.push(arch(face(-2.84+i*.57),.43,56.17,56.48,56.72,.196,-.085));
}
cuts.push(arch(WEST_FACE,2.04,31.52,34.60,35.63,.88,-.17),
  arch(WEST_FACE,1.61,31.54,34.25,35.10,1.10,-.18));

// Boogfriezen van de hoofdbeuk en rondboogvensters op twee hoogten.
for(const [side,v] of [[-1,-5.76],[1,6.76]]){
  const a=-side*90;
  linearFrieze(x=>[-18.85+x,v,a],42.98,.93,34,.69);
  for(const x of [-18.16,-15.60,-13.02,-10.43,-7.85,-5.26,-2.68,-.10,2.49,5.08,7.66,10.25,12.20]){
    const face=[x,v,a];
    cuts.push(arch(face,.76,39.57,41.41,41.85,.54));
    parts.push(sill(face,.88,39.50,.103,.08));
  }
}
for(const [side,v] of [[-1,-4.55],[1,6.60]]){
  linearFrieze(x=>[13.85+x,v,-side*90],41.53,.84,7,.64);
}
for(const [side,v,windows,line] of [
  [-1,-8.94,[-12.68,-10.95,-8.40,-6.84,-3.79,-2.08,.75,2.49,5.57,7.19,9.91,11.72],37.17],
  [1,10.535,[-13.20,-11.72,-9.12,-7.48,-5.19,-3.60,5.38,6.97,9.68,11.27],37.37],
]){
  const a=-side*90;
  for(const x of windows){
    const y=side<0 ? [[-9.94,-9.285],[-5.163,-9.845],[-.752,-8.935],[4.30,-9.98],[Infinity,-8.71]]
      .find(([end])=>x<end)[1] : v;
    const face=[x,y,a];
    cuts.push(arch(face,.78,33.31,36.03,36.49,.57,-.19));
    parts.push(sill(face,.89,33.23,.113,.11));
  }
  const sections=side>0?[[-14.22,-1.2],[3.96,12.99]]:[[-14.55,-10.10],[-5.06,-.88],[4.44,12.98]];
  for(const [x0,x1] of sections){
    const count=Math.floor((x1-x0)/.79);
    const y=side<0?(x0>4.0?-8.73:x0<-6?-9.28:-8.92):v;
    for(let i=0;i<count;i++) frieze([x0+.38+i*.79,y,a],line,line+.53,.58);
  }
}

// Zijtopgevels, achterste topgevel en de zijgevel van de ronde kapel.
function gableFrieze(centreEdge,axis,roofTop,slope,halfWidth,facingX) {
  const count=Math.floor((halfWidth-.30)/.67);
  for(let i=-count;i<=count;i++){
    const span=i*.67;
    const point=roofTop-.44-slope*Math.abs(span);
    const face=facingX?[centreEdge,axis+span,180]:[axis+span,centreEdge,centreEdge>0?-90:90];
    if((centreEdge!==-9.078 || point>=37.55) && (centreEdge!==13.50 || i!==0) && (centreEdge!==23.82 || span<1.68)) frieze(face,point-.50,point,.49);
  }
}
for(const [y,x,high,w] of [[-9.078,-16.72,40.77,2.2],[-9.852,-7.39,40.52,2.25],
  [-9.995,1.66,40.52,2.28],[11.57,1.665,40.50,2.08],[11.60,-16.71,38.17,1.78]]){
  gableFrieze(y,x,high,.925,w,false);
}
gableFrieze(13.50,.88,49.484,.899,6.05,true);
gableFrieze(20.18,.91,47.17,.898,5.18,true);
gableFrieze(23.82,-6.70,39.18,.88,2.40,true);
gableFrieze(19.904,8.01,38.77,.881,2.22,true);

// Het stenen kruis op de koortop en boogfriezen van de sacristievleugels.
const endCross=[20.18,.901,180];
parts.push(sill(endCross,.242,44.92,1.16,.11),sill(endCross,1.02,45.48,.235,.105));
linearFrieze(x=>[13.70+x,-9.489,90],35.93,.77,12,.56);
linearFrieze(x=>[13.63+x,10.342,-90],35.96,.79,8,.56);

// Vier hoge ronde koorvensters, de rondboogfriezen net onder de dakgoot
// en de kleinschaliger boogjes aan de doopkapel.
for(const a of [-34,-2,31,63]){
  const face=[MAIN_APSE[0]+3.892*Math.cos(rad(a)),MAIN_APSE[1]+3.892*Math.sin(rad(a)),a+180];
  cuts.push(arch(face,1.03,36.28,38.85,39.42,.63,-.12));
  parts.push(sill(face,1.09,36.16,.14,.12));
}
for(const [c,r,a0,a1,step,h,width] of [
  [MAIN_APSE,3.889,-48,86,11.1,39.82,.57],[SIDE_APSE,2.211,184,351,18,35.02,.53],
]){
  for(let a=a0;a<a1;a+=step){
    const face=[c[0]+r*Math.cos(rad(a)),c[1]+r*Math.sin(rad(a)),a+180];
    frieze(face,h,h+.46,width);
  }
}
for(const [x,y,a] of [[23.816,-7.48,180],[23.828,-6.64,180],[23.840,-5.8,180]]){
  cuts.push(recess([x,y,a],rect(-.292,33.34,.292,35.84),33.45,.52));
  cuts.push(recess([x,y,a],rect(-.267,30.33,.267,31.82),30.43,.46));
}
cuts.push(recess([23.826,-6.62,180],rect(-.39,29.81,.39,31.95),29.97,.59),
  arch([23.814,-6.70,180],.46,36.88,37.42,37.80,.42),
  arch([19.911,8.02,180],.52,36.52,37.40,37.82,.42));
for(const y of [6.32,9.41]){
  cuts.push(recess([19.923,y,180],rect(-.212,32.43,.212,33.60),32.55,.45));
}

// Acht houten dakkapellen met afzonderlijke schildvlakken en beide nokschoorstenen.
function dormer(x,y,side,top,width,depth) {
  const back=y-side*depth;
  const plan=rect(x-width/2,Math.min(y,back),x+width/2,Math.max(y,back));
  parts.push(roofed(plan,[[.78,0,top-.78*x],[-.78,0,top+.78*x],
    [0,-side*.36,top+side*.36*y]],top-3.6));
  cuts.push(recess([x,y,-side*90],rect(-.28,top-1.10,.28,top-.39),top-.98,.38,-.085));
}
for(const [x,y,side,h] of [
  [-12.12,-3.93,-1,46.53],[-2.90,-3.78,-1,46.51],[6.15,-3.92,-1,46.52],
  [-11.9,5.55,1,46.55],[-3.00,5.55,1,46.50],[6.14,5.42,1,46.60],
  [16.12,-3.08,-1,44.94],[16.19,4.56,1,44.98],
]){
  dormer(x,y,side,h,1.39,1.29);
}
for(const [x,h,bottom,w] of [[13.11,50.40,47.79,.84],[19.61,48.01,46.21,.68]]){
  const plan=rect(x-w*.43,.87-w*.51,x+w*.44,.87+w*.51);
  parts.push(prism(plan,z(bottom),z(h)));
}

const church=union(parts).subtract(union(cuts)).simplify(.0015);
const pieces=church.decompose();
if(church.status() !== "NoError" || pieces.length !== 1 || church.genus() !== 0){
  console.log(church.status(),church.genus(),JSON.stringify(pieces.map(piece=>[piece.volume(),piece.boundingBox()])));
  throw new Error("De kerk moet één gesloten onderdeel vormen");
}
pieces.forEach(piece=>piece.delete());

const STANDALONE_SCALES = [100,1000];
const requestedScale = flag("--scale",undefined);
if(!Number.isFinite(scale) || scale <= 0) throw new Error("Ongeldige printschaal");

await writeLandmark({
  slug:SLUG,base:BASE,nodes:[["building:kerk",church]],
  catalog:{
    name:"Sint-Martinuskerk",
    origin:ORIGIN,
    xAxis:[Math.cos(AXIS),Math.sin(AXIS)],
    groundOffsetMetres:0,
    groundSamplePoints:[[-26.18,.88],[-22.46,-6.8],[-22.55,7.66],[-17,-11.65],[-16,12.05],
      [-9,-10.29],[-8.75,11],[.50,-10.40],[.5,12.14],[8,-9.12],[8.3,11],[14.5,-10.03],
      [15.2,10.96],[20.25,8.60],[24.35,.89],[24.35,-4.60],[25.4,-3.10],[22.75,-10.01]],
    replacesBuildings:["NL.IMBAG.Pand.1669100000206209"],
    description:"Neoromaanse driebeukige basiliek met westtoren onder een tentdak, zijtopgevels en twee ronde apsiden.",
    realWorld:{groundNapM:GROUND,ridgeNapM:49.50,choirRidgeNapM:47.18,towerCrownNapM:CROWN},
    sources:[
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/37866",
      "https://www.dbnl.org/tekst/sten009monu08_01/sten009monu08_01_0176.php",
      "https://www.kerkgebouwen-in-limburg.nl/kerken/vlodrop/martinus",
      "https://commons.wikimedia.org/wiki/Category:Sint-Martinuskerk_(Vlodrop)",
      "https://api.pdok.nl/kadaster/bag/ogc/v2/collections/pand/items/1669100000206209",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1669100000206209",
      "https://service.pdok.nl/rws/actueel-hoogtebestand-nederland/wcs/v1_0",
    ],
  },
});
if(requestedScale === undefined){
  const dir=path.join(path.resolve(flag("--out",path.join(import.meta.dirname,"../models"))),SLUG);
  const target=STANDALONE_SCALES.find(target=>target!==scale);
  const filename=SLUG+"-1-"+target+".stl";
  const factor=scale/target;
  const {buffer}=toStl(church.translate([0,0,-BASE]).scale([factor,factor,factor]),
    "NederPrint "+SLUG+" 1:"+target+" mm Z-up");
  await writeFile(path.join(dir,filename),buffer);
  const manifestPath=path.join(dir,SLUG+".json");
  const manifest=JSON.parse(await readFile(manifestPath,"utf8"));
  manifest.printFiles=STANDALONE_SCALES.map(target=>SLUG+"-1-"+target+".stl");
  await writeFile(manifestPath,JSON.stringify(manifest,null,2));
}
