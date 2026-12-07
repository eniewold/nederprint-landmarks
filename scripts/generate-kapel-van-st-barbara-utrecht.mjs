import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'kapel-van-st-barbara-utrecht';
const origin = [138248, 456192];
const angle = 21.04 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 2.452;
const base = -.72;
const relative = nap => nap - groundNap;
const bag = 'NL.IMBAG.Pand.0344100000059536';

function section(left, right, ridge, leftNap, rightNap, ridgeNap) {
  return [[left,base],[right,base],[right,relative(rightNap)],
    [ridge,relative(ridgeNap)],[left,relative(leftNap)]];
}

function roofed(outline, planes, floor = base) {
  return planes.reduce((mesh, [a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
  }, prism(outline,floor,relative(36)));
}

function recess(x, y, angle, profile, depth) {
  const rad = angle * Math.PI / 180;
  const outward = [Math.cos(rad), Math.sin(rad)];
  const tangent = [-outward[1], outward[0]];
  return hull(profile.flatMap(([lateral,nap,header]) => [-depth,.48].map(d => [
    x + lateral*tangent[0] + d*outward[0], y + lateral*tangent[1] + d*outward[1],
    relative(nap + (header ? 1.24*d : 0)),
  ])));
}

function arch(x, y, angle, width, bottom, top, depth, round = false) {
  const r = width / 2;
  const spring = top - (round ? 1.02 : 1.25) * r;
  const profile = [[-r,bottom],[r,bottom],[r,spring,true]];
  if (round) profile.push([.63*r,top-.24*r,true]);
  profile.push([0,top,true]);
  if (round) profile.push([-.63*r,top-.24*r,true]);
  profile.push([-r,spring,true]);
  return recess(x,y,angle,profile,depth);
}

function buttress(x, y, heading, projection, width, top) {
  const foot = rect(-.42,-width/2,projection,width/2);
  const mid = rect(-.38,-width*.45,projection*.68,width*.45);
  const head = rect(-.34,-width*.41,projection*.16,width*.41);
  return hull([...ring3(foot,base),...ring3(foot,relative(5.22)),
    ...ring3(mid,relative(top-1.11)),...ring3(head,relative(top))])
    .rotate([0,0,heading]).translate([x,y,0]);
}

// Hetzelfde ontwerp wordt dwars op de as uitgetrokken voor de beide transeptarmen.
const hall = prism(section(-6.12,2.16,-1.79,13.21,13.74,19.14),-13.57,2.68)
  .rotate([90,0,0]).rotate([0,0,90]);
const crossing = prism(section(-1.06,6.06,2.47,13.48,13.75,19.16),-6.11,10.07)
  .rotate([90,0,0]);
const westTop = prism(section(-6.13,2.17,-1.80,13.29,13.83,19.35),-13.65,-13.32)
  .rotate([90,0,0]).rotate([0,0,90]);
const choir = roofed([[2.44,-5.64],[10.04,-5.64],[10.62,-5.34],[12.20,-3.79],[12.50,-3.03],
  [12.49,-1.04],[12.15,-.32],[10.68,1.31],[10.52,2.39],[2.45,2.19]],
  [[-.006,1.583,22.166],[-.020,-1.621,16.143],[-1.334,.877,32.676],[-1.312,-.880,29.003]]);
const sacristy = roofed([[5.74,1.91],[10.52,1.90],[10.49,6.17],[5.75,6.16]],
  [[-.972,.024,19.096],[0,-.921,14.799],[-.010,.913,7.565],[.970,.009,3.076]]);
const cryptEntry = roofed([[12.31,-3.19],[14.45,-3.22],[14.43,-.82],[12.33,-1.04]],
  [[.376,1.067,3.145]]);
const southPorch = roofed([[1.30,-12.02],[3.75,-12.05],[3.49,-9.84],[1.50,-9.84]],
  [[.941,.135,5.384],[-1.031,.162,10.513]]);
const northVestibule = roofed(rect(1.40,5.84,3.59,6.21),
  [[1.14,0,3.74],[-1.12,0,9.23]]);

const smallStair = [[5.86,-8.56],[7.02,-8.56],[7.66,-7.94],[7.68,-7.06],
  [7.06,-6.52],[5.92,-6.52]];
const stair = union([
  prism(smallStair,base,relative(15.91)),
  hull([...ring3([[5.91,-8.49],[6.99,-8.49],[7.60,-7.90],[7.61,-7.10],
    [7.02,-6.59],[5.97,-6.59]],relative(15.78)),[6.82,-7.49,relative(21.28)]]),
]);

const ruiter = [2.41,-1.91];
const oct = (r, phase = 0) => circle(ruiter,r,8,Math.PI / 8 + phase);
const tipNap = 31.86;
const lantern = union([
  hull([...ring3(oct(1.59,.015),relative(17.06)),...ring3(oct(1.12,.015),relative(20.85))]),
  prism(oct(1.17),relative(19.22),relative(23.53)),
  hull([...ring3(oct(1.11,.021),relative(22.94)),...ring3(oct(1.30,.021),relative(23.51)),
    ...ring3(oct(1.27,.021),relative(23.72))]),
  hull([...ring3(oct(1.23,-.017),relative(23.64)),[...ruiter,relative(tipNap)]]),
]);

const dormers = [
  roofed(rect(-6.66,-4.40,-5.68,-2.99),[[1.27,.27,26.24],[-1.28,.27,10.42]],relative(15.00)),
  roofed(rect(-6.52,-.72,-5.55,.68),[[1.30,-.24,25.25],[-1.29,-.24,9.77]],relative(15.21)),
];

const buttresses = [];
for (const x of [-12.91,-8.95,-5.02]) {
  buttresses.push(buttress(x,-6.09,-90,1.03,.92,12.76));
  buttresses.push(buttress(x,2.14,90,1.02,.92,12.79));
}
for (const entry of [
  [-13.48,-5.68,-142,.96,.91,12.08],[-13.48,1.82,142,.93,.91,12.12],
  [-1.00,-9.93,-135,1.01,.92,12.11],[5.97,-9.93,-45,1.04,.93,12.13],
  [-.96,5.93,135,.91,.93,12.13],[5.96,5.98,44,.95,.93,12.17],
  [10.26,-5.56,-72,.93,.92,12.09],[12.25,-3.49,-27,1.02,.93,12.12],
  [12.24,-.63,27,.98,.92,12.04],[10.40,1.69,53,.90,.93,11.99],
  [10.30,6.01,49,.81,.91,8.48],
]) buttresses.push(buttress(...entry));

const details = [
  arch(-13.65,-1.80,180,2.30,6.29,13.88,.47),
  arch(2.48,-10.07,-90,2.75,6.64,14.06,.50),
  arch(2.47,6.11,90,2.69,6.56,14.05,.50),
  arch(2.56,-12.04,-90,1.53,2.48,5.31,.43,true),
  arch(2.47,6.21,90,1.48,2.47,5.38,.43,true),
  arch(12.49,-2.05,0,1.38,7.27,11.74,.44),
  arch(11.45,-4.47,-46,1.35,7.27,11.74,.43),
  arch(11.52,.42,48,1.38,7.25,11.74,.43),
  arch(8.43,-5.64,-90,1.43,7.12,11.87,.42),
  arch(8.39,6.15,90,1.19,4.27,7.95,.36),
  arch(7.46,-7.57,-13,.66,11.10,13.14,.28),
];
for (const x of [-11.10,-7.00,-3.12]) {
  details.push(arch(x,-6.12,-90,1.68,6.73,12.07,.42));
  details.push(arch(x,2.16,90,1.65,6.73,12.05,.42));
}
for (const [front, sign] of [[-10.07,-1],[6.11,1]]) {
  for (const x of [-.02,4.98]) details.push(arch(x,front,90*sign,.88,7.40,12.20,.26));
  for (const [x,top] of [[1.25,16.75],[2.48,18.05],[3.68,16.68]]) {
    details.push(arch(x,front,90*sign,.72,14.91,top,.25));
  }
}
for (const d of [0,90,180,270]) {
  const rad = d * Math.PI / 180;
  const offset = 1.17 * Math.cos(Math.PI / 8);
  details.push(arch(ruiter[0]+Math.cos(rad)*offset,ruiter[1]+Math.sin(rad)*offset,
    d,.74,21.13,22.78,.27,true));
}
const building = union([hall,crossing,westTop,choir,sacristy,cryptEntry,southPorch,northVestibule,
  stair,lantern,...dormers,...buttresses]).subtract(union(details));
const overhangs = downFaces(building, base);
console.log('Overhang', overhangs, 'verbonden delen', building.decompose().length, 'genus', building.genus());
if (building.decompose().length !== 1 || building.genus() !== 0 || overhangs.length > 0) {
  throw new Error('Controleer openingen, verbonden delen en steunvrije onderkanten');
}

await writeLandmark({
  slug, base, nodes: [['building:kerk', building]], catalog: {
    name: 'Kapel van St. Barbara (Utrecht)', origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-16,-7.1],[-16,-3.6],[-16,-.3],[-16,3.3],[-13,4.7],[-10,4.9],
      [-7,4.9],[-4,4.9],[-2.8,6.4],[-1.5,8],[1.4,8.7],[4.4,8.7],[7.5,8.3],[10.3,8.4],
      [12,7],[12.4,4.1],[12.9,1.8],[15.4,.7],[16.4,-1.9],[15.7,-4.1],[13.2,-6.3],
      [11,-8.3],[8.6,-9.5],[7.8,-11.6],[5,-13.1],[2.5,-13.5],[-.4,-12.5],[-3.4,-9.7],
      [-6.4,-8.7],[-9.5,-8.9],[-12.6,-8.7]],
    replacesBuildings: [bag],
    description: 'Neogotische rouwkapel van Alfred Tepe op begraafplaats St. Barbara met vijfzijdig koor, dwarskap en een slanke dakruiter.',
    realWorld: {
      address: 'Prinsesselaan 2–4, Utrecht', monument: 514396, constructionYear: 1880,
      bagRegisteredYear: 1875, bagFootprintM2: 299.90, groundNapM: groundNap, ridgeNapM: 19.14,
      highestAhn5ReturnNapM: 31.526, highestAhn4ReturnNapM: 30.236, spireModelTopNapM: tipNap,
    },
    sources: ['https://www.monumenten.nl/monument/514396',
      'https://historischewandelingoost.nl/sint-barbara-begraafplaats/',
      'https://uitvaartutrecht.com/crematorium/st-barbara',
      'https://commons.wikimedia.org/wiki/Category:Chapel_St_Barbara_(Utrecht)',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0344100000059536',
      'https://www.ahn.nl/ahn-viewer'],
  },
});
