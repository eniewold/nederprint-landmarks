// Nieuwe Spiegelstraat 54 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177094",
  origin: [121032.29,486283.73],
  groundHeight: 44.479,
  groundSamplePoints: [[2.823,3.514],[1.844,4.508],[3.803,2.52],[3.571,4.251]],
  groundNapM: 1.489,
  parts: [
  {
    vertices: [
      [1.878,-4.332,-0.55],
      [-5.113,-0.391,-0.55],
      [-0.097,4.549,-0.55],
      [3.819,0.573,-0.55],
      [3.978,-0.556,-0.55],
      [-5.113,-0.391,13.29],
      [1.878,-4.332,13.343],
      [3.978,-0.556,13.381],
      [3.819,0.573,13.384],
      [-0.097,4.549,13.363],
    ],
    faces: [
      [3,1,2],
      [0,3,4],
      [3,0,1],
      [5,1,0],
      [0,6,5],
      [4,7,6],
      [6,0,4],
      [3,8,7],
      [7,4,3],
      [1,5,2],
      [9,2,5],
      [2,9,3],
      [8,3,9],
      [6,7,8],
      [9,5,8],
      [6,8,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.879,-4.327],[3.979,-0.551]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.63,0.72],[4.71,6.76,0.58],[7.66,9.71,0.58],[10.61,12.67,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 13.31,
    sill: true,
    ledge: 4.15,
  },
  {
    line: [[3.82,0.579],[-0.097,4.555]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.63,0.6],[4.71,6.77,0.58],[7.67,9.73,0.58],[10.63,12.68,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-spiegelstraat-54-amsterdam",
  name: "Nieuwe Spiegelstraat 54 (Amsterdam)",
  description: "Nieuwe Spiegelstraat 54 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_00239/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004680?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
