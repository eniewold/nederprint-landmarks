// Sint-Corneliuskerk, Swartbroek, J.H.J. Kayser (1924).
// +X van het noordwestelijke portaal naar de rechte zuidoostelijke koorsluiting.
import {
  Manifold, CrossSection, ccw, circle, flag, hull, prism, rect, ring3,
  scale, toStl, union, writeLandmark,
} from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const SLUG = "sint-corneliuskerk-weert";
const ORIGIN = [181858,360103];
const YAW = -66.8*Math.PI/180;
const AXIS = [Math.cos(YAW),Math.sin(YAW)];
const GROUND = 29.7498;
const BASE = -.50;
const GROUND_SAMPLES = [[-22,0],[-18,-9],[-6,-10],[3,-13],[12,-12],[21,0],[12,11],[3,12],[-8,10]];
const RIDGE = 45.84;
const TIP = 56.22;
const z = metresNap=>metresNap-GROUND;

// Kadaster/PDOK BAG (CC0) en 3D BAG (CC BY 4.0), gelezen in lokale RD-assen.
const FOOTPRINT = [
  [-18.392,-8.762],[-17.862,-8.777],[-17.845,-7.688],[-14.092,-7.620],[-14.102,-6.300],[-13.552,-6.296],
  [-13.556,-5.746],[1.293,-5.522],[1.310,-7.763],[6.498,-7.761],[8.715,-7.760],[8.701,-9.150],[15.682,-9.146],
  [15.696,-7.686],[18.016,-7.685],[18.155,6.495],[9.235,6.617],[9.243,7.157],[8.693,7.164],[8.714,8.727],
  [1.318,8.779],[1.303,6.619],[-5.947,6.568],[-5.932,7.137],[-6.486,7.132],[-6.480,6.565],[-13.594,6.550],
  [-13.600,7.135],[-14.163,7.156],[-14.179,6.619],[-17.944,6.603],[-17.941,7.066],[-18.371,7.061],[-18.364,4.264],
  [-18.359,2.706],[-18.757,2.705],[-18.753,1.896],[-18.457,1.582],[-18.182,1.586],[-18.185,-.617],[-18.486,-.612],
  [-18.791,-.912],[-18.806,-1.696],[-18.374,-1.695],[-18.39,-3.326],[-18.432,-7.152],[-19.505,-7.152],
  [-19.504,-7.713],[-18.399,-7.729],[-18.396,-8.077],
];

const footprint = prism(FOOTPRINT,BASE,z(58));
const foundation = prism(FOOTPRINT,BASE,z(32.16));

function roofOver(plan, planes) {
  let solid = prism(plan,BASE,z(58));
  for (const [a,b,c] of planes) {
    const length = Math.hypot(a,b,1);
    solid=solid.trimByPlane([a/length,b/length,-1/length],-z(c)/length);
  }
  return solid.intersect(footprint);
}

function loftBetween(lowPlan, lo, highPlan, hi) {
  return hull([...ring3(lowPlan,z(lo)),...ring3(highPlan,z(hi))]);
}

const frontA = [.00409,1.45096,41.86146];
const frontB = [.01156,-1.45761,43.20809];
const naveA = [.00576,1.47408,45.37706];
const naveB = [-.00711,-1.45775,46.26592];
const choirA = [.01034,1.45612,41.24526];
const choirB = [.00027,-1.46586,42.24534];

// Schild- en zadeldakvlakken zijn afzonderlijke bouwdelen met overlappende
// aansluitingen bij de kilgoten. Basisplan volgt de volledige BAG-contour.
const roofs = [
  roofOver([[-18.94,-4.58],[-14.265,-4.58],[-14.265,4.12],[-18.94,4.93]],[frontA,frontB]),
  roofOver(rect(-18.43,3.98,-14.23,7.20),[[1.69126,-.01183,64.26127],[-1.66627,-.00854,9.44091]]),
  roofOver([[-14.30,-6.36],[9.63,-6.30],[10.49,3.86],[10.50,6.70],[-14.30,7.19]],[naveA,naveB]),
  roofOver(rect(1.24,2.9,9.79,8.82),[[1.48056,.01045,34.12970],[-1.47287,.03402,49.52086]]),
  roofOver([ [1.24,-7.85],[8.80,-9.17],[9.59,-6.04],[9.59,-2.89],[1.24,-2.89] ],[[1.45915,-.03141,34.23980],[-1.46343,-.02900,49.36985]]),
  roofOver(rect(9.80,-3.17,18.19,3.89),[choirA,choirB]),
  roofOver(rect(8.42,3.20,18.17,6.67),[[-.00772,-.83498,39.15472]]),
  roofOver(rect(13.71,-5.70,18.20,-3.01),[[.00113,.79582,38.44755]]),
  roofOver([ [8.68,-9.18],[15.73,-9.18],[16.29,-7.70],[15.19,-5.48],[13.84,-2.33],[9.76,-2.33],[9.36,-6.55] ],
    [[1.52176,-.01430,19.96376],[-1.60327,.00404,58.40523]]),
  roofOver(rect(14.86,-7.75,18.20,-5.49),[[-.02422,.05302,34.72745]]),
];

const towerLow = [[-18.42,-7.71],[-14.09,-7.64],[-14.08,-3.57],[-18.40,-3.53]];
const towerUpper = [[-18.38,-7.55],[-14.32,-7.56],[-14.30,-3.70],[-18.37,-3.69]];
const belfryPlan = rect(-18.25,-7.48,-14.34,-3.78);
const tower = union([
  prism(towerLow,BASE,z(38.61)),
  loftBetween(towerLow,38.43,towerUpper,46.76),
  prism(towerUpper,z(45.97),z(47.29)),
  prism(belfryPlan,z(47.21),z(48.92)),
  hull([
    ...ring3(belfryPlan,z(48.14)),...ring3(rect(-18.39,-7.59,-14.27,-3.64),z(48.77)),
    ...ring3(rect(-18.40,-7.61,-14.26,-3.62),z(49.02)),
  ]),
  loftBetween(rect(-18.38,-7.58,-14.28,-3.65),48.94,rect(-17.51,-6.82,-15.13,-4.44),49.22),
  loftBetween(rect(-17.53,-6.84,-15.11,-4.42),49.18,rect(-16.73,-6.03,-15.91,-5.21),54.11),
  loftBetween(rect(-16.721,-6.021,-15.919,-5.219),54.07,rect(-16.567,-5.867,-16.073,-5.373),TIP),
]);

const buttresses = [];
for (const x of [-13.87,-6.21,8.98]) {
  const y = x>8 ? 6.56 : 6.57;
  buttresses.push(prism(rect(x-.28,y-.20,x+.28,y+.57),BASE,z(34.84)));
  buttresses.push(loftBetween(rect(x-.28,y-.20,x+.28,y+.57),34.72,rect(x-.28,y-.17,x+.28,y+.10),35.77));
}
for (const [x0,x1,y0,y1] of [
  [-18.41,-17.87,-8.78,-7.45],[-19.51,-18.20,-7.72,-7.12],[-14.13,-13.55,-6.35,-5.60],
  [-18.39,-17.91,6.45,7.08],[-18.77,-18.03,1.90,2.72],[-18.81,-18.04,-1.70,-.91],
]) {
  buttresses.push(loftBetween(rect(x0,y0,x1,y1),GROUND+BASE,rect(x0+.08,y0+.065,x1-.05,y1-.065),33.54));
}
const chimney = union([
  prism(rect(15.86,2.45,16.56,3.19),z(36.60),z(42.08)),
  loftBetween(rect(15.87,2.46,16.55,3.18),41.93,rect(15.80,2.39,16.62,3.25),42.14),
]);

function arch(width,bottom,spring,top) {
  const r=width/2;
  const points=[[-r,z(bottom)],[r,z(bottom)]];
  for (let i=0;i<=12;i++) {
    const angle=Math.PI*i/12;
    points.push([r*Math.cos(angle),z(spring+(top-spring)*Math.pow(Math.sin(angle),.74)*(1-.18*Math.abs(Math.cos(angle))))]);
  }
  return points;
}

function recess(profile,xy,rotation,depth,minNap,slope=1.72) {
  const extra=.10;
  return Manifold.extrude(new CrossSection([ccw(profile)]),depth+extra)
    .transform([0,1,0,0, 0,0,1,0, 1,0,-slope,0, -extra,0,slope*extra,1])
    .trimByPlane([0,0,1],z(minNap))
    .rotate([0,0,rotation]).translate([xy[0],xy[1],0]);
}

// Ondiep metselwerk met een afgeschuinde onderkant, geen los toegevoegd reliëf.
function relief(profile,xy,rotation,depth,slope=1.68) {
  return Manifold.extrude(new CrossSection([ccw(profile)]),depth+.16)
    .transform([0,1,0,0, 0,0,1,0, -1,0,slope,0, .16,0,-slope*.16,1])
    .rotate([0,0,rotation]).translate([xy[0],xy[1],0]);
}

const reliefs = [prism(rect(-18.45,1.43,-18.05,1.74),BASE,z(30.65))];
const recesses = [
  recess(rect(-1.07,z(29.95),1.07,z(32.70)),[-18.41,.44],0,.62,30.00),
  recess(arch(2.42,32.71,33.50,34.55),[-18.23,.44],0,.46,32.75),
  recess(circle([0,z(37.88)],.54,16),[-18.24,.44],0,.33,37.40),
  recess(arch(2.02,31.72,33.38,34.34),[18.115,.28],180,.43,31.76),
];

for (const side of [-1,1]) {
  const rotation=side===1 ? -90 : 90;
  for (const [index, centre] of [-10.15,-2.32].entries()) {
    for (const offset of [-1.52,0,1.52]) {
      const x=centre+offset;
      const wall=side===1 ? (index===0 ? 6.55 : 6.59) : (-5.64+(x+6)*.0145);
      recesses.push(recess(arch(1.36,31.98,33.29,34.92),[x,wall],rotation,.46,32.03));
    }
  }
  const front=side===1 ? [5.14,8.752] : [5.17,-7.759];
  for (const [shift,width,bottom,spring,top] of [[-1.355,.72,33.48,34.73,36.64],[0,1.75,31.85,35.81,38.47],[1.355,.72,33.48,34.73,36.64]]) {
    recesses.push(recess(arch(width,bottom,spring,top),[front[0]+shift,front[1]],rotation,.50,bottom+.04));
  }
}
for (const dx of [-1.50,0,1.50]) {
  recesses.push(recess(arch(1.13,32.26,32.63,33.88),[12.23+dx,-9.146],90,.41,32.30));
}
for (const x of [11.0,12.9,14.8,16.7]) {
  const elevation=35.95;
  recesses.push(recess(rect(-.43,z(elevation),.43,z(elevation+.71)),[x,3.64],-90,.29,elevation+.025));
}
for (const x of [11.57,14.12,16.69]) {
  recesses.push(recess(rect(-.52,z(31.48),.52,z(32.58)),[x,6.55],-90,.35,31.51));
}
for (const y of [-6.83,4.56,5.75]) {
  recesses.push(recess(rect(-.43,z(31.44),.43,z(32.59)),[18.077,y],180,.31,31.48));
}

const towerFaces = [[[-18.357,-5.65],0],[[-16.345,-7.56],90],[[-16.33,-3.71],-90], [[-14.315,-5.63],180]];
for (const [face,rotation] of towerFaces) {
  const phi=rotation*Math.PI/180;
  const [x,y]=face;
  const louvre = rotation===0 ? [-18.255,y] : rotation===90 ? [x,-7.485] : rotation===-90 ? [x,-3.775] : [-14.335,y];
  recesses.push(recess(rect(-1.24,z(47.47),1.24,z(48.42)),louvre,rotation,.40,47.50));
  reliefs.push(relief(rect(-1.00,z(47.63),1.00,z(47.80)),[louvre[0]+.29*Math.cos(phi),louvre[1]+.29*Math.sin(phi)],rotation,.115));
  if (rotation!==180) {
    reliefs.push(relief(circle([0,z(45.89)],.72,24),face,rotation,.16));
    recesses.push(recess(circle([0,z(46.04)],.49,20),[x-.16*Math.cos(phi),y-.16*Math.sin(phi)],rotation,.30,45.61,1.6));
  }
  if (Math.abs(rotation)===90) {
    recesses.push(recess(arch(.37,37.55,38.56,38.89),[x+.48,y+(rotation===-90?.18:-.14)],rotation,.42,37.58));
  }
}

// Natuurstenen omlijsting van voordeur, en het grote gemetselde koorkruis.
for (const y of [-.89,1.77]) {
  reliefs.push(relief(rect(-.34,z(29.73),.34,z(32.60)),[-18.405,y],0,.31));
}
reliefs.push(
  relief(rect(-1.70,z(32.43),1.70,z(32.87)),[-18.209,.44],0,.33),
  relief(rect(-.20,z(34.83),.20,z(40.07)),[18.122,.27],180,.27),
  relief(rect(-1.70,z(38.60),1.70,z(38.96)),[18.122,.27],180,.25),
);

// De bovenzijde van de glasreliëfs loopt oplopend terug in het metselwerk.
const body = union([foundation,...roofs,tower,...buttresses,chimney,...reliefs]).subtract(union(recesses)).simplify(.0015);
const components=body.decompose();
if (body.status()!=="NoError" || components.length!==1) throw new Error("Onverwachte topologie "+body.status()+", delen "+components.length+", genus "+body.genus());
components.forEach(component=>component.delete());

const requestedScale=flag("--scale",undefined);
await writeLandmark({
  slug:SLUG, base:BASE, nodes:[["building:kerk",body]],
  catalog:{
    name:"Sint-Corneliuskerk (Weert)",
    origin:ORIGIN, xAxis:AXIS, groundOffsetMetres:0,
    groundSamplePoints:GROUND_SAMPLES,
    replacesBuildings:["NL.IMBAG.Pand.0988100000002519"],
    description:"Expressionistische bakstenen kruiskerk uit 1924 naar Jules Kayser in Swartbroek, met een zijdelings geplaatste vierkante toren, driebeukige rechte koorsluiting, spitsboogvensters en een gemetseld kruis op de koorkop.",
    realWorld:{groundNapM:GROUND,ridgeNapM:RIDGE,estimatedSteepleTipNapM:TIP},
    sources:[
      "https://www.kerkgebouwen-in-limburg.nl/kerken/swartbroek/cornelius",
      "https://www.dbnl.org/tekst/sten009monu08_01/sten009monu08_01_0180.php",
      "https://commons.wikimedia.org/wiki/Category:Sint-Corneliuskerk_(Swartbroek)",
      "https://bagviewer.kadaster.nl/lvbag/bag-viewer/index.html#?searchQuery=0988100000002519",
      "https://3dbag.nl/nl/viewer",
      "https://www.ahn.nl/dataroom",
    ],
  },
});

if (requestedScale===undefined) {
  const dir=path.join(path.resolve(flag("--out",path.join(import.meta.dirname,"../models"))),SLUG);
  const largerScale=100;
  const filename=SLUG+"-1-"+largerScale+".stl";
  const factor=scale/largerScale;
  const stlBody=body.translate([0,0,-BASE]).scale([factor,factor,factor]);
  const {buffer}=toStl(stlBody,"NederPrint "+SLUG+" 1:"+largerScale+" mm Z-up");
  await writeFile(path.join(dir,filename),buffer);
  const manifestPath=path.join(dir,SLUG+".json");
  const manifest=JSON.parse(await readFile(manifestPath,"utf8"));
  manifest.printFiles=[SLUG+"-1-1000.stl",filename];
  await writeFile(manifestPath,JSON.stringify(manifest,null,2));
}
