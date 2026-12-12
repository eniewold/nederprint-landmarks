// Zandhoek 14–15 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167591",
  origin: [121147.64,489034.12],
  groundHeight: 44.677,
  groundSamplePoints: [[0.081,4.505],[3.236,4.76],[-3.075,4.25],[-0.004,5.551]],
  groundNapM: 1.687,
  parts: [
  {
    vertices: [
      [-6.122,2.653,-0.55],
      [6.5,3.672,-0.55],
      [6.159,-2.727,-0.55],
      [-4.461,-3.388,-0.55],
      [-6.701,-3.589,-0.55],
      [-6.397,-0.308,-0.55],
      [6.334,0.564,-0.55],
      [-4.461,-3.388,8.306],
      [6.159,-2.727,8.188],
      [6.334,0.564,13.789],
      [-6.397,-0.308,13.793],
      [-6.701,-3.589,8.224],
      [6.5,3.672,8.588],
      [-6.122,2.653,8.854],
    ],
    faces: [
      [6,0,1],
      [6,2,3],
      [3,4,5],
      [3,0,6],
      [0,3,5],
      [8,3,2],
      [3,8,7],
      [6,9,8],
      [8,2,6],
      [11,5,4],
      [5,11,10],
      [0,13,12],
      [12,1,0],
      [11,4,3],
      [3,7,11],
      [1,12,6],
      [9,6,12],
      [13,0,5],
      [5,10,13],
      [12,13,9],
      [10,9,13],
      [7,10,11],
      [7,8,9],
      [10,7,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.5,3.669],[-6.121,2.649]],
    margin: 0.24,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,2.95,0.72],[4.14,5.99,0.65],[7.0,8.85,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.49,
    sill: false,
    ledge: 3.47,
  },
];

await canalBuilding(survey, facades, {
  slug: "zandhoek-1415-amsterdam",
  name: "Zandhoek 14–15",
  description: "De gevel aan de waterzijde is circa 12,66 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_11-17-15_00531/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
