// Kampervenuspad 44 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012124096",
  origin: [121958.88,491476.45],
  groundHeight: 44.39,
  groundSamplePoints: [[-5.466,1.523],[-4.932,3.451],[-6.0,-0.404],[-4.454,1.243]],
  groundNapM: 1.4,
  parts: [
  {
    vertices: [
      [-2.084,4.751,-0.55],
      [4.223,2.995,-0.55],
      [2.093,-4.718,-0.55],
      [-4.221,-2.957,-0.55],
      [-2.596,2.906,-0.55],
      [-1.983,3.015,-0.55],
      [-2.176,4.423,-0.55],
      [4.223,2.995,9.273],
      [-2.084,4.751,9.236],
      [-2.176,4.423,9.238],
      [-1.983,3.015,9.249],
      [2.093,-4.718,9.321],
      [-4.221,-2.957,9.284],
      [-2.596,2.906,9.247],
    ],
    faces: [
      [5,1,2],
      [5,3,4],
      [5,6,0],
      [3,5,2],
      [1,5,0],
      [0,8,1],
      [7,1,8],
      [8,0,6],
      [6,9,8],
      [9,6,5],
      [5,10,9],
      [1,7,2],
      [11,2,7],
      [12,3,2],
      [2,11,12],
      [13,4,3],
      [3,12,13],
      [4,13,5],
      [10,5,13],
      [8,9,10],
      [11,7,10],
      [13,12,10],
      [8,10,7],
      [11,10,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.085,4.737],[-4.221,-2.972]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.86,0.72],[4.05,5.8,0.65],[6.81,8.57,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.21,
    sill: false,
    ledge: 3.38,
  },
];

await canalBuilding(survey, facades, {
  slug: "kampervenuspad-44-amsterdam",
  name: "Kampervenuspad 44",
  description: "De gevel aan de waterzijde is circa 8,0 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-15_12-05-19_02079/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
