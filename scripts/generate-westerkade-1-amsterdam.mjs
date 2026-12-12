// Westerkade 1 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168231",
  origin: [120373.27,487844.26],
  groundHeight: 43.857,
  groundSamplePoints: [[4.093,-1.628],[2.787,-4.966],[5.4,1.709],[5.071,-2.011]],
  groundNapM: 0.867,
  parts: [
  {
    vertices: [
      [-5.452,-5.492,-0.55],
      [-0.224,7.758,-0.55],
      [5.453,5.529,-0.55],
      [0.227,-7.821,-0.55],
      [3.529,0.616,-0.55],
      [2.808,-1.228,-0.55],
      [2.223,-2.721,-0.55],
      [-0.224,7.758,17.78],
      [-5.452,-5.492,17.711],
      [0.227,-7.821,13.063],
      [2.223,-2.721,13.1],
      [5.453,5.529,13.161],
      [2.808,-1.228,15.844],
      [1.509,-0.544,15.565],
      [1.509,-0.544,14.218],
      [1.084,-1.084,14.364],
      [3.529,0.616,13.125],
      [2.272,0.427,13.955],
    ],
    faces: [
      [0,5,6],
      [6,3,0],
      [4,1,2],
      [1,5,0],
      [5,1,4],
      [8,1,0],
      [1,8,7],
      [9,0,3],
      [0,9,8],
      [6,10,9],
      [9,3,6],
      [1,7,11],
      [11,2,1],
      [5,12,10],
      [10,6,5],
      [13,14,15],
      [2,11,16],
      [16,4,2],
      [14,13,17],
      [4,16,5],
      [12,5,16],
      [12,13,15],
      [15,10,12],
      [15,14,7],
      [9,10,8],
      [7,8,15],
      [16,11,17],
      [15,8,10],
      [7,17,11],
      [17,7,14],
      [17,13,12],
      [12,16,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.223,-7.811],[5.449,5.539]],
    margin: 0.24,
    bays: 6,
    entrance: 0,
    storeys: [[0.76,3.9,0.72],[4.47,6.55,0.58],[7.45,9.54,0.58],[10.44,12.53,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 13.45,
    sill: false,
    ledge: 4.19,
  },
];

await canalBuilding(survey, facades, {
  slug: "westerkade-1-amsterdam",
  name: "Westerkade 1",
  description: "De gevel aan de waterzijde is circa 14,34 m breed met een uitstekende daklijst. Het model heeft 6 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241217_0841_Track15_Sphere_00010/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
