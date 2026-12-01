// Sint-Annakapel aan het Sint-Annapad in Thorn.
// De lokale X-as loopt van het zuidelijke rondboogportaal naar de driezijdige sluiting.
import { Manifold, CrossSection, ccw, flag, hull, prism, rect, scale, toStl, union, writeLandmark } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const SLUG = "sint-annakapel-thorn";
const ORIGIN = [186750.05, 353254.25];
const ROTATION = 84.95 * Math.PI / 180;
const AXIS = [Math.cos(ROTATION), Math.sin(ROTATION)];
const GROUND = 30.40;
const BASE = -.44;
const z = nap => nap - GROUND;

// BAG-punten in de assen van de kapel, met de gemetselde hoeken van het koor.
const WALL = [[-1.673,-1.634],[1.17,-1.535],[2.04,-.58],[2.027,.60],[1.16,1.445],[-1.673,1.580]];
const ROOF = [[-1.674,-1.745],[1.24,-1.625],[2.135,-.65],[2.121,.67],[1.24,1.565],[-1.674,1.700]];
const ROOF_PLANES = [
  [-.030,.85,34.87],
  [-.030,-.85,34.72],
  [-.94,0,35.63],
];

function trimRoof(part) {
  return ROOF_PLANES.reduce((solid,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },part);
}

function portal(width, floor, spring, tip, depth) {
  const r = width / 2;
  const outline = [[-r,z(floor)],[r,z(floor)]];
  for (let i=0; i<=16; i++) {
    const angle = i * Math.PI / 16;
    outline.push([r*Math.cos(angle),z(spring+(tip-spring)*Math.sin(angle))]);
  }
  const clearance=.02, bevel=1.5;
  return Manifold.extrude(new CrossSection([ccw(outline)]),depth+clearance)
    .transform([0,1,0,0, 0,0,1,0, 1,0,-bevel,0, -clearance,0,clearance*bevel,1])
    .trimByPlane([0,0,1],z(floor))
    .translate([-1.674,-.018,0]);
}

const foot = prism(WALL,BASE,z(35.2));
const cornerBands = [
  rect(-1.669,-1.642,-1.430,-1.488),
  rect(-1.669,1.448,-1.419,1.593),
  [[1.14,-1.54],[1.22,-1.661],[1.43,-1.541],[1.36,-1.399]],
  [[1.11,1.42],[1.18,1.575],[1.44,1.456],[1.33,1.315]],
  [[1.91,-.80],[2.07,-.848],[2.16,-.554],[1.99,-.507]],
  [[1.91,.488],[2.135,.49],[2.07,.715],[1.898,.674]],
].map(outline => prism(outline,BASE,z(35.2)));

// De kap is bovenaan één gesloten dakvlak per zijde. De schuine onderkant
// sluit de kleine overstek direct aan op de bovenrand van de gevel.
const bevel = hull([
  ...ROOF.map(([u,v]) => [u*.86,v*.86,z(32.76)]),
  ...ROOF.map(([u,v]) => [u,v,z(33.16)]),
  ...ROOF.map(([u,v]) => [u,v,z(35.2)]),
]);
const eave = trimRoof(bevel);
const body = union([trimRoof(union([foot,...cornerBands])),eave])
  .subtract(portal(1.43,30.54,32.31,32.72,.34))
  .simplify(.001);
if (body.status() !== "NoError" || body.decompose().length !== 1 || body.genus() !== 0) {
  throw new Error("De kapel moet één gesloten volume vormen.");
}

const PRINT_SCALES = [100,1000];
const requestedScale = flag("--scale",undefined);
if (!Number.isFinite(scale) || scale <= 0) throw new Error("Ongeldige printschaal");

await writeLandmark({
  slug: SLUG, base: BASE, nodes: [["building:kapel",body]],
  catalog: {
    name: "Sint-Annakapel Thorn",
    origin: ORIGIN, xAxis: AXIS, groundOffsetMetres: 0,
    groundSamplePoints: [[-2.25,-1.05],[-2.23,.90],[-.65,-2.14],[-.56,2.14],[.52,-2.12],[.59,2.11],[2.57,-.61],[2.57,.69]],
    replacesBuildings: ["NL.IMBAG.Pand.1641100001092478"],
    description: "Witgeschilderde zeventiende-eeuwse kapel met rondboogportaal en driezijdige koorsluiting aan het Sint-Annapad.",
    realWorld: {groundNapM: GROUND, modelRidgeNapM: 34.85, style: "zadeldak met drie schildvlakken bij het koor"},
    sources: [
      "https://www.kerkgebouwen-in-limburg.nl/kerken/thorn/annakapel-thorn",
      "https://zoek.officielebekendmakingen.nl/gmb-2026-502651.html",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1641100001092478",
      "https://service.pdok.nl/rws/actueel-hoogtebestand-nederland/wcs/v1_0",
      "https://api.pdok.nl/kadaster/bag/ogc/v2/collections/pand/items",
    ],
  },
});

if (requestedScale === undefined) {
  const dir = path.join(path.resolve(flag("--out",path.join(import.meta.dirname,"../models"))),SLUG);
  const otherScale = PRINT_SCALES.find(target => target !== scale);
  const filename = SLUG + "-1-" + otherScale + ".stl";
  const factor = scale / otherScale;
  const solid = body.translate([0,0,-BASE]).scale([factor,factor,factor]);
  const {buffer} = toStl(solid,"NederPrint " + SLUG + " 1:" + otherScale + " mm Z-up");
  await writeFile(path.join(dir,filename),buffer);
  const manifestPath = path.join(dir,SLUG + ".json");
  const manifest = JSON.parse(await readFile(manifestPath,"utf8"));
  manifest.printFiles = PRINT_SCALES.map(target => SLUG + "-1-" + target + ".stl");
  await writeFile(manifestPath,JSON.stringify(manifest,null,2));
}
