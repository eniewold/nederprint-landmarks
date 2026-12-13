// Pand 12172201 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172201",
  origin: [120794.77,486227.88],
  groundHeight: 44.101,
  groundSamplePoints: [[1.466,2.332],[2.657,1.187],[0.274,3.476],[2.193,3.089]],
  groundNapM: 1.111,
  parts: [
  {
    vertices: [
      [-0.317,-0.193,-0.55],
      [-3.007,2.438,-0.55],
      [-1.852,3.642,-0.55],
      [2.914,-0.937,-0.55],
      [0.616,-3.331,-0.55],
      [-1.498,-1.4,-0.55],
      [-0.547,-0.428,-0.55],
      [1.508,-2.402,-0.55],
      [2.914,-0.937,14.498],
      [-1.852,3.642,14.396],
      [-3.007,2.438,14.354],
      [-0.317,-0.193,14.411],
      [-1.498,-1.4,12.248],
      [0.616,-3.331,12.405],
      [-0.547,-0.428,14.402],
      [1.508,-2.402,14.446],
    ],
    faces: [
      [4,5,6],
      [0,1,2],
      [0,3,7],
      [7,4,6],
      [3,0,2],
      [7,6,0],
      [2,9,3],
      [8,3,9],
      [10,1,0],
      [0,11,10],
      [10,2,1],
      [2,10,9],
      [12,5,4],
      [4,13,12],
      [12,6,5],
      [6,12,14],
      [7,15,13],
      [13,4,7],
      [14,0,6],
      [0,14,11],
      [3,8,15],
      [15,7,3],
      [13,14,12],
      [14,13,15],
      [11,14,15],
      [9,10,11],
      [15,8,11],
      [9,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.914,-0.931],[-1.853,3.647]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.96,0.508],[5.04,7.34,0.508],[8.24,10.53,0.508],[11.43,13.73,0.508]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-3.008,2.444],[-0.318,-0.187]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.95,0.72],[5.03,7.32,0.58],[8.22,10.51,0.58],[11.41,13.7,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12172201-amsterdam",
  name: "Pand 12172201 (Amsterdam)",
  description: "Pand 12172201 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
