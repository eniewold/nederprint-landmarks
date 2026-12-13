// Rozengracht 158 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167878",
  origin: [120348.93,487358.05],
  groundHeight: 43.459,
  groundSamplePoints: [[-3.371,-0.861],[-2.652,-2.882],[-4.091,1.16],[-4.36,-1.213]],
  groundNapM: 0.469,
  parts: [
  {
    vertices: [
      [0.443,5.035,-0.55],
      [3.529,-3.642,-0.55],
      [0.281,-4.913,-0.55],
      [-0.659,-4.464,-0.55],
      [-3.536,3.621,-0.55],
      [-0.659,-4.464,14.224],
      [0.281,-4.913,14.236],
      [3.529,-3.642,14.31],
      [-3.536,3.621,14.273],
      [0.443,5.035,14.362],
    ],
    faces: [
      [3,1,2],
      [0,3,4],
      [1,3,0],
      [5,3,2],
      [2,6,5],
      [6,2,1],
      [1,7,6],
      [5,4,3],
      [4,5,8],
      [4,8,0],
      [9,0,8],
      [0,9,7],
      [7,1,0],
      [5,6,7],
      [9,8,5],
      [5,7,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.279,-4.9],[3.527,-3.629]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.91,0.72],[4.99,7.25,0.58],[8.15,10.41,0.58],[11.31,13.58,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 14.22,
    sill: true,
    ledge: 4.43,
  },
  {
    line: [[-3.538,3.633],[-0.661,-4.45]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,3.91,0.512],[4.99,7.25,0.512],[8.15,10.41,0.512],[11.31,13.56,0.512]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "rozengracht-158-amsterdam",
  name: "Rozengracht 158 (Amsterdam)",
  description: "Rozengracht 158 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241216_0911_Track18_Sphere_00210/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004424?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
