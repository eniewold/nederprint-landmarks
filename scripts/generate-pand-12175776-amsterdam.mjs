// Pand 12175776 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175776",
  origin: [121125.0,488579.5],
  groundHeight: 44.585,
  groundSamplePoints: [[-0.27,-3.186],[-0.936,-3.131],[0.397,-3.241],[-0.356,-4.233]],
  groundNapM: 1.595,
  parts: [
  {
    vertices: [
      [1.477,1.727,-0.55],
      [1.171,-1.959,-0.55],
      [-1.495,-1.739,-0.55],
      [-1.181,1.947,-0.55],
      [1.171,-1.959,2.778],
      [1.477,1.727,2.653],
      [-1.181,1.947,2.715],
      [-1.495,-1.739,2.841],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,1],
      [4,1,5],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [6,3,2],
      [2,7,6],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.492,-1.731],[1.174,-1.951]],
    margin: 0.41,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.11,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.174,-1.951],[1.479,1.736]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.01,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12175776-amsterdam",
  name: "Pand 12175776 (Amsterdam)",
  description: "Pand 12175776 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
