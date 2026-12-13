// Pand 12174894 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174894",
  origin: [120411.64,487242.02],
  groundHeight: 43.77,
  groundSamplePoints: [[-1.133,2.798],[0.01,3.262],[-2.276,2.335],[-1.527,3.771]],
  groundNapM: 0.78,
  parts: [
  {
    vertices: [
      [2.917,-0.633,-0.55],
      [-1.654,-2.486,-0.55],
      [-2.911,0.607,-0.55],
      [1.662,2.462,-0.55],
      [2.917,-0.633,3.126],
      [-1.654,-2.486,3.147],
      [1.662,2.462,3.11],
      [-2.911,0.607,3.13],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [1,4,5],
      [3,6,0],
      [4,0,6],
      [7,2,1],
      [1,5,7],
      [2,7,6],
      [6,3,2],
      [5,4,6],
      [6,7,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.661,2.475],[-2.911,0.62]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.44,0.536]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.917,-0.619],[1.661,2.475]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.44,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.655,-2.474],[2.917,-0.619]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.45,0.536]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.911,0.62],[-1.655,-2.474]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.45,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12174894-amsterdam",
  name: "Pand 12174894 (Amsterdam)",
  description: "Pand 12174894 in Amsterdam. 4 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
