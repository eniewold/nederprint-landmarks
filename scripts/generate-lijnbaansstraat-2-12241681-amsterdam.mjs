// Lijnbaansstraat 2 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012241681",
  origin: [120454.1,487012.29],
  groundHeight: 43.68,
  groundSamplePoints: [[-2.678,5.758],[-1.269,6.487],[-4.086,5.028],[-3.161,6.69]],
  groundNapM: 0.69,
  parts: [
  {
    vertices: [
      [-4.873,3.089,-0.55],
      [0.761,6.007,-0.55],
      [4.858,-3.133,-0.55],
      [-0.732,-6.03,-0.55],
      [-1.254,-4.879,-0.55],
      [4.449,-2.22,-0.55],
      [-4.873,3.089,6.983],
      [-1.254,-4.879,4.811],
      [-1.254,-4.879,6.838],
      [4.449,-2.22,4.848],
      [4.449,-2.22,6.85],
      [0.761,6.007,6.998],
      [-0.732,-6.03,4.998],
      [4.858,-3.133,4.996],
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
      [0,6,1],
      [11,1,6],
      [1,11,9],
      [9,5,1],
      [10,9,11],
      [7,4,3],
      [3,12,7],
      [13,3,2],
      [3,13,12],
      [5,9,2],
      [13,2,9],
      [6,8,10],
      [10,11,6],
      [7,12,13],
      [13,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.732,-6.017],[4.858,-3.122]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.18,0.653],[3.18,4.28,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 4.92,
    sill: false,
    ledge: 2.7,
  },
  {
    line: [[0.76,6.018],[-4.874,3.1]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.2,0.656],[4.39,6.3,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "lijnbaansstraat-2-12241681-amsterdam",
  name: "Lijnbaansstraat 2 (Amsterdam)",
  description: "Lijnbaansstraat 2 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004181?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
