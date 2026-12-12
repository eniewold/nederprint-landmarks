// Albardagracht 106 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012121085",
  origin: [115167.24,488237.17],
  groundHeight: 42.623,
  groundSamplePoints: [[-3.767,-2.273],[-4.816,-2.293]],
  groundNapM: -0.367,
  parts: [
  {
    vertices: [
      [-2.542,4.357,-0.55],
      [2.384,4.454,-0.55],
      [2.556,-4.345,-0.55],
      [-2.371,-4.442,-0.55],
      [-2.424,-1.692,-0.55],
      [2.51,-2.023,-0.55],
      [-2.542,4.357,12.521],
      [-2.424,-1.692,9.661],
      [-2.424,-1.692,12.48],
      [-2.08,-1.497,9.668],
      [-2.08,-1.497,12.482],
      [-2.371,-4.442,9.593],
      [2.384,4.454,12.535],
      [2.556,-4.345,9.622],
      [-2.037,-2.138,9.652],
      [-2.037,-2.138,12.478],
      [0.98,-1.449,9.686],
      [0.98,-1.449,12.491],
      [2.51,-2.023,9.68],
      [2.51,-2.023,12.492],
    ],
    faces: [
      [4,0,1],
      [5,2,3],
      [5,4,1],
      [4,5,3],
      [7,0,4],
      [7,8,6],
      [0,7,6],
      [8,7,9],
      [9,10,8],
      [11,4,3],
      [4,11,7],
      [0,6,1],
      [12,1,6],
      [11,3,2],
      [2,13,11],
      [15,9,14],
      [9,15,10],
      [15,14,16],
      [16,17,15],
      [19,16,18],
      [16,19,17],
      [5,18,13],
      [13,2,5],
      [1,12,18],
      [18,5,1],
      [19,18,12],
      [9,7,14],
      [18,16,13],
      [11,13,16],
      [11,14,7],
      [14,11,16],
      [10,15,17],
      [6,8,10],
      [19,12,17],
      [6,10,17],
      [6,17,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.374,-4.446],[2.552,-4.35]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.98,0.72],[4.17,6.04,0.65],[7.05,8.93,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.57,
    sill: false,
    ledge: 3.5,
  },
];

await canalBuilding(survey, facades, {
  slug: "albardagracht-106-amsterdam",
  name: "Albardagracht 106",
  description: "De gevel aan de waterzijde is circa 4,93 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-17_06-04-09_02145/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
