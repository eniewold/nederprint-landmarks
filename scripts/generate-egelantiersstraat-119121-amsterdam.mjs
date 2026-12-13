// Egelantiersstraat 119–121 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170053",
  origin: [120462.59,487699.94],
  groundHeight: 43.615,
  groundSamplePoints: [[2.081,-6.001],[5.333,-4.888],[-1.171,-7.115],[2.421,-6.995]],
  groundNapM: 0.625,
  parts: [
  {
    vertices: [
      [8.151,-2.508,-0.55],
      [-4.858,-6.962,-0.55],
      [-8.139,2.479,-0.55],
      [4.866,6.945,-0.55],
      [-2.09,4.556,-0.55],
      [5.135,6.171,-0.55],
      [4.866,6.945,8.805],
      [-2.09,4.556,8.847],
      [-1.241,4.112,11.006],
      [-1.241,4.112,8.407],
      [-2.09,4.556,11.008],
      [-8.139,2.479,11.005],
      [-4.858,-6.962,10.968],
      [5.135,6.171,11.009],
      [5.135,6.171,8.293],
      [8.151,-2.508,10.975],
    ],
    faces: [
      [4,3,5],
      [4,0,1],
      [1,2,4],
      [0,4,5],
      [4,7,6],
      [6,3,4],
      [7,10,8],
      [8,9,7],
      [12,2,1],
      [2,12,11],
      [9,8,13],
      [13,14,9],
      [3,6,14],
      [14,5,3],
      [12,1,0],
      [0,15,12],
      [2,11,7],
      [7,4,2],
      [10,7,11],
      [14,13,15],
      [0,5,14],
      [14,15,0],
      [7,9,6],
      [14,6,9],
      [11,12,8],
      [8,10,11],
      [15,13,8],
      [15,8,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.863,6.955],[-8.142,2.49]],
    margin: 0.44,
    bays: 5,
    entrance: 2,
    storeys: [[0.81,4.32,0.635],[5.51,8.27,0.635]],
    depth: 0.41,
    arch: 0,
    crown: 8.63,
    sill: false,
    ledge: 4.56,
  },
  {
    line: [[-4.861,-6.951],[8.148,-2.497]],
    margin: 0.44,
    bays: 5,
    entrance: -1,
    storeys: [[0.53,3.43,0.635],[4.62,6.95,0.635],[7.96,10.29,0.635]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "egelantiersstraat-119121-amsterdam",
  name: "Egelantiersstraat 119–121 (Amsterdam)",
  description: "Egelantiersstraat 119–121 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 5 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00823/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002804?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
