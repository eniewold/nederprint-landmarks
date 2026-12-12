// Oudekerksplein 23 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178475",
  origin: [121669.91,487472.31],
  groundHeight: 44.281,
  groundSamplePoints: [[0.257,-3.634],[-3.754,-3.921],[4.268,-3.347],[0.332,-4.681]],
  groundNapM: 1.291,
  parts: [
  {
    vertices: [
      [7.855,2.875,-0.55],
      [8.183,-1.709,-0.55],
      [-7.861,-2.857,-0.55],
      [-8.189,1.725,-0.55],
      [-7.99,-1.05,-0.55],
      [-8.11,0.622,-0.55],
      [-5.486,1.919,-0.55],
      [8.051,0.149,-0.55],
      [-8.189,1.725,7.9],
      [-8.11,0.622,7.971],
      [-7.99,-1.05,10.87],
      [8.051,0.149,10.892],
      [7.855,2.875,6.167],
      [-5.486,1.919,6.076],
      [-5.486,1.919,7.82],
      [-6.446,0.778,7.92],
      [8.183,-1.709,7.59],
      [-7.861,-2.857,7.658],
    ],
    faces: [
      [6,2,4],
      [6,5,3],
      [7,6,0],
      [6,7,1],
      [6,4,5],
      [2,6,1],
      [8,3,5],
      [5,9,8],
      [9,5,4],
      [4,10,9],
      [0,12,7],
      [11,7,12],
      [6,13,0],
      [12,0,13],
      [3,8,13],
      [13,6,3],
      [14,13,8],
      [14,15,13],
      [7,11,16],
      [16,1,7],
      [17,4,2],
      [4,17,10],
      [16,2,1],
      [2,16,17],
      [8,9,15],
      [15,14,8],
      [15,9,10],
      [12,13,11],
      [10,11,15],
      [15,11,13],
      [17,16,11],
      [11,10,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-7.861,-2.861],[8.183,-1.713]],
    margin: 0.24,
    bays: 7,
    entrance: 3,
    storeys: [[0.53,4.54,0.72],[5.62,7.85,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 8.49,
    sill: true,
    ledge: 5.06,
  },
];

await canalBuilding(survey, facades, {
  slug: "oudekerksplein-23-amsterdam",
  name: "Oudekerksplein 23",
  description: "De gevel aan de waterzijde is circa 16,09 m breed met een uitstekende daklijst. Het model heeft 7 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_03-29-47_02800/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
