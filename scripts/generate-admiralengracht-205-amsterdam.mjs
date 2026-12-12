// Admiralengracht 205 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012090910",
  origin: [118841.44,487073.46],
  groundHeight: 43.494,
  groundSamplePoints: [[5.833,1.048],[5.518,2.795],[6.149,-0.699],[6.867,1.234]],
  groundNapM: 0.504,
  parts: [
  {
    vertices: [
      [5.136,-2.693,-0.55],
      [-3.875,-4.309,-0.55],
      [-5.127,2.679,-0.55],
      [3.875,4.295,-0.55],
      [3.827,-2.928,-0.55],
      [-2.637,-4.088,-0.55],
      [-3.913,2.897,-0.55],
      [3.067,4.15,-0.55],
      [3.067,4.15,16.056],
      [3.067,4.15,15.224],
      [3.827,-2.928,15.24],
      [3.827,-2.928,16.157],
      [-3.913,2.897,12.299],
      [-3.913,2.897,15.101],
      [-5.127,2.679,12.315],
      [-3.875,-4.309,12.511],
      [5.136,-2.693,15.663],
      [3.875,4.295,15.751],
      [-2.637,-4.088,12.496],
      [-2.637,-4.088,15.126],
    ],
    faces: [
      [1,6,5],
      [6,1,2],
      [4,7,0],
      [7,3,0],
      [5,6,4],
      [7,4,6],
      [8,9,10],
      [10,11,8],
      [12,13,9],
      [7,6,12],
      [12,9,7],
      [14,2,1],
      [1,15,14],
      [2,14,12],
      [12,6,2],
      [3,17,16],
      [16,0,3],
      [9,8,17],
      [3,7,9],
      [9,17,3],
      [18,1,5],
      [1,18,15],
      [13,12,18],
      [18,19,13],
      [18,5,4],
      [18,10,19],
      [10,18,4],
      [10,4,0],
      [10,16,11],
      [16,10,0],
      [14,15,12],
      [18,12,15],
      [9,13,10],
      [19,10,13],
      [17,8,16],
      [11,16,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.136,-2.686],[3.874,4.302]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.25,2.72,0.72],[3.91,5.91,0.65],[6.92,8.91,0.65],[9.92,11.91,0.65],[12.92,14.91,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.83,
    sill: false,
    ledge: 3.52,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-205-amsterdam",
  name: "Admiralengracht 205",
  description: "De gevel aan de waterzijde is circa 7,1 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_26_10_36_44_00155/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
