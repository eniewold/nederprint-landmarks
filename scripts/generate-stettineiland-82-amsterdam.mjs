// Stettineiland 82 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012249609",
  origin: [120505.23,489747.36],
  groundHeight: 42.975,
  groundSamplePoints: [[-2.53,-2.118],[2.529,2.119]],
  groundNapM: -0.015,
  parts: [
  {
    vertices: [
      [-5.176,3.155,-0.55],
      [-2.186,5.655,-0.55],
      [5.171,-3.142,-0.55],
      [2.187,-5.652,-0.55],
      [-0.598,3.756,-0.55],
      [-3.598,1.267,-0.55],
      [2.582,-0.046,-0.55],
      [-0.414,-2.54,-0.55],
      [-2.186,5.655,7.719],
      [-5.176,3.155,7.701],
      [-3.598,1.267,7.682],
      [2.582,-0.046,14.59],
      [-0.598,3.756,7.7],
      [-0.598,3.756,10.152],
      [-3.598,1.267,10.122],
      [-0.414,-2.54,14.565],
      [2.187,-5.652,10.919],
      [5.171,-3.142,10.962],
    ],
    faces: [
      [7,2,3],
      [1,5,0],
      [5,1,4],
      [2,7,6],
      [5,4,7],
      [6,7,4],
      [0,9,1],
      [8,1,9],
      [10,0,5],
      [0,10,9],
      [12,13,11],
      [6,4,12],
      [12,11,6],
      [10,14,12],
      [13,12,14],
      [10,5,7],
      [10,15,14],
      [15,10,7],
      [16,3,2],
      [2,17,16],
      [16,7,3],
      [7,16,15],
      [6,11,17],
      [17,2,6],
      [1,8,12],
      [12,4,1],
      [11,13,15],
      [14,15,13],
      [15,16,17],
      [17,11,15],
      [9,10,8],
      [12,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.188,-5.655],[5.172,-3.146]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.66,0.72],[3.85,5.47,0.65],[6.48,8.09,0.65],[9.1,10.72,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.36,
    sill: false,
    ledge: 3.18,
  },
];

await canalBuilding(survey, facades, {
  slug: "stettineiland-82-amsterdam",
  name: "Stettineiland 82",
  description: "De gevel aan de waterzijde is circa 3,9 m breed met een uitstekende daklijst. Het model heeft 1 vensteras en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_29_07_20_07_00977/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
