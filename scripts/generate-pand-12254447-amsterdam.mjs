// Pand 12254447 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012254447",
  origin: [121916.61,486834.71],
  groundHeight: 43.98,
  groundSamplePoints: [[-1.543,-2.241],[-0.331,-3.067],[-2.755,-1.415],[-2.134,-3.109]],
  groundNapM: 0.99,
  parts: [
  {
    vertices: [
      [3.218,-0.539,-0.55],
      [1.643,-2.79,-0.55],
      [-3.206,0.514,-0.55],
      [-1.673,2.776,-0.55],
      [1.643,-2.79,3.107],
      [3.218,-0.539,3.161],
      [-1.673,2.776,3.16],
      [-3.206,0.514,3.106],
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
    line: [[-3.207,0.527],[1.642,-2.778]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.44,0.623]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12254447-amsterdam",
  name: "Pand 12254447 (Amsterdam)",
  description: "Pand 12254447 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250130_0915_Track35_Sphere_00122/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
