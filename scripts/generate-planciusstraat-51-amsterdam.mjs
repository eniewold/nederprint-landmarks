// Planciusstraat 51 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173328",
  origin: [120798.66,488836.9],
  groundHeight: 44.403,
  groundSamplePoints: [[1.126,3.807],[4.215,3.583],[-1.964,4.031],[1.202,4.855]],
  groundNapM: 1.413,
  parts: [
  {
    vertices: [
      [3.37,-2.649,-0.55],
      [-8.008,-1.869,-0.55],
      [-6.27,2.273,-0.55],
      [-5.151,2.911,-0.55],
      [7.208,2.015,-0.55],
      [6.837,-2.781,-0.55],
      [2.726,2.34,-0.55],
      [-6.398,1.966,-0.55],
      [-8.008,-1.869,14.666],
      [3.37,-2.649,14.596],
      [-5.151,2.911,12.028],
      [-6.27,2.273,13.977],
      [-6.398,1.966,14.836],
      [2.726,2.34,12.065],
      [7.208,2.015,14.795],
      [2.726,2.34,14.824],
      [6.837,-2.781,14.579],
      [2.265,1.373,14.782],
    ],
    faces: [
      [0,3,6],
      [0,4,5],
      [3,0,1],
      [3,7,2],
      [4,0,6],
      [3,1,7],
      [9,1,0],
      [1,9,8],
      [2,11,10],
      [10,3,2],
      [11,2,7],
      [7,12,11],
      [3,10,6],
      [13,6,10],
      [13,15,14],
      [4,6,13],
      [13,14,4],
      [16,0,5],
      [0,16,9],
      [4,14,16],
      [16,5,4],
      [8,7,1],
      [7,8,12],
      [15,13,17],
      [14,15,17],
      [9,16,14],
      [12,8,17],
      [9,14,17],
      [9,17,8],
      [10,11,12],
      [17,13,10],
      [10,12,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.27,2.27],[-8.009,-1.872]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.77,0.72],[3.96,5.72,0.65],[6.73,8.48,0.65],[9.49,11.25,0.65],[12.26,14.02,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 14.66,
    sill: false,
    ledge: 3.29,
  },
  {
    line: [[7.207,2.013],[-5.151,2.909]],
    margin: 0.44,
    bays: 6,
    entrance: -1,
    storeys: [[0.53,3.18,0.51],[4.37,6.51,0.51],[7.52,9.66,0.51],[10.67,12.81,0.51]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "planciusstraat-51-amsterdam",
  name: "Planciusstraat 51 (Amsterdam)",
  description: "Planciusstraat 51 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241217_0841_Track03_Sphere_00017/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004394?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
