// Scheepsbouwweg 66 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012254513",
  origin: [121875.84,491190.15],
  groundHeight: 43.128,
  groundSamplePoints: [[-5.066,3.188],[-6.078,3.466]],
  groundNapM: 0.138,
  sourceNote: " De actuele dakvorm is getoetst aan AHN6 en de BGT. Bij oudere panorama’s is de gevelverdeling geschat.",
  courts: 0,
  parts: [
  {
    vertices: [
      [-3.308,4.508,-0.55],
      [5.123,2.182,-0.55],
      [3.295,-4.483,-0.55],
      [-5.131,-2.138,-0.55],
      [3.295,-4.483,10.586],
      [5.123,2.182,10.558],
      [-5.131,-2.138,10.594],
      [-3.308,4.508,10.566],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [1,5,2],
      [4,2,5],
      [4,3,2],
      [3,4,6],
      [7,0,3],
      [3,6,7],
      [0,7,5],
      [5,1,0],
      [6,4,5],
      [5,7,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.123,2.167],[-3.308,4.492]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.29,0.72],[4.48,6.68,0.65],[7.69,9.88,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.52,
    sill: false,
    ledge: 3.81,
  },
  {
    line: [[-5.132,-2.153],[3.294,-4.498]],
    margin: 0.7,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.3,0.65],[4.49,6.69,0.65],[7.7,9.91,0.65]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "scheepsbouwweg-66-amsterdam",
  name: "Scheepsbouwweg 66",
  description: "De gevel aan de waterzijde is circa 8,75 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-15_12-05-19_01431/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
