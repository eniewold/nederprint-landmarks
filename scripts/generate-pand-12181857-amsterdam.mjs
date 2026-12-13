// Pand 12181857 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181857",
  origin: [122243.57,486558.84],
  groundHeight: 43.781,
  groundSamplePoints: [[0.955,-3.16],[-0.208,-3.507],[2.119,-2.813],[1.255,-4.166]],
  groundNapM: 0.791,
  parts: [
  {
    vertices: [
      [2.898,-1.158,-0.55],
      [-1.756,-2.546,-0.55],
      [-2.887,1.187,-0.55],
      [1.766,2.575,-0.55],
      [-1.756,-2.546,2.567],
      [2.898,-1.158,2.542],
      [1.766,2.575,3.055],
      [-2.887,1.187,3.08],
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
    line: [[-1.758,-2.561],[2.896,-1.172]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,1.94,0.527]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.765,2.561],[-2.888,1.172]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.35,0.527]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.888,1.172],[-1.758,-2.561]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.0,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.896,-1.172],[1.765,2.561]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.98,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12181857-amsterdam",
  name: "Pand 12181857 (Amsterdam)",
  description: "Pand 12181857 in Amsterdam. 4 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
