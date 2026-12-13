// Nieuwe Kerkstraat 159 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012247057",
  origin: [122449.89,486451.78],
  groundHeight: 43.723,
  groundSamplePoints: [[2.266,3.878],[4.224,2.735],[0.308,5.022],[2.795,4.785]],
  groundNapM: 0.733,
  parts: [
  {
    vertices: [
      [2.34,-4.977,-0.55],
      [-5.49,-0.404,-0.55],
      [-2.331,5.014,-0.55],
      [5.501,0.442,-0.55],
      [3.974,-2.177,-0.55],
      [-3.84,2.426,-0.55],
      [3.974,-2.177,9.191],
      [5.501,0.442,4.966],
      [-3.84,2.426,9.213],
      [-5.49,-0.404,4.58],
      [-2.331,5.014,5.037],
      [2.34,-4.977,4.605],
    ],
    faces: [
      [4,0,1],
      [3,5,2],
      [5,3,4],
      [5,4,1],
      [3,7,4],
      [6,4,7],
      [9,5,1],
      [5,9,8],
      [10,2,5],
      [5,8,10],
      [2,10,7],
      [7,3,2],
      [9,1,0],
      [0,11,9],
      [4,6,11],
      [11,0,4],
      [8,6,10],
      [7,10,6],
      [11,6,8],
      [8,9,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.339,-4.991],[5.501,0.426]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.56,0.651],[3.75,5.03,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 5.67,
    sill: false,
    ledge: 3.08,
    top: {"center":3.14,"width":5.19,"peak":8.96,"eave":5.52,"form":"tuit","depth":0.17},
  },
  {
    line: [[5.501,0.426],[-2.331,4.999]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.57,0.656],[3.76,5.06,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-kerkstraat-159-amsterdam",
  name: "Nieuwe Kerkstraat 159 (Amsterdam)",
  description: "Nieuwe Kerkstraat 159 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003911?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
