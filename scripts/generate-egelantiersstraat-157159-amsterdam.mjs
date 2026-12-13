// Egelantiersstraat 157–159 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174435",
  origin: [120366.83,487666.91],
  groundHeight: 43.37,
  groundSamplePoints: [[2.368,-6.643],[0.086,-7.449],[4.649,-5.838],[2.717,-7.633]],
  groundNapM: 0.38,
  parts: [
  {
    vertices: [
      [6.484,-3.769,-0.55],
      [-2.641,-6.992,-0.55],
      [-6.473,3.732,-0.55],
      [2.643,7.0,-0.55],
      [5.851,-1.993,-0.55],
      [-3.219,-5.376,-0.55],
      [-3.219,-5.376,11.006],
      [-3.219,-5.376,8.039],
      [5.851,-1.993,7.572],
      [5.851,-1.993,10.996],
      [6.484,-3.769,6.12],
      [-2.641,-6.992,6.718],
      [-6.473,3.732,11.074],
      [2.643,7.0,11.063],
    ],
    faces: [
      [5,4,0],
      [0,1,5],
      [4,2,3],
      [2,4,5],
      [9,7,8],
      [7,9,6],
      [4,8,10],
      [10,0,4],
      [11,5,1],
      [5,11,7],
      [7,2,5],
      [7,6,12],
      [2,7,12],
      [2,12,13],
      [13,3,2],
      [3,13,8],
      [8,4,3],
      [9,8,13],
      [10,1,0],
      [1,10,11],
      [12,6,9],
      [9,13,12],
      [8,7,10],
      [11,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.639,7.011],[-6.476,3.742]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.57,0.68],[3.76,5.3,0.65],[6.31,7.84,0.65],[8.85,10.38,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 11.02,
    sill: false,
    ledge: 3.09,
  },
  {
    line: [[-2.645,-6.982],[6.481,-3.759]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.02,0.679],[4.21,5.95,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "egelantiersstraat-157159-amsterdam",
  name: "Egelantiersstraat 157–159 (Amsterdam)",
  description: "Egelantiersstraat 157–159 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00803/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002804?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
