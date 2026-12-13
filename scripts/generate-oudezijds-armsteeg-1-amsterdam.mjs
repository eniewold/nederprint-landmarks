// Oudezijds Armsteeg 1 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178068",
  origin: [121760.86,487657.94],
  groundHeight: 44.741,
  groundSamplePoints: [[-1.898,-3.263],[-3.2,-2.53],[-0.595,-3.995],[-2.412,-4.178]],
  groundNapM: 1.751,
  parts: [
  {
    vertices: [
      [-1.255,3.639,-0.55],
      [3.789,0.488,-0.55],
      [1.37,-3.549,-0.55],
      [-2.526,-1.358,-0.55],
      [-2.453,-1.228,-0.55],
      [-3.151,-0.835,-0.55],
      [-3.224,-0.966,-0.55],
      [-3.841,-0.619,-0.55],
      [-1.256,-2.072,-0.55],
      [1.23,2.086,-0.55],
      [-3.151,-0.835,8.41],
      [-2.453,-1.228,9.181],
      [-3.841,-0.619,7.736],
      [-3.224,-0.966,8.418],
      [-1.255,3.639,7.634],
      [3.789,0.488,7.668],
      [1.23,2.086,10.461],
      [-2.526,-1.358,9.189],
      [1.37,-3.549,7.799],
      [-1.256,-2.072,10.593],
    ],
    faces: [
      [8,3,4],
      [5,6,7],
      [4,0,9],
      [9,1,2],
      [9,8,4],
      [0,5,7],
      [8,9,2],
      [0,4,5],
      [10,5,4],
      [4,11,10],
      [12,7,6],
      [6,13,12],
      [5,10,6],
      [13,6,10],
      [14,0,7],
      [7,12,14],
      [9,16,15],
      [15,1,9],
      [11,4,3],
      [3,17,11],
      [1,15,2],
      [18,2,15],
      [18,8,2],
      [8,18,19],
      [17,3,8],
      [8,19,17],
      [0,14,9],
      [16,9,14],
      [15,16,18],
      [19,18,16],
      [17,19,11],
      [12,13,10],
      [16,14,11],
      [16,11,19],
      [12,10,14],
      [10,11,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.841,-0.621],[1.369,-3.551]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,4.41,0.631],[5.49,7.6,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 8.24,
    sill: true,
    ledge: 4.93,
    top: {"center":2.99,"width":4.9,"peak":10.63,"eave":8.09,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "oudezijds-armsteeg-1-amsterdam",
  name: "Oudezijds Armsteeg 1 (Amsterdam)",
  description: "Oudezijds Armsteeg 1 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004694?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
