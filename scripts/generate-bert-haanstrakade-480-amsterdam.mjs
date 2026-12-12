// Bert Haanstrakade 480 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012248153",
  origin: [128834.34,485374.18],
  groundHeight: 44.816,
  groundSamplePoints: [[-4.408,-4.968],[-3.326,-5.92],[-5.49,-4.015],[-5.102,-5.756]],
  groundNapM: 1.826,
  parts: [
  {
    vertices: [
      [-1.353,-5.864,-0.55],
      [-5.681,-2.053,-0.55],
      [1.144,5.696,-0.55],
      [3.316,3.787,-0.55],
      [3.794,4.329,-0.55],
      [5.326,2.977,-0.55],
      [4.854,2.437,-0.55],
      [5.476,1.891,-0.55],
      [3.713,4.237,-0.55],
      [4.993,2.597,-0.55],
      [4.993,2.597,5.951],
      [5.326,2.977,5.86],
      [4.993,2.597,9.854],
      [3.713,4.237,5.997],
      [3.713,4.237,9.844],
      [3.316,3.787,9.834],
      [4.854,2.437,9.851],
      [3.794,4.329,5.975],
      [1.144,5.696,9.811],
      [-5.681,-2.053,9.64],
      [-1.353,-5.864,9.686],
      [5.476,1.891,9.857],
    ],
    faces: [
      [3,1,2],
      [8,4,5],
      [6,7,0],
      [1,3,0],
      [9,8,5],
      [6,0,3],
      [8,9,3],
      [9,6,3],
      [5,11,9],
      [10,9,11],
      [13,14,12],
      [12,10,13],
      [13,8,3],
      [13,15,14],
      [15,13,3],
      [10,12,16],
      [6,9,10],
      [10,16,6],
      [4,17,11],
      [11,5,4],
      [2,18,3],
      [15,3,18],
      [19,1,0],
      [0,20,19],
      [19,2,1],
      [2,19,18],
      [6,16,7],
      [21,7,16],
      [7,21,20],
      [20,0,7],
      [17,4,8],
      [8,13,17],
      [18,19,15],
      [12,14,15],
      [20,21,16],
      [20,15,19],
      [16,12,15],
      [15,20,16],
      [10,11,13],
      [17,13,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.68,-2.049],[-1.352,-5.86]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.99,0.72],[4.18,6.08,0.65],[7.09,8.98,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.62,
    sill: false,
    ledge: 3.51,
  },
];

await canalBuilding(survey, facades, {
  slug: "bert-haanstrakade-480-amsterdam",
  name: "Bert Haanstrakade 480",
  description: "De gevel aan de waterzijde is circa 5,77 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_13-46-33_00797/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
