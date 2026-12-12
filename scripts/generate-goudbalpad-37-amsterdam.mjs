// Goudbalpad 37 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012161204",
  origin: [121924.21,491328.3],
  groundHeight: 44.543,
  groundSamplePoints: [[-5.842,-4.387],[-5.016,-5.481],[-6.669,-3.294],[-6.68,-5.02]],
  groundNapM: 1.553,
  parts: [
  {
    vertices: [
      [-3.111,-5.746,-0.55],
      [-6.417,-1.371,-0.55],
      [3.13,5.778,-0.55],
      [6.419,1.418,-0.55],
      [-0.349,-3.651,-0.55],
      [3.881,-0.483,-0.55],
      [3.733,4.98,-0.55],
      [3.733,4.98,10.031],
      [3.733,4.98,8.916],
      [1.855,3.696,8.957],
      [1.855,3.696,10.405],
      [3.13,5.778,8.915],
      [3.881,-0.483,10.462],
      [3.881,-0.483,8.977],
      [6.419,1.418,9.943],
      [1.507,2.995,10.512],
      [1.507,2.995,8.97],
      [2.884,1.924,8.963],
      [2.884,1.924,10.405],
      [-6.417,-1.371,9.131],
      [-3.111,-5.746,9.135],
      [-0.349,-3.651,9.073],
    ],
    faces: [
      [4,0,1],
      [5,2,6],
      [6,3,5],
      [2,4,1],
      [4,2,5],
      [9,10,7],
      [7,8,9],
      [2,11,6],
      [8,6,11],
      [13,5,3],
      [13,14,12],
      [14,13,3],
      [18,16,17],
      [16,18,15],
      [10,9,16],
      [16,15,10],
      [1,19,11],
      [11,2,1],
      [19,1,0],
      [0,20,19],
      [21,0,4],
      [0,21,20],
      [8,7,14],
      [3,6,8],
      [8,14,3],
      [13,4,5],
      [4,13,21],
      [18,17,13],
      [13,12,18],
      [10,15,18],
      [14,7,18],
      [18,12,14],
      [10,18,7],
      [19,20,21],
      [8,11,9],
      [13,17,21],
      [19,21,16],
      [19,9,11],
      [16,21,17],
      [16,9,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.418,-1.386],[-3.112,-5.761]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.82,0.72],[4.01,5.72,0.65],[6.73,8.45,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.09,
    sill: false,
    ledge: 3.34,
  },
];

await canalBuilding(survey, facades, {
  slug: "goudbalpad-37-amsterdam",
  name: "Goudbalpad 37",
  description: "De gevel aan de waterzijde is circa 5,48 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-15_12-05-19_02112/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
