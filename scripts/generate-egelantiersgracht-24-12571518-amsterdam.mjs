// Egelantiersgracht 24 · pand 571518 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012571518",
  origin: [120706.99,487759.88],
  groundHeight: 43.245,
  groundSamplePoints: [[2.262,-6.612],[3.374,-6.272],[1.151,-6.952],[2.57,-7.616]],
  groundNapM: 0.255,
  parts: [
  {
    vertices: [
      [0.308,6.094,-0.55],
      [4.091,-4.633,-0.55],
      [-0.354,-5.994,-0.55],
      [-4.08,4.573,-0.55],
      [-1.846,5.346,-0.55],
      [1.846,-5.322,-0.55],
      [0.308,6.094,12.799],
      [-1.846,5.346,15.708],
      [-4.08,4.573,12.391],
      [4.091,-4.633,12.693],
      [1.846,-5.322,15.688],
      [-0.354,-5.994,12.464],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [2,3,4],
      [0,5,4],
      [4,7,6],
      [6,0,4],
      [3,8,4],
      [7,4,8],
      [0,6,9],
      [9,1,0],
      [9,5,1],
      [5,9,10],
      [8,3,2],
      [2,11,8],
      [11,2,5],
      [5,10,11],
      [6,7,9],
      [10,9,7],
      [8,10,7],
      [10,8,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.355,-6.001],[4.09,-4.641]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,3.42,0.72],[4.61,6.72,0.65],[7.73,9.83,0.65],[10.45,12.55,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.31,
    sill: false,
    ledge: 3.66,
  },
];

await canalBuilding(survey, facades, {
  slug: "egelantiersgracht-24-12571518-amsterdam",
  name: "Egelantiersgracht 24 · pand 571518",
  description: "De gevel aan de waterzijde is circa 4,65 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00704/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
