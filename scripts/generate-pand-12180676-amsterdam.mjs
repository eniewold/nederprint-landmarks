// ARTIS · Bijgebouw bij de kassen (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { rokinBuilding } from "./rokin-zuid.mjs";
import { closeRoofContacts } from "./stationsomgeving.mjs";
import { dome, hull, prism } from "./efteling-kit.mjs";

const survey = {
  id: "0363100012180676",
  origin: [123177.87,486444.4],
  groundHeight: 47.185,
  groundSamplePoints: [[-2.398,0.614],[-2.608,-0.216],[-2.187,1.444],[-3.415,0.872]],
  groundNapM: 4.195,
  source: "BAG en AHN",
  sourceUrl: "https://service.pdok.nl/rws/ahn/wcs/v1_0",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [1.515,1.365,2.352],
      [-0.67,1.94,2.352],
      [-1.51,-1.38,2.352],
      [-1.51,-1.38,-0.55],
      [-0.67,1.94,-0.55],
      [1.515,1.365,-0.55],
      [0.68,-1.935,2.352],
      [0.68,-1.935,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,0,2],
      [3,5,7],
      [5,4,0],
      [0,4,1],
      [4,3,1],
      [1,3,2],
      [3,7,2],
      [2,7,6],
      [7,5,6],
      [6,5,0],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.671,1.937],[-1.51,-1.378]],
    storeys: [[0.62,1.88,0.66]],
    bays: 1,
    arch: 0.22,
    entrance: 0,
    margin: 0.44,
    depth: 0.28,
    bands: [],
    pilasters: 0,
  },
  {
    line: [[0.681,-1.932],[1.515,1.364]],
    storeys: [[0.62,1.88,0.66]],
    bays: 1,
    arch: 0.22,
    entrance: -1,
    margin: 0.44,
    depth: 0.28,
    bands: [],
    pilasters: 0,
  },
  {
    line: [[1.515,1.364],[-0.671,1.937]],
    storeys: [[0.62,1.88,0.456]],
    bays: 1,
    arch: 0.22,
    entrance: -1,
    margin: 0.44,
    depth: 0.28,
    bands: [],
    pilasters: 0,
  },
  {
    line: [[-1.51,-1.378],[0.681,-1.932]],
    storeys: [[0.62,1.88,0.457]],
    bays: 1,
    arch: 0.22,
    entrance: -1,
    margin: 0.44,
    depth: 0.28,
    bands: [],
    pilasters: 0,
  },
];

// De plaats op het terrein, de contour en de kap zijn per pand bepaald. Voor de zichtbare zijden zijn de openingen vereenvoudigd op basis van de beschikbare gevelbreedte en dakvoet.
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
  "pand-12180676-amsterdam",
  "ARTIS · Bijgebouw bij de kassen (Amsterdam)",
  "ARTIS · Bijgebouw bij de kassen in Amsterdam. De plaats op het terrein, de contour en de kap zijn per pand bepaald. Voor de zichtbare zijden zijn de openingen vereenvoudigd op basis van de beschikbare gevelbreedte en dakvoet.",
  ["https://monumentenregister.cultureelerfgoed.nl/complexen/518277","https://www.artis.nl/media/lzdmmth0/capaciteiten-en-tarieven-2025.pdf"],
);
