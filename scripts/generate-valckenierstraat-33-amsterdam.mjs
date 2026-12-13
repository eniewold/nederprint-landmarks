// Valckenierstraat 33 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181173",
  origin: [122475.18,486156.39],
  groundHeight: 43.44,
  groundSamplePoints: [[3.504,-0.745],[3.83,-1.743],[3.267,-0.822],[3.592,-1.821]],
  groundNapM: 0.45,
  parts: [
  {
    vertices: [
      [-0.706,-5.82,-0.55],
      [-4.062,4.491,-0.55],
      [0.525,5.984,-0.55],
      [3.531,-3.256,-0.55],
      [4.482,-2.947,-0.55],
      [4.833,-4.021,-0.55],
      [4.482,-2.947,10.896],
      [3.531,-3.256,11.548],
      [4.833,-4.021,10.895],
      [-4.062,4.491,14.705],
      [-0.706,-5.82,14.69],
      [0.525,5.984,11.561],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [3,7,6],
      [6,4,3],
      [4,6,8],
      [8,5,4],
      [10,1,0],
      [1,10,9],
      [1,9,11],
      [11,2,1],
      [2,11,7],
      [7,3,2],
      [8,0,5],
      [0,8,10],
      [11,9,7],
      [8,6,7],
      [10,7,9],
      [10,8,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.535,-3.259],[0.528,5.981]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.78,0.681],[3.97,5.71,0.65],[6.72,8.46,0.65],[9.47,11.21,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 11.85,
    sill: false,
    ledge: 3.3,
  },
];

await canalBuilding(survey, facades, {
  slug: "valckenierstraat-33-amsterdam",
  name: "Valckenierstraat 33 (Amsterdam)",
  description: "Valckenierstraat 33 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005250?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
