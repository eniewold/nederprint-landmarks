// Moestuinlaan 31 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012069876",
  origin: [121950.35,491424.37],
  groundHeight: 44.446,
  groundSamplePoints: [[-3.109,4.11],[-1.709,5.167],[-4.51,3.053],[-3.742,4.948]],
  groundNapM: 1.456,
  parts: [
  {
    vertices: [
      [0.506,5.162,-0.55],
      [5.091,-0.902,-0.55],
      [-0.512,-5.131,-0.55],
      [-5.097,0.933,-0.55],
      [4.288,-1.508,-0.55],
      [-2.659,-2.292,-0.55],
      [5.091,-0.902,9.207],
      [0.506,5.162,9.194],
      [4.288,-1.508,9.205],
      [4.288,-1.508,12.007],
      [0.556,3.792,9.194],
      [0.556,3.792,12.003],
      [-5.097,0.933,9.175],
      [-1.254,2.992,11.978],
      [-1.254,2.992,9.188],
      [-2.659,-2.292,9.182],
      [-2.659,-2.292,11.925],
      [-0.512,-5.131,11.928],
    ],
    faces: [
      [0,1,4],
      [4,2,5],
      [5,3,0],
      [0,4,5],
      [0,7,1],
      [6,1,7],
      [8,4,1],
      [1,6,8],
      [10,11,8],
      [9,8,11],
      [3,12,0],
      [7,0,12],
      [16,14,15],
      [14,16,13],
      [8,2,4],
      [8,9,17],
      [2,8,17],
      [12,3,5],
      [5,15,12],
      [15,5,2],
      [15,17,16],
      [17,15,2],
      [14,13,10],
      [11,10,13],
      [12,15,14],
      [8,6,10],
      [7,12,14],
      [7,10,6],
      [7,14,10],
      [17,9,16],
      [13,16,9],
      [11,13,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.505,5.147],[-5.097,0.918]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.83,0.72],[4.02,5.76,0.65],[6.77,8.5,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.14,
    sill: false,
    ledge: 3.35,
  },
];

await canalBuilding(survey, facades, {
  slug: "moestuinlaan-31-amsterdam",
  name: "Moestuinlaan 31",
  description: "De gevel aan de waterzijde is circa 7,02 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-15_12-05-19_02088/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
