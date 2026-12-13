// Palmgracht 36 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176794",
  origin: [120719.62,488391.55],
  groundHeight: 43.283,
  groundSamplePoints: [[3.606,0.791],[3.33,2.048],[3.882,-0.466],[4.631,1.016]],
  groundNapM: 0.293,
  parts: [
  {
    vertices: [
      [2.84,-2.003,-0.55],
      [-1.743,-3.008,-0.55],
      [-2.849,2.021,-0.55],
      [1.735,3.028,-0.55],
      [-0.4,2.558,-0.55],
      [0.63,-2.487,-0.55],
      [1.735,3.028,6.865],
      [-0.4,2.558,11.204],
      [2.84,-2.003,6.675],
      [-2.849,2.021,6.535],
      [-1.743,-3.008,6.64],
      [0.63,-2.487,11.165],
    ],
    faces: [
      [4,3,0],
      [2,5,1],
      [5,2,4],
      [5,4,0],
      [4,7,6],
      [6,3,4],
      [3,6,8],
      [8,0,3],
      [2,9,4],
      [7,4,9],
      [9,2,1],
      [1,10,9],
      [8,5,0],
      [5,8,11],
      [10,1,5],
      [5,11,10],
      [6,7,8],
      [11,8,7],
      [9,11,7],
      [11,9,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.839,-2.013],[1.735,3.016]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.16,0.56],[5.24,7.09,0.56]],
    depth: 0.41,
    arch: 0.35,
    crown: 7.73,
    sill: true,
    ledge: 4.68,
  },
];

await canalBuilding(survey, facades, {
  slug: "palmgracht-36-amsterdam",
  name: "Palmgracht 36 (Amsterdam)",
  description: "Palmgracht 36 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004798?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
