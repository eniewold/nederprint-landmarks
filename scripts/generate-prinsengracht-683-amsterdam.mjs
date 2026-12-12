// Prinsengracht 683 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169055",
  origin: [120721.83,486550.63],
  groundHeight: 43.768,
  groundSamplePoints: [[-6.518,-6.307],[-7.411,-5.336],[-7.29,-7.018],[-6.397,-7.99]],
  groundNapM: 0.778,
  parts: [
  {
    vertices: [
      [-7.311,-3.466,-0.55],
      [4.812,8.254,-0.55],
      [5.446,7.599,-0.55],
      [4.136,6.392,-0.55],
      [7.125,3.148,-0.55],
      [-3.736,-7.351,-0.55],
      [5.322,5.105,-0.55],
      [-5.538,-5.393,-0.55],
      [4.136,6.392,15.307],
      [5.446,7.599,15.363],
      [5.322,5.105,18.05],
      [4.812,8.254,13.936],
      [-7.311,-3.466,14.034],
      [-5.538,-5.393,18.136],
      [7.125,3.148,14.0],
      [-3.736,-7.351,14.088],
    ],
    faces: [
      [3,1,2],
      [7,6,4],
      [4,5,7],
      [1,3,0],
      [6,7,3],
      [7,0,3],
      [8,3,2],
      [2,9,8],
      [3,8,6],
      [10,6,8],
      [0,12,11],
      [11,1,0],
      [1,11,2],
      [9,2,11],
      [12,0,7],
      [7,13,12],
      [6,10,14],
      [14,4,6],
      [14,5,4],
      [5,14,15],
      [15,7,5],
      [7,15,13],
      [11,12,8],
      [8,9,11],
      [13,10,8],
      [13,8,12],
      [10,13,15],
      [15,14,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-7.311,-3.451],[-3.737,-7.336]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.81,3.48,0.72],[4.56,6.36,0.58],[7.26,9.07,0.58],[9.97,11.78,0.58],[12.68,14.49,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 14.85,
    sill: true,
    ledge: 3.72,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-683-amsterdam",
  name: "Prinsengracht 683",
  description: "De gevel aan de waterzijde is circa 5,28 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_02707/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
