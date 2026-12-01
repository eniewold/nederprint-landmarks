// Sint-Barbara en Sint-Martinuskapel aan Overloonseweg–Spurkt, Venray.
// Lokale +X loopt vanaf het zuidwestelijke portaal naar de noordoostelijke achtergevel.
import {
  Manifold, CrossSection, ccw, flag, hull, prism, rect, ring3,
  scale, toStl, union, writeLandmark,
} from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const SLUG = "sint-barbara-en-sint-martinuskapel-venray";
const ORIGIN = [195414.515097, 395603.186062];
const YAW = 63.68*Math.PI/180;
const AXIS = [Math.cos(YAW), Math.sin(YAW)];
const GROUND = 20.2807;
const BASE = -.50;
const RIDGE = 23.49-GROUND;
const CROWN = 23.89-GROUND;
const EAVES = [22.39-GROUND, 22.33-GROUND];
const GROUND_SAMPLES = [[-2.2,0],[2.25,0],[0,-1.65],[0,1.65],[-1.85,-1.3],[1.9,1.35]];

// BAG 0984100001150594, Kadaster/PDOK (CC0). De brede koppen volgen de
// gemeten hoekpunten. Foto's tonen terugliggende blinde gevels tussen de lisenen.
const WALL_PLAN = [
  [-1.5867,-1.1139],[-1.235,-1.1149],[-1.235,-1.025],
  [1.223,-1.026],[1.223,-1.1219],[1.5751,-1.1229],
  [1.5669,1.1266],[1.219,1.1256],[1.219,1.027],
  [-1.217,1.027],[-1.217,1.1186],[-1.5637,1.1176],
];

function lengthwisePrism(profile, from, to) {
  return Manifold.extrude(new CrossSection([ccw(profile)]),to-from)
    .transform([0,1,0,0, 0,0,1,0, 1,0,0,0, from,0,0,1]);
}

const core = prism(WALL_PLAN, BASE, Math.min(...EAVES));
const sideRoof = lengthwisePrism([
  [-.90, EAVES[0]-.36], [-1.125,EAVES[0]],
  [-.135,RIDGE], [.105,RIDGE],
  [1.125,EAVES[1]], [.90,EAVES[0]-.36],
],-1.48,1.50);

function gable(edge, top, shoulder, length, halfPeak, wallSkew, topBlock) {
  const outline = [
    [-1.085,BASE],[1.085,BASE],[1.085,shoulder-.19],
    [1.145,shoulder-.105],[1.155,shoulder],[.99,shoulder+.02],
    [halfPeak,top-topBlock],[halfPeak,top],[-halfPeak,top],[-halfPeak,top-topBlock],
    [-.99,shoulder+.02],[-1.155,shoulder],[-1.145,shoulder-.105],
    [-1.085,shoulder-.19],
  ];
  return lengthwisePrism(outline,edge,edge+length)
    .transform([1,0,0,0, wallSkew,1,0,0, 0,0,1,0, 0,0,0,1]);
}

const frontGable = gable(-1.5753,CROWN,22.58-GROUND,.49,.23,.0103,.24);
const rearGable = gable(1.235,RIDGE+.185,22.57-GROUND,.336,.13,-.00366,.017);
const threshold = hull([
  ...ring3(rect(-1.587,-.61,-1.40,.61),BASE),
  ...ring3(rect(-1.665,-.61,-1.40,.61),.043),
]);

function pointedArch(width, floor, spring, crown) {
  const radius = width/2;
  const outline = [[-radius,floor],[radius,floor]];
  for (let step=0; step<=12; step+=1) {
    const lateral = radius*(1-step/6);
    const rise = Math.sqrt(Math.max(0,4-(1+Math.abs(lateral/radius))**2))/Math.sqrt(3);
    outline.push([lateral,spring+(crown-spring)*rise]);
  }
  return outline;
}

function portalCut(width, spring, crown, mouth, depth) {
  const slope = 1.85;
  const profile = pointedArch(width,-2.10,spring,crown);
  return Manifold.extrude(new CrossSection([ccw(profile)]),depth)
    .transform([0,1,0,0, 0,0,1,0, 1,0,-slope,0, mouth,0,0,1])
    .trimByPlane([0,0,1],.049);
}

// De twee dagkanten blijven aanzichtbaar. Een teruglopende binnenboog
// houdt de bovenzijde zelfdragend en laat de opening tot aan de drempel doorlopen.
const portal = union([
  portalCut(1.43,1.54,2.38,-1.655,.177),
  portalCut(.89,1.40,2.047,-1.53,.61),
]);
const chapel = union([core,sideRoof,frontGable,rearGable,threshold]).subtract(portal).simplify(.001);
if (chapel.status()!=="NoError" || chapel.decompose().length!==1 || chapel.genus()!==0) {
  throw new Error("De kapel moet één gesloten volume vormen.");
}

const PRINT_SCALES = [1000,100];
const requestedScale = flag("--scale",undefined);
if (!Number.isFinite(scale) || scale<=0) throw new Error("Ongeldige printschaal.");

await writeLandmark({
  slug: SLUG, base: BASE, nodes: [["building:kapel",chapel]],
  catalog: {
    name: "Sint-Barbara en Sint-Martinuskapel",
    origin: ORIGIN, xAxis: AXIS, groundOffsetMetres: 0,
    groundSamplePoints: GROUND_SAMPLES,
    replacesBuildings: ["NL.IMBAG.Pand.0984100001150594"],
    description: "Bakstenen veldkapel uit 1920 aan de Overloonseweg–Spurkt in Venray, met dubbel geprofileerd spitsboogportaal, hoeklisenen en een zadeldak tussen twee puntgevels.",
    realWorld: {
      groundNapM: GROUND, eavesNapM: [22.39,22.33],
      ridgeNapM: 23.49, estimatedMasonryTopNapM: 23.89,
    },
    sources: [
      "https://kruisenenkapellenvenray.nl/directory/st-martinus-en-barbarakapel-overloonseweg-spurkt-venray/",
      "https://repository.officiele-overheidspublicaties.nl/externebijlagen/exb-2018-19899/1/bijlage/exb-2018-19899.pdf#page=1",
      "https://commons.wikimedia.org/wiki/File:Veldkapel,_Overloonseweg-Spurkt_(Venray).jpg",
      "https://bagviewer.kadaster.nl/lvbag/bag-viewer/index.html#?searchQuery=0984100001150594",
      "https://3dbag.nl/en/viewer?rdx=195414.52&rdy=395603.19",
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
