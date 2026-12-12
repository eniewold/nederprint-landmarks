// Wim Noordhoekkade 640 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012244101",
  origin: [129522.36,484520.58],
  groundHeight: 45.523,
  groundSamplePoints: [[5.905,3.468],[5.222,4.632],[6.588,2.305],[6.811,4.0]],
  groundNapM: 2.533,
  parts: [
  {
    vertices: [
      [-3.372,-5.117,-0.55],
      [-6.107,-0.461,-0.55],
      [3.376,5.112,-0.55],
      [6.107,0.458,-0.55],
      [-1.315,-3.908,-0.55],
      [-3.87,0.853,-0.55],
      [-3.87,0.853,8.935],
      [-3.87,0.853,6.022],
      [-1.315,-3.908,6.083],
      [-1.315,-3.908,8.94],
      [-6.107,-0.461,6.048],
      [3.376,5.112,9.04],
      [6.107,0.458,9.047],
      [-3.372,-5.117,6.107],
    ],
    faces: [
      [1,4,0],
      [4,1,5],
      [5,2,3],
      [4,5,3],
      [6,7,8],
      [8,9,6],
      [1,10,7],
      [7,5,1],
      [7,6,11],
      [2,5,7],
      [7,11,2],
      [2,11,3],
      [12,3,11],
      [8,4,3],
      [8,12,9],
      [12,8,3],
      [10,1,0],
      [0,13,10],
      [8,0,4],
      [0,8,13],
      [11,6,12],
      [9,12,6],
      [7,10,8],
      [13,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.107,0.458],[3.375,5.112]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.79,0.72],[3.98,5.66,0.65],[6.67,8.36,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.0,
    sill: false,
    ledge: 3.31,
  },
];

await canalBuilding(survey, facades, {
  slug: "wim-noordhoekkade-640-amsterdam",
  name: "Wim Noordhoekkade 640",
  description: "De gevel aan de waterzijde is circa 5,4 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_02516/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
