// Grote Bickersstraat 291–293 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176184",
  origin: [121095.06,488814.02],
  groundHeight: 44.786,
  groundSamplePoints: [[5.759,-0.593],[5.666,-1.58],[5.853,0.394],[6.805,-0.693]],
  groundNapM: 1.796,
  parts: [
  {
    vertices: [
      [4.226,-2.448,-0.55],
      [-4.594,-1.511,-0.55],
      [-4.27,2.418,-0.55],
      [4.601,1.498,-0.55],
      [0.675,-2.071,-0.55],
      [-4.525,-0.68,-0.55],
      [4.601,1.498,10.946],
      [-4.27,2.418,10.901],
      [-4.525,-0.68,10.907],
      [-4.594,-1.511,8.509],
      [4.226,-2.448,10.952],
      [0.675,-2.071,8.344],
      [0.675,-2.071,10.934],
      [0.207,-1.123,10.93],
    ],
    faces: [
      [4,3,0],
      [5,4,1],
      [4,2,3],
      [2,4,5],
      [2,7,3],
      [6,3,7],
      [9,5,1],
      [5,9,8],
      [7,2,5],
      [5,8,7],
      [3,6,0],
      [10,0,6],
      [11,12,13],
      [11,4,0],
      [11,10,12],
      [10,11,0],
      [11,1,4],
      [1,11,9],
      [6,7,13],
      [12,10,13],
      [8,13,7],
      [6,13,10],
      [13,8,9],
      [9,11,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.228,-2.439],[4.603,1.508]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.42,0.72],[4.61,6.93,0.65],[7.94,10.27,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 10.91,
    sill: false,
    ledge: 3.94,
  },
  {
    line: [[-4.267,2.427],[-4.591,-1.501]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.41,0.72],[4.6,6.9,0.65],[7.91,10.22,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "grote-bickersstraat-291293-amsterdam",
  name: "Grote Bickersstraat 291–293 (Amsterdam)",
  description: "Grote Bickersstraat 291–293 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_11-17-15_00332/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003764?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
