import { box, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'simon-de-looier-amsterdam';
const origin = [120482, 486846];
const angle = -63.09 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 0.50;
const base = -0.22;
const nap = height => height - groundNap;
const outline = [
  [-4.190, 7.653], [-4.196, 7.386], [-8.634, 7.323], [-8.751, -2.781],
  [-9.900, -2.785], [-9.811, -9.694], [9.598, -9.737], [9.631, -3.856], [9.888, 7.374],
];
const footprint = prism(outline, base, 14);

function underPlane(solid, xSlope, ySlope, intercept) {
  const size = Math.hypot(xSlope, ySlope, 1);
  return solid.trimByPlane([xSlope / size, ySlope / size, -1 / size], -nap(intercept) / size);
}

function roof(x0, y0, x1, y1, planes) {
  const clip = box(x0, y0, base - 0.1, x1, y1, 15);
  return planes.reduce((solid, plane) => underPlane(solid, ...plane), footprint.intersect(clip));
}

// Afzonderlijke daken voor de hoge zaal, de lage zijstroken en de westelijke aanbouw.
const lowerRoofs = [
  roof(-10.2, -4.95, 10.1, 8.0, [[0.008, 0, 6.61]]),
  roof(-10.2, -9.9, 10.1, -3.8, [[0, 0.966, 13.26], [0, -0.986, 0.16]]),
  roof(-10.2, -5.35, 10.1, -2.55, [[-0.007, 0.121, 5.37]]),
];
const hall = roof(-8.81, -1.32, 9.84, 5.13, [[0.003, 0.51, 8.84], [0.004, -0.47, 10.64]]);
const gableY = 1.84;
const front = y => 9.634 + 0.0229 * (y + 3.856);

function facadeStrip(y0, y1, depth, amount = 0) {
  return [
    [front(y0) - depth, y0], [front(y0) + amount, y0],
    [front(y1) + amount, y1], [front(y1) - depth, y1],
  ];
}

const sideGable = underPlane(underPlane(prism(facadeStrip(-4.18, 7.27, 0.76, 0.055), base, 14),
  0, 1.02, 11.30 - 1.02 * gableY), 0, -1.02, 11.30 + 1.02 * gableY);
const upperGable = underPlane(underPlane(prism(facadeStrip(-0.45, 4.12, 0.72, 0.11), base, 14),
  0, 0.97, 13.02 - 0.97 * gableY), 0, -0.97, 13.02 + 0.97 * gableY);
const crest = hull([...ring3(facadeStrip(1.38, 2.30, 0.53, 0.095), nap(11.25)),
  ...ring3(facadeStrip(1.42, 2.26, 0.40, 0.16), nap(13.20)),
  ...ring3(facadeStrip(1.55, 2.13, 0.30, 0.10), nap(13.40))]);

function pier(y, top) {
  const pierFoot = facadeStrip(y - 0.47, y + 0.47, 0.57, 0.18);
  const lip = facadeStrip(y - 0.54, y + 0.54, 0.57, 0.25);
  return union([
    prism(pierFoot, base, nap(top - 0.19)),
    hull([...ring3(pierFoot, nap(top - 0.25)), ...ring3(lip, nap(top - 0.14)),
      ...ring3(lip, nap(top - 0.01)), ...ring3(pierFoot, nap(top + 0.10))]),
  ]);
}
const pilasters = [[-3.77, 7.94], [-0.31, 11.64], [3.97, 11.62], [6.82, 7.97]]
  .map(([y, top]) => pier(y, top));

function recess(y, width, sill, head, rise, depth) {
  const half = width / 2;
  const spring = head - rise;
  const arch = Array.from({ length: 11 }, (_, i) => {
    const theta = Math.PI * i / 10;
    return [half * Math.cos(theta), spring + rise * Math.sin(theta)];
  });
  const path = [[-half, sill], [half, sill], ...arch];
  const face = (dx, drop) => path.map(([dy, z]) => [front(y + dy) + dx, y + dy,
    nap(z === sill ? z : z - drop)]);
  return hull([...face(0.65, -0.77), ...face(-depth, depth + 0.16)]);
}

const entrance = hull([
  ...[-1, 1].flatMap(sign => {
    const y = gableY + sign * 1.39;
    return [[front(y) + 0.62, y, nap(0.68)], [front(y) + 0.62, y, nap(4.20)],
      [front(y) - 0.53, y, nap(0.68)], [front(y) - 0.53, y, nap(3.00)]];
  }),
]);
const windows = [
  recess(gableY, 2.67, 5.37, 10.77, 1.46, 0.46),
  ...[-1.88, 5.43].flatMap(y => [recess(y, 1.48, 4.12, 7.43, 0.73, 0.34), recess(y, 1.45, 0.69, 3.85, 0.72, 0.34)]),
];

const church = union([...lowerRoofs, hall, sideGable, upperGable, crest, ...pilasters])
  .subtract(union([entrance, ...windows]));
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error('Verwacht één gesloten verbonden kerkvolume');
}
const overhangs = downFaces(church, base);
if (overhangs.length) throw new Error('Neerwaartse vlakken: ' + JSON.stringify(overhangs));

await writeLandmark({
  slug, base, nodes: [['building:kerk', church]],
  catalog: {
    name: 'Simon de Looier (Looiersgrachtkerk, Amsterdam)',
    origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[10.9, -6.5], [10.9, -3.0], [10.9, 0], [11.0, 3.0], [11.0, 6.0],
      [-9.8, 2.5], [-9.8, 5.0], [-9.8, 7.0], [-6.0, 8.1], [-2.0, 8.5]],
    replacesBuildings: ['NL.IMBAG.Pand.0363100012167890'],
    description: 'Looiersgrachtkerk uit 1894 met geschouderde tuitgevel, vier pilasters en een hoge rondboognis boven het portaal. De lokale +X-as wijst naar de Looiersgracht.',
    realWorld: {
      naveRidgeMetresAboveNap: 9.78,
      estimatedGableCrestMetresAboveNap: 13.40,
      referenceGroundMetresAboveNap: groundNap,
    },
    sources: [
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012167890',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
      'https://www.amsterdamsebinnenstad.nl/binnenstad/298/jordaankerkjes.php',
      'https://www.amsterdamopdekaart.nl/1850-1940/Looiersgracht/Looiersgrachtkerk',
      'https://www.bijsimondelooier.nl/',
    ],
  },
});
