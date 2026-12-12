// Prinsengracht 362 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173839",
  origin: [120598.13,486775.61],
  groundHeight: 43.58,
  groundSamplePoints: [[7.576,3.204],[7.646,4.193],[7.506,2.215],[8.624,3.13]],
  groundNapM: 0.59,
  parts: [
  {
    vertices: [
      [-6.818,-4.083,-0.55],
      [-5.562,-3.416,-0.55],
      [-6.523,-1.568,-0.55],
      [6.369,5.261,-0.55],
      [6.091,1.306,-0.55],
      [-6.228,-5.22,-0.55],
      [6.091,1.306,14.144],
      [-2.34,-3.16,-0.55],
      [-3.722,-0.084,-0.55],
      [-3.722,-0.084,8.697],
      [-6.523,-1.568,8.741],
      [6.369,5.261,14.191],
      [-3.722,-0.084,14.122],
      [-5.562,-3.416,8.752],
      [-6.818,-4.083,8.772],
      [-6.228,-5.22,8.778],
      [-2.34,-3.16,8.718],
      [-2.34,-3.16,14.087],
    ],
    faces: [
      [1,5,0],
      [1,2,8],
      [8,3,4],
      [5,1,7],
      [7,8,4],
      [8,7,1],
      [2,10,9],
      [9,8,2],
      [9,12,11],
      [3,8,9],
      [9,11,3],
      [0,14,13],
      [13,1,0],
      [14,0,5],
      [5,15,14],
      [17,9,16],
      [9,17,12],
      [3,11,6],
      [6,4,3],
      [10,2,1],
      [1,13,10],
      [16,7,4],
      [16,6,17],
      [6,16,4],
      [16,5,7],
      [5,16,15],
      [11,12,6],
      [17,6,12],
      [13,14,15],
      [9,10,13],
      [15,16,13],
      [9,13,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.09,1.321],[6.369,5.277]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.66,0.72],[3.85,5.5,0.65],[6.51,8.16,0.65],[9.17,10.82,0.65],[11.83,13.47,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.11,
    sill: false,
    ledge: 3.18,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-362-amsterdam",
  name: "Prinsengracht 362",
  description: "De gevel aan de waterzijde is circa 3,97 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_02363/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
