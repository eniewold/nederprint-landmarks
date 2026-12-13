// Pand 12175532 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175532",
  origin: [121116.48,488638.55],
  groundHeight: 44.307,
  groundSamplePoints: [[3.185,-0.285],[3.225,0.169],[3.145,-0.739],[4.231,-0.377]],
  groundNapM: 1.317,
  parts: [
  {
    vertices: [
      [1.757,-1.084,-0.55],
      [-1.928,-0.756,-0.55],
      [-1.769,1.061,-0.55],
      [1.918,0.733,-0.55],
      [0.61,0.849,-0.55],
      [0.521,-0.974,-0.55],
      [1.918,0.733,2.183],
      [0.61,0.849,2.792],
      [-1.928,-0.756,2.383],
      [0.521,-0.974,2.848],
      [1.757,-1.084,2.272],
      [-1.769,1.061,2.34],
    ],
    faces: [
      [5,3,0],
      [4,5,1],
      [1,2,4],
      [3,5,4],
      [4,7,6],
      [6,3,4],
      [8,1,5],
      [5,9,8],
      [3,6,0],
      [10,0,6],
      [11,2,1],
      [1,8,11],
      [10,5,0],
      [5,10,9],
      [2,11,4],
      [7,4,11],
      [6,7,9],
      [9,10,6],
      [8,9,7],
      [7,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.92,0.742],[-1.766,1.07]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.77,0.72]],
    depth: 0.16,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12175532-amsterdam",
  name: "Pand 12175532 (Amsterdam)",
  description: "Pand 12175532 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
