// Pand bij Zuidelijke Singel (240827) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012240827",
  origin: [121860.93,491072.54],
  groundHeight: 44.761,
  groundSamplePoints: [[2.587,-0.695],[2.49,-1.06]],
  groundNapM: 1.771,
  sourceNote: " Laag bijgebouw met een vereenvoudigde toegang.",
  courts: 0,
  parts: [
  {
    vertices: [
      [1.479,0.399,-0.55],
      [1.089,-1.061,-0.55],
      [-1.482,-0.377,-0.55],
      [-1.092,1.084,-0.55],
      [1.089,-1.061,2.362],
      [1.479,0.399,2.375],
      [-1.092,1.084,2.35],
      [-1.482,-0.377,2.336],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,4],
      [4,1,0],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [7,3,2],
      [3,7,6],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.093,1.068],[-1.483,-0.392]],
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
  slug: "pand-bij-zuidelijke-singel-240827-amsterdam",
  name: "Pand bij Zuidelijke Singel (240827)",
  description: "De gevel aan de waterzijde is circa 1,51 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-15_12-05-19_01404/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
