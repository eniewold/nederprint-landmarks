// Tuinstraat 87 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168892",
  origin: [120654.3,487805.32],
  groundHeight: 43.694,
  groundSamplePoints: [[-3.117,9.133],[-1.908,9.554],[-4.327,8.711],[-3.463,10.124]],
  groundNapM: 0.704,
  parts: [
  {
    vertices: [
      [-0.252,8.708,-0.55],
      [3.236,-1.497,-0.55],
      [3.13,-1.533,-0.55],
      [3.393,-2.301,-0.55],
      [-1.621,-3.134,-0.55],
      [-5.09,7.022,-0.55],
      [-5.011,7.047,-0.55],
      [-5.048,7.163,-0.55],
      [-0.358,8.672,-0.55],
      [3.236,-1.497,10.058],
      [-0.252,8.708,10.107],
      [-0.358,8.672,10.102],
      [-5.048,7.163,9.86],
      [-5.011,7.047,9.859],
      [-5.09,7.022,9.855],
      [3.13,-1.533,10.052],
      [-1.621,-3.134,9.805],
      [3.393,-2.301,10.048],
    ],
    faces: [
      [0,1,2],
      [2,3,4],
      [4,5,6],
      [6,7,8],
      [8,0,2],
      [2,4,6],
      [6,8,2],
      [0,10,9],
      [9,1,0],
      [8,11,0],
      [10,0,11],
      [7,12,8],
      [11,8,12],
      [13,7,6],
      [7,13,12],
      [5,14,6],
      [13,6,14],
      [15,2,1],
      [1,9,15],
      [16,5,4],
      [5,16,14],
      [16,4,3],
      [3,17,16],
      [2,15,17],
      [17,3,2],
      [14,16,13],
      [11,12,13],
      [9,10,15],
      [17,15,16],
      [11,15,10],
      [15,13,16],
      [13,15,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.254,8.701],[-5.092,7.015]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.81,3.35,0.557],[4.51,6.49,0.557],[7.29,9.27,0.557]],
    depth: 0.41,
    arch: 0,
    crown: 9.86,
    sill: false,
    ledge: 3.59,
  },
];

await canalBuilding(survey, facades, {
  slug: "tuinstraat-87-amsterdam",
  name: "Tuinstraat 87 (Amsterdam)",
  description: "Tuinstraat 87 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00950/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005159?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
