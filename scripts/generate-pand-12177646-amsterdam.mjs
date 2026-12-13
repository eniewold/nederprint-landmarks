// Pand 12177646 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177646",
  origin: [120882.13,486471.64],
  groundHeight: 43.765,
  groundSamplePoints: [[2.029,2.004],[1.221,2.825],[2.838,1.183],[2.778,2.741]],
  groundNapM: 0.775,
  parts: [
  {
    vertices: [
      [-2.687,0.579,-0.55],
      [-0.549,2.685,-0.55],
      [2.684,-0.599,-0.55],
      [0.547,-2.704,-0.55],
      [-0.549,2.685,3.432],
      [-2.687,0.579,3.4],
      [2.684,-0.599,3.494],
      [0.547,-2.704,3.463],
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
    line: [[2.684,-0.585],[-0.549,2.699]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.76,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12177646-amsterdam",
  name: "Pand 12177646 (Amsterdam)",
  description: "Pand 12177646 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
