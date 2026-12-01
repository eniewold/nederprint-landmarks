// Kapel O.L.Vrouw van Altijddurende Bijstand in Vink, gesticht in 1930.
// +X volgt de nok van het oorspronkelijke voorportaal naar de zuidelijke ingang.
import {
  Manifold, CrossSection, ccw, flag, hull, prism, rect, ring3,
  scale, toStl, union, writeLandmark,
} from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const SLUG = "kapel-olvrouw-van-altijddurende-bijstand-wijnandsrade";
const ORIGIN = [188937,323735];
const YAW = -89.65*Math.PI/180;
const AXIS = [Math.cos(YAW),Math.sin(YAW)];
const GROUND = 115.3980;
const BASE = -.43;
const GROUND_SAMPLES = [[3.65,-.64],[-1.2,-3.3],[-1.5,2.3],[-3.8,-.64],[1.60,1.9]];
const BODY_EAVE = 118.56;
const BODY_TIP = 119.56;
const PORCH_RIDGE = 118.61;
const PORCH_CENTRE = -.641;
const z = metresNap=>metresNap-GROUND;

// Kadaster/PDOK BAG (CC0) en 3D BAG (CC BY 4.0). De tentkap is vereffend
// op vier dakvlakken. AHN en foto's helpen bomen en dak te onderscheiden.
const BODY = [[-3.224,-2.822],[1.221,-2.819],[1.243,1.592],[-3.207,1.612]];
const PORCH = [[1.155,-1.429],[3.260,-1.449],[3.329,.142],[1.155,.178]];

function expanding(plan, centre, factor) {
  return plan.map(([u,v])=>[centre[0]+(u-centre[0])*factor,centre[1]+(v-centre[1])*factor]);
}

const apex = [-1.012,-.611,BODY_TIP];
const eavePlan = expanding(BODY,apex,1.091);
const chamber = prism(BODY,BASE,z(118.39));
const tent = hull([
  ...ring3(expanding(BODY,apex,.99),z(118.18)),
  ...ring3(eavePlan,z(BODY_EAVE)),
  [apex[0],apex[1],z(apex[2])],
]);

const GABLE_SLOPE = .965;
const roofPlanes = [
  [0,GABLE_SLOPE,PORCH_RIDGE-GABLE_SLOPE*PORCH_CENTRE],
  [0,-GABLE_SLOPE,PORCH_RIDGE+GABLE_SLOPE*PORCH_CENTRE],
];
function trimRoof(solid, planes) {
  return planes.reduce((shape,[a,b,c])=>{
    const magnitude=Math.hypot(a,b,1);
    return shape.trimByPlane([a/magnitude,b/magnitude,-1/magnitude],-z(c)/magnitude);
  },solid);
}

const porchCore = trimRoof(prism(PORCH,BASE,z(PORCH_RIDGE+.06)),roofPlanes);
const porchRoofPlan = [[1.155,-1.535],[3.443,-1.551],[3.492,.257],[1.155,.281]];
const porchCoping = trimRoof(hull([
  ...ring3(PORCH,z(117.27)),
  ...ring3(porchRoofPlan,z(117.65)),
  ...ring3(porchRoofPlan,z(PORCH_RIDGE+.09)),
]),roofPlanes);

// Drie hardstenen optredes en het smalle bordes volgen het fotoprofiel.
const steps = [
  prism(rect(3.070,-1.947,4.889,.662),BASE,z(115.53)),
  prism(rect(3.041,-1.931,4.556,.639),BASE,z(115.71)),
  prism(rect(3.011,-1.914,4.201,.623),BASE,z(115.87)),
];

function roundedWindow(width,floor,spring,top) {
  const radius=width/2;
  const points=[[-radius,z(floor)],[radius,z(floor)]];
  for(let i=0;i<=12;i++) {
    const t=Math.PI*i/12;
    points.push([radius*Math.cos(t),z(spring+(top-spring)*Math.sin(t))]);
  }
  return points;
}

function slopedRecess(profile, xy, rotation, depth, minNap) {
  const extra=.07;
  const rise=1.74;
  return Manifold.extrude(new CrossSection([ccw(profile)]),depth+extra)
    .transform([0,1,0,0, 0,0,1,0, 1,0,-rise,0, -extra,0,rise*extra,1])
    .trimByPlane([0,0,1],z(minNap))
    .rotate([0,0,rotation]).translate([xy[0],xy[1],0]);
}

// Het portaal is ruim verdiept. De zichtbare onderkant volgt het steile
// zadeldak, met doorlopende dragende muurwangen vanaf de drempel.
const halfOpening=.43;
const porchOpening=[
  [-halfOpening,z(115.861)],[halfOpening,z(115.861)],
  [halfOpening,z(117.72)],[0,z(118.265)],[-halfOpening,z(117.72)],
];
const vestibule=Manifold.extrude(new CrossSection([ccw(porchOpening)]),.87)
  .transform([0,1,0,0, 0,0,1,0, 1,0,0,0, 2.711,PORCH_CENTRE,0,1]);

const recesses=[vestibule];
for (const u of [-1.73,-.37]) {
  const westY=-2.818, eastY=1.602-(u+1)*.0043;
  const window=roundedWindow(.52,116.28,117.60,117.92);
  recesses.push(slopedRecess(window,[u,westY],90,.29,116.31));
  recesses.push(slopedRecess(window,[u,eastY],-90,.29,116.31));
}

const body=union([chamber,tent,porchCore,porchCoping,...steps]).subtract(union(recesses)).simplify(.001);
const components=body.decompose();
if (body.status()!=="NoError" || components.length!==1 || body.genus()!==0) {
  throw new Error("De kapel moet één gesloten volume vormen.");
}
components.forEach(component=>component.delete());

const requestedScale=flag("--scale",undefined);
await writeLandmark({
  slug:SLUG, base:BASE, nodes:[["building:kapel",body]],
  catalog:{
    name:"Kapel O.L.Vrouw van Altijddurende Bijstand (Wijnandsrade)",
    origin:ORIGIN, xAxis:AXIS, groundOffsetMetres:0,
    groundSamplePoints:GROUND_SAMPLES,
    replacesBuildings:["NL.IMBAG.Pand.0951100000002579"],
    description:"Natuurstenen kapel uit 1930 in buurtschap Vink met lage tentkap, smalle rondboogvensters en het oorspronkelijke kapelletje als verdiept voorportaal onder een eigen zadeldak met bordes en treden.",
    realWorld:{groundNapM:GROUND,eaveNapM:BODY_EAVE,roofTipNapM:BODY_TIP,porchRidgeNapM:PORCH_RIDGE},
    sources:[
      "https://vriendenvanwijnandsrade.nl/kapellen-en-kruizen/",
      "https://vriendenvanwijnandsrade.nl/wp-content/uploads/2025/02/bulletin39.pdf#page=56",
      "https://www.kerkgebouwen-in-limburg.nl/kerken/vink-wijnandsrade/kapel-olvrouw-van-altijddurende-bijstand-vink",
      "https://commons.wikimedia.org/wiki/Category:Onze-Lieve-Vrouw-van-Altijddurende-Bijstandkapel_(Vink)",
      "https://bagviewer.kadaster.nl/lvbag/bag-viewer/index.html#?searchQuery=0951100000002579",
      "https://3dbag.nl/nl/viewer",
      "https://www.ahn.nl/dataroom",
    ],
  },
});

if (requestedScale===undefined) {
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
