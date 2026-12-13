// Pand 12180178 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180178",
  origin: [121347.48,486189.31],
  groundHeight: 43.971,
  groundSamplePoints: [[-0.68,-2.962],[0.342,-3.196],[-1.702,-2.728],[-0.915,-3.986]],
  groundNapM: 0.981,
  parts: [
  {
    vertices: [
      [-1.669,2.128,-0.55],
      [2.419,1.192,-0.55],
      [1.665,-2.101,-0.55],
      [-2.424,-1.166,-0.55],
      [2.419,1.192,3.309],
      [-1.669,2.128,3.368],
      [1.665,-2.101,3.319],
      [-2.424,-1.166,3.378],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.423,-1.178],[1.665,-2.114]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.65,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.42,1.18],[-1.668,2.116]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.64,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12180178-amsterdam",
  name: "Pand 12180178 (Amsterdam)",
  description: "Pand 12180178 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
