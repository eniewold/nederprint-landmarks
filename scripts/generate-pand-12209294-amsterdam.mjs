// Pand 12209294 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012209294",
  origin: [122677.44,487761.15],
  groundHeight: 46.624,
  groundSamplePoints: [[-0.202,2.505],[-1.074,2.456],[0.671,2.554],[-0.261,3.553]],
  groundNapM: 3.634,
  parts: [
  {
    vertices: [
      [1.879,-1.048,-0.55],
      [-1.59,-1.436,-0.55],
      [-1.87,1.069,-0.55],
      [1.6,1.455,-0.55],
      [0.864,1.373,-0.55],
      [1.712,-1.067,-0.55],
      [1.6,1.455,4.155],
      [0.864,1.373,1.046],
      [0.864,1.373,3.225],
      [1.712,-1.067,1.029],
      [1.712,-1.067,4.574],
      [-1.87,1.069,1.017],
      [-1.59,-1.436,0.994],
      [1.879,-1.048,4.784],
    ],
    faces: [
      [1,2,4],
      [5,3,0],
      [4,5,1],
      [3,5,4],
      [7,8,6],
      [3,4,7],
      [7,6,3],
      [8,7,9],
      [9,10,8],
      [12,2,1],
      [2,12,11],
      [2,11,4],
      [7,4,11],
      [3,6,0],
      [13,0,6],
      [9,5,0],
      [9,13,10],
      [13,9,0],
      [12,1,5],
      [5,9,12],
      [10,13,6],
      [6,8,10],
      [7,11,12],
      [12,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.877,-1.058],[1.619,1.255]],
    margin: 0.39,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.38,0.72]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12209294-amsterdam",
  name: "Pand 12209294 (Amsterdam)",
  description: "Pand 12209294 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
