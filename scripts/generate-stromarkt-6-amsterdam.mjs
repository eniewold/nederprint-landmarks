// Stromarkt 6 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179410",
  origin: [121420.52,487927.66],
  groundHeight: 43.428,
  groundSamplePoints: [[2.939,0.34],[2.824,-0.574],[3.054,1.254],[3.981,0.208]],
  groundNapM: 0.438,
  parts: [
  {
    vertices: [
      [-2.186,0.62,-0.55],
      [1.83,2.331,-0.55],
      [1.395,-1.128,-0.55],
      [1.033,-1.259,-0.55],
      [1.044,-1.45,-0.55],
      [-0.978,-2.218,-0.55],
      [1.46,-0.614,-0.55],
      [-1.355,-1.331,-0.55],
      [1.83,2.331,10.891],
      [-2.186,0.62,10.83],
      [-1.355,-1.331,10.76],
      [-0.978,-2.218,8.803],
      [1.033,-1.259,8.998],
      [1.395,-1.128,8.956],
      [1.044,-1.45,8.634],
      [1.46,-0.614,9.864],
      [1.46,-0.614,10.786],
      [0.9,-0.354,10.795],
    ],
    faces: [
      [6,2,3],
      [3,4,5],
      [6,0,1],
      [7,6,3],
      [3,5,7],
      [6,7,0],
      [0,9,1],
      [8,1,9],
      [11,7,5],
      [7,11,10],
      [10,0,7],
      [0,10,9],
      [13,3,2],
      [3,13,12],
      [3,12,14],
      [14,4,3],
      [14,5,4],
      [5,14,11],
      [15,16,17],
      [1,8,15],
      [15,6,1],
      [16,15,8],
      [6,15,13],
      [13,2,6],
      [9,10,17],
      [17,16,8],
      [8,9,17],
      [12,15,17],
      [17,10,11],
      [11,14,12],
      [15,12,13],
      [17,11,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.37,-1.32],[1.83,2.336]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.91,0.72],[4.99,7.1,0.58],[8.0,10.1,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 10.74,
    sill: true,
    ledge: 4.43,
  },
];

await canalBuilding(survey, facades, {
  slug: "stromarkt-6-amsterdam",
  name: "Stromarkt 6 (Amsterdam)",
  description: "Stromarkt 6 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005058?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
