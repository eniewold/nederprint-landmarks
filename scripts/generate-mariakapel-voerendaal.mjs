// Mariakapel uit 1919 aan de Oude Schoolstraat in Ubachsberg.
// Lokale +X loopt vanaf het straatportaal aan de oostkant naar de tuinmuur.
import {
  Manifold, CrossSection, ccw, flag, hull, prism, ring3,
  scale, toStl, union, writeLandmark,
} from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const SLUG = "mariakapel-voerendaal";
const ORIGIN = [194198.584282,318526.660574];
const YAW = 168.8476*Math.PI/180;
const AXIS = [Math.cos(YAW),Math.sin(YAW)];
const GROUND = 182.5782;
const BASE = -.50;
const GROUND_SAMPLES = [[-1.65,0],[-1.85,.61],[-1.85,-.61]];
const EAVES = [184.65,184.54];
const RIDGE = 185.84;
const GABLE_TOP = 186.00;
const z = nap => nap-GROUND;

// Kadaster/PDOK BAG 0986100000495178 (CC0), 2,424 × 2,324 m.
// De massieve gevels zijn vóór de beren smaller dan de volle BAG-omtrek.
const WALL_PLAN = [
  [-1.165,-1.055],[-.92,-1.135],[.82,-1.150],[1.212,-1.162],
  [1.212,1.162],[.82,1.150],[-.92,1.135],[-1.165,1.055],
];

function lengthwisePrism(profile, from, to) {
  return Manifold.extrude(new CrossSection([ccw(profile)]),to-from)
    .transform([0,1,0,0, 0,0,1,0, 1,0,0,0, from,0,0,1]);
}

const walls = prism(WALL_PLAN, BASE,z(184.43));
const zincRoof = lengthwisePrism([
  [-1.0,z(184.18)], [-1.175,z(EAVES[0])],
  [-.11,z(RIDGE)], [.10,z(RIDGE)],
  [1.173,z(EAVES[1])],[1.0,z(184.18)],
],-1.095,1.209);

function masonryGable(from, to, top, shoulder, footingWidth) {
  return lengthwisePrism([
    [-footingWidth,BASE],[footingWidth,BASE],
    [footingWidth,z(shoulder-.19)],[1.17,z(shoulder)],
    [.92,z(shoulder)], [.237,z(top-.012)],[.237,z(top)],
    [-.237,z(top)],[-.237,z(top-.012)],[-.92,z(shoulder)],
    [-1.17,z(shoulder)],[-footingWidth,z(shoulder-.19)],
  ],from,to);
}

// De twee gemetselde koppen lopen boven de zinken vlakken door.
const front = masonryGable(-1.166,-.764,GABLE_TOP,184.94,1.047);
const back = masonryGable(.864,1.212,185.98,184.78,1.151);

function cornerButtress(side) {
  const shape = [
    [-1.239,.754],[-1.186,1.019],[-.975,1.186],
    [-.702,1.132],[-.640,.891],[-.902,.731],
  ];
  const plan = shape.map(([u,v])=>[u,side*v]);
  const inset = (xy, factor) => xy.map(([u,v])=>[-.950+(u+.950)*factor,side*.934+(v-side*.934)*factor]);
  const masonry = hull([
    ...ring3(plan,BASE),
    ...ring3(inset(plan,.84),z(184.42)),
  ]);
  const cap = hull([
    ...ring3(inset(plan,.81),z(184.37)),
    ...ring3(inset(plan,1.02),z(184.55)),
    ...ring3(inset(plan,.96),z(184.60)),
  ]);
  return [masonry,cap];
}

// De ronde doorgang volgt de foto. De boog loopt bij de blind uitgevoerde
// verdieping naar binnen af, met een ondiepe, vrijwel vlakke deurdrempel.
const halfOpening = .503;
const spring = z(184.51);
const crown = z(185.012);
const frontClearance = .070;
const nicheDepth = .690;
const arch = [[-halfOpening,BASE-1],[halfOpening,BASE-1]];
for (let i=0;i<=16;i+=1) {
  const angle = Math.PI*i/16;
  arch.push([halfOpening*Math.cos(angle),spring+(crown-spring)*Math.sin(angle)]);
}
const slope = 1.61;
const door = Manifold.extrude(new CrossSection([ccw(arch)]),nicheDepth+frontClearance)
  .transform([0,1,0,0, 0,0,1,0, 1,0,-slope,0, -1.166-frontClearance,0,slope*frontClearance,1])
  .trimByPlane([0,0,1],.082);
const chapel = union([walls,zincRoof,front,back,...cornerButtress(-1),...cornerButtress(1)])
  .subtract(door).simplify(.001);
if (chapel.status()!=="NoError" || chapel.decompose().length!==1 || chapel.genus()!==0) {
  throw new Error("De kapel moet één gesloten volume vormen.");
}

const PRINT_SCALES = [1000,100];
const requestedScale = flag("--scale",undefined);
if (!Number.isFinite(scale) || scale<=0) throw new Error("Ongeldige printschaal.");

await writeLandmark({
  slug: SLUG, base: BASE, nodes: [["building:kapel",chapel]],
  catalog: {
    name: "Mariakapel (Ubachsberg)",
    origin: ORIGIN, xAxis: AXIS, groundOffsetMetres: 0,
    groundSamplePoints: GROUND_SAMPLES,
    replacesBuildings: ["NL.IMBAG.Pand.0986100000495178"],
    description: "Wegkapel uit 1919 in Kunradersteen aan de Oude Schoolstraat in Ubachsberg, met rondboogportaal, overhoekse steunberen en een verzonken zinken zadeldak.",
    realWorld: {
      groundNapM: GROUND, eavesNapM: EAVES,
      ridgeNapM: RIDGE, estimatedGableTopNapM: GABLE_TOP,
    },
    sources: [
      "https://www.kerkgebouwen-in-limburg.nl/kerken/ubachsberg/mariakapel-ubachsberg-oude-schoolstraat",
      "https://www.dbnl.org/tekst/sten009monu08_01/sten009monu08_01_0166.php",
      "https://commons.wikimedia.org/wiki/Category:Mariakapel_(Ubachsberg)",
      "https://bagviewer.kadaster.nl/lvbag/bag-viewer/index.html#?searchQuery=0986100000495178",
      "https://3dbag.nl/en/viewer?rdx=194198.58&rdy=318526.66",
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
