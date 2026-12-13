// Herenmarkt 4 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168420",
  origin: [121244.61,488149.5],
  groundHeight: 45.11,
  groundSamplePoints: [[6.783,-2.543],[6.293,-3.897],[7.272,-1.188],[7.77,-2.9]],
  groundNapM: 2.12,
  parts: [
  {
    vertices: [
      [-4.364,4.75,-0.55],
      [6.494,0.618,-0.55],
      [4.535,-4.8,-0.55],
      [-6.669,-0.513,-0.55],
      [-4.659,4.078,-0.55],
      [-2.303,3.966,-0.55],
      [5.301,-2.681,-0.55],
      [-5.733,1.626,-0.55],
      [5.301,-2.681,10.132],
      [6.494,0.618,9.648],
      [-4.364,4.75,6.355],
      [-4.659,4.078,6.368],
      [-2.526,3.284,9.816],
      [-2.526,3.284,6.498],
      [-4.659,4.078,9.834],
      [-5.733,1.626,10.204],
      [-6.669,-0.513,9.473],
      [-2.303,3.966,6.482],
      [-2.303,3.966,9.717],
      [4.535,-4.8,9.425],
    ],
    faces: [
      [4,0,5],
      [5,1,6],
      [5,3,7],
      [5,7,4],
      [2,5,6],
      [3,5,2],
      [1,9,6],
      [8,6,9],
      [10,0,4],
      [4,11,10],
      [11,14,13],
      [12,13,14],
      [16,7,3],
      [7,16,15],
      [11,4,7],
      [11,15,14],
      [15,11,7],
      [17,18,9],
      [1,5,17],
      [17,9,1],
      [19,3,2],
      [3,19,16],
      [6,8,19],
      [19,2,6],
      [18,17,13],
      [13,12,18],
      [0,10,5],
      [17,5,10],
      [16,19,15],
      [8,15,19],
      [11,13,10],
      [17,10,13],
      [12,14,15],
      [9,18,12],
      [15,8,12],
      [9,12,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.534,-4.793],[6.492,0.625]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.46,0.615],[4.54,6.34,0.58],[7.24,9.04,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 9.68,
    sill: true,
    ledge: 3.98,
  },
];

await canalBuilding(survey, facades, {
  slug: "herenmarkt-4-amsterdam",
  name: "Herenmarkt 4 (Amsterdam)",
  description: "Herenmarkt 4 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003534?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
