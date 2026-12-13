// Pand 12254452 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012254452",
  origin: [121894.92,486874.63],
  groundHeight: 43.962,
  groundSamplePoints: [[1.526,2.254],[0.339,3.056],[2.714,1.452],[2.114,3.124]],
  groundNapM: 0.972,
  parts: [
  {
    vertices: [
      [-3.139,0.455,-0.55],
      [-1.604,2.727,-0.55],
      [3.146,-0.481,-0.55],
      [1.605,-2.76,-0.55],
      [-3.139,0.455,3.211],
      [-1.604,2.727,3.191],
      [3.146,-0.481,3.182],
      [1.605,-2.76,3.202],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [5,1,0],
      [0,4,5],
      [1,5,6],
      [6,2,1],
      [7,0,3],
      [0,7,4],
      [2,6,3],
      [7,3,6],
      [5,4,6],
      [7,6,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.145,-0.469],[-1.604,2.74]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.51,0.612]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12254452-amsterdam",
  name: "Pand 12254452 (Amsterdam)",
  description: "Pand 12254452 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_03749/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
