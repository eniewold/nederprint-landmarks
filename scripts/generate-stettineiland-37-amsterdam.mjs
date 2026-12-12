// Stettineiland 37 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012247631",
  origin: [120388.23,489677.57],
  groundHeight: 43.371,
  groundSamplePoints: [[3.223,2.689],[4.03,3.361]],
  groundNapM: 0.381,
  parts: [
  {
    vertices: [
      [-5.873,2.595,-0.55],
      [-1.502,6.251,-0.55],
      [5.874,-2.598,-0.55],
      [1.499,-6.251,-0.55],
      [3.991,-0.339,-0.55],
      [0.227,-4.724,-0.55],
      [1.02,3.226,-0.55],
      [-3.356,-0.424,-0.55],
      [-5.873,2.595,10.562],
      [-3.356,-0.424,14.14],
      [0.227,-4.724,7.497],
      [1.499,-6.251,7.605],
      [0.227,-4.724,9.105],
      [-1.502,6.251,10.555],
      [5.874,-2.598,7.397],
      [-0.094,-3.751,9.962],
      [-0.094,-3.751,7.432],
      [3.991,-0.339,7.238],
      [3.991,-0.339,9.965],
      [1.02,3.226,14.14],
    ],
    faces: [
      [5,2,3],
      [6,0,1],
      [7,4,5],
      [2,5,4],
      [0,6,7],
      [4,7,6],
      [8,0,7],
      [7,9,8],
      [10,5,3],
      [3,11,10],
      [10,7,5],
      [10,12,9],
      [7,10,9],
      [0,8,13],
      [13,1,0],
      [14,3,2],
      [3,14,11],
      [18,16,17],
      [16,18,15],
      [4,17,2],
      [14,2,17],
      [16,15,12],
      [12,10,16],
      [1,13,6],
      [19,6,13],
      [6,19,17],
      [17,4,6],
      [18,17,19],
      [14,17,16],
      [10,11,14],
      [14,16,10],
      [8,9,19],
      [19,13,8],
      [9,12,15],
      [18,19,15],
      [9,15,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.502,6.249],[-5.872,2.593]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.57,0.72],[3.76,5.29,0.65],[6.3,7.82,0.65],[8.83,10.36,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.0,
    sill: false,
    ledge: 3.09,
  },
];

await canalBuilding(survey, facades, {
  slug: "stettineiland-37-amsterdam",
  name: "Stettineiland 37",
  description: "De gevel aan de waterzijde is circa 5,7 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_29_07_20_07_00931/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
