// Jeroenensteeg 2 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179412",
  origin: [121415.6,487927.05],
  groundHeight: 43.558,
  groundSamplePoints: [[1.966,-3.799],[0.738,-4.266],[3.194,-3.332],[2.339,-4.78]],
  groundNapM: 0.568,
  parts: [
  {
    vertices: [
      [3.942,-1.608,-0.55],
      [-0.969,-3.476,-0.55],
      [-4.034,3.746,-0.55],
      [2.734,1.23,-0.55],
      [-2.468,3.163,-0.55],
      [1.797,-2.424,-0.55],
      [2.734,1.23,10.648],
      [-2.468,3.163,14.745],
      [-0.969,-3.476,11.009],
      [1.797,-2.424,15.618],
      [3.942,-1.608,12.224],
      [-4.034,3.746,13.153],
    ],
    faces: [
      [5,3,0],
      [4,5,1],
      [1,2,4],
      [5,4,3],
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
      [6,7,10],
      [9,10,7],
      [9,11,8],
      [11,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.97,-3.471],[3.942,-1.603]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.46,0.57],[4.54,6.47,0.57],[7.37,9.3,0.57],[10.2,12.13,0.57]],
    depth: 0.41,
    arch: 0.35,
    crown: 12.77,
    sill: true,
    ledge: 3.98,
    top: {"center":2.63,"width":4.18,"peak":15.27,"eave":12.62,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "jeroenensteeg-2-amsterdam",
  name: "Jeroenensteeg 2 (Amsterdam)",
  description: "Jeroenensteeg 2 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003474?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
