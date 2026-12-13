// Pand 12174541 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174541",
  origin: [120430.09,487061.77],
  groundHeight: 44.005,
  groundSamplePoints: [[0.966,-2.028],[1.585,-1.741],[0.346,-2.314],[1.407,-2.98]],
  groundNapM: 1.015,
  parts: [
  {
    vertices: [
      [1.638,-0.241,-0.55],
      [-0.84,-1.388,-0.55],
      [-1.632,0.229,-0.55],
      [0.823,1.365,-0.55],
      [-0.84,-1.388,2.627],
      [1.638,-0.241,2.721],
      [0.823,1.365,2.789],
      [-1.632,0.229,2.697],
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
    line: [[-0.84,-1.376],[1.637,-0.229]],
    margin: 0.42,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.99,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12174541-amsterdam",
  name: "Pand 12174541 (Amsterdam)",
  description: "Pand 12174541 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
