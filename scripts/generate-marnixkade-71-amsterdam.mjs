// Marnixkade 71 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174910",
  origin: [120393.89,488029.94],
  groundHeight: 43.873,
  groundSamplePoints: [[-6.054,2.438],[-5.471,3.851],[-6.636,1.026],[-7.024,2.839]],
  groundNapM: 0.883,
  parts: [
  {
    vertices: [
      [-3.642,4.751,-0.55],
      [5.939,0.936,-0.55],
      [3.691,-4.746,-0.55],
      [-5.97,-0.899,-0.55],
      [-3.705,4.598,-0.55],
      [4.918,-1.646,-0.55],
      [-5.811,-0.512,-0.55],
      [-3.642,4.751,13.739],
      [-3.705,4.598,13.966],
      [3.691,-4.746,13.202],
      [4.918,-1.646,17.575],
      [5.939,0.936,13.763],
      [-5.97,-0.899,13.352],
      [-5.811,-0.512,13.902],
      [-1.754,0.962,17.62],
    ],
    faces: [
      [4,0,1],
      [6,5,2],
      [2,3,6],
      [5,4,1],
      [4,5,6],
      [7,0,4],
      [4,8,7],
      [5,10,9],
      [9,2,5],
      [0,7,1],
      [11,1,7],
      [9,3,2],
      [3,9,12],
      [12,6,3],
      [6,12,13],
      [1,11,5],
      [10,5,11],
      [13,4,6],
      [4,13,8],
      [9,13,12],
      [14,9,10],
      [13,9,14],
      [8,14,7],
      [11,7,14],
      [10,11,14],
      [8,13,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.641,4.749],[-5.97,-0.901]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,3.98,0.72],[5.06,7.36,0.58],[8.26,10.57,0.58],[11.47,13.78,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 14.42,
    sill: true,
    ledge: 4.5,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixkade-71-amsterdam",
  name: "Marnixkade 71",
  description: "De gevel aan de waterzijde is circa 6,11 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241216_0911_Track58_Sphere_00028/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
