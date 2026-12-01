// De Sint-Rochuskapel op Eiland in Stevensweert. Lokale +X wijst naar de ingang.
import { Manifold, CrossSection, ccw, flag, hull, prism, rect, ring3, scale, toStl, union, writeLandmark } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const SLUG = "sint-rochuskapel-stevensweert";
const ORIGIN = [187874, 349220];
const AXIS = 14.55 * Math.PI / 180;
const BASE = -.46;
const GROUND = 24.37;
const FRONT = 3.465;
const CENTRE = -.852;
const NORTH = 1.683;
const SOUTH = -3.387;
const RIDGE = 30.91;
const GABLE_TIP = 31.79;
const TURRET_X = -3.06;
const TURRET_TIP = 33.30;
const z = nap => nap - GROUND;

// BAG-grondslag (Kadaster, CC BY 4.0), met regelmatige zijwanden en
// afzonderlijke steunberen op de in het BAG ingemeten posities.
const WALLS = [
  [-5.168, -.852 + 1.043], [-5.168, -.852 - 1.043],
  [-3.067, SOUTH], [FRONT, SOUTH], [FRONT, NORTH], [-3.067, NORTH],
];
// De 3D BAG-lijnen en lagere AHN-returns bepalen de hoofdkap. Rond het
// driezijdige koor heeft ieder gevelvlak een eigen schild met aansluitende goot.
const PITCH = .958;
const LONG_SLOPE = .029;
const EAVE_NAP = RIDGE - PITCH * (NORTH - CENTRE);
const RIDGE_END = [-3.23,CENTRE];

function choirPlane(start,end) {
  const dx = end[0] - start[0];
  const dy = end[1] - start[1];
  const distance = dx * (RIDGE_END[1] - start[1]) - dy * (RIDGE_END[0] - start[0]);
  const rise = (RIDGE - EAVE_NAP) / distance;
  return [LONG_SLOPE - dy * rise,dx * rise,EAVE_NAP + rise * (dy * start[0] - dx * start[1])];
}

const ROOF_PLANES = [
  [LONG_SLOPE, -PITCH, RIDGE + PITCH * CENTRE],
  [LONG_SLOPE, PITCH, RIDGE - PITCH * CENTRE],
  choirPlane(WALLS[5],WALLS[0]),
  choirPlane(WALLS[0],WALLS[1]),
  choirPlane(WALLS[1],WALLS[2]),
];
const EAVE_PLAN = [
  [-5.270,.253],[-5.270,-1.957],[-3.102,-3.509],
  [FRONT,-3.509],[FRONT,1.805],[-3.102,1.805],
];

function loft(first, napLow, last, napHigh) {
  return hull([...ring3(first,z(napLow)), ...ring3(last,z(napHigh))]);
}

function trimRoof(solid) {
  return ROOF_PLANES.reduce((body,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return body.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },solid);
}

function facadePiece(profile, start, end) {
  const yz = profile.map(([width,nap]) => [CENTRE + width,z(nap)]);
  return Manifold.extrude(new CrossSection([ccw(yz)]),end - start)
    .transform([0,1,0,0,0,0,1,0,1,0,0,0,start,0,0,1]);
}

function transformPlan(plan, anchor, normalAngle) {
  const n = normalAngle * Math.PI / 180;
  const c = Math.cos(n);
  const s = Math.sin(n);
  return plan.map(([depth,width]) => [anchor[0] + depth*c - width*s, anchor[1] + depth*s + width*c]);
}

// Iedere schuine deksteen sluit op de gevel aan.
function buttress(anchor, heading, upperNap, width=.452, projection=.350) {
  const outline = transformPlan(rect(-.16,-width/2,projection,width/2),anchor,heading);
  const angle = heading * Math.PI / 180;
  const directionalSlope = .75;
  const top = upperNap + directionalSlope * (anchor[0]*Math.cos(angle) + anchor[1]*Math.sin(angle));
  const length = Math.hypot(directionalSlope,1);
  return prism(outline,BASE,z(upperNap+.16)).trimByPlane(
    [-directionalSlope*Math.cos(angle)/length,-directionalSlope*Math.sin(angle)/length,-1/length],-z(top)/length,
  );
}

function roundedArch(width, floor, spring, tip) {
  const profile = [[-width/2,z(floor)],[width/2,z(floor)]];
  for (let i=0;i<=16;i++) {
    const angle = i * Math.PI / 16;
    profile.push([width/2 * Math.cos(angle),z(spring + (tip-spring)*Math.sin(angle))]);
  }
  return profile;
}

// Naar binnen aflopende nissen geven het plafond een printbare helling.
function recess(profile, anchor, heading, depth, incline = 1.18, floor = null) {
  const overlap = .048;
  let cutter = Manifold.extrude(new CrossSection([ccw(profile)]),depth + overlap)
    .transform([0,1,0,0,0,0,1,0,1,0,-incline,0,-overlap,0,incline*overlap,1]);
  if (floor !== null) cutter = cutter.trimByPlane([0,0,1],z(floor-.012));
  return cutter.rotate([0,0,heading + 180]).translate([anchor[0],anchor[1],0]);
}

function traceRound(diameter, centerNap) {
  return Array.from({length:32},(_,i) => {
    const angle = i * Math.PI / 16;
    return [diameter/2*Math.cos(angle),z(centerNap + diameter/2*Math.sin(angle))];
  });
}

const face = (width) => [FRONT + .095,CENTRE + width];
const front = facadePiece([
  [-2.57,GROUND+BASE],[2.57,GROUND+BASE],[2.57,28.64],[2.37,28.64],[.755,30.18],[.755,31.08],
  [.67,31.08],[.113,31.65],[.113,GABLE_TIP],[-.113,GABLE_TIP],[-.113,31.65],
  [-.67,31.08],[-.755,31.08],[-.755,30.18],[-2.37,28.64],[-2.57,28.64],
],FRONT-.245,FRONT+.095);

const plinthPlan = WALLS.map(([x,y])=>[.5+(x-.5)*1.012,CENTRE+(y-CENTRE)*1.018]);
const plinth = loft(plinthPlan,GROUND+BASE,plinthPlan,24.985);
const plinthCap = loft(plinthPlan,24.98,WALLS,25.09);
const body = trimRoof(prism(WALLS,BASE,z(RIDGE+.32)));
const eaves = trimRoof(loft(WALLS,27.78,EAVE_PLAN,28.285));
const eavesUpper = trimRoof(prism(EAVE_PLAN,z(28.285),z(RIDGE+.18)));
const ribs = [];
for (const x of [3.243,.083]) {
  ribs.push(buttress([x,NORTH],90,28.08));
  ribs.push(buttress([x,SOUTH],-90,28.03));
}
for (const side of [-1,1]) {
  ribs.push(buttress([FRONT,CENTRE + side*2.325],0,28.20));
  ribs.push(buttress([-3.085,CENTRE + side*2.495],side > 0 ? 108 : 252,27.94));
  ribs.push(buttress([-5.050,CENTRE + side*1.10],side > 0 ? 118.5 : 241.5,27.90));
}

const bellTowerPlan = half => rect(TURRET_X-half,CENTRE-half,TURRET_X+half,CENTRE+half);
const lantern = prism(bellTowerPlan(.515),z(29.88),z(31.415));
// Vier schilden op een uitlopende voet, met een afgevlakte printbare top.
const turretCap = [
  [31.24,.510], [31.65,.602], [31.82,.521], [32.29,.389], [TURRET_TIP,.234],
];
const capShells = turretCap.slice(1).map(([h1,r1],i) => {
  const [h0,r0] = turretCap[i];
  return loft(bellTowerPlan(r0),h0,bellTowerPlan(r1),h1);
});
const threshold = prism(rect(FRONT-.16,CENTRE-.738,FRONT+.31,CENTRE+.738),BASE,z(24.68));

const cuts = [
  recess(roundedArch(1.37,24.67,27.18,27.82),face(0),0,.37,1.18,24.67),
  recess(traceRound(.772,28.66),face(0),0,.238),
  recess(roundedArch(.683,30.58,31.07,31.39),face(0),0,.223,1.18,30.58),
];
for (const side of [-1,1]) {
  cuts.push(recess(roundedArch(.604,26.16,27.19,27.54),face(side*1.49),0,.246,1.18,26.16));
  cuts.push(recess(roundedArch(.435,29.89,30.04,30.20),face(side*.254),0,.107,1.20,29.89));
  for (const x of [1.73,-1.44]) {
    cuts.push(recess(roundedArch(.78,26.14,27.24,27.67),[x,side > 0 ? NORTH : SOUTH],side*90,.295,1.18,26.14));
  }
  cuts.push(recess(roundedArch(.774,26.08,27.16,27.62),[-4.104,CENTRE+side*1.799],side > 0 ? 125.38 : 234.62,.266,1.18,26.08));
}
for (const [x,y,heading] of [[TURRET_X+.515,CENTRE,0],[TURRET_X,CENTRE+.515,90],[TURRET_X-.515,CENTRE,180],[TURRET_X,CENTRE-.515,270]]) {
  cuts.push(recess(roundedArch(.685,30.99,31.24,31.37),[x,y],heading,.113,2.1,30.99));
}

const shell = union([body,front,eaves,eavesUpper,plinth,plinthCap,lantern,threshold,...ribs,...capShells]);
const solid = shell.subtract(union(cuts)).simplify(.001);
const parts = solid.decompose();
if (parts.length !== 1 || solid.genus() !== 0 || solid.status() !== "NoError") {
  throw new Error("De Rochuskapel moet één gesloten, doorlopend volume zijn.");
}
parts.forEach(part => part.delete());

const printScales = [100,1000];
const requestedScale = flag("--scale",undefined);
if (!Number.isFinite(scale) || scale <= 0) throw new Error("Ongeldige printschaal");
await writeLandmark({
  slug: SLUG,
  base: BASE,
  nodes: [["building:kapel",solid]],
  catalog: {
    name: "Sint-Rochuskapel Stevensweert",
    origin: ORIGIN,
    xAxis: [Math.cos(AXIS),Math.sin(AXIS)],
    groundOffsetMetres: 0,
    groundSamplePoints: [[-5.7,0],[-5.6,-2],[4.8,0],[4.8,-1.7],[-1,3],[3.5,-3.8]],
    replacesBuildings: ["NL.IMBAG.Pand.1641100001090270"],
    description: "Neoromaanse wegkapel op Eiland met rondboogportaal, oculus, heiligennis, driezijdig koor, tien gemetselde steunberen en kleine klokkenruiter.",
    realWorld: {
      groundNapM: GROUND,
      ridgeNapM: RIDGE,
      gableTopNapM: GABLE_TIP,
      roofTurretTopNapM: TURRET_TIP,
    },
    sources: [
      "https://www.gemeentemaasgouw.nl/monumenten-in-maasgouw",
      "https://www.kerkgebouwen-in-limburg.nl/kerken/stevensweert/rochuskapel",
      "https://www.kruisenenkapellenlimburg.nl/files/3873/k%26k-nummer%2B56.pdf#page=24",
      "https://commons.wikimedia.org/wiki/Category:Sint-Rochuskapel_(Stevensweert)",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1641100001090270",
      "https://service.pdok.nl/rws/actueel-hoogtebestand-nederland/wcs/v1_0",
      "https://api.pdok.nl/kadaster/bag/ogc/v2/collections/pand/items",
    ],
  },
});

if (requestedScale === undefined) {
  const dir = path.join(path.resolve(flag("--out",path.join(import.meta.dirname,"../models"))),SLUG);
  const otherScale = printScales.find(target => target !== scale);
  const file = `${SLUG}-1-${otherScale}.stl`;
  const factor = scale / otherScale;
  const printSolid = solid.translate([0,0,-BASE]).scale([factor,factor,factor]);
  const { buffer } = toStl(printSolid,`NederPrint ${SLUG} 1:${otherScale} mm Z-up`);
  await writeFile(path.join(dir,file),buffer);
  const manifestPath = path.join(dir,`${SLUG}.json`);
  const manifest = JSON.parse(await readFile(manifestPath,"utf8"));
  manifest.printFiles = printScales.map(target => `${SLUG}-1-${target}.stl`);
  await writeFile(manifestPath,JSON.stringify(manifest,null,2));
}
