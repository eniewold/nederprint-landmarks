// Pand 12168991 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168991",
  origin: [120427.58,487248.53],
  groundHeight: 43.841,
  groundSamplePoints: [[-1.139,2.784],[-2.28,2.319],[0.003,3.249],[-1.534,3.756]],
  groundNapM: 0.851,
  parts: [
  {
    vertices: [
      [-1.204,-2.299,-0.55],
      [-1.287,-2.095,-0.55],
      [-1.747,-2.273,-0.55],
      [-2.912,0.59,-0.55],
      [1.654,2.449,-0.55],
      [2.907,-0.626,-0.55],
      [2.907,-0.626,3.038],
      [1.654,2.449,3.046],
      [-2.912,0.59,3.079],
      [-1.747,-2.273,3.071],
      [-1.287,-2.095,3.068],
      [-1.204,-2.299,3.067],
    ],
    faces: [
      [1,2,3],
      [1,4,5],
      [5,0,1],
      [4,1,3],
      [4,7,6],
      [6,5,4],
      [9,3,2],
      [3,9,8],
      [10,2,1],
      [2,10,9],
      [6,0,5],
      [0,6,11],
      [3,8,7],
      [7,4,3],
      [11,1,0],
      [1,11,10],
      [8,9,10],
      [6,7,10],
      [10,11,6],
      [8,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.654,2.463],[-2.913,0.604]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.37,0.536]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.906,-0.612],[1.654,2.463]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.36,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.913,0.604],[-1.661,-2.471]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.39,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.661,-2.471],[2.906,-0.612]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.37,0.536]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12168991-amsterdam",
  name: "Pand 12168991 (Amsterdam)",
  description: "Pand 12168991 in Amsterdam. 4 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
