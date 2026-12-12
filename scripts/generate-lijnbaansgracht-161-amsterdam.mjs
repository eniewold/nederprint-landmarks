// Lijnbaansgracht 161 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169713",
  origin: [120313.13,487047.39],
  groundHeight: 43.467,
  groundSamplePoints: [[-17.665,-7.83],[-17.222,-8.902],[-18.108,-6.758],[-18.635,-8.231]],
  groundNapM: 0.477,
  parts: [
  {
    vertices: [
      [12.788,9.264,-0.55],
      [15.271,3.258,-0.55],
      [-15.529,-9.471,-0.55],
      [-17.302,-5.182,-0.55],
      [-4.66,0.117,-0.55],
      [-4.912,0.717,-0.55],
      [1.667,3.473,-0.55],
      [1.264,4.434,-0.55],
      [15.271,3.258,12.766],
      [12.788,9.264,12.737],
      [1.264,4.434,12.614],
      [1.667,3.473,12.619],
      [-4.912,0.717,12.549],
      [-4.66,0.117,12.552],
      [-17.302,-5.182,12.417],
      [-15.529,-9.471,12.437],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [4,5,6],
      [6,7,0],
      [6,1,4],
      [1,6,0],
      [0,9,1],
      [8,1,9],
      [7,10,0],
      [9,0,10],
      [10,7,6],
      [6,11,10],
      [5,12,6],
      [11,6,12],
      [12,5,4],
      [4,13,12],
      [3,14,4],
      [13,4,14],
      [14,3,2],
      [2,15,14],
      [15,2,1],
      [1,8,15],
      [13,14,15],
      [11,12,13],
      [9,10,11],
      [15,8,13],
      [11,13,8],
      [9,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-17.303,-5.17],[-15.531,-9.459]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.34,0.72],[4.42,6.26,0.58],[7.16,9.0,0.58],[9.9,11.75,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 12.39,
    sill: true,
    ledge: 3.86,
  },
];

await canalBuilding(survey, facades, {
  slug: "lijnbaansgracht-161-amsterdam",
  name: "Lijnbaansgracht 161",
  description: "De gevel aan de waterzijde is circa 4,64 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_01754/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
