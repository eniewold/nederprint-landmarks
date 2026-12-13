// Pand 12173763 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173763",
  origin: [120588.95,486518.62],
  groundHeight: 44.133,
  groundSamplePoints: [[2.153,-3.406],[3.282,-2.403],[1.025,-4.41],[2.851,-4.191]],
  groundNapM: 1.143,
  parts: [
  {
    vertices: [
      [-1.0,-4.408,-0.55],
      [-3.784,0.416,-0.55],
      [1.009,4.158,-0.55],
      [2.85,1.786,-0.55],
      [3.514,-0.394,-0.55],
      [-3.784,0.416,2.72],
      [-1.0,-4.408,2.807],
      [3.514,-0.394,2.805],
      [1.009,4.158,2.724],
      [2.85,1.786,2.772],
    ],
    faces: [
      [3,1,2],
      [1,3,4],
      [1,4,0],
      [5,1,0],
      [0,6,5],
      [7,0,4],
      [0,7,6],
      [1,5,2],
      [8,2,5],
      [2,8,3],
      [9,3,8],
      [3,9,4],
      [7,4,9],
      [5,6,7],
      [9,8,5],
      [5,7,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.001,-4.404],[3.514,-0.391]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.12,0.636]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12173763-amsterdam",
  name: "Pand 12173763 (Amsterdam)",
  description: "Pand 12173763 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
