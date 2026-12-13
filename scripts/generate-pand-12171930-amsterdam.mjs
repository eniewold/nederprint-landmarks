// Pand 12171930 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171930",
  origin: [121850.8,486074.22],
  groundHeight: 43.902,
  groundSamplePoints: [[0.623,-2.146],[1.579,-1.858],[-0.333,-2.434],[0.926,-3.152]],
  groundNapM: 0.912,
  parts: [
  {
    vertices: [
      [-2.174,0.209,-0.55],
      [1.593,1.488,-0.55],
      [2.145,-0.276,-0.55],
      [-1.678,-1.428,-0.55],
      [1.593,1.488,2.737],
      [-2.174,0.209,2.716],
      [2.145,-0.276,3.025],
      [-1.678,-1.428,2.981],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.678,-1.429],[2.146,-0.278]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.27,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.594,1.486],[-2.173,0.207]],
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
];

await canalBuilding(survey, facades, {
  slug: "pand-12171930-amsterdam",
  name: "Pand 12171930 (Amsterdam)",
  description: "Pand 12171930 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
