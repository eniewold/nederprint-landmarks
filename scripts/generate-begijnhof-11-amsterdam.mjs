// Begijnhof 11 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175635",
  origin: [121170.42,486999.91],
  groundHeight: 43.23,
  groundSamplePoints: [[-5.795,0.235],[-5.954,-1.089],[-5.636,1.56],[-6.838,0.361]],
  groundNapM: 0.24,
  parts: [
  {
    vertices: [
      [-4.776,-2.585,-0.55],
      [-4.159,2.653,-0.55],
      [-4.139,2.713,-0.55],
      [4.931,2.364,-0.55],
      [4.196,-2.567,-0.55],
      [4.524,-0.363,-0.55],
      [-4.478,-0.059,-0.55],
      [4.196,-2.567,8.575],
      [4.524,-0.363,11.971],
      [-4.139,2.713,8.297],
      [-4.159,2.653,8.384],
      [-4.478,-0.059,12.34],
      [4.931,2.364,7.986],
      [-4.776,-2.585,8.45],
    ],
    faces: [
      [6,4,0],
      [5,1,2],
      [2,3,5],
      [4,6,5],
      [1,5,6],
      [5,8,7],
      [7,4,5],
      [9,2,1],
      [1,10,9],
      [10,1,6],
      [6,11,10],
      [2,9,12],
      [12,3,2],
      [13,0,4],
      [4,7,13],
      [13,6,0],
      [6,13,11],
      [3,12,5],
      [8,5,12],
      [11,13,7],
      [7,8,11],
      [10,11,8],
      [12,9,10],
      [10,8,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.137,2.723],[-4.773,-2.574]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.85,0.578],[4.04,5.78,0.578],[6.79,8.54,0.578]],
    depth: 0.41,
    arch: 0,
    crown: 9.18,
    sill: false,
    ledge: 3.37,
    top: {"center":2.67,"width":4.26,"peak":12.21,"eave":9.03,"form":"tuit","depth":0.17},
  },
  {
    line: [[4.198,-2.557],[4.933,2.375]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.91,0.542],[4.1,5.9,0.542],[6.91,8.72,0.542]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "begijnhof-11-amsterdam",
  name: "Begijnhof 11 (Amsterdam)",
  description: "Begijnhof 11 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002499?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
