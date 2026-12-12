// Pand bij Zuidelijke Singel (240858) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012240858",
  origin: [121842.27,491005.17],
  groundHeight: 44.723,
  groundSamplePoints: [[2.578,-0.705],[2.477,-1.069]],
  groundNapM: 1.733,
  sourceNote: " Laag bijgebouw met een vereenvoudigde toegang.",
  courts: 0,
  parts: [
  {
    vertices: [
      [-1.07,1.092,-0.55],
      [1.48,0.399,-0.55],
      [1.076,-1.054,-0.55],
      [-1.469,-0.368,-0.55],
      [1.48,0.399,2.35],
      [-1.07,1.092,2.426],
      [1.076,-1.054,2.325],
      [-1.469,-0.368,2.4],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.07,1.077],[-1.469,-0.383]],
    margin: 0.12,
    bays: 1,
    entrance: 0,
    storeys: [[0.1,1.95,0.76]],
    depth: 0.14,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-zuidelijke-singel-240858-amsterdam",
  name: "Pand bij Zuidelijke Singel (240858)",
  description: "De gevel aan de waterzijde is circa 1,51 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-15_12-05-19_01390/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
