import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'domkerk-de-lier';
const origin = [76729, 443506.8];
const angle = 7.25 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = -0.10;
const base = -0.36;
const z = nap => nap - groundNap;

// Hoogtes in NAP. De knikken in het schip volgen de aansluiting van de zijbeuken.
function roofProfile(from, to, silhouette, fall = 0) {
  return union(silhouette.slice(1).map(([right, high], i) => {
    const [left, low] = silhouette[i];
    return hull([
      [from, left, base], [from, right, base],
      [to, left, base], [to, right, base],
      [from, left, z(low)], [from, right, z(high)],
      [to, left, z(low - fall)], [to, right, z(high - fall)],
    ]);
  }));
}

const nave = roofProfile(4.28, 32.10, [
  [-8.50, 7.57], [-5.64, 10.37], [-0.11, 17.68], [5.26, 10.73], [9.15, 7.59],
], 0.18);
const choir = roofProfile(31.82, 44.80, [[-4.41, 10.68], [0.46, 17.39], [5.28, 10.77]], 0.14);
const apsePlan = [[44.64,-4.40],[46.09,-3.82],[48.77,-1.62],[48.80,2.52],[45.08,5.25],[44.64,5.28]];
const apse = union([
  prism(apsePlan, base, z(10.60)),
  hull([...ring3(apsePlan, z(10.50)), [44.64,.46,z(17.25)], [45.00,.46,z(17.09)]]),
]);

// Dwarse daken met eigen nok; de binnenste stukken lopen door tot in het koor.
const northTransept = roofProfile(4.84, 10.62, [[31.58,6.57],[34.60,11.06],[37.58,6.65]])
  .rotate([0,0,-90]).mirror([0,1,0]);
const southTransept = roofProfile(-10.68, -4.43, [[31.42,6.74],[34.35,11.10],[37.66,6.12]])
  .rotate([0,0,-90]).mirror([0,1,0]);
const northAnnex = hull([
  ...ring3([[37.34,5.05],[44.88,5.04],[48.87,3.54],[47.08,10.18],[37.34,10.20]], base),
  [37.34,5.05,z(5.83)], [44.88,5.04,z(5.72)], [48.87,3.54,z(4.30)],
  [47.08,10.18,z(3.49)], [37.34,10.20,z(3.50)],
]);
const southSacristy = roofProfile(-11.68,-5.43, [[36.74,4.76],[39.24,7.63],[41.48,4.75]])
  .rotate([0,0,-90]).mirror([0,1,0]);

function rectangularHip([x0, y0, x1, y1], eave, peak, ridgeInsets) {
  const centre = (y0 + y1) / 2;
  const outline = rect(x0, y0, x1, y1);
  return union([
    prism(outline, base, z(eave)),
    hull([...ring3(outline, z(eave - .06)),
      [x0 + ridgeInsets[0], centre, z(peak)], [x1 - ridgeInsets[1], centre, z(peak)]]),
  ]);
}
const southEntrance = rectangularHip([16.44,-10.74,19.36,-8.33],3.72,5.31,[1.22,1.22]);

function taperedBox(lower, upper, low, high) {
  return hull([...ring3(lower, z(low)),...ring3(upper, z(high))]);
}

// De westtoren helt onderaan; de geledingen zijn telkens rechter opgemetseld.
const towerFoot = rect(-4.83, -4.13, 4.65, 4.80);
const towerShoulder = rect(-4.58, -4.26, 4.75, 4.80);
const secondTier = rect(-4.49, -4.23, 4.79, 4.82);
const bellTier = rect(-4.23, -4.08, 4.53, 4.61);
const parapet = rect(-4.61, -4.46, 4.91, 4.99);
function band(lower, upper, start, shoulder, top) {
  return hull([...ring3(lower,z(start)),...ring3(upper,z(shoulder)),...ring3(upper,z(top))]);
}
const tower = union([
  prism(towerFoot, base, z(.18)),
  taperedBox(towerFoot, towerShoulder, .12, 9.70),
  taperedBox(towerShoulder, secondTier, 9.55, 19.74),
  prism(bellTier, z(19.51), z(29.08)),
  band(rect(-4.49,-4.19,4.65,4.69),rect(-4.78,-4.55,5.02,5.12),8.83,9.57,9.82),
  band(rect(-4.42,-4.16,4.70,4.75),rect(-4.73,-4.47,5.04,5.09),18.86,19.53,19.77),
  band(bellTier,parapet,28.39,29.09,29.43),
]);
const stairPlan = [[.85,-4.01],[.99,-4.73],[1.49,-5.69],[3.14,-5.71],[3.51,-5.21],[3.54,-4.12]];
const roundStair = circle([2.24,-4.30],1.39,12,Math.PI/12);
const stairTurret = union([
  prism(stairPlan,base,z(15.61)),
  taperedBox(stairPlan,roundStair,15.10,15.67),
  prism(roundStair,z(15.59),z(22.33)),
  hull([...ring3(roundStair,z(22.22)),[2.26,-4.28,z(24.56)]]),
]);

function pier(x, y, side, width, reach, height) {
  const skirt = side * reach;
  const cap = side * (reach - .34);
  const low = rect(x-width/2, y + Math.min(-.20,skirt), x+width/2, y + Math.max(.20,skirt));
  const high = rect(x-width*.46, y + Math.min(-.18,cap), x+width*.46, y + Math.max(.18,cap));
  return union([prism(low,base,z(height-.94)),taperedBox(low,high,height-.99,height)]);
}
const buttresses = [];
for (const x of [4.88,10.37,15.46,20.68,25.79,30.77]) {
  buttresses.push(pier(x,9.12,1,.91,1.09,6.43));
  buttresses.push(pier(x,-8.46,-1,.91,1.08,6.35));
}
for (const [at, normal, width, foot, head] of [
  [[-.89,-4.06],[0,-1],.92,.59,8.42], [[1.50,4.79],[0,1],.92,.61,8.60],
  [[-1.42,4.79],[0,1],.92,.61,8.60], [[-4.74,4.30],[-1,0],.92,.56,8.55],
  [[-4.76,-3.86],[-1,0],.94,.53,8.41],
]) {
  const [x,y] = at;
  const [nx,ny] = normal;
  const corners = (reach, span) => [[-.18,-span/2],[reach,-span/2],[reach,span/2],[-.18,span/2]]
    .map(([u,v]) => [x+nx*u-ny*v,y+ny*u+nx*v]);
  buttresses.push(union([
    prism(corners(foot,width),base,z(head-.77)),
    taperedBox(corners(foot,width),corners(.18,width*.87),head-.82,head),
  ]));
}

// 3D BAG en BAG omvatten ook het belendende woonpand. Neem het mee met
// zijn eigen dakvlakken, zodat vervanging van het gedeelde pand-ID het niet wist.
const linkPlan = [[42.55,-4.65],[44.43,-4.22],[46.47,-3.54],[48.15,-3.56],
  [48.78,-5.47],[47.93,-6.14],[45.18,-6.53],[43.99,-5.52]];
const houseLink = prism(linkPlan,base,z(3.43));
const housePlan = [[43.0,-8.23],[44.86,-13.02],[46.63,-16.62],[48.24,-17.16],
  [49.99,-16.61],[50.82,-14.76],[56.49,-12.67],[53.46,-4.73],[51.13,-5.13],
  [50.76,-2.36],[48.87,-2.24],[47.14,-3.14],[47.25,-5.32],[45.24,-6.82]];
const house = union([
  prism(housePlan,base,z(3.52)),
  hull([...ring3([[43.08,-8.22],[45.04,-13.32],[47.89,-12.79],[50.82,-14.76],
    [56.49,-12.67],[53.46,-4.73],[47.25,-6.16]], z(3.38)),
    [43.08,-8.22,z(7.11)],[45.04,-13.32,z(7.06)],[47.89,-12.79,z(10.11)],
    [50.82,-14.76,z(7.28)],[56.49,-12.67,z(7.34)],[53.46,-4.73,z(7.47)],
    [47.25,-6.16,z(6.39)],[47.72,-11.49,z(11.32)],[52.32,-9.77,z(11.32)]]),
  hull([...ring3([[44.95,-13.01],[46.63,-16.62],[48.24,-17.16],[49.99,-16.61],
    [50.86,-14.72],[48.21,-12.36]],base),
    [44.95,-13.01,z(7.03)],[46.63,-16.62,z(7.18)],[48.24,-17.16,z(8.06)],
    [49.99,-16.61,z(8.31)],[50.86,-14.72,z(7.31)],[48.21,-12.36,z(9.98)],
    [48.84,-16.30,z(10.45)]]),
  hull([...ring3([[47.03,-6.05],[48.54,-8.49],[50.57,-6.96],[49.88,-4.84],
    [50.76,-2.36],[48.87,-2.24],[47.14,-3.14]],z(3.39)),
    [47.03,-6.05,z(6.28)],[48.54,-8.49,z(8.93)],[50.57,-6.96,z(8.22)],
    [49.88,-4.84,z(6.71)],[50.76,-2.36,z(5.99)],[48.87,-2.24,z(5.92)],[47.14,-3.14,z(5.79)]]),
]);

// Nissen blijven blind. Aan de buitenkant loopt het nisplafond steiler op
// dan 45° ten opzichte van de printlaag, ook aan de aanzet van de boog.
function niche([x,y], [nx,ny], width, sill, spring, tip, depth) {
  const section = (dist, rise) => [
    [-width/2,sill],[width/2,sill],[width/2,spring+rise],
    [.34*width,.68*spring+.32*tip+rise],[0,tip+rise],
    [-.34*width,.68*spring+.32*tip+rise],[-width/2,spring+rise],
  ].map(([u,h]) => [x+nx*dist-ny*u,y+ny*dist+nx*u,z(h)]);
  return hull([...section(-depth,0),...section(.42,depth+.53)]);
}
const cuts = [];
for (const [side, face] of [[-1,-8.48],[1,9.14]]) {
  for (const x of [7.60,12.85,18.05,23.20,28.30]) {
    const sill = side < 0 && x === 18.05 ? 4.04 : 2.45;
    cuts.push(niche([x,face],[0,side],2.20,sill,5.19,6.84,.39));
  }
}
cuts.push(
  niche([17.90,-10.74],[0,-1],1.74,.20,2.14,2.83,.34),
  niche([34.62,10.62],[0,1],2.83,2.40,6.72,8.86,.42),
  niche([34.35,-10.69],[0,-1],2.81,2.31,6.81,8.87,.42),
  niche([40.11,-4.40],[0,-1],2.35,4.82,8.12,9.54,.37),
  niche([40.55,5.27],[0,1],1.81,5.79,8.55,9.82,.38),
  niche([43.68,5.26],[0,1],1.80,5.77,8.48,9.73,.38),
  niche([40.40,10.19],[0,1],1.22,1.05,2.24,2.53,.32),
  niche([44.24,10.19],[0,1],1.23,1.03,2.21,2.47,.31),
  niche([45.94,10.19],[0,1],1.12,.15,2.12,2.47,.31),
  niche([18.05,9.15],[0,1],1.59,.18,2.28,2.77,.35),
  niche([4.29,-6.69],[-1,0],1.55,2.05,6.45,7.99,.36),
  niche([46.60,-3.22],[.66,-.75],1.70,3.42,7.92,9.32,.36),
  niche([48.80,.43],[1,0],2.22,3.53,8.09,9.62,.39),
  niche([46.77,3.72],[.59,.81],1.72,4.24,7.85,9.33,.35),
);
for (const [at, normal] of [
  [[-4.55,.18],[-1,0]],[[.14,-4.20],[0,-1]],[[.14,4.79],[0,1]],[[4.67,.16],[1,0]],
]) {
  const [x,y] = at, [nx,ny] = normal;
  for (const offset of [-2.49,0,2.49]) {
    const wall = [x-ny*offset,y+nx*offset];
    if (ny !== -1 || offset <= 0) cuts.push(niche(wall,normal,1.62,10.14,17.92,18.83,.39));
    const belfry = [wall[0]-nx*.21,wall[1]-ny*.21];
    cuts.push(niche(belfry,normal,1.68,21.14,26.30,27.56,.54));
  }
}
cuts.push(
  niche([-4.72,.43],[-1,0],2.00,.18,2.24,3.14,.47),
  niche([-4.72,.43],[-1,0],1.82,4.36,6.86,8.14,.42),
  niche([-4.72,2.95],[-1,0],1.57,.96,6.76,8.10,.37),
  niche([-4.72,-2.29],[-1,0],1.57,.96,6.69,8.00,.37),
);
for (const side of [-1,1]) {
  const y = side<0?-4.21:4.79;
  for (const x of [-2.83,-.33,2.34]) {
    if (side<0 && x>1) continue;
    cuts.push(niche([x,y],[0,side],1.54,1.22,6.68,8.02,.37));
  }
}

// Ondiepe kom achter de borstwering; de ongeveer 1 m dikke rand blijft gesloten.
const parapetWell = prism(rect(-3.59,-3.45,3.88,3.96),z(28.48),z(31.0));
function clock([x,y], [nx,ny]) {
  const face = circle([0,24.49],1.02,20);
  const ring = (dist, drop) => face.map(([u,nap]) =>
    [x+nx*dist-ny*u,y+ny*dist+nx*u,z(nap-drop)]);
  return hull([...ring(.02,0),...ring(-.86,.97)]);
}
const clocks = union([
  clock([-4.23,.16],[-1,0]), clock([.16,-4.08],[0,-1]),
  clock([.16,4.61],[0,1]), clock([4.53,.16],[1,0]),
]);
const recesses = union(cuts).subtract(clocks);
const church = union([
  nave, choir, apse, northTransept, southTransept, northAnnex, southSacristy,
  southEntrance, tower, stairTurret, houseLink, house, ...buttresses,
]).subtract(union([recesses,parapetWell])).simplify(.00012);
const unsupported = downFaces(church,base).filter(face => face.area > .01);
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0 || unsupported.length) {
  throw new Error(JSON.stringify({
    status:church.status(), genus:church.genus(),
    parts:church.decompose().map(part => part.boundingBox()), unsupported,
  }));
}

await writeLandmark({
  slug, base, nodes:[['building:kerk-en-toren',church]],
  catalog:{
    name:'Domkerk (De Lier)', origin, xAxis, groundOffsetMetres:0,
    groundSamplePoints:[[-6.50,.5],[.4,6.20],[14.5,10.65],[28.7,-10.75],[43.1,10.85]],
    replacesBuildings:['NL.IMBAG.Pand.1783100000007630'],
    description:'Laatgotische Domkerk met stompe westtoren, driebeukig schip, lage dwarsdaken en veelhoekig koor.',
    realWorld:{
      address:'Hoofdstraat 51, De Lier', monumentNumbers:[25879,25880], groundNapM:groundNap,
      naveRidgeNapM:17.68, choirRidgeNapM:17.39, towerParapetNapM:29.43,
    },
    sources:[
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/25879',
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/25880',
      'https://www.monumentaalwestland.nl/monumenten/domkerk-en-toren/',
      'https://api1.ibabs.eu/publicdownload.aspx?id=4a114329-bcc3-4a43-ae01-497ce13126be&site=Westland#page=105',
      'https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_De_Lier',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1783100000007630',
      'https://www.ahn.nl/dataroom',
    ],
  },
});

