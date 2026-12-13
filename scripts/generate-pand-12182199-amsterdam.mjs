// Pand 12182199 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182199",
  origin: [122080.86,486282.81],
  groundHeight: 43.721,
  groundSamplePoints: [[-3.781,-1.35],[-3.652,-1.808],[-3.911,-0.891],[-4.792,-1.635]],
  groundNapM: 0.731,
  parts: [
  {
    vertices: [
      [-0.686,-3.24,-0.55],
      [-0.956,-2.29,-0.55],
      [-1.464,-2.133,-0.55],
      [-2.024,0.749,-0.55],
      [-1.865,0.93,-0.55],
      [-2.289,2.438,-0.55],
      [1.198,3.456,-0.55],
      [2.818,-2.191,-0.55],
      [-2.289,2.438,3.204],
      [-1.865,0.93,3.237],
      [1.198,3.456,3.572],
      [-0.956,-2.29,3.309],
      [-0.686,-3.24,3.331],
      [2.818,-2.191,3.7],
      [-2.024,0.749,3.22],
      [-1.464,-2.133,3.258],
    ],
    faces: [
      [1,2,3],
      [4,5,6],
      [1,7,0],
      [1,3,4],
      [7,4,6],
      [7,1,4],
      [8,5,4],
      [4,9,8],
      [5,8,6],
      [10,6,8],
      [11,1,0],
      [0,12,11],
      [12,0,7],
      [7,13,12],
      [14,4,3],
      [4,14,9],
      [15,2,1],
      [1,11,15],
      [14,3,2],
      [2,15,14],
      [6,10,7],
      [13,7,10],
      [11,12,13],
      [14,15,11],
      [10,8,9],
      [11,13,9],
      [9,14,11],
      [10,9,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.199,3.456],[-2.289,2.437]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.62,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12182199-amsterdam",
  name: "Pand 12182199 (Amsterdam)",
  description: "Pand 12182199 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
