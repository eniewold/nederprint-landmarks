// Pand 12246217 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012246217",
  origin: [122279.21,487001.5],
  groundHeight: 44.999,
  groundSamplePoints: [[2.363,1.556],[2.647,1.123],[2.078,1.988],[3.24,2.133]],
  groundNapM: 2.009,
  parts: [
  {
    vertices: [
      [-1.798,0.042,-0.55],
      [0.666,1.664,-0.55],
      [1.804,-0.064,-0.55],
      [-0.653,-1.696,-0.55],
      [0.666,1.664,2.792],
      [-1.798,0.042,2.764],
      [1.804,-0.064,2.796],
      [-0.653,-1.696,2.768],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.804,-0.051],[0.666,1.678]],
    margin: 0.38,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.11,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12246217-amsterdam",
  name: "Pand 12246217 (Amsterdam)",
  description: "Pand 12246217 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
