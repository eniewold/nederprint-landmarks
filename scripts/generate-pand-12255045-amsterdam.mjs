// Pand 12255045 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012255045",
  origin: [121044.32,488060.53],
  groundHeight: 42.979,
  groundSamplePoints: [[2.751,-1.598],[3.459,-0.394],[2.043,-2.801],[3.656,-2.13]],
  groundNapM: -0.011,
  parts: [
  {
    vertices: [
      [-0.199,3.325,-0.55],
      [3.004,1.506,-0.55],
      [0.17,-3.308,-0.55],
      [-2.995,-1.51,-0.55],
      [-2.51,-0.67,-0.55],
      [1.172,2.546,-0.55],
      [0.64,-2.51,-0.55],
      [1.172,2.546,5.74],
      [-0.199,3.325,4.791],
      [3.004,1.506,4.432],
      [-2.995,-1.51,4.207],
      [0.17,-3.308,4.093],
      [0.64,-2.51,4.439],
      [0.64,-2.51,4.822],
      [-0.324,-1.264,5.347],
      [-2.51,-0.67,4.788],
      [-2.51,-0.67,4.973],
      [-2.121,-0.792,5.028],
      [-0.63,-0.556,5.734],
    ],
    faces: [
      [5,4,0],
      [5,1,6],
      [4,2,3],
      [6,4,5],
      [2,4,6],
      [0,8,5],
      [7,5,8],
      [5,7,9],
      [9,1,5],
      [11,3,2],
      [3,11,10],
      [1,9,6],
      [12,6,9],
      [12,13,11],
      [2,6,11],
      [12,11,6],
      [12,14,13],
      [15,0,4],
      [0,15,8],
      [10,4,3],
      [15,10,16],
      [4,10,15],
      [16,17,15],
      [7,18,9],
      [12,9,14],
      [14,9,18],
      [7,8,18],
      [17,18,15],
      [8,15,18],
      [14,18,17],
      [11,13,14],
      [16,10,17],
      [11,14,10],
      [17,10,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.171,-3.32],[3.004,1.494]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.08,0.6]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.995,-1.523],[0.171,-3.32]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.85,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12255045-amsterdam",
  name: "Pand 12255045 (Amsterdam)",
  description: "Pand 12255045 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
