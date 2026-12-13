// Pand 12174540 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174540",
  origin: [120427.62,487060.63],
  groundHeight: 43.824,
  groundSamplePoints: [[-2.452,-1.146],[-2.644,-0.739],[-2.26,-1.553],[-3.402,-1.594]],
  groundNapM: 0.834,
  parts: [
  {
    vertices: [
      [1.63,-0.247,-0.55],
      [-0.847,-1.396,-0.55],
      [-1.616,0.233,-0.55],
      [0.838,1.369,-0.55],
      [-0.847,-1.396,2.852],
      [1.63,-0.247,2.87],
      [0.838,1.369,2.914],
      [-1.616,0.233,2.896],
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
    line: [[-0.847,-1.383],[1.63,-0.236]],
    margin: 0.42,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.19,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12174540-amsterdam",
  name: "Pand 12174540 (Amsterdam)",
  description: "Pand 12174540 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
