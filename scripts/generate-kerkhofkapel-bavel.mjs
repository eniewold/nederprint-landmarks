// Neogotische Kerkhofkapel annex baarhuisje, Bavel, 1898 (RM519045).
// +X wijst over de nok van het baarhuisje naar de open westelijke kapel.
import {
  Manifold, CrossSection, ccw, flag, hull, prism, rect, ring3,
  scale, toStl, union, writeLandmark,
} from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const SLUG = "kerkhofkapel-bavel";
const ORIGIN = [116293,397584];
const YAW = 187.75*Math.PI/180;
const AXIS = [Math.cos(YAW),Math.sin(YAW)];
const GROUND = 7.117804;
const BASE = -.43;
const GROUND_SAMPLES = [[2.6,.28],[.28,3.52],[0,-3.3],[2.6,-2.2],[-2.9,3.8],[2.44,2.95]];
const RIDGE = 14.20;
const FRONT_TOP = 14.36;
const CENTRE = .319;
const z=nap=>nap-GROUND;

// Maatvoering Kadaster/PDOK BAG (CC0), 3D BAG (CC BY 4.0) en AHN.
// De twee leien dakvlakken zijn gelijkgericht en sluiten op één rechte nok.
const WALL_PLAN=[[-1.829,-1.750],[1.314,-1.749],[1.336,2.390],[-1.806,2.389]];
const PLAN_CENTRE=[-.247,CENTRE];
const EAVE=10.60;
const PITCH=1.7445;
function enlarge(plan,factor) {
  return plan.map(([u,v])=>[PLAN_CENTRE[0]+(u-PLAN_CENTRE[0])*factor,CENTRE+(v-CENTRE)*factor]);
}
function loftBetween(lowPlan, lo, highPlan, hi) {
  return hull([...ring3(lowPlan,z(lo)),...ring3(highPlan,z(hi))]);
}
function cutTop(body,[a,b,c]) {
  const magnitude=Math.hypot(a,b,1);
  return body.trimByPlane([a/magnitude,b/magnitude,-1/magnitude],-z(c)/magnitude);
}

const ROOF=[
  [0,PITCH,RIDGE-PITCH*CENTRE],
  [0,-PITCH,RIDGE+PITCH*CENTRE],
];
const walls=prism(WALL_PLAN,BASE,z(EAVE));
const capPlan=enlarge(WALL_PLAN,1.052);
const roofCore=loftBetween(WALL_PLAN,10.29,capPlan,10.58);
const roofAbove=hull([...ring3(WALL_PLAN,z(10.31)),...ring3(capPlan,z(10.58)),...ring3(capPlan,z(RIDGE+.05))]);
const roofed=ROOF.reduce((body,plane)=>cutTop(body,plane),roofAbove);

function frontExtruded(profile, from, to) {
  return Manifold.extrude(new CrossSection([ccw(profile.map(([v,nap])=>[v,z(nap)]))]),to-from)
    .transform([0,1,0,0, 0,0,1,0, 1,0,0,0, from,0,0,1]);
}

const endGable=frontExtruded([
  [-1.824,GROUND+BASE],[2.460,GROUND+BASE],[2.460,10.62],
  [2.364,10.84],[CENTRE+.238,FRONT_TOP],[CENTRE-.238,FRONT_TOP],
  [-1.732,10.84],[-1.824,10.62],
],.887,1.412);

const plinth=loftBetween(rect(.92,-1.913,1.49,2.55),GROUND+BASE,rect(.94,-1.848,1.455,2.485),7.66);
// Een lage drempel blijft zichtbaar tussen de natuurstenen voetblokken.
const pavement=prism(rect(.79,-1.52,1.64,2.15),BASE,z(7.23));

function pointed(width,bottom,spring,apex) {
  const r=width/2;
  const outline=[[-r,z(bottom)],[r,z(bottom)]];
  for(let i=0;i<=12;i++) {
    const run=1-i/6;
    outline.push([run*r,z(spring+(apex-spring)*(1-Math.abs(run))**.81)]);
  }
  return outline;
}
function recess(profile,xy,rotation,depth,minNap,slope=1.65) {
  const extra=.07;
  return Manifold.extrude(new CrossSection([ccw(profile)]),depth+extra)
    .transform([0,1,0,0, 0,0,1,0, 1,0,-slope,0, -extra,0,slope*extra,1])
    .trimByPlane([0,0,1],z(minNap))
    .rotate([0,0,rotation]).translate([xy[0],xy[1],0]);
}

// Open spitsboog met verdiept achtervlak. De nissen in de schildering
// zijn uitsluitend geschilderd en blijven hier deel van het vlakke altaarvlak.
const openings=[
  recess(pointed(2.84,7.218,10.45,12.32),[1.422,CENTRE],180,.118,7.229),
  recess(pointed(2.58,7.219,10.31,12.13),[1.424,CENTRE],180,.79,7.231,1.46),
  recess(rect(-.555,z(7.205),.555,z(9.45)),[-1.833,CENTRE],0,.255,7.226),
  recess(pointed(.34,8.94,9.20,9.41),[-.57,-1.751],90,.232,8.97),
  recess(pointed(.34,8.92,9.18,9.38),[-.55,2.392],-90,.225,8.95),
];

// De oude aangehechte grafplaten vormen ondiep, afgeschuind reliëf.
function relief(profile,xy,rotation,depth,slope=1.75) {
  const embed=.22;
  return Manifold.extrude(new CrossSection([ccw(profile)]),depth+embed)
    .transform([0,1,0,0, 0,0,1,0, -1,0,slope,0, embed,0,-slope*embed,1])
    .rotate([0,0,rotation]).translate([xy[0],xy[1],0]);
}
function stoneProfile(width,bottom,top) {
  const r=width/2;
  return [[-r,z(bottom)],[r,z(bottom)],[r,z(top-.075)],
    [r-.08,z(top)],[-r+.08,z(top)],[-r,z(top-.075)]];
}

const graveSlabs=[];
for(const [rotation,side] of [[90,-1],[-90,1]]) {
  const wall=side===1 ? 2.389 : -1.751;
  for(const [u,w,top] of [[-.99,.73,8.86],[.26,.79,9.05]]) {
    graveSlabs.push(relief(stoneProfile(w,7.22,top),[u,wall],rotation,.16));
  }
}
for(const [v,w,top] of [[-.99,.75,9.08],[1.55,.76,9.17]]) {
  graveSlabs.push(relief(stoneProfile(w,7.225,top),[-1.83,v],0,.145));
}

const body=union([walls,roofCore,roofed,endGable,plinth,pavement,...graveSlabs]).subtract(union(openings)).simplify(.0015);
const components=body.decompose();
if(body.status()!=="NoError" || components.length!==1 || body.genus()!==0) {
  throw new Error(JSON.stringify({status:body.status(),genus:body.genus(),
    parts:components.map(part=>[part.volume(),part.boundingBox()])}));
}
components.forEach(component=>component.delete());

const requestedScale=flag("--scale",undefined);
await writeLandmark({
  slug:SLUG, base:BASE, nodes:[["building:kapel",body]],
  catalog:{
    name:"Kerkhofkapel (Bavel)",
    origin:ORIGIN, xAxis:AXIS, groundOffsetMetres:0,
    groundSamplePoints:GROUND_SAMPLES,
    replacesBuildings:["NL.IMBAG.Pand.0758100000106333"],
    description:"Neogotische kerkhofkapel annex baarhuisje uit 1898, met een brede open spitsboog, ezelsrug, leien zadeldak en aangehechte grafplaten.",
    realWorld:{groundNapM:GROUND,ridgeNapM:RIDGE,frontGableNapM:FRONT_TOP},
    sources:[
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/519045",
      "https://www.kerkhofbavel.nl/index.php/noemenswaardigheden/",
      "https://www.kerkhofbavel.nl/tour/index.html",
      "https://commons.wikimedia.org/wiki/Category:Kerkhofkapel,_Kerkhof_Bavel",
      "https://bagviewer.kadaster.nl/lvbag/bag-viewer/index.html#?searchQuery=0758100000106333",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0758100000106333",
      "https://www.ahn.nl/dataroom",
    ],
  },
});

if(requestedScale===undefined) {
  const dir=path.join(path.resolve(flag("--out",path.join(import.meta.dirname,"../models"))),SLUG);
  const largerScale=100;
  const filename=SLUG+"-1-"+largerScale+".stl";
  const factor=scale/largerScale;
  const stlBody=body.translate([0,0,-BASE]).scale([factor,factor,factor]);
  const {buffer}=toStl(stlBody,"NederPrint "+SLUG+" 1:"+largerScale+" mm Z-up");
  await writeFile(path.join(dir,filename),buffer);
  const manifestPath=path.join(dir,SLUG+".json");
  const manifest=JSON.parse(await readFile(manifestPath,"utf8"));
  manifest.printFiles=[SLUG+"-1-1000.stl",filename];
  await writeFile(manifestPath,JSON.stringify(manifest,null,2));
}
