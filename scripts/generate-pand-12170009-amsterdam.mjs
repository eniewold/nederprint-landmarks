// Pand 12170009 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170009",
  origin: [120457.99,486908.93],
  groundHeight: 43.487,
  groundSamplePoints: [[-1.375,2.266],[0.818,3.456],[-3.567,1.076],[-1.876,3.189]],
  groundNapM: 0.497,
  parts: [
  {
    vertices: [
      [-5.115,-1.312,-0.55],
      [3.655,3.448,-0.55],
      [4.933,1.014,-0.55],
      [0.977,-1.134,-0.55],
      [0.838,-0.869,-0.55],
      [-3.96,-3.471,-0.55],
      [3.655,3.448,2.396],
      [-5.115,-1.312,2.394],
      [-3.96,-3.471,3.221],
      [0.838,-0.869,3.222],
      [0.977,-1.134,3.324],
      [4.933,1.014,3.324],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [4,5,0],
      [1,4,0],
      [0,7,1],
      [6,1,7],
      [7,0,5],
      [5,8,7],
      [8,5,4],
      [4,9,8],
      [9,4,3],
      [3,10,9],
      [10,3,2],
      [2,11,10],
      [1,6,2],
      [11,2,6],
      [9,10,11],
      [7,8,9],
      [11,6,9],
      [7,9,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.654,3.459],[-5.116,-1.3]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,1.89,0.587]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12170009-amsterdam",
  name: "Pand 12170009 (Amsterdam)",
  description: "Pand 12170009 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 4 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
