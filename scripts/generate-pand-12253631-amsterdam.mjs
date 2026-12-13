// ARTIS · Paviljoen aan het Artisplein (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";
import { closeRoofContacts } from "./stationsomgeving.mjs";
import { dome, hull, prism } from "./efteling-kit.mjs";

const survey = {
  id: "0363100012253631",
  origin: [122758.85,486638.4],
  groundHeight: 43.775,
  groundSamplePoints: [[-2.351,-4.212],[-5.13,-2.659],[0.428,-5.765],[-2.863,-5.129]],
  groundNapM: 0.785,
  parts: [
  {
    vertices: [
      [-3.86,6.143,-0.55],
      [7.257,-0.071,-0.55],
      [3.863,-6.141,-0.55],
      [-7.253,0.072,-0.55],
      [6.783,-0.918,-0.55],
      [-4.401,5.175,-0.55],
      [0.363,3.782,-0.55],
      [-5.546,-0.882,-0.55],
      [3.863,-6.141,7.113],
      [6.783,-0.918,3.923],
      [6.783,-0.918,6.715],
      [-5.546,-0.882,7.065],
      [-5.546,-0.882,6.595],
      [-7.253,0.072,6.583],
      [-4.401,5.175,6.427],
      [-4.401,5.175,3.092],
      [-5.052,1.8,6.889],
      [-5.052,1.8,6.521],
      [-2.934,4.376,6.673],
      [-2.934,4.376,6.437],
      [0.077,2.736,6.686],
      [0.077,2.736,3.99],
      [0.077,2.736,3.211],
      [-2.934,4.376,3.131],
      [-3.86,6.143,3.077],
      [7.257,-0.071,3.757],
      [0.363,3.782,3.812],
      [0.363,3.782,3.191],
    ],
    faces: [
      [6,1,4],
      [6,2,7],
      [7,3,5],
      [5,0,6],
      [2,6,4],
      [7,5,6],
      [9,10,8],
      [2,4,9],
      [9,8,2],
      [12,7,2],
      [12,8,11],
      [8,12,2],
      [13,3,7],
      [7,12,13],
      [15,5,3],
      [15,13,14],
      [13,15,3],
      [16,17,12],
      [12,11,16],
      [18,19,17],
      [17,16,18],
      [19,18,20],
      [22,23,21],
      [19,20,21],
      [19,21,23],
      [15,14,23],
      [19,23,14],
      [24,0,5],
      [5,15,24],
      [21,20,10],
      [10,9,21],
      [1,25,4],
      [9,4,25],
      [26,27,22],
      [22,21,26],
      [27,26,25],
      [1,6,27],
      [27,25,1],
      [0,24,6],
      [27,6,24],
      [13,12,17],
      [19,14,17],
      [13,17,14],
      [11,8,20],
      [18,16,20],
      [10,20,8],
      [11,20,16],
      [21,9,25],
      [25,26,21],
      [23,22,27],
      [24,15,23],
      [23,27,24],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.26,-0.07],[-3.861,6.146]],
    storeys: [[0.62,2.68,0.66]],
    bays: 3,
    arch: 0.64,
    entrance: 1,
    margin: 0.44,
    depth: 0.4,
    bands: [2.95],
    pilasters: 0,
  },
  {
    line: [[-7.256,0.071],[3.864,-6.145]],
    storeys: [[0.62,5.14,0.66]],
    bays: 3,
    arch: 0.64,
    entrance: -1,
    margin: 0.44,
    depth: 0.4,
    bands: [6.83],
    pilasters: 0,
  },
  {
    line: [[-3.861,6.146],[-7.256,0.071]],
    storeys: [[0.62,5.14,0.66]],
    bays: 2,
    arch: 0.64,
    entrance: -1,
    margin: 0.44,
    depth: 0.4,
    bands: [6.08],
    pilasters: 0,
  },
  {
    line: [[3.864,-6.145],[7.26,-0.07]],
    storeys: [[0.62,5.14,0.66]],
    bays: 2,
    arch: 0.64,
    entrance: -1,
    margin: 0.44,
    depth: 0.4,
    bands: [6.42],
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
  "pand-12253631-amsterdam",
  "ARTIS · Paviljoen aan het Artisplein (Amsterdam)",
  "ARTIS · Paviljoen aan het Artisplein in Amsterdam. De plaats op het terrein, de contour en de kap zijn per pand bepaald. Voor de zichtbare zijden zijn de openingen vereenvoudigd op basis van de beschikbare gevelbreedte en dakvoet.",
  ["https://monumentenregister.cultureelerfgoed.nl/complexen/518277","https://www.artis.nl/media/lzdmmth0/capaciteiten-en-tarieven-2025.pdf","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
);
