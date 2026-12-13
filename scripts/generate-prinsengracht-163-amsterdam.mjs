// Prinsengracht 163 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167721",
  origin: [120948.69,487924.74],
  groundHeight: 44.168,
  groundSamplePoints: [[-2.517,-4.46],[-3.257,-4.042],[-1.776,-4.877],[-3.033,-5.374]],
  groundNapM: 1.178,
  parts: [
  {
    vertices: [
      [-0.374,-4.107,-0.55],
      [-3.335,-2.437,-0.55],
      [0.376,4.143,-0.55],
      [3.317,2.438,-0.55],
      [1.67,-0.484,-0.55],
      [1.142,-1.419,-0.55],
      [-1.852,0.193,-0.55],
      [-1.265,1.233,-0.55],
      [-0.374,-4.107,9.561],
      [1.142,-1.419,14.284],
      [-1.265,1.233,14.18],
      [-1.852,0.193,14.157],
      [3.317,2.438,9.057],
      [0.376,4.143,8.954],
      [-3.335,-2.437,9.535],
      [1.67,-0.484,14.305],
    ],
    faces: [
      [6,0,1],
      [5,6,7],
      [7,2,3],
      [7,4,5],
      [0,6,5],
      [4,7,3],
      [5,9,8],
      [8,0,5],
      [11,7,6],
      [7,11,10],
      [2,13,3],
      [12,3,13],
      [13,2,7],
      [7,10,13],
      [14,1,0],
      [0,8,14],
      [14,6,1],
      [6,14,11],
      [4,15,9],
      [9,5,4],
      [3,12,4],
      [15,4,12],
      [11,14,8],
      [8,9,11],
      [10,11,9],
      [9,15,10],
      [13,10,15],
      [15,12,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.334,-2.449],[-0.373,-4.119]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.72,0.72],[4.8,6.78,0.58],[7.68,9.66,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 10.3,
    sill: true,
    ledge: 4.24,
  },
  {
    line: [[3.318,2.426],[0.376,4.13]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.5,0.72],[4.58,6.41,0.58],[7.31,9.14,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-163-amsterdam",
  name: "Prinsengracht 163 (Amsterdam)",
  description: "Prinsengracht 163 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004580?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
