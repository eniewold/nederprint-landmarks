// Begijnhof 4 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175639",
  origin: [121165.74,486970.17],
  groundHeight: 43.182,
  groundSamplePoints: [[-5.526,0.965],[-5.679,0.061],[-5.373,1.869],[-6.561,1.14]],
  groundNapM: 0.192,
  parts: [
  {
    vertices: [
      [-4.503,-1.08,-0.55],
      [-3.895,2.423,-0.55],
      [-3.891,2.537,-0.55],
      [4.529,0.974,-0.55],
      [3.983,-2.489,-0.55],
      [-4.212,0.598,-0.55],
      [4.278,-0.615,-0.55],
      [-3.895,2.423,8.854],
      [-4.212,0.598,11.481],
      [-3.891,2.537,8.694],
      [4.529,0.974,9.007],
      [4.278,-0.615,11.289],
      [-4.503,-1.08,8.72],
      [3.983,-2.489,8.21],
    ],
    faces: [
      [4,0,5],
      [1,2,3],
      [6,4,5],
      [6,1,3],
      [1,6,5],
      [7,1,5],
      [5,8,7],
      [9,2,1],
      [1,7,9],
      [2,9,3],
      [10,3,9],
      [3,10,6],
      [11,6,10],
      [13,0,4],
      [0,13,12],
      [12,5,0],
      [5,12,8],
      [6,11,13],
      [13,4,6],
      [7,8,11],
      [10,9,7],
      [7,11,10],
      [13,11,8],
      [8,12,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.889,2.548],[-4.501,-1.069]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.96,0.72],[4.15,6.01,0.65],[7.02,8.88,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 9.52,
    sill: false,
    ledge: 3.48,
  },
  {
    line: [[3.985,-2.479],[4.532,0.985]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.97,0.72],[4.16,6.03,0.65],[7.04,8.91,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "begijnhof-4-amsterdam",
  name: "Begijnhof 4 (Amsterdam)",
  description: "Begijnhof 4 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002499?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
