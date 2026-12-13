// Pand 12181720 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181720",
  origin: [122763.45,487582.17],
  groundHeight: 43.941,
  groundSamplePoints: [[2.354,-2.106],[1.04,-3.577],[3.667,-0.634],[3.137,-2.805]],
  groundNapM: 0.951,
  parts: [
  {
    vertices: [
      [-3.844,-1.825,-0.55],
      [-3.599,-1.556,-0.55],
      [-3.698,-1.432,-0.55],
      [1.282,4.148,-0.55],
      [3.975,1.745,-0.55],
      [-1.278,-4.139,-0.55],
      [-1.278,-4.139,2.818],
      [3.975,1.745,2.797],
      [1.282,4.148,2.813],
      [-3.698,-1.432,2.833],
      [-3.599,-1.556,2.833],
      [-3.844,-1.825,2.834],
    ],
    faces: [
      [1,2,3],
      [1,4,5],
      [5,0,1],
      [4,1,3],
      [4,7,5],
      [6,5,7],
      [8,3,2],
      [2,9,8],
      [9,2,1],
      [1,10,9],
      [6,0,5],
      [0,6,11],
      [3,8,7],
      [7,4,3],
      [10,1,0],
      [0,11,10],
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
    line: [[-1.28,-4.149],[3.973,1.736]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.12,0.598]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.281,4.139],[-3.959,-1.732]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.14,0.597]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[3.973,1.736],[1.281,4.139]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.12,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-3.959,-1.732],[-1.28,-4.149]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.14,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12181720-amsterdam",
  name: "Pand 12181720 (Amsterdam)",
  description: "Pand 12181720 in Amsterdam. 4 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
