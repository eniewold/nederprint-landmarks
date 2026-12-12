// Admiralengracht 224 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012094606",
  origin: [118857.17,487382.46],
  groundHeight: 43.522,
  groundSamplePoints: [[-6.672,-1.197],[-6.395,-2.737],[-6.949,0.344],[-7.705,-1.383]],
  groundNapM: 0.532,
  parts: [
  {
    vertices: [
      [5.89,-2.127,-0.55],
      [-4.789,-4.046,-0.55],
      [-5.896,2.116,-0.55],
      [4.782,4.035,-0.55],
      [1.803,3.499,-0.55],
      [2.778,-2.686,-0.55],
      [-3.19,2.602,-0.55],
      [-0.895,3.015,-0.55],
      [0.22,-3.145,-0.55],
      [-2.079,-3.558,-0.55],
      [4.782,4.035,12.222],
      [1.803,3.499,12.384],
      [-0.895,3.015,14.717],
      [-3.19,2.602,17.349],
      [5.89,-2.127,12.259],
      [-5.896,2.116,14.177],
      [-4.789,-4.046,14.186],
      [-2.079,-3.558,17.361],
      [0.22,-3.145,14.725],
      [2.778,-2.686,12.428],
      [2.778,-2.686,14.56],
      [1.803,3.499,14.544],
    ],
    faces: [
      [5,7,4],
      [4,3,0],
      [1,6,9],
      [6,1,2],
      [8,7,5],
      [4,0,5],
      [7,9,6],
      [9,7,8],
      [4,11,10],
      [10,3,4],
      [6,13,12],
      [12,7,6],
      [3,10,0],
      [14,0,10],
      [15,2,1],
      [1,16,15],
      [18,9,8],
      [9,18,17],
      [16,1,9],
      [9,17,16],
      [2,15,6],
      [13,6,15],
      [19,8,5],
      [19,20,18],
      [8,19,18],
      [11,21,19],
      [20,19,21],
      [14,5,0],
      [5,14,19],
      [7,12,11],
      [11,4,7],
      [21,11,12],
      [17,15,16],
      [15,17,13],
      [13,17,18],
      [18,12,13],
      [10,11,14],
      [19,14,11],
      [18,20,12],
      [21,12,20],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.897,2.123],[-4.789,-4.039]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.79,0.72],[3.98,5.75,0.65],[6.76,8.54,0.65],[9.55,11.32,0.65],[12.33,14.11,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.75,
    sill: false,
    ledge: 3.31,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-224-amsterdam",
  name: "Admiralengracht 224",
  description: "De gevel aan de waterzijde is circa 6,26 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_26_09_12_44_00229/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
