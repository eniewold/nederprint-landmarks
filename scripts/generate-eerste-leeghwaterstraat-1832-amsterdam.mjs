// Eerste Leeghwaterstraat 18–32 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012185676",
  origin: [123826.16,486982.14],
  groundHeight: 43.799,
  groundSamplePoints: [[3.247,3.213],[7.492,-1.067],[-0.997,7.493],[3.993,3.952]],
  groundNapM: 0.809,
  parts: [
  {
    vertices: [
      [-6.2,10.823,-0.55],
      [10.781,-6.296,-0.55],
      [6.212,-10.83,-0.55],
      [-10.769,6.291,-0.55],
      [6.212,-10.83,11.54],
      [10.781,-6.296,11.522],
      [-10.769,6.291,11.548],
      [-6.2,10.823,11.53],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,2,1],
      [2,5,4],
      [4,3,2],
      [3,4,6],
      [3,6,7],
      [7,0,3],
      [0,7,5],
      [5,1,0],
      [6,4,5],
      [5,7,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[10.779,-6.298],[-6.201,10.822]],
    margin: 0.44,
    bays: 8,
    entrance: 4,
    storeys: [[0.53,2.69,0.676],[3.88,5.53,0.65],[6.54,8.19,0.65],[9.2,10.84,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 11.48,
    sill: false,
    ledge: 3.21,
  },
  {
    line: [[-6.201,10.822],[-10.77,6.289]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.69,0.662],[3.88,5.53,0.65],[6.54,8.19,0.65],[9.2,10.85,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[6.21,-10.831],[10.779,-6.298]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.69,0.662],[3.88,5.53,0.65],[6.54,8.19,0.65],[9.2,10.85,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "eerste-leeghwaterstraat-1832-amsterdam",
  name: "Eerste Leeghwaterstraat 18–32 (Amsterdam)",
  description: "Eerste Leeghwaterstraat 18–32 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 8 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002549?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
