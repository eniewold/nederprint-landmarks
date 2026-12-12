// Zwanebloemlaan 40 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012069960",
  origin: [128005.95,485418.49],
  groundHeight: 43.934,
  groundSamplePoints: [[4.516,5.139],[5.474,4.298],[3.559,5.981],[5.21,5.928]],
  groundNapM: 0.944,
  parts: [
  {
    vertices: [
      [1.711,5.805,-0.55],
      [5.541,2.438,-0.55],
      [-1.717,-5.817,-0.55],
      [-5.55,-2.454,-0.55],
      [-0.666,3.102,-0.55],
      [1.3,-2.385,-0.55],
      [1.711,5.805,8.643],
      [-0.666,3.102,5.885],
      [-0.666,3.102,8.603],
      [0.75,2.074,5.874],
      [0.75,2.074,8.608],
      [5.541,2.438,8.653],
      [-5.55,-2.454,5.8],
      [-1.717,-5.817,5.761],
      [0.526,0.507,5.852],
      [0.526,0.507,8.595],
      [-0.789,-0.715,5.833],
      [-0.789,-0.715,8.575],
      [1.3,-2.385,5.813],
      [1.3,-2.385,8.581],
    ],
    faces: [
      [4,0,1],
      [5,2,3],
      [5,4,1],
      [4,5,3],
      [7,0,4],
      [7,8,6],
      [0,7,6],
      [10,7,9],
      [7,10,8],
      [0,6,1],
      [11,1,6],
      [12,4,3],
      [4,12,7],
      [13,3,2],
      [3,13,12],
      [15,9,14],
      [9,15,10],
      [16,17,14],
      [15,14,17],
      [19,16,18],
      [16,19,17],
      [1,11,18],
      [18,5,1],
      [19,18,11],
      [5,18,13],
      [13,2,5],
      [15,17,19],
      [6,8,10],
      [19,11,15],
      [10,15,11],
      [6,10,11],
      [7,12,16],
      [14,9,7],
      [13,18,16],
      [16,14,7],
      [13,16,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.54,2.442],[1.71,5.809]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.65,0.72],[3.84,5.4,0.65],[6.41,7.96,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.6,
    sill: false,
    ledge: 3.17,
  },
];

await canalBuilding(survey, facades, {
  slug: "zwanebloemlaan-40-amsterdam",
  name: "Zwanebloemlaan 40",
  description: "De gevel aan de waterzijde is circa 5,1 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_00847/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
