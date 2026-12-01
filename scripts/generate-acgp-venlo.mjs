// Mariakapel bij Californië (Venlo), 1898. A.C.G.P. zijn de initialen van de stichters.
// Lokale +X loopt vanaf de Venrayseweg naar de achtergevel en volgt de BGT-zijwanden.
import {
  Manifold, CrossSection, ccw, circle, flag, hull, prism, rect, ring3,
  scale, toStl, union, writeLandmark,
} from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const SLUG = "acgp-venlo";
const ORIGIN = [205290.409039, 381302.223809];
const ROTATION = Math.atan2(.99, 1.807);
const AXIS = [Math.cos(ROTATION), Math.sin(ROTATION)];
const GROUND = 24.2401;
const BASE = -.50;
const EAVES = 2.98;
const RIDGE = 4.03;

// BGT van gemeente Venlo (CC BY 4.0), contour G0983.4e24df922d234ec7b8c885612828d8f4.
// De twee terugliggende flankvelden scheiden de vier hoeklisenen.
const WALLS = [
  [-1.031,-1.144],[-.790,-1.145],[-.791,-1.015],[.789,-1.015],
  [.790,-1.145],[1.029,-1.145],[1.031,1.145],[.791,1.145],
  [.790,1.014],[-.789,1.015],[-.789,1.145],[-1.029,1.146],
];

function withGableRoof(footprint, eaves, edge, top) {
  const pitch = (top-eaves) / (edge-.22);
  let body = prism(footprint, BASE, top);
  for (const side of [-1,1]) {
    const n = Math.hypot(pitch,1);
    body = body.trimByPlane([0,-side*pitch/n,-1/n],-(eaves+edge*pitch)/n);
  }
  return body;
}

const walls = withGableRoof(WALLS,EAVES,1.145,RIDGE);
const roofFoot = rect(-.89,-1.19,.90,1.19);
const roof = hull([
  ...ring3(rect(-.89,-.94,.90,.94),EAVES-.31),
  ...ring3(roofFoot,EAVES),
  ...ring3(rect(-.89,-.22,.90,.22),RIDGE),
]);
const frontGable = withGableRoof(rect(-1.066,-1.145,-.847,1.145),EAVES+.055,1.145,RIDGE+.05);
const rearGable = withGableRoof(rect(.876,-1.145,1.035,1.145),EAVES+.015,1.145,RIDGE);
const threshold = prism(rect(-1.445,-1.12,-.93,1.12),BASE,.18);

function pointedArch(width, floor, spring, crown) {
  const radius = width/2;
  const outline = [[-radius,floor],[radius,floor]];
  for (let i=0;i<=12;i++) {
    const lateral = radius*(1-i/6);
    const height = Math.sqrt(Math.max(0,4-(1+Math.abs(lateral/radius))**2))/Math.sqrt(3);
    outline.push([lateral,spring+(crown-spring)*height]);
  }
  return outline;
}

function recess(profile, depth, minHeight, origin, rotation) {
  const allowance = .033;
  const slope = 1.71;
  return Manifold.extrude(new CrossSection([ccw(profile)]),depth+allowance)
    .transform([0,1,0,0, 0,0,1,0, 1,0,-slope,0, -allowance,0,slope*allowance,1])
    .trimByPlane([0,0,1],minHeight)
    .rotate([0,0,rotation]).translate([origin[0],origin[1],0]);
}

// Het frontale boogprofiel blijft rond de dagkant herkenbaar. De bovenkant van de
// blinde uitsparing loopt naar binnen af, zodat het metselwerk zelfdragend blijft.
const cuts = [
  recess(pointedArch(1.02,.18,1.49,2.24),.135,.19,[-1.066,0],0),
  recess(pointedArch(.75,.18,1.43,2.075),.62,.19,[-.962,0],0),
  recess([[-.165,2.47],[.165,2.47],[.165,2.69],[-.165,2.69]],.06,2.47,[-1.066,0],0),
];
for (const side of [-1,1]) {
  const window = circle([0,1.64],.254,16);
  cuts.push(recess(window,.25,1.376,[0,side*1.014],-side*90));
}

const chapel = union([walls,roof,frontGable,rearGable,threshold]).subtract(union(cuts)).simplify(.001);
if (chapel.status()!=="NoError" || chapel.decompose().length!==1 || chapel.genus()!==0) {
  throw new Error("De kapel moet één gesloten volume vormen.");
}

const PRINT_SCALES = [1000,100];
const requestedScale = flag("--scale", undefined);
if (!Number.isFinite(scale) || scale<=0) throw new Error("Ongeldige printschaal.");

await writeLandmark({
  slug: SLUG, base: BASE, nodes: [["building:kapel",chapel]],
  catalog: {
    name: "Mariakapel bij Californië, Venlo",
    origin: ORIGIN, xAxis: AXIS, groundOffsetMetres: 0,
    groundSamplePoints: [[-2,0],[0,2],[0,-2],[1.5,1.3],[1.5,-1.3]],
    description: "Bakstenen Mariakapel uit 1898 aan de Venrayseweg, met diepe spitsboog, ronde zijvensters en het gevelplaatje A.C.G.P.",
    realWorld: {groundNapM:GROUND, eavesHeightM:EAVES, estimatedRidgeHeightM:RIDGE},
    sources: [
      "https://www.commissiemer.nl/docs/mer/p20/p2030/2030-044achtergrondrapport.pdf#page=166",
      "https://commons.wikimedia.org/wiki/File:Mariakapel_-_Horsterweg,_Grubbenvorst.jpg",
      "https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/overigbouwwerk/items/52314f29-db2c-54de-aae5-7f38888ce787",
      "https://www.openstreetmap.org/way/523055105",
      "https://www.ahn.nl/dataroom",
    ],
  },
});

if (requestedScale === undefined) {
  const dir = path.join(path.resolve(flag("--out",path.join(import.meta.dirname,"../models"))),SLUG);
  const largerScale = 100;
  const filename = SLUG+"-1-"+largerScale+".stl";
  const factor = scale/largerScale;
  const body = chapel.translate([0,0,-BASE]).scale([factor,factor,factor]);
  const {buffer} = toStl(body,"NederPrint "+SLUG+" 1:"+largerScale+" mm Z-up");
  await writeFile(path.join(dir,filename),buffer);
  const manifestPath = path.join(dir,SLUG+".json");
  const manifest = JSON.parse(await readFile(manifestPath,"utf8"));
  manifest.printFiles = PRINT_SCALES.map(target=>SLUG+"-1-"+target+".stl");
  await writeFile(manifestPath,JSON.stringify(manifest,null,2));
}
