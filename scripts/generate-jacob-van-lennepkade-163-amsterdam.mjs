// Jacob van Lennepkade 163 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012160964",
  origin: [119405.89,486248.35],
  groundHeight: 43.925,
  groundSamplePoints: [[-3.234,8.064],[-2.149,8.481],[-4.318,7.646],[-3.611,9.043]],
  groundNapM: 0.935,
  parts: [
  {
    vertices: [
      [-4.919,5.957,-0.55],
      [-0.581,7.627,-0.55],
      [5.174,-7.325,-0.55],
      [2.961,-8.177,-0.55],
      [1.847,-5.283,-0.55],
      [-0.283,-6.101,-0.55],
      [4.529,-5.651,-0.55],
      [2.145,-6.055,-0.55],
      [-0.581,7.627,15.507],
      [-4.919,5.957,15.511],
      [-0.283,-6.101,15.078],
      [1.847,-5.283,15.076],
      [2.961,-8.177,12.386],
      [5.174,-7.325,12.546],
      [2.145,-6.055,12.573],
      [2.145,-6.055,15.048],
      [2.791,-6.281,15.033],
      [2.791,-6.281,12.572],
      [2.887,-5.586,12.645],
      [2.887,-5.586,15.053],
      [4.529,-5.651,15.03],
      [4.529,-5.651,12.694],
    ],
    faces: [
      [6,2,3],
      [4,5,0],
      [4,1,6],
      [6,3,7],
      [1,4,0],
      [6,7,4],
      [0,9,8],
      [8,1,0],
      [10,0,5],
      [0,10,9],
      [11,5,4],
      [5,11,10],
      [12,3,2],
      [2,13,12],
      [14,4,7],
      [14,15,11],
      [4,14,11],
      [18,19,16],
      [16,17,18],
      [16,14,17],
      [14,16,15],
      [1,8,21],
      [21,6,1],
      [20,21,8],
      [12,7,3],
      [7,12,14],
      [6,21,13],
      [13,2,6],
      [19,18,21],
      [21,20,19],
      [12,13,17],
      [17,14,12],
      [21,18,17],
      [21,17,13],
      [15,16,19],
      [9,10,11],
      [20,8,11],
      [11,15,19],
      [9,11,8],
      [11,19,20],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.58,7.638],[-4.918,5.969]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.93,0.72],[4.12,6.04,0.65],[7.05,8.96,0.65],[9.97,11.89,0.65],[12.9,14.82,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.46,
    sill: false,
    ledge: 3.45,
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-van-lennepkade-163-amsterdam",
  name: "Jacob van Lennepkade 163",
  description: "De gevel aan de waterzijde is circa 4,65 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_10-03-10_00417/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
