// Laagte Kadijk 6 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181236",
  origin: [122672.3,487007.75],
  groundHeight: 44.636,
  groundSamplePoints: [[-3.386,-5.471],[-2.554,-5.966],[-4.219,-4.976],[-3.923,-6.374]],
  groundNapM: 1.646,
  parts: [
  {
    vertices: [
      [-1.03,-5.291,-0.55],
      [-4.359,-3.31,-0.55],
      [-0.287,3.859,-0.55],
      [1.48,2.88,-0.55],
      [2.935,5.506,-0.55],
      [4.781,4.48,-0.55],
      [2.053,3.915,-0.55],
      [3.544,2.4,-0.55],
      [1.48,2.88,9.124],
      [-0.287,3.859,9.135],
      [2.053,3.915,9.083],
      [2.053,3.915,6.278],
      [-4.359,-3.31,9.424],
      [-1.03,-5.291,9.408],
      [3.544,2.4,6.33],
      [3.544,2.4,9.093],
      [2.935,5.506,6.234],
      [4.781,4.48,6.274],
    ],
    faces: [
      [3,1,2],
      [5,6,4],
      [6,5,7],
      [1,3,0],
      [6,7,3],
      [7,0,3],
      [2,9,8],
      [8,3,2],
      [11,6,3],
      [11,8,10],
      [8,11,3],
      [13,1,0],
      [1,13,12],
      [9,2,1],
      [1,12,9],
      [14,15,13],
      [0,7,14],
      [14,13,0],
      [16,4,6],
      [6,11,16],
      [4,16,5],
      [17,5,16],
      [11,10,14],
      [15,14,10],
      [5,17,7],
      [14,7,17],
      [12,13,8],
      [8,9,12],
      [15,10,8],
      [15,8,13],
      [16,11,17],
      [14,17,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.361,-3.321],[-1.031,-5.301]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.91,0.72],[4.1,5.91,0.65],[6.92,8.72,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 9.36,
    sill: false,
    ledge: 3.43,
  },
];

await canalBuilding(survey, facades, {
  slug: "laagte-kadijk-6-amsterdam",
  name: "Laagte Kadijk 6 (Amsterdam)",
  description: "Laagte Kadijk 6 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_06-21-49_01644/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004114?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
