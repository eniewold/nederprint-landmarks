// Pand 12254461 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012254461",
  origin: [121883.22,486857.41],
  groundHeight: 43.989,
  groundSamplePoints: [[-1.534,-2.256],[-2.724,-1.448],[-0.343,-3.065],[-2.123,-3.125]],
  groundNapM: 0.999,
  parts: [
  {
    vertices: [
      [3.154,-0.489,-0.55],
      [1.607,-2.769,-0.55],
      [-3.156,0.464,-0.55],
      [-1.611,2.741,-0.55],
      [1.607,-2.769,3.127],
      [3.154,-0.489,3.152],
      [-1.611,2.741,3.147],
      [-3.156,0.464,3.123],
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
    line: [[-3.157,0.477],[1.606,-2.756]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.45,0.614]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12254461-amsterdam",
  name: "Pand 12254461 (Amsterdam)",
  description: "Pand 12254461 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250130_0915_Track35_Sphere_00114/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
