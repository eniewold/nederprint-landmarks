import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { Manifold, CrossSection, ccw, flag, hull, prism, rect, ring3, scale, toStl, union, writeLandmark } from "./efteling-kit.mjs";

const SLUG = "moeselkapel-weert";
const ORIGIN = [177985,361422];
const AXIS = 82.266 * Math.PI / 180;
const GROUND = 31.89;
const BASE = -.50;
const RIDGE = 41.73;
const TOP = 45.23;
const z = (nap) => nap-GROUND;

// BAG-grondslag (Kadaster, CC BY 4.0); goten en hellingen volgens AHN en 3D BAG.
const HALL = [[-4.337,-4.329],[7.129,-4.234],[7.108,4.041],[-4.387,4.175]];
const MAIN_ROOF = [[.000053,1.086601,41.814833],[-.00093,-1.0895,41.639232]];
const CENTRE_APSE = [-6.874,-.046];
const RADIUS_APSE = 2.517;
const APSE = [
  [-4.26,2.452], [-6.866,2.452],
  ...Array.from({length:20},(_,index) => {
    const angle=Math.PI/2+(index+1)*(154*Math.PI/180)/21;
    return [CENTRE_APSE[0]+RADIUS_APSE*Math.cos(angle),CENTRE_APSE[1]+RADIUS_APSE*Math.sin(angle)];
  }),
  [-7.9585,-2.3322], [-6.8269,-2.5873], [-4.24,-2.6113],
];
const APSE_ROOF = [[.0814,-1.0931,40.442],[.0840,1.0624,40.556],[1.1512,-.2045,47.857]];
const TOWER = [[7.015,-1.452],[9.754,-1.430],[9.696,1.259],[7.11,1.268]];
const TOWER_X=8.42, TOWER_Y=-.087;

function clipRoof(volume, planes) {
  return planes.reduce((solid,[a,b,c]) => {
    const n=Math.hypot(a,b,1);
    return solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },volume);
}
const roof = (plan,planes,top) => clipRoof(prism(plan,BASE,z(top)),planes);
const flat = (plan,top) => prism(plan,BASE,z(top));
const loft = (lower, from, upper, to) => hull([...ring3(lower,z(from)),...ring3(upper,z(to))]);

function face(a,b,t=.5) {
  const dx=b[0]-a[0], dy=b[1]-a[1], length=Math.hypot(dx,dy);
  const x=a[0]+t*dx,y=a[1]+t*dy, nx=-dy/length,ny=dx/length;
  return {x,y,nx,ny,angle:Math.atan2(ny,nx)*180/Math.PI};
}
function at(location, along=0) {
  return {...location,x:location.x-along*location.ny,y:location.y+along*location.nx};
}
function onFace(solid,location) {
  const {x,y,angle}=location;
  return solid.rotate([0,0,angle]).translate([x,y,0]);
}
function segment(location,width, floor, spring, tip, depth, extra=.08) {
  const outline=[[-width/2,z(floor)],[width/2,z(floor)]];
  for (let i=0;i<=12;i++) {
    const a=i*Math.PI/12;
    outline.push([width/2*Math.cos(a),z(spring+(tip-spring)*Math.sin(a))]);
  }
  const pitch=1.21;
  const start=-extra;
  const recess=Manifold.extrude(new CrossSection([ccw(outline)]),depth-start)
    .transform([0,1,0,0,0,0,1,0,1,0,-pitch,0,start,0,-pitch*start,1])
    .trimByPlane([0,0,1],z(floor+.005));
  return onFace(recess,location);
}
function stripRelief(location,width,bottom,top,depth,inset=.018) {
  const plan=rect(-depth,-width/2,.22,width/2);
  return onFace(hull([
    ...ring3(rect(inset,-width/2,.22,width/2),z(bottom-1.27*(depth+inset))),
    ...ring3(plan,z(bottom)), ...ring3(plan,z(top)),
  ]),location);
}

const EAVE_PLAN = [
  [-4.56,-4.45],[7.25,-4.36],[7.27,4.17],[-4.59,4.30],
];
const mainEaves = clipRoof(hull([
  ...ring3(HALL.map(([u,v])=>[u*.992,(v+.08)*.994-.08]),z(36.661)),
  ...ring3(EAVE_PLAN,z(37.05)),
  ...ring3(EAVE_PLAN,z(42.00)),
]),MAIN_ROOF);
const towerSection=(hx,hy=hx)=>rect(TOWER_X-hx,TOWER_Y-hy,TOWER_X+hx,TOWER_Y+hy);
const towerCoping = hull([
  ...ring3(towerSection(1.235,1.240),z(41.90)),
  ...ring3(towerSection(1.469,1.496),z(42.25)),
  ...ring3(towerSection(.239),z(TOP)),
]);

const parts = [
  roof(HALL,MAIN_ROOF,42.15),mainEaves,roof(APSE,APSE_ROOF,40.24),
  loft(TOWER,GROUND+BASE,TOWER,35.86),
  loft(TOWER,35.77,towerSection(1.247,1.265),36.18),
  prism(towerSection(1.252,1.275),z(35.92),z(42.20)),
  towerCoping,prism(rect(6.96,-1.03,7.29,.87),z(35.62),z(36.93)),
];
const cuts = [];
const sills = [];
const front = face(TOWER[1],TOWER[2]);
parts.push(onFace(flat(rect(-.23,-.93,.16,.93),32.18),front));
cuts.push(segment(front,1.78,32.13,34.53,35.31,.27),
          segment(front,1.24,32.12,34.48,35.04,.45));

const sideWalls=[[HALL[0],HALL[1]],[HALL[2],HALL[3]]];
for (const [a,b] of sideWalls) {
  for (const t of [.125,.375,.625,.875]) {
    const bay=face(a,b,t);
    cuts.push(segment(bay,2.02,32.72,35.92,36.69,.105),
              segment(bay,1.06,34.04,35.65,36.17,.30));
    sills.push(stripRelief(bay,1.19,33.99,34.13,.14,.164));
  }
  for (const t of [.031,.251,.500,.749,.969]) {
    const pier=face(a,b,t);
    parts.push(
      onFace(flat(rect(-.24,-.23,.12,.23),36.86),pier),
      stripRelief(pier,.61,33.07,33.26,.33),
      stripRelief(pier,.61,35.61,35.80,.33),
    );
  }
}

const apseShoulders=[
  [[-6.827,-2.5873],[-4.24,-2.6113]],
  [[-4.26,2.452],[-6.866,2.452]],
];
for (const [a,b] of apseShoulders) {
  const bay=face(a,b,.44);
  cuts.push(segment(bay,.70,34.34,35.51,35.85,.17));
  parts.push(stripRelief(bay,.81,34.27,34.42,.09));
}

const shaft=towerSection(1.252,1.275);
for (let index=0;index<4;index++) {
  const a=shaft[index], b=shaft[(index+1)%shaft.length];
  const faceMiddle=face(a,b);
  for (const t of [.084,.916]) {
    const pilaster=face(a,b,t);
    parts.push(stripRelief(pilaster,.41,36.11,41.71,.14,.085),
               stripRelief(pilaster,.48,41.65,41.81,.20));
  }
  for (const offset of [-.35,0,.35]) {
    cuts.push(segment(at(faceMiddle,offset),.27,40.695,41.54,41.70,.23));
  }
  if (index!==3) {
    parts.push(stripRelief(faceMiddle,.27,38.63,40.64,.083),
               stripRelief(faceMiddle,1.03,39.85,40.11,.083));
  }
  if (index===0 || index===2) {
    const plinth=face(TOWER[index],TOWER[index+1]);
    cuts.push(segment(plinth,1.67,32.92,34.46,35.05,.10));
    for (const s of [-.30,.30]) {
      cuts.push(segment(at(plinth,s),.43,33.02,34.30,34.54,.20));
    }
  }
}

const chapel=union([union(parts).subtract(union(cuts)),...sills]).simplify(.001);
const components=chapel.decompose();
if (chapel.status()!=="NoError" || components.length!==1 || chapel.genus()!==0) {
  console.log(chapel.status(),chapel.genus(),JSON.stringify(components.map(piece=>[piece.volume(),piece.boundingBox()])));
  throw new Error("De kapel moet één gesloten onderdeel vormen.");
}
components.forEach(piece=>piece.delete());
if (!Number.isFinite(scale) || scale<=0) throw new Error("Ongeldige printschaal");

await writeLandmark({
  slug:SLUG, base:BASE, nodes:[["building:kapel",chapel]],
  catalog:{
    name:"Moeselkapel", origin:ORIGIN, xAxis:[Math.cos(AXIS),Math.sin(AXIS)], groundOffsetMetres:0,
    groundSamplePoints:[[10.4,-.085],[9.2,2.1],[9.2,-2.16],[7.9,4.2],[7.9,-4.3],[4,4.8],[.5,4.82],
      [-3.4,4.85],[-5.7,3.2],[-5.7,-3.3],[-8.5,2.2]],
    replacesBuildings:["NL.IMBAG.Pand.0988100000032434"],
    description:"Neoromaanse bedevaartskapel met ronde apsis, blindnissen langs de zijwanden en een vierkante ingangs- en klokkentoren.",
    realWorld:{groundNapM:GROUND,ridgeNapM:RIDGE,towerTopNapM:TOP,apseRadiusM:RADIUS_APSE},
    sources:[
      "https://bedevaart.meertens.knaw.nl/plaats/1346",
      "https://www.kerkgebouwen-in-limburg.nl/kerken/weert/moeselkapel",
      "https://www.elswonderewereld.nl/heden-wordt-verleden/heden-wordt-verleden-6",
      "https://api.pdok.nl/kadaster/bag/ogc/v2/collections/pand/items/0988100000032434",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0988100000032434",
      "https://service.pdok.nl/rws/actueel-hoogtebestand-nederland/wcs/v1_0",
    ],
  },
});

if (flag("--scale",undefined)===undefined) {
  const dir=path.join(path.resolve(flag("--out",path.join(import.meta.dirname,"../models"))),SLUG);
  const secondScale=100, factor=scale/secondScale;
  const filename=SLUG+"-1-"+secondScale+".stl";
  const {buffer}=toStl(chapel.translate([0,0,-BASE]).scale([factor,factor,factor]),
    "NederPrint "+SLUG+" 1:"+secondScale+" mm Z-up");
  await writeFile(path.join(dir,filename),buffer);
  const manifestPath=path.join(dir,SLUG+".json");
  const manifest=JSON.parse(await readFile(manifestPath,"utf8"));
  manifest.printFiles=[SLUG+"-1-100.stl",SLUG+"-1-1000.stl"];
  await writeFile(manifestPath,JSON.stringify(manifest,null,2));
}
