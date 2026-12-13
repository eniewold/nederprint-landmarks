// Enge Kerksteeg 4 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178480",
  origin: [121661.48,487539.67],
  groundHeight: 44.548,
  groundSamplePoints: [[1.811,3.272],[0.804,3.867],[2.819,2.677],[2.345,4.176]],
  groundNapM: 1.558,
  parts: [
  {
    vertices: [
      [0.96,-3.215,-0.55],
      [-3.148,-1.025,-0.55],
      [-0.889,3.302,-0.55],
      [3.14,0.924,-0.55],
      [1.441,-2.302,-0.55],
      [-2.902,-0.553,-0.55],
      [1.386,1.959,-0.55],
      [1.386,1.959,13.287],
      [-0.889,3.302,9.732],
      [3.14,0.924,9.786],
      [-2.902,-0.553,8.479],
      [-2.902,-0.553,9.965],
      [-0.364,-1.25,8.61],
      [-0.364,-1.25,13.392],
      [0.295,-1.43,12.245],
      [0.295,-1.43,8.644],
      [1.441,-2.302,8.626],
      [1.441,-2.302,9.801],
      [-3.148,-1.025,8.392],
      [0.96,-3.215,8.456],
    ],
    faces: [
      [5,0,1],
      [6,5,2],
      [6,3,4],
      [0,5,4],
      [5,6,4],
      [2,8,6],
      [7,6,8],
      [6,7,9],
      [9,3,6],
      [10,2,5],
      [10,11,8],
      [2,10,8],
      [11,10,12],
      [12,13,11],
      [17,15,16],
      [15,17,14],
      [3,9,16],
      [16,4,3],
      [17,16,9],
      [18,5,1],
      [5,18,10],
      [18,1,0],
      [0,19,18],
      [14,12,15],
      [12,14,13],
      [4,16,19],
      [19,0,4],
      [11,7,8],
      [7,11,13],
      [9,7,14],
      [14,17,9],
      [13,14,7],
      [10,18,12],
      [16,15,19],
      [19,12,18],
      [12,19,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.14,0.92],[-0.89,3.299]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.88,0.72],[4.96,7.05,0.58],[7.95,10.04,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 10.68,
    sill: true,
    ledge: 4.4,
    top: {"center":2.34,"width":3.6,"peak":13.14,"eave":10.53,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "enge-kerksteeg-4-amsterdam",
  name: "Enge Kerksteeg 4 (Amsterdam)",
  description: "Enge Kerksteeg 4 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002837?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
