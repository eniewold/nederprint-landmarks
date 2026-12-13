// Onkelboerensteeg 1 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182322",
  origin: [121770.25,487082.41],
  groundHeight: 43.64,
  groundSamplePoints: [[-1.758,-4.251],[-0.756,-4.668],[-2.759,-3.834],[-2.161,-5.22]],
  groundNapM: 0.65,
  parts: [
  {
    vertices: [
      [-3.241,-2.171,-0.55],
      [-0.765,3.829,-0.55],
      [3.22,2.254,-0.55],
      [2.647,0.866,-0.55],
      [2.698,0.845,-0.55],
      [0.765,-3.838,-0.55],
      [0.703,-3.841,-0.55],
      [-1.277,-3.002,-0.55],
      [1.129,3.08,-0.55],
      [2.647,0.866,11.679],
      [3.22,2.254,11.644],
      [2.698,0.845,11.595],
      [-3.241,-2.171,11.114],
      [-1.277,-3.002,15.058],
      [1.129,3.08,15.056],
      [-0.765,3.829,11.289],
      [0.765,-3.838,11.71],
      [0.703,-3.841,11.795],
    ],
    faces: [
      [8,0,1],
      [8,2,3],
      [3,4,5],
      [5,6,7],
      [0,8,7],
      [7,3,5],
      [3,7,8],
      [2,10,3],
      [9,3,10],
      [3,9,11],
      [11,4,3],
      [12,0,7],
      [7,13,12],
      [8,14,10],
      [10,2,8],
      [12,1,0],
      [1,12,15],
      [4,11,5],
      [16,5,11],
      [16,6,5],
      [6,16,17],
      [17,7,6],
      [7,17,13],
      [1,15,8],
      [14,8,15],
      [10,14,9],
      [16,11,17],
      [13,17,9],
      [13,9,14],
      [9,17,11],
      [14,15,12],
      [12,13,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.241,-2.171],[0.764,-3.839]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.35,0.72],[4.43,6.29,0.58],[7.19,9.05,0.58],[9.95,11.81,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 12.45,
    sill: true,
    ledge: 3.87,
    top: {"center":2.17,"width":3.26,"peak":14.98,"eave":12.3,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "onkelboerensteeg-1-amsterdam",
  name: "Onkelboerensteeg 1 (Amsterdam)",
  description: "Onkelboerensteeg 1 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004719?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
