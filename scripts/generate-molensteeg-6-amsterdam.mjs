// Molensteeg 6 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177919",
  origin: [121800.12,487406.83],
  groundHeight: 44.449,
  groundSamplePoints: [[2.573,5.984],[3.526,5.544],[1.62,6.423],[3.012,6.938]],
  groundNapM: 1.459,
  parts: [
  {
    vertices: [
      [-0.182,-5.786,-0.55],
      [-3.872,-3.737,-0.55],
      [0.102,5.641,-0.55],
      [3.83,3.944,-0.55],
      [3.915,3.882,-0.55],
      [-2.368,-4.572,-0.55],
      [2.148,4.708,-0.55],
      [-0.182,-5.786,8.35],
      [3.915,3.882,9.207],
      [-2.368,-4.572,11.509],
      [-3.872,-3.737,9.538],
      [3.83,3.944,9.337],
      [2.148,4.708,11.673],
      [0.102,5.641,9.092],
    ],
    faces: [
      [4,0,5],
      [6,1,2],
      [6,3,4],
      [1,6,5],
      [5,6,4],
      [4,8,7],
      [7,0,4],
      [7,5,0],
      [5,7,9],
      [10,1,5],
      [5,9,10],
      [3,11,8],
      [8,4,3],
      [6,12,11],
      [11,3,6],
      [2,13,6],
      [12,6,13],
      [13,2,1],
      [1,10,13],
      [7,8,9],
      [12,9,11],
      [11,9,8],
      [12,10,9],
      [10,12,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.914,3.879],[0.101,5.637]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.52,0.72],[4.6,6.43,0.58],[7.33,9.17,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 9.81,
    sill: true,
    ledge: 4.04,
  },
];

await canalBuilding(survey, facades, {
  slug: "molensteeg-6-amsterdam",
  name: "Molensteeg 6 (Amsterdam)",
  description: "Molensteeg 6 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003801?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
