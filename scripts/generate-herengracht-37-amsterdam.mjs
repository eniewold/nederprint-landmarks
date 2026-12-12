// Herengracht 37 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168213",
  origin: [121264.42,487951.4],
  groundHeight: 43.58,
  groundSamplePoints: [[-7.779,5.375],[-8.575,4.032],[-6.982,6.718],[-8.682,5.911]],
  groundNapM: 0.59,
  parts: [
  {
    vertices: [
      [-8.21,1.994,-0.55],
      [-5.023,7.367,-0.55],
      [8.2,-1.99,-0.55],
      [5.042,-7.383,-0.55],
      [6.69,-4.569,-0.55],
      [3.009,-5.945,-0.55],
      [0.597,-4.238,-0.55],
      [-6.632,4.654,-0.55],
      [-6.632,4.654,20.484],
      [-8.21,1.994,15.517],
      [3.009,-5.945,15.329],
      [5.042,-7.383,15.296],
      [6.69,-4.569,20.533],
      [0.597,-4.238,15.37],
      [0.597,-4.238,19.027],
      [3.009,-5.945,18.99],
      [4.504,-4.177,19.041],
      [1.904,-2.34,19.081],
      [8.2,-1.99,15.689],
      [-5.023,7.367,15.367],
    ],
    faces: [
      [5,4,3],
      [4,5,6],
      [6,0,7],
      [6,1,2],
      [4,6,2],
      [1,6,7],
      [9,7,0],
      [7,9,8],
      [11,5,3],
      [5,11,10],
      [4,12,11],
      [11,3,4],
      [13,0,6],
      [0,13,9],
      [10,6,5],
      [13,15,14],
      [6,10,13],
      [15,13,10],
      [10,16,15],
      [13,14,17],
      [1,19,2],
      [18,2,19],
      [19,1,7],
      [7,8,19],
      [2,18,4],
      [12,4,18],
      [15,16,17],
      [17,14,15],
      [8,9,13],
      [16,10,11],
      [8,13,17],
      [16,11,12],
      [12,8,17],
      [17,16,12],
      [19,8,12],
      [12,18,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.024,7.373],[-8.211,2.0]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.58,0.72],[4.66,6.76,0.58],[7.66,9.75,0.58],[10.65,12.74,0.58],[13.64,15.74,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 16.38,
    sill: true,
    ledge: 4.1,
    top: {"center":3.12,"width":5.17,"peak":20.36,"eave":16.23,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "herengracht-37-amsterdam",
  name: "Herengracht 37",
  description: "De gevel aan de waterzijde is circa 6,25 m breed met tuitgevel. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_00860/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
