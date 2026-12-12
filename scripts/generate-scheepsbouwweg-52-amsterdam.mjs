// Scheepsbouwweg 52 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012254506",
  origin: [121841.0,491065.16],
  groundHeight: 43.439,
  groundSamplePoints: [[-5.045,3.218],[-6.056,3.503]],
  groundNapM: 0.449,
  sourceNote: " De actuele dakvorm is getoetst aan AHN6 en de BGT. Bij oudere panorama’s is de gevelverdeling geschat.",
  courts: 0,
  parts: [
  {
    vertices: [
      [3.247,-4.525,-0.55],
      [-5.162,-2.161,-0.55],
      [-3.274,4.544,-0.55],
      [5.165,2.195,-0.55],
      [3.247,-4.525,10.277],
      [5.165,2.195,10.203],
      [-3.274,4.544,10.183],
      [-5.162,-2.161,10.257],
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
    line: [[5.164,2.179],[-3.274,4.529]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.17,0.72],[4.36,6.43,0.65],[7.44,9.51,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.15,
    sill: false,
    ledge: 3.69,
  },
  {
    line: [[-5.162,-2.177],[3.247,-4.54]],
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
  slug: "scheepsbouwweg-52-amsterdam",
  name: "Scheepsbouwweg 52",
  description: "De gevel aan de waterzijde is circa 8,76 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-15_12-05-19_01405/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
