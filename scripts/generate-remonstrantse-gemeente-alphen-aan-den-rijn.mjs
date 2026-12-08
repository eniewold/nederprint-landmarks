import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'remonstrantse-gemeente-alphen-aan-den-rijn';
const origin = [105470,460348];
const angle = 3.52 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = .59;
const base = -.48;
const height = nap => nap - groundNap;
const bag = 'NL.IMBAG.Pand.0484100000013031';

function rectangle(x0,x1,y0,y1) {
  return [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
}

function roofed(outline, planes, floor = base) {
  return planes.reduce((mesh, [a, b, c]) => {
    const n = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / n, b / n, -1 / n], -height(c) / n);
  }, prism(outline, floor, height(9)));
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
  return opening(face, centre, [[-r, sill], [r, sill], [r, head, true], [-r, head, true]], depth);
}

function roundArch(face, centre, width, sill, spring, rise, depth) {
  const r = width / 2;
  return opening(face,centre,[[-r,sill],[r,sill],[r,spring],
    [r*.71,spring+rise*.70],[0,spring+rise],
    [-r*.71,spring+rise*.70],[-r,spring]],depth);
}



function pointed(face,centre,width,sill,spring,tip,depth) {
  const r = width/2;
  return opening(face,centre,[[-r,sill],[r,sill],[r,spring],
    [.72*r,spring+.55*(tip-spring)],[0,tip],
    [-.72*r,spring+.55*(tip-spring)],[-r,spring]],depth);
}

function oculus(face,centre,nap,r,depth) {
  const profile = Array.from({length: 12},(_,i) => {
    const t = i*Math.PI/6;
    return [r*Math.cos(t),nap+r*Math.sin(t)];
  });
  return opening(face,centre,profile,depth);
}

// De oostzijde staat een paar graden uit het haakse hoofdvlak.
const eastSouth = [6.12,-1.46];
const eastNorth = [5.99,4.23];
const westNorth = [-5.52,4.26];
const westSouth = [-5.50,-1.50];
const hall = roofed([westSouth,eastSouth,eastNorth,westNorth],[
  [-.009,.772,6.495],[-.007,-.727,8.497],[.739,.005,9.411],
]);
const entrance = roofed([[-5.50,-4.46],[-1.81,-4.48],[-1.76,-1.31],[-5.49,-1.32]],[
  [.933,-.029,8.397],[-.861,-.053,1.959],
]);
const chimney = roofed(rectangle(-3.99,-3.09,-4.46,-3.53),[[.004,.003,5.63]],height(4.59));
const ark = roofed([[5.87,.56],[6.72,.61],[6.66,2.26],[5.87,2.23]],[
  [-.96,.008,10.48],[-.21,1.05,4.01],[-.27,-.88,7.03],
]);

const south = facade(westSouth,eastSouth);
const north = facade(eastNorth,westNorth);
const east = facade(eastSouth,eastNorth);
const west = facade(westNorth,westSouth);
const windows = [
  oculus(east,2.79,6.14,.66,.23),
  oculus(west,2.86,4.51,.49,.21),
  roundArch(east,.98,.98,1.84,4.30,.53,.26),
  roundArch(east,4.54,.99,1.84,4.30,.53,.26),
  lintel(facade([-1.81,-4.48],[-1.77,-1.34]),1.63,1.35,.72,2.87,.33),
  roundArch(facade([-5.50,-4.46],[-1.81,-4.48]),1.71,.89,1.54,2.73,.45,.28),
];
for (const x of [4.99,7.46,9.92]) {
  windows.push(pointed(south,x,1.42,1.74,3.83,4.64,.33));
}
for (const x of [1.73,4.20,6.66]) {
  windows.push(pointed(north,x,1.42,1.78,3.84,4.66,.31));
}
const building = union([hall,entrance,chimney,ark]).subtract(union(windows));
const overhangs = downFaces(building,base);
console.log('Overhang',overhangs,'verbonden delen',building.decompose().length,'genus',building.genus());
if (building.decompose().length !== 1 || building.genus() !== 0 || overhangs.length > 0) {
  throw new Error('Controleer openingen, verbonden delen en steunvrije onderkanten');
}

await writeLandmark({
  slug, base, nodes: [['building:kerk',building]], catalog: {
    name: 'Remonstrantse gemeente (Alphen aan den Rijn)', origin,xAxis,groundOffsetMetres: 0,
    groundSamplePoints: [[-6.89,-4.46],[-6.89,-2.61],[-5.74,-5.58],[-3.73,-5.77],
      [-1.57,-5.72],[-.67,-4.28],[-.57,-3.04],[1.28,-2.71],[2.98,-2.77],[4.63,-2.72],
      [6.10,-2.77],[7.26,-1.78],[-.04,5.05],[1.81,5.23],[4.40,5.15],[-3.53,5.10]],
    replacesBuildings: [bag],
    description: 'Voormalige synagoge uit 1896 met spitsboogvensters, een roosvenster en een lage zuidelijke entree.',
    realWorld: {
      address: 'Samuel Aardewerksteeg 11, Alphen aan den Rijn', firstUseYear: 1896,
      bagRegisteredYear: 1896, bagFootprintM2: 78.40, groundNapM: groundNap,
      ridgeNapM: 7.55, maxAhn5NapM: 7.693,
    },
    sources: ['https://monumentenregister.cultureelerfgoed.nl/monumenten/516139',
      'https://alphen.remonstranten.nl/kerkgebouw-2/',
      'https://www.openmonumentendag.nl/monument/synagoge-2/',
      'https://commons.wikimedia.org/wiki/Category:Synagoge_(Alphen_aan_den_Rijn)',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0484100000013031',
      'https://www.ahn.nl/ahn-viewer'],
  },
});
