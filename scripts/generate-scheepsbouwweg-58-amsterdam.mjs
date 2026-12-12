// Scheepsbouwweg 58 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012254509",
  origin: [121856.56,491121.04],
  groundHeight: 43.342,
  groundSamplePoints: [[-5.053,3.194],[-6.066,3.473]],
  groundNapM: 0.352,
  sourceNote: " De actuele dakvorm is getoetst aan AHN6 en de BGT. Bij oudere panorama’s is de gevelverdeling geschat.",
  courts: 0,
  parts: [
  {
    vertices: [
      [-3.291,4.527,-0.55],
      [5.127,2.199,-0.55],
      [3.302,-4.504,-0.55],
      [-5.132,-2.175,-0.55],
      [3.302,-4.504,10.414],
      [5.127,2.199,10.331],
      [-5.132,-2.175,10.417],
      [-3.291,4.527,10.334],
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
    line: [[5.126,2.183],[-3.291,4.512]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.22,0.72],[4.41,6.53,0.65],[7.54,9.66,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.3,
    sill: false,
    ledge: 3.74,
  },
  {
    line: [[-5.133,-2.19],[3.301,-4.52]],
    margin: 0.7,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.24,0.65],[4.43,6.58,0.65],[7.59,9.73,0.65]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "scheepsbouwweg-58-amsterdam",
  name: "Scheepsbouwweg 58",
  description: "De gevel aan de waterzijde is circa 8,73 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-15_12-05-19_01417/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
