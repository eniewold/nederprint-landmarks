// Pand 12254436 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012254436",
  origin: [121923.52,486855.23],
  groundHeight: 43.935,
  groundSamplePoints: [[1.533,2.269],[0.333,3.078],[2.732,1.459],[2.12,3.139]],
  groundNapM: 0.945,
  parts: [
  {
    vertices: [
      [3.177,-0.481,-0.55],
      [1.618,-2.78,-0.55],
      [-3.171,0.467,-0.55],
      [-1.62,2.756,-0.55],
      [-3.171,0.467,3.196],
      [1.618,-2.78,3.222],
      [3.177,-0.481,3.186],
      [-1.62,2.756,3.16],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,6,1],
      [5,1,6],
      [3,7,0],
      [6,0,7],
      [4,2,1],
      [1,5,4],
      [7,3,2],
      [2,4,7],
      [5,6,7],
      [7,4,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.176,-0.469],[-1.621,2.768]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.49,0.617]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12254436-amsterdam",
  name: "Pand 12254436 (Amsterdam)",
  description: "Pand 12254436 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_03756/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
