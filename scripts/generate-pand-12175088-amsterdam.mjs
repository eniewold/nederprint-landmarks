// Pand 12175088 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175088",
  origin: [121094.4,486007.42],
  groundHeight: 44.086,
  groundSamplePoints: [[-0.526,-2.618],[0.063,-2.731],[-1.116,-2.506],[-0.723,-3.649]],
  groundNapM: 1.096,
  parts: [
  {
    vertices: [
      [-0.896,1.539,-0.55],
      [1.462,1.088,-0.55],
      [0.906,-1.503,-0.55],
      [-1.452,-1.052,-0.55],
      [1.462,1.088,2.458],
      [-0.896,1.539,2.455],
      [0.906,-1.503,2.467],
      [-1.452,-1.052,2.464],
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
    line: [[-1.452,-1.067],[0.906,-1.517]],
    margin: 0.39,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.78,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12175088-amsterdam",
  name: "Pand 12175088 (Amsterdam)",
  description: "Pand 12175088 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
