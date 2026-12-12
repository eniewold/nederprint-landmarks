// Leidsegracht 110 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169865",
  origin: [120482.62,486529.64],
  groundHeight: 44.702,
  groundSamplePoints: [[2.634,-6.537],[1.183,-7.364],[4.086,-5.711],[3.154,-7.45]],
  groundNapM: 1.712,
  courts: 0,
  parts: [
  {
    vertices: [
      [-4.632,4.665,-0.55],
      [0.672,6.693,-0.55],
      [4.87,-3.715,-0.55],
      [-0.936,-7.02,-0.55],
      [3.558,-0.465,-0.55],
      [4.52,-2.847,-0.55],
      [-1.239,-6.063,-0.55],
      [-1.906,-3.955,-0.55],
      [3.558,-0.465,19.204],
      [3.558,-0.465,18.905],
      [0.672,6.693,18.805],
      [4.52,-2.847,18.637],
      [4.87,-3.715,16.094],
      [-4.632,4.665,18.643],
      [-1.906,-3.955,18.769],
      [-1.906,-3.955,19.089],
      [-1.239,-6.063,18.539],
      [-0.936,-7.02,15.843],
    ],
    faces: [
      [0,1,4],
      [6,5,2],
      [2,3,6],
      [4,7,0],
      [7,4,5],
      [5,6,7],
      [1,10,4],
      [9,4,10],
      [8,9,10],
      [4,9,11],
      [11,5,4],
      [5,11,12],
      [12,2,5],
      [13,0,7],
      [14,15,13],
      [13,7,14],
      [15,14,9],
      [9,8,15],
      [17,6,3],
      [6,17,16],
      [0,13,1],
      [10,1,13],
      [17,3,2],
      [2,12,17],
      [16,7,6],
      [7,16,14],
      [15,8,13],
      [10,13,8],
      [17,12,11],
      [11,16,17],
      [11,9,14],
      [14,16,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.937,-7.017],[4.869,-3.711]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,4.71,0.72],[5.79,8.82,0.58],[9.72,12.74,0.58],[13.64,16.67,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 17.31,
    sill: true,
    ledge: 5.23,
  },
];

await canalBuilding(survey, facades, {
  slug: "leidsegracht-110-amsterdam",
  name: "Leidsegracht 110",
  description: "De gevel aan de waterzijde is circa 6,68 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241216_0911_Track18_Sphere_00006/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
