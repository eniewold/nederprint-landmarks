// Pand 12178020 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178020",
  origin: [121757.59,487579.64],
  groundHeight: 44.764,
  groundSamplePoints: [[2.67,-1.531],[3.296,-0.484],[2.044,-2.577],[3.571,-2.07]],
  groundNapM: 1.774,
  parts: [
  {
    vertices: [
      [-0.248,2.935,-0.55],
      [2.765,1.26,-0.55],
      [0.26,-2.927,-0.55],
      [-2.763,-1.232,-0.55],
      [2.765,1.26,10.705],
      [-0.248,2.935,10.578],
      [0.26,-2.927,10.463],
      [-2.763,-1.232,10.336],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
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
    line: [[0.259,-2.931],[2.764,1.256]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.79,0.53],[4.87,6.9,0.53],[7.8,9.82,0.53]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12178020-amsterdam",
  name: "Pand 12178020 (Amsterdam)",
  description: "Pand 12178020 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
