// Moestuinlaan 53 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012090261",
  origin: [121983.4,491543.14],
  groundHeight: 44.507,
  groundSamplePoints: [[-3.081,4.084],[-4.464,3.039],[-1.697,5.13],[-3.714,4.922]],
  groundNapM: 1.517,
  parts: [
  {
    vertices: [
      [0.442,5.068,-0.55],
      [0.796,4.596,-0.55],
      [0.861,4.635,-0.55],
      [5.037,-0.893,-0.55],
      [-0.492,-5.082,-0.55],
      [-5.034,0.931,-0.55],
      [-0.492,-5.082,9.045],
      [5.037,-0.893,9.249],
      [0.861,4.635,9.32],
      [0.796,4.596,9.318],
      [-5.034,0.931,9.122],
      [0.442,5.068,9.324],
    ],
    faces: [
      [1,2,3],
      [1,4,5],
      [5,0,1],
      [4,1,3],
      [6,4,3],
      [3,7,6],
      [2,8,7],
      [7,3,2],
      [1,9,2],
      [8,2,9],
      [6,5,4],
      [5,6,10],
      [5,10,0],
      [11,0,10],
      [0,11,9],
      [9,1,0],
      [7,8,9],
      [10,6,9],
      [9,11,10],
      [7,9,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.5,5.098],[-5.034,0.916]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.82,0.72],[4.01,5.74,0.65],[6.75,8.47,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.11,
    sill: false,
    ledge: 3.34,
  },
];

await canalBuilding(survey, facades, {
  slug: "moestuinlaan-53-amsterdam",
  name: "Moestuinlaan 53",
  description: "De gevel aan de waterzijde is circa 6,94 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-15_12-05-19_02063/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
