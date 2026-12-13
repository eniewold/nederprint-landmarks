// Lijndenstraat 36 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180800",
  origin: [123959.45,487107.66],
  groundHeight: 43.849,
  groundSamplePoints: [[3.774,3.753],[2.939,4.593],[4.61,2.913],[4.519,4.494]],
  groundNapM: 0.859,
  parts: [
  {
    vertices: [
      [1.147,4.482,-0.55],
      [4.489,1.122,-0.55],
      [-1.147,-4.484,-0.55],
      [-4.489,-1.124,-0.55],
      [-1.602,1.748,-0.55],
      [1.738,-1.615,-0.55],
      [1.738,-1.615,17.668],
      [4.489,1.122,14.358],
      [-1.147,-4.484,13.249],
      [-4.489,-1.124,13.27],
      [1.147,4.482,14.386],
      [-1.602,1.748,17.692],
    ],
    faces: [
      [1,4,0],
      [4,1,5],
      [5,2,3],
      [4,5,3],
      [7,5,1],
      [5,7,6],
      [8,2,5],
      [5,6,8],
      [8,3,2],
      [3,8,9],
      [0,10,7],
      [7,1,0],
      [4,11,10],
      [10,0,4],
      [3,9,4],
      [11,4,9],
      [7,10,11],
      [11,6,7],
      [9,8,6],
      [6,11,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.489,1.121],[1.146,4.481]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,4.36,0.513],[4.91,7.31,0.513],[8.17,10.56,0.513],[11.46,13.86,0.513]],
    depth: 0.41,
    arch: 0,
    crown: 14.78,
    sill: true,
    ledge: 4.6,
  },
];

await canalBuilding(survey, facades, {
  slug: "lijndenstraat-36-amsterdam",
  name: "Lijndenstraat 36 (Amsterdam)",
  description: "Lijndenstraat 36 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-10-01_07-53-31_00418/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004182?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
