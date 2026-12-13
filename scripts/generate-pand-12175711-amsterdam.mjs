// Pand 12175711 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175711",
  origin: [121108.49,488629.71],
  groundHeight: 44.355,
  groundSamplePoints: [[3.192,-0.283],[3.146,-0.799],[3.238,0.233],[4.238,-0.376]],
  groundNapM: 1.365,
  parts: [
  {
    vertices: [
      [-1.751,1.183,-0.55],
      [1.936,0.859,-0.55],
      [1.753,-1.205,-0.55],
      [-1.933,-0.88,-0.55],
      [1.936,0.859,2.474],
      [-1.751,1.183,2.543],
      [1.753,-1.205,2.522],
      [-1.933,-0.88,2.591],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.756,-1.195],[1.939,0.868]],
    margin: 0.38,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.82,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12175711-amsterdam",
  name: "Pand 12175711 (Amsterdam)",
  description: "Pand 12175711 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
