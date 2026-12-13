// Schippersstraat 14 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181925",
  origin: [122191.7,487393.41],
  groundHeight: 44.565,
  groundSamplePoints: [[8.082,-7.454],[8.847,-6.604],[7.317,-8.303],[8.863,-8.156]],
  groundNapM: 1.575,
  parts: [
  {
    vertices: [
      [-8.64,4.879,-0.55],
      [-5.532,8.236,-0.55],
      [8.61,-4.856,-0.55],
      [5.549,-8.254,-0.55],
      [-7.764,5.827,-0.55],
      [-4.82,7.577,-0.55],
      [-2.438,5.371,-0.55],
      [-5.552,2.022,-0.55],
      [-2.438,5.371,7.741],
      [-2.438,5.371,5.664],
      [-5.552,2.022,5.862],
      [-5.552,2.022,7.663],
      [5.549,-8.254,7.316],
      [-8.64,4.879,6.089],
      [-5.532,8.236,12.153],
      [-7.764,5.827,6.033],
      [-7.764,5.827,16.736],
      [-4.82,7.577,5.839],
      [-4.82,7.577,12.211],
      [8.61,-4.856,7.396],
    ],
    faces: [
      [4,1,5],
      [7,2,3],
      [7,0,4],
      [4,5,6],
      [2,7,6],
      [7,4,6],
      [8,9,10],
      [10,11,8],
      [10,7,3],
      [10,12,11],
      [12,10,3],
      [10,0,7],
      [0,10,13],
      [15,1,4],
      [15,16,14],
      [1,15,14],
      [18,15,17],
      [15,18,16],
      [1,14,17],
      [17,5,1],
      [18,17,14],
      [2,19,12],
      [12,3,2],
      [9,8,19],
      [2,6,9],
      [9,19,2],
      [15,4,0],
      [0,13,15],
      [5,17,9],
      [9,6,5],
      [14,16,18],
      [11,12,19],
      [19,8,11],
      [13,10,15],
      [17,15,9],
      [10,9,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.549,-8.25],[8.609,-4.851]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.92,0.72],[5.0,6.66,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 7.3,
    sill: true,
    ledge: 4.44,
  },
];

await canalBuilding(survey, facades, {
  slug: "schippersstraat-14-amsterdam",
  name: "Schippersstraat 14 (Amsterdam)",
  description: "Schippersstraat 14 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004491?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
