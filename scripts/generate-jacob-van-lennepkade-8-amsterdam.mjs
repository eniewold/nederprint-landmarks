// Jacob van Lennepkade 8 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012158255",
  origin: [120198.84,486659.77],
  groundHeight: 43.879,
  groundSamplePoints: [[3.918,-8.231],[5.467,-7.51],[2.369,-8.953],[4.361,-9.183]],
  groundNapM: 0.889,
  parts: [
  {
    vertices: [
      [0.251,-8.455,-0.55],
      [-6.376,5.661,-0.55],
      [-0.314,8.487,-0.55],
      [0.601,6.485,-0.55],
      [6.448,-5.569,-0.55],
      [-5.352,3.48,-0.55],
      [0.721,6.237,-0.55],
      [3.326,-7.023,-0.55],
      [-6.376,5.661,3.441],
      [-5.352,3.48,3.488],
      [-0.314,8.487,3.421],
      [0.601,6.485,3.464],
      [0.721,6.237,3.47],
      [-5.352,3.48,14.33],
      [0.251,-8.455,14.552],
      [0.721,6.237,14.932],
      [-2.015,4.995,3.478],
      [-2.015,4.995,17.893],
      [6.448,-5.569,14.456],
      [3.326,-7.023,17.849],
    ],
    faces: [
      [3,1,2],
      [6,4,7],
      [7,0,5],
      [1,3,5],
      [5,6,7],
      [6,5,3],
      [8,1,5],
      [5,9,8],
      [1,8,10],
      [10,2,1],
      [2,10,3],
      [11,3,10],
      [3,11,6],
      [12,6,11],
      [9,5,0],
      [9,14,13],
      [14,9,0],
      [16,17,15],
      [15,12,16],
      [12,15,18],
      [4,6,12],
      [12,18,4],
      [9,13,16],
      [17,16,13],
      [18,7,4],
      [7,18,19],
      [14,0,7],
      [7,19,14],
      [10,8,16],
      [16,12,11],
      [9,16,8],
      [16,11,10],
      [15,17,19],
      [19,18,15],
      [17,13,19],
      [14,19,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.25,-8.45],[6.446,-5.565]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,3.52,0.72],[4.47,6.31,0.58],[7.34,9.18,0.58],[10.08,11.92,0.58],[12.82,14.65,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 15.01,
    sill: true,
    ledge: 3.76,
    top: {"center":3.42,"width":5.75,"peak":19.83,"eave":14.86,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-van-lennepkade-8-amsterdam",
  name: "Jacob van Lennepkade 8",
  description: "De gevel aan de waterzijde is circa 6,83 m breed met halsgevel. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_08-46-40_01502/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
