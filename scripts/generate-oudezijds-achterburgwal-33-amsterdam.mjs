// Oudezijds Achterburgwal 33 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177953",
  origin: [121808.77,487442.91],
  groundHeight: 43.506,
  groundSamplePoints: [[-9.586,5.383],[-8.938,6.378],[-10.233,4.388],[-10.466,5.956]],
  groundNapM: 0.516,
  parts: [
  {
    vertices: [
      [9.698,-2.83,-0.55],
      [7.762,-6.703,-0.55],
      [-9.749,2.66,-0.55],
      [-7.159,6.642,-0.55],
      [2.631,1.14,-0.55],
      [1.128,-3.155,-0.55],
      [-8.365,4.788,-0.55],
      [-7.159,6.642,10.497],
      [-8.365,4.788,13.98],
      [1.128,-3.155,1.34],
      [7.762,-6.703,1.318],
      [-9.749,2.66,10.117],
      [1.128,-3.155,10.334],
      [9.698,-2.83,1.285],
      [1.798,-0.695,1.322],
      [1.798,-0.695,14.117],
      [2.083,0.349,1.315],
      [2.083,0.349,12.447],
      [2.631,1.14,1.307],
      [2.631,1.14,10.935],
    ],
    faces: [
      [5,0,1],
      [5,2,6],
      [6,3,4],
      [0,5,4],
      [5,6,4],
      [7,3,6],
      [6,8,7],
      [10,5,1],
      [5,10,9],
      [9,2,5],
      [9,12,11],
      [2,9,11],
      [0,13,1],
      [10,1,13],
      [14,15,12],
      [12,9,14],
      [16,17,14],
      [15,14,17],
      [18,19,16],
      [17,16,19],
      [3,7,18],
      [18,4,3],
      [19,18,7],
      [4,18,13],
      [13,0,4],
      [11,6,2],
      [6,11,8],
      [8,15,7],
      [19,7,17],
      [17,7,15],
      [9,10,13],
      [16,14,18],
      [13,18,14],
      [9,13,14],
      [8,11,12],
      [12,15,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-7.159,6.637],[-9.749,2.657]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.43,2.91,0.72],[3.81,5.42,0.58],[6.88,8.48,0.58],[9.38,10.99,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 11.35,
    sill: true,
    ledge: 3.53,
    top: {"center":2.37,"width":3.67,"peak":13.74,"eave":11.2,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "oudezijds-achterburgwal-33-amsterdam",
  name: "Oudezijds Achterburgwal 33",
  description: "De gevel aan de waterzijde is circa 4,75 m breed met tuitgevel. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_01532/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
