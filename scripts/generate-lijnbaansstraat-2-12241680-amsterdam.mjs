// Lijnbaansstraat 2 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012241680",
  origin: [120448.36,487009.31],
  groundHeight: 43.646,
  groundSamplePoints: [[-2.691,5.758],[-1.223,6.518],[-4.159,4.997],[-3.174,6.69]],
  groundNapM: 0.656,
  parts: [
  {
    vertices: [
      [-5.006,3.026,-0.55],
      [0.867,6.068,-0.55],
      [5.008,-3.05,-0.55],
      [-0.864,-6.092,-0.55],
      [-1.292,-5.15,-0.55],
      [4.617,-2.188,-0.55],
      [-5.006,3.026,6.842],
      [-1.292,-5.15,4.905],
      [-1.292,-5.15,6.847],
      [4.617,-2.188,4.886],
      [4.617,-2.188,6.881],
      [-0.864,-6.092,5.048],
      [0.867,6.068,6.876],
      [5.008,-3.05,5.017],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [2,3,4],
      [0,5,4],
      [7,0,4],
      [7,8,6],
      [0,7,6],
      [8,7,9],
      [9,10,8],
      [7,4,3],
      [3,11,7],
      [0,6,1],
      [12,1,6],
      [13,3,2],
      [3,13,11],
      [1,12,9],
      [9,5,1],
      [10,9,12],
      [5,9,2],
      [13,2,9],
      [6,8,10],
      [10,12,6],
      [7,11,13],
      [13,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.865,-6.079],[5.008,-3.037]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.2,0.672],[3.21,4.31,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 4.95,
    sill: false,
    ledge: 2.72,
  },
  {
    line: [[0.866,6.08],[-5.006,3.038]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.13,0.672],[4.32,6.17,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "lijnbaansstraat-2-12241680-amsterdam",
  name: "Lijnbaansstraat 2 (Amsterdam)",
  description: "Lijnbaansstraat 2 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004181?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
