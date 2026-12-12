// Herengracht 39 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168210",
  origin: [121261.71,487945.9],
  groundHeight: 43.572,
  groundSamplePoints: [[-8.199,5.606],[-8.968,4.314],[-7.43,6.898],[-9.101,6.144]],
  groundNapM: 0.582,
  parts: [
  {
    vertices: [
      [5.651,-7.508,-0.55],
      [-8.576,2.326,-0.55],
      [-5.639,7.389,-0.55],
      [-5.5,7.494,-0.55],
      [8.622,-2.499,-0.55],
      [7.117,-5.037,-0.55],
      [-7.039,4.975,-0.55],
      [-7.039,4.975,19.486],
      [-8.576,2.326,14.589],
      [-5.639,7.389,15.094],
      [-5.5,7.494,14.83],
      [8.622,-2.499,14.721],
      [5.651,-7.508,14.77],
      [7.117,-5.037,19.368],
    ],
    faces: [
      [1,5,0],
      [5,1,6],
      [6,2,3],
      [6,4,5],
      [4,6,3],
      [8,6,1],
      [6,8,7],
      [9,2,6],
      [6,7,9],
      [2,9,10],
      [10,3,2],
      [3,10,11],
      [11,4,3],
      [8,1,0],
      [0,12,8],
      [4,11,5],
      [13,5,11],
      [5,13,12],
      [12,0,5],
      [9,7,13],
      [11,10,13],
      [9,13,10],
      [12,13,7],
      [7,8,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.501,7.5],[-8.577,2.332]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.38,0.72],[4.46,6.4,0.58],[7.3,9.25,0.58],[10.15,12.09,0.58],[12.99,14.93,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 15.57,
    sill: true,
    ledge: 3.9,
    top: {"center":3.01,"width":4.93,"peak":22.21,"eave":15.42,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "herengracht-39-amsterdam",
  name: "Herengracht 39",
  description: "De gevel aan de waterzijde is circa 6,01 m breed met halsgevel. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_00859/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
