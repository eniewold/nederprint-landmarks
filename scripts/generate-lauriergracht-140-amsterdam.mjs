// Lauriergracht 140 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174288",
  origin: [120323.52,487131.14],
  groundHeight: 43.392,
  groundSamplePoints: [[6.256,-15.135],[7.503,-14.618],[5.008,-15.652],[6.658,-16.105]],
  groundNapM: 0.402,
  parts: [
  {
    vertices: [
      [8.236,-12.867,-0.55],
      [3.245,-14.933,-0.55],
      [-8.231,12.861,-0.55],
      [-3.227,14.895,-0.55],
      [0.791,5.166,-0.55],
      [-4.058,2.756,-0.55],
      [-3.227,14.895,4.141],
      [-8.231,12.861,4.093],
      [0.791,5.166,4.107],
      [-4.058,2.756,4.058],
      [0.791,5.166,15.108],
      [-4.058,2.756,15.121],
      [3.245,-14.933,15.199],
      [8.236,-12.867,15.188],
    ],
    faces: [
      [2,3,4],
      [5,0,1],
      [5,2,4],
      [0,5,4],
      [2,7,3],
      [6,3,7],
      [3,6,8],
      [8,4,3],
      [9,2,5],
      [2,9,7],
      [9,11,8],
      [10,8,11],
      [9,5,1],
      [9,12,11],
      [12,9,1],
      [13,1,0],
      [1,13,12],
      [8,10,13],
      [0,4,8],
      [8,13,0],
      [6,7,8],
      [9,8,7],
      [11,12,13],
      [13,10,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.244,-14.921],[8.234,-12.854]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.5,2.84,0.72],[4.24,6.1,0.65],[7.2,9.06,0.65],[10.07,11.92,0.65],[12.93,14.79,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.15,
    sill: false,
    ledge: 3.39,
  },
];

await canalBuilding(survey, facades, {
  slug: "lauriergracht-140-amsterdam",
  name: "Lauriergracht 140",
  description: "De gevel aan de waterzijde is circa 5,4 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_01335/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
