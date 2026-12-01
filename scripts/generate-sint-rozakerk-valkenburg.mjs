// Sint-Rozakerk in Sibbe, rijksmonument 36839.
// Lokale +X loopt vanaf de westtoren naar het halfronde koor.
import { Manifold, CrossSection, ccw, circle, flag, hull, prism, rect, ring3,
  scale, toStl, union, writeLandmark } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const SLUG = "sint-rozakerk-valkenburg";
const ORIGIN = [185894,317146];
const ROTATION = 41.46 * Math.PI / 180;
const AXIS = [Math.cos(ROTATION),Math.sin(ROTATION)];
const GROUND = 153.7844;
const BASE = -.50;
const z = height => height-GROUND;

// BAG en gemeten 3D BAG-dakvlakken (CC BY 4.0), in lokale gebouwcoördinaten.
const BAG = [[15.45805,-10.63055],[15.46026,-3.24544],[16.72166,-2.97613],[17.70476,-2.39955],
  [18.6194,-1.59838],[19.32973,-.67807],[19.78205,.34742],[19.91271,1.40757],
  [19.80663,2.59546],[19.3155,3.72058],[18.65533,4.69212],[17.63477,5.40829],
  [16.39344,5.91385],[15.28678,6.13232],[15.40358,8.012],[14.45485,8.07091],
  [14.36804,6.6798],[10.49489,6.92052],[10.46636,11.73344],[.11494,11.8157],
  [.10877,6.53305],[-13.54058,6.53597],[-13.54024,8.04217],[-18.70287,8.04373],
  [-18.59617,4.4294],[-19.03366,4.40092],[-19.06459,-1.53505],[-18.53745,-1.5244],
  [-18.5574,-5.38177],[-13.54359,-5.38261],[-13.54328,-3.78431],[.10672,-3.78648],
  [.10606,-8.86051],[8.90387,-8.86317],[8.90332,-10.6294]];
const FOOTPRINT = new CrossSection([ccw(BAG)]);
const NAVE_PLANES = [[.003686,-.694730,166.712488],[-.000455,.686362,164.535972]];
const TRANS_WEST = [.954063,.007219,163.156083];
const TRANS_SOUTH_EAST = [-.945771,-.012463,173.195619];
const TRANS_NORTH_EAST = [-.959934,.007120,173.259832];
const CHOIR_PLANES = [[.002176,.951882,166.742760],[.025056,-.966236,169.493967]];
const SACRISTY_PLANE = [.005902,.593919,164.318437];

function belowRoof(outline, planes, exactFootprint = true) {
  let profile = new CrossSection([ccw(outline)]);
  if (exactFootprint) profile = profile.offset(.038,"Square").intersect(FOOTPRINT);
  const solid = Manifold.extrude(profile,z(186)-BASE).translate([0,0,BASE]);
  return planes.reduce((part,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return part.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },solid);
}

const lowerChurch = Manifold.extrude(FOOTPRINT.offset(.004,"Square"),z(155.946)-BASE).translate([0,0,BASE]);
const nave = belowRoof(rect(-13.66,-3.813,.38,6.56),NAVE_PLANES);
const naveTransition = belowRoof(rect(-.32,-3.82,2.50,6.54),
  [[.002107,-.700285,167.386041],[-.015840,.703742,165.174321]]);
const northTransept = belowRoof([[.07,1.45],[10.72,1.45],[10.48,11.78],[.07,11.83]],
  [TRANS_WEST,TRANS_NORTH_EAST]);
const southTransept = belowRoof([[.07,-8.89],[10.90,-8.89],[10.96,-3.57],[10.73,1.52],[.07,1.52]],
  [TRANS_WEST,TRANS_SOUTH_EAST]);
const choir = belowRoof([[5.25,-3.71],[10.94,-3.71],[15.48,-4.03],[15.48,-3.25],
  [15.32,6.19],[15.46,6.78],[14.38,6.92],[10.48,6.92],[5.29,6.54]],CHOIR_PLANES);
const vestry = belowRoof([[5.28,-8.87],[8.88,-8.88],[8.88,-10.67],[15.48,-10.67],
  [15.48,-3.248],[11.03,-3.59],[10.90,-3.59],[10.90,-8.31],[5.28,-8.31]],[SACRISTY_PLANE]);
const vestryNorthWall = belowRoof([[14.34,6.15],[15.42,6.15],[15.42,8.07],[14.32,8.10]],
  [[.0157,-.836,169.01]]);
const frontNorth = belowRoof(rect(-18.71,4.37,-13.48,8.055),[[.012490,-.550297,163.813679]]);
const frontSouth = belowRoof(rect(-18.57,-5.405,-13.48,-1.43),[[.000799,.574362,162.023610]]);
const parts = [lowerChurch,nave,naveTransition,northTransept,southTransept,choir,vestry,
  vestryNorthWall,frontNorth,frontSouth];

const APSE_X = 15.2845;
const APSE_Y = 1.4856;
const APSE_RADIUS = 4.6138;
const APSE_EAVES = 161.32;
const APSE_TOP = 166.28;
function apsePlan(r) {
  const arc = Array.from({length:37},(_,i) => {
    const a = (i-18)*Math.PI/36;
    return [APSE_X+r*Math.cos(a),APSE_Y+r*Math.sin(a)];
  });
  return [[APSE_X-.29,arc[0][1]],...arc,[APSE_X-.29,arc.at(-1)[1]]];
}
function loftBetween(low,z0,high,z1) {
  return hull([...ring3(low,z(z0)),...ring3(high,z(z1))]);
}
parts.push(prism(apsePlan(APSE_RADIUS),BASE,z(APSE_EAVES-.02)),
  hull([...ring3(apsePlan(APSE_RADIUS-.020),z(APSE_EAVES-.26)),
    ...ring3(apsePlan(APSE_RADIUS+.095),z(APSE_EAVES)),
    [APSE_X-.04,APSE_Y,z(APSE_TOP)]]),
);

const TOWER = [-19.0646,-1.536,-13.48,4.431];
const roofCentre = [-16.383,1.432];
const ROOF_START = 170.43;
const SPIRE_TIP = 183.92;
const roofRing = r => circle(roofCentre,r/Math.cos(Math.PI/8),8,Math.PI/8);
const baseTower = rect(...TOWER);
const towerEdge = rect(TOWER[0]-.102,TOWER[1]-.115,TOWER[2]+.090,TOWER[3]+.106);
const neck = roofRing(1.524);
parts.push(prism(baseTower,BASE,z(ROOF_START-.145)),
  hull([...ring3(baseTower,z(ROOF_START-.465)),...ring3(towerEdge,z(ROOF_START)),
    ...ring3(neck,z(173.82))]),
  loftBetween(neck,173.801,roofRing(1.277),175.53),
  loftBetween(roofRing(1.277),175.505,roofRing(.784),179.25),
  loftBetween(roofRing(.784),179.227,roofRing(.464),181.75),
  loftBetween(roofRing(.464),181.732,roofRing(.254),SPIRE_TIP),
);

// Gootlijsten en de opvallende pilasters langs het schip lopen af aan de onderzijde.
function trimLine(x0,y0,x1,y1,h0,h1,width,rise,inward) {
  const length = Math.hypot(x1-x0,y1-y0);
  const dx = (x1-x0)/length, dy = (y1-y0)/length;
  const nx = -dy*inward, ny = dx*inward;
  return hull([[x0+nx*.115,y0+ny*.115,z(h0-rise)],[x1+nx*.115,y1+ny*.115,z(h1-rise)],
    [x0+nx*.115,y0+ny*.115,z(h0+.055)],[x1+nx*.115,y1+ny*.115,z(h1+.055)],
    [x0-nx*width,y0-ny*width,z(h0)],[x1-nx*width,y1-ny*width,z(h1)]]);
}
parts.push(
  trimLine(-13.41,-3.784,.05,-3.786,161.95,161.95,.126,.31,1),
  trimLine(-13.42,6.535,.07,6.533,162.13,162.17,.126,.31,-1),
  trimLine(.15,-8.858,10.72,-8.858,163.21,163.21,.115,.33,1),
  trimLine(.18,11.81,10.39,11.732,163.18,163.19,.115,.33,-1),
  trimLine(9.00,-10.629,15.39,-10.630,158.38,158.41,.062,.38,1),
);

function pilaster(x,y,angle,h,reach,width) {
  const lower = rect(-.22,-width/2,reach,width/2);
  return belowRoof(lower,[[-.95,0,h]],false).rotate([0,0,angle]).translate([x,y,0]);
}
for(const x of [-12.87,-6.76,-.22]) {
  parts.push(pilaster(x,-3.776,-90,161.00,.24,.63),pilaster(x,6.527,90,160.99,.23,.63));
}
for(const [x,y,a] of [[.33,-8.845,-90],[10.59,-8.838,-90],[.32,11.793,90],[10.24,11.73,90]]) {
  parts.push(pilaster(x,y,a,163.28,.19,.61));
}

// Dakkapellen met afzonderlijke schildkapjes, geijkt aan luchtfoto en AHN.
function dormer(x,y,angle,width,depth,wallTop,peak) {
  const a = angle*Math.PI/180, ca = Math.cos(a), sa = Math.sin(a);
  const place = solid => solid.rotate([0,0,angle]).translate([x,y,0]);
  const plan = rect(-depth*.55,-width/2,depth*.45,width/2);
  const ledge = rect(-depth*.58,-width/2-.078,depth*.50,width/2+.078);
  parts.push(place(prism(plan,z(wallTop-2.95),z(wallTop-.014))),
    place(hull([...ring3(plan,z(wallTop-.214)),...ring3(ledge,z(wallTop)),
      [-depth*.27,0,z(peak)],[depth*.15,0,z(peak)]])));
  return [x+ca*depth*.45,y+sa*depth*.45,angle+180,width-.37,wallTop-.87,wallTop-.21];
}
const dormerPanels = [
  dormer(1.47,-5.46,180,1.15,1.25,165.54,165.91),
  dormer(1.45,8.21,180,1.15,1.25,165.57,165.93),
  dormer(12.32,-2.34,-90,1.12,1.21,165.29,165.79),
  dormer(12.44,5.54,90,1.12,1.21,165.36,165.81),
  dormer(12.66,-8.99,-90,1.04,1.11,159.75,160.37),
  dormer(17.65,-.86,-46,1.08,1.00,163.46,163.79),
  dormer(18.64,1.54,0,1.10,1.03,163.26,163.64),
  dormer(17.62,3.86,45,1.08,1.00,163.47,163.81),
];

const chimney = rect(14.86,-3.213,15.439,-2.607);
parts.push(prism(chimney,z(160.9),z(166.17)),
  hull([...ring3(chimney,z(166.04)),...ring3(rect(14.80,-3.27,15.50,-2.55),z(166.34)),
    ...ring3(rect(14.80,-3.27,15.50,-2.55),z(166.47))]));

function arched(width,sill,spring,tip) {
  const r = width/2;
  const profile = [[-r,z(sill)],[r,z(sill)]];
  for(let i=0;i<=12;i++) {
    const angle = i*Math.PI/12;
    profile.push([r*Math.cos(angle),z(spring+(tip-spring)*Math.sin(angle))]);
  }
  return profile;
}
function recess(profile,floor,depth,x,y,inward,slope=1.64) {
  const extra = .052;
  return Manifold.extrude(new CrossSection([ccw(profile)]),depth+extra)
    .transform([0,1,0,0,0,0,1,0,1,0,-slope,0,-extra,0,slope*extra,1])
    .trimByPlane([0,0,1],z(floor))
    .rotate([0,0,inward]).translate([x,y,0]);
}
function arch(x,y,inward,width,floor,spring,tip,depth=.31) {
  return recess(arched(width,floor,spring,tip),floor,depth,x,y,inward);
}
function roundWindow(x,y,inward,width,height,depth) {
  return recess(circle([0,z(height)],width/2,18),height-width/2+.001,depth,x,y,inward);
}
function quattrofoil(width,height) {
  return Array.from({length:32},(_,i) => {
    const a = i*Math.PI/16, r=width*(.428+.072*Math.cos(4*a));
    return [r*Math.cos(a),z(height)+r*Math.sin(a)];
  });
}
const detail = [
  arch(-19.061,1.447,0,2.58,153.86,156.064,157.401,.272),
  arch(-19.061,1.447,0,2.20,153.865,156.035,157.205,.79),
  arch(-18.696,6.006,0,.941,153.91,155.613,156.200,.38),
  arch(-18.559,-3.06,0,.968,153.91,155.588,156.126,.40),
  arch(-18.698,7.387,0,.487,154.63,155.49,155.82,.204),
  arch(-18.559,-4.47,0,.487,154.60,155.48,155.80,.204),
  recess(quattrofoil(1.335,160.61),159.94,.39,-19.061,1.432,0),
  recess(quattrofoil(1.25,162.02),161.397,.33,-16.22,-1.539,90),
  recess(quattrofoil(1.25,162.02),161.397,.33,-16.24,4.437,-90),
];
for(const x of [-9.33,-4.30]) {
  detail.push(arch(x,-3.800,90,1.43,156.06,158.26,159.045,.35),
    arch(x,6.543,-90,1.43,156.12,158.25,159.02,.35));
}
for(const [x,y,inward] of [[5.272,-8.868,90],[5.263,11.796,-90]]) {
  detail.push(arch(x,y,inward,5.72,155.20,159.16,162.12,.185));
  for (const [shift,width,spring,tip] of [[-1.866,.846,158.86,159.38],[0,2.05,159.41,160.53],[1.866,.846,158.86,159.38]]) {
    detail.push(arch(x+shift,y,inward,width,155.62,spring,tip,.45));
  }
  detail.push(arch(x,y,inward,.904,164.40,165.54,166.06,.27));
}
for(const [x,y,angle,width,sill,top] of dormerPanels) {
  detail.push(recess(rect(-width/2,z(sill),width/2,z(top)),sill,.125,x,y,angle,1.4));
}
for(const tilt of [-66,-33,0,33,66]) {
  const a = tilt*Math.PI/180, r = APSE_RADIUS+.012;
  detail.push(arch(APSE_X+r*Math.cos(a),APSE_Y+r*Math.sin(a),tilt+180,.983,
    156.49,159.16,159.81,.36));
}
for(const x of [10.63,12.31,13.98]) {
  detail.push(arch(x,-10.643,90,.711,155.40,157.098,157.455,.24));
}

for(const [x,y,inward] of [[-19.069,1.435,0],[-13.473,1.435,180],
  [-16.28,-1.545,90],[-16.28,4.440,-90]]) {
  const a = inward*Math.PI/180;
  const tx = -Math.sin(a), ty = Math.cos(a);
  for(const w of [-.534,.534]) detail.push(arch(x+w*tx,y+w*ty,inward,.805,166.73,168.665,169.221,.364));
  detail.push(roundWindow(x,y,inward,.381,169.681,.17));
}
for(const [x,y,inward] of [[-19.069,-.463,0],[-17.94,-1.545,90]]) {
  detail.push(roundWindow(x,y,inward,1.268,168.97,.145));
}

const church = union(parts).subtract(union(detail)).simplify(.001);
if (church.status()!=="NoError" || church.decompose().length!==1) {
  throw new Error(JSON.stringify([church.status(),church.decompose().map(part => part.boundingBox()),church.genus()]));
}
const PRINT_SCALES = [1000,100];
if (!Number.isFinite(scale) || scale<=0) throw new Error("Ongeldige printschaal.");
await writeLandmark({
  slug: SLUG, base: BASE, nodes: [["building:kerk",church]],
  catalog: {
    name: "Sint-Rozakerk, Sibbe",
    origin: ORIGIN, xAxis: AXIS, groundOffsetMetres: 0,
    groundSamplePoints: [[-20.907170,.123529],[-18.895454,7.686795],[-18.222310,-8.920338],
      [-7.934381,8.010655],[-8.054316,-7.228624],[4.998605,-12.088794],[14.129793,-10.815449],
      [13.194685,10.026229],[20.907170,-.123529],[19.895788,4.773114],[19.801278,-5.151153]],
    replacesBuildings: ["NL.IMBAG.Pand.0994100002019922"],
    description: "Mergelstenen Sint-Rozakerk met oudere westtoren, ingesnoerde achtzijdige spits, rondboogvensters, dwarskap en neoromaans koor met halfronde apsis uit 1927.",
    realWorld: {groundNapM:GROUND, naveRidgeNapM:165.65,transeptRidgeNapM:168.30,spireTopNapM:SPIRE_TIP},
    sources: [
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/36839",
      "https://kerksibbeijzeren.nl/historie/",
      "https://www.kerkgebouwen-in-limburg.nl/kerken/sibbe/roza",
      "https://commons.wikimedia.org/wiki/Category:Roza_de_Limakerk_(Sibbe)",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0994100002019922",
      "https://service.pdok.nl/rws/actueel-hoogtebestand-nederland/wcs/v1_0",
    ],
  },
});

if (flag("--scale",undefined)===undefined) {
  const dir = path.join(path.resolve(flag("--out",path.join(import.meta.dirname,"../models"))),SLUG);
  const largerScale = 100;
  const filename = SLUG+"-1-"+largerScale+".stl";
  const factor = scale/largerScale;
  const body = church.translate([0,0,-BASE]).scale([factor,factor,factor]);
  const {buffer} = toStl(body,"NederPrint "+SLUG+" 1:"+largerScale+" mm Z-up");
  await writeFile(path.join(dir,filename),buffer);
  const manifestPath = path.join(dir,SLUG+".json");
  const manifest = JSON.parse(await readFile(manifestPath,"utf8"));
  manifest.printFiles = PRINT_SCALES.map(target=>SLUG+"-1-"+target+".stl");
  await writeFile(manifestPath,JSON.stringify(manifest,null,2));
}
