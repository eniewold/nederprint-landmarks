// Spuistraat 49 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175194",
  origin: [121310.28,487681.42],
  groundHeight: 44.097,
  groundSamplePoints: [[-2.928,2.017],[-3.725,0.999],[-2.13,3.035],[-3.754,2.665]],
  groundNapM: 1.107,
  parts: [
  {
    vertices: [
      [-3.459,-0.865,-0.55],
      [-0.309,3.135,-0.55],
      [-0.268,3.206,-0.55],
      [3.529,0.726,-0.55],
      [0.152,-3.195,-0.55],
      [1.5,-1.629,-0.55],
      [-2.166,0.775,-0.55],
      [1.5,-1.629,10.691],
      [3.529,0.726,7.115],
      [0.152,-3.195,7.706],
      [-0.268,3.206,7.136],
      [-0.309,3.135,7.231],
      [-2.166,0.775,10.699],
      [-3.459,-0.865,7.665],
    ],
    faces: [
      [1,2,3],
      [6,4,0],
      [5,1,3],
      [4,6,5],
      [1,5,6],
      [3,8,5],
      [7,5,8],
      [5,7,9],
      [9,4,5],
      [10,2,1],
      [1,11,10],
      [2,10,8],
      [8,3,2],
      [13,6,0],
      [6,13,12],
      [11,1,6],
      [6,12,11],
      [13,0,4],
      [4,9,13],
      [8,10,11],
      [12,7,11],
      [8,11,7],
      [12,9,7],
      [9,12,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.27,3.22],[-3.46,-0.851]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.81,3.17,0.562],[4.25,5.66,0.562],[6.56,7.97,0.562]],
    depth: 0.41,
    arch: 0.35,
    crown: 8.33,
    sill: true,
    ledge: 3.41,
    top: {"center":2.59,"width":4.09,"peak":11.83,"eave":8.18,"form":"tuit","depth":0.17},
  },
  {
    line: [[-3.46,-0.851],[0.15,-3.18]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,4.51,0.72],[5.59,7.78,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "spuistraat-49-amsterdam",
  name: "Spuistraat 49 (Amsterdam)",
  description: "Spuistraat 49 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_00245/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005005?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
