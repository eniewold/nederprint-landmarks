// Pand 12169327 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169327",
  origin: [120848.7,488435.95],
  groundHeight: 44.082,
  groundSamplePoints: [[1.798,1.938],[2.846,0.961],[0.749,2.914],[2.513,2.706]],
  groundNapM: 1.092,
  parts: [
  {
    vertices: [
      [-2.974,1.004,-0.55],
      [-1.219,2.906,-0.55],
      [2.975,-0.999,-0.55],
      [1.22,-2.901,-0.55],
      [-1.219,2.906,2.817],
      [-2.974,1.004,2.951],
      [2.975,-0.999,2.809],
      [1.22,-2.901,2.943],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [4,1,0],
      [0,5,4],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [2,6,3],
      [7,3,6],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.974,-1.003],[-1.219,2.903]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.16,0.612]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12169327-amsterdam",
  name: "Pand 12169327 (Amsterdam)",
  description: "Pand 12169327 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
