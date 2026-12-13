// Begijnhof 39 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175503",
  origin: [121137.67,486912.42],
  groundHeight: 44.108,
  groundSamplePoints: [[2.327,-5.121],[1.08,-5.639],[3.574,-4.604],[2.729,-6.091]],
  groundNapM: 1.118,
  parts: [
  {
    vertices: [
      [4.3,-2.849,-0.55],
      [-0.688,-4.92,-0.55],
      [-4.313,2.737,-0.55],
      [0.585,4.979,-0.55],
      [4.3,-2.741,-0.55],
      [-1.956,3.816,-0.55],
      [1.777,-3.897,-0.55],
      [4.3,-2.741,7.179],
      [0.585,4.979,7.267],
      [-4.313,2.737,7.35],
      [-0.688,-4.92,7.116],
      [-1.956,3.816,11.585],
      [4.3,-2.849,7.251],
      [1.777,-3.897,11.469],
    ],
    faces: [
      [1,2,5],
      [6,3,4],
      [4,0,6],
      [6,1,5],
      [3,6,5],
      [3,8,7],
      [7,4,3],
      [10,2,1],
      [2,10,9],
      [2,9,5],
      [11,5,9],
      [5,11,8],
      [8,3,5],
      [4,7,0],
      [12,0,7],
      [10,1,6],
      [6,13,10],
      [12,6,0],
      [6,12,13],
      [9,13,11],
      [13,9,10],
      [8,11,7],
      [12,7,13],
      [11,13,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.587,4.989],[-4.31,2.748]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.51,0.583],[3.7,5.1,0.583],[6.11,7.52,0.583]],
    depth: 0.41,
    arch: 0,
    crown: 8.16,
    sill: false,
    ledge: 3.03,
    top: {"center":2.69,"width":4.31,"peak":11.44,"eave":8.01,"form":"tuit","depth":0.17},
  },
  {
    line: [[-0.685,-4.91],[4.303,-2.839]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.45,0.584],[3.64,4.99,0.584],[6.0,7.35,0.584]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "begijnhof-39-amsterdam",
  name: "Begijnhof 39 (Amsterdam)",
  description: "Begijnhof 39 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002499?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
