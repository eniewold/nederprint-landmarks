// Nassaukade 125 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012156290",
  origin: [120101.67,487448.5],
  groundHeight: 44.538,
  groundSamplePoints: [[8.86,0.252],[8.9,-1.478],[8.82,1.981],[9.91,0.276]],
  groundNapM: 1.548,
  parts: [
  {
    vertices: [
      [-7.597,3.219,-0.55],
      [7.436,3.67,-0.55],
      [7.594,-3.247,-0.55],
      [-7.44,-3.666,-0.55],
      [6.788,-3.27,-0.55],
      [6.629,3.645,-0.55],
      [6.696,0.733,18.91],
      [6.696,0.733,18.434],
      [6.629,3.645,18.427],
      [6.629,3.645,18.922],
      [6.376,0.104,18.888],
      [6.376,0.104,19.426],
      [6.546,0.438,18.9],
      [-7.597,3.219,18.088],
      [7.594,-3.247,16.052],
      [7.436,3.67,16.037],
      [-7.44,-3.666,18.06],
      [6.788,-3.27,18.444],
      [6.788,-3.27,18.894],
      [6.758,-1.981,18.441],
      [6.758,-1.981,18.899],
      [6.582,-1.022,18.894],
    ],
    faces: [
      [0,4,3],
      [4,0,5],
      [5,1,2],
      [4,5,2],
      [8,9,6],
      [6,7,8],
      [10,11,12],
      [6,12,7],
      [0,13,5],
      [8,5,13],
      [9,8,13],
      [1,15,2],
      [14,2,15],
      [16,0,3],
      [0,16,13],
      [5,8,15],
      [15,1,5],
      [16,3,4],
      [17,18,16],
      [16,4,17],
      [19,20,18],
      [18,17,19],
      [14,4,2],
      [4,14,17],
      [19,21,20],
      [11,10,21],
      [16,18,20],
      [12,9,10],
      [12,6,9],
      [16,20,21],
      [13,10,9],
      [16,21,10],
      [16,10,13],
      [7,12,21],
      [15,8,7],
      [17,14,19],
      [11,21,12],
      [15,7,14],
      [7,21,19],
      [7,19,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.59,-3.238],[7.431,3.679]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.89,0.72],[4.97,7.29,0.58],[8.19,10.51,0.58],[11.41,13.72,0.58],[14.62,16.94,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 17.58,
    sill: true,
    ledge: 4.41,
  },
];

await canalBuilding(survey, facades, {
  slug: "nassaukade-125-amsterdam",
  name: "Nassaukade 125",
  description: "De gevel aan de waterzijde is circa 6,92 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_08-56-14_01073/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
