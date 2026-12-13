// Spinhuissteeg 10 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177874",
  origin: [121629.84,487040.94],
  groundHeight: 43.641,
  groundSamplePoints: [[2.052,5.353],[3.24,4.865],[0.865,5.84],[2.451,6.324]],
  groundNapM: 0.651,
  parts: [
  {
    vertices: [
      [0.556,-5.091,-0.55],
      [-3.748,-3.403,-0.55],
      [-0.834,5.079,-0.55],
      [3.914,3.13,-0.55],
      [0.705,-4.727,-0.55],
      [-2.399,-3.932,-0.55],
      [0.705,-4.727,13.577],
      [0.705,-4.727,11.149],
      [3.914,3.13,13.54],
      [-2.318,-3.603,13.606],
      [-2.318,-3.603,11.052],
      [-3.748,-3.403,13.619],
      [-2.399,-3.932,11.044],
      [-2.399,-3.932,13.607],
      [-0.834,5.079,13.584],
      [0.556,-5.091,11.138],
    ],
    faces: [
      [5,4,0],
      [5,1,2],
      [5,3,4],
      [3,5,2],
      [3,8,7],
      [7,4,3],
      [6,7,8],
      [9,10,7],
      [7,6,9],
      [12,1,5],
      [12,13,11],
      [1,12,11],
      [10,9,13],
      [13,12,10],
      [2,14,8],
      [8,3,2],
      [14,2,1],
      [1,11,14],
      [4,7,15],
      [15,0,4],
      [12,5,0],
      [0,15,12],
      [6,8,9],
      [11,13,9],
      [14,9,8],
      [14,11,9],
      [7,10,12],
      [12,15,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.914,3.129],[-0.835,5.079]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.69,0.558],[4.77,6.87,0.558],[7.77,9.87,0.558],[10.77,12.87,0.558]],
    depth: 0.41,
    arch: 0.35,
    crown: 13.51,
    sill: true,
    ledge: 4.21,
  },
];

await canalBuilding(survey, facades, {
  slug: "spinhuissteeg-10-amsterdam",
  name: "Spinhuissteeg 10 (Amsterdam)",
  description: "Spinhuissteeg 10 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004997?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
