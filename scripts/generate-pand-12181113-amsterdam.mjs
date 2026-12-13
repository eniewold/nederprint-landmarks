// Pand 12181113 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181113",
  origin: [122383.32,486883.62],
  groundHeight: 43.697,
  groundSamplePoints: [[-2.474,-2.26],[-3.123,-1.646],[-1.825,-2.873],[-3.195,-3.023]],
  groundNapM: 0.707,
  parts: [
  {
    vertices: [
      [0.813,2.306,-0.55],
      [2.647,0.571,-0.55],
      [-0.249,-2.491,-0.55],
      [-2.844,-0.038,-0.55],
      [2.647,0.571,2.556],
      [0.813,2.306,2.868],
      [-0.249,-2.491,2.821],
      [-2.844,-0.038,3.262],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,2],
      [6,2,4],
      [3,7,5],
      [5,0,3],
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
    line: [[-2.844,-0.052],[-0.249,-2.505]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.23,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12181113-amsterdam",
  name: "Pand 12181113 (Amsterdam)",
  description: "Pand 12181113 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
