// Scheepsbouwweg 62 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012254511",
  origin: [121867.74,491161.29],
  groundHeight: 43.615,
  groundSamplePoints: [[-5.054,3.201],[-6.067,3.48]],
  groundNapM: 0.625,
  sourceNote: " De actuele dakvorm is getoetst aan AHN6 en de BGT. Bij oudere panorama’s is de gevelverdeling geschat.",
  courts: 0,
  parts: [
  {
    vertices: [
      [-3.189,4.504,-0.55],
      [5.13,2.211,-0.55],
      [3.296,-4.518,-0.55],
      [-5.135,-2.164,-0.55],
      [-3.385,4.192,-0.55],
      [-3.261,4.16,-0.55],
      [3.296,-4.518,10.13],
      [5.13,2.211,10.086],
      [-3.261,4.16,10.066],
      [-3.385,4.192,10.066],
      [-3.189,4.504,10.064],
      [-5.135,-2.164,10.108],
    ],
    faces: [
      [5,1,2],
      [5,3,4],
      [1,5,0],
      [3,5,2],
      [1,7,2],
      [6,2,7],
      [4,9,8],
      [8,5,4],
      [10,0,5],
      [5,8,10],
      [11,3,2],
      [2,6,11],
      [9,4,3],
      [3,11,9],
      [0,10,1],
      [7,1,10],
      [11,6,8],
      [8,9,11],
      [7,10,8],
      [7,8,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.129,2.195],[-3.292,4.517]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.13,0.72],[4.32,6.35,0.65],[7.36,9.39,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.03,
    sill: false,
    ledge: 3.65,
  },
  {
    line: [[-5.135,-2.179],[3.295,-4.534]],
    margin: 0.7,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.14,0.65],[4.33,6.38,0.65],[7.39,9.43,0.65]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "scheepsbouwweg-62-amsterdam",
  name: "Scheepsbouwweg 62",
  description: "De gevel aan de waterzijde is circa 8,74 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-15_12-05-19_01425/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
