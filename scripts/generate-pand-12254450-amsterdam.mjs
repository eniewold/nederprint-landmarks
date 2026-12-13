// Pand 12254450 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012254450",
  origin: [121902.18,486844.49],
  groundHeight: 43.976,
  groundSamplePoints: [[-1.526,-2.255],[-0.308,-3.08],[-2.743,-1.429],[-2.115,-3.124]],
  groundNapM: 0.986,
  parts: [
  {
    vertices: [
      [-3.203,0.501,-0.55],
      [-1.661,2.776,-0.55],
      [3.209,-0.527,-0.55],
      [1.668,-2.801,-0.55],
      [-1.661,2.776,3.143],
      [-3.203,0.501,3.089],
      [3.209,-0.527,3.193],
      [1.668,-2.801,3.139],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [5,1,0],
      [1,5,4],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [2,6,7],
      [7,3,2],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.203,0.514],[1.667,-2.789]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.43,0.624]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12254450-amsterdam",
  name: "Pand 12254450 (Amsterdam)",
  description: "Pand 12254450 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250130_0915_Track35_Sphere_00118/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
