// Da Costakade 58 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012152517",
  origin: [119871.78,487060.36],
  groundHeight: 43.961,
  groundSamplePoints: [[8.032,0.691],[8.109,-0.926],[7.955,2.307],[9.081,0.74]],
  groundNapM: 0.971,
  parts: [
  {
    vertices: [
      [6.837,-2.609,-0.55],
      [-7.291,-3.775,-0.55],
      [-7.496,-1.313,-0.55],
      [-5.992,-1.189,-0.55],
      [-6.389,2.791,-0.55],
      [6.53,3.859,-0.55],
      [-7.291,-3.775,14.064],
      [6.837,-2.609,13.897],
      [-6.389,2.791,14.066],
      [-5.992,-1.189,14.053],
      [6.53,3.859,13.913],
      [-7.496,-1.313,14.071],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [7,1,0],
      [1,7,6],
      [9,4,3],
      [4,9,8],
      [4,8,10],
      [10,5,4],
      [5,10,7],
      [7,0,5],
      [2,11,9],
      [9,3,2],
      [6,2,1],
      [2,6,11],
      [10,8,9],
      [6,7,9],
      [9,11,6],
      [10,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.837,-2.607],[6.53,3.86]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.28,0.72],[4.47,6.72,0.65],[7.73,9.97,0.65],[10.98,13.23,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.87,
    sill: false,
    ledge: 3.8,
  },
];

await canalBuilding(survey, facades, {
  slug: "da-costakade-58-amsterdam",
  name: "Da Costakade 58",
  description: "De gevel aan de waterzijde is circa 6,47 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_10-53-44_00606/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
