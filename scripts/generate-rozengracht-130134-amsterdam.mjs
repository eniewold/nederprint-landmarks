// Rozengracht 130–134 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174083",
  origin: [120380.41,487393.62],
  groundHeight: 43.633,
  groundSamplePoints: [[4.341,1.588],[2.892,5.54],[5.791,-2.365],[5.327,1.949]],
  groundNapM: 0.643,
  parts: [
  {
    vertices: [
      [-5.974,6.763,-0.55],
      [0.175,9.014,-0.55],
      [5.899,-6.591,-0.55],
      [5.657,-6.689,-0.55],
      [5.728,-6.885,-0.55],
      [-0.173,-9.051,-0.55],
      [0.175,9.014,6.337],
      [-5.974,6.763,6.321],
      [-0.173,-9.051,6.432],
      [5.899,-6.591,6.446],
      [5.657,-6.689,6.446],
      [5.728,-6.885,6.447],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [0,7,1],
      [6,1,7],
      [7,0,5],
      [5,8,7],
      [1,6,2],
      [9,2,6],
      [10,3,2],
      [2,9,10],
      [3,10,4],
      [11,4,10],
      [8,5,4],
      [4,11,8],
      [6,7,10],
      [10,9,6],
      [8,11,10],
      [8,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.973,-6.782],[0.175,9.028]],
    margin: 0.44,
    bays: 8,
    entrance: 0,
    storeys: [[0.53,2.88,0.529],[4.07,5.67,0.529]],
    depth: 0.41,
    arch: 0,
    crown: 6.31,
    sill: false,
    ledge: 3.4,
  },
  {
    line: [[0.175,9.028],[-5.975,6.775]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.87,0.668],[4.06,5.65,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "rozengracht-130134-amsterdam",
  name: "Rozengracht 130–134 (Amsterdam)",
  description: "Rozengracht 130–134 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 8 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004424?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
