// Zwanebloemlaan 58 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012066936",
  origin: [128040.78,485387.89],
  groundHeight: 43.9,
  groundSamplePoints: [[4.512,5.133],[5.47,4.292],[3.555,5.975],[5.206,5.922]],
  groundNapM: 0.91,
  parts: [
  {
    vertices: [
      [1.706,5.8,-0.55],
      [5.536,2.433,-0.55],
      [-1.703,-5.802,-0.55],
      [-5.536,-2.439,-0.55],
      [-2.73,0.752,-0.55],
      [3.732,0.38,-0.55],
      [1.706,5.8,8.673],
      [-2.73,0.752,5.834],
      [-2.73,0.752,8.612],
      [5.536,2.433,8.79],
      [1.127,1.105,8.699],
      [1.127,1.105,5.899],
      [3.732,0.38,5.944],
      [3.732,0.38,8.766],
      [-5.536,-2.439,5.786],
      [-1.703,-5.802,5.851],
      [-1.371,-0.843,5.857],
      [-1.371,-0.843,8.657],
      [0.755,0.088,5.893],
      [0.755,0.088,8.699],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [2,3,4],
      [0,5,4],
      [7,0,4],
      [7,8,6],
      [0,7,6],
      [0,6,1],
      [9,1,6],
      [10,11,12],
      [12,13,10],
      [1,9,12],
      [12,5,1],
      [13,12,9],
      [14,4,3],
      [4,14,7],
      [14,3,2],
      [2,15,14],
      [8,7,16],
      [16,17,8],
      [17,16,18],
      [18,19,17],
      [11,10,19],
      [19,18,11],
      [5,12,15],
      [15,2,5],
      [8,17,19],
      [9,6,10],
      [10,13,9],
      [8,19,10],
      [8,10,6],
      [7,14,16],
      [12,11,18],
      [15,16,14],
      [12,18,15],
      [16,15,18],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.536,2.436],[1.706,5.803]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.67,0.72],[3.86,5.43,0.65],[6.44,8.01,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.65,
    sill: false,
    ledge: 3.19,
  },
];

await canalBuilding(survey, facades, {
  slug: "zwanebloemlaan-58-amsterdam",
  name: "Zwanebloemlaan 58",
  description: "De gevel aan de waterzijde is circa 5,1 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_00856/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
