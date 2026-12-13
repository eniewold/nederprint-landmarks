// Oosteinde 19 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182313",
  origin: [121932.61,485804.8],
  groundHeight: 44.808,
  groundSamplePoints: [[-8.202,-1.943],[-7.722,-3.949],[-8.683,0.063],[-9.223,-2.188]],
  groundNapM: 1.818,
  parts: [
  {
    vertices: [
      [-7.72,1.823,-0.55],
      [-7.517,1.885,-0.55],
      [-7.699,2.408,-0.55],
      [5.91,5.621,-0.55],
      [7.863,-2.383,-0.55],
      [-5.928,-5.651,-0.55],
      [-0.651,4.072,-0.55],
      [0.902,-4.032,-0.55],
      [5.91,5.621,12.237],
      [-0.651,4.072,14.275],
      [7.863,-2.383,12.179],
      [0.902,-4.032,14.146],
      [0.902,-4.032,14.342],
      [0.758,-1.983,14.252],
      [-5.928,-5.651,12.017],
      [-7.699,2.408,12.079],
      [-7.517,1.885,12.095],
      [-7.72,1.823,12.031],
    ],
    faces: [
      [5,0,1],
      [1,2,6],
      [6,3,4],
      [7,5,1],
      [7,6,4],
      [6,7,1],
      [6,9,8],
      [8,3,6],
      [3,8,10],
      [10,4,3],
      [11,12,13],
      [10,7,4],
      [11,10,12],
      [7,10,11],
      [14,5,7],
      [7,11,14],
      [2,15,6],
      [9,6,15],
      [15,2,1],
      [1,16,15],
      [0,17,1],
      [16,1,17],
      [14,0,5],
      [0,14,17],
      [8,9,13],
      [12,10,13],
      [8,13,10],
      [9,15,16],
      [11,13,14],
      [17,14,16],
      [9,16,13],
      [16,14,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-7.851,2.383],[-5.928,-5.64]],
    margin: 0.44,
    bays: 3,
    entrance: 0,
    storeys: [[0.53,3.26,0.617],[4.34,6.13,0.58],[7.03,8.81,0.58],[9.71,11.5,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 12.14,
    sill: true,
    ledge: 3.78,
  },
  {
    line: [[7.864,-2.371],[5.91,5.633]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.31,0.617],[4.39,6.22,0.58],[7.12,8.94,0.58],[9.84,11.67,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "oosteinde-19-amsterdam",
  name: "Oosteinde 19 (Amsterdam)",
  description: "Oosteinde 19 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004725?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
