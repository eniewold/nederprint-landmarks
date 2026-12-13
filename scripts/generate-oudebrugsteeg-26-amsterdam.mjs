// Oudebrugsteeg 26 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172025",
  origin: [121553.2,487682.02],
  groundHeight: 44.656,
  groundSamplePoints: [[-3.687,-5.501],[-2.816,-6.022],[-4.558,-4.98],[-4.226,-6.402]],
  groundNapM: 1.666,
  parts: [
  {
    vertices: [
      [1.348,5.458,-0.55],
      [4.645,3.107,-0.55],
      [-1.251,-5.4,-0.55],
      [-4.395,-3.425,-0.55],
      [-4.444,-3.501,-0.55],
      [-4.735,-3.316,-0.55],
      [-2.984,-4.311,-0.55],
      [3.34,4.038,-0.55],
      [-4.395,-3.425,8.024],
      [-2.984,-4.311,10.551],
      [1.348,5.458,7.013],
      [-4.735,-3.316,7.51],
      [-1.251,-5.4,7.779],
      [4.645,3.107,8.55],
      [3.34,4.038,10.732],
      [-4.444,-3.501,8.034],
    ],
    faces: [
      [3,4,5],
      [6,0,7],
      [7,1,2],
      [0,3,5],
      [7,2,6],
      [0,6,3],
      [8,3,6],
      [6,9,8],
      [10,0,5],
      [5,11,10],
      [12,6,2],
      [6,12,9],
      [7,14,13],
      [13,1,7],
      [11,5,4],
      [4,15,11],
      [3,8,4],
      [15,4,8],
      [1,13,12],
      [12,2,1],
      [0,10,7],
      [14,7,10],
      [14,9,13],
      [12,13,9],
      [14,10,11],
      [11,15,8],
      [8,9,14],
      [14,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.736,-3.301],[-1.252,-5.384]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.57,0.72],[5.65,7.9,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 8.54,
    sill: true,
    ledge: 5.09,
    top: {"center":2.03,"width":2.98,"peak":10.93,"eave":8.39,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "oudebrugsteeg-26-amsterdam",
  name: "Oudebrugsteeg 26 (Amsterdam)",
  description: "Oudebrugsteeg 26 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004769?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
