// Marnixkade 3 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172803",
  origin: [120592.5,488536.54],
  groundHeight: 43.737,
  groundSamplePoints: [[-4.847,2.331],[-4.312,3.692],[-5.382,0.969],[-5.824,2.714]],
  groundNapM: 0.747,
  parts: [
  {
    vertices: [
      [-2.52,4.563,-0.55],
      [2.863,2.446,-0.55],
      [1.581,-0.863,-0.55],
      [5.51,-2.426,-0.55],
      [4.685,-4.554,-0.55],
      [-4.66,-0.883,-0.55],
      [2.863,2.446,16.476],
      [-2.52,4.563,16.322],
      [1.581,-0.863,16.294],
      [-4.66,-0.883,16.022],
      [5.51,-2.426,16.406],
      [4.685,-4.554,16.29],
    ],
    faces: [
      [0,1,2],
      [2,3,4],
      [5,0,2],
      [2,4,5],
      [0,7,1],
      [6,1,7],
      [1,6,8],
      [8,2,1],
      [9,0,5],
      [0,9,7],
      [2,8,3],
      [10,3,8],
      [9,5,4],
      [4,11,9],
      [3,10,11],
      [11,4,3],
      [6,7,8],
      [11,10,8],
      [9,8,7],
      [9,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.521,4.56],[-4.66,-0.886]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,4.11,0.72],[5.3,8.09,0.65],[8.54,11.33,0.65],[12.34,15.13,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 16.05,
    sill: false,
    ledge: 4.35,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixkade-3-amsterdam",
  name: "Marnixkade 3",
  description: "De gevel aan de waterzijde is circa 5,85 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_02243/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
