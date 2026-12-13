// Prinsengracht 161 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176554",
  origin: [120945.73,487926.42],
  groundHeight: 44.125,
  groundSamplePoints: [[-2.518,-4.471],[-3.258,-4.053],[-1.777,-4.888],[-3.033,-5.385]],
  groundNapM: 1.135,
  parts: [
  {
    vertices: [
      [-3.244,-2.284,-0.55],
      [0.392,4.166,-0.55],
      [3.336,2.463,-0.55],
      [-0.375,-4.117,-0.55],
      [-1.277,-3.608,-0.55],
      [1.687,-0.461,-0.55],
      [1.133,-1.443,-0.55],
      [-1.843,0.202,-0.55],
      [-1.279,1.202,-0.55],
      [-1.279,1.202,14.222],
      [-1.843,0.202,14.218],
      [0.392,4.166,8.969],
      [-1.277,-3.608,9.603],
      [-0.375,-4.117,9.592],
      [3.336,2.463,9.048],
      [-3.244,-2.284,9.911],
      [1.133,-1.443,14.225],
      [1.687,-0.461,14.229],
    ],
    faces: [
      [6,3,4],
      [4,0,7],
      [8,1,2],
      [8,6,7],
      [6,4,7],
      [5,8,2],
      [6,8,5],
      [10,8,7],
      [8,10,9],
      [11,1,8],
      [8,9,11],
      [13,4,3],
      [4,13,12],
      [1,11,2],
      [14,2,11],
      [15,7,0],
      [7,15,10],
      [12,0,4],
      [0,12,15],
      [6,16,13],
      [13,3,6],
      [5,17,16],
      [16,6,5],
      [2,14,5],
      [17,5,14],
      [12,10,15],
      [10,12,13],
      [10,13,16],
      [17,9,16],
      [10,16,9],
      [11,9,17],
      [17,14,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.336,-2.46],[-0.374,-4.129]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.74,0.72],[4.82,6.81,0.58],[7.71,9.7,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 10.34,
    sill: true,
    ledge: 4.26,
  },
  {
    line: [[3.336,2.45],[0.393,4.154]],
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
  slug: "prinsengracht-161-amsterdam",
  name: "Prinsengracht 161 (Amsterdam)",
  description: "Prinsengracht 161 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004580?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
