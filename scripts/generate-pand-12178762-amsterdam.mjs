// Pand 12178762 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178762",
  origin: [121638.33,486389.83],
  groundHeight: 43.86,
  groundSamplePoints: [[-1.028,3.43],[0.689,3.939],[-2.745,2.922],[-1.326,4.437]],
  groundNapM: 0.87,
  parts: [
  {
    vertices: [
      [4.069,-1.063,-0.55],
      [-2.702,-3.204,-0.55],
      [-4.077,1.119,-0.55],
      [2.791,3.153,-0.55],
      [-2.702,-3.204,2.895],
      [4.069,-1.063,2.925],
      [2.791,3.153,2.887],
      [-4.077,1.119,2.856],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.789,3.153],[-4.078,1.119]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.19,0.551]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.704,-3.204],[4.067,-1.063]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.22,0.547]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12178762-amsterdam",
  name: "Pand 12178762 (Amsterdam)",
  description: "Pand 12178762 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
