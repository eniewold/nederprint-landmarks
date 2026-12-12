// Herengracht 275 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177174",
  origin: [120956.18,487164.28],
  groundHeight: 43.477,
  groundSamplePoints: [[-5.158,-0.901],[-5.104,-0.304],[-5.213,-1.498],[-6.204,-0.805]],
  groundNapM: 0.487,
  courts: 0,
  voids: "Delen binnen de BAG-omtrek zonder bevestigd dak zijn opengelaten. Dit betreft circa 3 m².",
  parts: [
  {
    vertices: [
      [-2.513,0.602,-0.55],
      [-2.339,3.107,-0.55],
      [-2.379,3.219,-0.55],
      [3.446,2.529,-0.55],
      [2.901,-2.062,-0.55],
      [2.814,-2.046,-0.55],
      [2.736,-2.659,-0.55],
      [-2.991,-1.388,-0.55],
      [-2.3,0.58,-0.55],
      [3.148,0.017,-0.55],
      [-2.339,3.107,10.667],
      [-2.513,0.602,14.472],
      [-2.3,0.58,14.473],
      [-2.379,3.219,10.504],
      [3.446,2.529,10.668],
      [2.814,-2.046,11.215],
      [2.901,-2.062,11.203],
      [3.148,0.017,14.499],
      [2.736,-2.659,10.242],
      [-2.991,-1.388,11.279],
    ],
    faces: [
      [1,2,3],
      [5,9,4],
      [5,6,7],
      [8,0,1],
      [8,3,9],
      [5,7,8],
      [3,8,1],
      [9,5,8],
      [10,1,0],
      [0,11,10],
      [11,0,8],
      [8,12,11],
      [13,2,1],
      [1,10,13],
      [2,13,3],
      [14,3,13],
      [16,5,4],
      [5,16,15],
      [9,17,16],
      [16,4,9],
      [5,15,18],
      [18,6,5],
      [18,7,6],
      [7,18,19],
      [3,14,9],
      [17,9,14],
      [19,8,7],
      [8,19,12],
      [10,11,12],
      [14,13,10],
      [12,17,10],
      [14,10,17],
      [15,19,18],
      [15,16,17],
      [19,15,12],
      [15,17,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.381,3.165],[-2.675,-2.245]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.21,0.72],[5.29,7.65,0.58],[8.55,10.91,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 11.55,
    sill: true,
    ledge: 4.73,
    step: 0.83,
  },
];

await canalBuilding(survey, facades, {
  slug: "herengracht-275-amsterdam",
  name: "Herengracht 275",
  description: "De gevel aan de waterzijde is circa 5,42 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_01494/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
