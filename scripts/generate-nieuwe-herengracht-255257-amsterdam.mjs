// Nieuwe Herengracht 255–257 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181521",
  origin: [122515.84,486989.88],
  groundHeight: 43.894,
  groundSamplePoints: [[4.774,-4.791],[4.035,-5.575],[5.513,-4.006],[5.538,-5.511]],
  groundNapM: 0.904,
  parts: [
  {
    vertices: [
      [-3.881,0.369,-0.55],
      [-2.216,2.146,-0.55],
      [-5.365,5.101,-0.55],
      [-4.084,6.465,-0.55],
      [5.27,-2.31,-0.55],
      [2.313,-5.448,-0.55],
      [-1.157,3.72,-0.55],
      [3.859,-3.807,-0.55],
      [-2.356,1.997,-0.55],
      [-2.256,2.184,-0.55],
      [2.313,-5.448,7.676],
      [3.859,-3.807,11.29],
      [-2.356,1.997,11.207],
      [-3.881,0.369,7.629],
      [-2.216,2.146,10.886],
      [5.27,-2.31,8.061],
      [-2.256,2.184,10.885],
      [-2.256,2.184,6.842],
      [-1.157,3.72,7.945],
      [-1.157,3.72,6.908],
      [-5.365,5.101,6.819],
      [-4.084,6.465,6.886],
    ],
    faces: [
      [1,4,7],
      [8,5,0],
      [7,8,1],
      [6,2,3],
      [4,1,6],
      [5,8,7],
      [2,6,9],
      [9,6,1],
      [7,11,10],
      [10,5,7],
      [13,8,0],
      [8,13,12],
      [14,1,8],
      [8,12,14],
      [13,0,5],
      [5,10,13],
      [4,15,7],
      [11,7,15],
      [17,9,1],
      [17,14,16],
      [14,17,1],
      [18,19,17],
      [17,16,18],
      [20,2,9],
      [9,17,20],
      [19,18,15],
      [4,6,19],
      [19,15,4],
      [3,21,6],
      [19,6,21],
      [20,3,2],
      [3,20,21],
      [12,10,11],
      [10,12,13],
      [12,11,14],
      [18,16,14],
      [14,11,18],
      [15,18,11],
      [17,19,20],
      [21,20,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.313,-5.434],[5.269,-2.296]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.72,0.72],[3.91,5.54,0.65],[6.55,8.17,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.81,
    sill: false,
    ledge: 3.24,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-herengracht-255257-amsterdam",
  name: "Nieuwe Herengracht 255–257",
  description: "De gevel aan de waterzijde is circa 4,31 m breed met een uitstekende daklijst. Het model heeft 1 vensteras en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_06-21-49_01457/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
