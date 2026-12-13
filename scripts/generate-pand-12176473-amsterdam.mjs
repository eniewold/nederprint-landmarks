// Pand 12176473 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176473",
  origin: [120908.14,486658.81],
  groundHeight: 43.77,
  groundSamplePoints: [[-2.273,-2.388],[-1.283,-3.331],[-3.264,-1.445],[-2.997,-3.149]],
  groundNapM: 0.78,
  parts: [
  {
    vertices: [
      [0.637,-3.311,-0.55],
      [-3.323,0.46,-0.55],
      [-0.776,3.32,-0.55],
      [0.519,2.155,-0.55],
      [3.383,-0.548,-0.55],
      [0.887,-3.08,-0.55],
      [-3.323,0.46,3.528],
      [0.637,-3.311,3.447],
      [0.887,-3.08,3.454],
      [-0.776,3.32,3.61],
      [0.519,2.155,3.585],
      [3.383,-0.548,3.528],
    ],
    faces: [
      [3,1,2],
      [5,3,4],
      [1,5,0],
      [3,5,1],
      [7,1,0],
      [1,7,6],
      [7,0,5],
      [5,8,7],
      [6,2,1],
      [2,6,9],
      [2,9,10],
      [10,3,2],
      [4,11,8],
      [8,5,4],
      [3,10,11],
      [11,4,3],
      [7,8,6],
      [9,6,10],
      [11,10,8],
      [8,10,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.323,0.475],[0.638,-3.296]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.79,0.59]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12176473-amsterdam",
  name: "Pand 12176473 (Amsterdam)",
  description: "Pand 12176473 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
