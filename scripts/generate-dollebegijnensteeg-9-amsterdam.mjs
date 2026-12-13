// Dollebegijnensteeg 9 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178228",
  origin: [121655.39,487427.25],
  groundHeight: 43.455,
  groundSamplePoints: [[-1.36,-2.9],[-2.205,-2.472],[-0.515,-3.328],[-1.834,-3.837]],
  groundNapM: 0.465,
  parts: [
  {
    vertices: [
      [0.94,-2.546,-0.55],
      [-2.44,-0.836,-0.55],
      [-1.027,2.462,-0.55],
      [2.456,0.995,-0.55],
      [0.583,1.783,-0.55],
      [-0.392,-1.872,-0.55],
      [2.456,0.995,9.354],
      [0.583,1.783,11.834],
      [0.583,1.783,12.533],
      [-0.392,-1.872,12.554],
      [-0.392,-1.872,11.797],
      [0.115,0.028,12.18],
      [-2.44,-0.836,8.869],
      [0.94,-2.546,9.471],
      [-1.027,2.462,9.019],
    ],
    faces: [
      [5,3,0],
      [4,1,2],
      [3,5,4],
      [1,4,5],
      [7,8,6],
      [3,4,6],
      [7,6,4],
      [10,11,9],
      [8,7,11],
      [12,1,5],
      [10,9,12],
      [12,5,10],
      [3,6,0],
      [13,0,6],
      [12,2,1],
      [2,12,14],
      [13,5,0],
      [5,13,10],
      [2,14,4],
      [7,4,14],
      [8,11,6],
      [13,6,10],
      [11,10,6],
      [7,14,12],
      [12,9,11],
      [11,7,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.441,-0.84],[0.94,-2.551]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.68,0.72],[4.76,6.71,0.58],[7.61,9.56,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 10.2,
    sill: true,
    ledge: 4.2,
    top: {"center":1.89,"width":2.71,"peak":12.59,"eave":10.05,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "dollebegijnensteeg-9-amsterdam",
  name: "Dollebegijnensteeg 9 (Amsterdam)",
  description: "Dollebegijnensteeg 9 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003288?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
