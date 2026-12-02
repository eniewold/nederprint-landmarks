// Grote of Sint-Nicolaaskerk te Edam, met drie hallenkappen en westtoren.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'grote-kerk-edam';
const origin = [131961, 503144];
const angle = Math.atan2(0.055, 1);
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 0.45;
const base = 0;
const nap = z => z - groundNap;

function roofed(outline, planes, bottom = base) {
  let solid = prism(outline, bottom, 46);
  for (const [a, b, c] of planes) {
    const length = Math.hypot(a, b, 1);
    solid = solid.trimByPlane([a / length, b / length, -1 / length], -nap(c) / length);
  }
  return solid;
}

function taper(lower, upper, low, high) {
  return hull([...ring3(lower, nap(low)), ...ring3(upper, nap(high))]);
}

// De westelijke beuken hebben elk een eigen nok en een rechte westelijke topgevel.
const northNave = roofed([[-46.963, 4.68], [-8.45, 4.56], [-8.45, 13.77], [-9.829, 13.743],
  [-9.787, 14.951], [-16.08, 14.974], [-21.631, 14.866], [-35.05, 15.041],
  [-39.67, 15.269], [-46.906, 15.656]], [[0.031, 1.523, 7.207], [-0.025, -1.690, 37.776]]);
const centralNave = roofed([[-40.23, -6.80], [-7.40, -7.06], [-7.40, 4.97], [-40.26, 4.99]],
  [[0.008, 1.436, 23.520], [-0.006, -1.398, 19.782]]);
const southNave = roofed([[-39.964, -7.678], [-39.663, -7.714], [-39.801, -19.472],
  [-33.851, -19.147], [-33.777, -17.845], [-22.808, -17.658], [-20.115, -17.611],
  [-12.30, -17.628], [-9.162, -17.771], [-9.274, -16.506], [-7.13, -16.42], [-7.10, -6.55]],
  [[-0.018, 1.600, 40.779], [0.010, -1.488, 3.450]]);
const southSideRoof = roofed([[-39.801, -19.472], [-33.851, -19.147], [-33.793, -17.75],
  [-39.77, -17.70]], [[-0.032, 0.764, 26.228]]);

// De dwarse kap snijdt door de lengtebeuken en eindigt in beide topgevels.
const crossRoof = roofed([[-9.83, -16.50], [1.50, -16.028], [1.493, 13.895], [-9.829, 13.744]],
  [[1.452, 0.019, 27.315], [-1.440, -0.018, 16.235]]);
const southCrossGable = roofed([[-9.256, -16.555], [1.465, -16.049], [1.48, -15.75],
  [-9.24, -16.23]], [[1.448, 0.007, 27.55], [-1.426, -0.003, 16.53]]);
const northCrossGable = roofed([[-9.829, 13.454], [1.201, 13.610], [1.201, 13.929],
  [-9.829, 13.766]], [[1.46, 0.049, 27.54], [-1.476, 0.067, 14.99]]);

// Aan de oostzijde is alleen het middenkoor vijfzijdig gesloten.
const southChoir = roofed([[0.89, -16.040], [1.436, -17.678], [33.235, -17.426],
  [33.337, -6.827], [0.95, -6.44]], [[-0.009, 1.582, 40.390], [0.005, -1.541, 3.451]]);
const centralChoir = roofed([[-0.82, -6.814], [33.337, -6.827], [36.442, -5.545],
  [38.578, -2.654], [38.587, 1.166], [36.369, 4.191], [33.027, 5.480], [-0.86, 5.05]],
  [[-0.011, 1.401, 22.783], [0.009, -1.420, 20.468], [-1.355, -0.648, 65.368],
   [-1.260, 0.706, 62.915], [-0.456, -1.384, 35.360], [-0.506, 1.268, 38.398]]);
const northChoir = roofed([[0.88, 4.88], [33.028, 5.215], [32.843, 15.508],
  [20.177, 15.476], [13.645, 15.581], [7.751, 15.505], [1.493, 15.294], [1.201, 13.70]],
  [[-0.004, 1.534, 5.914], [0.002, -1.637, 38.209]]);

const northPorch = roofed([[7.77, 15.30], [13.647, 15.39], [13.463, 20.59], [7.797, 20.394]],
  [[1.494, -0.017, -4.214], [-1.512, -0.079, 29.205]]);
const southPorch = roofed([[-28.008, -17.46], [-22.799, -17.42], [-22.755, -22.833],
  [-27.956, -22.887]], [[1.235, -0.012, 42.55], [-1.218, 0.011, -19.93]]);

// De zuidelijke librije heeft een eigen langskap, kruisende gevelkap en driezijdige erker.
const library = roofed([[13.158, -17.34], [28.26, -17.25], [28.637, -24.382], [13.077, -24.571]],
  [[-0.027, -1.253, -14.235], [-0.013, 1.452, 42.358]]);
const libraryCross = roofed(rect(17.91, -24.49, 23.86, -21.01),
  [[1.446, -0.045, -19.842], [-1.679, -0.267, 40.916]]);
const bay = [[17.96, -24.02], [18.373, -25.266], [18.887, -25.633],
  [20.071, -25.541], [20.909, -24.747], [20.855, -24.12]];
const libraryBay = roofed(bay, [[0.22, 1.05, 28.84], [1.56, 0.020, -22.75], [-1.47, 0.035, 35.90]]);

const details = [];
// Hoogte en voetomtrek van de toren uit BAG en AHN, geleding op basis van foto's.
const towerFoot = [[-48.018, -5.174], [-40.173, -5.255], [-40.05, 2.949], [-48.055, 2.976]];
const towerCornice = [[-48.09, -5.25], [-40.09, -5.34], [-39.98, 3.03], [-48.13, 3.07]];
const towerCentre = [-44.15, -1.20];
const square = ([x, y], half) => rect(x - half, y - half, x + half, y + half);
const spire = r => circle(towerCentre, r, 8, Math.PI / 8);
const spireTopNap = 39.96;
details.push(prism(towerFoot, base, nap(29.62)),
  hull([...ring3(towerFoot, nap(29.24)), ...ring3(towerCornice, nap(29.59)),
    ...ring3(towerCornice, nap(29.78))]),
  taper(square(towerCentre, 3.44), spire(2.07), 29.68, 32.63),
  taper(spire(2.04), spire(0.92), 32.61, 36.82),
  taper(spire(0.92), spire(0.15), 36.80, spireTopNap));
const stringcourse = [[-48.08, -5.24], [-40.10, -5.33], [-39.99, 3.01], [-48.12, 3.04]];
for (const z of [8.44, 16.51, 22.94]) {
  details.push(hull([...ring3(towerFoot, nap(z - 0.30)), ...ring3(stringcourse, nap(z)),
    ...ring3(stringcourse, nap(z + 0.08))]));
}

// Buitenste gevelwanden krijgen steunberen met twee afgeschuinde versnijdingen.
function pier([x, y], [nx, ny], width, extension, head) {
  const shape = (edge, span) => [
    [x + ny * span - nx * 0.54, y - nx * span - ny * 0.54],
    [x - ny * span - nx * 0.54, y + nx * span - ny * 0.54],
    [x - ny * span + nx * edge, y + nx * span + ny * edge],
    [x + ny * span + nx * edge, y - nx * span + ny * edge],
  ];
  const lower = shape(extension, width / 2);
  const mid = shape(extension * 0.78, width / 2);
  return union([
    hull([...ring3(lower, base), ...ring3(lower, nap(head * 0.31)), ...ring3(mid, nap(head * 0.48))]),
    hull([...ring3(mid, nap(head * 0.45)), ...ring3(mid, nap(head - 2.15)),
      ...ring3(shape(0.05, width * 0.44), nap(head))]),
  ]);
}
const northButtresses = [[-45.93,15.59],[-40.3,15.31],[-34.30,15.04],[-28.48,14.95],[-22.75,14.87],
  [-16.98,14.95],[-10.52,14.93],[2.12,15.31],[7.12,15.49],[13.93,15.58],[20.06,15.48],
  [26.71,15.49],[32.35,15.50]];
for (const p of northButtresses) details.push(pier(p, [0, 1], 0.89, 1.17, 12.52));
const southButtresses = [[-39.27,-19.40],[-33.83,-18.80],[-28.59,-17.77],[-22.14,-17.65],
  [-16.84,-17.63],[-11.16,-17.69],[2.03,-17.66],[7.86,-17.61],[12.77,-17.57],
  [29.35,-17.47],[32.76,-17.43]];
for (const p of southButtresses) details.push(pier(p, [0, -1], 0.91, 1.19, 12.32));

for (const [p, normal] of [
  [[33.08,-7.10],[1,0]],[[36.36,-5.56],[0.84,-0.54]],[[38.51,-2.62],[0.95,-0.31]],
  [[38.51,1.14],[0.94,0.34]],[[36.31,4.14],[0.78,0.626]],[[32.98,5.48],[1,0]],
  [[32.91,14.71],[1,0]],[[-46.96,5.22],[-1,0]],[[-46.93,14.75],[-1,0]],
  [[-39.71,-18.75],[-1,0]],[[-39.70,-7.95],[-1,0]],
]) details.push(pier(p, normal, 0.97, 0.75, 12.70));

for (const [x0, x1, y, z] of [[-46.89,-46.25,10.06,22.26],[-39.65,-39.13,-12.20,22.14],
  [32.42,32.89,10.24,22.33],[32.70,33.24,-11.86,22.30],[-4.18,-3.50,13.48,22.31],
  [-4.16,-3.53,-15.92,22.70]]) {
  details.push(prism(rect(x0, y - 0.30, x1, y + 0.29), nap(z - 2.05), nap(z)));
}
const southEntranceWing = roofed(rect(19.72, -24.71, 20.98, -23.82),
  [[1.42, 0, -17.44], [-1.64, -0.09, 44.12]]);
details.push(southEntranceWing);
details.push(roofed(rect(16.06, -23.44, 17.12, -22.16),
  [[1.42, 0.34, -5.85], [-1.42, 0.34, 41.25], [0, 1.10, 35.22]], nap(7.65)));
details.push(prism(rect(25.10, -22.56, 26.13, -21.58), nap(8.82), nap(12.23)));

// Openingen zijn ingesneden als ondiep reliëf met een zelfdragende bovenkant.
function recess([x, y], [nx, ny], width, foot, head, depth, crown) {
  const r = width / 2;
  const spring = head - crown;
  const outline = [[-r, foot], [r, foot], [r, spring], [r * 0.75, spring + 0.45 * crown],
    [r * 0.38, spring + 0.80 * crown], [0, head],
    [-r * 0.38, spring + 0.80 * crown], [-r * 0.75, spring + 0.45 * crown], [-r, spring]];
  const rim = (d, drop) => outline.map(([v, h]) => [
    x + nx * d - ny * v, y + ny * d + nx * v, nap(h - (h > foot ? drop : 0)),
  ]);
  return hull([...rim(0.76, -0.98), ...rim(-depth, 1.31 * depth)]);
}

const windows = [];
for (const [x, y] of [[-43.32,15.46],[-37.40,15.12],[-31.35,15.0],[-25.57,14.9],[-19.82,14.90],
  [-13.82,14.96],[4.62,15.41],[16.77,15.52],[23.43,15.48],[29.76,15.50]]) {
  windows.push(recess([x, y], [0, 1], 2.56, 2.84, 11.84, 0.59, 1.38));
}
for (const [x, y] of [[-36.62,-19.29],[-31.20,-17.81],[-25.42,-17.71],[-19.43,-17.62],
  [-14.04,-17.628],[4.99,-17.64],[10.23,-17.59],[15.65,-17.55],[21.05,-17.52],[26.10,-17.48],
  [30.74,-17.44]]) {
  windows.push(recess([x, y], [0, -1], 2.49, 2.83, 11.69, 0.55, 1.38));
}
windows.push(recess([-4.04, 13.86], [0, 1], 3.47, 2.98, 14.99, 0.65, 1.70),
  recess([-3.80, -16.30], [0.045, -0.999], 3.53, 2.94, 15.03, 0.65, 1.72),
  recess([-46.934, 10.04], [-1, 0], 3.75, 2.72, 15.32, 0.68, 1.94),
  recess([-39.77, -12.64], [-1, 0], 3.55, 2.75, 15.18, 0.62, 1.95));
for (const [p, normal] of [
  [[32.96,8.29],[1,0]],[[32.92,12.15],[1,0]],[[33.28,-9.41],[1,0]],[[33.25,-13.93],[1,0]],
  [[34.90,-6.18],[0.39,-0.921]],[[37.51,-4.10],[0.806,-0.592]],[[38.58,-0.76],[1,0]],
  [[37.49,2.685],[0.807,0.591]],[[34.70,4.83],[0.36,0.933]],
]) {
  windows.push(recess(p, normal, 2.45, 2.91, 13.02, 0.55, 1.39));
}
windows.push(recess([10.67, 20.49], [0,1], 2.40, 0.49, 5.54, 0.57, 1.23),
  recess([-25.34,-22.86], [0,-1], 2.38, 0.47, 5.31, 0.53, 1.14),
  recess([19.47,-25.58], [0,-1], 0.96, 2.86, 5.89, 0.29, 0.45));
for (const x of [14.45, 16.41, 22.71, 24.79, 27.06]) {
  windows.push(recess([x, -24.50], [0,-1], 0.91, 1.62, 4.66, 0.39, 0.44));
}
for (const x of [18.83, 20.60, 22.41]) {
  windows.push(recess([x,-24.48], [0,-1], 0.87, 7.22, 9.40, 0.29, 0.44));
}

const towerFaces = [[[-48.04,-1.10],[-1,0]],[[-40.13,-1.10],[1,0]],
  [[-44.10,2.96],[0,1]],[[-44.10,-5.22],[0,-1]]];
for (const [[x, y], [nx, ny]] of towerFaces) {
  for (const d of [-0.57, 0.57]) {
    windows.push(recess([x - ny * d, y + nx * d], [nx, ny], 0.96, 24.08, 28.68, 0.48, 0.56));
  }
  for (const d of [-2.27, 2.27]) {
    windows.push(recess([x - ny * d, y + nx * d], [nx, ny], 0.91, 24.85, 28.66, 0.30, 0.53));
  }
  for (const d of [-1.84, 1.84]) {
    windows.push(recess([x - ny * d, y + nx * d], [nx, ny], 1.92, 17.01, 22.05, 0.47, 1.07));
  }
}
windows.push(recess([-48.04,-1.16], [-1,0], 1.78, 0.54, 4.22, 0.52, 0.73),
  recess([-48.04,-1.16], [-1,0], 1.32, 9.06, 14.93, 0.51, 1.06));

const church = union([northNave, centralNave, southNave, southSideRoof, crossRoof,
  southCrossGable, northCrossGable, southChoir, centralChoir, northChoir, northPorch, southPorch,
  library, libraryCross, libraryBay, ...details]).subtract(union(windows));
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error('Verwacht één gesloten bouwvolume, gevonden ' + church.decompose().length +
    ' delen en genus ' + church.genus());
}
const overhangs = downFaces(church, base);
if (overhangs.length) throw new Error('Neerwaartse vlakken: ' + JSON.stringify(overhangs));

await writeLandmark({
  slug, base, nodes: [['building:kerk-en-westtoren', church]],
  catalog: {
    name: 'Grote Kerk (Edam)',
    origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-50,-6],[-50,-1],[-50,4],[-48,16],[-40,16.9],[-20,16.5],[-12,16],
      [-4,15],[4,17],[12,22],[19,17],[26,16.8],[34,16.5],[35,7],[41,0],[35,-8],[35,-18.5],
      [23,-26],[15,-26],[10,-19],[-1,-18.7],[-10,-19.2],[-19,-18.7],[-25,-24.3],[-31,-19.4],
      [-40,-20.4],[-43,-9]],
    replacesBuildings: ['NL.IMBAG.Pand.0385100000013940'],
    description: 'Laatgotische driebeukige hallenkerk met dwarse kap, vijfzijdig middenkoor, librije en westtoren.',
    realWorld: {
      hallRidgesMetresAboveNap: [21.64, 21.64, 21.68], towerCorniceMetresAboveNap: 29.78,
      estimatedSpireMetresAboveNap: spireTopNap, referenceGroundMetresAboveNap: groundNap,
    },
    sources: [
      'https://service.pdok.nl/lv/bag/wfs/v2_0',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0385100000013940',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/14320',
      'https://www.grotekerkedam.nl/over-de-kerk/',
      'https://commons.wikimedia.org/wiki/Category:Grote_of_Sint-Nicolaaskerk,_Edam',
    ],
  },
});
