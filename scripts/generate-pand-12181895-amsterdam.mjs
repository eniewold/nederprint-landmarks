// Pand 12181895 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181895",
  origin: [122156.29,487102.84],
  groundHeight: 45.053,
  groundSamplePoints: [[-1.324,1.947],[-1.882,1.568],[-0.766,2.327],[-1.915,2.815]],
  groundNapM: 2.063,
  parts: [
  {
    vertices: [
      [-1.331,0.117,-0.55],
      [-1.417,0.238,-0.55],
      [0.551,1.577,-0.55],
      [1.676,-0.078,-0.55],
      [-0.555,-1.596,-0.55],
      [-1.58,-0.09,-0.55],
      [-0.555,-1.596,2.414],
      [1.676,-0.078,2.398],
      [-1.417,0.238,2.656],
      [-1.331,0.117,2.638],
      [0.551,1.577,2.643],
      [-1.58,-0.09,2.636],
    ],
    faces: [
      [0,1,2],
      [0,3,4],
      [4,5,0],
      [3,0,2],
      [7,4,3],
      [4,7,6],
      [9,1,0],
      [1,9,8],
      [1,8,10],
      [10,2,1],
      [2,10,7],
      [7,3,2],
      [6,5,4],
      [5,6,11],
      [5,11,0],
      [9,0,11],
      [10,8,9],
      [6,7,9],
      [9,11,6],
      [10,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.551,1.59],[-1.681,0.072]],
    margin: 0.42,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.94,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12181895-amsterdam",
  name: "Pand 12181895 (Amsterdam)",
  description: "Pand 12181895 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
