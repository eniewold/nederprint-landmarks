// Valckenierstraat 25 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170306",
  origin: [122473.89,486144.41],
  groundHeight: 43.264,
  groundSamplePoints: [[-4.314,-2.113],[-3.382,1.151],[-3.705,2.15],[-5.121,0.366]],
  groundNapM: 0.274,
  parts: [
  {
    vertices: [
      [-4.951,4.361,-0.55],
      [0.584,6.16,-0.55],
      [4.164,-4.834,-0.55],
      [-0.422,-6.327,-0.55],
      [-3.649,3.591,-0.55],
      [-4.601,3.283,-0.55],
      [0.584,6.16,14.282],
      [-4.951,4.361,10.428],
      [-4.601,3.283,10.43],
      [-3.649,3.591,11.092],
      [-0.422,-6.327,11.113],
      [4.164,-4.834,14.306],
    ],
    faces: [
      [4,2,3],
      [4,5,0],
      [2,4,1],
      [4,0,1],
      [0,7,1],
      [6,1,7],
      [7,0,5],
      [5,8,7],
      [8,5,4],
      [4,9,8],
      [9,4,3],
      [3,10,9],
      [10,3,2],
      [2,11,10],
      [1,6,2],
      [11,2,6],
      [9,10,11],
      [7,8,9],
      [9,11,6],
      [6,7,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.646,3.588],[-0.418,-6.329]],
    margin: 0.44,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,2.67,0.606],[3.86,5.49,0.606],[6.5,8.13,0.606],[9.14,10.77,0.606]],
    depth: 0.41,
    arch: 0,
    crown: 11.41,
    sill: false,
    ledge: 3.19,
  },
  {
    line: [[-0.418,-6.329],[4.167,-4.837]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.75,0.523],[3.94,5.65,0.523],[6.66,8.37,0.523],[9.38,11.09,0.523]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "valckenierstraat-25-amsterdam",
  name: "Valckenierstraat 25 (Amsterdam)",
  description: "Valckenierstraat 25 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 4 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005250?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
