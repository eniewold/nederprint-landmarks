import { box, downFaces, hull, prism, union, writeLandmark } from './efteling-kit.mjs';

// Model van het huidige pand aan de Brink. De grondcontour volgt BAG.
// De dakvlakken gebruiken AHN-hoogtes in NAP. Foto's bepalen de vorm van de geveldetails.
const slug = 'boskapel-muiderberg';
const origin = [136334, 482241];
const angle = 130.24 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 2.56;
const base = -.50;
const z = nap => nap - groundNap;
const outline = [
  [9.16,2.75], [9.17,6.80], [6.35,6.81], [6.35,7.36], [-8.51,7.26], [-8.53,2.97],
  [-5.55,2.96], [-5.55,2.45], [-3.01,2.44], [-3.01,-10.81], [-.71,-10.80],
  [-.71,-9.30], [1.39,-9.31], [1.39,-10.81], [3.69,-10.81], [3.76,2.44], [6.06,2.43], [6.06,2.73],
];
const footprint = prism(outline, base, z(11));

function cappedVolume([x0, y0, x1, y1], planes) {
  return planes.reduce((mesh, [a, b, level]) => {
    const n = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / n, b / n, -1 / n], -z(level) / n);
  }, footprint.intersect(box(x0, y0, base - .1, x1, y1, z(11))));
}

const brinkRoof = cappedVolume([-5.60,.68,6.54,7.44], [[0,.728,6.1788],[0,-.728,12.2212]]);
const gardenRoof = cappedVolume([-3.10,-8.22,3.83,4.35], [[.757,-.0175,9.0118],[-.7272,.012,9.4697]]);
const lowGardenWing = cappedVolume([-3.10,-10.90,3.83,-7.90], [[.0026,.0697,6.0877]]);
const northWing = cappedVolume([6.43,2.36,9.22,6.93], [[.0163,.7367,3.7386],[-.0179,-.7431,10.9687]]);
const southWing = cappedVolume([-8.59,2.38,-5.48,7.42], [[.513,-.0204,9.4933]]);

function frontDormer(centre, width, endY, cap) {
  return cappedVolume([centre-width/2,4.40,centre+width/2,endY], [[0,-.10,cap + .10*endY]]);
}

const dormers = [
  frontDormer(3.35,2.55,6.15,8.85),
  frontDormer(-3.02,2.48,6.12,8.80),
  cappedVolume([.84,-5.30,3.18,-.89], [[.04,0,8.31]]),
  cappedVolume([-2.63,-5.00,-.78,-1.23], [[-.105,0,8.26]]),
];

const chimney = box(.18,4.40,z(8.42),1.01,5.04,z(10.03));

function brinkRecess(centre, width, sill, head, depth, wallY) {
  const shape = [
    [-width/2,sill], [width/2,sill], [width/2,head-.51],
    [width/2-.48,head], [-width/2+.48,head], [-width/2,head-.51],
  ];
  return hull([wallY-depth,wallY+.30].flatMap(y =>
    shape.map(([dx,nap], index)=>[centre+dx,y,z(nap+(index >= 2 ? 1.18*(y-wallY) : 0))])));
}

const windowRecesses = [
  brinkRecess(4.0,1.56,3.41,6.01,.36,7.34),
  brinkRecess(-3.36,1.59,3.39,5.99,.36,7.30),
];

const relief = hull([
  [6.97,1,3.52,6.31],
  [7.62,.80,4.23,6.06],
].flatMap(([y,width,sill,head])=>[
  [-width/2,sill+.29],[0,sill],[width/2,sill+.29],[width/2,head-.32],
  [.08,head],[-width/2,head-.40],
].map(([x,nap])=>[x+.53,y,z(nap)])));

const gableGlass = hull([-8.40,-7.80].flatMap(y => [
  [-1.77,5.48], [2.28,5.48], [2.28,7.18], [.18,8.52], [-1.77,7.30],
].map(([x,nap], index)=>[x,y,z(nap-(index >= 2 ? 1.28*(y+8.22) : 0))])));

const silhouette = union([
  prism(outline, base, z(4.6)), brinkRoof, gardenRoof, lowGardenWing, northWing, southWing,
  ...dormers, chimney, relief,
]);
const landmark = silhouette.subtract(union([...windowRecesses, gableGlass]));
const parts = landmark.decompose();
if (landmark.status() !== 'NoError' || parts.length !== 1 || landmark.genus() !== 0) {
  throw Error(JSON.stringify({ meshStatus: landmark.status(), parts: parts.length, genus: landmark.genus() }));
}
const steep = downFaces(landmark, base);
if (steep.length) throw Error(JSON.stringify(steep));

await writeLandmark({
  slug, base, nodes: [['building:kerk',landmark]],
  catalog: {
    name: 'Boskapel (Muiderberg)', origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-10,3],[-10,7],[-8,9],[-5,9],[-2,9],[1,9],[4,9],[7,8],[10,7],[10,3],
      [7,1],[5,0],[5,-3],[5,-6],[5,-9],[4,-12],[1,-12],[-2,-12],[-5,-10],[-5,-6],[-5,-3],[-5,1],[-8,1]],
    replacesBuildings: ['NL.IMBAG.Pand.0424100000001871'],
    description: 'Voormalige Boskapel met twee haakse zadeldaken, lage zijvleugels, dakkapellen en het gevelreliëf aan de Brink.',
    realWorld: {
      construction: 'rond 1880, tot woonhuis herbestemd in 2020', bagFootprintM2: 168.25,
      groundNapM: groundNap, ridgeNapM: 9.23, chimneyTopNapM: 10.03,
    },
    sources: [
      'https://historischmuiderberg.nl/glossary/boskapel/',
      'https://www.parochievanlevendwater.nl/geschiedenis-muiderberg/',
      'https://gooisemeren.nl/bouwen-en-verbouwen/monumenten-overzicht/monumenten-muiderberg/',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0424100000001871',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
