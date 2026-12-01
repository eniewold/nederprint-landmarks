// Bokkenrijderskapel in Urmond, rijksmonument 34854, 1751–1755.
// Lokale +X wijst naar de rondboogingang aan de Graetheidelaan.
import { Manifold, CrossSection, ccw, circle, flag, hull, prism, rect, ring3,
  scale, toStl, union, writeLandmark } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const SLUG = "bokkenrijderskapel-urmond";
const ORIGIN = [182039.945, 333632.430];
const ROTATION = Math.atan2(-1.700, -.799);
const AXIS = [Math.cos(ROTATION), Math.sin(ROTATION)];
const GROUND = 45.9907;
const BASE = -.50;
const z = height => height - GROUND;

// BAG (CC BY 4.0), contour RD getransformeerd naar de gebouwassen.
const BAG = [[-1.77176,-.25042],[-1.76214,-1.07019],[-1.04619,-1.78007],[-.26661,-1.78604],
  [-.268,-1.91708],[.24189,-1.92051],[.2428,-1.79081],[1.06932,-1.79791],[1.78282,-1.09904],
  [1.78275,-.89908],[1.93263,-.89825],[1.93263,.98016],[1.78233,.98023],[1.78226,1.18020],
  [1.06867,1.82158],[.26145,1.79466],[.25657,1.92496],[-.26233,1.90759],[-.25877,1.77777],
  [-1.06823,1.75091],[-1.78674,1.01101],[-1.77726,.25969],[-1.90793,.25794],[-1.90152,-.25174]];
const WALL = [[1.7828,-1.0990],[1.7823,1.1802],[1.0687,1.8216],[-1.0682,1.7509],
  [-1.7867,1.0110],[-1.7621,-1.0702],[-1.0462,-1.7801],[1.0693,-1.7979]];
const EAVES = 49.468;
const EAVE_OUTLINE = [[1.870,-1.154],[1.870,1.231],[1.113,1.913],[-1.108,1.844],
  [-1.883,1.052],[-1.843,-1.121],[-1.079,-1.872],[1.106,-1.895]];
const ROOF_CENTRE = [.065,-.14];
const SPIRE_TIP = 52.915;

function octagon(radius) {
  return circle(ROOF_CENTRE, radius / Math.cos(Math.PI / 8), 8, Math.PI / 8);
}

function roofSection(planA, heightA, planB, heightB) {
  return hull([...ring3(planA,z(heightA)),...ring3(planB,z(heightB))]);
}

const plinth = prism(BAG, BASE, z(46.43));
const octagonWalls = prism(WALL, BASE, z(EAVES-.02));
const ENTRY_WALL_X = 1.518;
const frontRake = Math.hypot(1,.50);
const octagonalBody = union([
  octagonWalls.trimByPlane([-1,0,0],-ENTRY_WALL_X),
  octagonWalls.trimByPlane([-1/frontRake,0,.50/frontRake],
    (-ENTRY_WALL_X + .50*z(47.59))/frontRake),
]);
const lesenes = [
  prism(rect(-.277,-1.920,.247,-1.755),BASE,z(EAVES-.025)),
  prism(rect(-.271,1.738,.262,1.924),BASE,z(EAVES-.025)),
  prism(rect(-1.902,-.254,-1.730,.263),BASE,z(EAVES-.025)),
];

// De acht dakvlakken breken boven de brede dakvoet naar de steile leiennaald.
const shoulder = octagon(.616);
const needleBase = octagon(.581);
const needleMiddle = octagon(.385);
const needleUpper = octagon(.278);
const cap = octagon(.235);
const roof = [
  hull([...ring3(WALL,z(EAVES-.205)), ...ring3(EAVE_OUTLINE,z(EAVES)),
    ...ring3(shoulder,z(50.478))]),
  roofSection(shoulder,50.461,needleBase,50.650),
  roofSection(needleBase,50.637,needleMiddle,51.708),
  roofSection(needleMiddle,51.697,needleUpper,52.437),
  roofSection(needleUpper,52.423,cap,SPIRE_TIP),
];

function facePrism(profile, x0, x1) {
  const relative = profile.map(([a,height]) => [a,z(height)]);
  return Manifold.extrude(new CrossSection([ccw(relative)]),x1-x0)
    .transform([0,1,0,0, 0,0,1,0, 1,0,0,0, x0,0,0,1]);
}

// De twee pijlers met natuurstenen afdekkers dragen het licht getoogde portaal.
const frontX = 1.93263;
const PORTAL_EDGE = [-.89825,.98016];
const portalFace = facePrism([[PORTAL_EDGE[0],45.6],[PORTAL_EDGE[1],45.6],
  [PORTAL_EDGE[1],48.570],[.54,48.570],[.38,48.660],[.05,48.715],
  [-.30,48.665],[-.47,48.576],[PORTAL_EDGE[0],48.576]],1.505,frontX);
const entranceRoof = hull([
  [1.375,-.700,z(47.225)], [1.375,.763,z(47.225)],
  ...ring3(rect(1.346,-1.056,1.844,1.101),z(47.827)),
  [1.346,.022,z(48.318)], [1.844,.022,z(48.318)],
]);

function portalPillar(y) {
  const foot = rect(1.444,y-.230,frontX-.022,y+.230);
  const expanded = rect(1.403,y-.276,frontX+.043,y+.276);
  const shallow = rect(1.498,y-.185,frontX-.013,y+.185);
  const knob = [1.677,y];
  return union([
    hull([...ring3(foot,z(48.31)),...ring3(expanded,z(48.735)),...ring3(shallow,z(48.968))]),
    roofSection(shallow,48.951,circle(knob,.205,8,Math.PI/8),49.051),
    roofSection(circle(knob,.196,8,Math.PI/8),49.024,circle(knob,.168,8,Math.PI/8),49.168),
  ]);
}

// De koof van de nis trekt bovenin naar voren zodat de boogopening blijft
// afdrukken. De zichtbare mond volgt de ronding van de gemetselde archivolt.
function blindCut(profile, floor, depth, x, y, angle, slope = 1.45) {
  const extra = .045;
  return facePrism(profile,-extra,depth)
    .transform([1,0,-slope,0, 0,1,0,0, 0,0,1,0, 0,0,0,1])
    .trimByPlane([0,0,1],z(floor))
    .rotate([0,0,angle])
    .translate([x,y,0]);
}
function arched(y, width, floor, spring, tip) {
  const r = width/2;
  const profile = [[y-r,floor],[y+r,floor]];
  for(let i=0;i<=12;i++) {
    const t = i*Math.PI/12;
    profile.push([y+r*Math.cos(t),spring+(tip-spring)*Math.sin(t)]);
  }
  return profile;
}
function oculus(x,y,angle,width,height) {
  const r = width/2;
  return blindCut(circle([0,height],r,16),height-r-.001,.226,x,y,angle);
}
function niche(x,y,angle) {
  return blindCut([[-.169,47.746],[.169,47.746],[.169,48.043],[0,48.224],[-.169,48.043]],
    47.746,.164,x,y,angle,1.2);
}

const portalCut = blindCut(arched(0,.866,46.085,47.500,47.943),
  46.085,.631,frontX+.005,.040,180);
const reliefs = [
  niche(1.403,-1.469,135), niche(-.246,-1.926,90), niche(-1.434,-1.427,45),
  niche(-1.911,.004,0), niche(-1.448,1.365,-45), niche(-.220,1.930,-90), niche(1.433,1.498,-135),
];
const windows = [
  oculus(.514,-1.799,90,.551,48.084),
  oculus(.480,1.808,-90,.551,48.084),
  oculus(1.786,.035,180,.549,48.944),
];

const chapel = union([plinth,octagonalBody,...lesenes,...roof,portalFace,entranceRoof,
  portalPillar(-.657),portalPillar(.742)])
  .subtract(union([portalCut,...reliefs,...windows])).simplify(.0008);
if (chapel.status()!=="NoError" || chapel.decompose().length!==1) {
  throw new Error("De kapel moet één gesloten volume vormen.");
}

const PRINT_SCALES = [1000,100];
if (!Number.isFinite(scale) || scale<=0) throw new Error("Ongeldige printschaal.");
await writeLandmark({
  slug: SLUG, base: BASE, nodes: [["building:kapel",chapel]],
  catalog: {
    name: "Bokkenrijderskapel, Urmond",
    origin: ORIGIN, xAxis: AXIS, groundOffsetMetres: 0,
    groundSamplePoints: [[2.933770,.058465],[-2.654751,.194218],[.087471,2.588006],[-.260964,-2.548004],
      [1.870367,2.321024],[-1.804029,-1.615829],[-1.722577,1.737283],[1.761764,-2.149793]],
    replacesBuildings: ["NL.IMBAG.Pand.0971100000037897"],
    description: "Achthoekige Mariakapel uit 1751–1755 met rondboogportaal, ingesnoerde achtzijdige leiennaald, ronde vensters en zeven spitsbogige reliëfnissen.",
    realWorld: {groundNapM:GROUND, eavesNapM:EAVES, spireTopNapM:SPIRE_TIP},
    sources: [
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/34854",
      "https://www.kerkgebouwen-in-limburg.nl/kerken/urmond/mariakapel-bokkenrijderskapel",
      "https://kleinemonumentenstein.nl/monumenten/kapellen/maria-of-bokkenrijderskapel",
      "https://commons.wikimedia.org/wiki/Category:Kapel_van_Onze_Lieve_Vrouw,_Urmond",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0971100000037897",
      "https://service.pdok.nl/rws/actueel-hoogtebestand-nederland/wcs/v1_0",
    ],
  },
});

if (flag("--scale",undefined)===undefined) {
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
