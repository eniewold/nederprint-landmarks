// Pand 12571473 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012571473",
  origin: [122081.92,486300.61],
  groundHeight: 43.699,
  groundSamplePoints: [[1.197,-3.988],[1.889,-3.781],[0.504,-4.196],[1.498,-4.994]],
  groundNapM: 0.709,
  parts: [
  {
    vertices: [
      [-2.188,2.258,-0.55],
      [0.581,3.115,-0.55],
      [2.193,-2.28,-0.55],
      [-0.577,-3.111,-0.55],
      [0.581,3.115,3.224],
      [-2.188,2.258,3.247],
      [2.193,-2.28,3.226],
      [-0.577,-3.111,3.249],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.576,-3.111],[2.193,-2.28]],
    margin: 0.43,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.55,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12571473-amsterdam",
  name: "Pand 12571473 (Amsterdam)",
  description: "Pand 12571473 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
