import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'dorpskerk-zoeterwoude';
const origin = [94040, 459605];
const angle = 7.33 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 0.094;
const base = -0.5;
const z = nap => nap - groundNap;

function profile(from, to, silhouette) {
  return union(silhouette.slice(1).map(([right,high], i) => {
    const [left,low] = silhouette[i];
    return hull([from,to].flatMap(x => [
      [x,left,base],[x,right,base],[x,left,z(low)],[x,right,z(high)],
    ]));
  }));
}

const nave = profile(-7.20, 10.77, [[-8.40,6.50],[-2.65,11.77],[-0.35,15.59],[2.78,11.36],[8.74,6.46]]);
const transept = profile(-11.50, 12.26, [[-14.34,9.20],[-10.46,15.62],[-6.66,9.33]])
  .rotate([0,0,90]);
const choir = profile(10.43, 23.66, [[-4.58,9.60],[-0.35,15.51],[4.12,9.58]]);
const apsePlan = [[22.32,-4.47],[23.10,-4.43],[26.24,-3.52],[28.17,-1.13],
  [28.18,1.42],[26.40,3.68],[23.11,4.78],[22.20,4.70]];
const apse = union([
  prism(apsePlan,base,z(9.63)),
  hull([...ring3(apsePlan,z(9.51)),[22.34,-0.35,z(15.51)],[23.66,-0.35,z(15.5)]]),
]);

function finial(x,y,low,top) {
  return hull([...ring3(rect(x-.46,y-.46,x+.46,y+.46),z(low)),
    ...ring3(rect(x-.43,y-.43,x+.43,y+.43),z(top))]);
}

// De fronttoren staat in het westelijke gevelvlak. De top van de spits is in AHN6 gemeten.
const tx = -4.23, ty = -0.37;
const towerBase = rect(-7.23,-3.29,-1.22,2.52);
const towerTop = rect(-7.22,-3.28,-1.30,2.50);
const spireSections = [[19.0,2.86],[20.82,2.33],[24.6,1.66],[30.4,1.03],[35.8,0.46]];
const octagon = radius => circle([tx,ty],radius,8,Math.PI/8);
const spire = union(spireSections.slice(1).map(([high, small], i) => {
  const [low, large] = spireSections[i];
  return hull([...ring3(octagon(large),z(low-.02)),...ring3(octagon(small),z(high))]);
}));
const tower = union([
  prism(towerBase,base,z(11.25)),
  hull([...ring3(towerBase,z(10.9)),...ring3(towerTop,z(19.08))]),
  hull([...ring3(towerTop,z(18.64)),...ring3(rect(-7.4,-3.46,-1.11,2.68),z(19.08)),
    ...ring3(rect(-7.4,-3.46,-1.11,2.68),z(19.28))]),
  spire,
  finial(tx,ty,33.85,37.18),
]);

const ridges = [[10.46,-11.08,14.7,16.02],[10.46,11.88,14.7,16.04]];
const gableEnds = ridges.map(([x,y,low,top]) => hull([
  ...ring3(rect(x-.12,y-.30,x+.12,y+.30),z(low)),
  ...ring3(rect(x-.50,y-.35,x+.50,y+.35),z(top)),
]));

function niche([x,y], [nx,ny], width, sill, spring, tip, depth) {
  const ring = (dist, lift) => [[-width/2,sill],[width/2,sill],[width/2,spring+lift],
    [0,tip+lift],[-width/2,spring+lift]].map(([u,h]) =>
    [x + nx*dist - ny*u, y + ny*dist + nx*u, z(h)]);
  return hull([...ring(-depth,0),...ring(0.25,depth+0.33)]);
}
const cuts = [
  niche([-7.23,-.37],[-1,0],2.08,.22,2.25,2.88,.41),
  niche([-7.23,-.37],[-1,0],2.32,3.25,6.47,7.99,.43),
  niche([-7.22,-.37],[-1,0],1.47,15.76,17.74,18.55,.47),
  niche([-1.30,-.37],[1,0],1.44,15.76,17.74,18.55,.47),
  niche([-4.23,-3.28],[0,-1],1.43,15.76,17.74,18.55,.46),
  niche([-4.23,2.50],[0,1],1.43,15.76,17.74,18.55,.46),
  niche([10.45,-11.50],[0,-1],2.91,2.85,9.28,11.22,.47),
  niche([10.45,12.26],[0,1],2.88,2.85,9.28,11.19,.47),
];
for (const x of [-4.18,-.34,3.49]) {
  cuts.push(niche([x,-8.40],[0,-1],1.40,2.26,4.6,5.63,.37),
    niche([x,8.74],[0,1],1.40,2.26,4.6,5.63,.37));
}
for (const x of [16.12,19.40,22.17]) {
  cuts.push(niche([x,-4.58],[0,-1],1.36,3.05,7.06,8.28,.39),
    niche([x,4.12],[0,1],1.36,3.05,7.06,8.28,.39));
}
for (const [at, normal] of [
  [[27.27,-2.31],[.78,-.63]],[[28.17,.16],[1,0]],[[27.28,2.55],[.78,.63]],
]) cuts.push(niche(at,normal,1.44,3.02,6.96,8.17,.40));

const buttresses = [];
for (const [x,y,side] of [[-5.67,8.74,1],[1.55,8.74,1],[5.53,8.74,1],[-5.66,-8.40,-1],
  [1.50,-8.4,-1],[5.55,-8.4,-1],[15.11,4.11,1],[17.71,4.11,1],[20.84,4.11,1],
  [15.10,-4.56,-1],[17.72,-4.56,-1],[20.84,-4.56,-1]]) {
  const low = rect(x-.50,y-.27+(side<0?-.62:0),x+.50,y+.27+(side>0?.62:0));
  const high = rect(x-.40,y-.23+(side<0?-.17:0),x+.40,y+.23+(side>0?.17:0));
  buttresses.push(hull([...ring3(low,base),...ring3(high,z(x>14?7.20:5.75))]));
}

const church = union([nave,transept,choir,apse,tower,...gableEnds,...buttresses])
  .subtract(union(cuts)).simplify(0.00015);
const unsupported = downFaces(church,base).filter(face => face.area > .01);
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0 || unsupported.length) {
  throw new Error(JSON.stringify({status:church.status(),genus:church.genus(),
    parts:church.decompose().map(part => part.boundingBox()),unsupported}));
}
await writeLandmark({
  slug, base, nodes:[['building:kerk',church]],
  catalog:{
    name:'Dorpskerk (Zoeterwoude)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-8.2,-4],[-8.2,4],[1,-10],[2,10],[25,-5.7]],
    replacesBuildings:['NL.IMBAG.Pand.0638100000366691'],
    description:'Laatgotische kruiskerk met vierkante westtoren, slanke achtzijdige spits en vijfzijdige koorsluiting.',
    realWorld:{address:'Dorpsstraat 17, Zoeterwoude',buildYearApprox:1475,monumentNumbers:[41034,41035],
      groundNapM:groundNap,naveRidgeNapM:15.59,highestDsmNapM:36.03},
    sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/41034',
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/41035',
      'https://dorpskerkzoeterwoude.protestantsekerk.net/geschiedenis_van_de_dorpskerk_1/',
      'https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk_%28Zoeterwoude-Dorp%29',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0638100000366691',
      'https://www.ahn.nl/dataroom'],
  },
});
