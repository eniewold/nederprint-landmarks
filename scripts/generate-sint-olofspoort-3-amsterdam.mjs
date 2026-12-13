// Sint Olofspoort 3 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178064",
  origin: [121817.1,487711.65],
  groundHeight: 45.336,
  groundSamplePoints: [[-2.387,3.777],[-1.747,4.17],[-3.028,3.383],[-2.937,4.671]],
  groundNapM: 2.346,
  parts: [
  {
    vertices: [
      [3.002,-1.889,-0.55],
      [0.34,-3.353,-0.55],
      [-2.96,1.841,-0.55],
      [-0.398,3.416,-0.55],
      [-1.53,2.721,-0.55],
      [1.385,-2.778,-0.55],
      [-0.398,3.416,10.871],
      [-1.53,2.721,13.192],
      [-2.96,1.841,10.35],
      [3.002,-1.889,10.307],
      [0.34,-3.353,11.506],
      [1.385,-2.778,13.531],
    ],
    faces: [
      [5,3,0],
      [5,1,2],
      [3,5,4],
      [4,5,2],
      [4,7,6],
      [6,3,4],
      [2,8,4],
      [7,4,8],
      [3,6,9],
      [9,0,3],
      [8,2,1],
      [1,10,8],
      [9,5,0],
      [5,9,11],
      [10,1,5],
      [5,11,10],
      [6,7,9],
      [11,9,7],
      [8,11,7],
      [11,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.399,3.414],[-2.961,1.839]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.25,0.72],[5.33,7.74,0.58],[8.64,11.05,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 11.69,
    sill: true,
    ledge: 4.77,
  },
];

await canalBuilding(survey, facades, {
  slug: "sint-olofspoort-3-amsterdam",
  name: "Sint Olofspoort 3 (Amsterdam)",
  description: "Sint Olofspoort 3 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250114_1026_Track08_Sphere_00165/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005018?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
