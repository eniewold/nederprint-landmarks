// Nassauplein 64 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012196113",
  origin: [120599.17,488702.38],
  groundHeight: 43.902,
  groundSamplePoints: [[3.656,-0.382],[3.493,-1.085],[3.82,0.322],[4.679,-0.62]],
  groundNapM: 0.912,
  parts: [
  {
    vertices: [
      [-1.09,2.374,-0.55],
      [-0.284,2.208,-0.55],
      [2.671,1.333,-0.55],
      [2.482,-0.32,-0.55],
      [2.015,-1.479,-0.55],
      [0.981,-2.789,-0.55],
      [-1.823,-1.354,-0.55],
      [-2.465,-0.943,-0.55],
      [-3.084,-0.447,-0.55],
      [-2.083,0.833,-0.55],
      [-1.923,2.387,-0.55],
      [-0.284,2.208,6.734],
      [-1.09,2.374,6.786],
      [-1.923,2.387,6.835],
      [-2.083,0.833,6.798],
      [-3.084,-0.447,6.818],
      [-2.465,-0.943,6.767],
      [-1.823,-1.354,6.717],
      [0.981,-2.789,6.51],
      [2.015,-1.479,6.488],
      [2.482,-0.32,6.496],
      [2.671,1.333,6.535],
    ],
    faces: [
      [3,1,2],
      [1,3,4],
      [4,5,6],
      [9,7,8],
      [9,10,0],
      [6,1,4],
      [9,6,7],
      [1,9,0],
      [1,6,9],
      [0,12,11],
      [11,1,0],
      [10,13,12],
      [12,0,10],
      [14,10,9],
      [10,14,13],
      [14,9,8],
      [8,15,14],
      [16,8,7],
      [8,16,15],
      [17,7,6],
      [7,17,16],
      [18,6,5],
      [6,18,17],
      [4,19,5],
      [18,5,19],
      [3,20,19],
      [19,4,3],
      [2,21,20],
      [20,3,2],
      [1,11,21],
      [21,2,1],
      [17,19,11],
      [17,18,19],
      [15,16,14],
      [12,13,14],
      [21,11,20],
      [14,17,11],
      [17,14,16],
      [12,14,11],
      [20,11,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.98,-2.791],[2.669,1.331]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.98,0.72],[4.17,5.87,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.51,
    sill: false,
    ledge: 3.5,
  },
];

await canalBuilding(survey, facades, {
  slug: "nassauplein-64-amsterdam",
  name: "Nassauplein 64",
  description: "De gevel aan de waterzijde is circa 4,45 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241216_0911_Track51_Sphere_00067/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
