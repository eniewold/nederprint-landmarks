// Pand 12176725 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176725",
  origin: [120854.36,487089.75],
  groundHeight: 44.719,
  groundSamplePoints: [[3.587,-0.236],[3.443,-2.409],[3.73,1.938],[4.634,-0.305]],
  groundNapM: 1.729,
  parts: [
  {
    vertices: [
      [1.953,-4.479,-0.55],
      [-2.535,-4.182,-0.55],
      [-1.961,4.515,-0.55],
      [2.527,4.217,-0.55],
      [-2.535,-4.182,2.809],
      [1.953,-4.479,2.8],
      [2.527,4.217,2.869],
      [-1.961,4.515,2.877],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.952,-4.494],[2.527,4.201]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,2.13,0.52]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12176725-amsterdam",
  name: "Pand 12176725 (Amsterdam)",
  description: "Pand 12176725 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 4 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
