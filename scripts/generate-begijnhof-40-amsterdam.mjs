// Begijnhof 40 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175504",
  origin: [121142.79,486914.83],
  groundHeight: 43.228,
  groundSamplePoints: [[-2.433,5.076],[-1.093,5.716],[-3.774,4.437],[-2.885,6.024]],
  groundNapM: 0.238,
  parts: [
  {
    vertices: [
      [4.537,-2.582,-0.55],
      [-0.82,-5.151,-0.55],
      [-4.535,2.569,-0.55],
      [0.826,5.127,-0.55],
      [-1.611,3.964,-0.55],
      [2.106,-3.748,-0.55],
      [0.826,5.127,11.199],
      [-1.611,3.964,15.347],
      [-4.535,2.569,10.576],
      [-0.82,-5.151,10.569],
      [4.537,-2.582,11.204],
      [2.106,-3.748,15.346],
    ],
    faces: [
      [1,2,4],
      [5,3,0],
      [4,5,1],
      [3,5,4],
      [4,7,6],
      [6,3,4],
      [9,2,1],
      [2,9,8],
      [2,8,4],
      [7,4,8],
      [3,6,0],
      [10,0,6],
      [9,1,5],
      [5,11,9],
      [10,5,0],
      [5,10,11],
      [8,11,7],
      [11,8,9],
      [6,7,10],
      [11,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.829,5.137],[-4.533,2.579]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.8,0.629],[3.99,5.76,0.629],[6.77,8.53,0.629],[9.54,11.3,0.629]],
    depth: 0.41,
    arch: 0,
    crown: 11.94,
    sill: false,
    ledge: 3.32,
    top: {"center":2.97,"width":4.86,"peak":14.96,"eave":11.79,"form":"tuit","depth":0.17},
  },
  {
    line: [[-0.817,-5.14],[4.54,-2.572]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.8,0.629],[3.99,5.76,0.629],[6.77,8.53,0.629],[9.54,11.3,0.629]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "begijnhof-40-amsterdam",
  name: "Begijnhof 40 (Amsterdam)",
  description: "Begijnhof 40 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002499?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
