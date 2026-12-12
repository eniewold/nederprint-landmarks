// Grimburgwal 15 · pand 168377 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168377",
  origin: [121400.5,486947.52],
  groundHeight: 44.045,
  groundSamplePoints: [[-0.459,-3.793],[-1.879,-3.696],[0.961,-3.89],[-0.531,-4.84]],
  groundNapM: 1.055,
  parts: [
  {
    vertices: [
      [2.469,-2.651,-0.55],
      [-3.21,-2.263,-0.55],
      [-2.449,2.633,-0.55],
      [0.65,2.165,-0.55],
      [0.788,3.088,-0.55],
      [2.051,2.874,-0.55],
      [1.95,1.969,-0.55],
      [3.133,1.79,-0.55],
      [-0.244,-2.465,-0.55],
      [0.193,2.234,-0.55],
      [1.95,1.969,13.173],
      [2.051,2.874,13.139],
      [3.133,1.79,11.456],
      [0.788,3.088,14.974],
      [0.65,2.165,15.061],
      [0.193,2.234,15.723],
      [-2.449,2.633,11.359],
      [-3.21,-2.263,10.914],
      [-0.244,-2.465,15.775],
      [2.469,-2.651,11.862],
    ],
    faces: [
      [8,1,2],
      [3,4,5],
      [6,7,0],
      [9,8,2],
      [3,5,6],
      [3,8,9],
      [8,6,0],
      [6,8,3],
      [5,11,6],
      [10,6,11],
      [6,10,12],
      [12,7,6],
      [4,13,11],
      [11,5,4],
      [13,4,3],
      [3,14,13],
      [9,15,14],
      [14,3,9],
      [2,16,9],
      [15,9,16],
      [17,2,1],
      [2,17,16],
      [17,1,8],
      [8,18,17],
      [7,12,0],
      [19,0,12],
      [19,8,0],
      [8,19,18],
      [17,18,15],
      [15,16,17],
      [14,15,18],
      [11,13,14],
      [19,12,10],
      [14,18,10],
      [10,11,14],
      [19,10,18],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.207,-2.252],[2.473,-2.64]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.39,0.72],[4.47,6.36,0.58],[7.26,9.14,0.58],[10.04,11.93,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 12.57,
    sill: true,
    ledge: 3.91,
    top: {"center":2.85,"width":4.61,"peak":15.54,"eave":12.42,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "grimburgwal-15-12168377-amsterdam",
  name: "Grimburgwal 15 · pand 168377",
  description: "De gevel aan de waterzijde is circa 5,69 m breed met tuitgevel. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_01343/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
