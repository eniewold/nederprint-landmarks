// Singel 361 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171904",
  origin: [121028.52,486945.77],
  groundHeight: 43.619,
  groundSamplePoints: [[-9.202,-2.662],[-9.051,-1.467],[-9.353,-3.857],[-10.243,-2.53]],
  groundNapM: 0.629,
  parts: [
  {
    vertices: [
      [-8.164,-5.205,-0.55],
      [-7.56,-0.426,-0.55],
      [2.916,3.67,-0.55],
      [3.572,2.027,-0.55],
      [9.757,4.391,-0.55],
      [10.653,2.299,-0.55],
      [3.704,-0.472,-0.55],
      [2.739,3.601,-0.55],
      [-8.164,-5.205,13.025],
      [3.704,-0.472,9.779],
      [3.704,-0.472,12.752],
      [-7.56,-0.426,12.935],
      [9.757,4.391,10.023],
      [3.572,2.027,9.788],
      [10.653,2.299,10.043],
      [2.916,3.67,9.774],
      [2.739,3.601,9.767],
      [2.739,3.601,12.7],
    ],
    faces: [
      [6,0,1],
      [3,7,2],
      [3,4,5],
      [7,6,1],
      [6,7,3],
      [6,3,5],
      [9,0,6],
      [9,10,8],
      [0,9,8],
      [11,1,0],
      [0,8,11],
      [3,13,4],
      [12,4,13],
      [4,12,5],
      [14,5,12],
      [9,6,5],
      [5,14,9],
      [2,15,3],
      [13,3,15],
      [7,16,2],
      [15,2,16],
      [1,11,16],
      [16,7,1],
      [17,16,11],
      [16,17,9],
      [10,9,17],
      [13,15,16],
      [14,12,13],
      [13,16,9],
      [9,14,13],
      [11,8,10],
      [10,17,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-7.56,-0.442],[-8.165,-5.221]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.05,0.72],[4.24,6.24,0.65],[7.25,9.26,0.65],[10.27,12.27,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.91,
    sill: false,
    ledge: 3.57,
  },
];

await canalBuilding(survey, facades, {
  slug: "singel-361-amsterdam",
  name: "Singel 361",
  description: "De gevel aan de waterzijde is circa 4,82 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_01387/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
