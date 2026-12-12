// Beulingstraat 25 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171677",
  origin: [120945.28,486773.83],
  groundHeight: 43.681,
  groundSamplePoints: [[-4.004,3.727],[-5.223,3.024],[-2.784,4.43],[-4.528,4.637]],
  groundNapM: 0.691,
  courts: 0,
  parts: [
  {
    vertices: [
      [4.923,-0.447,-0.55],
      [2.216,-4.48,-0.55],
      [-5.769,1.137,-0.55],
      [-0.891,3.947,-0.55],
      [-2.884,2.799,-0.55],
      [3.813,-2.103,-0.55],
      [-0.891,3.947,11.447],
      [-2.884,2.799,15.398],
      [-5.769,1.137,10.155],
      [2.216,-4.48,10.445],
      [4.923,-0.447,11.634],
      [3.813,-2.103,15.373],
    ],
    faces: [
      [1,2,4],
      [5,3,0],
      [4,5,1],
      [5,4,3],
      [4,7,6],
      [6,3,4],
      [8,2,1],
      [1,9,8],
      [2,8,4],
      [7,4,8],
      [3,6,0],
      [10,0,6],
      [5,11,9],
      [9,1,5],
      [0,10,5],
      [11,5,10],
      [9,11,7],
      [7,8,9],
      [6,7,11],
      [11,10,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.891,3.963],[-5.769,1.152]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,4.25,0.72],[5.33,7.73,0.58],[8.63,11.03,0.58]],
    depth: 0.26,
    arch: 0,
    crown: 11.67,
    sill: false,
    ledge: 4.77,
  },
];

await canalBuilding(survey, facades, {
  slug: "beulingstraat-25-amsterdam",
  name: "Beulingstraat 25",
  description: "De gevel aan de waterzijde is circa 5,63 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_00558/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
