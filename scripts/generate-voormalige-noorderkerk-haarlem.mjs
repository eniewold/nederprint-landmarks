// Voormalige Noorderkerk met consistorie en kosterswoning. +X loopt vanaf de kerkgevel naar de annexen.
import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'voormalige-noorderkerk-haarlem';
const origin = [103706,489831];
const angle = -18.75 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = .61;
const base = -.54;
const z = nap => nap - groundNap;

const outline = [
  [-16.13,-7.05],[-5.46,-7.07],[-5.45,-9.67],[3.19,-9.63],[3.13,-5.71],[4.46,-5.77],
  [4.46,-4.19],[7.14,-4.23],[7.14,-4.36],[14.66,-4.13],[14.59,2.02],[13.98,2.06],
  [13.94,11.06],[6.01,11.22],[6.04,9.03],[3.49,9.12],[3.42,8.90],[-5.37,9.02],
  [-5.46,6.12],[-16.21,6.17],
];

function roofed(plan,planes) {
  let solid = prism(plan,base,z(28));
  for (const [a,b,c] of planes) {
    const n = Math.hypot(a,b,1);
    solid = solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  }
  return solid;
}
const range = (x0,y0,x1,y1,planes) => roofed(rect(x0,y0,x1,y1),planes);

const nave = roofed([
  [-16.29,-7.10],[-5.20,-7.10],[7.47,-5.11],[7.46,5.22],[-5.18,6.19],[-16.28,6.23],
], [[-.008,1.709,18.123],[.007,-1.709,16.010]]);
const northTransept = range(-5.95,.65,3.75,9.16,[
  [1.684,-.012,17.531],[-1.648,-.033,13.125],[.012,-1.672,22.463],
]);
const southTransept = range(-5.86,-9.72,3.23,-1.40,[
  [1.692,.036,17.670],[-1.649,-.005,12.953],[-.004,1.701,24.736],
]);

// De consistorie en kosterswoning hebben twee laag aansluitende zadeldaken.
const vestry = range(6.96,-4.42,14.73,2.15,[[-.007,1.662,13.173],[.010,-1.736,8.849]]);
const dwelling = range(5.96,.14,14.35,11.26,[[1.393,-.018,-4.927],[-1.644,-.008,29.066]]);
const passage = range(3.30,4.14,6.60,9.20,[[.032,-.027,2.867]]);
const porchSide = range(4.22,2.68,6.84,5.50,[[.070,-.789,8.706]]);
const eastLink = range(6.13,2.27,10.64,5.88,[[.008,.301,7.954],[-.022,-1.594,18.502]]);
const lowerBody = union([prism(outline,base,z(2.42)),nave,northTransept,southTransept,
  vestry,dwelling,passage,porchSide,eastLink]).intersect(prism(outline,base,z(28)));

const lobby = range(-16.75,-3.68,-15.99,2.43,[[1.34,0,26.50]]);
const entrancePiers = [];
for (const y of [-3.96,2.71]) {
  entrancePiers.push(
    range(-16.74,y-.35,-15.98,y+.35,[[1.90,0,39.46]]),
    range(-16.50,y-.34,-15.96,y+.34,[[2.15,0,45.07]]),
  );
}
const rearGableCap = range(6.82,-1.57,7.47,-.40,[[1.297,.024,9.797]]);

function taper(lower,upper,lowNap,highNap) {
  return hull([...ring3(lower,z(lowNap)),...ring3(upper,z(highNap))]);
}

const tower = prism(rect(-2.97,-2.16,.19,1.01),z(13.89),z(19.47));
const crown = taper(rect(-2.95,-2.14,.17,.99),rect(-3.13,-2.34,.36,1.22),19.02,19.65);
const lantern = prism(rect(-2.80,-2.00,.10,.90),z(19.54),z(21.57));
const spireShoulder = taper(
  rect(-2.79,-1.99,.09,.89),rect(-2.92,-2.14,.23,1.03),21.33,21.73,
);
const spire = hull([
  ...ring3(rect(-2.87,-2.08,.18,.98),z(21.68)),[-1.23,-.66,z(24.50)],
]);

function lanternOpening(alongX) {
  const shape = [[-.49,19.87],[.49,19.87],[.49,20.44],[0,21.47],[-.49,20.44]];
  const points = shape.flatMap(([d,nap])=>alongX
    ? [[-3.40,-.55+d,z(nap)],[.70,-.55+d,z(nap)]]
    : [[-1.35+d,-2.90,z(nap)],[-1.35+d,1.80,z(nap)]]);
  return hull(points);
}

function niche([x,y],[nx,ny],width,sill,spring,rise,depth) {
  const r = width/2;
  const outline = [[-r,sill],[r,sill],[r,spring]];
  if (rise > 0) outline.push([.77*r,spring+.58*rise],[.38*r,spring+.84*rise],[0,spring+rise],
    [-.38*r,spring+.84*rise],[-.77*r,spring+.58*rise]);
  outline.push([-r,spring]);
  const ring=(d,drop)=>outline.map(([s,h],i)=>
    [x+nx*d-ny*s,y+ny*d+nx*s,z(h-(i>=2 ? drop : 0))]);
  return hull([...ring(.14,0),...ring(-depth,2.11*(.14+depth))]);
}

const reveals = [
  niche([-16.75,-.63],[-1,0],2.20,.74,2.82,.59,.63),
  niche([-16.75,-2.86],[-1,0],.65,1.29,2.59,.23,.27),
  niche([-16.75,1.66],[-1,0],.66,1.29,2.59,.23,.27),
  niche([-16.17,-.55],[-1,0],4.22,4.44,9.35,1.83,.47),
  niche([-16.19,-1.86],[-1,0],.56,11.60,13.34,0,.26),
  niche([-16.18,-.56],[-1,0],.57,12.63,14.45,0,.26),
  niche([-16.19,.74],[-1,0],.56,11.57,13.31,0,.25),
  niche([-1.26,-9.65],[0,-1],2.22,2.60,6.25,1.22,.42),
  niche([-1.39,8.97],[0,1],2.15,2.58,6.10,1.14,.39),
];
for (const x of [-14.04,-10.51,-7.00]) {
  reveals.push(niche([x,-7.055],[0,-1],1.28,1.86,3.50,.71,.29));
  reveals.push(niche([x,6.15],[0,1],1.26,1.87,3.47,.70,.29));
}

for (const [x,y,nx,ny] of [
  [-2.97,-.58,-1,0],[.19,-.58,1,0],[-1.40,-2.16,0,-1],[-1.40,1.01,0,1],
]) {
  for (const side of [-.86,.86]) {
    reveals.push(niche([x-ny*side,y+nx*side],[nx,ny],.64,17.82,18.95,0,.22));
  }
}
for (const x of [8.52,10.76,13.04]) {
  reveals.push(niche([x,-4.28],[0,-1],.91,1.40,2.79,0,.26));
}
for (const y of [3.58,6.14,8.78]) {
  reveals.push(niche([13.97,y],[1,0],.91,1.42,2.85,0,.24));
}
for (const x of [7.56,9.61,12.70]) {
  reveals.push(niche([x,11.14],[0,1],.89,1.47,2.88,0,.23));
}

const model = union([lowerBody,lobby,...entrancePiers,rearGableCap,tower,crown,lantern,spireShoulder,spire])
  .subtract(union([...reveals,lanternOpening(true),lanternOpening(false)]));
const parts = model.decompose();
if (model.status() !== 'NoError' || model.genus() !== 3 || parts.length !== 1) {
  throw new Error('Verwacht één bouwvolume met vier open zijden in de lantaarn: '+JSON.stringify(
    [model.status(),model.genus(),parts.map(part=>[part.volume(),part.boundingBox()])]));
}
const overhangs = downFaces(model,base);
if (overhangs.length) throw new Error('Steile ondervlakken: '+JSON.stringify(overhangs));

await writeLandmark({
  slug, base, nodes: [['building:kerk',model]],
  catalog: {
    name: 'Voormalige Noorderkerk (Haarlem)', origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints: [[-20,-8],[-20,-4],[-20,0],[-20,4],[-20,8],[-16,10],[-12,10],
      [-8,10],[-4,10],[0,11],[4,11],[12,11],[17,9],[17,5],[17,0],[17,-5],[17,-9],
      [12,-11],[8,-11],[4,-11],[-8,-11],[-12,-11],[-17,-10]],
    replacesBuildings: ['NL.IMBAG.Pand.0392100000045114'],
    description: 'Voormalige hervormde kruiskerk uit 1923–1924 met consistorie, kosterswoning en een dakruiter met open lantaarn.',
    realWorld: {groundNapM:groundNap,naveRidgeNapM:17.08,spireTipNapM:24.50,
      bagFootprintM2:467.94},
    sources: [
      'https://data.haarlem.nl/geoserver/ogc/features/v1/collections/gemeentehaarlem%3AKER/items/KER.12974',
      'https://www.nkdchaarlem.nl/contact-nkdc-haarlem',
      'https://www.reliplan.nl/over-reliplan/referenties/haarlem-noorderkerk-haalbaarheids-onderzoek/',
      'https://www.dbnl.org/tekst/sten009monu11_01/sten009monu11_01_0071.php',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0392100000045114',
      'https://service.pdok.nl/lv/bag/wfs/v2_0',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
