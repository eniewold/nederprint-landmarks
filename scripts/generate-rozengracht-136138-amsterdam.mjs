// Rozengracht 136–138 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174081",
  origin: [120386.38,487401.44],
  groundHeight: 43.632,
  groundSamplePoints: [[1.533,-4.201],[-0.823,-5.064],[3.889,-3.337],[1.894,-5.186]],
  groundNapM: 0.642,
  parts: [
  {
    vertices: [
      [-5.792,1.198,-0.55],
      [3.644,4.656,-0.55],
      [5.785,-1.216,-0.55],
      [-3.64,-4.671,-0.55],
      [3.644,4.656,6.353],
      [-5.792,1.198,6.314],
      [5.785,-1.216,6.452],
      [-3.64,-4.671,6.413],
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
    line: [[-3.644,-4.66],[5.781,-1.206]],
    margin: 0.44,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,2.91,0.589],[4.1,5.74,0.589]],
    depth: 0.41,
    arch: 0,
    crown: 6.38,
    sill: false,
    ledge: 3.43,
  },
  {
    line: [[3.641,4.666],[-5.795,1.208]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,2.87,0.59],[4.06,5.65,0.59]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "rozengracht-136138-amsterdam",
  name: "Rozengracht 136–138 (Amsterdam)",
  description: "Rozengracht 136–138 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 4 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004424?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
