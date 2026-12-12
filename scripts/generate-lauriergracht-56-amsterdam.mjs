// Lauriergracht 56 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173920",
  origin: [120557.25,487216.91],
  groundHeight: 43.364,
  groundSamplePoints: [[2.139,-4.667],[1.366,-5.004],[2.911,-4.33],[2.558,-5.63]],
  groundNapM: 0.374,
  parts: [
  {
    vertices: [
      [3.145,-2.769,-0.55],
      [0.055,-4.117,-0.55],
      [-3.139,2.758,-0.55],
      [-0.035,4.073,-0.55],
      [-1.589,3.416,-0.55],
      [1.728,-3.386,-0.55],
      [-0.035,4.073,8.565],
      [-1.589,3.416,11.426],
      [-3.139,2.758,8.603],
      [0.055,-4.117,8.288],
      [3.145,-2.769,8.731],
      [1.728,-3.386,11.352],
    ],
    faces: [
      [1,2,4],
      [5,3,0],
      [5,1,4],
      [3,5,4],
      [4,7,6],
      [6,3,4],
      [9,2,1],
      [2,9,8],
      [2,8,4],
      [7,4,8],
      [3,6,0],
      [10,0,6],
      [9,1,5],
      [5,11,9],
      [10,5,0],
      [5,10,11],
      [8,11,7],
      [11,8,9],
      [6,7,10],
      [11,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.054,-4.103],[3.144,-2.756]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.81,3.68,0.72],[4.73,6.49,0.58],[7.06,8.82,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 9.55,
    sill: true,
    ledge: 3.92,
  },
];

await canalBuilding(survey, facades, {
  slug: "lauriergracht-56-amsterdam",
  name: "Lauriergracht 56",
  description: "De gevel aan de waterzijde is circa 3,37 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_01681/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
