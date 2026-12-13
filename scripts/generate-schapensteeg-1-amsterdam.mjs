// Schapensteeg 1 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179887",
  origin: [121483.08,486600.09],
  groundHeight: 43.352,
  groundSamplePoints: [[-3.688,1.837],[-3.192,2.849],[-4.185,0.826],[-4.631,2.3]],
  groundNapM: 0.362,
  parts: [
  {
    vertices: [
      [-3.47,-0.776,-0.55],
      [-1.483,3.271,-0.55],
      [3.454,0.832,-0.55],
      [1.504,-3.267,-0.55],
      [-2.504,1.191,-0.55],
      [2.484,-1.208,-0.55],
      [-1.483,3.271,8.05],
      [-2.504,1.191,12.517],
      [3.454,0.832,8.245],
      [-3.47,-0.776,7.885],
      [1.504,-3.267,7.778],
      [2.484,-1.208,12.598],
    ],
    faces: [
      [4,1,2],
      [0,5,3],
      [5,0,4],
      [5,4,2],
      [6,1,4],
      [4,7,6],
      [1,6,2],
      [8,2,6],
      [9,4,0],
      [4,9,7],
      [10,0,3],
      [0,10,9],
      [5,11,10],
      [10,3,5],
      [2,8,5],
      [11,5,8],
      [10,11,7],
      [7,9,10],
      [6,7,11],
      [11,8,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.483,3.266],[-3.47,-0.781]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.19,0.72],[4.27,5.88,0.58],[6.78,8.4,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 9.04,
    sill: true,
    ledge: 3.71,
    top: {"center":2.25,"width":3.43,"peak":12.44,"eave":8.89,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "schapensteeg-1-amsterdam",
  name: "Schapensteeg 1 (Amsterdam)",
  description: "Schapensteeg 1 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004472?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
