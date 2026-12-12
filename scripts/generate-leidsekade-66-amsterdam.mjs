// Leidsekade 66 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174371",
  origin: [120420.87,486527.41],
  groundHeight: 43.485,
  groundSamplePoints: [[-7.32,-1.847],[-7.76,-0.304],[-6.879,-3.391],[-8.329,-2.135]],
  groundNapM: 0.495,
  parts: [
  {
    vertices: [
      [-6.787,1.205,-0.55],
      [-6.493,1.284,-0.55],
      [-6.649,1.668,-0.55],
      [5.157,4.504,-0.55],
      [6.976,-1.53,-0.55],
      [-5.14,-4.566,-0.55],
      [4.414,4.325,-0.55],
      [6.022,-1.769,-0.55],
      [5.157,4.504,14.035],
      [4.414,4.325,16.022],
      [-6.649,1.668,16.047],
      [6.976,-1.53,13.502],
      [-6.493,1.284,16.049],
      [6.022,-1.769,16.061],
      [-5.14,-4.566,16.087],
      [-6.787,1.205,16.05],
    ],
    faces: [
      [1,2,6],
      [7,3,4],
      [1,5,0],
      [3,7,6],
      [5,1,7],
      [6,7,1],
      [6,9,8],
      [8,3,6],
      [2,10,9],
      [9,6,2],
      [3,8,11],
      [11,4,3],
      [10,2,1],
      [1,12,10],
      [11,7,4],
      [7,11,13],
      [13,5,7],
      [5,13,14],
      [15,0,5],
      [5,14,15],
      [0,15,12],
      [12,1,0],
      [8,9,11],
      [13,11,9],
      [9,10,12],
      [14,13,12],
      [12,15,14],
      [9,12,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.902,1.61],[-5.141,-4.564]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.49,0.72],[4.57,6.6,0.58],[7.5,9.52,0.58],[10.42,12.45,0.58],[13.35,15.37,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 16.01,
    sill: true,
    ledge: 4.01,
  },
];

await canalBuilding(survey, facades, {
  slug: "leidsekade-66-amsterdam",
  name: "Leidsekade 66",
  description: "De gevel aan de waterzijde is circa 6,42 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_10-58-37_00270/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
