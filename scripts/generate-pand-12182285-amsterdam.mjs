// Pand 12182285 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182285",
  origin: [121872.78,486080.04],
  groundHeight: 43.875,
  groundSamplePoints: [[0.809,-2.545],[-0.394,-2.922],[2.012,-2.168],[1.123,-3.547]],
  groundNapM: 0.885,
  parts: [
  {
    vertices: [
      [2.812,-0.501,-0.55],
      [-2.001,-2.01,-0.55],
      [-2.788,0.531,-0.55],
      [1.98,1.983,-0.55],
      [-2.001,-2.01,3.333],
      [2.812,-0.501,3.316],
      [1.98,1.983,3.397],
      [-2.788,0.531,3.414],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.001,-2.011],[2.812,-0.503]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.66,0.548]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12182285-amsterdam",
  name: "Pand 12182285 (Amsterdam)",
  description: "Pand 12182285 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
