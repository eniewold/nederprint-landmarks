// Pand 12179582 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179582",
  origin: [121210.69,487786.72],
  groundHeight: 43.388,
  groundSamplePoints: [[1.661,1.276],[2.087,0.655],[1.235,1.897],[2.527,1.87]],
  groundNapM: 0.398,
  parts: [
  {
    vertices: [
      [-1.466,0.012,-0.55],
      [-0.303,1.741,-0.55],
      [1.401,-0.743,-0.55],
      [0.86,-1.546,-0.55],
      [-0.303,1.741,1.344],
      [-1.466,0.012,3.51],
      [1.401,-0.743,2.83],
      [0.86,-1.546,3.564],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [4,1,0],
      [0,5,4],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [2,6,3],
      [7,3,6],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.399,-0.729],[-0.304,1.755]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.03,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12179582-amsterdam",
  name: "Pand 12179582 (Amsterdam)",
  description: "Pand 12179582 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
