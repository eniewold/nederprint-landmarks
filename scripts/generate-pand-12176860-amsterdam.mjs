// Pand 12176860 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176860",
  origin: [120859.56,487225.23],
  groundHeight: 44.685,
  groundSamplePoints: [[-2.841,0.191],[-2.963,-1.659],[-2.718,2.04],[-3.888,0.26]],
  groundNapM: 1.695,
  parts: [
  {
    vertices: [
      [-1.249,3.815,-0.55],
      [1.737,3.618,-0.55],
      [1.248,-3.78,-0.55],
      [-1.737,-3.583,-0.55],
      [1.737,3.618,2.861],
      [-1.249,3.815,2.405],
      [1.248,-3.78,3.486],
      [-1.737,-3.583,3.029],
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
    line: [[-1.249,3.801],[-1.738,-3.598]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,1.9,0.568]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12176860-amsterdam",
  name: "Pand 12176860 (Amsterdam)",
  description: "Pand 12176860 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
