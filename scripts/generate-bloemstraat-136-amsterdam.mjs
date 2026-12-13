// Bloemstraat 136 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174088",
  origin: [120393.68,487437.59],
  groundHeight: 43.36,
  groundSamplePoints: [[3.87,-6.39],[2.492,-6.823],[1.114,-7.256],[2.807,-7.825]],
  groundNapM: 0.37,
  parts: [
  {
    vertices: [
      [4.646,-4.149,-0.55],
      [-0.71,-6.292,-0.55],
      [-4.837,4.647,-0.55],
      [0.599,6.549,-0.55],
      [-1.862,-3.24,-0.55],
      [0.962,-5.623,-0.55],
      [-4.837,4.647,11.212],
      [-1.862,-3.24,11.219],
      [-0.71,-6.292,8.858],
      [0.599,6.549,11.215],
      [0.962,-5.623,11.223],
      [0.962,-5.623,9.073],
      [4.646,-4.149,11.225],
      [-0.823,-3.01,11.22],
    ],
    faces: [
      [4,2,3],
      [4,0,5],
      [5,1,4],
      [0,4,3],
      [6,2,4],
      [4,7,6],
      [8,4,1],
      [4,8,7],
      [2,6,3],
      [9,3,6],
      [11,5,0],
      [11,12,10],
      [12,11,0],
      [8,1,5],
      [5,11,8],
      [3,9,0],
      [12,0,9],
      [11,10,13],
      [7,8,13],
      [11,13,8],
      [6,7,13],
      [12,9,13],
      [13,10,12],
      [6,13,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.464,-6.234],[4.843,-4.669]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.28,0.72],[4.47,6.65,0.65],[7.66,9.84,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 10.48,
    sill: false,
    ledge: 3.8,
  },
];

await canalBuilding(survey, facades, {
  slug: "bloemstraat-136-amsterdam",
  name: "Bloemstraat 136 (Amsterdam)",
  description: "Bloemstraat 136 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_00585/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002959?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
