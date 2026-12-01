// Heilige-Maagdenkapel, Coolenstraat 34 in Swartbroek (Weert).
// +X loopt vanaf de oostnoordoostelijke ingang langs de nok naar het rechte koor.
import {
  Manifold, CrossSection, ccw, flag, hull, prism, rect, ring3,
  scale, toStl, union, writeLandmark,
} from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const SLUG = "heilige-maagdenkapel-weert";
const ORIGIN = [182332.908740,360405.990286];
const YAW = 204.735*Math.PI/180;
const AXIS = [Math.cos(YAW),Math.sin(YAW)];
const GROUND = 29.3363;
const BASE = -.50;
const GROUND_SAMPLES = [[3.65,0],[3.5,-1.5],[-3.62,0],[0,2.4],[-2.5,2.2]];
const RIDGE = 33.65;
const z=height=>height-GROUND;

// Kadaster/PDOK BAG (CC0), 0988100000000921. Kappen uit de twee
// 3D BAG LoD2.2-dakvlakken van hetzelfde pand (CC BY 4.0).
const WALL_PLAN = [
  [-2.91035,-1.77589],[2.94460,-1.78122],[2.87351,1.78799],[-2.91354,1.78296],
];
const PLANES = [[.00473,.70423,33.61117],[.01672,-.69328,33.64371]];
function roofOver(plan, top=34.3) {
  let solid=prism(plan,BASE,z(top));
  for (const [a,b,c] of PLANES) {
    const n=Math.hypot(a,b,1);
    solid=solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  }
  return solid;
}
const core=roofOver(WALL_PLAN);
const eave = [
  [-3.055,-1.903,z(32.292)],[3.095,-1.915,z(32.350)],
  [3.074,1.917,z(32.405)],[-3.053,1.911,z(32.330)],
];
const roofVolume=hull([
  ...ring3(rect(-2.842,-1.684,2.838,1.695),z(31.99)),
  ...eave,
  [-3.057,-.084,z(33.663)],[-3.057,.083,z(33.663)],
  [3.083,-.062,z(RIDGE+.071)],[3.083,.105,z(RIDGE+.071)],
]).intersect(prism(rect(-2.906,-1.98,2.875,1.98),BASE,z(34.1)));

function verge(from, rotation, depth, peak) {
  const high = [[-1.765,z(32.175)],[-.084,z(peak)],[.083,z(peak)],[1.765,z(32.168)]];
  const low = high.toReversed().map(([u,h])=>[u,h-.145]);
  return loftRelief([...high,...low],[from,0],rotation,depth,1.59);
}
const vergeTrim = [verge(-2.803,180,.165,33.397),verge(2.812,0,.182,33.43)];

const pilasters = [
  ...[-1,1].map(side=>roofOver(rect(-3.009-(side===1?.021:0),side*1.554-.145,-2.64,side*1.554+.145))),
  ...[-1,1].map(side=>roofOver(rect(2.708,side*1.56-.165,3.015,side*1.56+.165))),
  roofOver(rect(2.738,-.235,3.060,.235)),
];

function loftRelief(profile, face, rotation, depth, slope=1.65) {
  // Positieve extrusierichting staat naar buiten. De onderkant loopt
  // in geveldoorsnede schuin omhoog, zonder horizontale ondervlakken.
  return Manifold.extrude(new CrossSection([ccw(profile)]),depth)
    .transform([0,1,0,0, 0,0,1,0, 1,0,slope,0, 0,0,0,1])
    .rotate([0,0,rotation]).translate([face[0],face[1],0]);
}

const ornaments = [];
for (const side of [-1,1]) {
  const turn=90*side;
  for (let i=0;i<12;i+=1) {
    const u=-2.31+i*.414;
    const lateral=-side*u;
    const direction=side;
    const silhouette=[
      [lateral-.126,z(31.485)],[lateral+.075,z(31.485)],
      [lateral+.125+direction*.10,z(31.709)],[lateral-.076+direction*.10,z(31.709)],
    ];
    ornaments.push(loftRelief(silhouette,[0,side*1.72],turn,.208));
  }
}

for (const front of [true,false]) {
  const sign=front?-1:1;
  const mouth=front?-2.84:2.86;
  const bearing=front?180:0;
  for (const side of [-1,1]) {
    for (let i=0; i<5; i+=1) {
      const centre=side*(.35+.266*i);
      const baseline=32.76-.69*Math.abs(centre);
      const l=sign*centre;
      const profile=[
        [l-.136,z(baseline)],[l+.069,z(baseline)],
        [l+.123,z(baseline+.18)],[l-.093,z(baseline+.18)],
      ];
      ornaments.push(loftRelief(profile,[mouth,0],bearing,.170));
    }
  }
}
const plaque=loftRelief(rect(-.442,z(31.745),.442,z(32.087)),[-2.83,0],180,.197,1.58);

function arch(width,bottom,spring,top) {
  const r=width/2;
  const profile=[[-r,z(bottom)],[r,z(bottom)]];
  for (let i=0;i<=12;i+=1) {
    const angle=Math.PI*i/12;
    profile.push([r*Math.cos(angle),z(spring+(top-spring)*Math.sin(angle))]);
  }
  return profile;
}

function recess(profile,xy,rotation,depth,minNap) {
  const extra=.07,slope=1.62;
  return Manifold.extrude(new CrossSection([ccw(profile)]),depth+extra)
    .transform([0,1,0,0, 0,0,1,0, 1,0,-slope,0, -extra,0,slope*extra,1])
    .trimByPlane([0,0,1],z(minNap))
    .rotate([0,0,rotation]).translate([xy[0],xy[1],0]);
}

const cuts = [
  recess(rect(-.621,z(29.392),.621,z(31.234)),[-2.943,0],0,.375,29.415),
];
for (const s of [-1,1]) {
  for (const u of [-1.42,.025,1.398]) {
    cuts.push(recess(arch(.555,30.526,31.083,31.385),[u,s*1.789],-s*90,.305,30.548));
  }
}

const chapel=union([core,roofVolume,...vergeTrim,...pilasters,...ornaments,plaque]).subtract(union(cuts)).simplify(.001);
if (chapel.status()!=="NoError" || chapel.decompose().length!==1 || chapel.genus()!==0) {
  throw new Error("Onverwachte topologie van de kapel.");
}

const PRINT_SCALES = [1000,100];
const requestedScale=flag("--scale",undefined);
if (!Number.isFinite(scale) || scale<=0) throw new Error("Ongeldige printschaal.");

await writeLandmark({
  slug: SLUG,base: BASE,nodes: [["building:kapel",chapel]],
  catalog: {
    name: "Heilige-Maagdenkapel (Swartbroek)",
    origin: ORIGIN,xAxis: AXIS,groundOffsetMetres: 0,
    groundSamplePoints: GROUND_SAMPLES,
    replacesBuildings: ["NL.IMBAG.Pand.0988100000000921"],
    description: "De in 1875 gebouwde en in 1882 vergrote kapel van de Heilige Drie Gezusters in Swartbroek, met pannenzadeldak, drie rondboogvensters per zijgevel en gemetselde lisenen.",
    realWorld: {
      groundNapM: GROUND,sourceRidgeNapM: RIDGE,estimatedRidgeCoverNapM: +(chapel.boundingBox().max[2]+GROUND).toFixed(4),
    },
    sources: [
      "https://www.kerkgebouwen-in-limburg.nl/kerken/swartbroek/bertilia-geneveva-en-eutropiakapel-swartbroek",
      "https://www.dorpsraad-swartbroek.nl/bezienswaardigheid/het-kapelletje-van-de-h-drie-gezusters/",
      "https://www.weert.nl/Downloads/Herijking%20monumentenlijst%20Weert.pdf#page=39",
      "https://bedevaart.meertens.knaw.nl/plaats/744",
      "https://bagviewer.kadaster.nl/lvbag/bag-viewer/index.html#?searchQuery=0988100000000921",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0988100000000921",
      "https://www.ahn.nl/dataroom",
    ],
  },
});

if (requestedScale === undefined) {
  const dir=path.join(path.resolve(flag("--out",path.join(import.meta.dirname,"../models"))),SLUG);
  const largerScale=100;
  const filename=SLUG+"-1-"+largerScale+".stl";
  const factor=scale/largerScale;
  const body=chapel.translate([0,0,-BASE]).scale([factor,factor,factor]);
  const {buffer}=toStl(body,"NederPrint "+SLUG+" 1:"+largerScale+" mm Z-up");
  await writeFile(path.join(dir,filename),buffer);
  const manifestPath=path.join(dir,SLUG+".json");
  const manifest=JSON.parse(await readFile(manifestPath,"utf8"));
  manifest.printFiles=PRINT_SCALES.map(target=>SLUG+"-1-"+target+".stl");
  await writeFile(manifestPath,JSON.stringify(manifest,null,2));
}
