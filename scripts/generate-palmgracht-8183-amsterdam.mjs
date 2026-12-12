// Palmgracht 81–83 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172062",
  origin: [120628.34,488327.82],
  groundHeight: 43.363,
  groundSamplePoints: [[-1.269,5.572],[-0.252,5.799],[-2.287,5.345],[-1.498,6.597]],
  groundNapM: 0.373,
  parts: [
  {
    vertices: [
      [2.981,-3.818,-0.55],
      [-1.017,-4.716,-0.55],
      [-3.009,3.811,-0.55],
      [1.061,4.72,-0.55],
      [-0.953,4.27,-0.55],
      [0.99,-4.265,-0.55],
      [1.061,4.72,7.998],
      [-0.953,4.27,11.683],
      [-3.009,3.811,7.863],
      [-1.017,-4.716,7.908],
      [2.981,-3.818,7.993],
      [0.99,-4.265,11.638],
    ],
    faces: [
      [1,2,4],
      [5,3,0],
      [5,1,4],
      [3,5,4],
      [4,7,6],
      [6,3,4],
      [8,2,1],
      [1,9,8],
      [2,8,4],
      [7,4,8],
      [3,6,10],
      [10,0,3],
      [9,1,5],
      [5,11,9],
      [10,5,0],
      [5,10,11],
      [8,11,7],
      [11,8,9],
      [6,7,10],
      [11,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.06,4.709],[-3.01,3.8]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.13,0.72],[4.21,5.78,0.58],[6.68,8.25,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 8.89,
    sill: true,
    ledge: 3.65,
    top: {"center":2.09,"width":3.09,"peak":12.1,"eave":8.74,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "palmgracht-8183-amsterdam",
  name: "Palmgracht 81–83",
  description: "De gevel aan de waterzijde is circa 4,17 m breed met tuitgevel. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_06-23-16_00797/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
