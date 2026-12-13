// Tichelstraat 11 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173163",
  origin: [120521.21,488041.44],
  groundHeight: 43.557,
  groundSamplePoints: [[-5.905,-1.533],[-5.605,-2.615],[-6.204,-0.452],[-6.917,-1.813]],
  groundNapM: 0.567,
  parts: [
  {
    vertices: [
      [5.205,-0.992,-0.55],
      [-4.006,-3.335,-0.55],
      [-5.202,0.992,-0.55],
      [4.007,3.333,-0.55],
      [0.437,2.426,-0.55],
      [1.846,-1.846,-0.55],
      [4.007,3.333,6.501],
      [0.437,2.426,6.65],
      [1.846,-1.846,9.396],
      [1.846,-1.846,6.549],
      [0.437,2.426,9.405],
      [-4.006,-3.335,9.524],
      [5.205,-0.992,6.41],
      [-5.202,0.992,9.529],
    ],
    faces: [
      [5,3,0],
      [4,1,2],
      [3,5,4],
      [1,4,5],
      [4,7,6],
      [6,3,4],
      [7,10,8],
      [8,9,7],
      [9,1,5],
      [9,8,11],
      [1,9,11],
      [3,6,12],
      [12,0,3],
      [11,2,1],
      [2,11,13],
      [2,13,7],
      [7,4,2],
      [10,7,13],
      [12,5,0],
      [5,12,9],
      [11,8,10],
      [10,13,11],
      [6,7,9],
      [9,12,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.202,0.99],[-4.005,-3.336]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.95,0.72],[4.14,5.98,0.65],[6.99,8.84,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 9.48,
    sill: false,
    ledge: 3.47,
  },
  {
    line: [[5.205,-0.993],[4.008,3.332]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.93,0.72],[4.12,5.77,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "tichelstraat-11-amsterdam",
  name: "Tichelstraat 11 (Amsterdam)",
  description: "Tichelstraat 11 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00274/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005116?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
