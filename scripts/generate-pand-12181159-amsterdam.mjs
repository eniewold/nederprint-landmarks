// ARTIS · Historisch bijgebouw aan het middenpad (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";
import { closeRoofContacts } from "./stationsomgeving.mjs";
import { dome, hull, prism } from "./efteling-kit.mjs";

const survey = {
  id: "0363100012181159",
  origin: [122912.46,486519.72],
  groundHeight: 44.087,
  groundSamplePoints: [[-3.376,1.964],[-2.604,3.294],[-4.147,0.634],[-4.284,2.491]],
  groundNapM: 1.097,
  parts: [
  {
    vertices: [
      [-3.753,-1.375,-0.55],
      [-0.667,3.946,-0.55],
      [3.753,1.381,-0.55],
      [0.667,-3.938,-0.55],
      [-1.281,-2.809,-0.55],
      [1.748,2.544,-0.55],
      [-3.753,-1.375,5.812],
      [-1.281,-2.809,8.373],
      [0.667,-3.938,6.193],
      [-0.667,3.946,5.895],
      [3.753,1.381,6.154],
      [1.748,2.544,8.397],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [6,0,4],
      [4,7,6],
      [8,4,3],
      [4,8,7],
      [6,1,0],
      [1,6,9],
      [2,10,3],
      [8,3,10],
      [1,9,5],
      [11,5,9],
      [5,11,10],
      [10,2,5],
      [6,7,11],
      [11,9,6],
      [7,8,10],
      [10,11,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.669,3.952],[-3.759,-1.376]],
    storeys: [[0.62,5.14,0.66]],
    bays: 2,
    arch: 0.64,
    entrance: 1,
    margin: 0.44,
    depth: 0.4,
    bands: [6.21],
    pilasters: 0,
  },
  {
    line: [[0.661,-3.94],[3.755,1.375]],
    storeys: [[0.62,5.14,0.66]],
    bays: 2,
    arch: 0.64,
    entrance: -1,
    margin: 0.44,
    depth: 0.4,
    bands: [6.59],
    pilasters: 0,
  },
  {
    line: [[3.755,1.375],[-0.669,3.952]],
    storeys: [[0.62,5.14,0.66]],
    bays: 1,
    arch: 0.64,
    entrance: -1,
    margin: 0.44,
    depth: 0.4,
    bands: [6.44],
    pilasters: 0,
  },
  {
    line: [[-3.759,-1.376],[0.661,-3.94]],
    storeys: [[0.62,5.14,0.66]],
    bays: 1,
    arch: 0.64,
    entrance: -1,
    margin: 0.44,
    depth: 0.4,
    bands: [6.48],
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
  "pand-12181159-amsterdam",
  "ARTIS · Historisch bijgebouw aan het middenpad (Amsterdam)",
  "ARTIS · Historisch bijgebouw aan het middenpad in Amsterdam. De plaats op het terrein, de contour en de kap zijn per pand bepaald. Voor de zichtbare zijden zijn de openingen vereenvoudigd op basis van de beschikbare gevelbreedte en dakvoet.",
  ["https://monumentenregister.cultureelerfgoed.nl/complexen/518277","https://www.artis.nl/media/lzdmmth0/capaciteiten-en-tarieven-2025.pdf","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
);
