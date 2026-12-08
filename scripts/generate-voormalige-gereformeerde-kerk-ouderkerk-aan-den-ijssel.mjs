import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'voormalige-gereformeerde-kerk-ouderkerk-aan-den-ijssel';
const origin = [103384,439230];
const angle = -26.44 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = -1.37;
const base = -.72;
const height = nap => nap - groundNap;
const bag = 'NL.IMBAG.Pand.0644100002060902';

function rectangle(x0,x1,y0,y1) {
  return [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
}

function roofed(outline, planes, floor = base) {
  return planes.reduce((mesh, [a, b, c]) => {
    const n = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / n, b / n, -1 / n], -height(c) / n);
  }, prism(outline, floor, height(23)));
}

function facade(start, end) {
  const dx = end[0] - start[0];
  const dy = end[1] - start[1];
  const length = Math.hypot(dx, dy);
  return (u, depth) => [start[0] + (u * dx + depth * dy) / length,
    start[1] + (u * dy - depth * dx) / length];
}

function opening(face, centre, profile, depth) {
  const [x,y] = face(centre,0);
  const [u,v] = face(centre+1,0);
  const tx = u-x;
  const ty = v-y;
  // Het schuine boogplafond kan laag voor laag zonder steun worden geprint.
  return prism(profile.map(([dx,z]) => [dx,height(z)]),-depth,.78).transform([
    tx,ty,0,0, 0,0,1,0, ty,-tx,1.24,0, x,y,0,1,
  ]);
}

function lintel(face, centre, width, sill, head, depth) {
  const r = width / 2;
  return opening(face, centre, [[-r, sill], [r, sill], [r, head], [-r, head]], depth);
}

function roundArch(face, centre, width, sill, spring, rise, depth) {
  const r = width / 2;
  const arch = Array.from({length: 7}, (_, i) => {
    const a = i * Math.PI / 6;
    return [r * Math.cos(a), spring + rise * Math.sin(a)];
  });
  return opening(face, centre, [[-r,sill],[r,sill],...arch],depth);
}

const mainNorth = [-.020,-.843,16.015];
const mainSouth = [.021,.868,16.0];
const nave = roofed([[-10.19,-3.95],[-9.94,-4.02],[-9.94,-5.83],[5.49,-5.83],
  [5.51,6.03],[-9.92,6.15]],[mainNorth,mainSouth]);
const choir = roofed([[4.61,-6.17],[5.40,-6.21],[9.56,-4.74],[9.55,-4.45],
  [11.65,-4.38],[11.64,4.42],[9.59,4.41],[9.59,4.70],[5.52,6.33],[4.72,6.04]],[
  mainNorth,mainSouth,[-.030,1.055,16.32],[-.064,-.985,16.275],
]);
const masonryProfile = [
  [6.12,10.93],[5.46,10.93],[5.46,11.50],
  [4.78,11.50],[4.78,12.10],[4.11,12.10],[4.11,12.72],[3.45,12.72],[3.45,13.28],
  [2.77,13.28],[2.77,13.88],[2.12,13.88],[2.12,14.48],[1.45,14.48],[1.45,15.10],
  [.76,15.10],[.76,15.71],[.38,15.71],[.38,16.37],[-.52,16.37],[-.52,15.72],
  [-1.17,15.72],[-1.17,15.12],[-1.84,15.12],[-1.84,14.52],[-2.51,14.52],
  [-2.51,13.94],[-3.17,13.94],[-3.17,13.30],[-3.83,13.30],[-3.83,12.67],
  [-4.50,12.67],[-4.50,12.08],[-5.17,12.08],[-5.17,11.49],[-5.83,11.49],
];
const gable = prism([[-5.83,base-.12],[6.12,base-.12],...masonryProfile.map(([y,z])=>[y,height(z)])],0,.57).transform([
  .017,1,0,0, 0,0,1,0, 1,0,0,0, -10.14,0,0,1,
]).trimByPlane([0,0,1],base);
const entry = roofed([[-11.46,-2.36],[-9.73,-2.34],[-9.67,1.90],[-11.43,1.88]],[
  [.602,.008,13.11],[0,.633,7.92],[0,-.685,7.58],
]);
const chimneyLeft = roofed(rectangle(-6.07,-5.04,-.35,.67),[[.004,0,16.85]],height(14.55));
const chimneyRight = roofed(rectangle(-.18,.83,-.56,.60),[[.005,0,16.91]],height(14.60));
function wallPier(x,y,sign,top) {
  return hull([
    ...ring3(rectangle(x-.26,x+.25,y-.23,y+.23),base),
    ...ring3(rectangle(x-.25,x+.24,y-.21,y+.22),height(top-.70)),
    ...ring3(rectangle(x-.22,x+.23,y-.17*sign-.16,y-.17*sign+.15),height(top)),
  ]);
}
const pilasters = [
  ...[-9.53,-6.42,-3.35,-.29,2.50,5.25].map(x=>wallPier(x,-5.80,-1,10.58)),
  ...[-9.49,-6.39,-3.30,-.24,2.57,5.24].map(x=>wallPier(x,6.02,1,10.59)),
  wallPier(9.58,-4.55,-1,10.04),wallPier(9.67,4.40,1,10.14),
];

const dike = facade([-10.16,6.08],[-10.20,-5.78]);
const south = facade([-9.91,-5.83],[5.21,-5.83]);
const north = facade([5.44,6.025],[-9.91,6.14]);
const rear = facade([11.65,-4.37],[11.64,4.41]);
const details = [
  lintel(facade([-11.45,1.87],[-11.45,-2.34]),2.15,1.64,4.39,5.97,.59),
  roundArch(dike,5.40,.73,10.25,12.25,.36,.33),
  roundArch(dike,6.36,.71,10.26,12.29,.40,.32),
  roundArch(dike,7.29,.71,10.23,12.23,.37,.31),
  lintel(rear,2.04,1.07,.15,2.26,.44),
  lintel(rear,6.63,1.13,.14,2.28,.44),
  roundArch(rear,2.34,1.22,5.52,8.06,.77,.45),
  roundArch(rear,6.31,1.21,5.54,8.08,.76,.45),
];
for (const [face,positions] of [[south,[1.34,4.67]],[north,[10.58,13.78]]]) {
  for (const m of positions) {
    for (const d of [-.40,.43]) {
      details.push(roundArch(face,m+d,.63,7.55,8.65,.43,.42),
        lintel(face,m+d,.62,5.32,6.66,.35));
    }
  }
}
for (const [face,positions] of [[south,[8.02,11.02,13.72]],[north,[1.55,4.38,7.23]]]) {
  for (const m of positions) details.push(roundArch(face,m,1.43,5.41,8.21,.82,.53));
}
for (const [face,positions] of [[south,[1.51,4.54,7.97,10.76,13.61]],
  [north,[1.47,4.62,7.34,10.33,13.72]]]) {
  for (const m of positions) details.push(lintel(face,m,1.13,.38,2.63,.43));
}
for (const [a,b] of [[[5.41,-6.21],[9.56,-4.74]],[[9.59,4.70],[5.52,6.33]]]) {
  const face=facade(a,b);
  details.push(roundArch(face,2.20,1.45,5.33,8.09,.77,.49),
    lintel(face,2.20,1.46,.06,2.37,.47));
}

const building = union([nave,choir,gable,entry,chimneyLeft,chimneyRight,...pilasters]).subtract(union(details));
const overhangs=downFaces(building,base);
console.log('Overhang',overhangs,'verbonden delen',building.decompose().length,'genus',building.genus());
if (building.decompose().length!==1 || building.genus()!==0 || overhangs.length) {
  throw new Error('Controleer openingen, verbonden delen en steunvrije onderkanten');
}

await writeLandmark({
  slug, base, nodes: [['building:kerk',building]], catalog: {
    name: 'Voormalige Gereformeerde Kerk (Ouderkerk aan den IJssel)', origin,xAxis,groundOffsetMetres: 0,
    groundSamplePoints: [[4.31,7.38],[6.12,7.32],[8.46,6.36],[10.27,5.84],[12.27,5.32],
      [13.26,3.38],[13.46,1.12],[13.21,-1.23],[13.29,-3.20],[12.68,-5.25],
      [10.65,-6.08],[8.88,-6.55],[7.34,-7.41],[6.24,-7.61]],
    replacesBuildings: [bag],
    description: 'Voormalige Dijkkerk uit 1910 met getrapte dijkgevel, driezijdige sluiting en hoge onderbouw aan de polderzijde. Tegenwoordig woonhuis.',
    realWorld: {
      address: 'IJsseldijk-Noord 22, Ouderkerk aan den IJssel', bagRegisteredYear: 1910,
      firstUseYear: 1910, lastChurchUseYear: 1976, currentUse: 'Woonfunctie', bagFootprintM2: 249.08,
      groundNapM: groundNap, dikeNapM: 3.9, ridgeNapM: 16.04, topAhn5NapM: 17.891,
    },
    sources: ['https://www.rozenlaankerk.nl/geschiedenis',
      'https://www.dbnl.org/tekst/sten009monu10_01/sten009monu10_01_0132.php',
      'https://commons.wikimedia.org/wiki/Category:IJsseldijk_Noord_22,_Ouderkerk_aan_den_IJssel',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0644100002060902',
      'https://api.pdok.nl/kadaster/bag/ogc/v2/collections/pand/items/e1b8c336-2ef2-517e-85d5-2871ea242683',
      'https://www.ahn.nl/ahn-viewer'],
  },
});
