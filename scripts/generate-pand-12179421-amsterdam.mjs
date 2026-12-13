// Pand 12179421 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179421",
  origin: [121389.3,487875.14],
  groundHeight: 44.158,
  groundSamplePoints: [[-1.216,2.528],[0.229,3.055],[-2.66,2.001],[-1.576,3.515]],
  groundNapM: 1.168,
  parts: [
  {
    vertices: [
      [-3.641,0.19,-0.55],
      [2.137,2.298,-0.55],
      [3.301,-0.497,-0.55],
      [-1.829,-2.215,-0.55],
      [3.301,-0.497,3.071],
      [2.137,2.298,3.053],
      [-1.829,-2.215,3.102],
      [-3.641,0.19,3.09],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [1,5,2],
      [4,2,5],
      [4,3,2],
      [3,4,6],
      [7,0,3],
      [3,6,7],
      [0,7,5],
      [5,1,0],
      [6,4,5],
      [5,7,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.136,2.314],[-3.642,0.206]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.38,0.643]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12179421-amsterdam",
  name: "Pand 12179421 (Amsterdam)",
  description: "Pand 12179421 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_01154/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
