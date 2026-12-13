// Pand 12175705 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175705",
  origin: [121110.15,488648.38],
  groundHeight: 44.391,
  groundSamplePoints: [[3.188,-0.277],[3.145,-0.781],[3.232,0.227],[4.235,-0.368]],
  groundNapM: 1.401,
  parts: [
  {
    vertices: [
      [-1.757,1.159,-0.55],
      [1.928,0.838,-0.55],
      [1.753,-1.179,-0.55],
      [-1.932,-0.858,-0.55],
      [0.596,0.954,-0.55],
      [0.446,-1.065,-0.55],
      [0.596,0.954,2.936],
      [-1.757,1.159,2.358],
      [1.928,0.838,2.256],
      [-1.932,-0.858,2.32],
      [0.446,-1.065,2.903],
      [1.753,-1.179,2.236],
    ],
    faces: [
      [3,0,4],
      [5,1,2],
      [5,3,4],
      [1,5,4],
      [0,7,4],
      [6,4,7],
      [4,6,8],
      [8,1,4],
      [9,3,5],
      [5,10,9],
      [1,8,11],
      [11,2,1],
      [9,0,3],
      [0,9,7],
      [11,5,2],
      [5,11,10],
      [10,6,9],
      [7,9,6],
      [8,6,10],
      [10,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.756,-1.169],[1.931,0.848]],
    margin: 0.38,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.83,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12175705-amsterdam",
  name: "Pand 12175705 (Amsterdam)",
  description: "Pand 12175705 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
