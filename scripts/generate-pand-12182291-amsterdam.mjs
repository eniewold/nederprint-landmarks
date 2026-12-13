// Pand 12182291 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182291",
  origin: [121863.5,486077.1],
  groundHeight: 43.702,
  groundSamplePoints: [[0.769,-2.619],[1.929,-2.281],[-0.39,-2.957],[1.063,-3.627]],
  groundNapM: 0.712,
  parts: [
  {
    vertices: [
      [2.71,-0.645,-0.55],
      [-1.928,-1.997,-0.55],
      [-2.727,0.587,-0.55],
      [1.874,2.055,-0.55],
      [-1.928,-1.997,2.898],
      [2.71,-0.645,2.956],
      [1.874,2.055,3.179],
      [-2.727,0.587,3.111],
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
    line: [[-1.927,-1.999],[2.71,-0.647]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.27,0.524]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.874,2.054],[-2.727,0.585]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.43,0.524]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12182291-amsterdam",
  name: "Pand 12182291 (Amsterdam)",
  description: "Pand 12182291 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
