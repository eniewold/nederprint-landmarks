// Marnixstraat 102 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012185765",
  origin: [120392.92,487989.93],
  groundHeight: 44.602,
  groundSamplePoints: [[4.637,-1.843],[4.373,-2.512],[4.901,-1.174],[5.614,-2.228]],
  groundNapM: 1.612,
  parts: [
  {
    vertices: [
      [2.852,-2.685,-0.55],
      [-3.232,-0.424,-0.55],
      [-2.73,0.802,-0.55],
      [-3.92,1.261,-0.55],
      [-3.297,2.826,-0.55],
      [-3.26,2.772,-0.55],
      [-2.12,2.3,-0.55],
      [3.909,-0.008,-0.55],
      [-3.232,-0.424,3.034],
      [2.852,-2.685,3.714],
      [-2.73,0.802,2.977],
      [3.909,-0.008,3.586],
      [-2.12,2.3,2.907],
      [-3.92,1.261,2.842],
      [-3.26,2.772,2.775],
      [-3.297,2.826,2.768],
    ],
    faces: [
      [0,1,2],
      [5,3,4],
      [2,7,0],
      [3,5,2],
      [7,2,6],
      [6,2,5],
      [8,1,0],
      [0,9,8],
      [10,2,1],
      [1,8,10],
      [6,12,7],
      [11,7,12],
      [13,3,2],
      [2,10,13],
      [5,14,6],
      [12,6,14],
      [4,15,5],
      [14,5,15],
      [15,4,3],
      [3,13,15],
      [7,11,0],
      [9,0,11],
      [10,8,9],
      [15,13,14],
      [9,11,10],
      [10,14,13],
      [12,10,11],
      [14,10,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.853,-2.686],[3.909,-0.009]],
    margin: 0.43,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.91,0.72]],
    depth: 0.41,
    arch: 0,
    crown: 3.55,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixstraat-102-12185765-amsterdam",
  name: "Marnixstraat 102 (Amsterdam)",
  description: "Marnixstraat 102 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004272?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
