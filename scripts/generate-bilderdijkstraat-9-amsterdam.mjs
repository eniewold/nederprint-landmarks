// Bilderdijkstraat 9 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012161568",
  origin: [119875.57,487264.86],
  groundHeight: 44.501,
  groundSamplePoints: [[-7.504,3.086],[-6.935,4.485],[-8.072,1.687],[-8.476,3.481]],
  groundNapM: 1.511,
  parts: [
  {
    vertices: [
      [5.114,-5.367,-0.55],
      [-7.39,-0.223,-0.55],
      [-5.115,5.374,-0.55],
      [7.412,0.217,-0.55],
      [-7.39,-0.223,17.284],
      [5.832,0.867,-0.55],
      [3.482,-4.695,-0.55],
      [3.482,-4.695,17.131],
      [3.482,-4.695,15.68],
      [5.832,0.867,15.736],
      [5.832,0.867,17.21],
      [5.114,-5.367,14.041],
      [-5.115,5.374,17.364],
      [7.412,0.217,14.149],
    ],
    faces: [
      [5,3,0],
      [6,1,2],
      [6,5,0],
      [5,6,2],
      [9,10,7],
      [7,8,9],
      [11,6,0],
      [6,11,8],
      [4,2,1],
      [2,4,12],
      [8,1,6],
      [8,7,4],
      [1,8,4],
      [3,13,11],
      [11,0,3],
      [5,9,13],
      [13,3,5],
      [2,12,9],
      [9,5,2],
      [10,9,12],
      [8,11,9],
      [13,9,11],
      [4,7,12],
      [10,12,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.116,5.376],[-7.39,-0.22]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.72,0.72],[3.91,5.65,0.65],[6.66,8.39,0.65],[9.4,11.13,0.65],[12.14,13.87,0.65],[14.88,16.62,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 17.26,
    sill: false,
    ledge: 3.24,
  },
];

await canalBuilding(survey, facades, {
  slug: "bilderdijkstraat-9-amsterdam",
  name: "Bilderdijkstraat 9",
  description: "De gevel aan de waterzijde is circa 6,04 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 6 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_08-56-14_00980/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
