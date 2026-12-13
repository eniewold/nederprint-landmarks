// Dollebegijnensteeg 7 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171883",
  origin: [121652.56,487431.43],
  groundHeight: 43.421,
  groundSamplePoints: [[-2.199,-5.361],[-3.222,-4.913],[-1.175,-5.809],[-2.62,-6.323]],
  groundNapM: 0.431,
  parts: [
  {
    vertices: [
      [-0.6,4.915,-0.55],
      [3.838,3.04,-0.55],
      [0.39,-5.016,-0.55],
      [-3.704,-3.224,-0.55],
      [-2.304,0.042,-0.55],
      [-2.628,0.181,-0.55],
      [3.838,3.04,7.934],
      [-0.6,4.915,8.04],
      [-2.628,0.181,8.098],
      [-2.304,0.042,8.091],
      [-3.704,-3.224,8.131],
      [0.39,-5.016,8.032],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [4,5,0],
      [1,4,0],
      [0,7,6],
      [6,1,0],
      [7,0,5],
      [5,8,7],
      [9,5,4],
      [5,9,8],
      [9,4,3],
      [3,10,9],
      [11,3,2],
      [3,11,10],
      [1,6,2],
      [11,2,6],
      [9,10,11],
      [7,8,9],
      [11,6,9],
      [7,9,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.704,-3.229],[0.389,-5.02]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.3,0.72],[5.38,7.37,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 8.01,
    sill: true,
    ledge: 4.82,
  },
];

await canalBuilding(survey, facades, {
  slug: "dollebegijnensteeg-7-amsterdam",
  name: "Dollebegijnensteeg 7 (Amsterdam)",
  description: "Dollebegijnensteeg 7 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003288?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
