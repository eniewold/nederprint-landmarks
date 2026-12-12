// Jonas Daniël Meijerplein 52 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182036",
  origin: [122112.78,486634.01],
  groundHeight: 44.856,
  groundSamplePoints: [[1.174,-3.801],[3.572,-3.098],[-1.224,-4.503],[1.469,-4.808]],
  groundNapM: 1.866,
  parts: [
  {
    vertices: [
      [3.862,3.962,-0.55],
      [5.516,-0.865,-0.55],
      [4.628,-1.139,-0.55],
      [4.627,-1.372,-0.55],
      [-0.174,-2.793,-0.55],
      [-3.999,-3.896,-0.55],
      [-5.512,1.138,-0.55],
      [-4.753,-1.388,-0.55],
      [4.161,3.088,-0.55],
      [5.367,-0.431,-0.55],
      [-4.753,-1.388,16.688],
      [-3.999,-3.896,12.008],
      [-0.174,-2.793,12.124],
      [4.161,3.088,13.597],
      [3.862,3.962,11.94],
      [4.627,-1.372,12.333],
      [-5.512,1.138,11.954],
      [5.367,-0.431,13.612],
      [5.516,-0.865,12.793],
      [4.628,-1.139,12.735],
      [2.566,0.702,16.875],
    ],
    faces: [
      [4,0,8],
      [9,1,2],
      [2,3,4],
      [4,5,7],
      [0,4,6],
      [8,9,2],
      [6,4,7],
      [4,8,2],
      [11,7,5],
      [7,11,10],
      [11,5,4],
      [4,12,11],
      [0,14,8],
      [13,8,14],
      [12,4,3],
      [3,15,12],
      [6,16,14],
      [14,0,6],
      [8,13,9],
      [17,9,13],
      [9,17,18],
      [18,1,9],
      [19,2,1],
      [1,18,19],
      [2,19,15],
      [15,3,2],
      [16,6,7],
      [7,10,16],
      [17,13,20],
      [14,16,20],
      [20,13,14],
      [10,20,16],
      [12,10,11],
      [19,12,15],
      [19,18,17],
      [10,12,20],
      [20,12,19],
      [20,19,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.001,-3.91],[5.59,-1.1]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.81,3.33,0.72],[4.38,6.4,0.65],[7.16,9.18,0.65],[10.01,12.03,0.65]],
    depth: 0.26,
    arch: 0,
    crown: 12.95,
    sill: false,
    ledge: 3.57,
  },
];

await canalBuilding(survey, facades, {
  slug: "jonas-daniel-meijerplein-52-amsterdam",
  name: "Jonas Daniël Meijerplein 52",
  description: "De gevel aan de waterzijde is circa 9,99 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_02478/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
