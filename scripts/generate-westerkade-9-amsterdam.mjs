// Westerkade 9 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173523",
  origin: [120332.51,487741.09],
  groundHeight: 43.865,
  groundSamplePoints: [[4.0,-1.621],[5.328,1.718],[2.672,-4.961],[4.976,-2.009]],
  groundNapM: 0.875,
  parts: [
  {
    vertices: [
      [-0.143,7.786,-0.55],
      [5.405,5.545,-0.55],
      [3.429,0.574,-0.55],
      [3.195,0.546,-0.55],
      [2.457,-1.103,-0.55],
      [2.71,-1.233,-0.55],
      [0.094,-7.811,-0.55],
      [-5.376,-5.623,-0.55],
      [2.097,-2.776,-0.55],
      [5.405,5.545,12.859],
      [-0.143,7.786,17.358],
      [-5.376,-5.623,17.344],
      [3.429,0.574,12.879],
      [0.094,-7.811,12.913],
      [2.097,-2.776,12.893],
      [1.124,-0.421,14.22],
      [1.124,-0.421,15.366],
      [1.041,0.293,14.474],
      [1.263,-1.619,13.794],
      [2.457,-1.103,15.576],
      [3.195,0.546,13.035],
      [2.71,-1.233,15.615],
    ],
    faces: [
      [3,1,2],
      [4,5,8],
      [8,6,7],
      [1,3,0],
      [4,8,7],
      [4,0,3],
      [0,4,7],
      [0,10,9],
      [9,1,0],
      [11,0,7],
      [0,11,10],
      [1,9,2],
      [12,2,9],
      [13,7,6],
      [7,13,11],
      [8,14,6],
      [13,6,14],
      [15,16,17],
      [16,15,18],
      [3,20,4],
      [19,4,20],
      [12,3,2],
      [3,12,20],
      [5,21,14],
      [14,8,5],
      [4,19,5],
      [21,5,19],
      [17,16,19],
      [19,20,17],
      [13,18,11],
      [13,14,18],
      [10,11,17],
      [12,9,20],
      [17,20,9],
      [15,11,18],
      [10,17,9],
      [17,11,15],
      [18,19,16],
      [19,18,14],
      [19,14,21],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.09,-7.801],[5.401,5.556]],
    margin: 0.24,
    bays: 7,
    entrance: 3,
    storeys: [[0.53,3.6,0.72],[4.68,6.72,0.58],[7.62,9.66,0.58],[10.56,12.59,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 13.23,
    sill: false,
    ledge: 4.12,
  },
];

await canalBuilding(survey, facades, {
  slug: "westerkade-9-amsterdam",
  name: "Westerkade 9",
  description: "De gevel aan de waterzijde is circa 14,37 m breed met een uitstekende daklijst. Het model heeft 7 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241217_0841_Track15_Sphere_00032/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
