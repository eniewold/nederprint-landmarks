// Begijnhof 28 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175602",
  origin: [121119.85,486963.6],
  groundHeight: 43.098,
  groundSamplePoints: [[4.679,-1.726],[4.143,-3.001],[5.215,-0.451],[5.647,-2.133]],
  groundNapM: 0.108,
  parts: [
  {
    vertices: [
      [2.36,-3.764,-0.55],
      [-5.081,-0.805,-0.55],
      [-4.024,1.687,-0.55],
      [-2.465,1.088,-0.55],
      [-1.454,3.725,-0.55],
      [4.504,1.337,-0.55],
      [-2.411,1.229,-0.55],
      [3.475,-1.112,-0.55],
      [-5.081,-0.805,7.497],
      [2.36,-3.764,7.375],
      [-1.454,3.725,7.802],
      [-2.411,1.229,11.161],
      [4.504,1.337,7.725],
      [-2.465,1.088,10.968],
      [-4.024,1.687,10.968],
      [3.475,-1.112,11.064],
    ],
    faces: [
      [3,1,2],
      [7,6,4],
      [4,5,7],
      [1,3,0],
      [6,7,3],
      [7,0,3],
      [9,1,0],
      [1,9,8],
      [10,4,6],
      [6,11,10],
      [4,10,12],
      [12,5,4],
      [2,14,13],
      [13,3,2],
      [13,6,3],
      [6,13,11],
      [8,2,1],
      [2,8,14],
      [5,12,7],
      [15,7,12],
      [7,15,9],
      [9,0,7],
      [10,11,15],
      [15,12,10],
      [13,15,11],
      [13,14,8],
      [15,13,9],
      [13,8,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.362,-3.753],[4.507,1.347]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.56,0.596],[3.75,5.21,0.596],[6.22,7.68,0.596]],
    depth: 0.41,
    arch: 0,
    crown: 8.32,
    sill: false,
    ledge: 3.08,
    top: {"center":2.77,"width":4.45,"peak":10.99,"eave":8.17,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "begijnhof-28-amsterdam",
  name: "Begijnhof 28 (Amsterdam)",
  description: "Begijnhof 28 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002499?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
