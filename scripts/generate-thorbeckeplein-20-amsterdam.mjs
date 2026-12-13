// Thorbeckeplein 20 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179108",
  origin: [121508.44,486489.58],
  groundHeight: 44.12,
  groundSamplePoints: [[8.19,0.34],[8.26,-1.233],[8.119,1.913],[9.239,0.387]],
  groundNapM: 1.13,
  parts: [
  {
    vertices: [
      [6.983,-2.861,-0.55],
      [-6.702,-3.404,-0.55],
      [-6.983,2.866,-0.55],
      [6.7,3.432,-0.55],
      [-4.884,2.952,-0.55],
      [-4.594,-3.32,-0.55],
      [6.7,3.432,13.182],
      [-4.884,2.952,3.634],
      [-4.884,2.952,12.999],
      [-4.594,-3.32,3.719],
      [-4.594,-3.32,12.972],
      [-6.983,2.866,3.71],
      [-6.702,-3.404,3.795],
      [6.983,-2.861,13.155],
    ],
    faces: [
      [1,2,4],
      [5,3,0],
      [4,5,1],
      [3,5,4],
      [7,8,6],
      [3,4,7],
      [7,6,3],
      [8,7,9],
      [9,10,8],
      [11,2,1],
      [1,12,11],
      [2,11,7],
      [7,4,2],
      [3,6,13],
      [13,0,3],
      [9,1,5],
      [1,9,12],
      [9,5,0],
      [9,13,10],
      [13,9,0],
      [7,11,12],
      [12,9,7],
      [6,8,10],
      [10,13,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.982,-2.867],[6.7,3.426]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.1,0.653],[4.29,6.34,0.65],[7.35,9.41,0.65],[10.42,12.48,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 13.12,
    sill: false,
    ledge: 3.62,
  },
  {
    line: [[-6.984,2.859],[-6.703,-3.41]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.04,0.652]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "thorbeckeplein-20-amsterdam",
  name: "Thorbeckeplein 20 (Amsterdam)",
  description: "Thorbeckeplein 20 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005114?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
