// Pand 12180774 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180774",
  origin: [123501.73,486786.14],
  groundHeight: 44.875,
  groundSamplePoints: [[2.001,2.027],[2.623,1.411],[1.38,2.642],[2.74,2.773]],
  groundNapM: 1.885,
  parts: [
  {
    vertices: [
      [1.246,-1.221,-0.55],
      [0.182,-2.296,-0.55],
      [-2.305,0.167,-0.55],
      [-0.964,1.522,-0.55],
      [-0.964,1.522,3.903],
      [-2.305,0.167,3.908],
      [0.182,-2.296,3.9],
      [1.246,-1.221,3.896],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [4,3,2],
      [2,5,4],
      [0,7,1],
      [6,1,7],
      [6,2,1],
      [2,6,5],
      [3,4,7],
      [7,0,3],
      [5,6,7],
      [7,4,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.246,-1.221],[-0.964,1.522]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.22,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.305,0.167],[0.182,-2.296]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.22,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12180774-amsterdam",
  name: "Pand 12180774 (Amsterdam)",
  description: "Pand 12180774 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
