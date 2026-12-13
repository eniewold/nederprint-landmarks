// Pand 12178079 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178079",
  origin: [121757.93,486178.03],
  groundHeight: 44.192,
  groundSamplePoints: [[-3.632,-0.892],[-3.385,-1.929],[-3.88,0.146],[-4.653,-1.135]],
  groundNapM: 1.202,
  parts: [
  {
    vertices: [
      [-2.813,1.497,-0.55],
      [1.818,2.654,-0.55],
      [2.807,-1.488,-0.55],
      [-1.824,-2.654,-0.55],
      [1.818,2.654,3.661],
      [-2.813,1.497,3.755],
      [2.807,-1.488,3.512],
      [-1.824,-2.654,3.605],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.814,1.497],[-1.824,-2.654]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.95,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12178079-amsterdam",
  name: "Pand 12178079 (Amsterdam)",
  description: "Pand 12178079 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
