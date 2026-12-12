// Prinsengracht 30 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176690",
  origin: [120887.41,487978.43],
  groundHeight: 43.633,
  groundSamplePoints: [[6.349,-3.711],[6.903,-2.745],[5.794,-4.677],[7.26,-4.234]],
  groundNapM: 0.643,
  parts: [
  {
    vertices: [
      [-6.324,1.137,-0.55],
      [-4.181,4.831,-0.55],
      [-4.069,4.919,-0.55],
      [6.286,-1.095,-0.55],
      [4.069,-4.959,-0.55],
      [-4.408,0.125,-0.55],
      [-4.461,0.035,-0.55],
      [-5.243,0.497,-0.55],
      [-3.262,4.451,-0.55],
      [-4.181,4.831,8.376],
      [-6.324,1.137,8.26],
      [-5.243,0.497,8.319],
      [-3.262,4.451,13.879],
      [-3.262,4.451,8.426],
      [-5.243,0.497,13.851],
      [-4.069,4.919,8.382],
      [-4.461,0.035,13.857],
      [-4.408,0.125,13.858],
      [4.069,-4.959,13.921],
      [6.286,-1.095,13.95],
    ],
    faces: [
      [5,6,7],
      [7,0,1],
      [1,2,8],
      [5,3,4],
      [8,7,1],
      [3,5,8],
      [7,8,5],
      [10,1,0],
      [1,10,9],
      [10,0,7],
      [7,11,10],
      [14,13,11],
      [13,14,12],
      [1,9,2],
      [15,2,9],
      [5,17,16],
      [16,6,5],
      [11,7,6],
      [11,16,14],
      [16,11,6],
      [17,5,4],
      [4,18,17],
      [3,19,18],
      [18,4,3],
      [13,12,19],
      [3,8,13],
      [13,19,3],
      [2,15,8],
      [13,8,15],
      [17,18,19],
      [14,16,17],
      [19,12,17],
      [14,17,12],
      [10,11,9],
      [15,9,13],
      [13,9,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.069,-4.971],[6.287,-1.107]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.29,0.72],[4.48,6.73,0.65],[7.74,9.99,0.65],[11.0,13.25,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.89,
    sill: false,
    ledge: 3.81,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-30-amsterdam",
  name: "Prinsengracht 30",
  description: "De gevel aan de waterzijde is circa 4,46 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_01878/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
