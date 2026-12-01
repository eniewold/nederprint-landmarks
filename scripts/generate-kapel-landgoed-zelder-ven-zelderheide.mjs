// Kapel op landgoed Zelder, Ven-Zelderheide.
// De lokale X-as loopt van de westelijke ingang naar het driezijdige koor.
import { Manifold, CrossSection, ccw, flag, hull, prism, ring3,
  scale, toStl, union, writeLandmark } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const SLUG = "kapel-landgoed-zelder-ven-zelderheide";
const ORIGIN = [198379,412500];
const AXIS = -10.625 * Math.PI / 180;
const GROUND = 14.38;
const BASE = -.55;
const GABLE_TOP = 23.54;
const z = nap => nap-GROUND;

// Gemeten BAG-contour met drie koorwanden (PDOK, CC BY 4.0).
const WALL = [
  [-6.265,-2.950],[4.187,-2.950],[6.091,-1.413],[6.198,1.600],
  [4.188,3.020],[-6.204,3.023],
];
const EAVES = [
  [-6.239,-3.096],[4.241,-3.095],[6.223,-1.495],[6.337,1.671],
  [4.233,3.166],[-6.177,3.169],
];

// LoD2.2 en AHN5, hoogte = a*x + b*y + c. Het vierde vlak
// vormt het korte noordoostelijke dakschild boven de schuine koorwand.
const PLANES = [
  [.00897,-1.26996,23.15290],[-.01571,1.26282,23.07706],
  [-1.91468,.04355,31.04286],[-.96014,-1.22739,27.38330],
  [0,0,23.18],
];

function belowRoof(solid) {
  return PLANES.reduce((body,[a,b,c]) => {
    const length = Math.hypot(a,b,1);
    return body.trimByPlane([a/length,b/length,-1/length],-z(c)/length);
  },solid);
}

function facePoint([x,y,angle],along,inward) {
  const turn = angle*Math.PI/180;
  const c=Math.cos(turn),s=Math.sin(turn);
  return [x-along*s+inward*c,y+along*c+inward*s];
}

function sectionAt(face,profile,depth,shift=0,incline=0) {
  const p = facePoint(face,0,shift);
  return Manifold.extrude(new CrossSection([ccw(profile.map(([y,nap])=>[y,z(nap)]))]),depth)
    .transform([0,1,0,0,0,0,1,0,1,0,-incline,0,0,0,0,1])
    .rotate([0,0,face[2]]).translate([p[0],p[1],0]);
}

function segmentArch(width,bottom,spring,peak) {
  const result = [[-width/2,bottom],[width/2,bottom]];
  for(let i=0;i<=12;i++){
    const t=i*Math.PI/12;
    result.push([width*Math.cos(t)/2,spring+(peak-spring)*Math.sin(t)]);
  }
  return result;
}

function recess(face,width,bottom,spring,peak,depth) {
  return sectionAt(face,segmentArch(width,bottom-.15,spring,peak),depth,-.09,1.10)
    .trimByPlane([0,0,1],z(bottom));
}

function depthFrame(face,width,bottom,top,reach) {
  const plan = (out) => [[-width/2,out],[width/2,out],[width/2,.15],[-width/2,.15]]
    .map(([along,inward])=>facePoint(face,along,inward));
  return hull([...ring3(plan(.045),z(bottom-.22)),...ring3(plan(-reach),z(bottom)),
    ...ring3(plan(-reach),z(top))]);
}

const WEST = [-6.240,.036,-.585];
const wall = prism(WALL,BASE,z(19.02));
// De schuine onderkant van de overstek draagt de dakvoet aan alle zijden.
const roofing = belowRoof(hull([
  ...ring3(WALL,z(18.87)),...ring3(EAVES,z(19.16)),...ring3(EAVES,z(24.10)),
]));
const plinth = hull([
  ...ring3(WALL.map(([x,y])=>[1.010*x,1.018*y]),BASE),
  ...ring3(WALL.map(([x,y])=>[1.010*x,1.018*y]),z(15.47)),
  ...ring3(WALL,z(15.61)),
]);

// Segmentvormige schouders gaan over in een smallere gemetselde kroon.
// De rechterhelft is van beneden tot boven opgegeven in gevelcoördinaten.
const halfShoulder = [
  [3.015,19.63],[2.974,20.06],[2.834,20.40],
  [2.598,20.69],[2.311,20.88],[1.864,21.10],[1.557,21.33],
  [1.357,21.57],[1.263,21.86],[1.215,22.17],[.974,22.36],
  [.804,22.60],[.681,22.91],[.459,23.25],[.319,GABLE_TOP],
];
const gable = sectionAt(WEST,
  [[-3.015,19.013],[3.015,19.013],...halfShoulder,
    ...halfShoulder.toReversed().map(([y,nap])=>[-y,nap])],.41,-.060);

const gableBearing = (halfWidth,outset) => [[-halfWidth,outset],[halfWidth,outset],
  [halfWidth,.36],[-halfWidth,.36]]
  .map(([along,inward])=>facePoint(WEST,along,inward));
const gableFoot = hull([
  ...ring3(gableBearing(2.94,.075),z(18.68)),
  ...ring3(gableBearing(3.060,-.094),z(19.058)),
]);
const parts = [
  wall,roofing,plinth,gableFoot,gable,
  depthFrame(WEST,1.57,15.10,17.55,.085),
  depthFrame(WEST,1.04,17.87,19.13,.072),
  depthFrame(WEST,1.15,17.85,17.98,.12),
];
const cuts = [
  recess(WEST,1.22,15.11,17.18,17.46,.48),
  recess(WEST,.78,17.95,18.65,18.88,.39),
];
const oculus = Array.from({length:16},(_,i) => {
  const t = i*Math.PI/8;
  return [.255*Math.cos(t),21.30+.255*Math.sin(t)];
});
cuts.push(sectionAt(WEST,oculus,.292,-.125,1.12));

// De twee vensters staan op de schuine koorwanden. De zijdeur is
// herkenbaar op de historische opname uit het zuidoosten.
const SOUTHEAST = [5.139,-2.1815,128.913];
const NORTHEAST = [5.193,2.31,-125.24];
const SOUTH_DOOR = [1.84,-2.950,90];
for(const face of [SOUTHEAST,NORTHEAST]){
  cuts.push(recess(face,.84,17.28,18.23,18.53,.39));
}
cuts.push(recess(SOUTH_DOOR,.95,14.61,16.58,16.75,.41));

// De westelijke buitentreden rusten op dezelfde afdrukvoet.
for(const [reach,width,top] of [
  [-1.46,2.46,14.70],[-1.16,2.39,14.85],[-.88,2.30,15.00],[-.57,2.22,15.11],
]){
  const bounds = [[-width/2,reach+.09],[-width/2+.11,reach],[width/2-.11,reach],
    [width/2,reach+.09],[width/2,.17],[-width/2,.17]]
    .map(([along,inward])=>facePoint(WEST,along,inward));
  parts.push(prism(bounds,BASE,z(top)));
}

const chapel = union(parts).subtract(union(cuts)).simplify(.0015);
const components = chapel.decompose();
if(chapel.status() !== "NoError" || components.length !== 1 || chapel.genus() !== 0){
  throw new Error("De kapel moet één gesloten onderdeel vormen");
}
components.forEach(component=>component.delete());

const STANDALONE_SCALES = [100,1000];
const requestedScale = flag("--scale",undefined);
if(!Number.isFinite(scale) || scale <= 0) throw new Error("Ongeldige printschaal");

await writeLandmark({
  slug:SLUG,base:BASE,nodes:[["building:kapel",chapel]],
  catalog:{
    name:"Kapel Landgoed Zelder",
    origin:ORIGIN,
    xAxis:[Math.cos(AXIS),Math.sin(AXIS)],
    groundOffsetMetres:0,
    groundSamplePoints:[[-7.74,.01],[-6.30,3.30],[-6.00,-3.28],[-1,3.40],[-1,-3.30],
      [3.60,3.35],[4.80,-2.86],[6.36,-.90],[6.48,1.40]],
    replacesBuildings:["NL.IMBAG.Pand.0907100000000671"],
    description:"Bakstenen landgoedkapel in Ven-Zelderheide met gezwenkte ingangstopgevel en driezijdig koor.",
    realWorld:{groundNapM:GROUND,ridgeNapM:23.14,facadeCrownNapM:GABLE_TOP},
    sources:[
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/16099",
      "https://www.dbnl.org/tekst/sten009monu08_01/sten009monu08_01_0172.php",
      "https://www.kerkgebouwen-in-limburg.nl/kerken/ven-zelderheide/kapel-landgoed-zelder",
      "https://commons.wikimedia.org/wiki/Category:Kapel_Zelder",
      "https://api.pdok.nl/kadaster/bag/ogc/v2/collections/pand/items/0907100000000671",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0907100000000671",
      "https://service.pdok.nl/rws/actueel-hoogtebestand-nederland/wcs/v1_0",
    ],
  },
});
if(requestedScale === undefined){
  const dir=path.join(path.resolve(flag("--out",path.join(import.meta.dirname,"../models"))),SLUG);
  const target=STANDALONE_SCALES.find(target=>target!==scale);
  const filename=SLUG+"-1-"+target+".stl";
  const factor=scale/target;
  const {buffer}=toStl(chapel.translate([0,0,-BASE]).scale([factor,factor,factor]),
    "NederPrint "+SLUG+" 1:"+target+" mm Z-up");
  await writeFile(path.join(dir,filename),buffer);
  const manifestPath=path.join(dir,SLUG+".json");
  const manifest=JSON.parse(await readFile(manifestPath,"utf8"));
  manifest.printFiles=STANDALONE_SCALES.map(target=>SLUG+"-1-"+target+".stl");
  await writeFile(manifestPath,JSON.stringify(manifest,null,2));
}
