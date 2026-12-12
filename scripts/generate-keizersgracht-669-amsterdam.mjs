// Keizersgracht 669 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178667",
  origin: [121575.09,486320.95],
  groundHeight: 43.917,
  groundSamplePoints: [[2.277,-7.662],[1.032,-8.029],[3.522,-7.294],[2.575,-8.669]],
  groundNapM: 0.927,
  parts: [
  {
    vertices: [
      [0.52,6.808,-0.55],
      [4.384,-5.619,-0.55],
      [-0.595,-7.09,-0.55],
      [-2.664,0.335,-0.55],
      [-4.212,6.475,-0.55],
      [-3.158,2.297,-0.55],
      [1.255,4.444,-0.55],
      [-2.664,0.335,16.192],
      [-0.595,-7.09,16.111],
      [4.384,-5.619,16.138],
      [-4.212,6.475,13.688],
      [-3.158,2.297,13.725],
      [0.52,6.808,13.686],
      [1.255,4.444,16.247],
      [1.255,4.444,13.706],
      [-3.158,2.297,16.213],
    ],
    faces: [
      [5,4,0],
      [3,1,2],
      [6,3,5],
      [5,0,6],
      [3,6,1],
      [8,3,2],
      [3,8,7],
      [8,2,1],
      [1,9,8],
      [10,4,5],
      [5,11,10],
      [4,10,12],
      [12,0,4],
      [11,15,14],
      [13,14,15],
      [0,12,6],
      [14,6,12],
      [11,5,3],
      [11,7,15],
      [7,11,3],
      [14,13,9],
      [1,6,14],
      [14,9,1],
      [10,11,12],
      [14,12,11],
      [7,8,9],
      [13,15,7],
      [7,9,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.595,-7.102],[4.385,-5.632]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.05,0.72],[4.24,6.28,0.65],[7.29,9.34,0.65],[10.35,12.39,0.65],[13.4,15.44,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 16.08,
    sill: false,
    ledge: 3.57,
  },
];

await canalBuilding(survey, facades, {
  slug: "keizersgracht-669-amsterdam",
  name: "Keizersgracht 669",
  description: "De gevel aan de waterzijde is circa 5,19 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_01033/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
