// Westerstraat 240 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172979",
  origin: [120470.87,487932.16],
  groundHeight: 43.342,
  groundSamplePoints: [[1.604,-5.762],[2.926,-5.372],[0.283,-6.152],[1.901,-6.769]],
  groundNapM: 0.352,
  parts: [
  {
    vertices: [
      [3.771,-3.342,-0.55],
      [-0.423,-4.247,-0.55],
      [-1.174,-4.688,-0.55],
      [-1.036,-5.133,-0.55],
      [-1.421,-5.246,-0.55],
      [-3.857,3.68,-0.55],
      [1.427,5.24,-0.55],
      [-0.817,4.577,-0.55],
      [1.495,-3.834,-0.55],
      [1.427,5.24,10.798],
      [-0.817,4.577,14.61],
      [-3.857,3.68,9.488],
      [-1.421,-5.246,9.539],
      [-1.036,-5.133,10.189],
      [-0.423,-4.247,11.516],
      [1.495,-3.834,14.684],
      [3.771,-3.342,10.898],
      [-1.174,-4.688,10.16],
    ],
    faces: [
      [8,6,0],
      [2,3,4],
      [1,5,7],
      [6,8,7],
      [5,2,4],
      [7,8,1],
      [5,1,2],
      [7,10,9],
      [9,6,7],
      [5,11,7],
      [10,7,11],
      [12,4,3],
      [3,13,12],
      [11,5,4],
      [4,12,11],
      [14,1,8],
      [8,15,14],
      [16,8,0],
      [8,16,15],
      [6,9,0],
      [16,0,9],
      [17,2,1],
      [1,14,17],
      [2,17,3],
      [13,3,17],
      [10,15,16],
      [16,9,10],
      [11,15,10],
      [17,11,12],
      [12,13,17],
      [15,11,14],
      [14,11,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.427,5.238],[-3.857,3.679]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.62,0.594],[3.81,5.39,0.594],[6.4,7.97,0.594],[8.98,10.56,0.594]],
    depth: 0.41,
    arch: 0,
    crown: 11.2,
    sill: false,
    ledge: 3.14,
    top: {"center":2.75,"width":4.43,"peak":14.36,"eave":11.05,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "westerstraat-240-amsterdam",
  name: "Westerstraat 240 (Amsterdam)",
  description: "Westerstraat 240 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004855?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
