// Korte Lijnbaanssteeg 3 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175193",
  origin: [121307.87,487673.64],
  groundHeight: 43.843,
  groundSamplePoints: [[2.409,3.003],[1.712,3.501],[3.107,2.506],[3.019,3.858]],
  groundNapM: 0.853,
  parts: [
  {
    vertices: [
      [-0.248,-2.901,-0.55],
      [-3.008,-0.877,-0.55],
      [0.231,2.885,-0.55],
      [0.376,2.782,-0.55],
      [0.307,2.685,-0.55],
      [0.874,2.278,-0.55],
      [0.945,2.375,-0.55],
      [3.021,0.894,-0.55],
      [-3.008,-0.877,11.369],
      [-0.248,-2.901,11.373],
      [0.945,2.375,11.012],
      [0.874,2.278,11.02],
      [3.021,0.894,11.012],
      [0.307,2.685,11.02],
      [0.376,2.782,11.012],
      [0.231,2.885,11.012],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [5,6,7],
      [5,1,4],
      [5,7,0],
      [1,5,0],
      [8,1,0],
      [0,9,8],
      [10,6,5],
      [5,11,10],
      [6,10,12],
      [12,7,6],
      [3,14,4],
      [13,4,14],
      [15,14,2],
      [3,2,14],
      [7,12,0],
      [9,0,12],
      [4,13,11],
      [11,5,4],
      [15,2,1],
      [1,8,15],
      [13,14,15],
      [12,10,11],
      [8,9,11],
      [13,15,8],
      [12,11,9],
      [11,13,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.02,0.909],[0.23,2.9]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.02,0.72],[5.1,7.28,0.58],[8.18,10.37,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 11.01,
    sill: true,
    ledge: 4.54,
  },
];

await canalBuilding(survey, facades, {
  slug: "korte-lijnbaanssteeg-3-amsterdam",
  name: "Korte Lijnbaanssteeg 3 (Amsterdam)",
  description: "Korte Lijnbaanssteeg 3 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004080?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
