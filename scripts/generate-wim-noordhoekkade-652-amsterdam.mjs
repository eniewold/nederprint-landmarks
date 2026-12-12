// Wim Noordhoekkade 652 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012244115",
  origin: [129538.51,484490.56],
  groundHeight: 45.514,
  groundSamplePoints: [[6.985,4.107],[6.302,5.27],[7.669,2.943],[7.891,4.639]],
  groundNapM: 2.524,
  parts: [
  {
    vertices: [
      [-4.24,-5.865,-0.55],
      [-7.2,-0.834,-0.55],
      [-6.166,-0.222,-0.55],
      [-6.051,-0.417,-0.55],
      [4.455,5.751,-0.55],
      [7.19,1.096,-0.55],
      [-2.284,-4.465,-0.55],
      [-2.176,-4.649,-0.55],
      [-5.227,0.068,-0.55],
      [-2.006,-4.302,-0.55],
      [-7.2,-0.834,3.23],
      [-4.24,-5.865,3.236],
      [-6.051,-0.417,3.189],
      [-6.166,-0.222,3.189],
      [-2.176,-4.649,3.155],
      [-2.284,-4.465,3.154],
      [-5.227,0.068,3.157],
      [-5.227,0.068,8.902],
      [-2.006,-4.302,3.143],
      [-2.006,-4.302,8.912],
      [7.19,1.096,9.049],
      [4.455,5.751,9.046],
    ],
    faces: [
      [3,1,2],
      [9,8,4],
      [4,5,9],
      [6,7,0],
      [1,3,0],
      [6,8,9],
      [6,0,3],
      [8,6,3],
      [10,1,0],
      [0,11,10],
      [2,13,12],
      [12,3,2],
      [1,10,13],
      [13,2,1],
      [14,0,7],
      [0,14,11],
      [6,15,7],
      [14,7,15],
      [3,12,16],
      [16,8,3],
      [19,16,18],
      [16,19,17],
      [18,6,9],
      [6,18,15],
      [18,9,5],
      [18,20,19],
      [20,18,5],
      [4,21,5],
      [20,5,21],
      [16,17,21],
      [4,8,16],
      [16,21,4],
      [11,14,15],
      [13,10,12],
      [18,16,15],
      [11,12,10],
      [12,15,16],
      [12,11,15],
      [19,20,21],
      [21,17,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.189,1.096],[4.454,5.75]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.79,0.72],[3.98,5.67,0.65],[6.68,8.36,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.0,
    sill: false,
    ledge: 3.31,
  },
];

await canalBuilding(survey, facades, {
  slug: "wim-noordhoekkade-652-amsterdam",
  name: "Wim Noordhoekkade 652",
  description: "De gevel aan de waterzijde is circa 5,4 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_02509/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
