// Jacob van Lennepkade 386 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012159757",
  origin: [119073.84,486187.04],
  groundHeight: 44.316,
  groundSamplePoints: [[2.695,-6.835],[3.666,-6.461],[1.724,-7.209],[3.072,-7.815]],
  groundNapM: 1.326,
  parts: [
  {
    vertices: [
      [0.27,-6.33,-0.55],
      [-4.27,5.504,-0.55],
      [-2.303,6.258,-0.55],
      [-1.782,4.902,-0.55],
      [0.132,5.636,-0.55],
      [4.153,-4.836,-0.55],
      [-3.598,3.75,-0.55],
      [0.362,5.037,-0.55],
      [-1.782,4.902,15.412],
      [-2.303,6.258,14.027],
      [0.132,5.636,15.322],
      [-4.27,5.504,14.12],
      [-3.598,3.75,15.911],
      [0.27,-6.33,16.134],
      [4.153,-4.836,16.152],
      [0.362,5.037,15.934],
    ],
    faces: [
      [3,1,2],
      [3,4,7],
      [7,5,0],
      [1,3,6],
      [6,7,0],
      [7,6,3],
      [2,9,3],
      [8,3,9],
      [3,8,10],
      [10,4,3],
      [11,1,6],
      [6,12,11],
      [1,11,9],
      [9,2,1],
      [12,6,0],
      [0,13,12],
      [13,0,5],
      [5,14,13],
      [7,15,5],
      [14,5,15],
      [4,10,7],
      [15,7,10],
      [12,13,15],
      [14,15,13],
      [9,11,8],
      [15,10,8],
      [12,8,11],
      [12,15,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.269,-6.322],[4.152,-4.828]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.73,3.25,0.72],[4.37,6.41,0.65],[7.26,9.3,0.65],[10.09,12.13,0.65],[13.13,15.17,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 16.09,
    sill: false,
    ledge: 3.57,
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-van-lennepkade-386-amsterdam",
  name: "Jacob van Lennepkade 386",
  description: "De gevel aan de waterzijde is circa 4,16 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_07-49-05_01541/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
