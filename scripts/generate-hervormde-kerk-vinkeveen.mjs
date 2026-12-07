import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'hervormde-kerk-vinkeveen';
const origin = [123871, 470294];
const angle = 33.34 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = -1.245;
const base = -.72;
const relative = nap => nap - groundNap;

function withRoof(outline, planes) {
  return planes.reduce((mesh, [a, b, d]) => {
    const n = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / n, b / n, -1 / n], -relative(d) / n);
  }, prism(outline, base, relative(26)));
}

function recess(x, y, tx, ty, ix, iy, width, lo, hi, depth, pointed = true) {
  const r = width / 2;
  const contour = pointed
    ? [[-r, lo], [r, lo], [r, hi - 1.17*r], [0, hi], [-r, hi - 1.17*r]]
    : [[-r, lo], [r, lo], [r, hi], [-r, hi]];
  return hull(contour.flatMap(([u, n], i) => [-.24, depth].map(d =>
    [x + u * tx + d * ix, y + u * ty + d * iy,
      relative(!pointed && i >= 2 ? n - 1.2*(d + .24) : n)])));
}

const nave = withRoof(rect(-9.8,-6.75,12.78,5.79), [[.001,1.305,12.814],[.001,-1.318,11.444]]);
const northTransept = withRoof(rect(-6.94,1.93,5.6,8.94), [[1.309,.001,13.102],[-1.314,-.037,11.253]]);
const southTransept = withRoof(rect(-6.94,-9.89,5.6,-2.62), [[1.309,.001,13.102],[-1.312,.012,11.215]]);
const vestry = withRoof(rect(-15.42,-5.01,-9.59,4), [[1.345,-.028,24.013],[.026,-1.389,8.862],[.04,1.378,10.52]]);
const vestrySide = withRoof(rect(-15.35,-4.99,-10.07,-3.39), [[.009,.01,4.482]]);
const lowerWings = [
  prism([[10.73,-5.83],[14.76,-5.83],[14.76,4.95],[12.14,4.95],[12.14,5.55],[10.73,5.55]],base,relative(2.2)),
  prism(rect(5.42,5.23,8.41,8.48),base,relative(2.16)),
  prism([[5.39,-9.64],[5.49,-9.2],[8.41,-9.2],[8.41,-6.58],[5.39,-6.58]],base,relative(2.14)),
];
const porch = withRoof(rect(14.98,-1.93,16.33,1.03), [[-.81,0,16.17],[0, .61,3.98],[0,-.61,3.43]]);
const towerOutline = rect(11.57,-2.5,15.70,1.72);
const tower = prism(towerOutline,base,relative(22.84));
const belfry = hull([
  ...ring3(rect(11.58,-2.49,15.69,1.71), relative(22.52)),
  ...ring3(rect(11.34,-2.71,15.91,1.93), relative(23.01)),
  ...ring3(rect(11.34,-2.71,15.91,1.93), relative(24.67)),
]);
const spire = hull([
  ...ring3(rect(11.42,-2.64,15.83,1.86),relative(24.46)),
  ...ring3(rect(12.03,-1.96,15.20,1.18),relative(26.56)),
  [13.66,-.48,relative(31.55)],
]);
const buttresses = [-2.30,1.46].map(y => hull([
  ...ring3(rect(14.9,y-.47,16.51,y+.47),base),
  ...ring3(rect(14.9,y-.44,16.07,y+.44),relative(2.61)),
  ...ring3(rect(14.9,y-.43,15.6,y+.43),relative(4.09)),
]));
const chimney = prism(rect(-14.18, -.57,-13.21,.46),relative(4.22),relative(11.97));

const openings = [recess(16.33,-.43,0,1,-1,0,1.36,-.21,2.38,.58),
  recess(15.70,-.39,0,1,-1,0,.74,7.19,16.47,.38,false)];
for (const y of [-.99,-.39,.21]) openings.push(recess(15.70,y,0,1,-1,0,.36,2.81,5.38,.35,false));
for (const [x,y,tx,ty,ix,iy] of [[15.70,-.39,0,1,-1,0],[13.62,1.72,1,0,0,-1],[13.62,-2.5,1,0,0,1]]) {
  for (const z of [18.1,19.34,20.56]) openings.push(recess(x,y,tx,ty,ix,iy,1.75,z,z+.70,.37,false));
}
for (const [x,y,tx,ty,ix,iy] of [[15.91,-.39,0,1,-1,0],[11.34,-.39,0,1,1,0],[13.62,1.93,1,0,0,-1],[13.62,-2.71,1,0,0,1]]) {
  openings.push(recess(x,y,tx,ty,ix,iy,1.55,23.12,24.35,.37,false));
}
for (const [x, hi] of [[-2.6,6.48],[-1.67,7.67],[-.73,8.04],[.22,7.67],[1.16,6.49]]) {
  openings.push(recess(x,8.94,1,0,0,-1,.59,2.31,hi,.40,false));
  openings.push(recess(x,-9.89,1,0,0,1,.59,2.31,hi,.40,false));
}
for (const x of [-8.39,7.11,9.43]) {
  openings.push(recess(x,5.79,1,0,0,-1,.9,2.01,4.59,.38,false));
  openings.push(recess(x,-6.75,1,0,0,1,.9,2.01,4.59,.38,false));
}
for (const y of [-3.35,-1.91,-.47,.97,2.41]) openings.push(recess(-15.42,y,0,1,1,0,.88,.37,2.24,.38,false));

for (const x of [-14.45,-13.68,-12.91]) openings.push(recess(x,-4.99,1,0,0,1,.56,2.1,3.8,.34,false));

const detailedChurch = union([nave,northTransept,southTransept,vestry,vestrySide,...lowerWings,porch,tower,belfry,spire,chimney,...buttresses])
  .subtract(union(openings));
const church = new Manifold(detailedChurch.getMesh());
const unsupported = downFaces(church,base);
if (unsupported.length || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(JSON.stringify({unsupported, genus:church.genus(), parts:church.decompose().length}));
}

await writeLandmark({slug, base, nodes:[['building:kerk',church]], catalog:{
  name:'Hervormde Kerk (Vinkeveen)', origin, xAxis, groundOffsetMetres:0,
  groundSamplePoints:[[-16.8,-5.6],[-16.8,-2.9],[-16.8,-.4],[-16.8,2.2],[-16.8,4.5],[-10.4,6.52],
    [-7.87,7.25],[-7.73,9.82],[-4.8,10.02],[-.8,10.02],[3.3,10.02],[5.95,9.79],[9,9],
    [9.07,6.42],[13.21,6.19],[16.36,5.85],[17.34,2.05],[17.36,-.36],[17.28,-2.63],[16.51,-6.39],
    [10.33,-7.42],[9,-10.65],[6.06,-10.83],[2.16,-11.03],[-1.21,-11.03],[-4.76,-11.03],[-7.87,-10.84],
    [-8.14,-7.65],[-10.17,-7.65],[-13.73,-5.84]],
  replacesBuildings:['NL.IMBAG.Pand.0736100000004396'],
  description:'Amsterdamse-Schoolkerk met kruisende steile zadeldaken, een uitgebouwde consistorie en een ingesnoerde spits aan de Herenweg.',
  realWorld:{address:'Herenweg 201, Vinkeveen', monument:514695, architect:'B.W. Plooy', year:1930, groundNapM:groundNap, highestAhn5NapM:32.848, towerSpireNapM:31.55},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/514695',
    'https://items.amsterdamse-school.nl/details/objects/1789','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0736100000004396','https://www.ahn.nl/ahn-viewer'],
}});
