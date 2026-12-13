// Eerste Weteringdwarsstraat 47 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170887",
  origin: [121048.81,486126.85],
  groundHeight: 43.87,
  groundSamplePoints: [[-1.053,-4.747],[-2.026,-4.555],[-0.081,-4.94],[-1.257,-5.777]],
  groundNapM: 0.88,
  parts: [
  {
    vertices: [
      [-1.132,3.858,-0.55],
      [2.729,2.962,-0.55],
      [1.153,-3.813,-0.55],
      [-2.736,-3.044,-0.55],
      [2.57,2.278,-0.55],
      [1.431,-2.619,-0.55],
      [-2.448,-1.804,-0.55],
      [-1.363,2.864,-0.55],
      [2.57,2.278,9.597],
      [2.729,2.962,9.775],
      [1.431,-2.619,12.209],
      [2.57,2.278,12.328],
      [1.153,-3.813,9.95],
      [-1.132,3.858,9.597],
      [-1.363,2.864,9.337],
      [-1.363,2.864,12.389],
      [-2.448,-1.804,12.277],
      [-2.736,-3.044,9.932],
    ],
    faces: [
      [0,1,4],
      [6,5,2],
      [2,3,6],
      [7,0,4],
      [7,5,6],
      [5,7,4],
      [1,9,8],
      [8,4,1],
      [8,11,10],
      [5,4,8],
      [8,10,5],
      [5,10,12],
      [12,2,5],
      [14,0,7],
      [0,14,13],
      [14,15,8],
      [11,8,15],
      [17,6,3],
      [6,17,16],
      [0,13,1],
      [9,1,13],
      [17,3,2],
      [2,12,17],
      [14,7,6],
      [14,16,15],
      [16,14,6],
      [14,8,13],
      [9,13,8],
      [16,12,10],
      [12,16,17],
      [10,11,15],
      [15,16,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.736,-3.038],[1.154,-3.808]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.72,4.16,0.72],[4.77,6.91,0.58],[7.81,9.96,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 10.88,
    sill: true,
    ledge: 4.49,
  },
];

await canalBuilding(survey, facades, {
  slug: "eerste-weteringdwarsstraat-47-amsterdam",
  name: "Eerste Weteringdwarsstraat 47 (Amsterdam)",
  description: "Eerste Weteringdwarsstraat 47 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_00366/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002565?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
