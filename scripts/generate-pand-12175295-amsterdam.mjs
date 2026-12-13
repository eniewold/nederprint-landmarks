// Pand 12175295 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175295",
  origin: [121300.39,487929.28],
  groundHeight: 43.66,
  groundSamplePoints: [[4.141,5.929],[5.137,5.183],[3.145,6.675],[4.77,6.769]],
  groundNapM: 0.67,
  parts: [
  {
    vertices: [
      [1.342,6.334,-0.55],
      [5.325,3.352,-0.55],
      [-1.219,-6.306,-0.55],
      [-4.177,-4.288,-0.55],
      [-4.068,-4.122,-0.55],
      [-5.328,-3.261,-0.55],
      [3.958,1.335,-0.55],
      [-0.093,4.27,-0.55],
      [5.325,3.352,13.881],
      [1.342,6.334,13.633],
      [-0.093,4.27,16.943],
      [-5.328,-3.261,17.022],
      [-4.068,-4.122,17.066],
      [-4.177,-4.288,17.067],
      [-1.219,-6.306,17.17],
      [3.958,1.335,17.088],
    ],
    faces: [
      [7,1,6],
      [4,2,3],
      [4,5,7],
      [1,7,0],
      [2,4,6],
      [4,7,6],
      [0,9,1],
      [8,1,9],
      [9,0,7],
      [7,10,9],
      [10,7,5],
      [5,11,10],
      [12,4,3],
      [3,13,12],
      [13,3,2],
      [2,14,13],
      [11,5,4],
      [4,12,11],
      [1,8,6],
      [15,6,8],
      [6,15,2],
      [14,2,15],
      [9,10,15],
      [15,8,9],
      [12,13,14],
      [10,11,12],
      [14,15,12],
      [10,12,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.323,3.357],[1.34,6.34]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.95,0.541],[5.03,7.32,0.541],[8.22,10.51,0.541],[11.41,13.7,0.541]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12175295-amsterdam",
  name: "Pand 12175295 (Amsterdam)",
  description: "Pand 12175295 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
