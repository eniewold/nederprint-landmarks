// Spinozastraat 43 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170412",
  origin: [122555.55,486032.85],
  groundHeight: 43.67,
  groundSamplePoints: [[5.019,-5.156],[4.781,-5.502],[5.258,-4.81],[5.884,-5.752]],
  groundNapM: 0.68,
  parts: [
  {
    vertices: [
      [-3.169,1.494,-0.55],
      [-6.05,3.48,-0.55],
      [-4.348,5.951,-0.55],
      [5.583,-0.894,-0.55],
      [4.227,-2.859,-0.55],
      [4.382,-3.695,-0.55],
      [3.428,-5.077,-0.55],
      [2.593,-5.23,-0.55],
      [2.461,-5.423,-0.55],
      [-2.48,-2.018,-0.55],
      [3.428,-5.077,13.432],
      [4.382,-3.695,13.452],
      [4.227,-2.859,13.457],
      [-6.05,3.48,13.41],
      [-3.169,1.494,13.422],
      [-4.348,5.951,13.446],
      [2.593,-5.23,13.423],
      [5.583,-0.894,13.486],
      [-2.48,-2.018,13.4],
      [2.461,-5.423,13.42],
    ],
    faces: [
      [0,1,2],
      [0,3,4],
      [4,5,6],
      [7,8,9],
      [3,0,2],
      [4,6,7],
      [4,9,0],
      [9,4,7],
      [5,11,10],
      [10,6,5],
      [4,12,11],
      [11,5,4],
      [13,1,0],
      [0,14,13],
      [13,2,1],
      [2,13,15],
      [16,7,6],
      [6,10,16],
      [3,17,12],
      [12,4,3],
      [2,15,3],
      [17,3,15],
      [18,0,9],
      [0,18,14],
      [18,9,8],
      [8,19,18],
      [7,16,19],
      [19,8,7],
      [14,18,12],
      [15,13,14],
      [12,17,14],
      [10,11,12],
      [19,16,18],
      [15,14,17],
      [16,10,12],
      [16,12,18],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.96,-4.708],[5.563,-0.93]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.17,0.72],[4.36,6.49,0.65],[7.5,9.62,0.65],[10.63,12.76,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.4,
    sill: false,
    ledge: 3.69,
    step: 0.83,
  },
];

await canalBuilding(survey, facades, {
  slug: "spinozastraat-43-amsterdam",
  name: "Spinozastraat 43",
  description: "De gevel aan de waterzijde is circa 4,59 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_03467/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
