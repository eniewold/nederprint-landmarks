// Pand 12177144 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177144",
  origin: [120930.95,486429.75],
  groundHeight: 44.08,
  groundSamplePoints: [[2.177,2.208],[1.316,3.087],[3.038,1.329],[2.927,2.943]],
  groundNapM: 1.09,
  parts: [
  {
    vertices: [
      [-2.943,0.487,-0.55],
      [-0.51,3.007,-0.55],
      [2.934,-0.509,-0.55],
      [0.512,-3.04,-0.55],
      [-0.51,3.007,3.249],
      [-2.943,0.487,2.768],
      [2.934,-0.509,3.204],
      [0.512,-3.04,2.723],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [5,1,0],
      [1,5,4],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [2,6,7],
      [7,3,2],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.935,-0.495],[-0.51,3.022]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.5,0.535]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.942,0.501],[0.513,-3.026]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.13,0.537]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[0.513,-3.026],[2.935,-0.495]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.16,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12177144-amsterdam",
  name: "Pand 12177144 (Amsterdam)",
  description: "Pand 12177144 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
