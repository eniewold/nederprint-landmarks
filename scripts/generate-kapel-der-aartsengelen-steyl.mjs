// Kapel der Aartsengelen in Steyl. X loopt van het koor naar de straat.
import { Manifold, CrossSection, ccw, flag, hull, prism, rect, ring3, scale, toStl, union, writeLandmark } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const SLUG = "kapel-der-aartsengelen-steyl";
const GROUND = 23.12;
const BASE = -.50;
const RIDGE = 27.72;
const SPIRE = 30.12;
const Y = -.62;
const ANGLE = 103.2 * Math.PI / 180;
const z = nap => nap - GROUND;

// BAG-grondslag, uitgedrukt in lokale meters. De achterwand heeft twee schuine hoeken.
const WALL = [[-3.17,-1.34],[-2.15,-2.36],[2.46,-2.38],[2.49,1.15],[-2.12,1.15],[-3.17,.18]];

function cap(plan, roof, floor) {
  function below(solid, a, b, c) {
    const length = Math.hypot(a,b,1);
    return solid.trimByPlane([a / length,b / length,-1 / length],-z(c) / length);
  }

  const pitch = .80;
  let solid = prism(plan,floor,z(roof + .10));
  for (const side of [-1,1]) {
    const slope = side * pitch;
    solid = below(solid,0,slope,roof - slope * Y);
  }

  // De goot loopt door langs de drie koorvlakken. Elk schild snijdt de nok op hetzelfde punt.
  const eave = roof - 1.405;
  for (const [i,j] of [[5,0],[0,1],[4,5]]) {
    const [x0,y0] = plan[i];
    const [x1,y1] = plan[j];
    const dx = x1 - x0;
    const dy = y1 - y0;
    const rise = (roof - eave) / (dx * (Y - y0) - dy * (-2.12 - x0));
    const a = -dy * rise;
    const b = dx * rise;
    solid = below(solid,a,b,eave - a * x0 - b * y0);
  }
  return solid;
}

function expand(ring, delta) {
  return ring.map(([x,y]) => [x * (1 + delta / 2.8),Y + (y - Y) * (1 + delta / 1.8)]);
}

function chamfer(lower, upper, a, b) {
  return hull([...ring3(lower,z(a)),...ring3(upper,z(b))]);
}

function front(profile, start, end) {
  return Manifold.extrude(new CrossSection([ccw(profile.map(([y,nap]) => [y,z(nap)]))]),end-start)
    .transform([0,1,0,0,0,0,1,0,1,0,0,0,start,0,0,1]);
}

// De achterwand van elke nis helt mee naar de bovenzijde. De spitsboog sluit draagbaar.
function niche(width, sill, spring, tip, depth, angle, x, y) {
  const half = width / 2;
  const outline = [[-half,z(sill)],[half,z(sill)]];
  for (let i=0;i<=12;i++) {
    const t = Math.PI*i/12;
    outline.push([half*Math.cos(t),z(spring+(tip-spring)*(1-Math.abs(Math.cos(t)))**.68)]);
  }
  const cutter = Manifold.extrude(new CrossSection([ccw(outline)]),depth+.041)
    .transform([0,1,0,0,0,0,1,0,1,0,1.94,0,-depth,0,-1.94*depth,1])
    .trimByPlane([0,0,1],z(sill+.01))
    .rotate([0,0,angle]).translate([x,y,0]);
  return cutter;
}

const parts = [
  cap(WALL,RIDGE,BASE),
  prism(expand(WALL,.12),BASE,z(23.61)),
  chamfer(expand(WALL,.12),expand(WALL,0),23.60,23.77),
  chamfer(expand(WALL,-.04),expand(WALL,.131),26.01,26.354),
  cap(expand(WALL,.13),RIDGE + .10,z(26.352)),
  front([[-2.42,GROUND+BASE],[1.18,GROUND+BASE],[1.18,26.52],[.93,26.52],[Y,27.91],[-2.17,26.52],[-2.42,26.52]],2.34,2.60),
];

const cuts = [niche(1.40,23.15,25.15,26.13,.37,0,2.61,Y)];
for (const side of [-1,1]) {
  const outer = side < 0 ? -2.37 : 1.14;
  for (const x of [-.95,1.13]) {
    cuts.push(niche(.67,24.78,25.45,25.94,.18,90*side,x,outer));
  }
  const rib = rect(-2.01,side < 0 ? -2.41:1.04,2.43,side < 0 ? -2.27:1.18);
  parts.push(chamfer(rect(-2.01,side < 0 ? -2.35:1.04,2.43,side < 0 ? -2.27:1.13),rib,24.49,24.67));
  const pier = rect(2.16,outer-.20,2.67,outer+.15);
  parts.push(prism(pier,BASE,z(24.47)));
  parts.push(chamfer(pier,rect(2.19,outer-.16,2.60,outer+.11),24.46,24.62));
}

const turretX = .07;
const turretY = -.71;
const square = r => rect(turretX-r,turretY-r,turretX+r,turretY+r);
parts.push(
  prism(square(.425),z(27.12),z(28.83)),
  chamfer(square(.414),square(.51),28.63,28.82),
  chamfer(square(.506),square(.235),28.81,SPIRE),
);
for (let side=0;side<4;side++) {
  for (const height of [28.02,28.25,28.48]) {
    const slot = hull([...ring3(rect(.35,-.28,.47,.28),z(height-.07)),...ring3(rect(.442,-.28,.47,.28),z(height+.095))]);
    cuts.push(slot.rotate([0,0,90*side]).translate([turretX,turretY,0]));
  }
}

const solid = union(parts).subtract(union(cuts)).simplify(.001);
const components = solid.decompose();
if (solid.status() !== "NoError" || components.length !== 1 || solid.genus() !== 0) {
  throw new Error("De kapel moet één gesloten volume vormen.");
}
components.forEach(component => component.delete());

const requestedScale = flag("--scale",undefined);
if (!Number.isFinite(scale) || scale <= 0) throw new Error("Ongeldige printschaal");

await writeLandmark({
  slug: SLUG,
  base: BASE,
  nodes: [["building:kapel",solid]],
  catalog: {
    name: "Kapel der Aartsengelen Steyl",
    origin: [206253,371346],
    xAxis: [Math.cos(ANGLE),Math.sin(ANGLE)],
    groundOffsetMetres: 0,
    groundSamplePoints: [[3.2,.6],[-3.5,-1.9],[.7,1.6],[-.9,1.65]],
    replacesBuildings: ["NL.IMBAG.Pand.0983100000062237"],
    description: "Neogotische wegkapel van Alfred Russel uit 1898 met vierkante dakruiter, spitsboogportaal en afgeschuinde koorsluiting.",
    realWorld: { groundNapM: GROUND, eaveNapM: 26.35, ridgeNapM: RIDGE, turretTopNapM: SPIRE },
    sources: [
      "https://www.kerkgebouwen-in-limburg.nl/kerken/steijl/kapel-der-aartsengelen",
      "https://www.kruisenenkapellenlimburg.nl/files/3898/k%26k-nummer%2B44.pdf#page=8",
      "https://kbosteyl.nl/wp-content/uploads/2023/09/2023-0926-Nieuwsbrief-KBO-Steyl-.pdf#page=3",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0983100000062237",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
    ],
  },
});

if (requestedScale === undefined) {
  const dir = path.join(path.resolve(flag("--out",path.join(import.meta.dirname,"../models"))),SLUG);
  const otherScale = 100;
  const file = SLUG + "-1-" + otherScale + ".stl";
  const printSolid = solid.translate([0,0,-BASE]).scale([10,10,10]);
  const { buffer } = toStl(printSolid,"NederPrint " + SLUG + " 1:100 mm Z-up");
  await writeFile(path.join(dir,file),buffer);
  const manifestPath = path.join(dir,SLUG + ".json");
  const manifest = JSON.parse(await readFile(manifestPath,"utf8"));
  manifest.printFiles = [file,SLUG + "-1-1000.stl"];
  await writeFile(manifestPath,JSON.stringify(manifest,null,2));
}
