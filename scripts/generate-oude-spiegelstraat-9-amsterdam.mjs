// Oude Spiegelstraat 9 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177458",
  origin: [120952.15,487040.87],
  groundHeight: 44.473,
  groundSamplePoints: [[0.519,4.504],[1.384,4.416],[-0.346,4.592],[0.625,5.549]],
  groundNapM: 1.483,
  parts: [
  {
    vertices: [
      [-1.348,3.352,-0.55],
      [2.113,3.001,-0.55],
      [1.333,-3.353,-0.55],
      [-2.118,-2.928,-0.55],
      [0.179,3.197,-0.55],
      [-0.423,-3.137,-0.55],
      [0.179,3.197,13.086],
      [-1.348,3.352,11.253],
      [2.113,3.001,9.824],
      [-2.118,-2.928,11.092],
      [-0.423,-3.137,13.133],
      [1.333,-3.353,10.165],
    ],
    faces: [
      [3,0,4],
      [5,1,2],
      [4,5,3],
      [1,5,4],
      [0,7,4],
      [6,4,7],
      [4,6,8],
      [8,1,4],
      [9,3,5],
      [5,10,9],
      [1,8,2],
      [11,2,8],
      [9,0,3],
      [0,9,7],
      [11,5,2],
      [5,11,10],
      [6,9,10],
      [9,6,7],
      [8,6,10],
      [10,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.113,2.985],[-1.348,3.337]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.08,0.72],[5.16,7.4,0.58],[8.3,10.53,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 11.17,
    sill: true,
    ledge: 4.6,
  },
];

await canalBuilding(survey, facades, {
  slug: "oude-spiegelstraat-9-amsterdam",
  name: "Oude Spiegelstraat 9 (Amsterdam)",
  description: "Oude Spiegelstraat 9 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250109_1300_Track06_Sphere_00012/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004766?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
