// Pand 12172358 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172358",
  origin: [120772.91,487586.01],
  groundHeight: 43.94,
  groundSamplePoints: [[-2.632,1.499],[-1.884,2.81],[-3.38,0.188],[-3.544,2.019]],
  groundNapM: 0.95,
  parts: [
  {
    vertices: [
      [-2.953,-1.784,-0.55],
      [0.037,3.46,-0.55],
      [2.192,2.232,-0.55],
      [1.552,1.113,-0.55],
      [2.691,0.465,-0.55],
      [0.976,-2.541,-0.55],
      [-0.161,-1.893,-0.55],
      [-0.8,-3.012,-0.55],
      [-0.161,-1.893,3.035],
      [1.552,1.113,3.011],
      [2.192,2.232,3.002],
      [2.691,0.465,2.987],
      [0.037,3.46,3.048],
      [-2.953,-1.784,3.089],
      [-0.8,-3.012,3.044],
      [0.976,-2.541,3.011],
    ],
    faces: [
      [3,1,2],
      [6,4,5],
      [6,7,0],
      [1,3,0],
      [4,6,3],
      [6,0,3],
      [2,10,3],
      [9,3,10],
      [3,9,11],
      [11,4,3],
      [12,1,0],
      [0,13,12],
      [1,12,10],
      [10,2,1],
      [14,0,7],
      [0,14,13],
      [15,6,5],
      [6,15,8],
      [4,11,5],
      [15,5,11],
      [6,8,7],
      [14,7,8],
      [12,13,9],
      [9,10,12],
      [15,11,8],
      [14,8,13],
      [9,8,11],
      [8,9,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.036,3.452],[-2.955,-1.792]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.37,0.635]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[0.974,-2.55],[2.689,0.456]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.32,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12172358-amsterdam",
  name: "Pand 12172358 (Amsterdam)",
  description: "Pand 12172358 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
