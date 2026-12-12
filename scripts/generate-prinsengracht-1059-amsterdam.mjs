// Prinsengracht 1059 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178086",
  origin: [121759.97,486169.93],
  groundHeight: 43.991,
  groundSamplePoints: [[1.832,-7.442],[0.69,-7.798],[2.974,-7.085],[1.519,-6.44]],
  groundNapM: 1.001,
  parts: [
  {
    vertices: [
      [3.401,-4.438,-0.55],
      [-1.167,-5.863,-0.55],
      [-3.389,3.454,-0.55],
      [-0.961,4.105,-0.55],
      [-1.467,6.049,-0.55],
      [0.767,6.612,-0.55],
      [-2.678,3.645,-0.55],
      [1.285,4.437,-0.55],
      [-1.467,6.049,7.929],
      [-0.961,4.105,7.752],
      [0.767,6.612,8.152],
      [1.285,4.437,7.951],
      [-2.678,3.645,11.185],
      [-2.678,3.645,7.578],
      [-3.389,3.454,11.189],
      [-1.167,-5.863,11.241],
      [3.401,-4.438,11.212],
      [1.285,4.437,11.162],
      [-2.546,3.109,11.188],
      [-2.546,3.109,7.528],
    ],
    faces: [
      [3,4,5],
      [3,1,6],
      [1,2,6],
      [3,5,7],
      [1,3,0],
      [0,3,7],
      [9,4,3],
      [4,9,8],
      [4,8,5],
      [10,5,8],
      [5,10,11],
      [11,7,5],
      [2,14,13],
      [13,6,2],
      [12,13,14],
      [16,1,0],
      [1,16,15],
      [14,2,1],
      [1,15,14],
      [11,17,16],
      [0,7,11],
      [11,16,0],
      [6,13,3],
      [9,3,13],
      [13,12,18],
      [18,19,13],
      [19,18,11],
      [17,11,18],
      [9,13,19],
      [10,8,9],
      [9,19,11],
      [11,10,9],
      [15,16,18],
      [12,14,18],
      [17,18,16],
      [15,18,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.167,-5.864],[3.401,-4.438]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.08,0.72],[5.16,7.4,0.58],[8.3,10.54,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 11.18,
    sill: true,
    ledge: 4.6,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-1059-amsterdam",
  name: "Prinsengracht 1059",
  description: "De gevel aan de waterzijde is circa 4,79 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_01471/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
