// Weteringschans 72 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179452",
  origin: [121373.34,485828.49],
  groundHeight: 44.324,
  groundSamplePoints: [[0.898,8.926],[-0.855,9.1],[2.65,8.752],[1.001,9.971]],
  groundNapM: 1.334,
  parts: [
  {
    vertices: [
      [-2.739,7.933,-0.55],
      [4.269,7.238,-0.55],
      [2.744,-7.925,-0.55],
      [-4.262,-7.219,-0.55],
      [-4.101,-5.61,-0.55],
      [2.954,-5.843,-0.55],
      [-2.739,7.933,14.627],
      [-4.101,-5.61,3.591],
      [-4.101,-5.61,14.306],
      [2.954,-5.843,3.584],
      [2.954,-5.843,14.343],
      [2.744,-7.925,3.552],
      [4.269,7.238,14.653],
      [-4.262,-7.219,3.567],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [2,3,4],
      [0,5,4],
      [7,0,4],
      [7,8,6],
      [0,7,6],
      [8,7,9],
      [9,10,8],
      [5,9,11],
      [11,2,5],
      [0,6,1],
      [12,1,6],
      [1,12,9],
      [9,5,1],
      [10,9,12],
      [13,4,3],
      [4,13,7],
      [11,3,2],
      [3,11,13],
      [6,8,10],
      [10,12,6],
      [9,7,11],
      [13,11,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.269,7.235],[-2.74,7.93]],
    margin: 0.44,
    bays: 3,
    entrance: 0,
    storeys: [[0.7,3.3,0.542],[4.49,6.25,0.542],[6.79,8.55,0.542],[9.81,11.57,0.542],[12.47,14.23,0.542]],
    depth: 0.41,
    arch: 0,
    crown: 14.59,
    sill: true,
    ledge: 3.65,
  },
  {
    line: [[-4.263,-7.222],[2.744,-7.927]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.88,0.542]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "weteringschans-72-amsterdam",
  name: "Weteringschans 72 (Amsterdam)",
  description: "Weteringschans 72 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_07-34-51_01383/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004862?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
