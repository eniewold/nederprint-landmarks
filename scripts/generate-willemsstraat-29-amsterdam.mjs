// Willemsstraat 29 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173010",
  origin: [120846.04,488278.81],
  groundHeight: 43.114,
  groundSamplePoints: [[-0.94,4.095],[-2.049,3.84],[0.168,4.35],[-1.176,5.118]],
  groundNapM: 0.124,
  parts: [
  {
    vertices: [
      [-2.855,2.281,-0.55],
      [1.579,3.301,-0.55],
      [2.82,-2.273,-0.55],
      [-1.52,-3.296,-0.55],
      [-0.639,2.791,-0.55],
      [0.759,-2.759,-0.55],
      [-0.639,2.791,17.215],
      [-2.855,2.281,13.371],
      [1.579,3.301,13.428],
      [-1.52,-3.296,13.214],
      [0.759,-2.759,17.171],
      [2.82,-2.273,13.646],
    ],
    faces: [
      [3,0,4],
      [5,1,2],
      [4,5,3],
      [1,5,4],
      [0,7,4],
      [6,4,7],
      [4,6,8],
      [8,1,4],
      [9,3,5],
      [5,10,9],
      [1,8,2],
      [11,2,8],
      [9,0,3],
      [0,9,7],
      [11,5,2],
      [5,11,10],
      [7,9,10],
      [10,6,7],
      [8,6,11],
      [10,11,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.58,3.29],[-2.855,2.269]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.35,3.21,0.72],[4.29,6.64,0.65],[7.65,9.99,0.65],[11.0,13.35,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 14.27,
    sill: false,
    ledge: 3.9,
    top: {"center":2.28,"width":3.47,"peak":17.56,"eave":14.12,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "willemsstraat-29-amsterdam",
  name: "Willemsstraat 29 (Amsterdam)",
  description: "Willemsstraat 29 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_00258/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004915?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
