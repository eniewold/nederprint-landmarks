import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'ontmoetingskerk-wilnis';
const origin = [121900, 467510];
const angle = 1.65 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = -1.22;
const base = -.72;
const bag = 'NL.IMBAG.Pand.0736100000001657';
const height = nap => nap - groundNap;

function rectangle(x0, x1, y0, y1) {
  return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
}

function roofed(outline, planes, floor = base) {
  return planes.reduce((mesh, [a, b, c]) => {
    const n = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / n, b / n, -1 / n], -height(c) / n);
  }, prism(outline, floor, height(18)));
}

function facade(start, end) {
  const dx = end[0] - start[0];
  const dy = end[1] - start[1];
  const length = Math.hypot(dx, dy);
  return (u, depth) => [start[0] + (u * dx + depth * dy) / length,
    start[1] + (u * dy - depth * dx) / length];
}

function opening(face, centre, profile, depth) {
  return hull(profile.flatMap(([dx, z, header]) => [-depth, .78].map(d =>
    [...face(centre + dx, d), height(z + (header ? 1.24 * d : 0))])));
}

function lintel(face, centre, width, sill, head, depth) {
  const r = width / 2;
  return opening(face, centre, [[-r, sill], [r, sill], [r, head, true], [-r, head, true]], depth);
}

function arch(face, centre, width, sill, spring, tip, depth) {
  const r = width / 2;
  const shoulder = spring + .74 * (tip - spring);
  return opening(face, centre, [[-r, sill], [r, sill], [r, spring, true], [.62*r, shoulder, true],
    [0, tip, true], [-.62*r, shoulder, true], [-r, spring, true]], depth);
}

function band(face, from, to, sill, head, projection) {
  const strip = (inside, outside) => [face(from, inside), face(to, inside),
    face(to, outside), face(from, outside)];
  return hull([
    ...ring3(strip(-.40, -.10), height(sill)),
    ...ring3(strip(-.36, projection), height(head - .12)),
    ...ring3(strip(-.36, projection), height(head)),
  ]);
}

function buttress(face, u, width, foot, head) {
  const section = [[-.29,base],[foot,base],[foot,height(head)-1.12],[-.18,height(head)]];
  return hull(section.flatMap(([depth,z]) => [
    [...face(u-width/2,depth),z],[...face(u+width/2,depth),z],
  ]));
}

const nave = roofed([[-6.44,-1.21],[1.89,-.24],[1.24,4.16],[1.11,12.67],
  [.93,14.50],[.82,18.42],[.67,21.32],[.21,21.73],[-7.47,21.69],
  [-7.79,21.16],[-7.53,18.02],[-7.55,15.75],[-7.36,14.18],[-7.28,.32]],
  [[.956,.050,11.366],[-.971,-.047,6.557],[-.038,.952,6.062]]);
const transept = roofed([[-9.89,3.70],[-7.49,3.17],[-1.62,3.17],
  [4.56,3.72],[4.04,12.70],[3.07,12.65],[1.02,14.42],[-.99,13.43],
  [-7.36,14.18],[-9.16,12.03],[-10.27,11.98]],
  [[-.040,.959,1.057],[.036,-.959,16.876]]);
const westEntrance = roofed([[-11.08,1.98],[-10.988,-.83],[-6.75,-.64],[-7.30,.76],
  [-7.65,3.22],[-9.88,3.70]], [[.056,-.974,4.242],[-.045,.917,2.91]]);
const link = roofed([[-11.19,-12.20],[-7.24,-12.16],[8.65,-11.33],[7.91,2.61],
  [7.23,3.27],[5.15,3.17],[4.55,3.73],[1.10,4.2],[-7.67,3.32],
  [-9.83,1.94],[-11.07,1.98],[-10.91,-1.92],[-10.45,-1.90],[-10.30,-9.64],
  [-11.30,-9.70]], [[-.002,-.001,2.614]]);

const rearBays = [
  { wall:[[-10.82,-21.39],[-5.46,-21.085]], back:[[-11.219,-11.68],[-5.74,-11.84]],
    planes:[[.999,.042,13.675],[-.936,-.031,-3.391]], centre:2.79 },
  { wall:[[-5.60,-21.094],[-.65,-20.806]], back:[[-5.94,-11.85],[-1.04,-11.35]],
    planes:[[1.009,.044,8.944],[-.970,-.043,.842]], centre:2.43 },
  { wall:[[-.80,-20.816],[4.16,-20.525]], back:[[-1.22,-11.37],[3.80,-11.17]],
    planes:[[1.011,.044,4.090],[-.968,-.042,5.514]], centre:2.42 },
  { wall:[[4.00,-20.535],[9.15,-20.24]], back:[[3.60,-11.24],[8.61,-10.85]],
    planes:[[1.007,.046,-.738],[-.934,-.040,9.963]], centre:2.44 },
];
const schakel = rearBays.map(({wall,back,planes}) => roofed([...wall,...[...back].reverse()],planes));

const front = facade([.21,21.73],[-7.47,21.69]);
const sideEast = facade([.93,14.50],[.67,21.32]);
const sideWest = facade([-7.79,21.16],[-7.36,14.18]);
const transeptEast = facade([4.56,3.72],[4.04,12.70]);
const transeptWest = facade([-10.27,11.98],[-9.89,3.70]);
const transeptNorthWest = facade([-7.36,14.18],[-9.16,12.03]);
const transeptNorthEast = facade([3.07,12.65],[1.02,14.42]);
const linkEast = facade([8.65,-11.33],[7.91,2.61]);
const westDoor = facade([-11.08,1.98],[-10.988,-.83]);
const cornerPiers = [
  buttress(front,2.34,.93,.52,6.20),buttress(front,5.33,.93,.51,6.25),
  buttress(front,.41,.82,.39,4.51),buttress(front,7.27,.83,.37,4.62),
  ...[2.0,5.37].map(u => buttress(sideEast,u,.93,.59,4.45)),
  ...[2.29,5.95].map(u => buttress(sideWest,u,.93,.54,4.43)),
];
const ledges = [
  band(sideEast,.49,6.36,4.38,4.98,.20),
  band(sideWest,.20,6.64,4.36,4.98,.21),
];

const cuts = [
  arch(front,3.84,1.85,-.91,1.11,2.25,.62),
  arch(front,3.32,.93,3.07,5.63,6.05,.43),
  arch(front,4.37,.93,3.07,5.63,6.05,.43),
  arch(front,3.84,.93,6.78,7.16,7.48,.29),
  lintel(westDoor,1.43,1.43,-1.25,1.24,.39),
];
for (const centre of [1.01,2.01,5.67,6.67]) {
  cuts.push(arch(front,centre,.90,1.01,3.43,3.84,.42),
    arch(front,centre,.90,-.23,.38,.72,.35));
}
for (const face of [sideEast,sideWest]) {
  for (const centre of [1.10,3.53,4.67,6.52]) {
    cuts.push(arch(face,centre,.94,.52,3.39,3.86,.42));
  }
}
for (const face of [transeptEast,transeptWest]) {
  for (const centre of [2.77,4.03,5.29,6.55]) {
    cuts.push(arch(face,centre,.99,.35,4.16,4.85,.45));
  }
}
for (const face of [transeptNorthEast,transeptNorthWest]) {
  cuts.push(arch(face,.87,.94,.17,2.85,3.32,.38), arch(face,1.98,.94,.17,2.85,3.32,.38));
}

for (const {wall,centre} of rearBays) {
  const face = facade(...wall);
  cuts.push(lintel(face,centre,1.70,-1.29,.91,.46),
    opening(face,centre,[[-.99,1.15],[.99,1.15],[1.55,2.30,true],
      [0,4.27,true],[-1.55,2.30,true]],.34));
}
for (const centre of [2.29,5.08,9.01,12.1]) {
  cuts.push(lintel(linkEast,centre,1.69,-.38,1.65,.35));
}

const towerX = -3.60;
const towerY = 20.86;
function square(cx,cy,r) {
  return rectangle(cx-r,cx+r,cy-r,cy+r);
}
function octagon(cx,cy,r) {
  const k = .50*r;
  return [[cx-r,cy-k],[cx-k,cy-r],[cx+k,cy-r],[cx+r,cy-k],
    [cx+r,cy+k],[cx+k,cy+r],[cx-k,cy+r],[cx-r,cy+k]];
}
const lanternBase = hull([
  ...ring3(square(towerX-.006,towerY+.011,.20),height(8.48)),
  ...ring3(square(towerX-.006,towerY+.011,.73),height(9.39)),
  ...ring3(square(towerX-.006,towerY+.011,.68),height(9.63)),
]);
const lantern = prism(square(towerX,towerY,.62),height(9.48),height(10.73));
const spireFoot = hull([
  ...ring3(square(towerX+.014,towerY+.009,.55),height(10.33)),
  ...ring3(square(towerX+.014,towerY+.009,.79),height(10.68)),
  ...ring3(octagon(towerX,towerY,.53),height(11.45)),
]);
const spire = hull([
  ...ring3(octagon(towerX-.009,towerY-.008,.50),height(11.25)),
  [towerX,towerY,height(15.09)],
]);
const tw = towerX-.62;
const te = towerX+.62;
const ts = towerY-.62;
const tn = towerY+.62;
for (const face of [facade([te,tn],[tw,tn]),facade([tw,tn],[tw,ts]),
  facade([tw,ts],[te,ts]),facade([te,ts],[te,tn])]) {
  cuts.push(lintel(face,.62,.90,9.63,10.35,.105));
}

const building = union([nave,transept,westEntrance,link,...schakel,...cornerPiers,
  ...ledges,lanternBase,lantern,spireFoot,spire]).subtract(union(cuts));
const overhangs = downFaces(building, base);
console.log('Overhang',overhangs,'verbonden delen',building.decompose().length,'genus',building.genus());
if (building.decompose().length !== 1 || building.genus() !== 0 || overhangs.length > 0) {
  throw new Error('Controleer openingen, verbonden delen en steunvrije onderkanten');
}

await writeLandmark({
  slug, base, nodes: [['building:kerk',building]], catalog: {
    name: 'Ontmoetingskerk (Wilnis)', origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-6.48,23.01],[-1.43,23.05],[.35,23.03],[2.32,22.62],
      [2.70,18.30],[-9.20,17],[-12,10],[5,13],[9,-5]],
    replacesBuildings: [bag],
    description: 'Gereformeerde kerk uit 1912 met boogportaal en slanke dakruiter, verbonden met De Schakel en zijn vier lagere achtergevels.',
    realWorld: {
      address: 'Dorpsstraat 20, Wilnis', monument: 511963, construction: '1911–1912',
      bagRegisteredYear: 1912, bagFootprintM2: 679.19, groundNapM: groundNap,
      ridgeNapM: 9.04, nearSpirePeakAhn4NapM: 14.72, spirePeakNapM: 15.09,
    },
    sources: ['https://monumentenregister.cultureelerfgoed.nl/monumenten/511963',
      'https://pknontmoetingskerkwilnis.nl/web/pagina/historie',
      'https://www.pknontmoetingskerkwilnis.nl/web/album/schilderen-van-de-schakel-12-mei-2020',
      'https://reliwiki.nl/index.php/Wilnis,_Dorpsstraat_20_-_Ontmoetingskerk',
      'https://commons.wikimedia.org/wiki/Category:Ontmoetingskerk,_Wilnis',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0736100000001657',
      'https://www.ahn.nl/ahn-viewer'],
  },
});
