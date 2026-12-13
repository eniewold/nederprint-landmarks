// Pand 12170834 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170834",
  origin: [122850.81,486357.43],
  groundHeight: 43.609,
  groundSamplePoints: [[-2.885,-4.914],[-3.906,-4.347],[-1.863,-5.481],[-3.394,-5.832]],
  groundNapM: 0.619,
  parts: [
  {
    vertices: [
      [0.236,4.93,-0.55],
      [4.243,2.53,-0.55],
      [-0.189,-4.868,-0.55],
      [-0.475,-4.687,-0.55],
      [-0.503,-4.731,-0.55],
      [-4.275,-2.6,-0.55],
      [4.243,2.53,9.889],
      [0.236,4.93,9.866],
      [-4.275,-2.6,9.518],
      [-0.503,-4.731,9.544],
      [-0.475,-4.687,9.546],
      [-0.189,-4.868,9.548],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [0,7,1],
      [6,1,7],
      [8,5,4],
      [4,9,8],
      [3,10,9],
      [9,4,3],
      [10,3,2],
      [2,11,10],
      [1,6,11],
      [11,2,1],
      [8,0,5],
      [0,8,7],
      [11,6,10],
      [8,9,10],
      [7,10,6],
      [7,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.272,-2.6],[-0.187,-4.868]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.29,2.71,0.72],[3.9,5.76,0.65],[7.29,9.15,0.65]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[4.245,2.531],[0.239,4.931]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.06,0.72],[4.25,6.21,0.65],[7.22,9.18,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12170834-amsterdam",
  name: "Pand 12170834 (Amsterdam)",
  description: "Pand 12170834 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_01665/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
