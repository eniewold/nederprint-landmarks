// Begijnhof 42 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168197",
  origin: [121153.14,486919.64],
  groundHeight: 43.07,
  groundSamplePoints: [[-2.456,5.013],[-1.157,5.597],[-3.755,4.428],[-2.886,5.97]],
  groundNapM: 0.08,
  parts: [
  {
    vertices: [
      [4.398,-2.61,-0.55],
      [-0.563,-5.036,-0.55],
      [-4.502,2.603,-0.55],
      [0.694,4.94,-0.55],
      [4.355,-2.435,-0.55],
      [-1.64,3.89,-0.55],
      [2.038,-3.764,-0.55],
      [-0.563,-5.036,6.838],
      [2.038,-3.764,11.393],
      [0.694,4.94,7.636],
      [-1.64,3.89,11.849],
      [4.355,-2.435,7.019],
      [-4.502,2.603,6.917],
      [4.398,-2.61,7.07],
    ],
    faces: [
      [5,3,4],
      [4,0,6],
      [5,1,2],
      [6,5,4],
      [1,5,6],
      [7,1,6],
      [6,8,7],
      [5,10,9],
      [9,3,5],
      [3,9,11],
      [11,4,3],
      [7,2,1],
      [2,7,12],
      [4,11,0],
      [13,0,11],
      [2,12,5],
      [10,5,12],
      [13,6,0],
      [6,13,8],
      [8,12,7],
      [12,8,10],
      [9,10,11],
      [13,11,8],
      [10,8,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.696,4.95],[-4.5,2.613]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.6,0.61],[3.79,5.28,0.61],[6.29,7.79,0.61]],
    depth: 0.41,
    arch: 0,
    crown: 8.43,
    sill: false,
    ledge: 3.12,
    top: {"center":2.85,"width":4.62,"peak":11.35,"eave":8.28,"form":"tuit","depth":0.17},
  },
  {
    line: [[-0.56,-5.025],[4.401,-2.599]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.68,0.595],[4.87,7.27,0.595]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "begijnhof-42-amsterdam",
  name: "Begijnhof 42 (Amsterdam)",
  description: "Begijnhof 42 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002499?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
