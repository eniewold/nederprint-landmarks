// Admiralengracht 191 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012109587",
  origin: [118848.87,487024.3],
  groundHeight: 43.315,
  groundSamplePoints: [[7.239,1.3],[6.923,3.046],[7.554,-0.447],[8.272,1.486]],
  groundNapM: 0.325,
  parts: [
  {
    vertices: [
      [6.542,-2.441,-0.55],
      [-5.284,-4.562,-0.55],
      [-6.538,2.425,-0.55],
      [5.279,4.547,-0.55],
      [-4.972,2.707,-0.55],
      [-3.664,-4.272,-0.55],
      [-4.972,2.707,3.028],
      [-2.708,3.113,-0.55],
      [-1.209,-3.831,-0.55],
      [5.279,4.547,15.136],
      [-2.708,3.113,12.573],
      [-2.708,3.113,15.007],
      [-1.209,-3.831,12.352],
      [-1.209,-3.831,15.021],
      [-4.972,2.707,12.71],
      [-3.664,-4.272,2.989],
      [-3.664,-4.272,12.501],
      [6.542,-2.441,15.147],
      [-6.538,2.425,3.04],
      [-5.284,-4.562,3.001],
    ],
    faces: [
      [4,1,2],
      [3,8,7],
      [8,3,0],
      [1,4,5],
      [5,7,8],
      [7,5,4],
      [10,11,9],
      [3,7,10],
      [10,9,3],
      [13,10,12],
      [10,13,11],
      [6,14,10],
      [7,4,6],
      [6,10,7],
      [16,6,15],
      [6,16,14],
      [3,9,0],
      [17,0,9],
      [19,2,1],
      [2,19,18],
      [12,8,0],
      [12,17,13],
      [17,12,0],
      [15,5,8],
      [15,12,16],
      [12,15,8],
      [2,18,6],
      [6,4,2],
      [15,1,5],
      [1,15,19],
      [9,11,13],
      [13,17,9],
      [10,14,16],
      [16,12,10],
      [6,18,19],
      [19,15,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.541,-2.434],[5.279,4.553]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,3.87,0.72],[5.06,7.61,0.65],[8.62,11.17,0.65],[11.78,14.34,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.09,
    sill: false,
    ledge: 4.11,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-191-amsterdam",
  name: "Admiralengracht 191",
  description: "De gevel aan de waterzijde is circa 7,1 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_26_10_36_44_00145/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
