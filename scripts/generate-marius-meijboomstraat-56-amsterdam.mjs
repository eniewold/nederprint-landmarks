// Marius Meijboomstraat 56 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012097053",
  origin: [129327.58,484831.11],
  groundHeight: 45.223,
  groundSamplePoints: [[4.347,4.956],[5.409,4.024],[3.286,5.888],[5.04,5.745]],
  groundNapM: 2.233,
  parts: [
  {
    vertices: [
      [5.579,2.08,-0.55],
      [-1.326,-5.807,-0.55],
      [-5.583,-2.092,-0.55],
      [1.334,5.808,-0.55],
      [-2.12,1.861,-0.55],
      [2.228,-1.748,-0.55],
      [1.334,5.808,9.166],
      [-2.12,1.861,6.143],
      [-2.12,1.861,9.128],
      [2.228,-1.748,6.227],
      [2.228,-1.748,9.206],
      [-1.326,-5.807,6.268],
      [5.579,2.08,9.243],
      [-5.583,-2.092,6.183],
    ],
    faces: [
      [5,3,0],
      [4,5,1],
      [1,2,4],
      [3,5,4],
      [7,3,4],
      [7,8,6],
      [3,7,6],
      [8,7,9],
      [9,10,8],
      [5,9,1],
      [11,1,9],
      [3,6,0],
      [12,0,6],
      [13,2,1],
      [1,11,13],
      [7,4,2],
      [2,13,7],
      [0,12,9],
      [9,5,0],
      [10,9,12],
      [11,9,7],
      [7,13,11],
      [6,8,10],
      [10,12,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.579,2.078],[1.334,5.806]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,3.11,0.72],[4.24,5.98,0.65],[7.02,8.76,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.14,
    sill: false,
    ledge: 3.35,
  },
];

await canalBuilding(survey, facades, {
  slug: "marius-meijboomstraat-56-amsterdam",
  name: "Marius Meijboomstraat 56",
  description: "De gevel aan de waterzijde is circa 5,65 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_13-31-04_00241/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
