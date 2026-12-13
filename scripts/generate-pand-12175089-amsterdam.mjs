// Pand 12175089 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175089",
  origin: [121083.06,486010.13],
  groundHeight: 43.908,
  groundSamplePoints: [[0.417,2.106],[1.283,1.941],[-0.448,2.272],[0.615,3.138]],
  groundNapM: 0.918,
  parts: [
  {
    vertices: [
      [1.894,0.443,-0.55],
      [1.56,-1.121,-0.55],
      [-1.904,-0.459,-0.55],
      [-1.568,1.107,-0.55],
      [1.56,-1.121,2.798],
      [1.894,0.443,2.749],
      [-1.568,1.107,2.566],
      [-1.904,-0.459,2.615],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,1],
      [4,1,5],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [6,3,2],
      [2,7,6],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.895,0.449],[-1.568,1.112]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.95,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.903,-0.453],[1.56,-1.115]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.97,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12175089-amsterdam",
  name: "Pand 12175089 (Amsterdam)",
  description: "Pand 12175089 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
