// Runstraat 1 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174857",
  origin: [120732.05,486888.88],
  groundHeight: 44.389,
  groundSamplePoints: [[0.273,4.248],[-0.579,4.307],[1.124,4.188],[0.346,5.295]],
  groundNapM: 1.399,
  parts: [
  {
    vertices: [
      [1.53,-3.012,-0.55],
      [-1.877,-2.811,-0.55],
      [-1.523,3.004,-0.55],
      [1.881,2.767,-0.55],
      [-0.199,-2.91,-0.55],
      [0.234,2.882,-0.55],
      [0.234,2.882,10.273],
      [-1.523,3.004,7.736],
      [1.881,2.767,8.001],
      [-1.877,-2.811,7.82],
      [-0.199,-2.91,10.241],
      [1.53,-3.012,7.859],
    ],
    faces: [
      [2,4,1],
      [4,2,5],
      [5,3,0],
      [4,5,0],
      [2,7,5],
      [6,5,7],
      [5,6,8],
      [8,3,5],
      [7,2,1],
      [1,9,7],
      [9,1,4],
      [4,10,9],
      [3,8,11],
      [11,0,3],
      [11,4,0],
      [4,11,10],
      [9,6,7],
      [6,9,10],
      [11,8,10],
      [6,10,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.881,2.782],[-1.524,3.02]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.63,0.72],[5.71,8.03,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 8.67,
    sill: true,
    ledge: 5.15,
  },
];

await canalBuilding(survey, facades, {
  slug: "runstraat-1-amsterdam",
  name: "Runstraat 1 (Amsterdam)",
  description: "Runstraat 1 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_03432/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004431?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
