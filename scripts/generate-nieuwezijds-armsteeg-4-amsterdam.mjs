// Nieuwezijds Armsteeg 4 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178413",
  origin: [121577.45,487811.09],
  groundHeight: 44.314,
  groundSamplePoints: [[0.354,-4.16],[1.204,-4.145],[-0.496,-4.176],[0.373,-5.21]],
  groundNapM: 1.324,
  parts: [
  {
    vertices: [
      [-1.369,-2.856,-0.55],
      [-2.031,2.651,-0.55],
      [1.344,2.927,-0.55],
      [2.022,-2.723,-0.55],
      [1.859,-2.723,-0.55],
      [1.861,-2.799,-0.55],
      [1.824,-1.077,-0.55],
      [-1.567,-1.214,-0.55],
      [-1.732,0.161,-0.55],
      [1.637,0.484,-0.55],
      [-1.732,0.161,16.25],
      [-1.567,-1.214,16.27],
      [-1.369,-2.856,13.456],
      [1.859,-2.723,13.252],
      [2.022,-2.723,13.23],
      [1.861,-2.799,13.123],
      [1.824,-1.077,16.05],
      [1.637,0.484,16.027],
      [-2.031,2.651,13.093],
      [1.344,2.927,12.934],
    ],
    faces: [
      [6,3,4],
      [4,5,0],
      [9,8,2],
      [8,1,2],
      [7,6,0],
      [6,4,0],
      [8,9,7],
      [6,7,9],
      [10,8,7],
      [7,11,10],
      [12,7,0],
      [7,12,11],
      [14,4,3],
      [4,14,13],
      [4,13,15],
      [15,5,4],
      [15,0,5],
      [0,15,12],
      [9,17,6],
      [16,6,17],
      [18,1,8],
      [8,10,18],
      [1,18,19],
      [19,2,1],
      [6,16,14],
      [14,3,6],
      [2,19,9],
      [17,9,19],
      [10,11,17],
      [16,17,11],
      [12,16,11],
      [13,12,15],
      [16,13,14],
      [16,12,13],
      [18,10,19],
      [17,19,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.37,-2.841],[2.03,-2.78]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.87,0.72],[4.95,7.18,0.58],[8.08,10.31,0.58],[11.21,13.44,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 14.08,
    sill: true,
    ledge: 4.39,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwezijds-armsteeg-4-amsterdam",
  name: "Nieuwezijds Armsteeg 4 (Amsterdam)",
  description: "Nieuwezijds Armsteeg 4 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004688?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
