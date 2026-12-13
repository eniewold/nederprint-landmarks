// ARTIS · Hoekgebouw aan de zuidpoort (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { rokinBuilding } from "./rokin-zuid.mjs";
import { closeRoofContacts } from "./stationsomgeving.mjs";
import { dome, hull, prism } from "./efteling-kit.mjs";

const survey = {
  id: "0363100012180605",
  origin: [123112.89,486365.65],
  groundHeight: 43.697,
  groundSamplePoints: [[4.178,1.58],[-3.063,-3.244]],
  groundNapM: 0.707,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=123106,486359,123120,486372&WIDTH=28&HEIGHT=26&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [1.095,-1.662,1.65],
      [-0.003,-0.009,1.65],
      [-1.389,-3.315,4.2106],
      [-1.389,-3.315,-0.55],
      [-0.003,-0.009,-0.55],
      [1.095,-1.662,-0.55],
      [-2.499,-1.668,3.751],
      [-2.499,-1.668,-0.55],
      [-1.098,1.644,4.4335],
      [-1.098,1.644,-0.55],
      [2.751,1.287,1.65],
      [2.751,1.287,-0.55],
      [-3.609,-0.021,3.751],
      [-3.609,-0.021,-0.55],
      [2.262,2.025,3.109],
      [2.262,2.025,-0.55],
      [2.508,1.656,1.65],
      [2.508,1.656,-0.55],
      [3.6,0.009,1.65],
      [3.6,0.009,-0.55],
      [1.41,3.309,4.2446],
      [1.41,3.309,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,2,1],
      [4,3,7],
      [8,6,1],
      [4,7,9],
      [10,1,0],
      [5,4,11],
      [12,6,8],
      [9,7,13],
      [14,8,1],
      [4,9,15],
      [1,10,16],
      [17,11,4],
      [14,1,16],
      [17,4,15],
      [18,10,0],
      [5,11,19],
      [14,20,8],
      [9,21,15],
      [3,5,2],
      [2,5,0],
      [7,3,6],
      [6,3,2],
      [9,13,8],
      [8,13,12],
      [13,7,12],
      [12,7,6],
      [11,17,10],
      [10,17,16],
      [17,15,16],
      [16,15,14],
      [5,19,0],
      [0,19,18],
      [19,11,18],
      [18,11,10],
      [15,21,14],
      [14,21,20],
      [21,9,20],
      [20,9,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.407,3.311],[-3.61,-0.017]],
    storeys: [[0.73,3.39,0.56]],
    bays: 1,
    arch: 0.37,
    entrance: 0,
    margin: 0.44,
    depth: 0.4,
    bands: [3.59],
    pilasters: 0,
  },
  {
    line: [[-3.61,-0.017],[-1.384,-3.317]],
    storeys: [[0.73,3.09,0.56]],
    bays: 1,
    arch: 0.37,
    entrance: -1,
    margin: 0.44,
    depth: 0.28,
    bands: [],
    pilasters: 0,
  },
];

// De plaats op het terrein, de contour en de kap zijn per pand bepaald. Voor de zichtbare zijden zijn de openingen vereenvoudigd op basis van de beschikbare gevelbreedte en dakvoet. Hoge uitschieters van boomkronen zijn afgevlakt. De dakhoogte onder het gebladerte is een schatting.
const details = [
];
const building = rokinBuilding({
  ...closeRoofContacts(survey, details),
  ring: facades.flatMap(({ line }) => line),
});
facades.forEach((face, i) => {
  const side = building.wall(2 * i, 2 * i + 1);
  const { bays, storeys, entrance, margin, depth, bands, arch, pilasters } = face;
  const pitch = (side.width - 2 * margin) / bays;
  for (const [j, [low, high, ratio]] of storeys.entries()) {
    for (let k=0; k<bays; k++) {
      const door = j === 0 && k === entrance;
      const x = margin + (k + 0.5) * pitch;
      side.opening(x, pitch * ratio, door ? 0.12 : low, high, depth, j ? 0 : arch);
    }
  }
  for(const z of bands) side.band(margin, side.width-margin, z-.52, z, .24);
  if(pilasters) side.pilasters(pilasters, .58, storeys.at(-1)[1]+.23, .62);
});
await building.save(
  "pand-12180605-amsterdam",
  "ARTIS · Hoekgebouw aan de zuidpoort (Amsterdam)",
  "ARTIS · Hoekgebouw aan de zuidpoort in Amsterdam. De plaats op het terrein, de contour en de kap zijn per pand bepaald. Voor de zichtbare zijden zijn de openingen vereenvoudigd op basis van de beschikbare gevelbreedte en dakvoet. Hoge uitschieters van boomkronen zijn afgevlakt. De dakhoogte onder het gebladerte is een schatting.",
  ["https://monumentenregister.cultureelerfgoed.nl/complexen/518277","https://www.artis.nl/media/lzdmmth0/capaciteiten-en-tarieven-2025.pdf"],
);
