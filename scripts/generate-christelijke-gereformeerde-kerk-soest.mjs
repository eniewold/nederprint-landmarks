import { downFaces, hull, prism, rect, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'christelijke-gereformeerde-kerk-soest';
const origin = [148398, 465892];
const angle = 40.56 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 18.59;
const base = -2.91;
const relative = nap => nap - groundNap;
const bag = 'NL.IMBAG.Pand.0342100000009386';

function roofed(outline, planes) {
  return planes.reduce((mesh, [a, b, c]) => {
    const n = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / n, b / n, -1 / n], -relative(c) / n);
  }, prism(outline, base, relative(32)));
}

const street = 13.76;
const middle = .64;

function recess(y, profile, depth) {
  return hull(profile.flatMap(([lateral, nap, header]) => [-depth, .44].map(d => [
    street + d, y + lateral, relative(nap + (header ? 1.24 * d : 0)),
  ])));
}

function lintel(y, width, bottom, top, depth) {
  const r = width / 2;
  return recess(y, [[-r,bottom],[r,bottom],[r,top,true],[-r,top,true]], depth);
}

function portal(width, bottom, spring, rise, depth) {
  const r = width / 2;
  const outline = [[-r,bottom],[r,bottom],[r,spring,true]];
  for (let i = 1; i < 8; i++) {
    const phi = i * Math.PI / 8;
    outline.push([r * Math.cos(phi), spring + rise * Math.sin(phi), true]);
  }
  outline.push([-r,spring,true]);
  return recess(middle, outline, depth);
}

const cap = [[.008,1.222,29.082],[-.006,-1.218,30.852]];
const hall = roofed(rect(-3.55,-4.66,13.67,5.86), cap);
const front = roofed(rect(13.45,-4.66,street,5.86),
  cap.map(([a,b,c]) => [a,b,c + .085]));
const rear = roofed(rect(-13.83,-3.99,-3.25,5.86), [[-.008,.006,21.838]]);

const details = [
  portal(2.08,18.79,20.62,1.02,.16),
  portal(1.63,18.83,20.49,.79,.48),
  lintel(middle,1.00,23.27,25.79,.32),
  lintel(middle - .81,.39,23.28,25.25,.25),
  lintel(middle + .81,.39,23.28,25.25,.25),
  lintel(middle - 1.41,.36,23.28,24.64,.24),
  lintel(middle + 1.41,.36,23.28,24.64,.24),
  lintel(middle,.28,27.92,28.48,.23),
  lintel(-2.87,1.10,19.92,20.29,.26),
  lintel(4.02,1.10,19.92,20.29,.26),
];

const building = union([hall,front,rear]).subtract(union(details));
const overhangs = downFaces(building, base);
console.log('Overhang', overhangs, 'verbonden delen', building.decompose().length, 'genus', building.genus());
if (building.decompose().length !== 1 || building.genus() !== 0 || overhangs.length > 0) {
  throw new Error('Controleer openingen, verbonden delen en steunvrije onderkanten');
}

await writeLandmark({
  slug, base, nodes: [['building:kerk', building]], catalog: {
    name: 'Christelijke Gereformeerde Kerk (Soest)', origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-5.0,6.65],[-1.2,6.72],[2.5,6.77],[6.3,6.70],[10.4,6.67],
      [13.3,6.76],[14.67,4.35],[14.80,1.45],[14.73,-1.4],[14.63,-3.90],[12.15,-5.43],
      [8.52,-5.42],[4.72,-5.36],[.81,-5.43],[-3.63,-5.53]],
    replacesBuildings: [bag],
    description: 'Zaalkerk uit 1924 aan de Julianalaan in Soest met steil zadeldak, symmetrische bakstenen puntgevel, rondboogportaal en platte achterbouw.',
    realWorld: {
      address: 'Julianalaan 90, Soest', bagRegisteredYear: 1924, bagFootprintM2: 282.47,
      groundNapM: groundNap, streetGroundNapM: 18.80, rearGroundLowNapM: 16.03,
      ridgeNapM: 30.08, annexRoofNapM: 21.93, highestAhn5ReturnNapM: 29.974,
    },
    sources: ['https://www.cgksoest.nl/gemeente/4-geschiedenis',
      'https://www.cgksoest.nl/images/pic01.jpg',
      'https://www.roberth.nl/soestercourant/20120404.pdf#page=35',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0342100000009386',
      'https://www.ahn.nl/ahn-viewer'],
  },
});
