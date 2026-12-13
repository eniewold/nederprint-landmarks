// Pand 12172348 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172348",
  origin: [120843.01,486936.38],
  groundHeight: 43.965,
  groundSamplePoints: [[1.805,-0.388],[1.731,-1.539],[1.88,0.762],[2.853,-0.456]],
  groundNapM: 0.975,
  parts: [
  {
    vertices: [
      [-0.406,4.386,-0.55],
      [1.192,4.28,-0.55],
      [1.069,2.368,-0.55],
      [0.607,2.015,-0.55],
      [0.31,-2.587,-0.55],
      [0.721,-2.993,-0.55],
      [0.625,-4.458,-0.55],
      [-0.973,-4.354,-0.55],
      [0.607,2.015,3.249],
      [1.069,2.368,3.298],
      [0.31,-2.587,3.209],
      [1.192,4.28,3.314],
      [-0.406,4.386,3.146],
      [-0.973,-4.354,3.07],
      [0.625,-4.458,3.239],
      [0.721,-2.993,3.252],
    ],
    faces: [
      [0,1,2],
      [7,5,6],
      [0,2,3],
      [5,7,4],
      [7,0,3],
      [3,4,7],
      [8,3,2],
      [2,9,8],
      [3,8,10],
      [10,4,3],
      [0,12,1],
      [11,1,12],
      [1,11,9],
      [9,2,1],
      [13,0,7],
      [0,13,12],
      [13,7,6],
      [6,14,13],
      [5,15,14],
      [14,6,5],
      [4,10,5],
      [15,5,10],
      [13,14,15],
      [9,11,12],
      [13,15,10],
      [8,9,12],
      [13,10,8],
      [8,12,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.287,-2.941],[0.629,2.34]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.51,0.574]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12172348-amsterdam",
  name: "Pand 12172348 (Amsterdam)",
  description: "Pand 12172348 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
