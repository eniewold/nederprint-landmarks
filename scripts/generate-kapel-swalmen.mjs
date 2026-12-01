// Oberskapel in Boukoul, rijksmonument 34977, gebouwd in 1852.
// +X loopt vanaf de ingang aan Beneden Boukoul naar de rechte achterwand.
import { Manifold, CrossSection, ccw, circle, flag, hull, prism, rect, scale, toStl, union, writeLandmark } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const SLUG = "kapel-swalmen";
const ORIGIN = [200973, 358649];
const ROTATION = -94.78 * Math.PI / 180;
const AXIS = [Math.cos(ROTATION), Math.sin(ROTATION)];
const GROUND = 25.2679;
const BASE = -.50;
const z = nap => nap - GROUND;

// BAG (CC BY 4.0), contour RD getransformeerd naar de gebouwassen.
const BAG = [[1.527, -1.437], [1.553, 1.439], [-2.051, 1.447], [-2.067, 1.549],
  [-2.466, 1.573], [-2.469, 1.179], [-2.379, 1.259], [-2.392, -1.19],
  [-2.533, -1.188], [-2.521, -1.582], [-2.131, -1.577], [-2.131, -1.455]];

const perimeter = new CrossSection([ccw(BAG)]);
const basePrism = Manifold.extrude(perimeter, z(29.3) - BASE).translate([0, 0, BASE]);
const DAKVLAKKEN = [[-.009, .871, 28.655], [-.021, -.857, 28.470]];

function roofed(solid, planes) {
  return planes.reduce((part, [a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return part.trimByPlane([a/n,b/n,-1/n], -z(c)/n);
  }, solid);
}

function facade(profile, x0, x1) {
  return Manifold.extrude(new CrossSection([ccw(profile)]), x1-x0)
    .transform([0,1,0,0, 0,0,1,0, 1,0,0,0, x0,0,0,1]);
}

function gable(profile, x0, x1) {
  const panel = [[profile[0][0], BASE],
    ...profile.map(([u, nap]) => [u, z(nap)]), [profile.at(-1)[0], BASE]];
  return facade(panel, x0, x1);
}

function cornice(y, side, height) {
  const foot = rect(-2.127, Math.min(y - side*.15,y), 1.421, Math.max(y - side*.15,y));
  const top = rect(-2.127, Math.min(y - side*.15,y + side*.10), 1.421, Math.max(y - side*.15,y + side*.10));
  const at = (points, h) => points.map(([x,v]) => [x,v,z(h)]);
  return hull([...at(foot,height-.24),...at(top,height),...at(top,height+.035)]);
}

const parts = [
  roofed(basePrism, DAKVLAKKEN),
  cornice(-1.438, -1, 27.437),
  cornice(1.439, 1, 27.218),
  // Vlechtingen en gemetselde schouders aan beide uiteinden van het pannendak.
  gable([[-1.59,27.46],[-1.24,27.46],[-.288,28.66],[-.288,28.98],
    [.252,28.98],[.252,28.64],[1.23,27.44],[1.57,27.44]], -2.469, -2.045),
  gable([[-1.45,27.43],[-1.21,27.43],[-.273,28.64],[-.273,28.87],
    [.247,28.87],[.247,28.62],[1.22,27.32],[1.446,27.32]], 1.127, 1.551),
  prism(rect(-2.627,-.60,-2.323,.62), BASE, z(25.382)),
];

// Ondiepe uitsparingen houden hetzelfde gevelbeeld op een schaalprint.
// De binnenrand van elke snede loopt af zodat de bovenkant zichzelf draagt.
function recess(profile, depth, floor, x, y, angle) {
  const overlap = .041, slope = 2.0;
  return Manifold.extrude(new CrossSection([ccw(profile)]),depth+overlap)
    .transform([0,1,0,0, 0,0,1,0, 1,0,-slope,0, -overlap,0,slope*overlap,1])
    .trimByPlane([0,0,1],z(floor))
    .rotate([0,0,angle])
    .translate([x,y,0]);
}

function segment(width, floor, spring, tip) {
  const r = width/2;
  const profile = [[-r,z(floor)],[r,z(floor)]];
  for(let i=0;i<=12;i++) {
    const t = i*Math.PI/12;
    profile.push([r*Math.cos(t),z(spring+(tip-spring)*Math.sin(t))]);
  }
  return profile;
}

function oculus(x,y,angle,width,center,depth) {
  const r=width/2;
  const profile=circle([0,0],r,16).map(([v,h])=>[v,z(center+h)]);
  return recess(profile,depth,center-r+.009,x,y,angle);
}

const cuts = [
  recess(segment(.91,25.39,27.10,27.23),.57,25.404,-2.478,-.015,0),
  recess([[0,z(27.54)],[.245,z(27.77)],[0,z(28.00)],[-.245,z(27.77)]],
    .095,27.545,-2.478,.036,0),
  oculus(-.048,-1.455,90,.52,26.87,.22),
  oculus(-.128,1.460,-90,.52,26.80,.17),
];

const solid = union(parts).subtract(union(cuts)).simplify(.001);
if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
  throw new Error("De Oberskapel moet één gesloten volume vormen.");
}
const PRINT_SCALES = [100, 1000];
const requestedScale = flag("--scale", undefined);
if (!Number.isFinite(scale) || scale <= 0) throw new Error("Ongeldige printschaal");

await writeLandmark({
  slug: SLUG, base: BASE, nodes: [["building:kapel", solid]],
  catalog: {
    name: "Oberskapel, Boukoul",
    origin: ORIGIN, xAxis: AXIS, groundOffsetMetres: 0,
    groundSamplePoints: [[-3.2595,-.0217],[3.2595,.0217],[.0616,2.263],[.9349,-2.1797],[-2.8863,1.5148]],
    replacesBuildings: ["NL.IMBAG.Pand.0957100000302123"],
    description: "Wegkapel uit 1852 met rechtgesloten koor, pannenzadeldak tussen twee verhoogde tuitgevels, voorlisenen, segmentboogtoegang en ronde zijvensters.",
    realWorld: {groundNapM: GROUND, ridgeNapM: 28.58, frontGableNapM: 28.98, rearGableNapM: 28.87},
    sources: [
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/34977",
      "https://www.kerkgebouwen-in-limburg.nl/kerken/boukoul/oberskapel-boukoul",
      "https://commons.wikimedia.org/wiki/File:Wegkapel_-_Boekoel_-_20036914_-_RCE.jpg",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0957100000302123",
      "https://service.pdok.nl/rws/actueel-hoogtebestand-nederland/wcs/v1_0",
      "https://api.pdok.nl/kadaster/bag/ogc/v2/collections/pand/items",
    ],
  },
});

if (requestedScale === undefined) {
  const dir = path.join(path.resolve(flag("--out", path.join(import.meta.dirname, "../models"))), SLUG);
  const otherScale = PRINT_SCALES.find(target => target !== scale);
  const filename = SLUG + "-1-" + otherScale + ".stl";
  const factor = scale / otherScale;
  const body = solid.translate([0, 0, -BASE]).scale([factor, factor, factor]);
  const {buffer} = toStl(body, "NederPrint " + SLUG + " 1:" + otherScale + " mm Z-up");
  await writeFile(path.join(dir, filename), buffer);
  const manifestPath = path.join(dir, SLUG + ".json");
  const manifest = JSON.parse(await readFile(manifestPath, "utf8"));
  manifest.printFiles = PRINT_SCALES.map(target => SLUG + "-1-" + target + ".stl");
  await writeFile(manifestPath, JSON.stringify(manifest, null, 2));
}
