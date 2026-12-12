// Scheepsbouwweg 64 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012254512",
  origin: [121871.79,491175.77],
  groundHeight: 43.47,
  groundSamplePoints: [[-5.064,3.181],[-6.077,3.46]],
  groundNapM: 0.48,
  sourceNote: " De actuele dakvorm is getoetst aan AHN6 en de BGT. Bij oudere panorama’s is de gevelverdeling geschat.",
  courts: 0,
  parts: [
  {
    vertices: [
      [3.306,-4.484,-0.55],
      [-5.14,-2.176,-0.55],
      [-3.303,4.51,-0.55],
      [5.132,2.202,-0.55],
      [3.306,-4.484,10.266],
      [5.132,2.202,10.2],
      [-3.303,4.51,10.203],
      [-5.14,-2.176,10.269],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [3,5,0],
      [4,0,5],
      [2,6,5],
      [5,3,2],
      [6,2,1],
      [1,7,6],
      [4,1,0],
      [1,4,7],
      [5,6,4],
      [7,4,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.132,2.186],[-3.303,4.495]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.18,0.72],[4.37,6.44,0.65],[7.45,9.53,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.17,
    sill: false,
    ledge: 3.7,
  },
  {
    line: [[-5.141,-2.191],[3.306,-4.5]],
    margin: 0.7,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.19,0.65],[4.38,6.48,0.65],[7.49,9.58,0.65]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "scheepsbouwweg-64-amsterdam",
  name: "Scheepsbouwweg 64",
  description: "De gevel aan de waterzijde is circa 8,75 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-15_12-05-19_01428/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
