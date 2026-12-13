// Pand 12571537 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012571537",
  origin: [121879.47,487655.59],
  groundHeight: 45.797,
  groundSamplePoints: [[-4.284,-3.531],[-3.744,-4.204],[-4.824,-2.859],[-5.102,-4.189]],
  groundNapM: 2.807,
  parts: [
  {
    vertices: [
      [-1.939,0.033,-0.55],
      [2.042,4.092,-0.55],
      [4.161,1.728,-0.55],
      [-2.152,-4.028,-0.55],
      [-4.312,-1.339,-0.55],
      [-2.152,-4.028,9.476],
      [4.161,1.728,9.439],
      [-4.312,-1.339,9.493],
      [-1.939,0.033,9.478],
      [2.042,4.092,9.455],
    ],
    faces: [
      [0,1,2],
      [0,3,4],
      [3,0,2],
      [6,3,2],
      [3,6,5],
      [5,4,3],
      [4,5,7],
      [4,7,8],
      [8,0,4],
      [1,9,6],
      [6,2,1],
      [9,1,0],
      [0,8,9],
      [5,6,8],
      [8,7,5],
      [9,8,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.311,-1.341],[-2.151,-4.031]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.93,0.72],[4.12,5.96,0.65],[6.97,8.8,0.65]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12571537-amsterdam",
  name: "Pand 12571537 (Amsterdam)",
  description: "Pand 12571537 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250114_1026_Track08_Sphere_00111/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
