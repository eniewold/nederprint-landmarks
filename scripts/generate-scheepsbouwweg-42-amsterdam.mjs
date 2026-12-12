// Scheepsbouwweg 42 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012254501",
  origin: [121817.77,490981.8],
  groundHeight: 42.897,
  groundSamplePoints: [[-5.046,3.201],[-6.058,3.482]],
  groundNapM: -0.093,
  sourceNote: " De actuele dakvorm is getoetst aan AHN6 en de BGT. Bij oudere panorama’s is de gevelverdeling geschat.",
  courts: 0,
  parts: [
  {
    vertices: [
      [-3.283,4.519,-0.55],
      [5.13,2.183,-0.55],
      [3.305,-4.486,-0.55],
      [-5.133,-2.139,-0.55],
      [3.305,-4.486,10.8],
      [5.13,2.183,10.758],
      [-5.133,-2.139,10.798],
      [-3.283,4.519,10.756],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [1,5,2],
      [4,2,5],
      [6,3,2],
      [2,4,6],
      [7,0,3],
      [3,6,7],
      [0,7,1],
      [5,1,7],
      [6,4,5],
      [5,7,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.129,2.168],[-3.283,4.504]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.36,0.72],[4.55,6.81,0.65],[7.82,10.08,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.72,
    sill: false,
    ledge: 3.88,
  },
  {
    line: [[-5.134,-2.155],[3.305,-4.502]],
    margin: 0.7,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.37,0.65],[4.56,6.83,0.65],[7.84,10.12,0.65]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "scheepsbouwweg-42-amsterdam",
  name: "Scheepsbouwweg 42",
  description: "De gevel aan de waterzijde is circa 8,73 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-15_12-05-19_01388/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
