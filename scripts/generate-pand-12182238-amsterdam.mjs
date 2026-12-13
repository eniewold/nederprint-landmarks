// Pand 12182238 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182238",
  origin: [121759.64,486411.08],
  groundHeight: 43.709,
  groundSamplePoints: [[0.812,-2.606],[-0.245,-2.942],[1.868,-2.269],[1.13,-3.606]],
  groundNapM: 0.719,
  parts: [
  {
    vertices: [
      [-2.535,0.624,-0.55],
      [1.763,1.962,-0.55],
      [2.517,-0.659,-0.55],
      [-1.708,-2.003,-0.55],
      [1.763,1.962,2.646],
      [-2.535,0.624,2.756],
      [2.517,-0.659,3.014],
      [-1.708,-2.003,3.126],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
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
    line: [[-1.71,-1.991],[2.515,-0.647]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.32,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.761,1.974],[-2.536,0.636]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.06,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12182238-amsterdam",
  name: "Pand 12182238 (Amsterdam)",
  description: "Pand 12182238 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
