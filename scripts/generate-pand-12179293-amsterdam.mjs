// Pand 12179293 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179293",
  origin: [121387.12,486180.13],
  groundHeight: 43.94,
  groundSamplePoints: [[-0.746,-3.238],[-1.961,-2.96],[0.47,-3.517],[-0.98,-4.262]],
  groundNapM: 0.95,
  parts: [
  {
    vertices: [
      [1.987,-2.467,-0.55],
      [-2.876,-1.354,-0.55],
      [-1.996,2.492,-0.55],
      [2.866,1.379,-0.55],
      [2.496,-0.241,-0.55],
      [-2.358,0.912,-0.55],
      [2.496,-0.241,6.975],
      [2.866,1.379,4.264],
      [-1.996,2.492,4.272],
      [-2.358,0.912,6.917],
      [-2.876,-1.354,3.586],
      [1.987,-2.467,3.702],
    ],
    faces: [
      [4,0,1],
      [3,5,2],
      [5,3,4],
      [5,4,1],
      [3,7,4],
      [6,4,7],
      [8,2,5],
      [5,9,8],
      [2,8,7],
      [7,3,2],
      [10,5,1],
      [5,10,9],
      [10,1,0],
      [0,11,10],
      [4,6,11],
      [11,0,4],
      [9,6,8],
      [7,8,6],
      [11,6,9],
      [9,10,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.876,-1.366],[1.987,-2.479]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.67,0.542]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.996,2.48],[-2.876,-1.366]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,4.16,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.867,1.367],[-1.996,2.48]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.47,0.542]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12179293-amsterdam",
  name: "Pand 12179293 (Amsterdam)",
  description: "Pand 12179293 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
