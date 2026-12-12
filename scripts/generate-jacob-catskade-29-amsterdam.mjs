// Jacob Catskade 29 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167114",
  origin: [120303.66,488255.99],
  groundHeight: 43.354,
  groundSamplePoints: [[-2.702,7.058],[-4.1,6.514],[-1.304,7.601],[-3.082,8.036]],
  groundNapM: 0.364,
  parts: [
  {
    vertices: [
      [5.023,-4.753,-0.55],
      [-0.585,-6.89,-0.55],
      [-5.01,4.714,-0.55],
      [-4.911,4.751,-0.55],
      [0.584,6.889,-0.55],
      [0.584,6.889,16.771],
      [-4.911,4.751,16.763],
      [-5.01,4.714,16.763],
      [-0.585,-6.89,15.973],
      [5.023,-4.753,15.979],
    ],
    faces: [
      [3,1,2],
      [3,4,0],
      [1,3,0],
      [3,6,4],
      [5,4,6],
      [2,7,6],
      [6,3,2],
      [8,2,1],
      [2,8,7],
      [4,5,9],
      [9,0,4],
      [8,1,0],
      [0,9,8],
      [6,7,8],
      [9,5,6],
      [6,8,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.584,6.887],[-5.009,4.712]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.66,4.12,0.72],[4.9,7.86,0.65],[8.87,11.82,0.65],[12.83,15.79,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 16.71,
    sill: false,
    ledge: 4.51,
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-catskade-29-amsterdam",
  name: "Jacob Catskade 29",
  description: "De gevel aan de waterzijde is circa 6,0 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_08-56-14_00329/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
