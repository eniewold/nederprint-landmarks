// Clarissenklooster en dubbelkapel, Lange Nieuwstraat 191 in Tilburg.
// De lokale x-as volgt de straatgevel, de positieve y-as loopt naar de tuin.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'clarissenklooster-tilburg';
const origin = [133818, 397204];
const angle = -6.88 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 13.82;
const base = -0.50;
const z = nap => nap - groundNap;
const outside = [
  [-13.65,-24.22],[-15.04,-24.22],[-15.06,-31.37],[-10.09,-31.38],
  [-10.15,-29.18],[-9.74,-28.82],[-7.29,-28.87],[-6.82,-29.28],
  [-6.51,-28.92],[-7.01,-28.48],[-6.99,-27.46],[-6.62,-27.62],
  [-6.19,-27.58],[-5.86,-27.39],[-5.62,-27.04],[-5.55,-26.60],
  [-5.75,-26.16],[-4.63,-26.19],[-4.31,-26.47],[-3.99,-26.10],
  [-4.34,-25.80],[11.55,-25.81],[11.54,-28.01],[15.37,-28.03],
  [15.37,-26.22],[15.55,-26.22],[15.55,-25.78],[16.11,-25.78],
  [15.93,24.63],[-6.00,24.66],[-6.00,26.33],[-6.85,27.92],
  [-8.43,28.88],[-10.49,28.83],[-11.99,27.99],[-12.78,26.34],
  [-12.82,-0.43],[-15.05,-0.43],[-15.06,-2.82],[-15.16,-2.83],
  [-15.17,-4.83],[-16.48,-4.83],[-16.49,-10.75],[-14.72,-10.75],
  [-14.73,-14.70],[-12.81,-14.70],[-12.82,-22.84],[-13.65,-22.83],
];
const outer = prism(outside, base, z(53));
const frontCourt = [[-3.58,-18.41],[-3.58,-15.12],[-1.12,-15.12],[-1.12,-10.93],
  [-3.57,-10.93],[-3.57,-5.91],[8.93,-5.92],[8.96,-18.42]];
const rearCourt = [[-3.06,12.28],[6.87,12.27],[6.86,3.27],[-3.07,3.28]];
const courtAir = union([prism(frontCourt,base-.5,z(55)),prism(rearCourt,base-.5,z(55))]);

function roofed(plan, planes) {
  let solid = prism(plan, base, z(55));
  for (const [a,b,c] of planes) {
    const n = Math.hypot(a,b,1);
    solid = solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  }
  return solid;
}
const range = (x0,y0,x1,y1,planes) => roofed(rect(x0,y0,x1,y1), planes);

// Kloostervleugels met drie dwarsnokken en twee verschillende hofprofielen.
const streetWing = range(-6.43,-26.30,16.22,-17.20,[
  [-.002,1.023,47.812],[.001,-1.035,2.566],[-.99,-.006,37.226],
]);
const eastFront = range(8.13,-26.02,16.20,-2.30,[
  [.993,.007,13.333],[-.990,-.006,37.226],[-.002,1.023,47.812],
]);
const eastRear = range(6.75,-2.49,16.20,21.98,[
  [1.029,.009,11.973],[-.990,-.006,37.226],[.003,-1.012,43.510],
]);
const westRear = range(-13.49,-6.00,-3.02,21.87,[
  [1.002,.006,34.422],[-1.012,-.003,15.165],[.003,-1.012,43.510],
  [0,1.30,32.82],
]);
const middleWing = range(-12.92,-7.33,15.98,1.01,[
  [0,1.082,27.508],[0,-1.089,22.218],[1.10,0,35.10],[-.990,-.006,37.226],
]);
const backWing = range(-13.02,14.58,16.08,22.06,[
  [.002,1.032,5.914],[.003,-1.012,43.510],[1.002,.006,34.422],[-.990,-.006,37.226],
]);
const cloisterGalley = [
  range(-6.14,.55,8.84,3.48,[[-.002,-.496,19.439]]),
  range(-6.17,2.13,-2.98,15.17,[[-.506,-.003,15.962]]),
  range(6.71,1.92,8.85,15.09,[[.507,.003,14.446]]),
  range(-6.17,12.09,8.82,15.41,[[-.003,.507,11.470]]),
];
const gardenWing = range(-12.94,21.43,16.08,27.03,[[.003,-.427,27.124]]);
const gardenBay = range(-12.94,21.71,-5.85,29.03,[
  [-.853,-.038,13.167],[.854,-.020,29.558],[-.249,-1.113,47.510],
]);
const flatAdditions = [
  range(-15.23,-4.88,-12.55,-.40,[[0,0,16.78]]),
  range(-16.52,-10.85,-11.89,-4.67,[[0,0,17.98]]),
  range(-15.09,-31.41,-10.04,-22.75,[[0,0,17.35]]),
];

// Openbare kapel met driezijdig koor, gevolgd door de lagere zusterkapel.
const nave = roofed([
  [-13.52,-27.69],[-3.40,-27.69],[-3.40,-7.36],[-6.72,-4.66],
  [-8.82,-4.65],[-12.83,-7.83],[-13.52,-8.32],
],[
  [1.192,.011,38.964],[-1.186,-.008,18.023],[-.018,-1.733,14.094],
  [1.042,-1.328,26.843],[-1.003,-1.500,7.808],
]);
const transept = range(-14.79,-15.13,-1.07,-10.84,[
  [.068,1.350,41.220],[.058,-1.355,6.20],
]);
const sisterChapel = range(-12.93,-5.71,-5.75,4.52,[
  [1.002,.006,34.422],[-1.012,-.003,15.165],
]);

const foundation = prism(outside,base,z(16.22));
const roofAndWalls = union([foundation,nave,transept,sisterChapel,
  streetWing,eastFront,eastRear,westRear,middleWing,backWing,
  ...cloisterGalley,gardenWing,gardenBay,...flatAdditions]).intersect(outer).subtract(courtAir);

// De voorhallen en de topgevels onderbreken de lange kloostergevel.
const mainPortal = range(11.54,-28.02,15.38,-25.75,[[.003,.573,33.235]]);
const entranceGable = range(11.55,-26.28,15.46,-24.02,[
  [1.62,0,2.69],[-1.62,0,46.25],
]);
const rectorPortal = range(-3.73,-26.65,-1.82,-25.53,[
  [1.32,0,23.80],[-1.32,0,16.23],
]);

const [tx,ty] = [-8.54,-27.21];
const towerPlan = (inset = 0) => rect(-10.14+inset,-28.88+inset,-6.95-inset,-25.48-inset);
const squareLoft = (a,b,lower,higher) => hull([
  ...ring3(towerPlan(a),z(lower)),...ring3(towerPlan(b),z(higher)),
]);
const tower = union([
  prism(towerPlan(),base,z(28.55)),
  squareLoft(.02,.10,28.30,29.00),
  prism(towerPlan(.10),z(28.98),z(35.26)),
  hull([...ring3(towerPlan(.14),z(34.86)),...ring3(towerPlan(-.12),z(35.37)),
    ...ring3(towerPlan(-.12),z(35.55))]),
]);
const oct = r => circle([tx,ty],r,8,Math.PI/8);
const spire = union([
  hull([...ring3(towerPlan(-.10),z(35.50)),...ring3(oct(1.13),z(36.63))]),
  hull([...ring3(oct(1.12),z(36.54)),[tx,ty,z(45.03)]]),
]);

const [stairX,stairY] = [-6.42,-26.76];
const stairRing = r => circle([stairX,stairY],r,12,Math.PI/12);
const stairTower = union([
  prism(stairRing(.90),base,z(28.02)),
  hull([...ring3(stairRing(.83),z(27.78)),...ring3(stairRing(.99),z(28.15)),
    [stairX,stairY,z(30.58)]]),
]);

function pier(x,y,width,length,dirs,top) {
  const rad = dirs * Math.PI / 180;
  const [cos,sin] = [Math.cos(rad), Math.sin(rad)];
  const plan = (w,l) => rect(-w/2,-.33,w/2,l).map(([u,v])=>[x+u*cos-v*sin,y+u*sin+v*cos]);
  return union([
    prism(plan(width,length),base,z(top-1.11)),
    hull([...ring3(plan(width,length),z(top-1.18)),...ring3(plan(width*.95,.03),z(top))]),
  ]);
}
const supports = [
  pier(-9.92,-28.66,.94,.56,135,21.73),pier(-7.09,-28.65,.92,.54,225,21.76),
  pier(-9.92,-28.56,.90,.48,135,29.09),pier(-7.10,-28.59,.90,.44,225,29.09),
  pier(-14.35,-14.59,.90,.57,136,20.92),pier(-14.36,-10.93,.90,.52,48,20.76),
  pier(-1.38,-14.88,.90,.54,225,20.99),pier(-1.38,-11.15,.90,.47,-46,20.82),
];

function niche([x,y],[nx,ny],width,sill,spring,apex,depth=.34) {
  // Twee doorsneden van een blinde spitsboog, met een hellende bovenzijde.
  const half = width/2;
  const face = [[-half,sill],[half,sill],[half,spring],[.55*half,spring+.51*(apex-spring)],
    [0,apex],[-.55*half,spring+.51*(apex-spring)],[-half,spring]];
  const ring = (d, rise) => face.map(([u,nap],i)=>[
    x-nx*d-ny*u,y-ny*d+nx*u,z(nap-(i>1?rise:0)),
  ]);
  return hull([...ring(-.30,0),...ring(depth,1.65*(depth+.30))]);
}

const details = [
  niche([tx,-28.89],[0,-1],1.68,13.92,16.83,18.02,.37),
  niche([tx,-28.89],[0,-1],1.60,18.79,22.98,24.75,.41),
  ...[-.63,0,.63].map(dx=>niche([tx+dx,-28.89],[0,-1],.43,25.39,27.13,27.59,.30)),
];
for (const [x,y,nx,ny] of [
  [tx,-28.78,0,-1],[-7.05,-27.20,1,0],[tx,-25.58,0,1],[-10.04,-27.20,-1,0],
]) {
  details.push(niche([x,y],[nx,ny],1.72,29.63,32.96,34.26,.47));
}
for (const nap of [16.22,19.21,22.30,25.15]) {
  details.push(niche([stairX,-27.64],[0,-1],.44,nap,nap+.65,nap+.97,.29));
}
for (const yy of [-23.15,-19.67,-16.53]) {
  details.push(niche([-12.82,yy],[-1,0],1.43,17.91,20.68,22.03,.39));
}
details.push(
  niche([-14.72,-12.76],[-1,0],1.38,17.23,20.40,22.48,.41),
  niche([-1.12,-12.91],[1,0],1.49,17.24,20.42,22.69,.40),
  niche([-2.77,-26.65],[0,-1],1.23,13.94,16.55,17.82,.33),
  niche([13.52,-28.02],[0,-1],1.52,13.93,15.92,16.88,.38),
  niche([13.51,-26.28],[0,-1],.92,21.34,22.36,23.62,.35),
);
for (const xx of [-.50,2.65,5.85,9.05,13.50]) {
  const y = xx>13 ? -26.28 : -25.82;
  for (const dx of [-.42,.42]) {
    details.push(niche([xx+dx,y],[0,-1],.66,17.68,19.68,20.53,.32));
    if (xx<13) details.push(niche([xx+dx,y],[0,-1],.66,14.85,16.04,16.78,.31));
  }
}
for (const yy of [-22.42,-19.03,-15.59,-12.09,-8.69,-5.19,-1.66,1.74,5.24,
  8.67,12.17,15.53,18.95]) {
  const x = 16.11 - .00357*(yy+25.78);
  details.push(niche([x,yy],[1,0],.99,14.76,16.34,16.95));
  details.push(niche([x,yy],[1,0],.91,18.09,19.53,20.18));
}
for (const yy of [-15.50,-12.60,-9.60,-7.36]) {
  details.push(niche([8.94,yy],[-1,0],.96,14.75,16.24,16.83));
  details.push(niche([8.94,yy],[-1,0],.90,18.08,19.72,20.21));
}
for (const yy of [5.15,7.81,10.44]) {
  details.push(niche([6.87,yy],[-1,0],1.06,14.76,16.26,16.88,.32));
  details.push(niche([-3.06,yy],[1,0],1.05,14.76,16.27,16.88,.32));
  details.push(niche([-12.82,yy],[-1,0],.99,17.89,19.36,20.05,.34));
}
for (const x of [-1.6,1.6,4.7,7.5,10.5,13.45]) {
  details.push(niche([x,24.65],[0,1],.98,14.65,15.82,16.32,.30));
}
const chimney = (x,y,floor,top) => prism(rect(x-.47,y-.46,x+.47,y+.46),z(floor),z(top));
const chimneys = [
  chimney(9.98,-21.96,24.52,26.65),chimney(1.38,-22.03,24.45,26.33),
  chimney(-9.26,-.97,22.92,25.50),chimney(3.21,-.83,22.20,24.88),
  chimney(12.09,6.80,23.70,26.12),
];

const model = union([roofAndWalls,mainPortal,entranceGable,rectorPortal,tower,spire,stairTower,
  ...supports,...chimneys]).subtract(union(details));
const parts = model.decompose();
// De twee open binnenhoven zijn ook in de topologie twee doorgaande gaten.
if (model.status() !== 'NoError' || model.genus() !== 2 || parts.length !== 1) {
  throw new Error('Gesloten klooster met twee hoven verwacht: '+JSON.stringify(
    [model.status(),model.genus(),parts.map(part=>[part.volume(),part.boundingBox()])]));
}
const overhangs = downFaces(model,base);
if (overhangs.length) throw new Error('Steile ondervlakken: '+JSON.stringify(overhangs));

await writeLandmark({
  slug, base, nodes: [['building:klooster',model]],
  catalog: {
    name: 'Clarissenklooster (Tilburg)',
    origin,xAxis,groundOffsetMetres:-.05,
    groundSamplePoints: [[0,-30],[17,-29],[-16,32],[-22,16],[-24,4],[-4,29],[3,29]],
    replacesBuildings: ['NL.IMBAG.Pand.0855100000393740'],
    description: 'Neogotisch Clarissenklooster met twee open binnenhoven en een dubbelkapel met hoge ingesnoerde spits.',
    realWorld: {groundNapM:groundNap,chapelRidgeNapM:28.45,towerEaveNapM:35.55,
      estimatedTowerTipNapM:45.03,bagFootprintM2:1335.96},
    sources: [
      'https://monumentenregister.cultureelerfgoed.nl/print/pdf/node/571300',
      'https://www.monumententilburg.nl/monumenten/clarissenklooster-en-kapel/',
      'https://service.pdok.nl/lv/bag/wfs/v2_0',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0855100000393740',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wmts/v1_0',
      'https://commons.wikimedia.org/wiki/Category:Clarissenklooster_(Tilburg)',
    ],
  },
});
