// Kwekerijlaan 28 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012065403",
  origin: [121912.79,491221.76],
  groundHeight: 44.482,
  groundSamplePoints: [[-4.11,-4.621],[-3.358,-5.616],[-4.861,-3.626],[-3.272,-3.988]],
  groundNapM: 1.492,
  parts: [
  {
    vertices: [
      [-0.691,-5.149,-0.55],
      [-0.81,-4.991,-0.55],
      [-0.281,-4.605,-0.55],
      [-4.754,1.178,-0.55],
      [0.55,5.204,-0.55],
      [5.045,-0.72,-0.55],
      [4.802,-0.897,-0.55],
      [4.859,-0.977,-0.55],
      [-0.459,-4.973,-0.55],
      [-4.754,1.178,9.26],
      [-0.281,-4.605,9.266],
      [-0.81,-4.991,9.273],
      [-0.691,-5.149,9.273],
      [-0.459,-4.973,9.27],
      [4.859,-0.977,9.2],
      [4.802,-0.897,9.199],
      [5.045,-0.72,9.196],
      [0.55,5.204,9.19],
    ],
    faces: [
      [8,1,2],
      [6,3,4],
      [4,5,6],
      [2,7,8],
      [1,8,0],
      [3,6,2],
      [7,2,6],
      [9,3,2],
      [2,10,9],
      [11,1,0],
      [0,12,11],
      [13,0,8],
      [0,13,12],
      [14,8,7],
      [8,14,13],
      [1,11,10],
      [10,2,1],
      [6,15,7],
      [14,7,15],
      [16,6,5],
      [6,16,15],
      [3,9,17],
      [17,4,3],
      [4,17,5],
      [16,5,17],
      [13,14,10],
      [11,12,13],
      [17,9,15],
      [15,16,17],
      [11,13,10],
      [10,15,9],
      [15,10,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.988,0.986],[-0.692,-5.164]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.86,0.72],[4.05,5.81,0.65],[6.82,8.58,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.22,
    sill: false,
    ledge: 3.38,
  },
];

await canalBuilding(survey, facades, {
  slug: "kwekerijlaan-28-amsterdam",
  name: "Kwekerijlaan 28",
  description: "De gevel aan de waterzijde is circa 7,5 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-15_12-05-19_01447/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
