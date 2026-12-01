// Breyvinkapel (Bellekapel/Kaupmankapel) aan de Neelestraat.
// De lokale X-as volgt de nok van de achtergevel naar de voorgevel (ZO).
import { Manifold, CrossSection, ccw, flag, hull, prism, rect, ring3,
  scale, toStl, union, writeLandmark } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const SLUG = "breyvinkapel-stramproy";
const ORIGIN = [178072,355473];
const AXIS = -35.04937331 * Math.PI / 180;
const GROUND = 31.376;
const BASE = -.50;
const CENTRE = .443;
const FRONT = 1.388;
const REAR = -1.068;
const EAVE = 33.48;
const RIDGE = 34.48;
const GABLE_TIP = 34.635;
const REAR_CAP = 34.86;
const z = nap => nap - GROUND;

// BAG/Kadaster en 3D BAG (CC BY 4.0). De geringe nok- en gootafwijking
// tussen de twee LoD-vlakken is vereffend. De bronfoto toont één doorlopende
// goot per zijde met een nagenoeg rechte nok tussen beide topgevels.
const WALLS = rect(REAR,CENTRE-1.06,FRONT,CENTRE+1.06);
const roofPitch = (RIDGE-EAVE)/1.104;
const ROOF = [[0,roofPitch,RIDGE-roofPitch*CENTRE],[0,-roofPitch,RIDGE+roofPitch*CENTRE]];

function loft(first, floor, last, ceiling) {
  return hull([...ring3(first,z(floor)), ...ring3(last,z(ceiling))]);
}

function roofed(outline, planes) {
  return planes.reduce((solid, [a,b,c]) => {
    const length = Math.hypot(a,b,1);
    return solid.trimByPlane([a / length,b / length,-1 / length],-z(c) / length);
  },prism(outline,BASE,z(RIDGE+.08)));
}

function facade(profile, thickness, front, direction, ceilingPitch = 0) {
  return Manifold.extrude(new CrossSection([ccw(profile.map(([v,nap]) => [v,z(nap)]))]),thickness)
    .transform([0,1,0,0,0,0,1,0,1,0,-ceilingPitch,0,0,0,0,1])
    .rotate([0,0,direction]).translate([front,CENTRE,0]);
}

function portal(width, sill, spring, tip, depth) {
  const half = width/2;
  const outline = [[-half,sill-.16],[half,sill-.16]];
  for (let i=0; i<=12; i++) {
    const t = i*Math.PI/12;
    const rise = (1-Math.abs(Math.cos(t)))**.68;
    outline.push([half*Math.cos(t),spring+(tip-spring)*rise]);
  }
  return facade(outline,depth,1.441,180,1.14).trimByPlane([0,0,1],z(sill));
}

// Hoog opgaande steenranden aan beide kappen. De horizontale schouders
// verbreden via een schuine onderkant zodat de gevel aan de kap blijft dragen.
const gable = [
  [-1.064,31.28],[1.064,31.28],[1.064,32.95],[1.18,33.20],[1.18,33.72],
  [.865,33.72],[.089,GABLE_TIP],[-.089,GABLE_TIP],[-.865,33.72],
  [-1.18,33.72],[-1.18,33.20],[-1.064,32.95],
];
const parts = [
  roofed(WALLS,ROOF),
  facade(gable,.424,1.428,180),
  facade(gable,.348,-1.11,0),
  prism(rect(REAR-.065,CENTRE-1.093,FRONT+.064,CENTRE+1.093),BASE,z(31.67)),
  prism(rect(1.09,CENTRE-.49,1.57,CENTRE+.49),BASE,z(31.545)),
];

// Een belastbare, brede topsteen geeft de kenmerkende tuit aan de akkerzijde.
const rearCapFoot = rect(-1.105,CENTRE-.295,-.555,CENTRE+.295);
const rearCapShoulder = rect(-1.105,CENTRE-.267,-.545,CENTRE+.267);
const rearCapTop = rect(-1.115,CENTRE-.263,-.568,CENTRE+.263);
parts.push(
  loft(rearCapFoot,34.205,rearCapShoulder,34.685),
  loft(rearCapShoulder,34.68,rearCapTop,REAR_CAP),
);

// De zichtbare tandlijst is op 1:1000 samengevat in twee afgeschuinde
// steenbanden. Elke band loopt ononderbroken tot aan beide topgevels.
const sideBand = (side, inner, outer) =>
  rect(REAR+.20,Math.min(CENTRE+side*inner,CENTRE+side*outer),FRONT-.20,
    Math.max(CENTRE+side*inner,CENTRE+side*outer));
for (const side of [-1,1]) {
  parts.push(
    loft(sideBand(side,1.015,1.045),33.14,sideBand(side,1.015,1.13),33.28),
    loft(sideBand(side,1.015,1.13),33.28,sideBand(side,1.015,1.09),33.35),
    loft(sideBand(side,1.01,1.055),33.30,sideBand(side,1.01,1.16),33.45),
    loft(sideBand(side,1.01,1.16),33.45,sideBand(side,1.01,1.055),33.54),
  );
}

// Dubbel profiel om de spitsboog en een diepere blinde deur. De schuine
// nisplafonds beschermen de bovenzijde tijdens een print zonder steun.
const cuts = [
  portal(1.19,31.56,32.94,33.77,.111),
  portal(.988,31.55,32.93,33.65,.230),
  portal(.807,31.54,32.91,33.52,.484),
];

const solid = union(parts).subtract(union(cuts)).simplify(.0015);
const components = solid.decompose();
if (solid.status() !== "NoError" || components.length !== 1 || solid.genus() !== 0) {
  throw new Error("De kapel moet één gesloten volume vormen.");
}
components.forEach(component => component.delete());

const STANDALONE_SCALES = [100,1000];
const requestedScale = flag("--scale",undefined);
if (!Number.isFinite(scale) || scale <= 0) throw new Error("Ongeldige printschaal");

await writeLandmark({
  slug: SLUG,
  base: BASE,
  nodes: [["building:kapel",solid]],
  catalog: {
    name: "Breyvinkapel",
    origin: ORIGIN,
    xAxis: [Math.cos(AXIS),Math.sin(AXIS)],
    groundOffsetMetres: 0,
    groundSamplePoints: [[1.63,.442],[-1.32,.44],[.15,-.83],[.16,1.76],[-1.08747,1.98555]],
    replacesBuildings: ["NL.IMBAG.Pand.0988100000296327"],
    description: "Wegkapel bij Stramproy-Hey met diepe spitsboog, doorlopende tandlijsten en twee verhoogde topgevels boven het shingledak.",
    realWorld: {
      groundNapM: GROUND,
      eaveNapM: EAVE,
      ridgeNapM: RIDGE,
      frontGableTipNapM: GABLE_TIP,
      rearGableCapNapM: REAR_CAP,
    },
    sources: [
      "https://www.kerkgebouwen-in-limburg.nl/kerken/stramproy-hey/breyvinkapel-stramproy-hey",
      "https://gemeenteraad.weert.nl/Organisatie/collegeadviescommissies/Monumentenbeleidsplan-Weert-2014-aangepast-op-17-april-2019.pdf#page=83",
      "https://home.solcon.nl/mndenharder/Grenslandpad/Grenslandpad68.htm",
      "https://api.pdok.nl/kadaster/bag/ogc/v2/collections/pand/items/0988100000296327",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0988100000296327",
      "https://service.pdok.nl/rws/actueel-hoogtebestand-nederland/wcs/v1_0",
    ],
  },
});

if (requestedScale === undefined) {
  const dir = path.join(path.resolve(flag("--out",path.join(import.meta.dirname,"../models"))),SLUG);
  const otherScale = STANDALONE_SCALES.find(target => target !== scale);
  const file = SLUG + "-1-" + otherScale + ".stl";
  const factor = scale / otherScale;
  const printSolid = solid.translate([0,0,-BASE]).scale([factor,factor,factor]);
  const {buffer} = toStl(printSolid,"NederPrint " + SLUG + " 1:" + otherScale + " mm Z-up");
  await writeFile(path.join(dir,file),buffer);
  const manifestPath = path.join(dir,SLUG + ".json");
  const manifest = JSON.parse(await readFile(manifestPath,"utf8"));
  manifest.printFiles = STANDALONE_SCALES.map(target => SLUG + "-1-" + target + ".stl");
  await writeFile(manifestPath,JSON.stringify(manifest,null,2));
}
