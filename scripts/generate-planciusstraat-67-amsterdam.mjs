// Planciusstraat 67 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173216",
  origin: [120781.12,488799.85],
  groundHeight: 44.392,
  groundSamplePoints: [[-6.493,1.317],[-7.101,-0.089],[-5.884,2.724],[-7.456,1.734]],
  groundNapM: 1.402,
  parts: [
  {
    vertices: [
      [-6.469,-2.029,-0.55],
      [-4.035,3.596,-0.55],
      [-0.33,3.322,-0.55],
      [-0.4,2.202,-0.55],
      [6.041,1.861,-0.55],
      [5.581,-3.009,-0.55],
      [-5.177,0.96,-0.55],
      [5.872,0.079,-0.55],
      [-0.4,2.202,10.98],
      [-0.33,3.322,9.638],
      [6.041,1.861,10.75],
      [-4.035,3.596,9.676],
      [-5.177,0.96,12.931],
      [-6.469,-2.029,9.243],
      [5.581,-3.009,9.173],
      [5.872,0.079,12.891],
    ],
    faces: [
      [3,1,2],
      [3,4,7],
      [3,5,0],
      [1,3,6],
      [5,3,7],
      [6,3,0],
      [2,9,3],
      [8,3,9],
      [3,8,10],
      [10,4,3],
      [11,1,6],
      [6,12,11],
      [1,11,9],
      [9,2,1],
      [14,0,5],
      [0,14,13],
      [4,10,7],
      [15,7,10],
      [13,6,0],
      [6,13,12],
      [7,15,14],
      [14,5,7],
      [14,12,13],
      [12,14,15],
      [9,11,8],
      [15,10,8],
      [12,8,11],
      [12,15,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.037,3.594],[-6.47,-2.031]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,3.53,0.642],[4.16,6.32,0.642],[7.33,9.48,0.642]],
    depth: 0.41,
    arch: 0,
    crown: 10.4,
    sill: false,
    ledge: 3.77,
    top: {"center":3.06,"width":5.05,"peak":13.59,"eave":10.25,"form":"tuit","depth":0.17},
  },
  {
    line: [[5.579,-3.012],[6.039,1.859]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.23,0.531],[4.42,6.55,0.531],[7.56,9.7,0.531]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "planciusstraat-67-amsterdam",
  name: "Planciusstraat 67 (Amsterdam)",
  description: "Planciusstraat 67 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_11-17-15_01061/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004394?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
