// Pand 12181873 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181873",
  origin: [122225.06,486710.43],
  groundHeight: 43.913,
  groundSamplePoints: [[-3.128,1.8],[-3.423,1.288],[-2.834,2.312],[-4.038,2.324]],
  groundNapM: 0.923,
  parts: [
  {
    vertices: [
      [1.374,-2.14,-0.55],
      [-2.546,0.117,-0.55],
      [-1.368,2.165,-0.55],
      [2.553,-0.092,-0.55],
      [-2.546,0.117,2.684],
      [1.374,-2.14,2.896],
      [2.553,-0.092,3.528],
      [-1.368,2.165,3.316],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.369,2.151],[-2.547,0.103]],
    margin: 0.39,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.21,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.547,0.103],[1.373,-2.153]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.19,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12181873-amsterdam",
  name: "Pand 12181873 (Amsterdam)",
  description: "Pand 12181873 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
