// Pand 12170134 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170134",
  origin: [120465.0,487034.56],
  groundHeight: 43.623,
  groundSamplePoints: [[-1.175,2.595],[-0.126,3.098],[-2.224,2.092],[-1.629,3.542]],
  groundNapM: 0.633,
  parts: [
  {
    vertices: [
      [-2.69,0.359,-0.55],
      [1.507,2.37,-0.55],
      [2.688,-0.378,-0.55],
      [-1.509,-2.389,-0.55],
      [1.809,-0.799,-0.55],
      [-1.607,-2.162,-0.55],
      [1.507,2.37,5.596],
      [-2.69,0.359,5.6],
      [-1.607,-2.162,11.245],
      [-1.607,-2.162,5.856],
      [-1.509,-2.389,11.565],
      [2.688,-0.378,5.876],
      [1.809,-0.799,5.876],
      [1.809,-0.799,11.356],
      [1.672,-0.434,10.85],
      [1.672,-0.434,5.84],
    ],
    faces: [
      [4,1,2],
      [4,3,5],
      [1,4,0],
      [0,4,5],
      [0,7,6],
      [6,1,0],
      [9,5,3],
      [9,10,8],
      [10,9,3],
      [7,0,5],
      [5,9,7],
      [1,6,2],
      [11,2,6],
      [12,3,4],
      [12,13,10],
      [3,12,10],
      [12,4,2],
      [2,11,12],
      [9,8,14],
      [14,15,9],
      [15,14,12],
      [13,12,14],
      [8,10,14],
      [13,14,10],
      [7,9,15],
      [11,6,15],
      [15,12,11],
      [7,15,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.506,2.383],[-2.69,0.372]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,4.97,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12170134-amsterdam",
  name: "Pand 12170134 (Amsterdam)",
  description: "Pand 12170134 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
