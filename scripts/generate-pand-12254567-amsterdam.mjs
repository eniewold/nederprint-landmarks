// Pand 12254567 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012254567",
  origin: [120998.85,487981.89],
  groundHeight: 43.994,
  groundSamplePoints: [[-2.998,1.666],[-3.687,0.415],[-2.309,2.916],[-3.918,2.172]],
  groundNapM: 1.004,
  parts: [
  {
    vertices: [
      [-1.972,-1.191,-0.55],
      [-2.761,-0.688,-0.55],
      [-0.439,3.528,-0.55],
      [3.036,1.571,-0.55],
      [2.311,0.254,-0.55],
      [2.616,0.083,-0.55],
      [1.355,-2.203,-0.55],
      [1.051,-2.032,-0.55],
      [0.29,-3.436,-0.55],
      [-2.41,-1.916,-0.55],
      [1.051,-2.032,3.699],
      [1.355,-2.203,3.7],
      [2.616,0.083,3.697],
      [0.29,-3.436,3.701],
      [2.311,0.254,3.696],
      [3.036,1.571,3.695],
      [-2.761,-0.688,3.692],
      [-1.972,-1.191,3.694],
      [-0.439,3.528,3.687],
      [-2.41,-1.916,3.695],
    ],
    faces: [
      [0,1,2],
      [2,3,4],
      [7,5,6],
      [0,8,9],
      [0,2,4],
      [5,7,4],
      [8,0,7],
      [0,4,7],
      [10,7,6],
      [6,11,10],
      [5,12,6],
      [11,6,12],
      [7,10,8],
      [13,8,10],
      [4,14,5],
      [12,5,14],
      [3,15,4],
      [14,4,15],
      [16,1,0],
      [0,17,16],
      [18,2,1],
      [1,16,18],
      [2,18,3],
      [15,3,18],
      [19,9,8],
      [8,13,19],
      [17,0,9],
      [9,19,17],
      [18,16,17],
      [14,15,18],
      [11,12,10],
      [19,13,17],
      [14,18,17],
      [14,10,12],
      [10,17,13],
      [10,14,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.037,1.559],[-0.438,3.515]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.01,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12254567-amsterdam",
  name: "Pand 12254567 (Amsterdam)",
  description: "Pand 12254567 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
