// Prinsengracht 159 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176553",
  origin: [120942.75,487928.13],
  groundHeight: 44.23,
  groundSamplePoints: [[-2.684,1.523],[-3.621,-0.139],[-1.747,3.186],[-3.599,2.039]],
  groundNapM: 1.24,
  parts: [
  {
    vertices: [
      [-2.854,-2.749,-0.55],
      [0.293,3.316,-0.55],
      [-0.03,3.495,-0.55],
      [0.365,4.198,-0.55],
      [3.372,2.455,-0.55],
      [-0.356,-4.157,-0.55],
      [1.182,-1.429,-0.55],
      [-2.64,-2.336,-0.55],
      [1.67,-0.563,-0.55],
      [0.365,4.198,8.763],
      [-0.03,3.495,9.997],
      [0.293,3.316,9.386],
      [0.293,3.316,10.003],
      [3.372,2.455,8.917],
      [-2.64,-2.336,9.817],
      [0.646,3.12,10.01],
      [1.182,-1.429,14.234],
      [1.67,-0.563,14.22],
      [-2.64,-2.336,10.108],
      [-2.854,-2.749,9.41],
      [-2.512,-2.443,10.071],
      [-0.356,-4.157,9.522],
    ],
    faces: [
      [7,5,0],
      [8,7,1],
      [1,2,3],
      [1,4,8],
      [5,7,6],
      [4,1,3],
      [6,7,8],
      [9,3,2],
      [2,10,9],
      [11,2,1],
      [11,12,10],
      [2,11,10],
      [3,9,4],
      [13,4,9],
      [11,1,7],
      [7,14,11],
      [12,11,15],
      [8,17,6],
      [16,6,17],
      [4,13,8],
      [17,8,13],
      [19,7,0],
      [14,19,18],
      [7,19,14],
      [18,20,14],
      [19,0,5],
      [5,21,19],
      [6,16,21],
      [21,5,6],
      [9,10,12],
      [17,13,15],
      [9,12,15],
      [9,15,13],
      [20,16,17],
      [14,15,11],
      [15,14,20],
      [15,20,17],
      [21,16,20],
      [20,18,19],
      [19,21,20],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.366,4.185],[-3.382,-2.464]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.42,0.582],[4.5,6.28,0.58],[7.18,8.95,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 9.59,
    sill: true,
    ledge: 3.94,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-159-amsterdam",
  name: "Prinsengracht 159 (Amsterdam)",
  description: "Prinsengracht 159 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004580?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
