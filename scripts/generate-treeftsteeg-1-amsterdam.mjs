// Treeftsteeg 1 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177183",
  origin: [120978.64,487181.07],
  groundHeight: 43.65,
  groundSamplePoints: [[0.499,4.016],[-0.523,4.155],[1.521,3.876],[0.641,5.056]],
  groundNapM: 0.66,
  parts: [
  {
    vertices: [
      [1.729,-2.914,-0.55],
      [-2.339,-2.433,-0.55],
      [-1.727,2.972,-0.55],
      [2.361,2.413,-0.55],
      [0.266,2.699,-0.55],
      [-0.161,-2.69,-0.55],
      [2.361,2.413,11.372],
      [0.266,2.699,14.147],
      [-2.339,-2.433,11.209],
      [-0.161,-2.69,14.208],
      [1.729,-2.914,11.709],
      [-1.727,2.972,11.398],
    ],
    faces: [
      [5,3,0],
      [4,1,2],
      [3,5,4],
      [1,4,5],
      [4,7,6],
      [6,3,4],
      [8,1,5],
      [5,9,8],
      [3,6,0],
      [10,0,6],
      [8,2,1],
      [2,8,11],
      [10,5,0],
      [5,10,9],
      [2,11,4],
      [7,4,11],
      [6,7,9],
      [9,10,6],
      [7,11,8],
      [8,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.36,2.399],[-1.728,2.957]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.83,0.72],[4.02,5.81,0.65],[6.82,8.62,0.65],[9.63,11.42,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 12.06,
    sill: false,
    ledge: 3.35,
    top: {"center":2.06,"width":3.05,"peak":14.45,"eave":11.91,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "treeftsteeg-1-amsterdam",
  name: "Treeftsteeg 1 (Amsterdam)",
  description: "Treeftsteeg 1 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005151?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
