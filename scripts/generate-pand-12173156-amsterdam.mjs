// Pand 12173156 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173156",
  origin: [120483.13,487988.84],
  groundHeight: 43.898,
  groundSamplePoints: [[0.474,-3.149],[-0.547,-3.302],[1.496,-2.996],[0.63,-4.188]],
  groundNapM: 0.908,
  parts: [
  {
    vertices: [
      [2.316,-1.508,-0.55],
      [-1.768,-2.12,-0.55],
      [-2.311,1.501,-0.55],
      [1.774,2.111,-0.55],
      [-1.768,-2.12,3.389],
      [2.316,-1.508,3.364],
      [1.774,2.111,3.482],
      [-2.311,1.501,3.508],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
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
    line: [[-1.768,-2.12],[2.317,-1.508]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.71,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.775,2.111],[-2.31,1.5]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.8,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.317,-1.508],[1.775,2.111]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.71,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12173156-amsterdam",
  name: "Pand 12173156 (Amsterdam)",
  description: "Pand 12173156 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
