// Pand 12179276 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179276",
  origin: [121364.37,487554.8],
  groundHeight: 44.465,
  groundSamplePoints: [[-0.236,2.813],[0.7,2.969],[-1.171,2.657],[-0.408,3.848]],
  groundNapM: 1.475,
  parts: [
  {
    vertices: [
      [-1.884,1.155,-0.55],
      [1.858,1.78,-0.55],
      [1.875,-1.175,-0.55],
      [-1.866,-1.799,-0.55],
      [1.858,1.78,4.073],
      [-1.884,1.155,4.14],
      [1.875,-1.175,4.304],
      [-1.866,-1.799,4.371],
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
    line: [[1.857,1.793],[-1.884,1.169]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.45,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12179276-amsterdam",
  name: "Pand 12179276 (Amsterdam)",
  description: "Pand 12179276 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
