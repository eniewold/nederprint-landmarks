// Nassaukade 143 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012159538",
  origin: [120035.35,487295.47],
  groundHeight: 43.913,
  groundSamplePoints: [[7.855,-1.653],[8.175,-0.134],[7.535,-3.173],[8.882,-1.87]],
  groundNapM: 0.923,
  parts: [
  {
    vertices: [
      [7.175,1.66,-0.55],
      [5.895,-4.417,-0.55],
      [-7.052,-1.738,-0.55],
      [-5.949,4.478,-0.55],
      [-5.65,4.383,-0.55],
      [4.979,2.127,-0.55],
      [2.385,-3.69,-0.55],
      [-5.65,4.383,17.464],
      [-5.949,4.478,17.464],
      [4.979,2.127,17.447],
      [4.979,2.127,14.612],
      [-7.052,-1.738,17.452],
      [2.385,-3.69,14.488],
      [2.385,-3.69,17.437],
      [3.071,-0.444,14.534],
      [3.071,-0.444,17.444],
      [5.895,-4.417,14.592],
      [7.175,1.66,14.677],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [6,5,1],
      [2,4,6],
      [5,6,4],
      [3,8,7],
      [7,4,3],
      [4,7,10],
      [10,5,4],
      [9,10,7],
      [12,2,6],
      [12,13,11],
      [2,12,11],
      [14,15,13],
      [13,12,14],
      [11,3,2],
      [3,11,8],
      [0,17,16],
      [16,1,0],
      [12,6,1],
      [1,16,12],
      [10,9,15],
      [15,14,10],
      [5,10,0],
      [17,0,10],
      [11,13,15],
      [7,8,11],
      [15,9,7],
      [7,11,15],
      [12,16,14],
      [10,14,17],
      [16,17,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.894,-4.414],[7.174,1.664]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.75,0.72],[3.94,5.68,0.65],[6.69,8.42,0.65],[9.43,11.17,0.65],[12.18,13.92,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.56,
    sill: false,
    ledge: 3.27,
  },
];

await canalBuilding(survey, facades, {
  slug: "nassaukade-143-amsterdam",
  name: "Nassaukade 143",
  description: "De gevel aan de waterzijde is circa 6,21 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_08-56-14_01109/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
