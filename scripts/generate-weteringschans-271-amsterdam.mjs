// Weteringschans 271 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178350",
  origin: [121658.88,485856.16],
  groundHeight: 44.414,
  groundSamplePoints: [[1.334,-5.399],[-0.119,-5.761],[2.787,-5.037],[1.588,-6.418]],
  groundNapM: 1.424,
  parts: [
  {
    vertices: [
      [-3.861,3.373,-0.55],
      [1.814,4.843,-0.55],
      [3.914,-3.377,-0.55],
      [-1.897,-4.825,-0.55],
      [-2.864,-0.79,-0.55],
      [2.882,0.663,-0.55],
      [2.512,-3.726,-0.55],
      [-0.202,-4.402,-0.55],
      [-3.861,3.373,11.59],
      [-2.864,-0.79,16.071],
      [-1.897,-4.825,11.99],
      [1.814,4.843,11.535],
      [2.512,-3.726,13.573],
      [2.512,-3.726,11.96],
      [1.134,-2.364,13.594],
      [1.134,-2.364,13.621],
      [3.914,-3.377,11.95],
      [-0.202,-4.402,11.978],
      [-0.202,-4.402,13.806],
      [2.882,0.663,16.052],
    ],
    faces: [
      [5,0,1],
      [6,5,2],
      [7,3,4],
      [0,5,4],
      [5,7,4],
      [7,5,6],
      [8,0,4],
      [4,9,8],
      [10,4,3],
      [4,10,9],
      [0,8,11],
      [11,1,0],
      [14,15,12],
      [12,13,14],
      [16,6,2],
      [6,16,13],
      [17,3,7],
      [3,17,10],
      [13,7,6],
      [17,12,18],
      [7,13,17],
      [12,17,13],
      [1,11,5],
      [19,5,11],
      [5,19,16],
      [16,2,5],
      [18,14,17],
      [14,18,15],
      [8,9,11],
      [19,11,9],
      [9,10,17],
      [16,19,14],
      [14,13,16],
      [9,17,14],
      [9,14,19],
      [18,12,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.898,-4.813],[3.914,-3.365]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.36,0.632],[4.44,6.29,0.58],[7.19,9.05,0.58],[9.95,11.81,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 12.45,
    sill: true,
    ledge: 3.88,
  },
];

await canalBuilding(survey, facades, {
  slug: "weteringschans-271-amsterdam",
  name: "Weteringschans 271 (Amsterdam)",
  description: "Weteringschans 271 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_07-34-51_00418/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004862?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
