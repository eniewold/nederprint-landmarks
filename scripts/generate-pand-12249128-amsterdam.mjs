// Pand 12249128 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012249128",
  origin: [121739.71,486420.27],
  groundHeight: 43.857,
  groundSamplePoints: [[-0.998,3.33],[0.711,3.826],[-2.707,2.834],[-1.291,4.339]],
  groundNapM: 0.867,
  parts: [
  {
    vertices: [
      [4.06,-1.044,-0.55],
      [-2.802,-3.035,-0.55],
      [-3.841,0.375,-0.55],
      [-1.918,0.951,-0.55],
      [-2.182,1.928,-0.55],
      [1.074,2.906,-0.55],
      [1.418,1.753,-0.55],
      [3.032,2.257,-0.55],
      [-1.918,0.951,3.415],
      [1.418,1.753,3.414],
      [1.074,2.906,3.419],
      [3.032,2.257,3.414],
      [-2.182,1.928,3.419],
      [-2.802,-3.035,3.399],
      [4.06,-1.044,3.4],
      [-3.841,0.375,3.414],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [6,7,0],
      [6,1,3],
      [3,5,6],
      [1,6,0],
      [5,10,9],
      [9,6,5],
      [6,9,11],
      [11,7,6],
      [4,12,10],
      [10,5,4],
      [8,4,3],
      [4,8,12],
      [13,1,0],
      [0,14,13],
      [2,15,3],
      [8,3,15],
      [13,2,1],
      [2,13,15],
      [7,11,14],
      [14,0,7],
      [15,13,8],
      [10,12,8],
      [14,11,9],
      [8,13,9],
      [9,10,8],
      [14,9,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.803,-3.024],[4.06,-1.032]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.72,0.7]],
    depth: 0.16,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12249128-amsterdam",
  name: "Pand 12249128 (Amsterdam)",
  description: "Pand 12249128 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
