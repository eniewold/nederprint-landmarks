// Heiligeweg 9 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176132",
  origin: [121230.03,486773.75],
  groundHeight: 44.006,
  groundSamplePoints: [[-2.712,5.035],[-3.615,4.547],[-1.809,5.524],[-3.212,5.959]],
  groundNapM: 1.016,
  parts: [
  {
    vertices: [
      [-3.873,2.875,-0.55],
      [-0.263,4.83,-0.55],
      [3.81,-2.672,-0.55],
      [0.353,-4.965,-0.55],
      [1.545,-4.174,-0.55],
      [-3.034,3.33,-0.55],
      [-1.888,3.95,-0.55],
      [2.586,-3.484,-0.55],
      [-0.263,4.83,10.805],
      [-1.888,3.95,13.9],
      [3.81,-2.672,11.463],
      [-3.034,3.33,11.872],
      [-3.873,2.875,12.241],
      [0.353,-4.965,12.535],
      [2.586,-3.484,13.922],
      [1.545,-4.174,11.98],
    ],
    faces: [
      [4,3,0],
      [7,6,2],
      [6,1,2],
      [5,4,0],
      [4,6,7],
      [6,4,5],
      [6,9,8],
      [8,1,6],
      [1,8,2],
      [10,2,8],
      [5,11,6],
      [9,6,11],
      [12,0,3],
      [3,13,12],
      [10,7,2],
      [7,10,14],
      [0,12,11],
      [11,5,0],
      [15,4,7],
      [7,14,15],
      [15,3,4],
      [3,15,13],
      [8,9,10],
      [14,10,9],
      [11,14,9],
      [14,11,15],
      [11,12,15],
      [13,15,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.264,4.825],[-3.875,2.871]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.31,0.72],[5.39,7.86,0.58],[8.76,11.23,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 11.87,
    sill: true,
    ledge: 4.83,
  },
];

await canalBuilding(survey, facades, {
  slug: "heiligeweg-9-amsterdam",
  name: "Heiligeweg 9 (Amsterdam)",
  description: "Heiligeweg 9 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250120_0926_Track02_Sphere_00186/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003360?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
