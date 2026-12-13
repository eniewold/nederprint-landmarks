// Pand 12176549 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176549",
  origin: [120911.34,487825.7],
  groundHeight: 43.801,
  groundSamplePoints: [[3.923,-2.245],[3.21,-3.517],[4.635,-0.972],[4.839,-2.758]],
  groundNapM: 0.811,
  parts: [
  {
    vertices: [
      [-0.569,-2.963,-0.55],
      [-4.176,-0.907,-0.55],
      [-1.379,4.068,-0.55],
      [2.493,1.903,-0.55],
      [-0.344,-3.102,-0.55],
      [2.493,1.903,3.499],
      [-1.379,4.068,3.417],
      [-4.176,-0.907,3.421],
      [-0.569,-2.963,3.498],
      [-0.344,-3.102,3.502],
    ],
    faces: [
      [0,1,2],
      [0,3,4],
      [3,0,2],
      [2,6,3],
      [5,3,6],
      [7,1,0],
      [0,8,7],
      [6,2,1],
      [1,7,6],
      [8,0,4],
      [4,9,8],
      [3,5,4],
      [9,4,5],
      [6,7,8],
      [9,5,8],
      [6,8,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.344,-3.102],[2.493,1.903]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.82,0.614]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12176549-amsterdam",
  name: "Pand 12176549 (Amsterdam)",
  description: "Pand 12176549 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
