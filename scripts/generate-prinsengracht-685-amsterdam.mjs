// Prinsengracht 685 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169049",
  origin: [120725.66,486546.78],
  groundHeight: 43.771,
  groundSamplePoints: [[-6.755,-6.364],[-5.852,-7.346],[-7.528,-7.075],[-8.431,-6.093]],
  groundNapM: 0.781,
  courts: 0,
  voids: "Delen binnen de BAG-omtrek zonder bevestigd dak zijn opengelaten. Dit betreft circa 3 m².",
  parts: [
  {
    vertices: [
      [-3.644,-7.128,-0.55],
      [-4.114,-6.717,-0.55],
      [-4.392,-6.953,-0.55],
      [-7.566,-3.501,-0.55],
      [3.295,6.998,-0.55],
      [5.986,4.129,-0.55],
      [6.96,3.123,-0.55],
      [-5.782,-5.441,-0.55],
      [5.131,5.003,-0.55],
      [3.295,6.998,13.957],
      [-7.566,-3.501,14.044],
      [-5.782,-5.441,18.209],
      [6.96,3.123,14.156],
      [5.986,4.129,16.337],
      [-4.114,-6.717,14.975],
      [-3.644,-7.128,14.006],
      [-4.392,-6.953,15.008],
      [5.131,5.003,18.242],
    ],
    faces: [
      [5,0,1],
      [1,2,7],
      [8,3,4],
      [0,5,6],
      [8,1,7],
      [3,8,7],
      [1,8,5],
      [3,10,9],
      [9,4,3],
      [10,3,7],
      [7,11,10],
      [5,13,12],
      [12,6,5],
      [15,1,0],
      [1,15,14],
      [16,7,2],
      [7,16,11],
      [14,2,1],
      [2,14,16],
      [4,9,8],
      [17,8,9],
      [8,17,13],
      [13,5,8],
      [15,0,6],
      [6,12,15],
      [10,11,9],
      [17,9,11],
      [15,12,13],
      [14,17,11],
      [11,16,14],
      [17,15,13],
      [15,17,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-7.567,-3.486],[-3.955,-7.414]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,4.09,0.72],[5.17,7.58,0.58],[8.48,10.88,0.58],[11.78,14.18,0.58]],
    depth: 0.26,
    arch: 0,
    crown: 14.82,
    sill: false,
    ledge: 4.61,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-685-amsterdam",
  name: "Prinsengracht 685",
  description: "De gevel aan de waterzijde is circa 5,34 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_02706/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
