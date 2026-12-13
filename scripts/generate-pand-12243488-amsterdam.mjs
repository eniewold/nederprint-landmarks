// Pand 12243488 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012243488",
  origin: [120965.61,487648.43],
  groundHeight: 44.026,
  groundSamplePoints: [[-3.02,1.724],[-1.996,3.515],[-4.044,-0.066],[-3.931,2.246]],
  groundNapM: 1.036,
  parts: [
  {
    vertices: [
      [0.2,4.643,-0.55],
      [3.89,2.532,-0.55],
      [-0.205,-4.628,-0.55],
      [-3.895,-2.52,-0.55],
      [3.89,2.532,3.576],
      [0.2,4.643,3.483],
      [-0.205,-4.628,3.571],
      [-3.895,-2.52,3.479],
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
    line: [[0.2,4.635],[-3.896,-2.527]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.81,0.617]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[3.889,2.525],[0.2,4.635]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.82,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-3.896,-2.527],[-0.206,-4.636]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.82,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12243488-amsterdam",
  name: "Pand 12243488 (Amsterdam)",
  description: "Pand 12243488 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
