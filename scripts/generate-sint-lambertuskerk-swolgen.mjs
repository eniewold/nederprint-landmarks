// Sint-Lambertuskerk in Swolgen, rijksmonument 28443.
// +X volgt de schipnok vanaf de westtoren naar het driezijdige oostkoor.
import { Manifold, CrossSection, ccw, circle, flag, hull, prism, rect, ring3, scale, toStl, union, writeLandmark } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const SLUG = "sint-lambertuskerk-swolgen";
const ORIGIN = [205683, 389457];
const ROTATION = -4.3 * Math.PI / 180;
const AXIS = [Math.cos(ROTATION),Math.sin(ROTATION)];
const GROUND = 19.4803;
const BASE = -.50;
const z = nap => nap-GROUND;

// BAG-contour en lagere dakvlakken uit 3D BAG (CC BY 4.0).
const BAG = [[-19.583,-3.988], [-14.953,-4.085], [-14.995,-7.461], [-15.668,-8.225], [-15.087,-8.841], [-14.342,-8.134], [-10.09,-8.195], [-9.39,-8.909], [-8.786,-8.326], [-9.43,-7.546], [-9.468,-7.018], [-5.407,-7.057], [-5.408,-7.158], [-4.548,-7.166], [-4.548,-7.066], [-0.668,-7.103], [-0.67,-7.203], [0.191,-7.212], [0.192,-7.112], [4.479,-7.153], [4.477,-7.254], [5.325,-7.262], [5.327,-7.162], [9.385,-7.201], [9.383,-7.372], [9.793,-7.371], [9.769,-10.012], [12.711,-10.078], [12.698,-10.696], [13.495,-10.713], [13.509,-10.097], [13.978,-10.107], [13.973,-10.309], [17.701,-10.393], [20.902,-10.394], [21.004,-8.997], [21.003,-5.646], [20.539,-5.646], [20.539,-3.593], [17.195,-3.545], [16.93,-2.914], [18.43,-1.466], [19.392,-1.884], [19.798,-0.896], [18.858,-0.496], [18.824,1.623], [19.761,1.989], [19.347,2.952], [18.323,2.559], [16.943,3.967], [17.298,4.933], [16.321,5.301], [15.954,4.354], [14.205,4.358], [14.214,7.256], [14.875,7.978], [14.19,8.63], [13.413,7.83], [9.964,7.802], [9.955,8.913], [9.015,8.905], [9.025,7.786], [5.266,7.752], [5.255,8.862], [4.325,8.854], [4.337,7.725], [0.408,7.688], [0.398,8.688], [-0.441,8.68], [-0.431,7.681], [-4.38,7.642], [-4.39,8.642], [-5.239,8.634], [-5.229,7.635], [-9.344,7.59], [-9.355,8.591], [-9.485,8.59], [-9.522,11.695], [-14.628,11.715], [-14.707,8.363], [-16.839,8.419], [-17.583,7.704], [-17.669,5.678], [-19.816,5.69], [-19.883,-3.999]];
const LOW_ROOF_PATCHES = [
  {outline:[[14.3298,2.5659],[13.9948,5.7146],[14.2142,5.5436],[14.2195,7.2478],[14.8792,7.9693],[14.1954,8.6219],[13.4181,7.8223],[9.9686,7.7936],[9.9601,8.9061],[9.0201,8.8976],[9.0291,7.7781],[5.2711,7.7433],[5.2599,8.8535],[4.3307,8.8469],[4.3415,7.7165],[0.4132,7.6798],[0.4021,8.6808],[-0.4356,8.672],[-0.4266,7.6729],[-4.3749,7.6347],[-4.3858,8.6337],[-5.2346,8.626],[-5.2238,7.6281],[-9.3399,7.5813],[-9.3416,7.7918],[-12.0306,8.2905],[-12.0384,7.6602],[-13.9827,8.3784],[-14.101,6.031],[-14.1717,4.6237],[-14.1257,4.1859],[9.7824,3.9609],[9.974,2.5202]], plane:[-0.000299,-0.549644,32.252931]},
  {outline:[[10.116,-2.9566],[-9.7492,-2.8056],[-9.8211,-4.0896],[-9.8492,-4.5831],[-9.8897,-5.2982],[-9.1158,-7.029],[-5.4016,-7.0646],[-5.4031,-7.165],[-4.543,-7.1736],[-4.5425,-7.0743],[-0.6629,-7.1105],[-0.6653,-7.2109],[0.1967,-7.2193],[0.1973,-7.12],[4.4834,-7.1607],[4.4829,-7.2611],[5.3299,-7.2696],[5.3325,-7.1701],[9.3898,-7.208],[9.3886,-7.3796],[9.7186,-7.3798],[9.724,-6.3586],[13.5462,-6.4171],[13.7619,-6.5122],[14.0351,-6.4245],[14.0876,-6.4165],[14.6029,-6.2404],[14.1427,-5.5891],[14.8218,-5.5771],[14.9522,-3.6048],[13.7631,-3.5147],[13.6307,-2.3403],[10.2147,-1.815],[10.1148,-1.8205]], plane:[0.006062,0.568958,31.594574]},
  {outline:[[-9.8492,-4.5831],[-11.6681,-3.0261],[-12.1092,-3.2809],[-12.0943,-8.1736],[-10.0541,-8.2338],[-10.0458,-8.0907],[-8.9156,-8.1712],[-9.4243,-7.5536],[-9.463,-7.0251],[-9.1158,-7.029],[-9.8897,-5.2982]], plane:[-1.375854,-0.048552,14.65734]},
  {outline:[[-12.0306,8.2905],[-11.9963,11.5423],[-12.545,11.5702],[-12.5647,11.6991],[-14.623,11.7068],[-14.6954,8.6417],[-13.9827,8.3784],[-12.0384,7.6602]], plane:[1.220848,0.037482,41.28937]},
  {outline:[[16.3654,-2.6873],[16.376,-2.7617],[17.001,-2.8581],[18.3501,-1.5553],[18.3553,-1.2109],[17.0915,-1.0733],[16.4105,-2.4061]], plane:[-0.298206,0.235768,34.098535]},
  {outline:[[-14.7233,8.0781],[-15.8799,6.9762],[-15.972,5.9334],[-14.101,6.031],[-13.9827,8.3784],[-14.6954,8.6417],[-14.7019,8.3544],[-14.7683,8.3565]], plane:[-1.786148,-0.21024,8.558639]},
  {outline:[[-17.6571,5.8458],[-15.972,5.9334],[-15.8799,6.9762],[-16.9604,8.2889],[-17.5777,7.697]], plane:[1.76589,-0.526023,67.166323]},
  {outline:[[-15.8799,6.9762],[-14.7233,8.0781],[-14.7683,8.3565],[-16.8341,8.4107],[-16.9604,8.2889]], plane:[-0.055315,-2.025522,48.707079]},
  {outline:[[-9.5147,11.5072],[-10.1131,11.6899],[-10.8072,11.6919],[-10.9544,11.4892],[-11.9963,11.5423],[-12.0306,8.2905],[-9.3416,7.7918],[-9.35,8.5834],[-9.4793,8.5827]], plane:[-1.235617,0.063847,11.517341]},
  {outline:[[-19.6282,3.6649],[-14.2106,3.8476],[-14.2195,3.6724],[-14.11,3.803],[-14.1257,4.1859],[-14.1717,4.6237],[-14.101,6.031],[-15.972,5.9334],[-17.6571,5.8458],[-17.664,5.6708],[-19.7367,5.6814]], plane:[-0.000302,-0.742255,41.279415]},
  {outline:[[14.0351,-6.4245],[13.7619,-6.5122],[13.5462,-6.4171],[9.724,-6.3586],[9.7186,-7.3798],[9.7987,-7.3788],[9.7747,-10.0201],[12.7169,-10.0856],[12.7022,-10.7045],[13.4998,-10.7217],[13.5145,-10.1039],[13.9827,-10.1158],[13.9778,-10.3168],[14.5072,-10.3291],[14.5142,-10.2223],[14.3927,-9.1403],[14.0876,-6.4165]], plane:[0.009951,0.006849,22.417951]},
  {outline:[[14.8218,-5.5771],[20.5442,-5.4748],[20.5437,-3.6015],[17.1997,-3.5531],[16.9356,-2.9222],[17.001,-2.8581],[16.376,-2.7617],[16.5145,-3.723],[14.9522,-3.6048]], plane:[-0.011952,-0.006965,22.623436]},
  {outline:[[14.6029,-6.2404],[14.0876,-6.4165],[14.3927,-9.1403],[15.0075,-9.0209],[15.7961,-7.9327]], plane:[1.734058,0.004632,-0.87711]},
  {outline:[[19.393,-7.9962],[20.3268,-9.4252],[20.9575,-9.7047],[21.0082,-9.0049],[21.008,-5.6545]], plane:[-1.846763,0.03343,62.539678]},
  {outline:[[20.3268,-9.4252],[19.393,-7.9962],[15.7961,-7.9327],[15.0075,-9.0209],[14.3927,-9.1403],[14.5142,-10.2223],[14.5072,-10.3291],[17.7066,-10.4014],[20.9077,-10.4024],[20.9575,-9.7047]], plane:[0.016424,1.250089,36.134968]},
  {outline:[[-12.3312,-3.4089],[-12.6595,-3.0846],[-14.0511,-4.1961],[-14.263,-4.3645],[-14.257,-4.1775],[-14.8013,-4.1272],[-14.8355,-5.4865],[-14.9701,-5.9108],[-14.9893,-7.4697],[-15.2111,-7.72],[-14.8915,-7.7431],[-14.9154,-8.6916],[-14.337,-8.1426],[-12.0943,-8.1736],[-12.1092,-3.2809]], plane:[1.300867,-0.040379,47.0969]},
  {outline:[[-14.247,-4.1777],[-14.2553,-4.0941],[-14.2409,-3.6187],[-13.9715,-2.7741],[-14.2153,-2.7724],[-14.1957,-2.1251],[-14.4399,-2.1184],[-19.1434,-1.9957],[-19.8638,-1.9767],[-19.8786,-4.0075],[-19.5787,-3.995],[-14.9477,-4.1141],[-14.8013,-4.1272],[-14.257,-4.1775],[-14.263,-4.3645],[-14.0511,-4.1961]], plane:[0.009242,0.73266,40.200649]},
  {outline:[[20.5442,-5.4748],[14.8218,-5.5771],[14.1427,-5.5891],[14.6029,-6.2404],[15.7961,-7.9327],[19.393,-7.9962],[21.008,-5.6545],[20.5437,-5.6543]], plane:[-0.027673,-1.238807,17.088609]},
];
const FOOTPRINT = new CrossSection([ccw(BAG)]);

const NAVE_DAK = [[.01256,1.57354,35.76656],[-.014725,-1.59435,37.80718]];
const KOOR_DAK = [[-.062134,1.770633,34.47203],[.013242,-1.837665,35.36413],
  [-3.025052,.276828,84.20258],[-1.603962,-1.667867,61.22419],[-1.60,1.64,60.44]];
const NORTH_AISLE = [-.000299,-.549644,32.25293];
const SOUTH_AISLE = [.006062,.568958,31.59457];

function roofed(outline,planes) {
  const section = new CrossSection([ccw(outline)]).offset(.032,"Square").intersect(FOOTPRINT);
  const volume = Manifold.extrude(section,z(56)-BASE).translate([0,0,BASE]);
  return planes.reduce((part,[a,b,c]) => {
    const n=Math.hypot(a,b,1);
    return part.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },volume);
}

function loft(stages) {
  return union(stages.slice(1).map(([z1,p1],i) => {
    const [z0,p0] = stages[i];
    return hull([...ring3(p0,z(z0)),...ring3(p1,z(z1))]);
  }));
}

function rectangleAt([x,y],a,b=a) {
  return rect(x-a,y-b,x+a,y+b);
}

function octagon([x,y],a,b,chamfer) {
  return [[x-a,y-b+chamfer],[x-a+chamfer,y-b],[x+a-chamfer,y-b],[x+a,y-b+chamfer],
    [x+a,y+b-chamfer],[x+a-chamfer,y+b],[x-a+chamfer,y+b],[x-a,y+b-chamfer]];
}

const parts = [
  Manifold.extrude(FOOTPRINT,z(22.27)-BASE).translate([0,0,BASE]),
  roofed(rect(-14.76,-4.25,10.06,4.24),NAVE_DAK),
  roofed([[9.95,-3.76],[16.91,-3.56],[18.88,-1.43],[18.87,2.58],[17.02,4.39],[9.95,4.42]],KOOR_DAK),
];
for (const {outline,plane} of LOW_ROOF_PATCHES) parts.push(roofed(outline,[plane]));
parts.push(
  roofed(rect(-14.66,7.82,-9.41,11.72),[[1.22,.0375,41.28],[-1.236,.064,11.51]]),
  roofed(rect(-15.27,-8.19,-9.38,-3.02),[[1.301,-.0404,47.10],[-1.376,-.049,14.66]]),
  roofed(rect(-19.87,-3.998,-14.0,5.71),[[.00924,.73266,40.20065],[-.000302,-.742255,41.27942]]),
  roofed(rect(9.42,-3.94,10.10,4.081),NAVE_DAK.map(([a,b,c])=>[a,b,c+.22])),
  prism(rect(9.38,-.24,10.03,.96),z(34.15),z(38.11)),
  prism(rect(-13.33,11.62,-10.95,12.12),BASE,z(19.58)),
);

// Westtoren met afgeschuinde belforthoeken, uitlopende leiendakvoet,
// vierzijdige ingesnoerde naald en de gedrongen uivormige bekroning.
const TOWER = [-16.92,.77];
const SHANK = [-16.96,.79];
const bell = octagon(SHANK,2.98,2.92,.49);
const head = (width,cut) => octagon(TOWER,width,width,cut);
parts.push(loft([
  [36.68,octagon(SHANK,2.82,2.91,.37)],[38.58,bell],
  [45.99,bell],[46.39,octagon(SHANK,3.21,3.11,.45)],[46.46,octagon(SHANK,3.21,3.11,.45)],
  [47.05,rectangleAt(TOWER,1.56,1.47)],[47.17,rectangleAt(TOWER,1.41,1.36)],
  [49.75,rectangleAt(TOWER,.87,.85)],[52.63,rectangleAt(TOWER,.395,.39)],
  [52.91,head(.414,.11)],[53.24,head(.54,.32)],[53.55,head(.55,.32)],
  [53.82,head(.51,.28)],[54.13,head(.431,.24)],[54.45,head(.32,.17)],
  [54.59,head(.285,.14)],
]));

// Gemeten plaats van het met koper beklede dakruitertje.
const RIDER = [4.06,.77];
const turn = (w) => octagon(RIDER,w,w,w*(2-Math.SQRT2));
parts.push(loft([
  [33.75,rectangleAt(RIDER,.88,.87)],[38.11,rectangleAt(RIDER,.88,.87)],
  [38.53,turn(.65)],[39.86,turn(.74)],
  [40.26,turn(1.05)],[40.40,turn(1.01)],[40.76,turn(.67)],
  [41.39,turn(.51)],[43.26,turn(.275)],
]));
// Het lage zuidelijke schilddak draagt een korte gemetselde schoorsteen.
parts.push(prism(rectangleAt([15.86,-8.67],.283,.285),z(24.44),z(28.06)));

function sill(x0,x1,y0,y1,side,plane) {
  const points=[];
  for(const [x,y] of [[x0,y0],[x1,y1]]) {
    const h=plane[0]*x+plane[1]*y+plane[2];
    points.push([x,y-side*.18,z(h-.54)],[x,y-side*.18,z(h+.03)],
      [x,y+side*.18,z(h+.025)],[x,y+side*.125,z(h-.16)]);
  }
  return hull(points);
}
parts.push(
  sill(-9.1,13.50,7.59,7.81,1,NORTH_AISLE),
  sill(-9.0,9.28,-7.02,-7.21,-1,SOUTH_AISLE),
);

function buttress(x,y,outward,width,reach,top) {
  const profile=[[-.20,BASE],[reach,BASE],[reach,z(23.05)],
    [reach*.81,z(23.35)],[reach*.81,z(top-.69)],[.10,z(top)],[-.20,z(top)]];
  return Manifold.extrude(new CrossSection([ccw(profile)]),width)
    .transform([1,0,0,0, 0,0,1,0, 0,-1,0,0, 0,width/2,0,1])
    .rotate([0,0,outward]).translate([x,y,0]);
}
for(const [x,y,reach] of [[-9.78,7.57,.82],[-4.82,7.65,1.01],[-.021,7.69,1.01],[4.80,7.75,1.11],[9.48,7.78,1.12]]) {
  parts.push(buttress(x,y,90,.85,reach,26.50));
}
for(const [x,y] of [[-4.977,-7.066],[-.24,-7.11],[4.90,-7.16],[9.23,-7.22]]) {
  parts.push(buttress(x,y,-90,.84,.57,26.39));
}
for(const [x,y,outward,reach] of [
  [-14.85,-7.80,-132,.84],[-9.82,-7.87,-48,.98],[13.88,7.79,46,.80],
  [16.54,4.15,66,1.16],[18.60,2.37,26,1.13],[18.68,-1.30,-26,1.07],
]) parts.push(buttress(x,y,outward,.94,reach,26.62));

function dormer(x,y,side) {
  const top = side>0?33.45:32.91;
  const front=y+side*.32,back=y-side*.57;
  const p = [[x-.52,front,z(top-2.25)],[x+.52,front,z(top-2.25)],
    [x-.52,front,z(top-.40)],[x+.52,front,z(top-.40)],[x,front,z(top)],
    [x-.48,back,z(top-2.25)],[x+.48,back,z(top-2.25)],
    [x-.48,back,z(top-.39)],[x+.48,back,z(top-.39)],[x,back,z(top+.10)]];
  return hull(p);
}
for (const x of [-7.24,2.53]) {
  parts.push(dormer(x,-2.54,-1),dormer(x,3.58,1));
}

function ellipseArch(width,sill,spring,apex) {
  const r=width/2;
  const points=[[-r,z(sill)],[r,z(sill)]];
  for(let i=0;i<=14;i++){
    const t=i*Math.PI/14;
    points.push([r*Math.cos(t),z(spring+(apex-spring)*Math.sin(t))]);
  }
  return points;
}

function gothicArch(width,sill,spring,apex) {
  const half=width/2;
  const points=[[-half,z(sill)],[half,z(sill)]];
  for(let i=0;i<=16;i++) {
    const t=i/8;
    const sign=t<1?1:-1;
    const f=t<1?t:2-t;
    points.push([sign*half*Math.cos(f*Math.PI/2),z(spring+(apex-spring)*f)]);
  }
  return points;
}

function recess(profile,depth,sill,x,y,inward) {
  const overlap=.042,slope=2.02;
  return Manifold.extrude(new CrossSection([ccw(profile)]),depth+overlap)
    .transform([0,1,0,0, 0,0,1,0, 1,0,-slope,0, -overlap,0,slope*overlap,1])
    .trimByPlane([0,0,1],z(sill+.01))
    .rotate([0,0,inward])
    .translate([x,y,0]);
}

const cuts=[];
function lancet(x,y,inward, width,sill,spring,apex,depth=.55) {
  cuts.push(recess(gothicArch(width,sill,spring,apex),depth,sill,x,y,inward));
}

function rounded(x,y,inward,width,sill,spring,apex,depth) {
  cuts.push(recess(ellipseArch(width,sill,spring,apex),depth,sill,x,y,inward));
}
function flatPanel(x,y,inward,width,sill,apex,depth) {
  cuts.push(recess(rect(-width/2,z(sill),width/2,z(apex)),depth,sill,x,y,inward));
}
function oculus(x,y,inward,width,center,depth) {
  cuts.push(recess(circle([0,z(center)],width/2,24),depth,center-width/2,x,y,inward));
}

for(const [x,y] of [[-7.28,7.655],[-2.413,7.717],[2.33,7.762],[7.20,7.811],[11.68,7.836]]) {
  lancet(x,y,-90,1.84,21.70,25.30,26.50);
}
for(const [x,y] of [[-7.21,-7.054],[-2.56,-7.102],[2.39,-7.156],[6.92,-7.194],[11.72,-7.27]]) {
  lancet(x,y,90,1.76,21.82,25.18,26.50);
}
lancet(-12.15,-8.18,90,1.92,21.91,25.62,27.12,.64);
rounded(-12.13,11.755,-90,2.13,19.65,22.62,23.12,.62);
rounded(-12.13,11.755,-90,2.45,19.65,22.80,23.31,.24);

lancet(15.06,4.382,-90,1.55,22.92,25.90,27.63);
lancet(17.66,3.318,-136,1.40,22.89,25.77,27.42);
lancet(18.86,.52,180,1.75,22.74,25.95,27.53);
lancet(17.71,-2.23,136,1.44,22.92,25.84,27.36);
lancet(15.2,-3.57,90,1.42,22.91,25.97,27.44);

for (const x of [11.03,12.25]) rounded(x,-10.12,90,.64,20.56,21.3,21.55,.29);
for (const x of [16.14,18.64]) flatPanel(x,-10.438,90,1.19,20.58,22.91,.37);
flatPanel(21.026,-7.40,180,1.06,19.63,21.89,.38);
rounded(20.567,-4.32,180,.85,19.78,21.42,21.65,.32);

rounded(-19.88,.60,0,1.22,29.03,31.72,32.57,.38);
lancet(-16.41,-4.015,90,1.46,29.53,32.34,33.20,.33);
for(const [x,y,inward] of [[-17.51,7.44,0],[-13.96,6.32,180],[-15.72,8.42,-90]]) {
  rounded(x,y,inward,.57,21.31,23.18,23.56,.31);
  rounded(x,y,inward,.57,27.31,28.59,28.98,.31);
}
for(const [outward,dist] of [[0,2.98],[90,2.92],[180,2.98],[270,2.92]]) {
  const rad=outward*Math.PI/180, c=Math.cos(rad), s=Math.sin(rad);
  for (const q of [-1.02,1.02]) {
    const x=SHANK[0]+(dist+.032)*c-q*s;
    const y=SHANK[1]+(dist+.032)*s+q*c;
    rounded(x,y,outward+180,1.48,39.10,43.68,45.10,.88);
  }
  if(outward!==180) {
    oculus(SHANK[0]+(dist+.052)*c,SHANK[1]+(dist+.052)*s,outward+180,2.67,42.38,.22);
  }
}
for(const [dx,dy,angle] of [[.76,0,180],[-.76,0,0],[0,.76,-90],[0,-.76,90]]) {
  rounded(RIDER[0]+dx,RIDER[1]+dy,angle,.72,38.77,39.20,39.55,.32);
}
for(const x of [-7.24,2.53]) {
  flatPanel(x,-2.88,90,.58,31.73,32.53,.20);
  flatPanel(x,3.93,-90,.58,32.45,33.06,.20);
}

let solid = union(parts).subtract(union(cuts)).simplify(.003);
solid = union(solid.decompose().filter(part=>part.volume()>.003)).simplify(.003);
if(solid.status()!=="NoError" || solid.decompose().length!==1) {
  throw new Error("Onbruikbare kerkgeometrie " + solid.status());
}

const PRINT_SCALES = [100, 1000];
const requestedScale = flag("--scale", undefined);
if (!Number.isFinite(scale) || scale <= 0) throw new Error("Ongeldige printschaal");

await writeLandmark({
  slug: SLUG, base: BASE, nodes: [["building:kerk",solid]],
  catalog: {
    name: "Sint-Lambertuskerk Swolgen",
    origin: ORIGIN, xAxis: AXIS, groundOffsetMetres: 0,
    groundSamplePoints: [[-14.476,-10.866],[-1.014,-9.8538],[13.2465,-12.7928],[22.3448,-7.0946],
      [21.6325,2.3787],[15.5107,10.4424],[1.4376,10.8884],[-12.2868,13.3664],[-18.8922,7.8556]],
    replacesBuildings: ["NL.IMBAG.Pand.1507100000005621"],
    description: "Laatgotisch driezijdig koor, herbouwde pseudobasiliek met westtransept, noordportaal, sacristie, vier dakkapellen, dakruiter en toren met ingesnoerde spits en uivormige bekroning.",
    realWorld: {groundNapM:GROUND, mainRidgeNapM:36.90, choirRidgeNapM:34.64, bellTowerRoofNapM:46.46,
      towerTipNapM:54.59, riderTipNapM:43.26},
    sources: [
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/28443",
      "https://www.kerkgebouwen-in-limburg.nl/kerken/swolgen/lambertus",
      "https://commons.wikimedia.org/wiki/File:Swolgen_drone_panorama.jpg",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1507100000005621",
      "https://service.pdok.nl/rws/actueel-hoogtebestand-nederland/wcs/v1_0",
      "https://api.pdok.nl/kadaster/bag/ogc/v2/collections/pand/items",
    ],
  },
});

if (requestedScale === undefined) {
  const dir = path.join(path.resolve(flag("--out",path.join(import.meta.dirname,"../models"))),SLUG);
  const otherScale = PRINT_SCALES.find(target=>target!==scale);
  const filename = SLUG+"-1-"+otherScale+".stl";
  const factor = scale/otherScale;
  const body = solid.translate([0,0,-BASE]).scale([factor,factor,factor]);
  const {buffer} = toStl(body,"NederPrint "+SLUG+" 1:"+otherScale+" mm Z-up");
  await writeFile(path.join(dir,filename),buffer);
  const manifestPath=path.join(dir,SLUG+".json");
  const manifest=JSON.parse(await readFile(manifestPath,"utf8"));
  manifest.printFiles=PRINT_SCALES.map(target=>SLUG+"-1-"+target+".stl");
  await writeFile(manifestPath,JSON.stringify(manifest,null,2));
}
