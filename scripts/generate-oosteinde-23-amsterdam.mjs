// Oosteinde 23 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182311",
  origin: [121935.86,485791.21],
  groundHeight: 44.837,
  groundSamplePoints: [[-8.193,-1.99],[-8.667,0.01],[-7.719,-3.989],[-9.215,-2.232]],
  groundNapM: 1.847,
  parts: [
  {
    vertices: [
      [-7.829,2.31,-0.55],
      [5.985,5.59,-0.55],
      [7.886,-2.197,-0.55],
      [-5.931,-5.689,-0.55],
      [1.045,-3.925,-0.55],
      [-0.862,3.964,-0.55],
      [-0.862,3.964,14.183],
      [-7.829,2.31,11.942],
      [5.985,5.59,12.15],
      [7.886,-2.197,12.111],
      [-5.931,-5.689,11.896],
      [1.045,-3.925,14.149],
    ],
    faces: [
      [4,3,0],
      [5,1,2],
      [5,4,0],
      [4,5,2],
      [0,7,5],
      [6,5,7],
      [5,6,8],
      [8,1,5],
      [1,8,9],
      [9,2,1],
      [10,0,3],
      [0,10,7],
      [10,3,4],
      [4,11,10],
      [9,4,2],
      [4,9,11],
      [6,7,11],
      [10,11,7],
      [8,6,9],
      [11,9,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-7.828,2.321],[-5.931,-5.677]],
    margin: 0.44,
    bays: 3,
    entrance: 0,
    storeys: [[0.53,4.37,0.616],[5.45,7.97,0.58],[8.87,11.39,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 12.03,
    sill: true,
    ledge: 4.89,
  },
  {
    line: [[7.886,-2.185],[5.985,5.601]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.29,0.605],[4.37,6.17,0.58],[7.07,8.88,0.58],[9.78,11.59,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "oosteinde-23-amsterdam",
  name: "Oosteinde 23 (Amsterdam)",
  description: "Oosteinde 23 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004725?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
