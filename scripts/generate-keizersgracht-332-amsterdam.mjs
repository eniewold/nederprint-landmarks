// Keizersgracht 332 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012253891",
  origin: [120739.56,486994.99],
  groundHeight: 43.747,
  groundSamplePoints: [[10.083,-0.684],[10.204,0.912],[9.962,-2.28],[11.13,-0.763]],
  groundNapM: 0.757,
  parts: [
  {
    vertices: [
      [-8.979,-2.554,-0.55],
      [-8.618,3.753,-0.55],
      [8.98,2.625,-0.55],
      [8.646,-2.124,-0.55],
      [8.496,-3.758,-0.55],
      [-7.418,-2.662,-0.55],
      [-7.197,3.662,-0.55],
      [6.83,-3.644,-0.55],
      [7.35,2.73,-0.55],
      [-7.418,-2.662,18.609],
      [-7.418,-2.662,11.764],
      [6.83,-3.644,18.823],
      [8.646,-2.124,15.987],
      [8.98,2.625,16.065],
      [7.35,2.73,18.807],
      [8.496,-3.758,16.018],
      [-7.197,3.662,18.588],
      [-7.197,3.662,11.79],
      [-8.979,-2.554,12.29],
      [-8.618,3.753,12.267],
    ],
    faces: [
      [8,7,5],
      [6,0,1],
      [5,6,8],
      [8,2,3],
      [7,3,4],
      [0,6,5],
      [7,8,3],
      [10,5,7],
      [10,11,9],
      [11,10,7],
      [2,13,12],
      [12,3,2],
      [8,14,13],
      [13,2,8],
      [3,12,4],
      [15,4,12],
      [15,7,4],
      [7,15,11],
      [9,17,10],
      [17,9,16],
      [10,0,5],
      [0,10,18],
      [17,16,14],
      [8,6,17],
      [17,14,8],
      [1,19,17],
      [17,6,1],
      [19,1,0],
      [0,18,19],
      [13,14,12],
      [15,12,11],
      [11,12,14],
      [9,11,14],
      [14,16,9],
      [10,17,18],
      [19,18,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[8.495,-3.774],[8.979,2.61]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.21,0.72],[4.4,6.6,0.65],[7.61,9.81,0.65],[10.82,13.03,0.65],[14.04,16.24,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 16.88,
    sill: false,
    ledge: 3.73,
  },
];

await canalBuilding(survey, facades, {
  slug: "keizersgracht-332-amsterdam",
  name: "Keizersgracht 332",
  description: "De gevel aan de waterzijde is circa 6,4 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_00765/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
