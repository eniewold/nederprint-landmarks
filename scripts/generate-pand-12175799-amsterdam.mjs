// Pand 12175799 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175799",
  origin: [121165.15,486115.61],
  groundHeight: 44.178,
  groundSamplePoints: [[0.663,2.883],[-0.53,3.155],[1.857,2.61],[0.897,3.906]],
  groundNapM: 1.188,
  parts: [
  {
    vertices: [
      [2.035,-2.1,-0.55],
      [-2.742,-1.003,-0.55],
      [-2.024,2.126,-0.55],
      [2.75,1.035,-0.55],
      [-2.742,-1.003,3.596],
      [2.035,-2.1,3.585],
      [2.75,1.035,2.672],
      [-2.024,2.126,2.685],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.75,1.021],[-2.025,2.112]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.15,0.532]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.034,-2.113],[2.75,1.021]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.22,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.025,2.112],[-2.743,-1.016]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.23,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12175799-amsterdam",
  name: "Pand 12175799 (Amsterdam)",
  description: "Pand 12175799 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
