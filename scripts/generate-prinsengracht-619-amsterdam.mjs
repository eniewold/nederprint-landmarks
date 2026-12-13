// Prinsengracht 619 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168867",
  origin: [120668.88,486747.35],
  groundHeight: 43.044,
  groundSamplePoints: [[0.259,4.847],[1.441,4.788],[-0.923,4.906],[0.312,5.896]],
  groundNapM: 0.054,
  parts: [
  {
    vertices: [
      [-2.172,3.602,-0.55],
      [2.556,3.366,-0.55],
      [2.208,-3.625,-0.55],
      [-2.588,-3.386,-0.55],
      [2.556,3.366,4.254],
      [-2.172,3.602,4.133],
      [2.208,-3.625,4.322],
      [-2.588,-3.386,4.199],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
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
    line: [[2.556,3.381],[-2.172,3.617]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.48,0.512]],
    depth: 0.41,
    arch: 0,
    crown: 4.12,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.588,-3.371],[2.208,-3.61]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.54,0.521]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-619-amsterdam",
  name: "Prinsengracht 619 (Amsterdam)",
  description: "Prinsengracht 619 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004580?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
