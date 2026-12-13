// Pand 12178939 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178939",
  origin: [121595.42,485734.87],
  groundHeight: 43.729,
  groundSamplePoints: [[2.513,-0.304],[2.684,1.08],[2.343,-1.688],[3.555,-0.432]],
  groundNapM: 0.739,
  parts: [
  {
    vertices: [
      [-0.888,2.858,-0.55],
      [1.515,2.617,-0.55],
      [0.832,-2.918,-0.55],
      [-1.47,-2.685,-0.55],
      [1.515,2.617,2.475],
      [-0.888,2.858,2.277],
      [0.832,-2.918,2.531],
      [-1.47,-2.685,2.342],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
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
    line: [[0.832,-2.906],[1.515,2.629]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,1.79,0.6]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12178939-amsterdam",
  name: "Pand 12178939 (Amsterdam)",
  description: "Pand 12178939 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
