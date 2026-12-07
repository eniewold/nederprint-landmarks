import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'sint-franciscuskerk-oudewater';
const origin = [119739, 448278];
const angle = 29.22 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 1.198;
const base = -.86;
const relative = nap => nap - groundNap;
const bag = 'NL.IMBAG.Pand.0589100000254963';

function roofed(outline, planes, floor = base) {
  return planes.reduce((mesh, [a, b, c]) => {
    const n = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / n, b / n, -1 / n], -relative(c) / n);
  }, prism(outline, floor, relative(64)));
}

function recess(x, y, angle, profile, depth) {
  const rad = angle * Math.PI / 180;
  const outward = [Math.cos(rad), Math.sin(rad)];
  const tangent = [-outward[1], outward[0]];
  return hull(profile.flatMap(([lateral, nap, header]) => [-depth, .59].map(d => [
    x + lateral * tangent[0] + d * outward[0], y + lateral * tangent[1] + d * outward[1],
    relative(nap + (header ? 1.22 * d : 0)),
  ])));
}

function arch(x, y, angle, width, bottom, top, depth) {
  const r = width / 2;
  const points = [[-r, bottom], [r, bottom], [r, top - 1.16 * r, true],
    [0, top, true], [-r, top - 1.16 * r, true]];
  return recess(x, y, angle, points, depth);
}

function dial(x, y, angle, centre, radius, depth) {
  const points = Array.from({ length: 10 }, (_, i) => {
    const phi = i * Math.PI / 5;
    return [radius * Math.cos(phi), centre + radius * Math.sin(phi), Math.sin(phi) > .2];
  });
  return recess(x, y, angle, points, depth);
}

function buttress(x, y, heading, projection, width, top) {
  const foot = rect(-.47, -width / 2, projection, width / 2);
  const mid = rect(-.43, -width * .44, projection * .78, width * .44);
  const head = rect(-.40, -width * .41, projection * .21, width * .41);
  return hull([...ring3(foot, base), ...ring3(foot, relative(3.37)),
    ...ring3(mid, relative(top - 1.02)), ...ring3(head, relative(top))])
    .rotate([0, 0, heading]).translate([x, y, 0]);
}

const nave = roofed([[-25.51,-5.94], [7.54,-6.06], [7.55,4.14], [-25.49,4.16]],
  [[.005,1.093,22.505],[-.007,-1.083,20.32]]);
const northAisle = roofed([[-25.57,3.98], [2.41,3.89], [2.43,9.50], [-25.56,9.55]],
  [[-.002,-.558,14.178]]);
const southAisle = roofed([[-25.73,-11.15], [2.43,-11.28], [2.45,-5.75], [-25.68,-5.83]],
  [[.004,.579,15.444]]);
const northWing = roofed([[2.26,-1.53], [12.26,-1.58], [12.24,12.88], [2.28,12.88]],
  [[1.071,.003,13.667],[-1.11,.031,29.23]]);
const southWing = roofed([[1.83,-14.92], [11.77,-15.10], [12.20,-.81], [1.84,-.90]],
  [[1.074,-.036,13.597],[-1.096,.011,29.118]]);
const southGable = roofed([[5.89,-15.60],[8.65,-15.75],[8.71,-14.81],[5.87,-14.78]],
  [[1.074,-.036,13.53],[-1.096,.011,29.03]]);

const choir = roofed([[7.18,-6.13], [22.87,-6.13], [24.79,-5.45], [26.73,-3.04], [26.96,.11],
  [25.87,2.96], [23.97,3.47], [21.72,4.07], [7.20,4.16]],
  [[-.01,-1.083,20.357],[-.008,1.067,22.513],[-.955,.441,42.506],[-.764,-.657,36.928]]);
const southChapel = roofed([[11.89,-14.97],[15.65,-14.66],[17.22,-14.71],[21.64,-14.72],
  [21.63,-11.31],[22.92,-11.23],[25.31,-9.82],[25.05,-7.12],[23.58,-5.96],[11.79,-5.90]],
  [[.014,.628,15.61],[-.477,-.086,20.04]]);
const southShoulder = roofed([[11.46,-15.83],[14.04,-15.74],[17.05,-14.81],[17.44,-6.41],[11.60,-5.97]],
  [[-.654,.011,19.869]]);
const northChapel = roofed([[11.94,3.94],[22.18,3.83],[24.94,5.08],[25.18,7.36],
  [23.24,9.25],[21.83,9.46],[22.04,12.77],[12.15,12.76]],
  [[-.014,-.577,14.489],[-.321,-.321,19.434],[-.398,.348,17.134]]);
const northShoulder = roofed([[11.77,3.79],[17.32,4.16],[17.39,12.75],[12.1,13.03]],
  [[-.675,.019,20.05]]);
const northAnnex = roofed([[9.26,12.73],[13.84,12.69],[13.84,18.10],[9.28,18.13]],
  [[.194,-.019,8.189]]);
const vestry = roofed([[13.46,12.69],[21.98,12.65],[22.02,18.09],[13.55,18.11]],
  [[.065,1.733,-16.527],[-.013,-1.314,30.497],[-.877,-.016,28.30]]);
const vestryShed = roofed([[15.28,16.01],[18.54,16.13],[18.33,18.09],[15.28,18.11]],
  [[-.046,-.05,10.706]]);
const northEntry = roofed([[1.89,12.39],[6.58,12.39],[6.58,14.12],[2.28,14.18],[1.89,13.32]],
  [[-.013,-.505,11.545]]);
const southEntry = roofed([[1.81,-15.88],[6.06,-15.70],[6.04,-14.62],[1.82,-14.54]],
  [[-.001,.475,11.929]]);
const westChapel = roofed([[-25.94,-14.12],[-21.74,-14.32],[-21.74,-10.97],[-25.77,-10.96]],
  [[.811,-.064,26.408],[-.88,-.11,-14.041]]);

const towerCentre = [-24.83, -.86];
const shaft = rect(-28.77,-4.32,-21.03,2.81);
const upperShaft = rect(-28.58,-4.62,-21.20,2.98);
const cornice = rect(-28.77,-4.83,-21.01,3.18);
const stoneTower = union([
  prism(shaft,base,relative(20.27)),
  hull([...ring3(rect(-28.54,-4.16,-21.28,2.60),relative(19.40)), ...ring3(upperShaft,relative(20.36)),
    ...ring3(upperShaft,relative(29.76))]),
  hull([...ring3(rect(-28.49,-4.53,-21.29,2.88),relative(29.10)),
    ...ring3(cornice,relative(29.76)),...ring3(cornice,relative(30.42))]),
]);
const oct = (centre,radius,phase=0) => circle(centre,radius,8,Math.PI / 8 + phase);
const spireTopNap = 59.86;
const spireLower = hull([...ring3(oct(towerCentre,4.04),relative(30.20)),
  ...ring3(oct(towerCentre,1.67),relative(45.65))]);
const spireUpper = hull([...ring3(oct(towerCentre,1.75,.019),relative(44.91)),
  [...towerCentre,relative(spireTopNap)]]);
const dormerWall = prism(rect(2.07,-1.20,3.78,1.20),relative(30.24),relative(34.84));
const dormerRoof = hull([...ring3(rect(2.04,-1.19,3.74,1.19),relative(34.62)),
  [2.04,0,relative(37.19)],[3.75,0,relative(37.19)]]);
const clockDormers = [0,90,180,270].map(deg=>
  union([dormerWall,dormerRoof]).rotate([0,0,deg]).translate([...towerCentre,0]));
const towerFeet = [
  [-28.55,-4.15,-138,1.20,1.10,17.1],[-28.58,2.66,139,1.01,1.03,17.6],
  [-21.26,-4.06,-54,.90,1.05,16.4],[-21.22,2.64,55,.91,1.05,17.2],
].map(entry=>buttress(...entry));

const crossingCentre = [7.29,-1.06];
const crossingTurret = union([
  hull([...ring3(oct(crossingCentre,1.40,.01),relative(19.35)),
    ...ring3(oct(crossingCentre,.94,.01),relative(22.65))]),
  prism(oct(crossingCentre,.98),relative(21.3),relative(24.85)),
  hull([...ring3(oct(crossingCentre,.91,-.017),relative(24.68)),[...crossingCentre,relative(30.92)]]),
]);
const stairCentre = [13.61,13.47];
const stairTurret = union([
  prism(oct(stairCentre,1.21,.02),base,relative(19.39)),
  hull([...ring3(oct(stairCentre,1.16),relative(19.25)),[...stairCentre,relative(25.33)]]),
]);
const northFinial = hull([...ring3(oct([7.21,12.15],.67),relative(19.88)),[7.21,12.15,relative(23.05)]]);
const southFinial = hull([...ring3(oct([7.01,-14.80],.66),relative(19.87)),[7.01,-14.80,relative(23.11)]]);

const wingButtresses = [
  [2.11,-14.91,-142,.78,.97,15.68],[11.60,-15.02,-43,.70,.96,15.42],
  [2.45,12.82,128,.87,.96,15.62],[12.09,12.79,46,.80,.95,15.48],
  [15.73,-14.68,-90,.76,.98,8.40],[21.40,-14.63,-30,.62,.91,8.29],
  [23.93,-10.70,-52,.68,.94,9.23],[25.13,-9.57,-20,.58,.90,8.94],
  [24.77,-5.40,-58,.76,.96,14.80],[26.66,-2.62,-20,1.01,.92,14.54],
  [26.77,.57,13,.95,.93,14.70],[25.58,2.86,49,.86,.93,14.66],
  [24.47,5.04,48,.67,.91,9.40],[25.03,7.36,26,.64,.91,9.37],
].map(entry=>buttress(...entry));
const aisleButtresses = [];
for (const x of [-21.82,-16.96,-12.15,-7.08,-2.53]) {
  aisleButtresses.push(buttress(x,9.50,90,.86,.93,8.63));
}
for (const x of [-22.00,-17.23,-12.43,-7.69,-2.49]) {
  aisleButtresses.push(buttress(x,-11.18,-90,.96,.96,8.47));
}

const cuts = [
  arch(-28.76,-.85,180,2.82,1.26,7.28,.49),
  dial(-28.76,-.85,180,12.87,1.52,.41),
  arch(-25.68,-8.22,180,1.40,1.24,5.21,.35),
  arch(-25.55,7.16,180,1.40,1.23,5.25,.36),
  arch(7.10,-15.68,-90,2.19,5.22,15.47,.60),
  arch(7.29,12.89,90,2.23,5.26,15.56,.60),
  arch(26.87,-1.56,0,1.68,6.51,14.14,.47),
  arch(25.79,-4.33,-30,1.66,6.47,14.01,.48),
  arch(26.37,1.61,31,1.65,6.46,13.98,.49),
  arch(24.80,3.22,65,1.55,6.44,13.94,.45),
  arch(24.18,-5.64,-67,1.47,6.42,13.81,.44),
  arch(24.63,-10.18,-60,1.35,3.01,7.72,.38),
  arch(24.92,-8.21,-8,1.34,3.01,7.93,.36),
  arch(24.75,6.04,7,1.31,3.01,7.62,.39),
];
for (const x of [-19.45,-14.57,-9.68,-4.90,-.20]) {
  cuts.push(arch(x,9.53,90,1.65,3.09,7.69,.40));
  cuts.push(arch(x,-11.18,-90,1.64,3.05,7.67,.43));
  cuts.push(arch(x,4.14,90,1.55,12.13,15.47,.40));
  cuts.push(arch(x,-5.99,-90,1.50,12.27,15.83,.41));
}
for (const [x,y,a] of [[-28.58,-.87,180],[-21.20,-.82,0],[-24.87,2.98,90],[-24.87,-4.62,-90]]) {
  const rad = a * Math.PI / 180;
  for (const shift of [-1.56,0,1.56]) {
    const dx = -Math.sin(rad) * shift;
    const dy = Math.cos(rad) * shift;
    cuts.push(arch(x + dx,y + dy,a,1.11,23.54,28.54,.48));
    if (a === 180) cuts.push(arch(-28.77,y + dy,a,1.06,17.19,21.32,.42));
  }
  cuts.push(dial(towerCentre[0] + Math.cos(rad) * 3.78,
    towerCentre[1] + Math.sin(rad) * 3.78,a,33.61,.71,.30));
}
const structure = union([nave,northAisle,southAisle,northWing,southWing,southGable,choir,northChapel,
  southChapel,northShoulder,southShoulder,northAnnex,vestry,vestryShed,northEntry,southEntry,westChapel,
  stoneTower,spireLower,spireUpper,...clockDormers,crossingTurret,stairTurret,northFinial,southFinial,
  ...towerFeet,...wingButtresses,...aisleButtresses]);
const building = structure.subtract(union(cuts));
const overhangs = downFaces(building, base);
console.log('Overhang', overhangs, 'verbonden delen', building.decompose().length, 'genus', building.genus());
if (building.decompose().length !== 1 || building.genus() !== 0 || overhangs.length > 0) {
  throw new Error('Controleer openingen, verbonden delen en steunvrije onderkanten');
}

await writeLandmark({
  slug, base, nodes: [['building:kerk', building]], catalog: {
    name: 'Sint-Franciscuskerk (Oudewater)', origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-32,-6],[-32,-2],[-32,2],[-32,5],[-29,8],[-27,12],[-22,12.6],[-17,12.2],
      [-12,12.6],[-7,12.4],[-3,12.0],[.5,15.5],[5,16.5],[7.5,16.4],[8.1,19.4],[11,19.8],
      [15,19.8],[19,19.7],[23.5,19.2],[24.3,15.6],[24.3,12.6],[26.2,10.4],[27.5,7.5],
      [27.9,4.8],[29,2.3],[29.5,-1.6],[29.4,-5.5],[27.6,-7.4],[27.8,-10.4],[25,-13],
      [22.8,-16.6],[18.8,-16.5],[15,-17.7],[11,-17.7],[7,-17.9],[2,-17.9],[.1,-13.6],
      [-5,-13.9],[-10,-14],[-15,-14.2],[-20,-15.3],[-25,-15.7],[-28,-13],[-28.9,-8.8]],
    replacesBuildings: [bag],
    description: 'Neogotische driebeukige kruiskerk uit 1882 met vijfzijdig koor, polygone zijkapellen, vieringruiter en hoge westtoren met ingesnoerde spits.',
    realWorld: {
      address: 'Kapellestraat 13–15, Oudewater', monument: 517464, bagRegisteredYear: 1882,
      bagFootprintM2: 1330.00, groundNapM: groundNap, ridgeNapM: 21.43, spireModelTopNapM: spireTopNap,
      highestAhn5ReturnNapM: 59.229, crossingTurretAhn4NapM: 31.58,
    },
    sources: ['https://monumentenregister.cultureelerfgoed.nl/monumenten/517464',
      'https://parochiepaxchristi.nl/wie-wij-zijn/onze-geloofsgemeenschappen/st-franciscus/',
      'https://commons.wikimedia.org/wiki/Category:Sint-Franciscuskerk_(Oudewater)',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0589100000254963',
      'https://www.ahn.nl/ahn-viewer'],
  },
});
