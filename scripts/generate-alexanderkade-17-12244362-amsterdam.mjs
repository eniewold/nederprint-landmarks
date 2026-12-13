// Alexanderkade 17 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012244362",
  origin: [123255.83,486334.44],
  groundHeight: 44.002,
  groundSamplePoints: [[2.584,-2.983],[2.036,-3.458],[3.132,-2.508],[3.272,-3.776]],
  groundNapM: 1.012,
  parts: [
  {
    vertices: [
      [-2.804,1.018,-0.55],
      [-0.612,2.917,-0.55],
      [2.576,-0.764,-0.55],
      [2.356,-0.934,-0.55],
      [2.592,-1.187,-0.55],
      [0.6,-2.913,-0.55],
      [-0.612,2.917,2.529],
      [-2.804,1.018,2.527],
      [0.6,-2.913,2.38],
      [2.592,-1.187,2.382],
      [2.356,-0.934,2.392],
      [2.576,-0.764,2.392],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [0,7,1],
      [6,1,7],
      [8,5,4],
      [4,9,8],
      [3,10,9],
      [9,4,3],
      [10,3,2],
      [2,11,10],
      [1,6,11],
      [11,2,1],
      [8,0,5],
      [0,8,7],
      [11,6,10],
      [8,9,10],
      [7,10,6],
      [7,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.796,-1.013],[-0.608,2.917]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,1.73,0.565]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "alexanderkade-17-12244362-amsterdam",
  name: "Alexanderkade 17 (Amsterdam)",
  description: "Alexanderkade 17 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002683?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
