// Lindengracht 251 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173182",
  origin: [120498.31,488068.17],
  groundHeight: 43.465,
  groundSamplePoints: [[-4.018,1.303],[-2.911,4.45],[-5.126,-1.845],[-5.009,1.651]],
  groundNapM: 0.475,
  parts: [
  {
    vertices: [
      [4.448,-3.758,-0.55],
      [-4.96,-5.439,-0.55],
      [-0.531,7.151,-0.55],
      [1.433,7.189,-0.55],
      [0.384,7.17,-0.55],
      [-4.694,-5.393,-0.55],
      [4.448,-3.758,16.315],
      [1.433,7.189,16.24],
      [0.384,7.17,14.342],
      [0.384,7.17,16.244],
      [0.508,6.79,14.407],
      [0.508,6.79,16.247],
      [-0.531,7.151,14.12],
      [-4.96,-5.439,14.177],
      [-4.694,-5.393,16.365],
      [-4.694,-5.393,14.238],
    ],
    faces: [
      [0,4,3],
      [2,0,5],
      [5,1,2],
      [0,2,4],
      [3,7,0],
      [6,0,7],
      [8,9,7],
      [3,4,8],
      [8,7,3],
      [9,8,10],
      [10,11,9],
      [12,2,1],
      [1,13,12],
      [15,5,0],
      [15,6,14],
      [6,15,0],
      [13,1,5],
      [5,15,13],
      [14,10,15],
      [10,14,11],
      [2,12,4],
      [8,4,12],
      [7,9,11],
      [14,6,11],
      [7,11,6],
      [15,10,12],
      [12,13,15],
      [8,12,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.53,7.15],[-4.96,-5.441]],
    margin: 0.24,
    bays: 6,
    entrance: 0,
    storeys: [[0.53,3.92,0.72],[5.0,7.26,0.58],[8.16,10.42,0.58],[11.32,13.59,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 14.23,
    sill: false,
    ledge: 4.44,
  },
];

await canalBuilding(survey, facades, {
  slug: "lindengracht-251-amsterdam",
  name: "Lindengracht 251",
  description: "De gevel aan de waterzijde is circa 13,35 m breed met een uitstekende daklijst. Het model heeft 6 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00252/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
