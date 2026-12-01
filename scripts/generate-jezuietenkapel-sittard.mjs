// Jezuïetenkapel aan het Ursulinenhof in Sittard.
// De X-as loopt van het driezijdig gesloten koor naar de voorgevel.

import { Manifold, CrossSection, ccw, flag, hull, prism, rect, ring3, scale, toStl, union, writeLandmark } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const SLUG = "jezuietenkapel-sittard";
const ORIGIN = [188957, 334633];
const BASE = -.50;
const GROUND = 44.06;
const EAVE = 47.05;
const RIDGE = 49.15;
const FINIAL = 49.98;
const CENTRE = .035;
const FRONT = 1.582;
const z = nap => nap - GROUND;

// BAG-grondslag, CC BY 4.0. AHN en buitenfoto's bepalen de hoogten.
const WALLS = [[-.743,1.732],[-1.743,.035],[-.743,-1.662],[FRONT,-1.862],[FRONT,1.932]];
const RIDGE_END = [-.09,CENTRE,RIDGE];

function expanded(points, factor) {
  return points.map(([x,y]) => [x * factor,CENTRE + (y - CENTRE) * factor]);
}

function loft(first, z0, last, z1) {
  return hull([...ring3(first,z(z0)),...ring3(last,z(z1))]);
}

function planeAtEave(a, b) {
  const dx = b[0] - a[0], dy = b[1] - a[1];
  const distance = dx * (RIDGE_END[1] - a[1]) - dy * (RIDGE_END[0] - a[0]);
  const rise = (RIDGE - EAVE) / distance;
  return [-dy * rise, dx * rise, EAVE + rise * (dy * a[0] - dx * a[1])];
}

function roofed(plan, planes) {
  return planes.reduce((solid, [a,b,c]) => {
    const length = Math.hypot(a,b,1);
    return solid.trimByPlane([a / length,b / length,-1 / length],-z(c) / length);
  }, prism(plan,BASE,z(RIDGE + .08)));
}

function frontProfile(profile, from, to) {
  const yz = profile.map(([y,nap]) => [y,z(nap)]);
  return Manifold.extrude(new CrossSection([ccw(yz)]), to - from)
    .transform([0,1,0,0,0,0,1,0,1,0,0,0,from,0,0,1]);
}

function arch(width, floor, spring, tip) {
  const half = width / 2;
  const outline = [[-half,z(floor)],[half,z(floor)]];
  for (let i = 0; i <= 16; i++) {
    const t = i * Math.PI / 16;
    const rise = (1 - Math.abs(Math.cos(t))) ** .60;
    outline.push([half * Math.cos(t),z(spring + (tip - spring) * rise)]);
  }
  return outline;
}

function portal(width, floor, spring, tip, depth) {
  const overlap = .035;
  const incline = 1.94;
  return Manifold.extrude(new CrossSection([ccw(arch(width,floor,spring,tip))]),depth + overlap)
    .transform([0,1,0,0,0,0,1,0,1,0,-incline,0,-overlap,0,incline * overlap,1])
    .trimByPlane([0,0,1],z(floor + .013))
    .rotate([0,0,180]).translate([1.745,CENTRE,0]);
}

const sidePitch = (RIDGE - EAVE) / (1.932 - CENTRE);
const ROOF = [
  [0,-sidePitch,RIDGE + sidePitch * CENTRE],
  [0,sidePitch,RIDGE - sidePitch * CENTRE],
  planeAtEave(WALLS[0],WALLS[1]),
  planeAtEave(WALLS[1],WALLS[2]),
];

const FRONT_GABLE = [
  [-1.895,GROUND + BASE],[1.965,GROUND + BASE],[1.965,47.41],[1.675,47.46],
  [1.315,47.91],[.257,49.58],[-.187,49.58],[-1.245,47.91],[-1.605,47.46],[-1.895,47.41],
];
// De ronde steen begint met een smalle voet. Het uiteinde houdt op
// 1:1000 minstens 0,44 mm breedte voor de laatste filamentbaan.
const FINIAL_HALF = [
  [.190,49.45],[.190,49.51],[.220,49.56],[.260,49.62],[.290,49.68],[.307,49.73],
  [.310,49.77],[.301,49.82],[.280,49.87],[.253,49.925],[.221,FINIAL],
];
const FINIAL_PROFILE = [
  ...FINIAL_HALF.map(([radius,height]) => [CENTRE + radius,height]),
  ...FINIAL_HALF.toReversed().map(([radius,height]) => [CENTRE - radius,height]),
];

const parts = [
  roofed(WALLS,ROOF),
  loft(expanded(WALLS,.97),46.75,expanded(WALLS,1.05),47.08),
  frontProfile(FRONT_GABLE,FRONT - .35,1.745),
  frontProfile(FINIAL_PROFILE,1.282,1.742),
  prism(rect(1.40,-1.08,1.96,1.15),BASE,z(44.16)),
];

// Elke gemetselde hoekbeer loopt terug onder een schuine deksteen.
function buttress(side) {
  const y = CENTRE + side * 1.64;
  const ring = (outside,width) => rect(1.345,y - width / 2,outside,y + width / 2);
  return [
    prism(ring(1.965,.55),BASE,z(46.42)),
    loft(ring(1.965,.55),46.42,ring(1.835,.46),46.72),
    prism(ring(1.835,.46),z(46.72),z(47.29)),
    loft(ring(1.835,.46),47.24,ring(1.955,.65),47.46),
  ];
}
parts.push(...buttress(-1),...buttress(1));

const recesses = [
  portal(2.53,44.20,46.67,48.27,.15),
  portal(2.04,44.19,46.57,48.11,.26),
  portal(1.62,44.17,46.55,47.89,.44),
];

const solid = union(parts).subtract(union(recesses)).simplify(.001);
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
    name: "Jezuïetenkapel",
    origin: ORIGIN,
    xAxis: [1,0],
    groundOffsetMetres: 0,
    groundSamplePoints: [[2.75,.25],[0,-2.75],[-2.25,1.75],[.5,2.75]],
    replacesBuildings: ["NL.IMBAG.Pand.1883100000012716"],
    description: "Neogotische Jezuïetenkapel bij de Ursulinentuin met drie spitsboogprofielen, gemetselde hoekberen, een verhoogde topgevel met ronde bekroning en een driezijdig gesloten koor.",
    realWorld: {
      groundNapM: GROUND,
      eaveNapM: EAVE,
      ridgeNapM: RIDGE,
      gableCopingNapM: 49.58,
      finialTopNapM: FINIAL,
    },
    sources: [
      "https://www.kerkgebouwen-in-limburg.nl/kerken/sittard/jezuietenkapel",
      "https://stichtingjacobkritzraedt.nl/download/SJK-fresco-Jezuietenkapel.pdf",
      "https://veldkruus.nl/kruisVdMnd.php?dtm=2018-05-01",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
    ],
  },
});

if (requestedScale === undefined) {
  const dir = path.join(path.resolve(flag("--out",path.join(import.meta.dirname,"../models"))),SLUG);
  const otherScale = STANDALONE_SCALES.find(target => target !== scale);
  const file = SLUG + "-1-" + otherScale + ".stl";
  const factor = scale / otherScale;
  const printSolid = solid.translate([0,0,-BASE]).scale([factor,factor,factor]);
  const { buffer } = toStl(printSolid,"NederPrint " + SLUG + " 1:" + otherScale + " mm Z-up");
  await writeFile(path.join(dir,file),buffer);
  const manifestPath = path.join(dir,SLUG + ".json");
  const manifest = JSON.parse(await readFile(manifestPath,"utf8"));
  manifest.printFiles = STANDALONE_SCALES.map(target => SLUG + "-1-" + target + ".stl");
  await writeFile(manifestPath,JSON.stringify(manifest,null,2));
}
