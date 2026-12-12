// Marnixstraat 224 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168907",
  origin: [120194.3,487145.61],
  groundHeight: 44.31,
  groundSamplePoints: [[8.15,3.526],[7.653,4.675],[8.648,2.377],[9.114,3.943]],
  groundNapM: 1.32,
  parts: [
  {
    vertices: [
      [-5.919,-5.308,-0.55],
      [-7.909,-0.711,-0.55],
      [5.917,5.274,-0.55],
      [7.909,0.677,-0.55],
      [6.981,2.82,-0.55],
      [6.821,0.208,-0.55],
      [7.909,0.677,10.845],
      [6.981,2.82,11.835],
      [6.981,2.82,13.61],
      [6.769,0.431,13.59],
      [-7.909,-0.711,13.344],
      [-5.919,-5.308,13.344],
      [5.917,5.274,13.61],
      [6.821,0.208,13.589],
    ],
    faces: [
      [4,3,5],
      [5,0,1],
      [5,2,4],
      [2,5,1],
      [4,7,6],
      [6,3,4],
      [8,9,7],
      [10,1,0],
      [0,11,10],
      [1,10,2],
      [12,2,10],
      [2,12,7],
      [7,4,2],
      [8,7,12],
      [6,5,3],
      [5,6,13],
      [11,0,5],
      [5,13,11],
      [7,9,6],
      [13,6,9],
      [12,10,9],
      [9,8,12],
      [11,13,9],
      [11,9,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.907,0.691],[5.916,5.288]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.93,0.72],[4.12,6.01,0.65],[7.02,8.92,0.65],[9.93,11.82,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.46,
    sill: false,
    ledge: 3.45,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixstraat-224-amsterdam",
  name: "Marnixstraat 224",
  description: "De gevel aan de waterzijde is circa 5,01 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241216_0911_Track02_Sphere_00132/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
