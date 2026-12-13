// Pand 12172520 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172520",
  origin: [120694.0,488289.69],
  groundHeight: 43.441,
  groundSamplePoints: [[0.69,-2.742],[0.206,-2.865],[1.175,-2.618],[0.949,-3.759]],
  groundNapM: 0.451,
  parts: [
  {
    vertices: [
      [1.329,-1.176,-0.55],
      [-0.611,-1.667,-0.55],
      [-1.335,1.192,-0.55],
      [0.603,1.682,-0.55],
      [-0.611,-1.667,2.395],
      [1.329,-1.176,2.438],
      [0.603,1.682,2.584],
      [-1.335,1.192,2.541],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.611,-1.679],[1.328,-1.187]],
    margin: 0.38,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.75,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12172520-amsterdam",
  name: "Pand 12172520 (Amsterdam)",
  description: "Pand 12172520 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
