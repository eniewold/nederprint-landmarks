// Kraijenhoffstraat 14 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012185491",
  origin: [123806.03,486866.63],
  groundHeight: 44.233,
  groundSamplePoints: [[4.18,-4.291],[2.262,-6.197],[6.098,-2.385],[4.92,-5.036]],
  groundNapM: 1.243,
  parts: [
  {
    vertices: [
      [-7.065,-0.456,-0.55],
      [0.404,6.967,-0.55],
      [0.517,6.855,-0.55],
      [0.625,6.964,-0.55],
      [7.065,0.488,-0.55],
      [-0.608,-7.137,-0.55],
      [-1.179,-6.563,-0.55],
      [-1.084,-6.469,-0.55],
      [-0.608,-7.137,9.926],
      [7.065,0.488,9.918],
      [0.404,6.967,9.935],
      [-7.065,-0.456,9.942],
      [0.517,6.855,9.935],
      [-1.084,-6.469,9.927],
      [-1.179,-6.563,9.927],
      [0.625,6.964,9.934],
    ],
    faces: [
      [0,1,2],
      [2,3,4],
      [7,5,6],
      [7,0,2],
      [5,7,4],
      [7,2,4],
      [9,5,4],
      [5,9,8],
      [0,11,10],
      [10,1,0],
      [1,10,12],
      [12,2,1],
      [6,14,13],
      [13,7,6],
      [8,6,5],
      [6,8,14],
      [3,15,9],
      [9,4,3],
      [13,0,7],
      [0,13,11],
      [15,3,2],
      [2,12,15],
      [8,9,13],
      [13,14,8],
      [10,11,12],
      [15,12,9],
      [13,12,11],
      [12,13,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.513,7.066],[-7.066,-0.466]],
    margin: 0.44,
    bays: 4,
    entrance: 2,
    storeys: [[0.81,3.37,0.617],[4.56,6.54,0.617],[7.55,9.54,0.617]],
    depth: 0.41,
    arch: 0,
    crown: 9.9,
    sill: false,
    ledge: 3.61,
  },
  {
    line: [[-0.608,-7.146],[7.064,0.479]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,3.08,0.622],[4.27,6.25,0.622],[7.26,9.24,0.622]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "kraijenhoffstraat-14-amsterdam",
  name: "Kraijenhoffstraat 14 (Amsterdam)",
  description: "Kraijenhoffstraat 14 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 4 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-10-01_07-53-31_00138/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004056?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
