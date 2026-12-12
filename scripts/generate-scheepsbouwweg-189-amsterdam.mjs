// Scheepsbouwweg 189 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012249200",
  origin: [121838.78,491222.4],
  groundHeight: 44.138,
  groundSamplePoints: [[7.977,-2.283],[7.682,-3.344],[8.272,-1.222],[8.988,-2.564]],
  groundNapM: 1.148,
  parts: [
  {
    vertices: [
      [-5.804,4.106,-0.55],
      [2.385,1.824,-0.55],
      [2.325,1.611,-0.55],
      [7.267,0.217,-0.55],
      [6.086,-4.028,-0.55],
      [-4.765,-0.989,-0.55],
      [-4.835,-1.24,-0.55],
      [-7.115,-0.611,-0.55],
      [-4.29,-1.123,-0.55],
      [-3.083,3.347,-0.55],
      [-3.083,3.347,6.95],
      [-3.083,3.347,3.614],
      [-4.29,-1.123,3.628],
      [-4.29,-1.123,6.913],
      [-4.765,-0.989,3.64],
      [-7.115,-0.611,3.695],
      [-4.835,-1.24,3.64],
      [2.385,1.824,7.013],
      [2.325,1.611,7.011],
      [-5.804,4.106,3.679],
      [7.267,0.217,7.067],
      [6.086,-4.028,7.03],
    ],
    faces: [
      [9,8,5],
      [5,6,7],
      [5,0,9],
      [9,1,2],
      [2,3,4],
      [0,5,7],
      [8,2,4],
      [2,8,9],
      [13,11,12],
      [11,13,10],
      [12,5,8],
      [5,12,14],
      [16,7,6],
      [7,16,15],
      [5,14,16],
      [16,6,5],
      [11,10,17],
      [1,9,11],
      [11,17,1],
      [1,17,18],
      [18,2,1],
      [19,0,7],
      [7,15,19],
      [2,18,3],
      [20,3,18],
      [3,20,21],
      [21,4,3],
      [12,8,4],
      [12,21,13],
      [21,12,4],
      [0,19,11],
      [11,9,0],
      [17,10,18],
      [21,20,18],
      [13,18,10],
      [13,21,18],
      [14,12,11],
      [15,16,14],
      [11,19,14],
      [15,14,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.086,-4.043],[7.266,0.201]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.22,0.72],[4.41,6.36,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 7.0,
    sill: false,
    ledge: 3.74,
  },
];

await canalBuilding(survey, facades, {
  slug: "scheepsbouwweg-189-amsterdam",
  name: "Scheepsbouwweg 189",
  description: "De gevel aan de waterzijde is circa 4,4 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-15_12-05-19_01432/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
