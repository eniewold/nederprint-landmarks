// Pand 12175986 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175986",
  origin: [121126.39,486239.73],
  groundHeight: 44.086,
  groundSamplePoints: [[-0.773,-3.47],[-0.102,-3.619],[-1.444,-3.32],[-1.001,-4.495]],
  groundNapM: 1.096,
  parts: [
  {
    vertices: [
      [-1.821,-1.84,-0.55],
      [-0.863,2.468,-0.55],
      [1.821,1.872,-0.55],
      [0.863,-2.438,-0.55],
      [-0.863,2.468,4.064],
      [-1.821,-1.84,4.041],
      [1.821,1.872,4.129],
      [0.863,-2.438,4.106],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [5,1,0],
      [1,5,4],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [2,6,7],
      [7,3,2],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.821,-1.853],[0.863,-2.451]],
    margin: 0.42,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.38,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[0.863,-2.451],[1.821,1.859]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.42,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12175986-amsterdam",
  name: "Pand 12175986 (Amsterdam)",
  description: "Pand 12175986 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
