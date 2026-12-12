// Singel 351–353 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176319",
  origin: [121027.09,486966.32],
  groundHeight: 43.555,
  groundSamplePoints: [[-4.304,-0.338],[-4.604,-2.874],[-4.003,2.199],[-5.346,-0.214]],
  groundNapM: 0.565,
  parts: [
  {
    vertices: [
      [-2.361,4.593,-0.55],
      [3.831,3.905,-0.55],
      [2.963,-2.776,-0.55],
      [-3.563,-5.554,-0.55],
      [0.201,4.308,-0.55],
      [1.814,4.129,-0.55],
      [0.836,-3.681,-0.55],
      [-0.891,-4.416,-0.55],
      [3.831,3.905,11.945],
      [1.814,4.129,14.802],
      [2.963,-2.776,11.976],
      [-2.361,4.593,11.334],
      [-3.563,-5.554,11.405],
      [-0.891,-4.416,14.818],
      [0.836,-3.681,14.787],
      [0.201,4.308,14.835],
    ],
    faces: [
      [6,0,4],
      [2,5,1],
      [4,2,6],
      [0,7,3],
      [2,4,5],
      [0,6,7],
      [5,9,8],
      [8,1,5],
      [1,8,2],
      [10,2,8],
      [11,0,3],
      [3,12,11],
      [12,3,7],
      [7,13,12],
      [10,6,2],
      [6,10,14],
      [14,7,6],
      [7,14,13],
      [0,11,4],
      [15,4,11],
      [4,15,9],
      [9,5,4],
      [13,11,12],
      [11,13,15],
      [15,13,14],
      [14,9,15],
      [10,8,9],
      [9,14,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.362,4.577],[-3.564,-5.57]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,2.82,0.72],[4.01,5.8,0.65],[6.81,8.59,0.65],[9.6,11.39,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.03,
    sill: false,
    ledge: 3.34,
  },
];

await canalBuilding(survey, facades, {
  slug: "singel-351353-amsterdam",
  name: "Singel 351–353",
  description: "De gevel aan de waterzijde is circa 10,22 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_01392/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
