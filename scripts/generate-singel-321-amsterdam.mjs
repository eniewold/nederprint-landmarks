// Singel 321 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177629",
  origin: [121036.08,487033.37],
  groundHeight: 44.499,
  groundSamplePoints: [[-4.395,-0.809],[-4.553,-2.101],[-4.238,0.481],[-5.437,-0.682]],
  groundNapM: 1.509,
  parts: [
  {
    vertices: [
      [-2.739,1.625,-0.55],
      [3.039,3.078,-0.55],
      [3.563,-0.664,-0.55],
      [-3.37,-3.539,-0.55],
      [3.31,1.145,-0.55],
      [-3.013,-0.617,-0.55],
      [3.039,3.078,12.991],
      [-2.739,1.625,13.08],
      [3.31,1.145,15.812],
      [3.563,-0.664,13.373],
      [-3.013,-0.617,16.152],
      [-3.37,-3.539,12.529],
    ],
    faces: [
      [0,1,4],
      [5,2,3],
      [4,5,0],
      [5,4,2],
      [0,7,6],
      [6,1,0],
      [1,6,4],
      [8,4,6],
      [4,8,9],
      [9,2,4],
      [11,5,3],
      [5,11,10],
      [11,3,2],
      [2,9,11],
      [7,0,5],
      [5,10,7],
      [10,9,8],
      [9,10,11],
      [8,6,7],
      [7,10,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.74,1.609],[-3.37,-3.555]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.72,0.72],[4.8,6.92,0.58],[7.82,9.94,0.58],[10.84,12.96,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 13.6,
    sill: true,
    ledge: 4.24,
  },
];

await canalBuilding(survey, facades, {
  slug: "singel-321-amsterdam",
  name: "Singel 321",
  description: "De gevel aan de waterzijde is circa 5,2 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_01405/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
