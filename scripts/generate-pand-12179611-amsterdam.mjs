// Pand 12179611 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179611",
  origin: [121484.94,487961.88],
  groundHeight: 43.868,
  groundSamplePoints: [[2.796,-3.18],[0.793,-4.685],[4.798,-1.675],[3.427,-4.019]],
  groundNapM: 0.878,
  parts: [
  {
    vertices: [
      [5.878,1.037,-0.55],
      [5.949,0.873,-0.55],
      [-2.019,-5.117,-0.55],
      [-5.97,0.38,-0.55],
      [2.99,4.504,-0.55],
      [4.31,2.92,-0.55],
      [-3.65,-2.848,-0.55],
      [-3.65,-2.848,16.889],
      [-2.019,-5.117,12.112],
      [-5.97,0.38,12.133],
      [4.31,2.92,16.54],
      [4.31,2.92,15.404],
      [-0.638,-0.843,16.515],
      [2.99,4.504,12.965],
      [5.949,0.873,12.056],
      [5.878,1.037,12.353],
    ],
    faces: [
      [5,0,1],
      [5,2,6],
      [6,3,4],
      [2,5,1],
      [5,6,4],
      [8,6,2],
      [6,8,7],
      [9,3,6],
      [6,7,9],
      [11,12,10],
      [4,13,5],
      [11,5,13],
      [3,9,4],
      [13,4,9],
      [14,2,1],
      [2,14,8],
      [0,15,14],
      [14,1,0],
      [11,10,15],
      [0,5,15],
      [11,15,5],
      [12,11,13],
      [9,7,12],
      [12,13,9],
      [8,10,12],
      [12,7,8],
      [8,14,15],
      [10,8,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.02,-5.111],[5.989,0.909]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.05,0.691],[4.24,6.26,0.65],[7.27,9.28,0.65],[10.29,12.3,0.65]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[5.989,0.909],[2.989,4.51]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.23,0.506],[4.42,6.61,0.506],[7.62,9.81,0.506],[10.82,13.01,0.506]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12179611-amsterdam",
  name: "Pand 12179611 (Amsterdam)",
  description: "Pand 12179611 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
