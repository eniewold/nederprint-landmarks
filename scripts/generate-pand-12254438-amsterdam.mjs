// Pand 12254438 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012254438",
  origin: [121913.94,486861.74],
  groundHeight: 43.946,
  groundSamplePoints: [[1.528,2.27],[0.298,3.097],[2.758,1.443],[2.114,3.141]],
  groundNapM: 0.956,
  parts: [
  {
    vertices: [
      [1.669,-2.827,-0.55],
      [-3.24,0.5,-0.55],
      [-1.686,2.792,-0.55],
      [3.236,-0.517,-0.55],
      [1.669,-2.827,3.189],
      [3.236,-0.517,3.136],
      [-1.686,2.792,3.12],
      [-3.24,0.5,3.172],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [3,5,0],
      [4,0,5],
      [2,6,3],
      [5,3,6],
      [6,2,1],
      [1,7,6],
      [7,1,0],
      [0,4,7],
      [5,6,4],
      [7,4,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.235,-0.505],[-1.686,2.804]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.45,0.628]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12254438-amsterdam",
  name: "Pand 12254438 (Amsterdam)",
  description: "Pand 12254438 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_03751/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
