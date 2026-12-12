// Prinsengracht 62 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012253897",
  origin: [120844.06,487897.1],
  groundHeight: 43.644,
  groundSamplePoints: [[3.502,-3.555],[4.397,-2.037],[2.607,-5.073],[4.406,-4.089]],
  groundNapM: 0.654,
  parts: [
  {
    vertices: [
      [-3.774,2.364,-0.55],
      [-2.402,5.117,-0.55],
      [4.128,0.178,-0.55],
      [0.548,-5.893,-0.55],
      [2.167,-3.147,-0.55],
      [-0.025,-4.798,-0.55],
      [-2.402,5.117,17.309],
      [-3.774,2.364,17.311],
      [4.128,0.178,17.305],
      [-0.025,-4.798,14.767],
      [0.548,-5.893,14.785],
      [-0.025,-4.798,17.311],
      [2.167,-3.147,14.798],
      [2.167,-3.147,17.308],
      [0.865,-2.932,14.772],
      [0.865,-2.932,17.309],
    ],
    faces: [
      [0,1,2],
      [4,3,5],
      [4,0,2],
      [0,4,5],
      [6,1,0],
      [0,7,6],
      [1,6,8],
      [8,2,1],
      [9,5,3],
      [3,10,9],
      [9,0,5],
      [9,11,7],
      [0,9,7],
      [4,12,10],
      [10,3,4],
      [2,8,12],
      [12,4,2],
      [13,12,8],
      [14,15,11],
      [11,9,14],
      [15,14,12],
      [12,13,15],
      [9,10,12],
      [12,14,9],
      [7,11,15],
      [8,6,7],
      [15,13,8],
      [8,7,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.549,-5.905],[4.129,0.166]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,4.07,0.72],[5.15,7.54,0.58],[8.44,10.82,0.58],[11.72,14.1,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 14.74,
    sill: true,
    ledge: 4.59,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-62-amsterdam",
  name: "Prinsengracht 62",
  description: "De gevel aan de waterzijde is circa 7,05 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_01897/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
