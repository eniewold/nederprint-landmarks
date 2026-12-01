// Mariakapel aan de Donkstraat, Swolgen, gebouwd in 1834.
// De lokale +X-as volgt de nok van de oostelijke ingang naar de westgevel.
import { Manifold, CrossSection, ccw, flag, hull, prism, rect, scale, toStl, union, writeLandmark } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const SLUG = "mariakapel-swolgen";
const ORIGIN = [205475.22, 389772.64];
const ROTATION = 179.1443 * Math.PI / 180;
const AXIS = [Math.cos(ROTATION), Math.sin(ROTATION)];
const GROUND = 18.3126;
const BASE = -.50;
const z = nap => nap - GROUND;

// BAG (CC BY 4.0), contour RD getransformeerd naar de gebouwassen.
const BAG = [[1.243,1.024],[-1.234,1.024],[-1.234,-1.030],[1.244,-1.030]];
const PANNENDAK = [[.04474,-.98212,21.35344],[.03089,.83943,21.26137]];

function roofed(outline, planes) {
  return planes.reduce((part,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return part.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  }, prism(outline,BASE,z(22)));
}

function facade(profile, x0, x1) {
  return Manifold.extrude(new CrossSection([ccw(profile)]),x1-x0)
    .transform([0,1,0,0, 0,0,1,0, 1,0,0,0, x0,0,0,1]);
}

function gable(profile,x0,x1) {
  let cap = [[profile[0][0],BASE],
    ...profile.map(([v,nap]) => [v,z(nap)]), [profile.at(-1)[0],BASE]];
  return facade(cap,x0,x1);
}

function eave(v,side) {
  const edges=[];
  for(const x of [-.97,.94]) {
    const roof = Math.min(...PANNENDAK.map(([a,b,c])=>a*x+b*v+c));
    edges.push([x,v-side*.11,z(roof-.30)], [x,v-side*.11,z(roof+.033)],
      [x,v+side*.105,z(roof-.027)], [x,v+side*.065,z(roof-.071)]);
  }
  return hull(edges);
}

function neck(x,v,low,top) {
  const footing = rect(x-.255,v-.242,x+.255,v+.242);
  const end = rect(x-.324,v-.314,x+.324,v+.314);
  const points = (outline,height) => outline.map(([u,w]) => [u,w,z(height)]);
  return hull([...points(footing,low),...points(end,top-.24),...points(end,top)]);
}

const parts = [
  roofed(BAG,PANNENDAK),
  eave(-1.027,-1),
  eave(1.021,1),
  gable([[-1.026,20.44],[-.87,20.50],[.045,21.40],[1.021,20.42]],-1.248,-.963),
  gable([[-1.026,20.54],[-.87,20.60],[.060,21.48],[1.021,20.53]],.985,1.253),
  neck(-.985,.052,20.72,21.68),
  neck(.994,.060,20.71,21.66),
  prism(rect(-1.332,-.49,-1.218,.55),BASE,z(18.430)),
];

// Het buitensilhouet van de korfboog blijft behouden. Achter de opening
// loopt de bovenkant schuin af zodat de nis zonder steun kan worden geprint.
function basketArch(width,floor,spring,apex) {
  const r=width/2;
  const points=[[-r,z(floor)],[r,z(floor)]];
  for(let i=0;i<=16;i++) {
    const angle=i*Math.PI/16;
    points.push([r*Math.cos(angle),z(spring+(apex-spring)*Math.sin(angle))]);
  }
  return points;
}

function recess(profile,depth,floor,x,y) {
  const overlap=.036, slope=1.99;
  return Manifold.extrude(new CrossSection([ccw(profile)]),depth+overlap)
    .transform([0,1,0,0, 0,0,1,0, 1,0,-slope,0, -overlap,0,slope*overlap,1])
    .trimByPlane([0,0,1],z(floor))
    .translate([x,y,0]);
}
const cuts = [
  recess(basketArch(1.09,18.43,19.92,20.18),.16,18.439,-1.253,.034),
  recess(basketArch(.91,18.431,19.89,20.105),.62,18.440,-1.159,.034),
];

const solid = union(parts).subtract(union(cuts)).simplify(.001);
if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
  throw new Error("De kapel moet één gesloten volume vormen.");
}
const PRINT_SCALES = [100, 1000];
const requestedScale = flag("--scale", undefined);
if (!Number.isFinite(scale) || scale <= 0) throw new Error("Ongeldige printschaal");

await writeLandmark({
  slug: SLUG, base: BASE, nodes: [["building:kapel", solid]],
  catalog: {
    name: "Mariakapel Donkstraat, Swolgen",
    origin: ORIGIN, xAxis: AXIS, groundOffsetMetres: 0,
    groundSamplePoints: [[-3.0131,-1.1551],[.009,-2.6102],[.9342,2.4042],[2.9489,1.4342],[-2.0655,2.3594]],
    replacesBuildings: ["NL.IMBAG.Pand.1507100000240222"],
    description: "Open bakstenen Mariakapel uit 1834 aan de Donkstraat met verdiept korfboogportaal en pannenzadeldak tussen twee verhoogde tuitgevels.",
    realWorld: {groundNapM: GROUND, ridgeNapM: 21.30, frontGableNapM: 21.68, rearGableNapM: 21.66},
    sources: [
      "https://www.kerkgebouwen-in-limburg.nl/kerken/swolgen/mariakapel-swolgen",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1507100000240222",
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
