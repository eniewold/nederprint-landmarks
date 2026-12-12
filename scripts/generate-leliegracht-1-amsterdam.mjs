// Leliegracht 1 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167657",
  origin: [120957.57,487546.6],
  groundHeight: 44.271,
  groundSamplePoints: [[2.464,4.036],[3.622,3.361],[1.306,4.711],[2.993,4.943]],
  groundNapM: 1.281,
  parts: [
  {
    vertices: [
      [-0.531,4.227,-0.55],
      [4.1,1.529,-0.55],
      [1.098,-3.729,-0.55],
      [-1.119,-2.465,-0.55],
      [-1.708,-3.496,-0.55],
      [-4.146,-2.103,-0.55],
      [1.705,2.925,-0.55],
      [-1.402,-2.959,-0.55],
      [-4.146,-2.103,10.236],
      [-1.708,-3.496,14.442],
      [-1.402,-2.959,13.802],
      [-1.402,-2.959,14.436],
      [-1.119,-2.465,13.795],
      [1.098,-3.729,10.166],
      [4.1,1.529,10.095],
      [-0.531,4.227,10.164],
      [1.705,2.925,14.039],
      [-1.296,-2.335,14.104],
    ],
    faces: [
      [3,5,0],
      [3,6,1],
      [1,2,3],
      [5,7,4],
      [6,3,0],
      [5,3,7],
      [8,5,4],
      [4,9,8],
      [10,11,9],
      [4,7,10],
      [10,9,4],
      [13,3,2],
      [3,13,12],
      [1,14,2],
      [13,2,14],
      [15,0,5],
      [5,8,15],
      [6,16,14],
      [14,1,6],
      [3,12,7],
      [10,7,12],
      [10,17,11],
      [0,15,6],
      [16,6,15],
      [14,16,12],
      [12,13,14],
      [17,10,12],
      [17,12,16],
      [16,15,8],
      [17,9,11],
      [17,16,8],
      [9,17,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.1,1.52],[-0.531,4.219]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.42,0.72],[4.61,6.93,0.65],[7.94,10.27,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.91,
    sill: false,
    ledge: 3.94,
    top: {"center":2.68,"width":4.28,"peak":16.21,"eave":10.76,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "leliegracht-1-amsterdam",
  name: "Leliegracht 1",
  description: "De gevel aan de waterzijde is circa 5,36 m breed met halsgevel. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_01526/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
