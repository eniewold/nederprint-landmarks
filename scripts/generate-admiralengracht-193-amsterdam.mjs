// Admiralengracht 193 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012078910",
  origin: [118848.99,487031.53],
  groundHeight: 43.32,
  groundSamplePoints: [[5.856,1.056],[5.541,2.803],[6.172,-0.69],[6.89,1.243]],
  groundNapM: 0.33,
  parts: [
  {
    vertices: [
      [5.159,-2.683,-0.55],
      [-3.902,-4.311,-0.55],
      [-5.156,2.68,-0.55],
      [3.898,4.303,-0.55],
      [1.22,-3.39,-0.55],
      [-3.667,2.945,-0.55],
      [-3.667,2.945,15.107],
      [-3.667,2.945,12.461],
      [-1.614,-0.786,12.454],
      [-1.614,-0.786,15.082],
      [0.163,-1.004,12.475],
      [0.163,-1.004,15.089],
      [-5.156,2.68,12.44],
      [-3.902,-4.311,12.393],
      [5.159,-2.683,15.099],
      [3.898,4.303,15.157],
      [1.22,-3.39,12.467],
      [1.22,-3.39,15.073],
      [-0.26,-1.672,15.081],
      [-0.26,-1.672,12.464],
    ],
    faces: [
      [5,1,2],
      [4,3,0],
      [1,5,4],
      [3,4,5],
      [9,7,8],
      [7,9,6],
      [9,8,10],
      [10,11,9],
      [13,2,1],
      [2,13,12],
      [3,15,14],
      [14,0,3],
      [2,12,5],
      [7,5,12],
      [7,6,15],
      [3,5,7],
      [7,15,3],
      [13,1,4],
      [4,16,13],
      [16,4,0],
      [16,14,17],
      [14,16,0],
      [17,19,16],
      [19,17,18],
      [18,10,19],
      [10,18,11],
      [13,16,19],
      [7,12,8],
      [19,10,8],
      [13,8,12],
      [13,19,8],
      [6,9,11],
      [14,15,11],
      [18,17,11],
      [6,11,15],
      [14,11,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.159,-2.677],[3.897,4.31]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.81,3.86,0.72],[5.05,7.6,0.65],[8.61,11.15,0.65],[11.67,14.21,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.07,
    sill: false,
    ledge: 4.1,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-193-amsterdam",
  name: "Admiralengracht 193",
  description: "De gevel aan de waterzijde is circa 7,1 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_26_10_36_44_00147/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
