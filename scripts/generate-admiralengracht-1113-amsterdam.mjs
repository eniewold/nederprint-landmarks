// Admiralengracht 11–13 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012077405",
  origin: [118922.4,486496.9],
  groundHeight: 43.827,
  groundSamplePoints: [[5.887,0.602],[5.499,4.444],[6.274,-3.24],[6.931,0.707]],
  groundNapM: 0.837,
  parts: [
  {
    vertices: [
      [-3.784,3.302,-0.55],
      [-4.194,7.372,-0.55],
      [3.769,8.142,-0.55],
      [5.319,-7.226,-0.55],
      [-2.677,-7.991,-0.55],
      [-3.002,-4.455,-0.55],
      [-4.723,-4.629,-0.55],
      [-4.859,-3.611,-0.55],
      [-5.11,-3.573,-0.55],
      [-5.786,3.099,-0.55],
      [-4.194,7.372,14.938],
      [-3.784,3.302,14.922],
      [3.769,8.142,15.018],
      [5.319,-7.226,14.959],
      [-5.786,3.099,14.902],
      [-2.677,-7.991,14.879],
      [-3.002,-4.455,14.893],
      [-4.859,-3.611,14.879],
      [-4.723,-4.629,14.875],
      [-5.11,-3.573,14.877],
    ],
    faces: [
      [0,1,2],
      [5,3,4],
      [5,6,7],
      [7,8,9],
      [0,3,5],
      [0,7,9],
      [3,0,2],
      [7,0,5],
      [11,1,0],
      [1,11,10],
      [1,10,2],
      [12,2,10],
      [2,12,13],
      [13,3,2],
      [9,14,0],
      [11,0,14],
      [15,4,3],
      [3,13,15],
      [15,5,4],
      [5,15,16],
      [18,7,6],
      [7,18,17],
      [18,6,5],
      [5,16,18],
      [19,9,8],
      [9,19,14],
      [19,8,7],
      [7,17,19],
      [11,14,17],
      [12,10,11],
      [15,13,16],
      [17,18,16],
      [19,17,14],
      [16,13,11],
      [11,17,16],
      [12,11,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.319,-7.217],[3.768,8.15]],
    margin: 0.24,
    bays: 7,
    entrance: 3,
    storeys: [[0.53,2.82,0.72],[4.01,5.82,0.65],[6.83,8.64,0.65],[9.65,11.47,0.65],[12.48,14.29,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.93,
    sill: false,
    ledge: 3.34,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-1113-amsterdam",
  name: "Admiralengracht 11–13",
  description: "De gevel aan de waterzijde is circa 15,45 m breed met een uitstekende daklijst. Het model heeft 7 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_26_10_36_44_00745/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
