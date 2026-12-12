// Lange Leidsedwarsstraat 224 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170883",
  origin: [120921.04,486156.9],
  groundHeight: 43.685,
  groundSamplePoints: [[6.863,6.125],[7.716,5.212],[6.009,7.038],[7.63,6.842]],
  groundNapM: 0.695,
  parts: [
  {
    vertices: [
      [-7.531,-3.374,-0.55],
      [-2.325,1.273,-0.55],
      [4.168,7.023,-0.55],
      [7.584,3.372,-0.55],
      [-4.225,-7.079,-0.55],
      [-6.047,-5.037,-0.55],
      [-5.147,-1.247,-0.55],
      [-1.987,-5.101,-0.55],
      [-6.047,-5.037,9.038],
      [-6.047,-5.037,3.222],
      [-4.225,-7.079,9.133],
      [-1.987,-5.101,9.178],
      [4.168,7.023,11.902],
      [-2.325,1.273,11.859],
      [7.584,3.372,11.906],
      [-3.677,-3.04,11.841],
      [-3.677,-3.04,9.087],
      [-1.987,-5.101,11.843],
      [-7.531,-3.374,3.165],
      [-3.677,-3.04,3.387],
      [-5.147,-1.247,3.333],
      [-5.147,-1.247,11.84],
    ],
    faces: [
      [5,0,6],
      [3,1,2],
      [1,3,7],
      [7,4,5],
      [7,6,1],
      [6,7,5],
      [9,5,4],
      [9,10,8],
      [10,9,4],
      [10,4,7],
      [7,11,10],
      [1,13,2],
      [12,2,13],
      [2,12,3],
      [14,3,12],
      [15,16,11],
      [11,17,15],
      [18,0,5],
      [5,9,18],
      [9,8,19],
      [16,19,8],
      [11,7,3],
      [11,14,17],
      [14,11,3],
      [20,21,13],
      [1,6,20],
      [20,13,1],
      [0,18,6],
      [20,6,18],
      [16,20,19],
      [16,15,21],
      [20,16,21],
      [10,11,8],
      [16,8,11],
      [12,13,14],
      [17,14,13],
      [21,15,13],
      [17,13,15],
      [18,9,19],
      [19,20,18],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.584,3.377],[4.169,7.029]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.31,0.72],[5.39,7.86,0.58],[8.76,11.22,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 11.86,
    sill: true,
    ledge: 4.83,
  },
];

await canalBuilding(survey, facades, {
  slug: "lange-leidsedwarsstraat-224-amsterdam",
  name: "Lange Leidsedwarsstraat 224",
  description: "De gevel aan de waterzijde is circa 5,0 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_01294/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
