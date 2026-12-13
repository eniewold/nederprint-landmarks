// Tuinstraat 171–173 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174063",
  origin: [120502.12,487756.1],
  groundHeight: 44.024,
  groundSamplePoints: [[2.015,-6.323],[3.084,-5.994],[0.946,-6.653],[2.324,-7.327]],
  groundNapM: 1.034,
  parts: [
  {
    vertices: [
      [3.758,-4.385,-0.55],
      [-0.518,-5.704,-0.55],
      [-3.747,4.339,-0.55],
      [0.513,5.709,-0.55],
      [1.478,-5.088,-0.55],
      [-2.762,1.277,-0.55],
      [-2.958,4.592,-0.55],
      [-1.607,5.027,-0.55],
      [-1.607,5.027,13.76],
      [-2.958,4.592,11.231],
      [-3.747,4.339,11.301],
      [-0.518,-5.704,9.991],
      [1.478,-5.088,13.714],
      [-2.762,1.277,9.826],
      [-2.762,1.277,11.248],
      [-2.036,1.504,11.183],
      [3.758,-4.385,9.408],
      [0.513,5.709,9.742],
    ],
    faces: [
      [4,1,5],
      [5,2,6],
      [5,3,0],
      [5,0,4],
      [7,5,6],
      [3,5,7],
      [6,9,7],
      [8,7,9],
      [2,10,9],
      [9,6,2],
      [11,1,4],
      [4,12,11],
      [13,2,5],
      [13,14,10],
      [2,13,10],
      [14,13,15],
      [13,5,1],
      [1,11,13],
      [3,17,16],
      [16,0,3],
      [7,8,17],
      [17,3,7],
      [16,4,0],
      [4,16,12],
      [9,10,15],
      [14,15,10],
      [15,8,9],
      [15,13,11],
      [8,15,12],
      [15,11,12],
      [17,8,16],
      [12,16,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.51,5.719],[-3.75,4.349]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.81,3.24,0.72],[4.15,5.73,0.58],[6.6,8.18,0.58],[9.27,10.85,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 11.21,
    sill: true,
    ledge: 3.48,
    top: {"center":2.24,"width":3.39,"peak":13.75,"eave":11.06,"form":"tuit","depth":0.17},
  },
  {
    line: [[-0.521,-5.693],[3.755,-4.374]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.96,0.72],[5.04,7.19,0.58],[8.09,10.23,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "tuinstraat-171173-amsterdam",
  name: "Tuinstraat 171–173 (Amsterdam)",
  description: "Tuinstraat 171–173 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00982/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005159?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
