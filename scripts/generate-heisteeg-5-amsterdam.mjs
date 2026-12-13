// Heisteeg 5 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177207",
  origin: [121026.92,486882.19],
  groundHeight: 44.532,
  groundSamplePoints: [[-1.222,3.64],[-0.3,3.925],[-2.143,3.355],[-1.532,4.643]],
  groundNapM: 1.542,
  parts: [
  {
    vertices: [
      [-2.667,1.764,-0.55],
      [1.02,2.905,-0.55],
      [2.645,-1.861,-0.55],
      [0.805,-2.401,-0.55],
      [-0.991,-2.9,-0.55],
      [2.308,-0.873,-0.55],
      [-1.273,-2.115,-0.55],
      [1.02,2.905,10.996],
      [-2.667,1.764,10.985],
      [-1.273,-2.115,8.484],
      [-1.273,-2.115,10.956],
      [2.308,-0.873,8.546],
      [2.308,-0.873,10.968],
      [0.805,-2.401,8.496],
      [2.645,-1.861,8.526],
      [-0.991,-2.9,8.468],
    ],
    faces: [
      [6,1,5],
      [5,2,3],
      [3,4,6],
      [1,6,0],
      [5,3,6],
      [0,8,1],
      [7,1,8],
      [9,0,6],
      [9,10,8],
      [0,9,8],
      [10,9,11],
      [11,12,10],
      [13,3,2],
      [2,14,13],
      [5,11,14],
      [14,2,5],
      [15,6,4],
      [6,15,9],
      [15,4,3],
      [3,13,15],
      [1,7,11],
      [11,5,1],
      [12,11,7],
      [11,9,13],
      [13,14,11],
      [15,13,9],
      [8,10,7],
      [12,7,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.02,2.92],[-2.666,1.78]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.99,0.72],[5.07,7.24,0.58],[8.14,10.31,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 10.95,
    sill: true,
    ledge: 4.51,
  },
];

await canalBuilding(survey, facades, {
  slug: "heisteeg-5-amsterdam",
  name: "Heisteeg 5 (Amsterdam)",
  description: "Heisteeg 5 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003364?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
