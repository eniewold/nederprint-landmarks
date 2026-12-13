// Lijnbaanssteeg 4 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175187",
  origin: [121280.53,487698.03],
  groundHeight: 43.942,
  groundSamplePoints: [[-2.14,-3.861],[-0.717,-4.651],[-3.563,-3.071],[-2.65,-4.779]],
  groundNapM: 0.952,
  parts: [
  {
    vertices: [
      [-1.45,4.162,-0.55],
      [4.362,1.226,-0.55],
      [1.362,-4.276,-0.55],
      [-4.33,-1.117,-0.55],
      [-2.218,2.754,-0.55],
      [3.691,-0.005,-0.55],
      [2.788,-1.662,-0.55],
      [-3.015,1.295,-0.55],
      [-1.45,4.162,12.626],
      [-2.218,2.754,16.775],
      [4.362,1.226,13.049],
      [3.691,-0.005,16.675],
      [2.788,-1.662,17.47],
      [-4.33,-1.117,16.352],
      [1.362,-4.276,16.252],
      [-3.015,1.295,17.476],
    ],
    faces: [
      [5,0,1],
      [7,6,2],
      [2,3,7],
      [0,5,4],
      [4,6,7],
      [6,4,5],
      [8,0,4],
      [4,9,8],
      [0,8,1],
      [10,1,8],
      [1,10,5],
      [11,5,10],
      [5,11,6],
      [12,6,11],
      [14,3,2],
      [3,14,13],
      [13,7,3],
      [7,13,15],
      [9,4,7],
      [7,15,9],
      [6,12,14],
      [14,2,6],
      [8,9,11],
      [11,10,8],
      [11,9,12],
      [15,12,9],
      [15,13,14],
      [14,12,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.331,-1.101],[1.361,-4.26]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.6,0.666],[4.68,6.79,0.58],[7.69,9.8,0.58],[10.7,12.8,0.58],[13.7,15.81,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 16.45,
    sill: true,
    ledge: 4.12,
  },
];

await canalBuilding(survey, facades, {
  slug: "lijnbaanssteeg-4-amsterdam",
  name: "Lijnbaanssteeg 4 (Amsterdam)",
  description: "Lijnbaanssteeg 4 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004180?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
