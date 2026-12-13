// Herenmarkt 2 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168424",
  origin: [121249.43,488153.86],
  groundHeight: 45.251,
  groundSamplePoints: [[4.015,-1.546],[3.469,-2.894],[4.561,-0.199],[4.988,-1.941]],
  groundNapM: 2.261,
  parts: [
  {
    vertices: [
      [-1.574,3.739,-0.55],
      [3.857,1.65,-0.55],
      [1.674,-3.742,-0.55],
      [-3.917,-1.615,-0.55],
      [3.13,-0.146,-0.55],
      [2.903,2.017,-0.55],
      [2.903,2.017,15.018],
      [-1.574,3.739,15.385],
      [3.857,1.65,13.185],
      [-3.917,-1.615,15.362],
      [1.674,-3.742,14.905],
      [3.13,-0.146,14.928],
      [3.13,-0.146,13.251],
      [2.038,-0.269,14.999],
    ],
    faces: [
      [4,2,3],
      [4,0,5],
      [5,1,4],
      [0,4,3],
      [0,7,6],
      [6,5,0],
      [5,6,8],
      [8,1,5],
      [9,0,3],
      [0,9,7],
      [10,3,2],
      [3,10,9],
      [12,13,11],
      [1,8,4],
      [12,4,8],
      [12,11,10],
      [2,4,12],
      [12,10,2],
      [6,13,8],
      [12,8,13],
      [7,9,13],
      [13,6,7],
      [10,11,13],
      [10,13,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.672,-3.735],[3.856,1.656]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.66,0.619],[3.85,5.51,0.619],[6.52,8.17,0.619],[9.18,10.83,0.619],[11.84,13.5,0.619]],
    depth: 0.41,
    arch: 0,
    crown: 14.14,
    sill: false,
    ledge: 3.18,
  },
];

await canalBuilding(survey, facades, {
  slug: "herenmarkt-2-amsterdam",
  name: "Herenmarkt 2 (Amsterdam)",
  description: "Herenmarkt 2 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003534?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
