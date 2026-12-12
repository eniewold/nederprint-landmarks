// Kerkstraat 4 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174663",
  origin: [120719.4,486597.98],
  groundHeight: 43.89,
  groundSamplePoints: [[6.65,6.407],[5.553,7.545],[7.747,5.27],[7.406,7.136]],
  groundNapM: 0.9,
  parts: [
  {
    vertices: [
      [7.874,3.18,-0.55],
      [-3.509,-7.77,-0.55],
      [-7.856,-3.196,-0.55],
      [3.485,7.731,-0.55],
      [3.519,7.662,-0.55],
      [-7.091,-2.46,-0.55],
      [-7.237,-3.847,-0.55],
      [3.519,7.662,11.69],
      [3.485,7.731,11.689],
      [7.874,3.18,11.739],
      [-6.485,-3.023,11.768],
      [-6.485,-3.023,5.128],
      [-7.237,-3.847,6.13],
      [-7.237,-3.847,11.774],
      [-3.509,-7.77,11.816],
      [-7.856,-3.196,6.116],
      [-7.091,-2.46,5.161],
      [-7.091,-2.46,11.761],
    ],
    faces: [
      [5,3,4],
      [5,0,1],
      [6,2,5],
      [0,5,4],
      [1,6,5],
      [3,8,4],
      [7,4,8],
      [4,7,0],
      [9,0,7],
      [10,11,12],
      [12,13,10],
      [12,6,1],
      [12,14,13],
      [14,12,1],
      [15,2,6],
      [6,12,15],
      [16,17,8],
      [3,5,16],
      [16,8,3],
      [9,1,0],
      [1,9,14],
      [10,16,11],
      [16,10,17],
      [2,15,16],
      [16,5,2],
      [7,8,17],
      [14,9,10],
      [10,13,14],
      [7,17,10],
      [7,10,9],
      [12,11,15],
      [16,15,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.873,3.195],[3.484,7.745]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,4.24,0.72],[5.32,7.72,0.58],[8.62,11.02,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 11.66,
    sill: true,
    ledge: 4.76,
  },
];

await canalBuilding(survey, facades, {
  slug: "kerkstraat-4-amsterdam",
  name: "Kerkstraat 4",
  description: "De gevel aan de waterzijde is circa 6,32 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_00148/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
