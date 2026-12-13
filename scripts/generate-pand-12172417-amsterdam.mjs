// Pand 12172417 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172417",
  origin: [120769.38,487607.5],
  groundHeight: 43.818,
  groundSamplePoints: [[3.134,-1.786],[3.743,-0.717],[2.524,-2.855],[4.046,-2.306]],
  groundNapM: 0.828,
  parts: [
  {
    vertices: [
      [0.744,-3.247,-0.55],
      [-3.179,-1.008,-0.55],
      [-0.742,3.265,-0.55],
      [3.182,1.029,-0.55],
      [-2.261,-1.533,-0.55],
      [0.271,2.688,-0.55],
      [0.271,2.688,3.675],
      [-0.742,3.265,2.324],
      [3.182,1.029,3.695],
      [-3.179,-1.008,2.389],
      [-2.261,-1.533,3.615],
      [0.744,-3.247,3.636],
    ],
    faces: [
      [2,4,1],
      [4,2,5],
      [5,3,0],
      [4,5,0],
      [2,7,5],
      [6,5,7],
      [5,6,3],
      [8,3,6],
      [7,2,1],
      [1,9,7],
      [9,1,4],
      [4,10,9],
      [3,8,11],
      [11,0,3],
      [10,4,0],
      [0,11,10],
      [9,6,7],
      [6,9,10],
      [11,8,6],
      [6,10,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.742,-3.255],[3.18,1.021]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.97,0.535]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[3.18,1.021],[-0.743,3.258]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.76,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12172417-amsterdam",
  name: "Pand 12172417 (Amsterdam)",
  description: "Pand 12172417 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
