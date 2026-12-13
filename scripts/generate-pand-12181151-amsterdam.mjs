// Pand 12181151 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181151",
  origin: [122881.27,486372.85],
  groundHeight: 43.573,
  groundSamplePoints: [[-2.336,1.344],[-1.96,1.993],[-2.713,0.694],[-3.245,1.87]],
  groundNapM: 0.583,
  parts: [
  {
    vertices: [
      [0.915,-1.096,-0.55],
      [0.279,-0.66,-0.55],
      [-0.554,-1.424,-0.55],
      [-1.924,-0.633,-0.55],
      [-0.418,1.966,-0.55],
      [1.908,0.627,-0.55],
      [1.908,0.627,3.021],
      [-0.418,1.966,3.258],
      [-1.924,-0.633,3.37],
      [-0.554,-1.424,3.231],
      [0.279,-0.66,3.161],
      [0.915,-1.096,3.095],
    ],
    faces: [
      [1,2,3],
      [1,4,5],
      [5,0,1],
      [4,1,3],
      [4,7,6],
      [6,5,4],
      [9,3,2],
      [3,9,8],
      [10,2,1],
      [2,10,9],
      [5,6,0],
      [11,0,6],
      [7,4,3],
      [3,8,7],
      [11,1,0],
      [1,11,10],
      [8,9,10],
      [6,7,10],
      [10,11,6],
      [8,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.415,1.966],[-1.922,-0.633]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.58,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12181151-amsterdam",
  name: "Pand 12181151 (Amsterdam)",
  description: "Pand 12181151 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
