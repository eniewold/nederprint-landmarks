// Pand 12178165 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178165",
  origin: [121796.38,486433.2],
  groundHeight: 43.549,
  groundSamplePoints: [[1.0,-3.333],[2.139,-2.991],[-0.14,-3.674],[1.301,-4.338]],
  groundNapM: 0.559,
  parts: [
  {
    vertices: [
      [2.891,-1.368,-0.55],
      [-1.666,-2.735,-0.55],
      [-2.907,1.34,-0.55],
      [1.664,2.723,-0.55],
      [-1.666,-2.735,3.283],
      [2.891,-1.368,3.261],
      [1.664,2.723,3.3],
      [-2.907,1.34,3.321],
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
    line: [[-1.667,-2.723],[2.891,-1.356]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.59,0.515]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.907,1.351],[-1.667,-2.723]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.61,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12178165-amsterdam",
  name: "Pand 12178165 (Amsterdam)",
  description: "Pand 12178165 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
