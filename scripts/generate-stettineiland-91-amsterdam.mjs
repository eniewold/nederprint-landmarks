// Stettineiland 91 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012249561",
  origin: [120511.1,489780.56],
  groundHeight: 42.575,
  groundSamplePoints: [[1.446,4.836],[-5.016,-0.572]],
  groundNapM: -0.415,
  parts: [
  {
    vertices: [
      [-5.765,2.43,-0.55],
      [-1.376,6.107,-0.55],
      [5.766,-2.429,-0.55],
      [1.373,-6.103,-0.55],
      [3.954,-0.263,-0.55],
      [-0.669,-3.662,-0.55],
      [-3.236,-0.594,-0.55],
      [1.145,3.095,-0.55],
      [-5.765,2.43,10.229],
      [-3.236,-0.594,13.764],
      [-0.669,-3.662,8.132],
      [1.373,-6.103,8.003],
      [-0.669,-3.662,10.219],
      [-1.376,6.107,10.27],
      [5.766,-2.429,8.225],
      [3.954,-0.263,8.339],
      [3.954,-0.263,9.913],
      [1.145,3.095,13.792],
    ],
    faces: [
      [7,0,1],
      [3,4,2],
      [4,3,5],
      [0,7,6],
      [5,7,4],
      [7,5,6],
      [8,0,6],
      [6,9,8],
      [11,5,3],
      [5,11,10],
      [10,6,5],
      [10,12,9],
      [6,10,9],
      [0,8,1],
      [13,1,8],
      [11,3,2],
      [2,14,11],
      [4,15,14],
      [14,2,4],
      [16,10,15],
      [10,16,12],
      [7,17,15],
      [15,4,7],
      [16,15,17],
      [1,13,7],
      [17,7,13],
      [11,14,15],
      [15,10,11],
      [9,12,17],
      [16,17,12],
      [8,9,17],
      [17,13,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.375,6.104],[-5.765,2.427]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.34,0.72],[4.53,6.78,0.65],[7.79,10.03,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.67,
    sill: false,
    ledge: 3.86,
  },
];

await canalBuilding(survey, facades, {
  slug: "stettineiland-91-amsterdam",
  name: "Stettineiland 91",
  description: "De gevel aan de waterzijde is circa 5,73 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/360geo/recording_2024-10-16_06-25-31_02777/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
