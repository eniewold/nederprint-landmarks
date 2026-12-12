// Hobbemakade 76 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012152837",
  origin: [120853.98,485140.55],
  groundHeight: 43.915,
  groundSamplePoints: [[7.294,1.127],[6.861,-0.258],[7.726,2.512],[8.296,0.814]],
  groundNapM: 0.925,
  parts: [
  {
    vertices: [
      [6.87,4.285,-0.55],
      [5.139,-1.255,-0.55],
      [-5.301,-4.204,-0.55],
      [-6.557,0.79,-0.55],
      [-3.049,1.655,-0.55],
      [2.026,-2.134,-0.55],
      [-0.909,-2.964,-0.55],
      [-3.049,1.655,16.081],
      [-6.557,0.79,16.047],
      [6.87,4.285,16.185],
      [-5.301,-4.204,15.833],
      [5.139,-1.255,15.95],
      [1.374,0.494,18.406],
      [1.374,0.494,16.028],
      [-1.261,-0.236,15.999],
      [-1.261,-0.236,18.413],
      [-0.909,-2.964,15.882],
      [-0.909,-2.964,18.396],
      [2.026,-2.134,15.915],
      [2.026,-2.134,18.389],
    ],
    faces: [
      [4,2,3],
      [5,0,1],
      [2,4,6],
      [0,5,4],
      [6,4,5],
      [3,8,4],
      [7,4,8],
      [4,7,0],
      [9,0,7],
      [10,3,2],
      [3,10,8],
      [0,9,11],
      [11,1,0],
      [14,15,13],
      [12,13,15],
      [10,2,6],
      [6,16,10],
      [17,14,16],
      [14,17,15],
      [16,6,5],
      [18,19,17],
      [18,16,5],
      [16,18,17],
      [18,5,1],
      [1,11,18],
      [13,12,19],
      [19,18,13],
      [10,16,14],
      [7,8,14],
      [18,11,13],
      [10,14,8],
      [9,13,11],
      [7,14,13],
      [13,9,7],
      [15,17,19],
      [19,12,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.14,-1.241],[6.87,4.3]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.81,4.09,0.72],[4.72,7.49,0.65],[8.5,11.26,0.65],[12.27,15.04,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.96,
    sill: false,
    ledge: 4.33,
  },
];

await canalBuilding(survey, facades, {
  slug: "hobbemakade-76-amsterdam",
  name: "Hobbemakade 76",
  description: "De gevel aan de waterzijde is circa 5,8 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-30_09-59-09_00541/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
