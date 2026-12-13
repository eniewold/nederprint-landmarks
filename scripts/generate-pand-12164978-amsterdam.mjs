// ARTIS · Westelijke galerij aan het zuidpad (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";
import { closeRoofContacts } from "./stationsomgeving.mjs";
import { dome, hull, prism } from "./efteling-kit.mjs";

const survey = {
  id: "0363100012164978",
  origin: [122958.9,486484.21],
  groundHeight: 43.862,
  groundSamplePoints: [[-6.965,4.185],[-2.893,10.947],[-11.037,-2.576],[-7.864,4.727]],
  groundNapM: 0.872,
  parts: [
  {
    vertices: [
      [0.384,13.638,-0.55],
      [0.216,13.746,-0.55],
      [2.332,17.01,-0.55],
      [4.615,15.532,-0.55],
      [4.376,15.161,-0.55],
      [14.537,9.101,-0.55],
      [12.416,5.568,-0.55],
      [11.695,5.997,-0.55],
      [-2.812,-16.88,-0.55],
      [-13.954,-10.035,-0.55],
      [14.537,9.101,3.089],
      [4.376,15.161,3.112],
      [2.332,17.01,3.124],
      [0.216,13.746,3.078],
      [4.615,15.532,3.117],
      [-13.954,-10.035,2.749],
      [-2.812,-16.88,2.721],
      [11.695,5.997,3.041],
      [12.416,5.568,3.04],
      [8.73,5.499,3.827],
      [8.73,5.499,3.023],
      [0.804,10.768,3.047],
      [0.804,10.768,3.83],
      [-3.891,-13.586,3.641],
      [-3.891,-13.586,2.753],
      [-3.41,-14.171,2.749],
      [-3.41,-14.171,3.639],
      [-11.446,-9.379,3.639],
      [-11.446,-9.379,2.767],
      [-9.867,-9.94,2.768],
      [-9.867,-9.94,3.641],
      [0.384,13.638,3.077],
    ],
    faces: [
      [4,2,3],
      [7,5,6],
      [7,8,9],
      [2,0,1],
      [5,7,4],
      [7,9,0],
      [2,4,0],
      [4,7,0],
      [4,11,10],
      [10,5,4],
      [13,2,1],
      [2,13,12],
      [3,14,11],
      [11,4,3],
      [2,12,14],
      [14,3,2],
      [16,9,8],
      [9,16,15],
      [18,7,6],
      [7,18,17],
      [5,10,18],
      [18,6,5],
      [21,22,19],
      [19,20,21],
      [26,24,25],
      [24,26,23],
      [20,19,26],
      [26,25,20],
      [27,28,29],
      [29,30,27],
      [27,21,28],
      [21,27,22],
      [23,29,24],
      [29,23,30],
      [31,1,0],
      [1,31,13],
      [15,0,9],
      [0,15,31],
      [7,17,16],
      [16,8,7],
      [22,27,30],
      [26,19,23],
      [22,30,19],
      [23,19,30],
      [28,15,29],
      [24,29,16],
      [15,28,21],
      [12,13,31],
      [11,14,12],
      [18,10,17],
      [15,16,29],
      [31,15,21],
      [11,12,31],
      [17,10,20],
      [25,24,16],
      [31,21,11],
      [11,20,10],
      [25,16,17],
      [20,11,21],
      [20,25,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.331,17.007],[-13.955,-10.038]],
    storeys: [[0.63,2.28,0.75]],
    bays: 8,
    arch: 0.47984631174327247,
    entrance: 4,
    margin: 0.44,
    depth: 0.4,
    bands: [],
    pilasters: 4,
  },
  {
    line: [[-2.807,-16.88],[11.694,5.999]],
    storeys: [[0.63,2.25,0.75]],
    bays: 6,
    arch: 0.47382550756533326,
    entrance: -1,
    margin: 0.44,
    depth: 0.4,
    bands: [],
    pilasters: 3,
  },
  {
    line: [[-13.955,-10.038],[-2.807,-16.88]],
    storeys: [[0.63,2.19,0.75]],
    bays: 3,
    arch: 0.46490334404511496,
    entrance: -1,
    margin: 0.44,
    depth: 0.4,
    bands: [],
    pilasters: 0,
  },
  {
    line: [[14.539,9.095],[4.371,15.16]],
    storeys: [[0.63,2.55,0.75]],
    bays: 3,
    arch: 0.524657275384048,
    entrance: -1,
    margin: 0.44,
    depth: 0.4,
    bands: [2.89],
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
  "pand-12164978-amsterdam",
  "ARTIS · Westelijke galerij aan het zuidpad (Amsterdam)",
  "ARTIS · Westelijke galerij aan het zuidpad in Amsterdam. De plaats op het terrein, de contour en de kap zijn per pand bepaald. Voor de zichtbare zijden zijn de openingen vereenvoudigd op basis van de beschikbare gevelbreedte en dakvoet.",
  ["https://monumentenregister.cultureelerfgoed.nl/complexen/518277","https://www.artis.nl/media/lzdmmth0/capaciteiten-en-tarieven-2025.pdf","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
);
