// Pand 12172558 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172558",
  origin: [120697.87,488290.67],
  groundHeight: 43.46,
  groundSamplePoints: [[0.698,-2.738],[0.213,-2.861],[1.182,-2.615],[0.956,-3.756]],
  groundNapM: 0.47,
  parts: [
  {
    vertices: [
      [1.336,-1.172,-0.55],
      [-0.603,-1.665,-0.55],
      [-1.329,1.194,-0.55],
      [0.61,1.686,-0.55],
      [-0.603,-1.665,2.459],
      [1.336,-1.172,2.472],
      [0.61,1.686,2.545],
      [-1.329,1.194,2.532],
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
    line: [[-0.604,-1.676],[1.335,-1.184]],
    margin: 0.38,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.8,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12172558-amsterdam",
  name: "Pand 12172558 (Amsterdam)",
  description: "Pand 12172558 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
