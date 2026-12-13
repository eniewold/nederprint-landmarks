// Pand 12172530 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172530",
  origin: [120672.74,488285.49],
  groundHeight: 43.402,
  groundSamplePoints: [[0.615,-2.441],[0.121,-2.566],[1.11,-2.316],[0.873,-3.459]],
  groundNapM: 0.412,
  parts: [
  {
    vertices: [
      [-1.28,0.897,-0.55],
      [0.698,1.399,-0.55],
      [1.273,-0.872,-0.55],
      [-0.704,-1.372,-0.55],
      [0.698,1.399,2.492],
      [-1.28,0.897,2.465],
      [1.273,-0.872,2.421],
      [-0.704,-1.372,2.394],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.705,-1.383],[1.273,-0.882]],
    margin: 0.38,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.74,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12172530-amsterdam",
  name: "Pand 12172530 (Amsterdam)",
  description: "Pand 12172530 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
