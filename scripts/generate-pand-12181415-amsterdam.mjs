// Pand 12181415 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181415",
  origin: [122556.46,486810.58],
  groundHeight: 44.062,
  groundSamplePoints: [[-2.129,1.216],[-1.633,2.084],[-2.625,0.348],[-3.041,1.736]],
  groundNapM: 1.072,
  parts: [
  {
    vertices: [
      [0.035,2.296,-0.55],
      [1.948,1.204,-0.55],
      [-0.036,-2.269,-0.55],
      [-1.948,-1.177,-0.55],
      [-0.036,-2.269,2.814],
      [1.948,1.204,2.762],
      [-1.948,-1.177,2.771],
      [0.035,2.296,2.718],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [1,5,2],
      [4,2,5],
      [6,3,2],
      [2,4,6],
      [7,0,3],
      [3,6,7],
      [0,7,1],
      [5,1,7],
      [6,4,7],
      [5,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.035,2.283],[-1.948,-1.19]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.06,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12181415-amsterdam",
  name: "Pand 12181415 (Amsterdam)",
  description: "Pand 12181415 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
