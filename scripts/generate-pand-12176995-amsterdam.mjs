// Pand 12176995 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176995",
  origin: [120977.65,488963.74],
  groundHeight: 44.265,
  groundSamplePoints: [[2.447,0.218],[2.555,-1.006],[2.339,1.442],[3.493,0.31]],
  groundNapM: 1.275,
  parts: [
  {
    vertices: [
      [-1.326,2.352,-0.55],
      [0.886,2.551,-0.55],
      [1.302,-2.171,-0.55],
      [1.023,-2.208,-0.55],
      [1.029,-2.372,-0.55],
      [-0.894,-2.545,-0.55],
      [0.886,2.551,2.766],
      [-1.326,2.352,2.017],
      [-0.894,-2.545,1.362],
      [1.302,-2.171,2.728],
      [1.023,-2.208,2.633],
      [1.029,-2.372,2.629],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [0,7,1],
      [6,1,7],
      [8,0,5],
      [0,8,7],
      [1,6,9],
      [9,2,1],
      [10,3,2],
      [2,9,10],
      [3,10,11],
      [11,4,3],
      [8,5,4],
      [4,11,8],
      [6,7,10],
      [10,9,6],
      [8,11,10],
      [8,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.318,-2.349],[0.886,2.548]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,1.97,0.534]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12176995-amsterdam",
  name: "Pand 12176995 (Amsterdam)",
  description: "Pand 12176995 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
