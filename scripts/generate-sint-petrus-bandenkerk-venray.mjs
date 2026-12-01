// Sint-Petrus' Bandenkerk, Venray. +X loopt langs de nok naar het koor.
import { Manifold, CrossSection, ccw, flag, hull, prism, ring3,
  scale, toStl, union, writeLandmark } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const SLUG = "sint-petrus-bandenkerk-venray";
const ORIGIN = [195840,393341];
const AXIS = 2.05*Math.PI/180;
const GROUND = 25.52;
const BASE = -.67;
const TORCH = [-27.41,.69];
const SPIRE_TIP = 103.74;
const RIDER = [13.77,.84];
const RIDER_TIP = 69.87;
const z=nap=>nap-GROUND;
const rad=degrees=>degrees*Math.PI/180;

function rect(x1,y1,x2,y2) {
  return [[x1,y1],[x2,y1],[x2,y2],[x1,y2]];
}

function below(solid,planes) {
  return planes.reduce((body,[a,b,c]) => {
    const n=Math.hypot(a,b,1);
    return body.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },solid);
}

function roofed(outline,planes) {
  return below(prism(outline,BASE,z(90)),planes);
}

function offsetRing(centre,dx,dy=dx) {
  return rect(centre[0]-dx,centre[1]-dy,centre[0]+dx,centre[1]+dy);
}

function octagon([x,y],apothem,corner=Math.SQRT2-1) {
  const d=apothem*corner;
  return [[x+apothem,y+d],[x+d,y+apothem],[x-d,y+apothem],
    [x-apothem,y+d],[x-apothem,y-d],[x-d,y-apothem],[x+d,y-apothem],[x+apothem,y-d]];
}

function frustum(foot,low,head,high) {
  return hull([...ring3(foot,z(low)),...ring3(head,z(high))]);
}

function loft(stations) {
  return union(stations.slice(1).map(([high,last],i) =>
    frustum(stations[i][1],stations[i][0],last,high)));
}

function sectionAt([x,y,angle],profile,depth,shift=0,incline=0) {
  const a=rad(angle);
  return Manifold.extrude(new CrossSection([ccw(profile.map(([u,nap])=>[u,z(nap)]))]),depth)
    .transform([0,1,0,0,0,0,1,0,1,0,-incline,0,0,0,0,1])
    .rotate([0,0,angle]).translate([x+shift*Math.cos(a),y+shift*Math.sin(a),0]);
}

function recess(face,profile,floor,depth=.68,offset=-.14) {
  return sectionAt(face,profile,depth,offset,1.10).trimByPlane([0,0,1],z(floor));
}

function pointed(width,bottom,spring,peak) {
  const points=[[-width/2,bottom],[width/2,bottom]];
  for(let i=0;i<=12;i++){
    const t=i*Math.PI/36;
    points.push([-width/2+width*Math.cos(t),spring+(peak-spring)*Math.sin(t)/Math.sin(Math.PI/3)]);
  }
  for(let i=11;i>=0;i--){
    const t=i*Math.PI/36;
    points.push([width/2-width*Math.cos(t),spring+(peak-spring)*Math.sin(t)/Math.sin(Math.PI/3)]);
  }
  return points;
}

function arch(face,width,floor,spring,peak,depth=.68) {
  return recess(face,pointed(width,floor-.13,spring,peak),floor,depth);
}

function softArch(face,width,floor,spring,peak,depth) {
  const points=[[-width/2,floor-.14],[width/2,floor-.14]];
  for(let i=0;i<=12;i++){
    const t=i*Math.PI/12;
    points.push([width*Math.cos(t)/2,spring+(peak-spring)*Math.sin(t)]);
  }
  return recess(face,points,floor,depth);
}

function wallPlan(x,y,angle,width,projection) {
  const a=rad(angle),c=Math.cos(a),s=Math.sin(a);
  return rect(-width/2,-.37,width/2,projection).map(([along,reach])=>
    [x+reach*c-along*s,y+reach*s+along*c]);
}

function buttress(x,y,direction,width,depth,top) {
  const ring=(w,d)=>wallPlan(x,y,direction,w,d);
  return loft([
    [GROUND+BASE,ring(width,depth)],
    [top-4.1,ring(width,depth)],
    [top-2.95,ring(width,.73*depth)],
    [top-1.6,ring(.91*width,.70*depth)],
    [top,ring(.82*width,.13*depth)],
  ]);
}

function band(face,width,floor,height,reach) {
  const out=face[2]+180;
  const inner=wallPlan(face[0],face[1],out,width,-.20);
  const outer=wallPlan(face[0],face[1],out,width,reach);
  return loft([[floor-reach-.31,inner],[floor,outer],[floor+height,outer]]);
}

function faceBetween(p,q) {
  const dx=q[0]-p[0],dy=q[1]-p[1];
  return [(p[0]+q[0])/2,(p[1]+q[1])/2,Math.atan2(dx,-dy)*180/Math.PI];
}

const parts=[];
const cuts=[];

// BAG-grens en dakvlakken (PDOK en 3D BAG LoD2.2, CC BY 4.0).
const NAVE=[
  [-23.67,-4.38],[18.00,-4.52],[23.87,-4.56],[24.36,-4.81],
  [27.40,-4.81],[28.42,-4.21],[30.64,-1.87],[31.28,-.66],
  [30.85,2.79],[30.67,3.94],[28.17,5.90],[27.55,6.39],
  [16.97,6.44],[-23.66,6.51],
];
const NAVE_PLANES=[
  [-.000615,1.496034,57.112829],[-.000441,-1.458653,59.688983],
  [-1.380709,1.343219,95.183053],[-2.41127,-.282839,125.355258],
  [-1.390776,-1.341391,97.779367],
];
const NORTH=[[-23.68,6.00],[16.85,6.00],[18.24,10.43],
  [16.77,12.25],[15.27,13.75],[14.31,14.116],[-23.69,14.045]];
const SOUTH=[[-22.20,-12.49],[17.71,-12.23],[18.24,-11.03],[18.10,-7.10],
  [17.45,-3.78],[-22.21,-3.66]];
parts.push(roofed(NAVE,NAVE_PLANES),
  roofed(NORTH,[[-.002473,-.700803,53.922909],[-.639633,-.654272,62.763964]]),
  roofed(SOUTH,[[-.005543,.733256,52.158083]]));

// Noordelijk portaal met zijn eigen nok, drie kleine schildvlakken en borstwering.
const northPortal=[[-10.79,13.89],[-5.44,13.90],[-5.44,19.28],[-5.86,19.58],[-10.45,19.57],[-10.79,19.27]];
parts.push(roofed(northPortal,[[1.61810,-.02311,48.81673],[-1.61442,-.01636,22.52094],
  [.00937,-1.64079,63.14136]]));
cuts.push(arch([-8.12,19.576,-90],2.42,25.82,28.75,30.18,.86),
  arch([-8.12,19.58,-90],1.51,25.94,28.22,29.24,1.13));

// Uitgebouwd zuidportaal aan de Grote Markt met puntgevel en schuin geplaatste steunberen.
const southPortal=[[-11.12,-20.28],[-5.68,-20.25],[-5.62,-12.33],[-11.12,-12.39]];
parts.push(roofed(southPortal,[[1.37769,-.00502,49.96883],[-1.41582,.02755,27.55196]]));
cuts.push(arch([-8.37,-20.255,90],2.50,25.95,28.42,29.97,.91),
  arch([-8.37,-20.257,90],1.68,25.99,28.07,29.19,1.45),
  arch([-8.37,-20.252,90],.66,33.23,34.02,34.53,.61),
  arch([-11.102,-16.76,0],.92,29.20,31.23,31.96,.68),
  arch([-5.646,-16.71,180],.92,29.20,31.23,31.96,.68));

// De kleinere traptoren in de westhoek van het zuidportaal volgt zijn
// afgeplatte BAG-veelhoek. De gemeten daktop zit op +37,78 m NAP.
const portalStair=[
  [-12.22,-14.33],[-11.36,-14.31],[-10.97,-14.48],[-10.99,-16.25],
  [-11.65,-16.29],[-12.29,-15.87],[-12.55,-15.10],
];
parts.push(prism(portalStair,BASE,z(34.20)),
  frustum(portalStair,34.06,offsetRing([-11.53,-15.32],.18),37.93),
  buttress(-11.12,-17.28,180,.74,.94,33.35),
  buttress(-5.65,-17.22,0,.75,.91,33.39));
for(const [low,high] of [[27.12,28.28],[30.77,31.87],[32.76,33.68]]){
  cuts.push(arch([-12.44,-15.36,0],.49,low,high-.30,high,.57));
}

// Oude polygonale zuidoostelijke sacristie en het latere noordelijke bijgebouw.
const oldSacristy=[[17.48,-9.41],[18.96,-10.77],[21.40,-10.80],[21.88,-10.54],
  [23.68,-8.92],[23.98,-6.78],[24.40,-3.93],[17.46,-3.95]];
parts.push(roofed(oldSacristy,[[1.687908,.038107,1.641004],[-1.584253,.13190,69.822084],
  [.034408,2.243831,54.489136]]));
const lowLink=[[16.78,5.66],[28.38,5.78],[28.38,9.79],[29.24,9.79],
  [29.24,12.92],[21.10,12.92],[21.10,11.67],[16.78,11.67]];
parts.push(roofed(lowLink,[[-.002365,.020206,29.647327]]));
const vestry=[[21.14,9.79],[30.16,9.77],[30.17,17.93],[21.14,17.95]];
parts.push(roofed(vestry,[[-.029609,-1.376231,55.915814],[-.000454,1.383857,16.577435]]));
cuts.push(arch([21.14,14.06,0],1.19,25.79,27.67,28.40,.75),
  arch([30.16,13.93,180],1.19,26.26,27.86,28.61,.71));
for(const x of [23.0,26.2,28.95]){
  cuts.push(softArch([x,17.93,-90],.98,27.11,28.42,28.88,.51));
}

// Traptorentje met veelhoekig leien schild tussen noordbeuk en koor.
const stair=[18.08,7.31];
parts.push(loft([[GROUND+BASE,octagon(stair,1.64,.52)],
  [49.02,octagon(stair,1.64,.52)],[49.41,octagon(stair,1.75,.52)],
  [53.53,octagon(stair,.21,.52)]]));
for(const h of [32.21,39.12,45.46]){
  cuts.push(arch([18.80,8.92,-90],.56,h,h+1.35,h+1.77,.39));
}

// Traveeën van de twee zijbeuken. Afzonderlijke steunberen volgen de
// sprongen in de BAG-voetafdruk, vensters staan tussen de steunberen.
for(const [side,wall,xs,windows] of [
  [1,14.067,[-16.028,-10.778,-5.458,-.195,5.06,10.34],
    [-20.2,-13.37,-2.83,2.42,7.71,12.64]],
  [-1,-12.381,[-16.122,-11.350,-5.657,-.453,4.837,10.06],
    [-19.10,-13.76,-2.91,2.19,7.42,13.47]],
]){
  for(const x of xs){
    const y=side>0?wall:wall+.010*(x+10);
    parts.push(buttress(x,y,side*90,1.03,side>0?1.90:1.75,side>0?42.72:42.31));
  }
  for(const x of windows){
    const y=side>0?wall:wall+.010*(x+10);
    const face=[x,y,side>0?-90:90];
    cuts.push(arch(face,2.33,30.55,39.10,42.01,.70));
    parts.push(band(face,2.46,30.44,.151,.172));
  }
}
for(const [x,y,a,w,d,h] of [
  [-23.24,13.93,140,1.02,1.70,44.31],[-22.17,-12.12,220,1.04,1.70,43.32],
  [-10.64,19.26,135,.62,.75,31.88],[-5.56,19.29,45,.62,.75,31.88],
  [-10.78,-20.06,242,.70,1.12,34.52],[-5.93,-20.07,298,.70,1.12,34.52],
  [17.22,-12.01,315,.98,1.52,42.26],[14.71,14.04,62,.98,1.78,42.80],
  [20.19,-10.72,270,.78,.85,30.9],[23.52,-8.94,315,.77,.94,32.8],
  [27.68,-4.77,292,1.10,1.98,49.74],[30.68,-1.74,340,1.08,2.27,50.00],
  [30.72,3.30,19,1.09,2.14,50.20],[28.25,5.92,55,1.08,2.20,49.78],
]){
  parts.push(buttress(x,y,a,w,d,h));
}
for(const [a,b] of [
  [[28.42,-4.21],[30.64,-1.87]],[[31.28,-.66],[30.85,2.79]],[[30.67,3.94],[28.17,5.90]],
]){
  const face=faceBetween(a,b);
  cuts.push(arch(face,1.94,30.72,45.34,48.86,.79));
}
for(const [face,width,base,spring,tip] of [
  [[24.16,-5.73,90],2.15,31.13,44.47,47.73],[[26.25,-4.83,90],1.55,33.71,44.49,47.19],
  [[20.75,8.06,-90],2.25,31.44,44.96,47.79],[[25.83,8.02,-90],2.19,31.47,44.97,47.73],
  [[-23.675,10.14,0],2.43,31.13,41.81,44.27],[[-22.178,-8.91,0],2.41,30.96,41.58,44.04],
]){
  cuts.push(arch(face,width,base,spring,tip,.70));
}

// Kleine dakkapellen steken per dakvlak uit. De geschatte kopmaten
// volgen perspectivisch vergelijkbare schuine foto's en de PDOK-ortho.
function dormer(x,y,side,top,width,depth) {
  const front=y,back=y-side*depth;
  const plan=rect(x-width/2,Math.min(front,back),x+width/2,Math.max(front,back));
  parts.push(roofed(plan,[[.85,0,top-.85*x],[-.85,0,top+.85*x]]).trimByPlane([0,0,1],z(top-4.6)));
  cuts.push(arch([x,y,-side*90],.63,top-1.31,top-.70,top-.47,.39));
}
for(const [x,y,top] of [[-18.67,-4.20,52.94],[-8.12,-4.12,53.01],[2.39,-3.99,53.06],[13.62,-3.90,53.07]]){
  dormer(x,y,-1,top,1.51,1.38);
}
for(const [x,y,top] of [[-18.80,6.44,52.55],[-7.88,6.23,52.58],[2.62,6.36,52.76],[13.99,6.01,52.84]]){
  dormer(x,y,1,top,1.48,1.37);
}
for(const [x,y] of [[-13.48,-11.91],[-2.95,-11.78],[7.55,-11.67]]){
  dormer(x,y,-1,45.55,1.43,1.48);
}
for(const [x,y] of [[-13.48,12.88],[-2.65,13.01],[7.70,13.14]]){
  dormer(x,y,1,46.56,1.43,1.43);
}

// Achtzijdige dakruiter met galmgaten boven de oostelijke schiptravee.
parts.push(loft([
  [55.48,octagon(RIDER,1.26)],[61.31,octagon(RIDER,1.22)],
  [61.65,octagon(RIDER,1.29)],[62.06,octagon(RIDER,1.10)],
  [64.29,octagon(RIDER,1.10)],[64.65,octagon(RIDER,1.29)],
  [65.01,octagon(RIDER,1.23)],[66.20,octagon(RIDER,.76)],
  [RIDER_TIP,octagon(RIDER,.235)],
]));
for(const angle of [0,45,90,135,180,225,270,315]){
  const a=rad(angle);
  cuts.push(arch([RIDER[0]+1.12*Math.cos(a),RIDER[1]+1.12*Math.sin(a),angle+180],
    .61,62.20,63.76,64.22,.47));
}

// Vierkante westtoren met gecentreerde, ingesnoerde naaldspits.
const TOWER_LOW=rect(-32.662,-4.53,-22.18,6.040);
const TOWER_HIGH=offsetRing(TORCH,4.70,4.73);
parts.push(loft([
  [GROUND+BASE,TOWER_LOW],[56.60,TOWER_LOW],[58.05,TOWER_HIGH],
  [73.52,TOWER_HIGH],[74.26,offsetRing(TORCH,5.10,5.14)],
  [74.60,offsetRing(TORCH,4.99,5.01)],
]));
const closePiers=[
  [-32.58,-3.47,180],[-32.61,4.92,180],[-31.59,-4.48,270],[-23.14,-4.46,270],
  [-31.61,6.02,90],[-23.15,6.045,90],[-22.12,-3.47,0],[-22.12,4.92,0],
];
for(const [x,y,a] of closePiers){
  const ring=(w,d)=>wallPlan(x,y,a,w,d);
  parts.push(loft([[GROUND+BASE,ring(.95,1.22)],[54.53,ring(.95,1.22)],
    [55.67,ring(.87,.86)],[70.87,ring(.87,.81)],[72.58,ring(.78,.32)] ]));
}
for(const [dx,dy] of [[-1,-1],[-1,1],[1,-1],[1,1]]){
  const corner=[TORCH[0]+dx*4.29,TORCH[1]+dy*4.33];
  parts.push(loft([[74.18,offsetRing(corner,.68)],[74.48,offsetRing(corner,.68)],
    [74.87,offsetRing(corner,.59)],[79.37,offsetRing(corner,.58)],[80.34,offsetRing(corner,.24)]]));
}
parts.push(loft([
  [73.93,offsetRing(TORCH,3.83)],
  [75.12,octagon(TORCH,3.79,.815)],
  [79.10,octagon(TORCH,3.37,.63)],
  [SPIRE_TIP,octagon(TORCH,.23,.49)],
]));

// Verticale galmsleuven met horizontale lateien op alle vier de gezichten.
for(const [along,vary,angle] of [
  [TORCH[0]-4.70,TORCH[1],0],[TORCH[0]+4.70,TORCH[1],180],
  [TORCH[1]-4.73,TORCH[0],90],[TORCH[1]+4.73,TORCH[0],-90],
]){
  const at=d=>angle%180===0?[along,vary+d,angle]:[vary+d,along,angle];
  for(const u of [-2.04,0,2.04]){
    const face=at(u);
    cuts.push(softArch(face,1.35,58.17,67.59,68.12,.46));
    const a=rad(angle); const lower=[face[0]-.62*Math.cos(a),face[1]-.62*Math.sin(a),angle]; if(angle!==180) cuts.push(arch(lower,.58,46.27,52.12,53.25,1.22));
    for(const h of [53.75,56.15,58.55,60.95,63.35,65.75]){
      if(angle!==180 || h>58) cuts.push(softArch(h<57?lower:face,1.14,h,h+1.36,h+1.68,h<57?1.36:1.04));
    }
  }
  const clock=Array.from({length:28},(_,i)=>{
    const a=2*Math.PI*i/28;
    return [1.01*Math.cos(a),69.05+1.01*Math.sin(a)];
  });
  cuts.push(recess(at(0),clock,67.95,.49,-.10));
  for(const s of [-3.02,-1.49,0,1.49,3.02]){
    cuts.push(recess(at(s),rect(-.24,71.40,.24,72.31),71.47,.54,-.17));
  }
}

// Westelijk portaal en het hoge rechthoekige venster in het natuurstenen kader.
const west=[-32.662,.753,0];
parts.push(band(west,3.93,26.02,16.04,.23),band(west,4.14,41.90,.43,.39));
const westCut=[-32.912,.753,0];
cuts.push(softArch(westCut,2.20,25.98,28.18,28.63,1.00),
  softArch(westCut,3.04,31.05,40.20,41.05,.99));
for(const x of [-2.82,-1.88,-.94,0,.94,1.88,2.82]){
  cuts.push(recess([-32.662,.753+x,0],rect(-.17,43.53,.17,44.88),43.60,.53));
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
    name:"Sint-Petrus' Bandenkerk",
    origin:ORIGIN,
    xAxis:[Math.cos(AXIS),Math.sin(AXIS)],
    groundOffsetMetres:0,
    groundSamplePoints:[[-35,.73],[-33,6.7],[-25.2,-14.5],[-25,15.2],[-18,-14.5],[-18,16],
      [-8,-21.7],[-8,20.4],[0,-14.6],[0,16.3],[11,-14.3],[12,16.5],[21.5,18.3],[30.4,17.8],
      [34.1,-.3],[29,-6.9],[29,7.7],[23,-11.2],[15.4,16.2]],
    replacesBuildings:["NL.IMBAG.Pand.0984100000415454"],
    description:"Laatgotische Venrayse pseudobasiliek met hoge westtoren, leien dakruiter, langskappen en veelhoekig koor.",
    realWorld:{groundNapM:GROUND,ridgeNapM:58.43,spireTopNapM:SPIRE_TIP,roofTurretTipNapM:RIDER_TIP},
    sources:[
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/37209",
      "https://www.rkvenray.nl/gebouwen-grote-kerk/",
      "https://www.carillon-venray.nl/toren",
      "https://www.dbnl.org/tekst/sten009monu08_01/sten009monu08_01_0174.php",
      "https://www.kerkgebouwen-in-limburg.nl/kerken/venray/petrus-banden",
      "https://commons.wikimedia.org/wiki/Category:Exterior_of_Petrus_Banden,_Venray",
      "https://api.pdok.nl/kadaster/bag/ogc/v2/collections/pand/items/0984100000415454",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0984100000415454",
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
