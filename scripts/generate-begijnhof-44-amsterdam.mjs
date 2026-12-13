// Begijnhof 44 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175667",
  origin: [121161.7,486928.4],
  groundHeight: 43.262,
  groundSamplePoints: [[-4.157,1.044],[-4.106,2.068],[-4.208,0.02],[-5.205,1.096]],
  groundNapM: 0.272,
  parts: [
  {
    vertices: [
      [-2.914,-1.082,-0.55],
      [-2.709,3.013,-0.55],
      [2.958,2.571,-0.55],
      [2.75,-1.177,-0.55],
      [2.74,-2.733,-0.55],
      [-1.863,-3.16,-0.55],
      [2.804,-0.19,-0.55],
      [-2.85,0.187,-0.55],
      [2.74,-2.733,7.863],
      [2.75,-1.177,10.487],
      [-1.863,-3.16,6.872],
      [-2.85,0.187,12.456],
      [-2.914,-1.082,10.312],
      [-2.709,3.013,7.675],
      [2.958,2.571,7.483],
      [2.804,-0.19,12.156],
    ],
    faces: [
      [3,4,5],
      [3,7,6],
      [7,1,2],
      [0,3,5],
      [6,7,2],
      [7,3,0],
      [3,9,8],
      [8,4,3],
      [10,5,4],
      [4,8,10],
      [12,7,0],
      [7,12,11],
      [13,1,7],
      [7,11,13],
      [1,13,14],
      [14,2,1],
      [10,0,5],
      [0,10,12],
      [2,14,6],
      [15,6,14],
      [6,15,9],
      [9,3,6],
      [13,11,15],
      [15,14,13],
      [9,15,11],
      [9,12,10],
      [10,8,9],
      [12,9,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.706,3.024],[-2.911,-1.071]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.82,0.72],[4.01,5.74,0.65],[6.75,8.47,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 9.11,
    sill: false,
    ledge: 3.34,
    top: {"center":2.05,"width":3.02,"peak":12.36,"eave":8.96,"form":"tuit","depth":0.17},
  },
  {
    line: [[2.743,-2.722],[2.96,2.582]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.69,0.575],[3.88,5.48,0.575],[6.49,8.08,0.575]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "begijnhof-44-amsterdam",
  name: "Begijnhof 44 (Amsterdam)",
  description: "Begijnhof 44 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002499?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
