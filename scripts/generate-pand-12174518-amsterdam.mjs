// Pand 12174518 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174518",
  origin: [120670.53,487912.41],
  groundHeight: 43.456,
  groundSamplePoints: [[-2.159,6.507],[-3.479,6.069],[-0.839,6.944],[-2.489,7.503]],
  groundNapM: 0.466,
  parts: [
  {
    vertices: [
      [4.369,-4.334,-0.55],
      [-0.911,-6.083,-0.55],
      [-4.375,4.362,-0.55],
      [0.906,6.112,-0.55],
      [-3.699,4.586,-0.55],
      [-0.151,-5.831,-0.55],
      [0.906,6.112,2.643],
      [-3.699,4.586,2.573],
      [-0.911,-6.083,1.04],
      [-0.151,-5.831,2.616],
      [4.369,-4.334,2.684],
      [-4.375,4.362,1.086],
    ],
    faces: [
      [5,3,0],
      [4,1,2],
      [3,5,4],
      [1,4,5],
      [4,7,3],
      [6,3,7],
      [8,1,5],
      [5,9,8],
      [3,6,0],
      [10,0,6],
      [8,2,1],
      [2,8,11],
      [2,11,4],
      [7,4,11],
      [9,5,0],
      [0,10,9],
      [9,11,8],
      [11,9,7],
      [6,7,9],
      [9,10,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.906,6.1],[-4.375,4.35]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,1.93,0.599]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12174518-amsterdam",
  name: "Pand 12174518 (Amsterdam)",
  description: "Pand 12174518 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
