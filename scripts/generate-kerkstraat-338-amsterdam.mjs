// Kerkstraat 338 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178612",
  origin: [121743.63,486219.76],
  groundHeight: 44.642,
  groundSamplePoints: [[-1.096,4.253],[-1.386,5.262],[-0.303,5.574],[-2.469,4.951]],
  groundNapM: 1.652,
  parts: [
  {
    vertices: [
      [-2.887,2.333,-0.55],
      [1.444,3.579,-0.55],
      [2.885,-2.462,-0.55],
      [-1.498,-3.453,-0.55],
      [-0.511,3.017,-0.55],
      [0.899,-2.912,-0.55],
      [1.444,3.579,8.043],
      [-0.511,3.017,11.017],
      [2.885,-2.462,7.954],
      [-2.887,2.333,7.68],
      [-1.498,-3.453,7.619],
      [0.899,-2.912,10.936],
    ],
    faces: [
      [4,1,2],
      [0,5,3],
      [5,0,4],
      [5,4,2],
      [4,7,6],
      [6,1,4],
      [1,6,8],
      [8,2,1],
      [0,9,4],
      [7,4,9],
      [10,0,3],
      [0,10,9],
      [10,3,5],
      [5,11,10],
      [8,5,2],
      [5,8,11],
      [9,11,7],
      [11,9,10],
      [6,7,8],
      [11,8,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.443,3.579],[-2.888,2.333]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.67,0.72],[5.75,8.1,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 8.74,
    sill: true,
    ledge: 5.19,
    top: {"center":2.25,"width":3.43,"peak":11.13,"eave":8.59,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "kerkstraat-338-amsterdam",
  name: "Kerkstraat 338 (Amsterdam)",
  description: "Kerkstraat 338 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241203_1333_Track09_Sphere_00044/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003990?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
