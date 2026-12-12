// Scheepsbouwweg 54 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012254507",
  origin: [121848.51,491092.12],
  groundHeight: 43.245,
  groundSamplePoints: [[-5.052,3.195],[-6.064,3.476]],
  groundNapM: 0.255,
  sourceNote: " De actuele dakvorm is getoetst aan AHN6 en de BGT. Bij oudere panorama’s is de gevelverdeling geschat.",
  courts: 0,
  parts: [
  {
    vertices: [
      [-5.14,-2.157,-0.55],
      [-3.298,4.481,-0.55],
      [-2.777,4.334,-0.55],
      [5.125,2.198,-0.55],
      [3.283,-4.507,-0.55],
      [3.283,-4.507,10.469],
      [5.125,2.198,10.416],
      [-2.777,4.334,10.442],
      [-3.298,4.481,10.444],
      [-5.14,-2.157,10.496],
    ],
    faces: [
      [0,1,2],
      [2,3,4],
      [4,0,2],
      [3,6,4],
      [5,4,6],
      [2,7,6],
      [6,3,2],
      [1,8,7],
      [7,2,1],
      [5,0,4],
      [0,5,9],
      [8,1,0],
      [0,9,8],
      [5,6,7],
      [8,9,7],
      [5,7,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.124,2.183],[-3.288,4.502]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.25,0.72],[4.44,6.59,0.65],[7.6,9.75,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.39,
    sill: false,
    ledge: 3.77,
  },
  {
    line: [[-5.141,-2.172],[3.283,-4.522]],
    margin: 0.7,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.26,0.65],[4.45,6.62,0.65],[7.63,9.79,0.65]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "scheepsbouwweg-54-amsterdam",
  name: "Scheepsbouwweg 54",
  description: "De gevel aan de waterzijde is circa 8,73 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-15_12-05-19_01411/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
