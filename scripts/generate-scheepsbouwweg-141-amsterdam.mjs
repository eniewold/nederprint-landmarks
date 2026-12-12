// Scheepsbouwweg 141 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012249150",
  origin: [121801.01,491080.71],
  groundHeight: 44.229,
  groundSamplePoints: [[7.558,-2.123],[7.858,-1.039],[7.258,-3.208],[6.546,-1.843]],
  groundNapM: 1.239,
  parts: [
  {
    vertices: [
      [-5.777,-0.753,-0.55],
      [-4.515,3.798,-0.55],
      [-2.187,3.176,-0.55],
      [-2.252,2.939,-0.55],
      [5.845,0.701,-0.55],
      [4.645,-3.638,-0.55],
      [-1.869,2.833,-0.55],
      [-3.076,-1.501,-0.55],
      [-2.252,2.939,3.637],
      [-2.187,3.176,3.639],
      [-1.869,2.833,3.63],
      [-4.515,3.798,3.68],
      [-5.777,-0.753,3.644],
      [-3.076,-1.501,3.596],
      [5.845,0.701,7.059],
      [-1.869,2.833,6.971],
      [4.645,-3.638,7.01],
      [-3.076,-1.501,6.921],
    ],
    faces: [
      [3,1,2],
      [6,4,5],
      [3,7,0],
      [1,3,0],
      [7,6,5],
      [6,7,3],
      [2,9,8],
      [8,3,2],
      [3,8,10],
      [10,6,3],
      [12,1,0],
      [1,12,11],
      [1,11,9],
      [9,2,1],
      [13,0,7],
      [0,13,12],
      [10,15,14],
      [4,6,10],
      [10,14,4],
      [4,14,16],
      [16,5,4],
      [13,7,5],
      [13,16,17],
      [16,13,5],
      [17,10,13],
      [10,17,15],
      [11,12,8],
      [8,9,11],
      [13,10,8],
      [13,8,12],
      [16,14,15],
      [15,17,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.645,-3.653],[5.845,0.686]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.21,0.72],[4.4,6.34,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.98,
    sill: false,
    ledge: 3.73,
  },
];

await canalBuilding(survey, facades, {
  slug: "scheepsbouwweg-141-amsterdam",
  name: "Scheepsbouwweg 141",
  description: "De gevel aan de waterzijde is circa 4,5 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/360geo/recording_2024-10-03_11-26-22_00404/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
