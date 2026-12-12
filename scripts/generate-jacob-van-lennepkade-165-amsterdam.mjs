// Jacob van Lennepkade 165 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012153740",
  origin: [119401.32,486246.6],
  groundHeight: 43.942,
  groundSamplePoints: [[-3.003,8.144],[-1.918,8.562],[-4.089,7.727],[-3.38,9.124]],
  groundNapM: 0.952,
  parts: [
  {
    vertices: [
      [-4.69,6.038,-0.55],
      [-0.349,7.707,-0.55],
      [4.287,-4.351,-0.55],
      [2.161,-5.17,-0.55],
      [3.274,-8.063,-0.55],
      [1.062,-8.915,-0.55],
      [2.466,-5.963,-0.55],
      [0.171,-6.596,-0.55],
      [-0.349,7.707,15.511],
      [-4.69,6.038,15.459],
      [0.171,-6.596,15.007],
      [0.171,-6.596,12.501],
      [2.466,-5.963,12.485],
      [2.466,-5.963,15.026],
      [2.161,-5.17,15.054],
      [4.287,-4.351,15.079],
      [1.062,-8.915,12.435],
      [3.274,-8.063,12.425],
    ],
    faces: [
      [3,1,2],
      [6,4,5],
      [1,3,0],
      [7,6,5],
      [7,0,3],
      [6,7,3],
      [0,9,1],
      [8,1,9],
      [10,11,12],
      [12,13,10],
      [3,14,12],
      [12,6,3],
      [13,12,14],
      [14,3,2],
      [2,15,14],
      [1,8,15],
      [15,2,1],
      [17,5,4],
      [5,17,16],
      [11,0,7],
      [11,10,9],
      [0,11,9],
      [16,7,5],
      [7,16,11],
      [6,12,17],
      [17,4,6],
      [15,8,14],
      [10,13,14],
      [9,14,8],
      [9,10,14],
      [11,16,12],
      [17,12,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.348,7.719],[-4.689,6.049]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.92,0.72],[4.11,6.02,0.65],[7.03,8.94,0.65],[9.95,11.86,0.65],[12.87,14.78,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.42,
    sill: false,
    ledge: 3.44,
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-van-lennepkade-165-amsterdam",
  name: "Jacob van Lennepkade 165",
  description: "De gevel aan de waterzijde is circa 4,65 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_10-03-10_00416/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
