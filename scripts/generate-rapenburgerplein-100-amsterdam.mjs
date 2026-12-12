// Rapenburgerplein 100 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012185927",
  origin: [122597.2,487042.28],
  groundHeight: 46.032,
  groundSamplePoints: [[2.984,-2.843],[2.743,-3.094],[3.224,-2.592],[3.742,-3.569]],
  groundNapM: 3.042,
  parts: [
  {
    vertices: [
      [-3.24,-0.501,-0.55],
      [0.351,3.249,-0.55],
      [2.955,0.76,-0.55],
      [1.655,-0.597,-0.55],
      [2.491,-1.396,-0.55],
      [1.53,-2.401,-0.55],
      [0.694,-1.601,-0.55],
      [-0.608,-2.961,-0.55],
      [1.53,-2.401,3.372],
      [2.491,-1.396,3.364],
      [1.655,-0.597,3.305],
      [0.694,-1.601,3.313],
      [-3.24,-0.501,3.139],
      [-0.608,-2.961,3.323],
      [2.955,0.76,3.295],
      [0.351,3.249,3.11],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [6,7,0],
      [6,1,3],
      [3,5,6],
      [1,6,0],
      [4,9,5],
      [8,5,9],
      [3,10,4],
      [9,4,10],
      [11,6,5],
      [5,8,11],
      [12,0,7],
      [7,13,12],
      [6,11,7],
      [13,7,11],
      [2,14,3],
      [10,3,14],
      [1,15,2],
      [14,2,15],
      [15,1,0],
      [0,12,15],
      [10,14,15],
      [8,9,10],
      [12,13,11],
      [10,15,11],
      [11,8,10],
      [12,11,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.61,-2.971],[2.953,0.75]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.61,0.72]],
    depth: 0.36,
    arch: 0.35,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "rapenburgerplein-100-amsterdam",
  name: "Rapenburgerplein 100",
  description: "De gevel aan de waterzijde is circa 5,15 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_06-21-49_01631/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
