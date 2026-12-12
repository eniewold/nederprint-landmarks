// Stettineiland 81 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012249556",
  origin: [120491.45,489763.84],
  groundHeight: 42.915,
  groundSamplePoints: [[2.526,2.12],[-2.534,-2.115]],
  groundNapM: -0.075,
  parts: [
  {
    vertices: [
      [-5.195,3.174,-0.55],
      [-2.206,5.676,-0.55],
      [5.187,-3.164,-0.55],
      [2.196,-5.665,-0.55],
      [3.463,-1.103,-0.55],
      [0.33,-3.434,-0.55],
      [0.325,2.649,-0.55],
      [-2.668,0.152,-0.55],
      [-2.206,5.676,11.229],
      [-5.195,3.174,11.224],
      [-2.668,0.152,14.635],
      [0.33,-3.434,7.849],
      [0.33,-3.434,10.418],
      [0.325,2.649,14.646],
      [2.196,-5.665,7.743],
      [5.187,-3.164,7.686],
      [3.463,-1.103,7.784],
      [3.463,-1.103,10.232],
    ],
    faces: [
      [7,1,6],
      [4,2,3],
      [6,5,7],
      [1,7,0],
      [5,4,3],
      [4,5,6],
      [0,9,1],
      [8,1,9],
      [9,0,7],
      [7,10,9],
      [11,7,5],
      [11,12,10],
      [7,11,10],
      [1,8,6],
      [13,6,8],
      [14,5,3],
      [5,14,11],
      [15,3,2],
      [3,15,14],
      [4,16,15],
      [15,2,4],
      [17,11,16],
      [11,17,12],
      [6,13,16],
      [16,4,6],
      [17,16,13],
      [9,10,8],
      [13,8,10],
      [14,15,16],
      [16,11,14],
      [10,12,13],
      [17,13,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.206,5.673],[-5.194,3.171]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.73,0.72],[3.92,5.61,0.65],[6.62,8.31,0.65],[9.32,11.01,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.65,
    sill: false,
    ledge: 3.25,
  },
];

await canalBuilding(survey, facades, {
  slug: "stettineiland-81-amsterdam",
  name: "Stettineiland 81",
  description: "De gevel aan de waterzijde is circa 3,9 m breed met een uitstekende daklijst. Het model heeft 1 vensteras en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_29_07_20_07_00959/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
