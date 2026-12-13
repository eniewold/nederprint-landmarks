// Pand 12179217 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179217",
  origin: [121430.14,486172.99],
  groundHeight: 43.913,
  groundSamplePoints: [[0.451,1.976],[-0.35,2.16],[1.253,1.792],[0.686,3.0]],
  groundNapM: 0.923,
  parts: [
  {
    vertices: [
      [-1.4538,1.04,-0.55],
      [1.7522,0.306,-0.55],
      [1.4492,-1.016,-0.55],
      [-1.7568,-0.284,-0.55],
      [1.7522,0.306,0.8521],
      [-0.5438,0.831,0.5926],
      [-1.4538,1.04,0.4896],
      [1.4492,-1.016,3.4905],
      [-1.7568,-0.284,2.4855],
      [-1.4828,0.911,0.5926],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [1,5,4],
      [0,6,5],
      [1,4,2],
      [7,2,4],
      [3,8,9],
      [0,9,6],
      [8,3,2],
      [2,7,8],
      [5,6,9],
      [7,4,8],
      [9,8,5],
      [5,8,4],
      [0,3,9],
      [5,1,0],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.756,-0.296],[1.449,-1.029]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.95,0.72]],
    depth: 0.16,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12179217-amsterdam",
  name: "Pand 12179217 (Amsterdam)",
  description: "Pand 12179217 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
