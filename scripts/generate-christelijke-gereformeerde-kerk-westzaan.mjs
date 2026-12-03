import { box, circle, downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'christelijke-gereformeerde-kerk-westzaan';
const origin = [113422, 496076];
const angle = 188.49 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = -.54;
const base = -.66;
const floor = groundNap + base;
const z = nap => nap - groundNap;
const rect = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
const loft = sections => hull(sections.flatMap(([poly, nap]) => ring3(poly, z(nap))));

function roofed(outline, planes) {
  return planes.reduce((mesh, [a, b, c]) => {
    const n = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / n, b / n, -1 / n], -z(c) / n);
  }, prism(outline, base, z(14)));
}

// De kap van de kerkzaal eindigt achteraan in het gemeten schildvlak.
const naveRidge = 7.72;
const naveY = -2.84;
const navePlanes = [[-.004,.985,naveRidge-.985*naveY], [-.003,-.974,naveRidge+.974*naveY]];
const nave = roofed(rect(-9.06,-6.68,4.95,1.22), [...navePlanes, [-.962,.002,8.205]]);
const streetGable = roofed(rect(-9.19,-6.67,-8.71,1.22),
  navePlanes.map(([a,b,c]) => [a,b,c+.16]));

// De achterbouw is laag en plat, de glazen zijaanbouw heeft twee
// schuine dakvlakken. Het lage verbindingsdeel ligt in de binnenhoek.
const rearRoom = roofed(rect(4.62,-6.68,8.83,1.20), [[-.010,.002,3.487]]);
const connector = roofed(rect(1.71,1.02,9.85,2.78), [[-.010,.002,3.487]]);
const sideRidge = 4.50;
const sideY = 3.65;
const sideAisle = roofed(rect(1.76,1.20,9.85,6.24), [
  [.002,1.078,sideRidge-1.078*sideY], [.002,-1.121,sideRidge+1.121*sideY],
]);

// Gemetselde voorgevel met drie pinakels. Onder de kroonlijsten is het
// buitenvlak afgeschuind om de pinakels zonder steun te kunnen printen.
const streetPinnacles = [];
for (const [x,y,shaft,tip,isCorner] of [
  [-9.04,-6.21,5.48,6.24,true],
  [-9.04,.74,5.52,6.30,true],
  [-8.98,-2.83,9.03,9.92,false],
]) {
  const ring = h => rect(x-h,y-h,x+h,y+h);
  const surface = isCorner ? floor : 6.78;
  const bottomRing = isCorner ? ring(.46) : rect(-9.16,y-.45,-8.51,y+.45);
  streetPinnacles.push(
    loft([[bottomRing,surface],[ring(.46),shaft-.35]]),
    loft([[ring(.40),shaft-.53],[ring(.55),shaft-.27],[ring(.54),shaft]]),
    loft([[ring(.52),shaft-.03],[[[x,y]],tip]]),
  );
}
const doorwayFrame = roofed(rect(-9.27,-4.04,-8.99,-1.63),
  [[0, .56, 5.85], [0, -.56, 2.67]]);
const frontSteps = [
  box(-9.69,-3.93,base,-8.98,-1.77,z(-.30)),
  box(-9.47,-3.83,base,-8.96,-1.87,z(-.12)),
];
const chimney = loft([
  [rect(-.52,-3.48,.42,-2.57), 6.93],
  [rect(-.52,-3.48,.42,-2.57), 8.06],
  [rect(-.55,-3.51,.45,-2.54), 8.19],
]);

function face(x, y, nx, ny) {
  return (u, depth) => [x - ny*u + nx*depth, y + nx*u + ny*depth];
}

function recess(project, profile, depth) {
  return hull([-depth,.48].flatMap(d => profile.map(([u, nap]) =>
    [...project(u,d), z(nap + 1.24*d)])));
}

function arch(project, width, sill, spring, tip, depth = .34) {
  const half = width / 2;
  const rise = tip - spring;
  return recess(project, [
    [-half,sill],[half,sill],[half,spring],[.81*half,spring+.49*rise],
    [.49*half,spring+.79*rise],[0,tip],[-.49*half,spring+.79*rise],
    [-.81*half,spring+.49*rise],[-half,spring],
  ], depth);
}

function lesene(x, wallY, side) {
  const section = reach => [
    [x-.45,wallY-side*.20],[x+.45,wallY-side*.20],
    [x+.45,wallY+side*reach],[x-.45,wallY+side*reach],
  ];
  return loft([[section(.18),floor],[section(.18),3.49],[section(.02),3.77]]);
}

const lesenes = [-7.21,-4.48,-1.62,1.07,3.80].flatMap(x => [
  lesene(x,1.22,1), lesene(x,-6.68,-1),
]);
const front = face(-9.27,-2.83,-1,0);
const frontWall = face(-9.19,-2.83,-1,0);
const sideFront = face(1.76,sideY,-1,0);
const cuts = [
  arch(front,1.82,-.10,2.12,2.37,.40),
  recess(frontWall,circle([0,5.82],.66,16),.32),
  arch(face(-9.19,-5.22,-1,0),1.07,.62,2.01,2.33,.32),
  arch(face(-9.19,-.49,-1,0),1.07,.62,2.01,2.33,.32),
  recess(sideFront,[[-.56,-.24],[.56,-.24],[.56,2.58],[-.56,2.58]],.32),
  recess(sideFront,[[-1.40,2.77],[1.40,2.77],[0,4.13]],.29),
  arch(face(8.83,-4.66,1,0),1.11,.55,2.18,2.41,.30),
  arch(face(8.83,-2.50,1,0),1.11,.55,2.18,2.41,.30),
  arch(face(9.85,3.62,1,0),.99,.48,2.29,2.53,.29),
];
for (const x of [-3.02,-.27,2.46]) {
  cuts.push(arch(face(x,-6.68,0,-1),1.07,.79,2.82,3.38,.36));
  if (x<1.46) cuts.push(arch(face(x,1.22,0,1),1.07,.80,2.80,3.39,.36));
}
cuts.push(arch(face(-5.84,1.22,0,1),1.05,.80,2.80,3.37,.35));

const silhouette = union([nave,streetGable,rearRoom,connector,sideAisle,
  ...streetPinnacles,doorwayFrame,...frontSteps,chimney,...lesenes]);
const landmark = silhouette.subtract(union(cuts));
if (landmark.status() !== 'NoError' || landmark.decompose().length !== 1 || landmark.genus() !== 0) {
  throw Error(JSON.stringify({ status: landmark.status(), genus: landmark.genus(),
    parts: landmark.decompose().map(part => [part.volume(), part.boundingBox()]) }));
}
const tooSteep = downFaces(landmark, base);
if (tooSteep.length) throw Error(JSON.stringify(tooSteep));

await writeLandmark({
  slug, base, nodes: [['building:kerk',landmark]],
  catalog: {
    name: 'Christelijke Gereformeerde Kerk (Westzaan)', origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-10.66,-6.30],[-10.69,-3.22],[-10.68,-.52],[-10.49,2.31],
      [-7.51,2.33],[-4.43,2.33],[-1.76,2.34],[.61,2.26],[.65,5.09],[1.04,7.23],
      [4.57,6.53],[7.81,7.25],[10.61,6.10],[10.59,3.42],[10.57,1.60],[9.65,-1.72],
      [9.58,-4.12],[9.56,-6.70],[7.80,-7.70],[5.01,-7.70],[2.12,-7.71],
      [-1.52,-7.82],[-4.69,-7.75],[-7.93,-7.71]],
    replacesBuildings: ['NL.IMBAG.Pand.0479100000003531'],
    description: 'Zaalkerk aan de J.J. Allanstraat met drie spitsvormige gevelpinakels, roosvenster, achterbouw en glazen zijaanbouw.',
    realWorld: {
      address: 'J.J. Allanstraat 185, Westzaan', construction: '1907', architect: 'J.A. Versteeg',
      rearAndSideExtension: '1984', bagFootprintM2: 181.94, groundNapM: groundNap,
      naveRidgeNapM: naveRidge, pinnaclesTipNapM: 9.92, sideRoofRidgeNapM: sideRidge,
    },
    sources: [
      'https://cgkbeverwijk-westzaan.nl/geschiedenis/',
      'https://cgkbeverwijk-westzaan.nl/',
      'https://beeldbank.westzaansedigitalebeeldbank.nl/WDB/php_afbeelding.php?id=405&x=2&xx=straat',
      'https://westzaan.nl/wp-content/uploads/2024/09/559562-De-Wessaner-SEPT-2024.pdf#page=19',
      'https://www.nederland-in-beeld.nl/Noord-Holland/Westzaan/Algemeen.html',
      'https://www.zaanwiki.nl/encyclopedie/doku.php?id=kerkgebouwen',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0479100000003531',
      'https://www.ahn.nl/',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
    ],
  },
});
