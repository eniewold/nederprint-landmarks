// Tichelstraat 9 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173164",
  origin: [120520.01,488045.76],
  groundHeight: 43.544,
  groundSamplePoints: [[-5.902,-1.527],[-6.201,-0.446],[-5.602,-2.609],[-6.914,-1.807]],
  groundNapM: 0.554,
  parts: [
  {
    vertices: [
      [5.207,-0.987,-0.55],
      [-4.002,-3.329,-0.55],
      [-5.2,0.997,-0.55],
      [4.009,3.34,-0.55],
      [0.609,2.475,-0.55],
      [1.569,-1.913,-0.55],
      [4.009,3.34,6.484],
      [0.609,2.475,6.577],
      [5.207,-0.987,6.445],
      [-5.2,0.997,9.527],
      [-4.002,-3.329,9.537],
      [1.569,-1.913,6.544],
      [1.569,-1.913,9.437],
      [0.609,2.475,9.422],
    ],
    faces: [
      [5,2,4],
      [4,3,0],
      [2,5,1],
      [5,4,0],
      [4,7,6],
      [6,3,4],
      [3,6,8],
      [8,0,3],
      [9,2,1],
      [1,10,9],
      [11,1,5],
      [11,12,10],
      [1,11,10],
      [2,9,7],
      [7,4,2],
      [13,7,9],
      [7,13,12],
      [12,11,7],
      [8,5,0],
      [5,8,11],
      [9,10,12],
      [12,13,9],
      [6,7,8],
      [11,8,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.2,0.996],[-4.002,-3.33]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.95,0.72],[4.14,5.99,0.65],[7.0,8.84,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 9.48,
    sill: false,
    ledge: 3.47,
  },
  {
    line: [[5.208,-0.988],[4.01,3.339]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.94,0.72],[4.13,5.79,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "tichelstraat-9-amsterdam",
  name: "Tichelstraat 9 (Amsterdam)",
  description: "Tichelstraat 9 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00273/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005116?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
