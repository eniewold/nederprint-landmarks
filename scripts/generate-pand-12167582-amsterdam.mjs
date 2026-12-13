// Pand 12167582 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167582",
  origin: [121138.38,488649.84],
  groundHeight: 44.315,
  groundSamplePoints: [[-0.264,-3.191],[0.391,-3.244],[-0.918,-3.138],[-0.348,-4.238]],
  groundNapM: 1.325,
  parts: [
  {
    vertices: [
      [1.447,1.727,-0.55],
      [1.151,-1.96,-0.55],
      [-1.467,-1.749,-0.55],
      [-1.148,1.937,-0.55],
      [1.151,-1.96,2.543],
      [1.447,1.727,2.629],
      [-1.148,1.937,2.519],
      [-1.467,-1.749,2.432],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,4],
      [4,1,0],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [7,3,2],
      [3,7,6],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.464,-1.74],[1.154,-1.951]],
    margin: 0.41,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.79,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.154,-1.951],[1.451,1.737]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.87,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12167582-amsterdam",
  name: "Pand 12167582 (Amsterdam)",
  description: "Pand 12167582 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
