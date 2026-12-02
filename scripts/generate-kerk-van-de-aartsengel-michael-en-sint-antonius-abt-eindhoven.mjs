// Voormalige Opstandingskerk (1955) aan de Alpenroosstraat in Eindhoven.
// Het hoofdvolume en de aangebouwde zalen volgen BAG, LoD2.2 en AHN.
// Foto's geven de vijfdelige glaswand, het puiwerk en het klokkenvolume.
import { box, downFaces, hull, prism, rect, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'kerk-van-de-aartsengel-michael-en-sint-antonius-abt-eindhoven';
const origin = [162416, 381327];
const angle = 15.27 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 19.40;
const base = 0;
const nap = (z) => z - groundNap;

function roofed(outline, planes, bottom = base) {
  let solid = prism(outline, bottom, 24);
  for (const [a, b, c] of planes) {
    const length = Math.hypot(a, b, 1);
    solid = solid.trimByPlane([a / length, b / length, -1 / length], -nap(c) / length);
  }
  return solid;
}

const hall = roofed([
  [-14.44, -2.45], [-14.10, -2.78], [-12.05, -7.66],
  [0.43, -7.66], [0.43, -8.44], [12.49, -4.17], [12.49, -3.99],
  [10.75, -4.00], [10.75, -0.75], [10.66, 2.45], [10.66, 11.35],
  [5.64, 13.49], [-10.05, 13.49], [-14.44, 11.17],
], [[0.001, -0.259, 34.981], [-0.001, 0.265, 33.421]]);

const vestibule = roofed([
  [-10.05, 13.03], [-4.50, 13.03], [-4.50, 20.69],
  [-8.25, 20.69], [-8.25, 19.73], [-10.05, 19.73],
], [[0.030, 0.019, 22.434]]);

const northDoorStep = box(-8.04, 20.55, base, -4.74, 20.99, 0.13);

// De lage verbindingsvleugel en de hogere platte achterzaal vallen beide
// onder hetzelfde BAG-pand als de kerkzaal.
const link = roofed([
  [0.43, -7.56], [5.40, -6.43], [12.45, -3.78], [12.55, -3.99],
  [12.55, -15.71], [10.61, -15.71], [10.60, -12.56], [0.43, -12.66],
], [[-0.001, 0.001, 22.676]]);
const rearHall = roofed([
  [-4.45, -30.01], [10.78, -30.01], [10.78, -12.35],
  [0.43, -12.35], [0.43, -12.66], [-4.45, -12.66],
], [[-0.001, 0.001, 28.484]]);

// De gemetselde wandverdikking aan de oostgevel draagt het lage kunstpaneel.
const eastPanel = roofed([
  [10.51, -0.80], [10.75, -0.79], [11.30, -0.23],
  [11.30, 2.10], [10.66, 2.47], [10.51, 2.46],
], [[0, 0, 22.64]]);
const chimney = box(5.65, -7.28, nap(22.40), 6.61, -6.23, nap(35.22));

// De klokkenopbouw heeft een schuin dak. De dakrand verbreedt via een
// afgeschuinde onderzijde, zodat de zware buitenvorm zonder steun kan printen.
const bellRoof = (x) => 39.77 - 0.26 * (x + 16.05);
const tower = roofed(rect(-15.52, -2.78, -13.69, 0.24), [[-0.26, 0, 35.597]]);
const bellCover = hull([
  ...rect(-15.44, -2.72, -13.74, 0.19).map(([x, y]) => [x, y, nap(bellRoof(x) - 0.74)]),
  ...rect(-16.05, -2.95, -13.60, 0.41).map(([x, y]) => [x, y, nap(bellRoof(x))]),
]);

function niche([x, y], [nx, ny], width, low, high, depth = 0.34) {
  const rim = (distance, drop) => [-width / 2, width / 2].flatMap((t) => [
    [x - ny * t + nx * distance, y + nx * t + ny * distance, nap(low)],
    [x - ny * t + nx * distance, y + nx * t + ny * distance, nap(high - drop)],
  ]);
  return hull([...rim(0.50, -0.65), ...rim(-depth, 1.30 * depth)]);
}

const recesses = [
  niche([-6.43, 20.69], [0, 1], 2.23, 19.54, 22.03, 0.34),
  niche([-15.52, -1.27], [-1, 0], 2.13, 36.87, 38.92, 0.40),
  niche([-14.62, 0.24], [0, 1], 1.03, 36.87, 38.83, 0.31),
  niche([-14.62, -2.78], [0, -1], 1.03, 36.87, 38.82, 0.31),
];

// Aan de Alpenroosstraat staan drie brede glasvelden met daartussen twee
// smalle stijgvelden. Elk breed veld heeft drie kolommen en acht rijen.
let groupX = -9.95;
for (const [groupWidth, columns] of [[4.12, 3], [1.02, 1], [4.12, 3], [1.02, 1], [4.12, 3]]) {
  const pitch = groupWidth / columns;
  for (let column = 0; column < columns; column++) {
    const x = groupX + (column + 0.5) * pitch;
    for (let row = 0; row < 8; row++) {
      const rowBottom = 19.95 + 1.42 * row;
      const rowTop = rowBottom + 1.22;
      const visibleBottom = x < -4.50 ? Math.max(rowBottom, 22.72) : rowBottom;
      if (rowTop - visibleBottom >= 0.47) {
        recesses.push(niche([x, 13.49], [0, 1], pitch - 0.19, visibleBottom, rowTop, 0.36));
      }
    }
  }
  groupX += groupWidth + 0.27;
}

// Het grote vierkante raam in de oostgevel heeft drie stijlenvelden.
for (const y of [5.24, 6.40, 7.56]) {
  for (const z of [25.68, 26.84, 28.00]) {
    recesses.push(niche([10.66, y], [1, 0], 0.99, z, z + 0.99, 0.35));
  }
}

// De orthofoto laat de stroken zonnepanelen op de achterzaal zien. Ieder
// veld is laag gehouden en heeft een in het platte dak verzonken voet.
const solarRows = Array.from({ length: 10 }, (_, n) => {
  const x = -3.58 + n * 1.34;
  return roofed(rect(x, -28.35, x + 1.04, -17.32),
    [[0.10, 0, 28.76 - 0.10 * x]], nap(28.35));
});
const rearRoofVent = box(3.55, -29.25, nap(28.37), 4.50, -28.25, nap(29.37));

const church = union([
  hall, vestibule, northDoorStep, link, rearHall, eastPanel,
  chimney, tower, bellCover, ...solarRows, rearRoofVent,
]).subtract(union(recesses));

if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error('Verwacht één gesloten, verbonden gebouwvolume zonder gaten: '
    + church.decompose().length + ' delen, genus ' + church.genus());
}
const overhangs = downFaces(church, base);
if (overhangs.length) throw new Error('Niet-printbare ondervlakken: ' + JSON.stringify(overhangs));

await writeLandmark({
  slug, base, nodes: [['building:kerk', church]],
  catalog: {
    name: 'Kerk van de Aartsengel Michaël en Sint Antonius Abt',
    origin, xAxis,
    groundOffsetMetres: -0.15,
    groundSamplePoints: [[-18, -5], [-15, -12], [-14, 15], [9, 14], [15, 0], [15, -20]],
    replacesBuildings: ['NL.IMBAG.Pand.0772100000264948'],
    description: 'Koptisch-orthodoxe kerk aan de Alpenroosstraat, de voormalige Opstandingskerk. Met glaswand, klokkenopbouw en aangebouwde zalen. +X volgt de nok naar het oosten.',
    realWorld: {
      completedYear: 1955, mainRidgeMetresAboveNap: 34.21,
      towerCapMetresAboveNap: 39.77, rearChimneyMetresAboveNap: 35.22,
      rearHallRoofMetresAboveNap: 28.47,
    },
    sources: [
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0772100000264948',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
      'https://koptischekerkeindhoven.nl/Onzekerk.html',
      'https://beeldmateriaal.eindhoven.nl/monumenten/GM0491.pdf',
      'https://commons.wikimedia.org/wiki/Category:Opstandingskerk,_Eindhoven',
      'https://www.eindhoveninbeeld.com/photolist_nivo3.php?nivo3_gr=Aartsengel+Micha%C3%ABl+en+St.+Antonius%2C+Koptisch',
    ],
  },
});
