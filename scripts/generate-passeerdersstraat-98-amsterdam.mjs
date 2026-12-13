// Passeerdersstraat 98 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167887",
  origin: [120471.61,486746.96],
  groundHeight: 43.388,
  groundSamplePoints: [[2.667,-5.119],[1.665,-5.637],[3.668,-4.6],[3.149,-6.051]],
  groundNapM: 0.398,
  parts: [
  {
    vertices: [
      [-4.042,2.879,-0.55],
      [-0.057,4.959,-0.55],
      [4.024,-2.839,-0.55],
      [3.706,-2.989,-0.55],
      [3.737,-3.049,-0.55],
      [0.044,-4.961,-0.55],
      [0.044,-4.961,13.902],
      [3.737,-3.049,13.867],
      [3.706,-2.989,13.867],
      [-0.057,4.959,13.764],
      [-4.042,2.879,13.801],
      [4.024,-2.839,13.864],
      [-2.531,0.45,16.28],
      [-2.531,0.45,13.832],
      [-1.977,-0.595,13.846],
      [-1.977,-0.595,16.285],
      [-0.732,0.577,13.826],
      [-0.732,0.577,16.278],
      [-2.081,1.558,16.274],
      [-2.081,1.558,13.816],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [7,5,4],
      [5,7,6],
      [8,7,3],
      [4,3,7],
      [0,10,9],
      [9,1,0],
      [10,0,5],
      [5,6,10],
      [11,3,2],
      [3,11,8],
      [1,9,2],
      [11,2,9],
      [12,13,14],
      [14,15,12],
      [17,14,16],
      [14,17,15],
      [18,19,13],
      [13,12,18],
      [19,18,16],
      [17,16,18],
      [6,7,8],
      [13,10,14],
      [10,13,19],
      [8,11,16],
      [6,14,10],
      [9,10,19],
      [6,8,16],
      [16,14,6],
      [9,19,16],
      [9,16,11],
      [12,15,17],
      [17,18,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.043,-4.957],[4.049,-2.883]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.27,0.72],[4.46,6.7,0.65],[7.71,9.94,0.65],[10.95,13.19,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 13.83,
    sill: false,
    ledge: 3.79,
  },
];

await canalBuilding(survey, facades, {
  slug: "passeerdersstraat-98-amsterdam",
  name: "Passeerdersstraat 98 (Amsterdam)",
  description: "Passeerdersstraat 98 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_01873/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004814?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
