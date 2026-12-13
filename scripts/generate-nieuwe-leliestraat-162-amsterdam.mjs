// Nieuwe Leliestraat 162 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012247880",
  origin: [120357.59,487564.37],
  groundHeight: 43.469,
  groundSamplePoints: [[-2.267,6.465],[-1.23,6.829],[-3.305,6.101],[-2.615,7.456]],
  groundNapM: 0.479,
  parts: [
  {
    vertices: [
      [-0.374,-5.583,-0.55],
      [-3.891,4.454,-0.55],
      [0.258,5.91,-0.55],
      [3.896,-4.471,-0.55],
      [1.038,-5.474,-0.55],
      [0.754,-5.143,-0.55],
      [3.254,-2.637,-0.55],
      [-0.885,-4.127,-0.55],
      [-3.891,4.454,12.386],
      [-0.885,-4.127,12.465],
      [1.038,-5.474,8.952],
      [3.896,-4.471,8.91],
      [0.258,5.91,12.389],
      [0.754,-5.143,9.698],
      [-0.374,-5.583,9.641],
      [3.254,-2.637,12.468],
    ],
    faces: [
      [5,3,4],
      [5,0,7],
      [6,1,2],
      [3,5,6],
      [1,6,7],
      [7,6,5],
      [8,1,7],
      [7,9,8],
      [11,4,3],
      [4,11,10],
      [1,8,2],
      [12,2,8],
      [10,5,4],
      [5,10,13],
      [14,0,5],
      [5,13,14],
      [14,7,0],
      [7,14,9],
      [6,15,11],
      [11,3,6],
      [2,12,6],
      [15,6,12],
      [13,15,9],
      [9,14,13],
      [13,10,11],
      [15,13,11],
      [8,9,15],
      [15,12,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.257,-5.918],[3.893,-4.461]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.81,3.36,0.72],[4.23,6.21,0.65],[7.01,8.99,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 9.87,
    sill: false,
    ledge: 3.6,
  },
  {
    line: [[0.255,5.92],[-3.895,4.463]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.91,0.72],[4.1,5.96,0.65],[6.97,8.84,0.65],[9.85,11.71,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-leliestraat-162-amsterdam",
  name: "Nieuwe Leliestraat 162 (Amsterdam)",
  description: "Nieuwe Leliestraat 162 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_00110/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003912?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
