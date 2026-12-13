// Pand 12182239 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182239",
  origin: [121755.16,486420.8],
  groundHeight: 43.794,
  groundSamplePoints: [[1.008,-3.284],[-0.76,-3.805],[2.776,-2.763],[1.305,-4.291]],
  groundNapM: 0.804,
  parts: [
  {
    vertices: [
      [4.164,-0.958,-0.55],
      [-2.907,-3.043,-0.55],
      [-4.171,0.935,-0.55],
      [2.905,3.025,-0.55],
      [3.479,1.21,-0.55],
      [-3.567,-0.967,-0.55],
      [3.479,1.21,3.602],
      [2.905,3.025,2.897],
      [-3.567,-0.967,3.577],
      [-2.907,-3.043,3.076],
      [-4.171,0.935,2.838],
      [4.164,-0.958,3.079],
    ],
    faces: [
      [4,0,1],
      [3,5,2],
      [5,3,4],
      [5,4,1],
      [3,7,4],
      [6,4,7],
      [9,5,1],
      [5,9,8],
      [10,2,5],
      [5,8,10],
      [2,10,3],
      [7,3,10],
      [9,1,0],
      [0,11,9],
      [4,6,11],
      [11,0,4],
      [8,6,7],
      [7,10,8],
      [8,9,6],
      [11,6,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.909,-3.031],[4.162,-0.947]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.52,0.566]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-4.173,0.946],[-2.909,-3.031]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.49,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12182239-amsterdam",
  name: "Pand 12182239 (Amsterdam)",
  description: "Pand 12182239 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
