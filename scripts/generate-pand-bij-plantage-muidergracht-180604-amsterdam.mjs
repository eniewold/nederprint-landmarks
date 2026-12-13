// ARTIS · Bijgebouw aan de zuidkade (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { rokinBuilding } from "./rokin-zuid.mjs";
import { closeRoofContacts } from "./stationsomgeving.mjs";
import { dome, hull, prism } from "./efteling-kit.mjs";

const survey = {
  id: "0363100012180604",
  origin: [123128.26,486376.59],
  groundHeight: 43.64,
  groundSamplePoints: [[2.659,0.802],[-1.752,-2.201]],
  groundNapM: 0.65,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  courts: 0,
  parts: [
  {
    vertices: [
      [-2.13,0.7377,5.7636],
      [-0.1921,-2.1723,4.2985],
      [2.0363,-0.6897,4.3686],
      [2.0363,-0.6897,-0.55],
      [-0.1921,-2.1723,-0.55],
      [-2.13,0.7377,-0.55],
      [0.1893,1.8004,5.6573],
      [0.1893,1.8004,-0.55],
      [-0.0352,2.1283,5.8236],
      [-0.0352,2.1283,-0.55],
      [0.3228,1.8924,5.6675],
      [0.3228,1.8924,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,0,2],
      [3,5,7],
      [6,8,0],
      [5,9,7],
      [10,6,2],
      [3,7,11],
      [5,4,0],
      [0,4,1],
      [4,3,1],
      [1,3,2],
      [7,9,6],
      [6,9,8],
      [9,5,8],
      [8,5,0],
      [3,11,2],
      [2,11,10],
      [11,7,10],
      [10,7,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.04,-0.689],[-0.033,2.131]],
    storeys: [[0.73,3.43,0.56]],
    bays: 1,
    arch: 0.37,
    entrance: 0,
    margin: 0.44,
    depth: 0.28,
    bands: [],
    pilasters: 0,
  },
  {
    line: [[-2.127,0.741],[-0.197,-2.171]],
    storeys: [[0.73,3.43,0.56]],
    bays: 1,
    arch: 0.37,
    entrance: -1,
    margin: 0.44,
    depth: 0.28,
    bands: [],
    pilasters: 0,
  },
  {
    line: [[-0.197,-2.171],[2.04,-0.689]],
    storeys: [[0.73,3.43,0.56]],
    bays: 1,
    arch: 0.37,
    entrance: -1,
    margin: 0.44,
    depth: 0.28,
    bands: [],
    pilasters: 0,
  },
  {
    line: [[-0.033,2.131],[-2.127,0.741]],
    storeys: [[0.73,3.43,0.541]],
    bays: 1,
    arch: 0.37,
    entrance: -1,
    margin: 0.44,
    depth: 0.28,
    bands: [],
    pilasters: 0,
  },
];

// De gevel aan het water en de kant van het park zijn afzonderlijk beoordeeld. De lage daklijn en grotere poortopeningen zijn afgestemd op de plaatselijke hoogte en breedte.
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
  "pand-bij-plantage-muidergracht-180604-amsterdam",
  "ARTIS · Bijgebouw aan de zuidkade (Amsterdam)",
  "ARTIS · Bijgebouw aan de zuidkade in Amsterdam. De gevel aan het water en de kant van het park zijn afzonderlijk beoordeeld. De lage daklijn en grotere poortopeningen zijn afgestemd op de plaatselijke hoogte en breedte.",
  ["https://monumentenregister.cultureelerfgoed.nl/complexen/518277","https://www.artis.nl/media/lzdmmth0/capaciteiten-en-tarieven-2025.pdf","https://t1.data.amsterdam.nl/panorama/2021/01/22/TMX7316010203-001975/pano_0000_000834/equirectangular/panorama_4000.jpg","https://service.pdok.nl/lv/bag/wfs/v2_0","https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0","https://service.pdok.nl/rws/ahn/wcs/v1_0","https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen"],
);
