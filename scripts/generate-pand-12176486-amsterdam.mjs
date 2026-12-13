// Pand 12176486 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176486",
  origin: [120853.7,487727.64],
  groundHeight: 43.652,
  groundSamplePoints: [[-2.963,1.651],[-3.678,0.394],[-2.248,2.907],[-3.876,2.17]],
  groundNapM: 0.662,
  parts: [
  {
    vertices: [
      [2.376,0.851,-0.55],
      [2.7,-0.347,-0.55],
      [2.0,-1.579,-0.55],
      [0.794,-1.916,-0.55],
      [-0.012,-3.348,-0.55],
      [-3.221,-1.523,-0.55],
      [-0.361,3.503,-0.55],
      [2.848,1.678,-0.55],
      [0.794,-1.916,4.45],
      [2.0,-1.579,4.421],
      [-3.221,-1.523,4.562],
      [-0.012,-3.348,4.456],
      [2.7,-0.347,4.415],
      [2.376,0.851,4.437],
      [-0.361,3.503,4.539],
      [2.848,1.678,4.433],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [0,6,7],
      [0,2,3],
      [6,3,5],
      [6,0,3],
      [9,3,2],
      [3,9,8],
      [11,5,4],
      [5,11,10],
      [3,8,4],
      [11,4,8],
      [0,13,12],
      [12,1,0],
      [1,12,2],
      [9,2,12],
      [14,6,5],
      [5,10,14],
      [6,14,15],
      [15,7,6],
      [7,15,0],
      [13,0,15],
      [9,12,13],
      [10,11,8],
      [15,14,13],
      [8,9,13],
      [10,8,14],
      [8,13,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.36,3.496],[-3.22,-1.53]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.86,0.617]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.849,1.671],[-0.36,3.496]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.78,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-3.22,-1.53],[-0.011,-3.355]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.8,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12176486-amsterdam",
  name: "Pand 12176486 (Amsterdam)",
  description: "Pand 12176486 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
