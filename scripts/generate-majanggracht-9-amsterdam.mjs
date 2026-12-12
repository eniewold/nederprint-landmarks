// Majanggracht 9 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012061564",
  origin: [123877.86,487930.71],
  groundHeight: 43.424,
  groundSamplePoints: [[-6.675,1.954],[-6.997,0.85],[-6.352,3.059],[-7.683,2.249]],
  groundNapM: 0.434,
  parts: [
  {
    vertices: [
      [-4.733,3.77,-0.55],
      [6.034,0.622,-0.55],
      [4.743,-3.795,-0.55],
      [-5.687,-0.745,-0.55],
      [-4.765,3.562,-0.55],
      [4.743,-3.795,12.584],
      [6.034,0.622,12.54],
      [-4.733,3.77,14.347],
      [-4.765,3.562,14.345],
      [-5.687,-0.745,14.335],
    ],
    faces: [
      [3,1,2],
      [1,3,4],
      [1,4,0],
      [1,6,2],
      [5,2,6],
      [8,0,4],
      [0,8,7],
      [9,4,3],
      [4,9,8],
      [5,3,2],
      [3,5,9],
      [0,7,6],
      [6,1,0],
      [9,5,6],
      [6,7,8],
      [8,9,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.734,3.785],[-6.024,-0.633]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.69,0.72],[3.88,5.56,0.65],[6.57,8.24,0.65],[9.25,10.93,0.65],[11.94,13.62,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.26,
    sill: false,
    ledge: 3.21,
  },
];

await canalBuilding(survey, facades, {
  slug: "majanggracht-9-amsterdam",
  name: "Majanggracht 9",
  description: "De gevel aan de waterzijde is circa 4,6 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_08-26-12_02875/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
