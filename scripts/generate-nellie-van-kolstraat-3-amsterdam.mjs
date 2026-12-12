// Nellie van Kolstraat 3 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012142888",
  origin: [115778.9,488216.04],
  groundHeight: 42.197,
  groundSamplePoints: [[-0.4,5.193],[1.6,5.231],[-2.399,5.154],[-0.42,6.243]],
  groundNapM: -0.793,
  parts: [
  {
    vertices: [
      [-4.376,3.765,-0.55],
      [3.622,3.919,-0.55],
      [3.782,-4.309,-0.55],
      [-2.218,-4.426,-0.55],
      [-2.275,-1.426,-0.55],
      [-4.274,-1.464,-0.55],
      [3.722,-1.21,-0.55],
      [-2.274,-1.484,-0.55],
      [3.622,3.919,5.678],
      [-4.376,3.765,5.687],
      [-4.274,-1.464,5.648],
      [-2.275,-1.426,5.646],
      [3.782,-4.309,3.074],
      [3.722,-1.21,3.029],
      [-2.274,-1.484,5.645],
      [-2.274,-1.484,2.898],
      [3.722,-1.21,5.64],
      [-2.218,-4.426,2.941],
    ],
    faces: [
      [4,1,6],
      [7,2,3],
      [6,7,4],
      [4,5,0],
      [7,6,2],
      [1,4,0],
      [0,9,8],
      [8,1,0],
      [10,0,5],
      [0,10,9],
      [11,5,4],
      [5,11,10],
      [6,13,2],
      [12,2,13],
      [14,15,13],
      [13,16,14],
      [15,4,7],
      [15,14,11],
      [4,15,11],
      [17,3,2],
      [2,12,17],
      [1,8,13],
      [13,6,1],
      [16,13,8],
      [15,7,3],
      [3,17,15],
      [11,14,16],
      [9,10,11],
      [16,8,11],
      [9,11,8],
      [12,13,15],
      [15,17,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.625,3.92],[-4.373,3.766]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.54,0.72],[3.73,5.0,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 5.64,
    sill: false,
    ledge: 3.06,
  },
];

await canalBuilding(survey, facades, {
  slug: "nellie-van-kolstraat-3-amsterdam",
  name: "Nellie van Kolstraat 3",
  description: "De gevel aan de waterzijde is circa 8,0 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-10-02_11-19-33_00631/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
