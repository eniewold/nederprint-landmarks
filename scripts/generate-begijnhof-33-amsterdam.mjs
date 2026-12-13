// Begijnhof 33 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175499",
  origin: [121114.05,486923.45],
  groundHeight: 43.199,
  groundSamplePoints: [[6.269,2.691],[6.746,1.465],[5.793,3.917],[7.248,3.071]],
  groundNapM: 0.209,
  parts: [
  {
    vertices: [
      [5.961,-0.26,-0.55],
      [-4.31,-4.586,-0.55],
      [-5.256,-4.502,-0.55],
      [-4.85,0.955,-0.55],
      [4.055,4.643,-0.55],
      [4.989,2.241,-0.55],
      [-5.081,-2.155,-0.55],
      [-4.31,-4.586,9.488],
      [5.961,-0.26,9.495],
      [-5.081,-2.155,13.241],
      [-5.256,-4.502,10.145],
      [4.055,4.643,9.453],
      [-4.85,0.955,8.977],
      [4.989,2.241,13.46],
    ],
    faces: [
      [6,0,1],
      [1,2,6],
      [5,3,4],
      [3,0,6],
      [0,3,5],
      [7,1,0],
      [0,8,7],
      [10,6,2],
      [6,10,9],
      [3,12,4],
      [11,4,12],
      [7,2,1],
      [2,7,10],
      [4,11,5],
      [13,5,11],
      [12,3,6],
      [6,9,12],
      [5,13,8],
      [8,0,5],
      [11,12,9],
      [9,13,11],
      [7,9,10],
      [13,7,8],
      [9,7,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.964,-0.25],[4.058,4.654]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.21,0.571],[4.4,6.5,0.571],[7.51,9.62,0.571]],
    depth: 0.41,
    arch: 0,
    crown: 10.26,
    sill: false,
    ledge: 3.73,
    top: {"center":2.63,"width":4.18,"peak":13.41,"eave":10.11,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "begijnhof-33-amsterdam",
  name: "Begijnhof 33 (Amsterdam)",
  description: "Begijnhof 33 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002499?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
