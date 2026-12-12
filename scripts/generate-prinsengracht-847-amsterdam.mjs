// Prinsengracht 847 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175979",
  origin: [121104.47,486210.73],
  groundHeight: 43.775,
  groundSamplePoints: [[-2.047,-8.296],[-3.274,-8.027],[-0.821,-8.565],[-2.272,-9.321]],
  groundNapM: 0.785,
  courts: 0,
  voids: "Delen binnen de BAG-omtrek zonder bevestigd dak zijn opengelaten. Dit betreft circa 9 m².",
  parts: [
  {
    vertices: [
      [0.189,4.847,-0.55],
      [0.956,4.651,-0.55],
      [0.937,4.569,-0.55],
      [1.575,4.539,-0.55],
      [1.823,4.527,-0.55],
      [3.353,4.454,-0.55],
      [0.695,-7.502,-0.55],
      [-4.21,-6.426,-0.55],
      [-1.615,5.249,-0.55],
      [-1.662,-6.985,-0.55],
      [-1.615,5.249,9.652],
      [-4.21,-6.426,9.516],
      [0.695,-7.502,10.115],
      [3.353,4.454,10.364],
      [1.823,4.527,12.868],
      [1.575,4.539,13.272],
      [0.189,4.847,12.92],
      [-1.662,-6.985,14.126],
      [0.937,4.569,14.316],
      [0.956,4.651,14.317],
    ],
    faces: [
      [0,1,2],
      [6,3,4],
      [4,5,6],
      [0,9,7],
      [7,8,0],
      [3,6,2],
      [2,9,0],
      [9,2,6],
      [11,8,7],
      [8,11,10],
      [5,13,12],
      [12,6,5],
      [4,14,13],
      [13,5,4],
      [3,15,14],
      [14,4,3],
      [8,10,0],
      [16,0,10],
      [11,7,9],
      [9,17,11],
      [12,9,6],
      [9,12,17],
      [2,18,15],
      [15,3,2],
      [1,19,18],
      [18,2,1],
      [0,16,1],
      [19,1,16],
      [14,17,13],
      [12,13,17],
      [18,17,15],
      [15,17,14],
      [11,16,10],
      [18,11,17],
      [16,18,19],
      [11,18,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.211,-6.439],[0.695,-7.515]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.99,0.72],[5.07,7.24,0.58],[8.14,10.3,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 10.94,
    sill: true,
    ledge: 4.51,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-847-amsterdam",
  name: "Prinsengracht 847",
  description: "De gevel aan de waterzijde is circa 5,02 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_02600/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
