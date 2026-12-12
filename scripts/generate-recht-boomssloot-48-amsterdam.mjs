// Recht Boomssloot 48 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012571647",
  origin: [122037.05,487241.06],
  groundHeight: 44.085,
  groundSamplePoints: [[9.882,11.0],[8.809,11.966],[10.955,10.033],[10.585,11.78]],
  groundNapM: 1.095,
  parts: [
  {
    vertices: [
      [6.832,11.929,-0.55],
      [11.124,8.063,-0.55],
      [0.466,-3.81,-0.55],
      [-6.892,-11.941,-0.55],
      [-11.126,-8.083,-0.55],
      [8.991,9.984,-0.55],
      [-9.03,-9.993,-0.55],
      [-6.892,-11.941,13.073],
      [0.466,-3.81,13.051],
      [11.124,8.063,13.116],
      [8.991,9.984,17.528],
      [-11.126,-8.083,13.017],
      [-9.03,-9.993,17.522],
      [6.832,11.929,12.913],
    ],
    faces: [
      [5,1,2],
      [2,3,6],
      [2,4,0],
      [0,5,2],
      [4,2,6],
      [2,8,3],
      [7,3,8],
      [1,9,8],
      [8,2,1],
      [5,10,9],
      [9,1,5],
      [11,4,6],
      [6,12,11],
      [13,0,4],
      [4,11,13],
      [7,6,3],
      [6,7,12],
      [0,13,5],
      [10,5,13],
      [8,9,10],
      [12,7,8],
      [8,10,12],
      [11,10,13],
      [10,11,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[11.124,8.064],[6.833,11.929]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.29,0.72],[4.48,6.72,0.65],[7.73,9.98,0.65],[10.99,13.23,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.87,
    sill: false,
    ledge: 3.81,
    top: {"center":2.89,"width":4.7,"peak":17.5,"eave":13.72,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "recht-boomssloot-48-amsterdam",
  name: "Recht Boomssloot 48",
  description: "De gevel aan de waterzijde is circa 5,78 m breed met tuitgevel. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_01146/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
