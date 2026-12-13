// Zoutsteeg 5 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179221",
  origin: [121399.39,487474.58],
  groundHeight: 44.477,
  groundSamplePoints: [[1.776,4.751],[2.651,4.473],[0.902,5.029],[2.094,5.752]],
  groundNapM: 1.487,
  parts: [
  {
    vertices: [
      [-0.38,4.006,-0.55],
      [3.116,2.895,-0.55],
      [0.394,-4.012,-0.55],
      [-3.125,-2.96,-0.55],
      [-2.02,-3.29,-0.55],
      [0.236,3.81,-0.55],
      [0.236,3.81,9.718],
      [0.236,3.81,9.427],
      [-0.38,4.006,10.795],
      [3.116,2.895,9.327],
      [-3.125,-2.96,12.368],
      [-2.02,-3.29,9.645],
      [-2.02,-3.29,10.448],
      [0.394,-4.012,9.56],
    ],
    faces: [
      [4,3,0],
      [5,1,2],
      [5,4,0],
      [4,5,2],
      [0,8,7],
      [7,5,0],
      [6,7,8],
      [5,7,9],
      [9,1,5],
      [8,0,3],
      [3,10,8],
      [11,3,4],
      [11,12,10],
      [3,11,10],
      [1,9,2],
      [13,2,9],
      [13,4,2],
      [4,13,11],
      [7,6,11],
      [12,11,6],
      [8,10,6],
      [12,6,10],
      [13,9,7],
      [7,11,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.116,2.909],[-0.381,4.02]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.31,0.72],[4.39,6.09,0.58],[6.99,8.69,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 9.33,
    sill: true,
    ledge: 3.83,
  },
];

await canalBuilding(survey, facades, {
  slug: "zoutsteeg-5-amsterdam",
  name: "Zoutsteeg 5 (Amsterdam)",
  description: "Zoutsteeg 5 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005575?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
