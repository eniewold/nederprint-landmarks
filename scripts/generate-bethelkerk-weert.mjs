import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { Manifold, CrossSection, ccw, flag, hull, prism, rect, ring3, scale, toStl, union, writeLandmark } from "./efteling-kit.mjs";

const SLUG = "bethelkerk-weert";
const ORIGIN = [177639, 362494];
const AXIS = -113.632 * Math.PI / 180;
const GROUND = 33.15;
const BASE = -.60;
const CROWN = 45.75;
const z = (nap) => nap - GROUND;
const BUILDING = [
  [-18.281, 2.787], [-18.259, -2.381], [-16.494, -4.142], [-7.254, -4.136],
  [-7.221, -5.288], [2.685, -5.192], [15.721, -5.190], [15.721, 7.218],
  [12.789, 7.213], [12.841, 3.469], [6.030, 3.434], [6.032, 5.688],
  [-7.699, 5.688], [-7.739, 4.577], [-16.499, 4.569],
];
const HALL = [
  [-18.281, 2.787], [-18.259, -2.381], [-16.494, -4.142], [-7.243, -4.136],
  [-7.468, 4.577], [-16.499, 4.569],
];
const HIP = [
  // Inward slopes in (u,v,NAP), measured on the tiled roof with AHN and LoD2.2.
  [.8799,.0721,56.260], [-.0006,.9604,43.989], [.0098,-.8938,44.300],
  [-.7587,-.0845,36.215],
];
const REAR_HIP = [
  [-7.64,-3.95],[-6.72,-4.075],[-5.64,-3.84],[-4.97,-2.52],
  [-4.02,-.20],[-5.24,2.46],[-5.43,3.54],[-6.12,4.03],[-7.85,4.46],[-8.75,.12],
];
const HIGH_FLAT = [
  [-5.59,-3.51],[-4.50,-3.07],[-2.08,-3.45],[-1.42,-.50],[-1.27,1.67],
  [-1.94,3.39],[-5.38,3.48],[-5.73,2.48],
];

function belowRoof(volume, planes) {
  return planes.reduce((solid, [a,b,c]) => solid.trimByPlane([a,b,-1], -z(c)/Math.hypot(a,b,1)), volume);
}

function bevel(point, previous, next, offset) {
  const normal = (a,b) => {
    const dx=b[0]-a[0], dy=b[1]-a[1], length=Math.hypot(dx,dy);
    return [dy/length,-dx/length];
  };
  const n=normal(previous,point), m=normal(point,next);
  const factor=offset/(1+n[0]*m[0]+n[1]*m[1]);
  return [point[0]+factor*(n[0]+m[0]),point[1]+factor*(n[1]+m[1])];
}
const expand = (plan, offset) => plan.map((p,i) => bevel(p,plan.at(i-1),plan[(i+1)%plan.length],offset));
const loft = (low, bottom, high, top) => hull([...ring3(low,z(bottom)),...ring3(high,z(top))]);
const flat = (plan, top) => prism(plan,BASE,z(top));

function face(a,b,t=.5) {
  const dx=b[0]-a[0], dy=b[1]-a[1], length=Math.hypot(dx,dy);
  const x=a[0]+t*dx, y=a[1]+t*dy, nx=-dy/length, ny=dx/length;
  return {x,y,nx,ny,angle:Math.atan2(ny,nx)*180/Math.PI};
}
function at(location, lateral=0) {
  return {...location,x:location.x-lateral*location.ny,y:location.y+lateral*location.nx};
}
function recess(location, profile, floor, depth) {
  const {x,y,angle}=location, overlap=.092, rake=1.13;
  return Manifold.extrude(new CrossSection([ccw(profile.map(([u,height])=>[u,z(height)]))]),depth+overlap)
    .transform([0,1,0,0,0,0,1,0,1,0,-rake,0,-overlap,0,rake*overlap,1])
    .trimByPlane([0,0,1],z(floor+.005))
    .rotate([0,0,angle]).translate([x,y,0]);
}
function window(location,width,bottom,top,depth,archRise=0) {
  const half=width/2, profile=[[-half,bottom],[half,bottom],[half,top-archRise]];
  if (archRise>0) {
    for (let i=1;i<=8;i++) {
      const t=i*Math.PI/8;
      profile.push([half*Math.cos(t),top-archRise+archRise*Math.sin(t)**2]);
    }
  } else {
    profile.push([-half,top]);
  }
  return recess(location,profile,bottom,depth);
}
function sill(location,width,bottom,top,depth=.12) {
  const {x,y,angle}=location;
  return loft(rect(.022,-width/2,.095,width/2),bottom-.045,rect(-depth,-width/2,.095,width/2),top)
    .rotate([0,0,angle]).translate([x,y,0]);
}

const hallRim=expand(HALL,.15);
const hallRoof=belowRoof(hull([...ring3(HALL,z(39.80)),
  ...ring3(hallRim,z(40.14)),...ring3(hallRim,z(45.33))]),HIP);
const rearRoof=belowRoof(flat(REAR_HIP,44.30),[
  ...HIP,
  [-.4597,.3935,38.7684],
]);
const parts = [
  flat(BUILDING,36.655), belowRoof(flat(HALL,40.13),HIP),
  hallRoof, rearRoof, flat(HIGH_FLAT,39.217),
];

const front=face(HALL[0],HALL[1]);
const cuts=[
  window(at(front),1.68,33.13,35.56,.23,.09),
  window(at(front),1.52,37.04,38.53,.21,.24),
  window(at(front),1.47,35.94,36.63,.092),
];
for (const lateral of [-1.63,1.63]) {
  const loc=at(front,lateral);
  cuts.push(window(loc,.55,34.21,35.30,.16),window(loc,.60,37.03,38.24,.17));
  parts.push(sill(loc,.65,34.18,34.31),sill(loc,.68,37.00,37.13));
}
parts.push(sill(front,1.91,35.58,35.73),sill(front,1.58,36.67,36.81),sill(front,1.68,37.00,37.13));
const doorstep=rect(-.26,-.98,.20,.98);
parts.push(prism(doorstep,BASE,z(33.27)).rotate([0,0,front.angle]).translate([front.x,front.y,0]));

for (const [a,b] of [[HALL[1],HALL[2]],[HALL[5],HALL[0]]]) {
  for (const t of [.29,.71]) {
    const jamb=face(a,b,t);
    cuts.push(window(jamb,.52,35.95,38.29,.17));
    parts.push(sill(jamb,.61,35.91,36.04,.095));
  }
}
for (const [a,b,ts] of [[HALL[2],HALL[3],[.23,.57,.72,.865]],[HALL[4],HALL[5],[.77,.43,.28,.135]]]) {
  const altar=face(a,b,ts[0]);
  cuts.push(window(altar,.83,35.73,38.18,.16,.28));
  parts.push(sill(altar,.91,35.70,35.84,.105));
  for (const t of ts.slice(1)) {
    const jamb=face(a,b,t);
    cuts.push(window(jamb,.54,36.98,38.34,.145));
    parts.push(sill(jamb,.63,36.94,37.07,.095));
  }
}

// Vijf zichtbare daklichten op de PDOK-luchtfoto van het ontmoetingscentrum.
for (const [u,v] of [[2.66,2.18],[4.42,2.18],[2.66,-.27],[4.42,-.27],[4.42,-2.62]]) {
  parts.push(loft(rect(u-.48,v-.49,u+.48,v+.49),36.62,rect(u-.36,v-.37,u+.35,v+.36),37.04));
}

const BELL_CENTER=[-11.94,.18];
const lanternPlan=(half)=>rect(BELL_CENTER[0]-half,BELL_CENTER[1]-half,BELL_CENTER[0]+half,BELL_CENTER[1]+half);
parts.push(loft(lanternPlan(.77),43.05,lanternPlan(.62),44.76));
parts.push(loft(lanternPlan(.62),44.65,lanternPlan(.63),45.34));
parts.push(hull([
  ...ring3(lanternPlan(.627),z(45.31)), ...ring3(lanternPlan(.73),z(45.45)),
  ...ring3(lanternPlan(.44),z(45.63)), ...ring3(lanternPlan(.235),z(CROWN)),
]));

// Vier diepe lantaarnnissen laten de hoekstijlen en de kap leesbaar.
// De kern draagt de kap ook bij een nozzle van 0,4 mm op 1:1000.
const sides=lanternPlan(.632);
for (let index=0; index<sides.length; index++) {
  cuts.push(window(face(sides[index],sides[(index+1)%sides.length]),.51,44.78,45.30,.26,.06));
}

const church=union(parts).subtract(union(cuts)).simplify(.001);
const components=church.decompose();
if (church.status()!=="NoError" || components.length!==1 || church.genus()!==0) {
  console.log(church.status(),church.genus(),JSON.stringify(components.map(piece=>[piece.volume(),piece.boundingBox()])));
  throw new Error("De kerk heeft één gesloten vorm met vier zichtbare zijden in de dakruiter nodig");
}
components.forEach(piece=>piece.delete());
if (!Number.isFinite(scale) || scale<=0) throw new Error("Ongeldige printschaal");

await writeLandmark({
  slug:SLUG, base:BASE, nodes:[["building:kerk",church]],
  catalog:{
    name:"Bethelkerk", origin:ORIGIN, xAxis:[Math.cos(AXIS),Math.sin(AXIS)], groundOffsetMetres:0,
    groundSamplePoints:[[-19.1,.2],[-17,-4.7],[-17,5.2],[-12.6,5.2],[-12.6,-4.8],[-7.6,6.1],
      [-6.3,-5.7],[-1.2,6.1],[-1,-5.8],[5,-5.8],[10.75,4],[10.75,-5.8],[16.4,4],[16.4,-5.8]],
    replacesBuildings:["NL.IMBAG.Pand.0988100000015879"],
    description:"Achtkante bakstenen zaalkerk met afgeschuinde voorhoeken, een open vierkante klokruiter en een uitbreiding aan de achterzijde.",
    realWorld:{groundNapM:GROUND,ridgeNapM:44.11,roofLanternNapM:CROWN,annexRoofNapM:36.655},
    sources:[
      "https://www.bethelkerk-weert.nl/over-ons/ons-gebouw/",
      "https://www.kerkgebouwen-in-limburg.nl/kerken/weert/protestantse-kerk-bethelkerk",
      "https://www.dbnl.org/tekst/sten009monu08_01/sten009monu08_01_0180.php",
      "https://www.weert.nl/downloads/Herijking%20monumentenlijst%20Weert.pdf#page=41",
      "https://api.pdok.nl/kadaster/bag/ogc/v2/collections/pand/items/0988100000015879",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0988100000015879",
      "https://service.pdok.nl/rws/actueel-hoogtebestand-nederland/wcs/v1_0",
    ],
  },
});

if (flag("--scale",undefined)===undefined) {
  const dir=path.join(path.resolve(flag("--out",path.join(import.meta.dirname,"../models"))),SLUG);
  const secondScale=100, factor=scale/secondScale;
  const filename=SLUG+"-1-"+secondScale+".stl";
  const {buffer}=toStl(church.translate([0,0,-BASE]).scale([factor,factor,factor]),
    "NederPrint "+SLUG+" 1:"+secondScale+" mm Z-up");
  await writeFile(path.join(dir,filename),buffer);
  const manifestPath=path.join(dir,SLUG+".json");
  const manifest=JSON.parse(await readFile(manifestPath,"utf8"));
  manifest.printFiles=[SLUG+"-1-100.stl",SLUG+"-1-1000.stl"];
  await writeFile(manifestPath,JSON.stringify(manifest,null,2));
}
