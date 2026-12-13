// Pand 12169531 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169531",
  origin: [120852.9,488432.04],
  groundHeight: 44.067,
  groundSamplePoints: [[1.799,1.934],[2.851,0.953],[0.747,2.914],[2.515,2.702]],
  groundNapM: 1.077,
  parts: [
  {
    vertices: [
      [-2.98,1.009,-0.55],
      [-1.225,2.911,-0.55],
      [2.984,-1.011,-0.55],
      [1.229,-2.913,-0.55],
      [-1.225,2.911,2.777],
      [-2.98,1.009,2.893],
      [2.984,-1.011,2.905],
      [1.229,-2.913,3.021],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [4,1,0],
      [0,5,4],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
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
    line: [[2.983,-1.015],[-1.226,2.907]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.15,0.614]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.981,1.005],[1.229,-2.917]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.23,0.614]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12169531-amsterdam",
  name: "Pand 12169531 (Amsterdam)",
  description: "Pand 12169531 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
