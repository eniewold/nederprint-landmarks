// Pand 12254437 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012254437",
  origin: [121918.75,486858.47],
  groundHeight: 43.94,
  groundSamplePoints: [[1.55,2.26],[2.731,1.451],[0.369,3.069],[2.144,3.126]],
  groundNapM: 0.95,
  parts: [
  {
    vertices: [
      [-3.141,0.443,-0.55],
      [-1.574,2.753,-0.55],
      [3.15,-0.484,-0.55],
      [1.599,-2.773,-0.55],
      [-1.574,2.753,3.138],
      [-3.141,0.443,3.175],
      [3.15,-0.484,3.171],
      [1.599,-2.773,3.208],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [4,1,0],
      [0,5,4],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [2,6,3],
      [7,3,6],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.149,-0.472],[-1.575,2.765]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.47,0.612]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12254437-amsterdam",
  name: "Pand 12254437 (Amsterdam)",
  description: "Pand 12254437 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_03756/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
