// Achtergracht 11 · pand 182387 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182387",
  origin: [121889.85,486036.14],
  groundHeight: 43.326,
  groundSamplePoints: [[3.609,-0.496],[3.726,-0.995],[2.587,-0.736]],
  groundNapM: 0.336,
  parts: [
  {
    vertices: [
      [1.155,-0.543,-0.55],
      [1.623,-2.538,-0.55],
      [-1.23,-3.265,-0.55],
      [-2.446,1.913,-0.55],
      [1.748,2.901,-0.55],
      [2.477,-0.207,-0.55],
      [-0.859,2.287,-0.55],
      [0.369,-2.857,-0.55],
      [1.623,-2.538,3.012],
      [1.155,-0.543,3.008],
      [0.369,-2.857,3.857],
      [1.748,2.901,2.112],
      [-0.859,2.287,3.862],
      [2.477,-0.207,2.118],
      [-2.446,1.913,2.879],
      [-1.23,-3.265,2.863],
    ],
    faces: [
      [0,4,5],
      [0,1,7],
      [0,2,3],
      [4,0,6],
      [2,0,7],
      [6,0,3],
      [0,9,1],
      [8,1,9],
      [8,7,1],
      [7,8,10],
      [6,12,11],
      [11,4,6],
      [13,0,5],
      [0,13,9],
      [4,11,5],
      [13,5,11],
      [15,3,2],
      [3,15,14],
      [15,2,7],
      [7,10,15],
      [3,14,6],
      [12,6,14],
      [13,11,9],
      [10,8,9],
      [12,9,11],
      [12,10,9],
      [15,10,14],
      [12,14,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.623,-2.539],[1.748,2.899]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,1.94,0.72]],
    depth: 0.36,
    arch: 0.35,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "achtergracht-11-12182387-amsterdam",
  name: "Achtergracht 11 · pand 182387",
  description: "De gevel aan de waterzijde is circa 5,44 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_07-34-51_00069/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
