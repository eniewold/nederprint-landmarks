// Jacob van Lennepkade 69 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012158452",
  origin: [120046.32,486519.09],
  groundHeight: 43.957,
  groundSamplePoints: [[-3.207,6.629],[-4.574,6.001],[-1.841,7.258],[-3.646,7.583]],
  groundNapM: 0.967,
  parts: [
  {
    vertices: [
      [-0.19,-6.63,-0.55],
      [-0.861,-5.259,-0.55],
      [-5.375,4.158,-0.55],
      [0.091,6.672,-0.55],
      [5.449,-4.02,-0.55],
      [-0.861,-5.259,15.875],
      [-0.19,-6.63,15.822],
      [5.449,-4.02,15.852],
      [-5.375,4.158,16.238],
      [0.091,6.672,16.267],
    ],
    faces: [
      [3,1,2],
      [1,3,4],
      [1,4,0],
      [6,1,0],
      [1,6,5],
      [6,0,4],
      [4,7,6],
      [5,2,1],
      [2,5,8],
      [2,8,3],
      [9,3,8],
      [3,9,7],
      [7,4,3],
      [5,6,7],
      [9,8,5],
      [5,7,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.09,6.66],[-5.376,4.146]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.54,0.72],[4.62,6.68,0.58],[7.58,9.64,0.58],[10.54,12.6,0.58],[13.5,15.55,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 16.19,
    sill: true,
    ledge: 4.06,
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-van-lennepkade-69-amsterdam",
  name: "Jacob van Lennepkade 69",
  description: "De gevel aan de waterzijde is circa 6,02 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_08-46-40_01108/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
