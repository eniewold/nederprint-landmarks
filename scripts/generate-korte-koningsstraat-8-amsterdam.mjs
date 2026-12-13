// Korte Koningsstraat 8 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182685",
  origin: [122012.23,487209.51],
  groundHeight: 44.756,
  groundSamplePoints: [[2.897,3.155],[1.976,3.988],[3.818,2.323],[3.601,3.934]],
  groundNapM: 1.766,
  parts: [
  {
    vertices: [
      [3.833,0.488,-0.55],
      [-0.141,-3.822,-0.55],
      [-3.814,-0.48,-0.55],
      [0.149,3.818,-0.55],
      [3.768,0.499,-0.55],
      [-3.333,-0.917,-0.55],
      [0.966,3.069,-0.55],
      [0.966,3.069,9.931],
      [0.149,3.818,9.889],
      [0.966,3.069,11.356],
      [-3.333,-0.917,10.064],
      [-3.333,-0.917,11.562],
      [-0.141,-3.822,11.529],
      [-3.814,-0.48,10.04],
      [3.833,0.488,11.326],
      [3.768,0.499,11.327],
    ],
    faces: [
      [5,2,3],
      [1,6,4],
      [4,0,1],
      [6,5,3],
      [5,6,1],
      [3,8,6],
      [7,6,8],
      [10,11,9],
      [9,7,10],
      [10,5,1],
      [10,12,11],
      [12,10,1],
      [8,3,2],
      [2,13,8],
      [13,2,5],
      [5,10,13],
      [0,14,1],
      [12,1,14],
      [4,15,14],
      [14,0,4],
      [7,9,15],
      [4,6,7],
      [7,15,4],
      [7,8,10],
      [13,10,8],
      [12,14,15],
      [9,11,12],
      [12,15,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.834,0.489],[0.15,3.819]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.09,0.54],[4.28,6.26,0.54],[7.27,9.26,0.54]],
    depth: 0.41,
    arch: 0,
    crown: 9.9,
    sill: false,
    ledge: 3.61,
  },
  {
    line: [[-3.813,-0.479],[-0.14,-3.822]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.68,0.54],[3.87,5.52,0.54],[6.53,8.17,0.54],[9.18,10.83,0.54]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "korte-koningsstraat-8-amsterdam",
  name: "Korte Koningsstraat 8 (Amsterdam)",
  description: "Korte Koningsstraat 8 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250108_1349_Track06_Sphere_00007/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004077?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
