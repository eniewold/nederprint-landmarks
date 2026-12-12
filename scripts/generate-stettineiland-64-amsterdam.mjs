// Stettineiland 64 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012247649",
  origin: [120468.33,489716.21],
  groundHeight: 42.557,
  groundSamplePoints: [[-3.684,-3.084],[-4.656,-0.286]],
  groundNapM: -0.433,
  parts: [
  {
    vertices: [
      [-5.398,2.709,-0.55],
      [-1.718,5.794,-0.55],
      [5.394,-2.71,-0.55],
      [1.711,-5.791,-0.55],
      [-3.67,0.643,-0.55],
      [-0.015,3.757,-0.55],
      [2.787,0.406,-0.55],
      [-0.907,-2.66,-0.55],
      [-5.398,2.709,8.17],
      [-3.67,0.643,7.941],
      [-0.015,3.757,9.89],
      [-0.015,3.757,8.269],
      [-3.67,0.643,9.939],
      [-0.907,-2.66,13.754],
      [-1.718,5.794,8.495],
      [1.711,-5.791,10.009],
      [5.394,-2.71,10.031],
      [2.787,0.406,13.759],
    ],
    faces: [
      [5,0,1],
      [3,6,2],
      [6,3,7],
      [0,5,4],
      [4,6,7],
      [6,4,5],
      [9,0,4],
      [0,9,8],
      [9,12,11],
      [10,11,12],
      [9,4,7],
      [9,13,12],
      [13,9,7],
      [0,8,1],
      [14,1,8],
      [1,14,11],
      [11,5,1],
      [15,3,2],
      [2,16,15],
      [6,17,16],
      [16,2,6],
      [15,7,3],
      [7,15,13],
      [11,10,17],
      [6,5,11],
      [11,17,6],
      [8,9,11],
      [11,14,8],
      [16,17,15],
      [13,15,17],
      [12,13,17],
      [17,10,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.712,-5.794],[5.395,-2.713]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.27,0.72],[4.46,6.63,0.65],[7.64,9.82,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.46,
    sill: false,
    ledge: 3.79,
  },
];

await canalBuilding(survey, facades, {
  slug: "stettineiland-64-amsterdam",
  name: "Stettineiland 64",
  description: "De gevel aan de waterzijde is circa 4,8 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2018/06/21/TMX7316010203-000802/pano_0000_001034/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
