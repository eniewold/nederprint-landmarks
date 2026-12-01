// Kapel van het voormalige Maaslandziekenhuis en de rechtstreeks verbonden
// kloostervleugels, Walramstraat in Sittard, gemeentelijk monument GM231.
// De X-as loopt van de kapelapsis naar de binnenplaats van het klooster.

import { Manifold, CrossSection, ccw, flag, hull, prism, rect, ring3, scale, toStl, union, writeLandmark } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const SLUG = "kapel-maasland-ziekenhuis-sittard";
const ORIGIN = [188368,334872];
const ROTATION = 44.6 * Math.PI / 180;
const AXIS = [Math.cos(ROTATION),Math.sin(ROTATION)];
const BASE = -.5;
const GROUND = 44.10;
const SPIRE_TIP = 72.98;
const z = nap => nap - GROUND;

// BAG-grondslag en afzonderlijke gemeten 3D BAG-dakvlakken (CC BY 4.0).
const FOOTPRINT = [[2.385, 16.347], [13.564, 16.358], [13.563, 16.683], [13.584, 24.245], [13.572, 24.536], [10.053, 24.537], [-7.265, 24.545], [-7.219, 16.501], [-5.633, 16.483], [-5.628, 8.911], [-22.001, 8.936], [-21.98, 11.4], [-27.748, 11.41], [-27.701, 9.392], [-29.488, 9.385], [-29.518, 5.528], [-30.034, 5.563], [-32.407, 4.125], [-33.818, 1.735], [-33.791, -1.02], [-32.424, -3.433], [-30.043, -4.854], [-29.502, -4.826], [-29.494, -8.647], [-27.761, -8.66], [-27.716, -10.657], [-22.008, -10.657], [-22.003, -8.226], [-5.633, -8.231], [-5.672, -15.824], [-7.228, -15.8], [-7.2, -23.839], [-6.973, -23.838], [-6.573, -23.838], [7.2, -23.831], [7.178, -24.141], [13.605, -24.131], [13.612, -16.049], [13.614, -15.824], [2.394, -15.93], [2.385, 16.347]];
const MEASURED_ROOFS = [
  [[-0.00148, -1.24107, 85.73905], [[-7.26, 24.54], [-7.24, 20.63], [13.58, 20.64], [13.59, 24.24], [13.57, 24.53]]],
  [[-0.67031, -0.00312, 36.08609], [[-22.01, -10.66], [-22.0, -8.23], [-21.7, -8.23], [-21.49, -7.58], [-22.08, -7.37], [-22.26, -6.57], [-24.28, -6.57], [-24.88, -6.35], [-24.85, -10.66]]],
  [[-0.00508, -1.238, 35.71798], [[-1.01, -19.71], [13.61, -19.77], [13.61, -15.83], [2.4, -15.93], [2.4, -15.74], [-1.34, -19.44]]],
  [[0.65836, -0.00948, 69.18421], [[-28.09, 4.56], [-27.99, 4.93], [-27.53, 6.5], [-26.78, 6.5], [-24.85, 7.21], [-24.81, 11.4], [-27.75, 11.41], [-27.7, 9.39], [-29.49, 9.38], [-29.51, 5.78], [-28.93, 5.46], [-28.47, 4.96]]],
  [[-0.00134, -0.55753, 54.47611], [[-5.97, 7.86], [-5.93, 8.43], [-6.39, 8.91], [-21.8, 8.93], [-21.52, 7.55], [-6.0, 7.52]]],
  [[0.00046, 0.57982, 54.12669], [[-6.6, -8.23], [-5.7, -7.31], [-5.74, -6.58], [-21.16, -6.57], [-21.49, -7.58], [-21.7, -8.23]]],
  [[0.67613, 0.00628, 69.64253], [[-28.92, -3.34], [-29.59, -4.83], [-29.5, -4.83], [-29.49, -8.65], [-27.76, -8.66], [-27.71, -10.66], [-24.85, -10.66], [-24.88, -6.35], [-27.01, -5.58], [-27.77, -5.57], [-27.76, -3.17], [-28.01, -3.11], [-28.49, -3.61]]],
  [[-0.65781, 0.00087, 36.40792], [[-21.5, 7.46], [-21.52, 7.55], [-21.8, 8.93], [-22.0, 8.93], [-21.98, 11.4], [-24.81, 11.4], [-24.85, 7.21], [-24.2, 7.45]]],
  [[-1.23671, 0.00302, 58.19651], [[-1.41, -19.38], [-1.34, -19.44], [2.4, -15.74], [2.39, -5.46], [-0.41, -4.27], [-1.57, -3.78], [-1.61, -19.21]]],
  [[-0.0084, -1.25931, 35.2858], [[-1.67, -19.66], [-4.66, -16.66], [-5.67, -15.82], [-7.23, -15.8], [-7.21, -19.69], [-3.63, -19.7], [-1.72, -19.71]]],
  [[-0.00167, 1.24107, 34.51962], [[-1.87, 20.36], [-1.59, 20.13], [1.28, 17.8], [3.06, 16.35], [13.57, 16.36], [13.58, 20.64], [-7.24, 20.63], [-7.22, 16.5], [-5.76, 16.48], [-5.49, 16.75], [-2.95, 19.28]]],
  [[0.00111, 1.24384, 84.63889], [[12.88, -24.13], [12.89, -24.01], [13.61, -24.03], [13.61, -19.77], [-1.01, -19.71], [-1.34, -19.44], [-1.41, -19.38], [-1.67, -19.66], [-1.72, -19.71], [-3.63, -19.7], [-7.21, -19.69], [-7.2, -23.84], [7.2, -23.83], [7.18, -24.14]]],
  [[1.24997, -0.00344, 62.07852], [[-4.66, -16.66], [-1.67, -19.66], [-1.41, -19.38], [-1.61, -19.21], [-1.57, -3.78], [-2.05, -3.58], [-4.99, -6.58], [-5.74, -6.58], [-5.7, -7.31], [-6.6, -8.23], [-5.63, -8.23], [-5.67, -15.82]]],
  [[-1.23449, -0.00252, 58.22358], [[3.06, 16.35], [1.28, 17.8], [-1.59, 20.13], [-1.58, 4.8], [-0.03, 5.55], [1.19, 6.14], [2.39, 5.91], [2.39, 16.35]]],
  [[1.24562, 0.00039, 62.1191], [[-1.59, 20.13], [-1.87, 20.36], [-2.95, 19.28], [-5.49, 16.75], [-5.76, 16.48], [-5.63, 16.48], [-5.63, 8.91], [-6.39, 8.91], [-5.93, 8.43], [-5.97, 7.86], [-5.52, 7.52], [-5.04, 7.52], [-3.65, 6.1], [-1.8, 4.69], [-1.58, 4.8]]],
];

function roofed(plan, planes) {
  return planes.reduce((solid, [a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return solid.trimByPlane([a / n,b / n,-1 / n],-z(c) / n);
  },prism(plan,BASE,z(69)));
}

function loft(first, z0, last, z1) {
  return hull([...ring3(first,z(z0)),...ring3(last,z(z1))]);
}

function edge([x0,y0], [x1,y1], [insideX,insideY], fraction = .5) {
  const x = x0 + (x1 - x0) * fraction;
  const y = y0 + (y1 - y0) * fraction;
  let degrees = Math.atan2(y1 - y0,x1 - x0) * 180 / Math.PI + 90;
  const a = degrees * Math.PI / 180;
  if (Math.cos(a) * (insideX - x) + Math.sin(a) * (insideY - y) < 0) degrees += 180;
  return [x,y,degrees];
}

function opening(width, floor, spring, tip, pointed = false) {
  const half = width / 2;
  const profile = [[-half,z(floor)],[half,z(floor)]];
  for (let i = 0; i <= 12; i++) {
    const t = i * Math.PI / 12;
    const rise = pointed ? (1 - Math.abs(Math.cos(t))) ** .64 : Math.sin(t);
    profile.push([half * Math.cos(t),z(spring + (tip - spring) * rise)]);
  }
  return profile;
}

function recess(profile, depth, floor, [x,y,angle]) {
  const overlap = .048;
  const incline = 1.94;
  return Manifold.extrude(new CrossSection([ccw(profile)]),depth + overlap)
    .transform([0,1,0,0,0,0,1,0,1,0,-incline,0,-overlap,0,incline * overlap,1])
    .trimByPlane([0,0,1],z(floor))
    .rotate([0,0,angle]).translate([x,y,0]);
}

function arch(loc, width, floor, spring, tip, depth, pointed = false) {
  return recess(opening(width,floor,spring,tip,pointed),depth,floor + .013,loc);
}

function square(loc, width, floor, top, depth) {
  const half = width / 2;
  return recess([[-half,z(floor)],[half,z(floor)],[half,z(top)],[-half,z(top)]],depth,floor + .012,loc);
}

function oculus(loc, radius, height, depth) {
  const rim = Array.from({length: 20},(_, index) => {
    const t = index * Math.PI / 10;
    return [radius*Math.cos(t),z(height + radius*Math.sin(t))];
  });
  return recess(rim,depth,height-radius,loc);
}

function band(a,b,inside,high,projection,rise) {
  const angle = edge(a,b,inside)[2] * Math.PI / 180;
  const p = ([x,y],offset) => [x + offset * Math.cos(angle),y + offset * Math.sin(angle)];
  return loft([p(a,.12),p(b,.12),p(b,.02),p(a,.02)],high-rise,
    [p(a,.15),p(b,.15),p(b,-projection),p(a,-projection)],high);
}

const HIGH_CENTRE = [-28.55,.43];
const NAVE_ROOF = [[.00201,1.21838,63.89491],[-.00101,-1.21793,65.00264]];
const APSE_ARC = Array.from({length: 21},(_, index) => {
  const angle = Math.PI / 2 + index * Math.PI / 20;
  return [HIGH_CENTRE[0] + 3.92 * Math.cos(angle),HIGH_CENTRE[1] + 3.87 * Math.sin(angle)];
});
const APSE = [[-26.86,4.30],...APSE_ARC,[-26.86,-3.44]];
const WALKWAY = [[-28.68,5.52],[-30.034,5.563],[-32.407,4.125],[-33.818,1.735],
  [-33.791,-1.02],[-32.424,-3.433],[-30.043,-4.854],[-28.68,-4.81]];
const WALKWAY_INNER = WALKWAY.map(([x,y]) => [-28.10 + (x + 28.10) * .68,.30 + (y - .30) * .72]);

const parts = [
  prism(FOOTPRINT,BASE,z(49.17)),
  ...MEASURED_ROOFS.map(([plane,plan]) => roofed(plan,[plane])),
  roofed(rect(-27.77,-5.58,-21.52,6.50),NAVE_ROOF),
  roofed(rect(-22.18,-6.571,2.389,7.527),NAVE_ROOF),
  // De gemeten dakvlakken raken elkaar bij de nok in de bron op enkele
  // centimeters na. Brede meetvlakken worden daar tot de snijlijn gesloten.
  roofed(rect(-7.24,20.60,13.576,20.67),[[-.00148,-1.24107,85.73905],[-.00167,1.24107,34.51962]]),
  roofed(rect(-1.64,-19.34,-1.54,-4.57),[[-1.23671,.00302,58.19651],[1.24997,-.00344,62.07852]]),
  roofed(rect(-1.64,4.67,-1.54,20.12),[[-1.23449,-.00252,58.22358],[1.24562,.00039,62.1191]]),
  roofed(rect(-21.75,-8.227,-21.46,-7.51),[[.00046,.57982,54.12669]]),
  prism(WALKWAY,BASE,z(49.69)),
  loft(WALKWAY,49.66,WALKWAY_INNER,51.25),
  prism(APSE,BASE,z(56.48)),
  loft(APSE,56.44,rect(-28.74,.34,-28.51,.55),61.98),
];

for (let index = 0; index < APSE_ARC.length - 1; index++) {
  parts.push(band(APSE_ARC[index],APSE_ARC[index+1],HIGH_CENTRE,56.48,.105,.23));
}
for (let index = 0; index < WALKWAY.length - 1; index++) {
  parts.push(band(WALKWAY[index],WALKWAY[index+1],[-28.07,.3],49.67,.075,.22));
}

const cuts = [];
for (const index of [3,7,12,16]) {
  const loc = edge(APSE_ARC[index],APSE_ARC[index+1],HIGH_CENTRE);
  const inward = loc[2] * Math.PI / 180;
  // De boog loopt over meerdere gebogen muursegmenten.
  loc[0] -= .055 * Math.cos(inward);
  loc[1] -= .055 * Math.sin(inward);
  cuts.push(arch(loc,.81,52.42,54.31,54.82,.255));
}
for (const index of [1,2,3,4,5]) {
  cuts.push(arch(edge(WALKWAY[index],WALKWAY[index+1],[-28.07,.3]),.80,47.38,48.46,48.78,.18));
}

function chapelDormer(x,y,side) {
  const plan = rect(x-.59,Math.min(y,y-side*1.35),x+.59,Math.max(y,y-side*1.35));
  const angle = side === 1 ? -90 : 90;
  const peak = 59.03;
  const roof = [[1.00,-side*.36,peak-x+side*.36*y],[-1.00,-side*.36,peak+x+side*.36*y]];
  const roofFoot = 58.38;
  const n = Math.hypot(1,.36,1);
  const dormer = roof.reduce((solid,[a,b,c]) => solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n),
    prism(plan,z(roofFoot-.21),z(61.0)));
  parts.push(dormer);
  cuts.push(arch([x,y,angle],.57,58.52,58.74,58.96,.105,true));
}

for (const [wall, side, lower, lowerY] of [[-6.571,-1,50.43,-8.23],[7.527,1,50.43,8.925]]) {
  const rotation = side === 1 ? -90 : 90;
  for (const x of [-23.66,-20.83,-18.0,-15.17,-12.34,-9.51]) {
    chapelDormer(x,side === 1 ? 5.27 : -4.36,side);
  }
  for (const x of [-20.25,-17.48,-14.71,-11.94,-9.17,-6.40]) {
    cuts.push(arch([x,wall,rotation],1.09,50.82,53.42,54.05,.26));
    if (x < -6) cuts.push(arch([x,lowerY,rotation],.74,47.02,lower-1.42,lower-.96,.17));
  }
  const shortWall = side === 1 ? 6.50 : -5.58;
  for (const x of [-26.90,-25.63,-24.39]) {
    cuts.push(arch([x,shortWall,rotation],.78,53.54,55.23,55.70,.22));
  }
  const facades = side === 1 ? [[-27.75,11.41],[-21.98,11.40]] : [[-27.716,-10.657],[-22.008,-10.657]];
  cuts.push(arch(edge(facades[0],facades[1],[-24.8,side*8.6]),1.03,47.24,49.01,49.66,.19));
  const a = [-21.06,wall], b = [-5.98,wall];
  parts.push(band(a,b,[-13,0],55.82,.15,.31));
}

// Aan de straatzijde markeert de vierkante dakruiter het uiteinde van de nok.
const SPIRE_CENTER = [-24.73,.27];
const towerRing = radius => rect(SPIRE_CENTER[0]-radius,SPIRE_CENTER[1]-radius,SPIRE_CENTER[0]+radius,SPIRE_CENTER[1]+radius);
const towerForms = [
  [1.04,62.76],[.91,64.57],[.89,65.62],[.89,67.43],[1.025,67.74],[1.025,67.88],
  [.64,68.17],[.48,69.48],[.34,71.40],[.235,SPIRE_TIP],
];
for (let index = 0; index < towerForms.length - 1; index++) {
  const [radius,bottom] = towerForms[index];
  const [topRadius,top] = towerForms[index+1];
  parts.push(loft(towerRing(radius),bottom,towerRing(topRadius),top));
}
for (const [axis,side] of [[0,-1],[0,1],[1,-1],[1,1]]) {
  const position = [...SPIRE_CENTER];
  position[axis] += side * .89;
  const angle = axis === 0 ? (side === 1 ? 180 : 0) : (side === 1 ? -90 : 90);
  for (const [floor,top] of [[65.74,66.09],[66.24,66.59],[66.75,67.10]]) {
    cuts.push(square([...position,angle],.82,floor,top,.11));
  }
}

// Twee lage kloostervleugels behouden de gelijnde vierkante vensters en
// platte dakkapellen. De huidige gedeelde plattegrond blijft volledig aanwezig.
function flatDormer([x,y], across, sign, height) {
  const backX = across === 0 ? x-sign*1.76 : x;
  const backY = across === 1 ? y-sign*1.76 : y;
  const spanX = across === 0 ? 0 : .68;
  const spanY = across === 1 ? 0 : .68;
  const plan = rect(Math.min(x,backX)-spanX,Math.min(y,backY)-spanY,
    Math.max(x,backX)+spanX,Math.max(y,backY)+spanY);
  const a = across === 0 ? -sign*.14 : 0;
  const b = across === 1 ? -sign*.14 : 0;
  parts.push(roofed(plan,[[a,b,height-a*x-b*y]]));
  const angle = across === 0 ? (sign === 1 ? 180 : 0) : (sign === 1 ? -90 : 90);
  cuts.push(square([x,y,angle],.82,height-1.42,height-.34,.13));
}

for (const [wall,side] of [[24.54,1],[-23.838,-1]]) {
  const angle = side === 1 ? -90 : 90;
  for (const x of [-5.75,-3.30,-.85,1.60,4.05,6.50,8.95,11.40]) {
    const y = side === 1 ? wall : x > 7.18 ? -24.13 : wall;
    cuts.push(square([x,y,angle],1.10,47.15,49.82,.16));
    cuts.push(square([x,y,angle],1.16,51.28,54.02,.16));
  }
  for (const x of [-5.72,-2.16,1.40,4.96,8.52]) {
    flatDormer([x,side === 1 ? 22.67 : -22.04],1,side,58.81);
  }
  for (const x of [3.80,6.25,8.70,11.15]) {
    const inside = side === 1 ? 16.35 : -15.86;
    const looking = side === 1 ? 90 : -90;
    flatDormer([x,side === 1 ? 18.80 : -18.01],1,-side,58.84);
    cuts.push(arch([x,inside,looking],.96,46.84,49.14,49.62,.16));
    cuts.push(square([x,inside,looking],.92,51.97,54.02,.14));
  }
}

for (const [x,vLow,vHigh] of [[-7.22,16.47,24.54],[-7.22,-23.84,-15.82]]) {
  const center = (vLow + vHigh) / 2;
  cuts.push(arch([x,center,0],1.70,46.6,49.04,49.89,.25));
  cuts.push(arch([x,center,0],1.78,51.28,53.79,54.42,.18));
  cuts.push(oculus([x,center,0],.73,56.78,.16));
  for (const offset of [-1.43,1.43]) cuts.push(square([x,center+offset,0],.28,55.84,56.76,.10));
}

// Het achterfront aan het binnenhof werd na sloop van het ziekenhuis vrij.
const courtyard = 2.389;
cuts.push(oculus([courtyard,.47,180],.99,57.16,.22));
cuts.push(arch([courtyard,.47,180],1.69,46.48,48.91,49.58,.22));
cuts.push(square([courtyard,.47,180],.56,60.89,61.73,.12));
for (const y of [-2.43,-.98,.47,1.92,3.37]) {
  cuts.push(arch([courtyard,y,180],.79,51.73,53.56,54.02,.185));
}
for (const sign of [-1,1]) {
  for (const v of [5.66,7.23,8.80,10.37,11.94,13.51,15.08]) {
    cuts.push(arch([courtyard,sign*v,180],.79,46.94,48.86,49.28,.17));
    cuts.push(square([courtyard,sign*v,180],.73,51.32,53.55,.14));
  }
  for (const v of [7.6,11.0,14.4]) {
    flatDormer([.41,sign*v],0,1,58.93);
  }
  for (const v of [10.5,13.42,16.34]) {
    flatDormer([-3.97,sign*v],0,-1,58.59);
  }
}

const solid = union(parts).subtract(union(cuts)).simplify(.001);
const components = solid.decompose();
if (solid.status() !== "NoError" || components.length !== 1 || solid.genus() !== 0) {
  const diagnostics = components.map(component => [component.volume(),component.boundingBox()]);
  throw new Error("De kapel en de verbonden vleugels moeten één gesloten volume vormen. " + JSON.stringify([solid.status(),solid.genus(),diagnostics]));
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
    name: "Kapel Maaslandziekenhuis",
    origin: ORIGIN,
    xAxis: AXIS,
    groundOffsetMetres: 0,
    groundSamplePoints: [[-15,9.45],[-15,-8.86],[-5.9,-12],[14.37,18.48],[13.93,-18.29],[2.6,-25.15],[2.6,25.15],[-34.30,.468]],
    replacesBuildings: ["NL.IMBAG.Pand.1883100000060092"],
    description: "Voormalige Maaslandziekenhuiskapel van het Frans Klooster, met halfronde apsis, kooromgang, koperen dakruiter en verbonden kloostervleugels.",
    realWorld: {
      groundNapM: GROUND,
      chapelRoofRidgeNapM: 64.45,
      chapelEavesNapM: 55.85,
      choirRoofTopNapM: 61.98,
      wingRoofRidgeNapM: 60.14,
      roofTurretTopNapM: SPIRE_TIP,
      ahnPeakNapM: 73.745,
    },
    sources: [
      "https://sittard-geleen-dev.nl/erfgoed/GM231.pdf#page=7",
      "https://stichtingbehoudfranseklooster.nl/geschiedenis/kapel/",
      "https://stichtingbehoudfranseklooster.nl/geschiedenis/klooster/",
      "https://stichtingbehoudfranseklooster.nl/wp-content/uploads/nieuwsbrief-no-3-jg7.pdf#page=2",
      "https://www.kerkgebouwen-in-limburg.nl/kerken/sittard/kapel-en-voormalig-klooster-zusters-van-de-goddelijke-voorzienigheid-franse-klooster",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1883100000060092",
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
