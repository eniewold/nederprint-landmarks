// Pand 12179089 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179089",
  origin: [121529.4,485792.9],
  groundHeight: 43.882,
  groundSamplePoints: [[-3.138,0.314],[-3.01,1.592],[-3.267,-0.965],[-4.183,0.419]],
  groundNapM: 0.892,
  parts: [
  {
    vertices: [
      [1.537,-2.737,-0.55],
      [-2.051,-2.375,-0.55],
      [-1.537,2.739,-0.55],
      [2.052,2.377,-0.55],
      [-2.051,-2.375,3.154],
      [1.537,-2.737,3.13],
      [2.052,2.377,3.06],
      [-1.537,2.739,3.085],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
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
    line: [[-1.538,2.736],[-2.052,-2.378]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.42,0.559]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.051,2.375],[-1.538,2.736]],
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
    line: [[-2.052,-2.378],[1.537,-2.739]],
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
  slug: "pand-12179089-amsterdam",
  name: "Pand 12179089 (Amsterdam)",
  description: "Pand 12179089 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
