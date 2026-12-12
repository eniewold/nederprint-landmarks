// Scheepsbouwweg 38 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012254499",
  origin: [121809.78,490952.91],
  groundHeight: 43.328,
  groundSamplePoints: [[-5.056,3.181],[-6.069,3.457]],
  groundNapM: 0.338,
  sourceNote: " De actuele dakvorm is getoetst aan AHN6 en de BGT. Bij oudere panorama’s is de gevelverdeling geschat.",
  courts: 0,
  parts: [
  {
    vertices: [
      [-3.013,4.432,-0.55],
      [5.114,2.196,-0.55],
      [3.29,-4.492,-0.55],
      [-4.837,-2.241,-0.55],
      [-3.013,4.432,10.325],
      [-4.837,-2.241,10.404],
      [3.29,-4.492,10.35],
      [5.114,2.196,10.271],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,0,3],
      [3,5,4],
      [6,3,2],
      [3,6,5],
      [1,7,2],
      [6,2,7],
      [0,4,7],
      [7,1,0],
      [5,6,7],
      [7,4,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.114,2.18],[-3.299,4.495]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.2,0.72],[4.39,6.49,0.65],[7.5,9.61,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.25,
    sill: false,
    ledge: 3.72,
  },
  {
    line: [[-5.116,-2.179],[3.289,-4.507]],
    margin: 0.7,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.23,0.65],[4.42,6.54,0.65],[7.55,9.68,0.65]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "scheepsbouwweg-38-amsterdam",
  name: "Scheepsbouwweg 38",
  description: "De gevel aan de waterzijde is circa 8,73 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-15_12-05-19_01382/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
