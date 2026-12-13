// Akoleienstraat 10 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174646",
  origin: [120335.59,487362.95],
  groundHeight: 43.418,
  groundSamplePoints: [[4.131,1.45],[4.573,0.065],[3.689,2.835],[5.131,1.769]],
  groundNapM: 0.428,
  parts: [
  {
    vertices: [
      [-3.894,1.596,-0.55],
      [1.962,3.795,-0.55],
      [1.962,3.608,-0.55],
      [3.731,-1.744,-0.55],
      [-1.7,-3.783,-0.55],
      [-1.744,2.403,-0.55],
      [-2.978,-0.651,-0.55],
      [1.962,3.795,9.258],
      [-1.744,2.403,5.452],
      [-1.744,2.403,9.327],
      [1.962,3.608,9.261],
      [3.731,-1.744,9.346],
      [-2.978,-0.651,9.401],
      [-2.978,-0.651,2.216],
      [-1.7,-3.783,9.447],
      [-3.894,1.596,4.489],
    ],
    faces: [
      [5,1,2],
      [6,3,4],
      [5,6,0],
      [3,5,2],
      [5,3,6],
      [8,9,7],
      [1,5,8],
      [8,7,1],
      [1,7,2],
      [10,2,7],
      [2,10,3],
      [11,3,10],
      [13,6,4],
      [13,14,12],
      [14,13,4],
      [11,4,3],
      [4,11,14],
      [12,8,13],
      [8,12,9],
      [13,0,6],
      [0,13,15],
      [0,15,5],
      [8,5,15],
      [10,7,9],
      [14,11,12],
      [9,12,11],
      [10,9,11],
      [8,15,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.73,-1.731],[1.96,3.809]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.87,0.619],[4.06,5.83,0.619],[6.84,8.6,0.619]],
    depth: 0.41,
    arch: 0,
    crown: 9.24,
    sill: false,
    ledge: 3.39,
  },
];

await canalBuilding(survey, facades, {
  slug: "akoleienstraat-10-amsterdam",
  name: "Akoleienstraat 10 (Amsterdam)",
  description: "Akoleienstraat 10 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241217_0841_Track24_Sphere_00006/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002665?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
