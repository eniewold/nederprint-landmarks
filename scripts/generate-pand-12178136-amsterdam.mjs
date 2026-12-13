// Pand 12178136 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178136",
  origin: [121767.97,486263.63],
  groundHeight: 43.983,
  groundSamplePoints: [[-1.102,3.566],[0.344,4.003],[-2.549,3.13],[-1.405,4.572]],
  groundNapM: 0.993,
  parts: [
  {
    vertices: [
      [-2.155,-3.16,-0.55],
      [-3.01,-0.468,-0.55],
      [2.959,0.654,-0.55],
      [3.593,-1.382,-0.55],
      [2.959,0.654,2.155],
      [-3.01,-0.468,1.323],
      [3.593,-1.382,2.943],
      [-2.155,-3.16,2.913],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [1,5,2],
      [4,2,5],
      [2,4,3],
      [6,3,4],
      [7,0,3],
      [3,6,7],
      [5,1,0],
      [0,7,5],
      [6,4,7],
      [5,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.155,-3.161],[3.593,-1.383]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.15,0.634]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12178136-amsterdam",
  name: "Pand 12178136 (Amsterdam)",
  description: "Pand 12178136 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
