import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'geertekerk-utrecht';
const origin = [136738, 455184];
const angle = 4.90 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 3.357;
const base = -.72;
const relative = nap => nap - groundNap;
const bag = 'NL.IMBAG.Pand.0344100000060298';

function roofed(outline, planes) {
  return planes.reduce((mesh, [a, b, c]) => {
    const n = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / n, b / n, -1 / n], -relative(c) / n);
  }, prism(outline, base, relative(45)));
}

function recess(x, y, angle, profile, depth) {
  const rad = angle * Math.PI / 180;
  const outward = [Math.cos(rad), Math.sin(rad)];
  const tangent = [-outward[1], outward[0]];
  return hull(profile.flatMap(([lateral, nap, header]) => [-depth, .59].map(d => [
    x + lateral * tangent[0] + d * outward[0], y + lateral * tangent[1] + d * outward[1],
    relative(nap + (header ? 1.24 * d : 0)),
  ])));
}

function arch(x, y, angle, width, bottom, top, depth, round = false) {
  const r = width / 2;
  const spring = top - (round ? 1.02 : 1.27) * r;
  const profile = [[-r,bottom],[r,bottom],[r,spring,true]];
  if (round) profile.push([.63*r,top-.24*r,true]);
  profile.push([0,top,true]);
  if (round) profile.push([-.63*r,top-.24*r,true]);
  profile.push([-r,spring,true]);
  return recess(x,y,angle,profile,depth);
}

function dial(x, y, angle, centre, radius, depth) {
  const points = Array.from({ length: 10 }, (_, i) => {
    const rad = i * Math.PI / 5;
    return [radius * Math.cos(rad), centre + radius * Math.sin(rad), Math.sin(rad) > .2];
  });
  return recess(x,y,angle,points,depth);
}

function buttress(x, y, heading, projection, width, top) {
  const foot = rect(-.46, -width / 2, projection, width / 2);
  const mid = rect(-.42, -width * .45, projection * .77, width * .45);
  const head = rect(-.40, -width * .40, projection * .21, width * .40);
  return hull([...ring3(foot,base),...ring3(foot,relative(5.04)),
    ...ring3(mid,relative(top-.93)),...ring3(head,relative(top))])
    .rotate([0,0,heading]).translate([x,y,0]);
}

const nave = roofed([[-20.14,-5.24],[8.93,-5.29],[8.88,7.19],[-20.06,7.20]],
  [[.008,1.400,18.115],[-.004,-1.393,20.076]]);
const northAisle = roofed([[-19.88,6.83],[5.16,6.94],[5.05,13.18],[-19.87,13.52]],
  [[.017,1.517,-.420],[-.007,-1.472,30.113]]);
const southAisle = roofed([[-20.04,-11.91],[5.17,-12.00],[5.16,-5.17],[-20.08,-5.18]],
  [[.005,1.403,27.090],[.002,-1.493,1.642]]);
const northTransept = roofed([[3.16,1.04],[13.17,1.00],[12.98,13.18],[3.16,13.27]],
  [[1.335,.009,7.464],[-1.340,-.002,30.716]]);
const southTransept = roofed([[3.98,-12.00],[13.37,-12.08],[13.07,.59],[3.97,.65]],
  [[1.352,.023,7.279],[-1.364,-.038,31.028]]);
const choir = roofed([[8.71,-4.05],[21.66,-3.92],[24.21,-1.20],[24.21,2.57],[21.51,5.12],[8.67,4.90]],
  [[-.019,1.306,18.525],[-.004,-1.393,20.077],[-1.214,-1.112,45.255],[-1.535,.393,50.672]]);
const sacristy = roofed([[12.96,4.59],[19.04,4.59],[18.86,9.43],[12.92,9.44]],
  [[.023,-.804,16.294]]);
const southWestChapel = roofed([[-25.74,-6.43],[-19.77,-6.40],[-19.73,-1.83],[-25.75,-1.97]],
  [[-.014,1.264,17.813]]);
const southRidgeLink = roofed([[-20.04,-6.23],[4.62,-6.24],[4.58,-5.12],[-20.04,-5.11]],
  [[.013,.005,10.907]]);
const northPorch = roofed(rect(-8.80,13.16,-5.16,16.03), [[1.12,-.07,19.01],[-1.20,-.06,2.72]]);
const southPorch = roofed(rect(-8.92,-14.49,-5.29,-11.77), [[1.15,.06,19.25],[-1.15,.07,2.59]]);
const porchHeads = [
  hull([...ring3(rect(-7.31,15.75,-6.55,16.02),relative(8.15)),[-6.93,15.89,relative(10.47)]]),
  hull([...ring3(rect(-7.50,-14.49,-6.73,-14.18),relative(8.16)),[-7.10,-14.33,relative(10.28)]]),
];

const shaft = rect(-25.74,-2.61,-19.69,3.50);
const upperShaft = rect(-25.61,-2.50,-19.77,3.36);
const rim = rect(-25.81,-2.70,-19.56,3.57);
const shaftBody = union([
  prism(shaft,base,relative(20.24)),
  prism(upperShaft,relative(19.73),relative(26.39)),
  hull([...ring3(rect(-25.55,-2.41,-19.84,3.28),relative(25.94)),
    ...ring3(rim,relative(26.53)), ...ring3(rim,relative(26.72))]),
]);
const sweep = [
  [-24.78,-2.47],[-20.51,-2.47],[-19.77,-1.75],[-19.77,2.55],
  [-20.51,3.32],[-24.82,3.32],[-25.58,2.60],[-25.58,-1.68],
];
const spireTopNap = 42.07;
const spire = hull([...ring3(sweep,relative(26.66)),[-22.57,.29,relative(spireTopNap)]]);
const ruiterCentre = [8.52,.55];
const oct = (r, extra = 0) => circle(ruiterCentre,r,8,Math.PI/8 + extra);
const ruiter = union([
  hull([...ring3(oct(1.37,.018),relative(17.00)),...ring3(oct(.99,.018),relative(21.54))]),
  prism(oct(1.01),relative(19.35),relative(22.94)),
  hull([...ring3(oct(.97,-.022),relative(22.83)),[...ruiterCentre,relative(27.93)]]),
]);

const buttresses = [
  [-25.52,-6.44,-134,.45,.91,9.64],[-8.75,15.92,127,.51,.89,7.72],[-5.28,15.93,47,.52,.93,7.70],
  [-8.80,-14.39,-137,.52,.89,7.55],[-5.39,-14.41,-47,.51,.90,7.61],
  [18.75,9.28,42,.53,.90,10.12],[13.01,-11.95,-50,.43,.95,11.50],
  [12.83,13.04,48,.43,.95,11.62],
].map(entry=>buttress(...entry));

const details = [
  arch(-25.74,.39,180,1.64,3.34,6.58,.44,true),
  arch(-25.74,-4.21,180,1.33,5.76,10.20,.42),
  arch(-19.88,10.22,180,1.59,5.73,11.45,.42),
  arch(-6.96,16.03,90,1.46,3.32,7.56,.43,true),
  arch(-7.10,-14.49,-90,1.45,3.33,7.46,.44,true),
  arch(8.68,13.18,90,1.82,5.62,14.31,.45),
  arch(8.69,-12.04,-90,1.89,5.52,14.41,.45),
  dial(8.69,13.18,90,16.28,.54,.31),
  dial(8.67,-12.04,-90,16.15,.53,.32),
  arch(24.21,.69,0,1.69,6.91,12.41,.47),
  arch(22.98,-2.51,-43,1.63,6.87,12.36,.45),
  arch(22.89,3.85,43,1.62,6.91,12.33,.46),
  arch(18.14,-3.98,-90,1.61,6.91,12.33,.46),
  arch(15.42,-4.03,-90,1.64,6.90,12.30,.46),
  arch(17.27,9.43,90,1.25,4.76,8.48,.35),
];
for (const x of [-17.19,-13.21,-9.76,-4.43,-.69,2.88]) {
  details.push(arch(x,13.43 - (x + 17) * .010,90,1.52,5.71,10.04,.45));
  details.push(arch(x,-11.92,-90,1.47,5.61,9.96,.45));
}

for (const [x,y,a] of [[-25.61,.43,180],[-19.77,.43,0],[-22.67,3.36,90],[-22.67,-2.50,-90]]) {
  const rad = a * Math.PI / 180;
  const along = [-Math.sin(rad),Math.cos(rad)];
  for (const shift of [-.54,.54]) {
    details.push(arch(x + along[0]*shift,y + along[1]*shift,a,.86,22.58,25.19,.44,true));
  }
  details.push(dial(-22.60 + Math.cos(rad)*2.77,.40 + Math.sin(rad)*2.77,a,27.65,.66,.30));
}
for (const shift of [-1.23,1.23]) {
  for (const [bottom,top] of [[7.35,12.18],[12.45,16.79],[17.06,21.31]]) {
    details.push(arch(-25.74,.40 + shift,180,1.85,bottom,top,.26,true));
  }
}
for (const [x,a] of [[-25.74,-90],[-21.08,90]]) {
  for (const [bottom,top] of [[16.83,21.24],[12.30,16.50]]) {
    details.push(arch(x+1.08,a<0?-2.60:3.49,a,1.59,bottom,top,.24,true));
  }
}

const building = union([nave,northAisle,southAisle,northTransept,southTransept,choir,sacristy,
  southWestChapel,southRidgeLink,northPorch,southPorch,...porchHeads,shaftBody,spire,ruiter,...buttresses])
  .subtract(union(details));
const overhangs = downFaces(building, base);
console.log('Overhang', overhangs, 'verbonden delen', building.decompose().length, 'genus', building.genus());
if (building.decompose().length !== 1 || building.genus() !== 0 || overhangs.length > 0) {
  throw new Error('Controleer openingen, verbonden delen en steunvrije onderkanten');
}

await writeLandmark({
  slug, base, nodes: [['building:kerk', building]], catalog: {
    name: 'Geertekerk (Utrecht)', origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-28,-6],[-28,-2],[-28,2],[-27,5],[-24,7],[-22,10],[-21,13.6],[-18,15.4],
      [-15,15.3],[-12,15.5],[-10,17.3],[-7,17.7],[-4,17.4],[-1,15.4],[2,15.3],[5,15.4],[8,15.2],
      [11,15.2],[15,11.5],[18,11],[21,10],[21,7],[24,5.4],[26,3.5],[26,.6],[26,-2.2],[23.5,-5.8],
      [20,-6.1],[16,-6.2],[15,-9.6],[15,-13],[11,-14],[8,-14],[5,-14],[2,-14],[-1,-14],[-4,-15.8],
      [-7,-16.2],[-10,-16],[-13,-14],[-16,-14],[-19,-14],[-21.4,-12.9],[-22.3,-9.6],[-26.8,-8.2]],
    replacesBuildings: [bag],
    description: 'Middeleeuwse driebeukige kruiskerk met drie parallelle zadeldaken, twee zijportalen, driezijdig koor, vieringruiter en Geertetoren met slanke spits.',
    realWorld: {
      address: 'Geertekerkhof 23, Utrecht', monument: 36108, bagRegisteredYear: 1900,
      bagFootprintM2: 1033.39, groundNapM: groundNap, naveRidgeNapM: 19.11, spireModelTopNapM: spireTopNap,
      highestAhn5ReturnNapM: 41.609, crossingTurretAhn4NapM: 27.69,
    },
    sources: ['https://monumentenregister.cultureelerfgoed.nl/monumenten/36108',
      'https://erfgoed.utrecht.nl/verhalen/geertetoren',
      'https://commons.wikimedia.org/wiki/Category:Geertekerk',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0344100000060298',
      'https://www.ahn.nl/ahn-viewer'],
  },
});
