// Scheepsbouwweg 50 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012254505",
  origin: [121837.02,491050.94],
  groundHeight: 43.422,
  groundSamplePoints: [[-5.046,3.201],[-6.057,3.484]],
  groundNapM: 0.432,
  sourceNote: " De actuele dakvorm is getoetst aan AHN6 en de BGT. Bij oudere panorama’s is de gevelverdeling geschat.",
  courts: 0,
  parts: [
  {
    vertices: [
      [3.292,-4.476,-0.55],
      [-5.145,-2.154,-0.55],
      [-3.279,4.523,-0.55],
      [5.13,2.176,-0.55],
      [3.292,-4.476,10.281],
      [5.13,2.176,10.225],
      [-3.279,4.523,10.22],
      [-5.145,-2.154,10.276],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [3,5,0],
      [4,0,5],
      [2,6,3],
      [5,3,6],
      [6,2,1],
      [1,7,6],
      [7,1,0],
      [0,4,7],
      [5,6,4],
      [7,4,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.13,2.16],[-3.279,4.507]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.18,0.72],[4.37,6.45,0.65],[7.46,9.55,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.19,
    sill: false,
    ledge: 3.7,
  },
  {
    line: [[-5.145,-2.17],[3.291,-4.492]],
    margin: 0.7,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.2,0.65],[4.39,6.49,0.65],[7.5,9.6,0.65]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "scheepsbouwweg-50-amsterdam",
  name: "Scheepsbouwweg 50",
  description: "De gevel aan de waterzijde is circa 8,73 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-15_12-05-19_01402/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
