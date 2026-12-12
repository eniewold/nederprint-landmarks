// Egelantiersgracht 217 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174913",
  origin: [120336.61,487582.9],
  groundHeight: 43.535,
  groundSamplePoints: [[-4.628,13.047],[-2.535,13.789],[-6.722,12.304],[-4.98,14.036]],
  groundNapM: 0.545,
  parts: [
  {
    vertices: [
      [8.372,-10.305,-0.55],
      [-0.004,-13.267,-0.55],
      [-8.36,10.279,-0.55],
      [0.015,13.25,-0.55],
      [4.882,-0.468,-0.55],
      [-3.341,-3.863,-0.55],
      [0.015,13.25,10.873],
      [-8.36,10.279,10.838],
      [4.882,-0.468,10.765],
      [4.882,-0.468,7.442],
      [-3.341,-3.863,7.398],
      [-0.004,-13.267,7.182],
      [-3.341,-3.863,10.727],
      [8.372,-10.305,7.217],
    ],
    faces: [
      [2,3,4],
      [5,0,1],
      [5,2,4],
      [0,5,4],
      [2,7,3],
      [6,3,7],
      [3,6,9],
      [9,4,3],
      [8,9,6],
      [11,5,1],
      [5,11,10],
      [10,2,5],
      [10,12,7],
      [2,10,7],
      [11,1,0],
      [0,13,11],
      [12,10,9],
      [9,8,12],
      [4,9,13],
      [13,0,4],
      [6,7,8],
      [12,8,7],
      [10,11,13],
      [13,9,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.01,13.26],[-8.364,10.289]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.39,0.72],[4.58,6.86,0.65],[7.87,10.16,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.8,
    sill: false,
    ledge: 3.91,
  },
];

await canalBuilding(survey, facades, {
  slug: "egelantiersgracht-217-amsterdam",
  name: "Egelantiersgracht 217",
  description: "De gevel aan de waterzijde is circa 8,89 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241216_0911_Track09_Sphere_00010/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
