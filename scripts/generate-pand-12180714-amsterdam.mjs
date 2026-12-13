// Pand 12180714 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180714",
  origin: [123683.51,486915.73],
  groundHeight: 43.67,
  groundSamplePoints: [[-2.843,2.859],[-2.344,3.356],[-3.343,2.363],[-3.584,3.604]],
  groundNapM: 0.68,
  parts: [
  {
    vertices: [
      [2.889,-0.903,-0.55],
      [0.892,-2.89,-0.55],
      [-2.889,0.91,-0.55],
      [-0.892,2.896,-0.55],
      [0.892,-2.89,2.45],
      [2.889,-0.903,2.477],
      [-0.892,2.896,2.55],
      [-2.889,0.91,2.523],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.893,2.895],[-2.89,0.909]],
    margin: 0.43,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.85,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.888,-0.905],[-0.893,2.895]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,1.81,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12180714-amsterdam",
  name: "Pand 12180714 (Amsterdam)",
  description: "Pand 12180714 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_08-46-57_01985/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
