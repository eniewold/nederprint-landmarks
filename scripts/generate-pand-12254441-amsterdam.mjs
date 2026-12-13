// Pand 12254441 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012254441",
  origin: [121917.2,486856.17],
  groundHeight: 43.982,
  groundSamplePoints: [[-1.533,-2.26],[-2.718,-1.457],[-0.348,-3.064],[-2.122,-3.129]],
  groundNapM: 0.992,
  parts: [
  {
    vertices: [
      [-3.144,0.451,-0.55],
      [-1.591,2.743,-0.55],
      [3.149,-0.473,-0.55],
      [1.596,-2.762,-0.55],
      [-1.591,2.743,3.133],
      [-3.144,0.451,3.101],
      [3.149,-0.473,3.164],
      [1.596,-2.762,3.131],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [5,1,0],
      [1,5,4],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [2,6,7],
      [7,3,2],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.145,0.464],[1.595,-2.75]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.43,0.612]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12254441-amsterdam",
  name: "Pand 12254441 (Amsterdam)",
  description: "Pand 12254441 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_03720/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
