// Nassaukade 52 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012158634",
  origin: [120388.31,488284.22],
  groundHeight: 44.474,
  groundSamplePoints: [[7.55,1.8],[7.379,3.209],[7.72,0.391],[8.592,1.926]],
  groundNapM: 1.484,
  parts: [
  {
    vertices: [
      [5.609,4.277,-0.55],
      [5.882,4.349,-0.55],
      [6.55,-1.178,-0.55],
      [-5.469,-4.398,-0.55],
      [-6.924,1.031,-0.55],
      [5.616,4.39,-0.55],
      [6.085,2.667,-0.55],
      [5.644,-1.421,-0.55],
      [5.644,-1.421,16.303],
      [6.55,-1.178,13.366],
      [-5.469,-4.398,15.838],
      [-6.924,1.031,15.772],
      [6.085,2.667,13.454],
      [5.609,4.277,16.297],
      [5.616,4.39,16.297],
      [6.085,2.667,16.318],
      [5.882,4.349,16.308],
      [5.511,2.702,15.249],
      [5.511,2.702,16.294],
      [5.394,0.815,16.291],
    ],
    faces: [
      [0,1,6],
      [6,2,7],
      [7,3,4],
      [4,5,0],
      [4,6,7],
      [6,4,0],
      [9,7,2],
      [7,9,8],
      [10,3,7],
      [7,8,10],
      [11,4,3],
      [3,10,11],
      [6,12,9],
      [9,2,6],
      [14,13,5],
      [0,5,13],
      [4,11,5],
      [14,5,11],
      [1,16,12],
      [12,6,1],
      [15,12,16],
      [18,19,17],
      [0,13,1],
      [16,1,13],
      [15,17,12],
      [17,15,18],
      [8,9,19],
      [17,19,12],
      [9,12,19],
      [10,8,19],
      [14,11,13],
      [15,16,13],
      [10,19,11],
      [13,11,18],
      [18,15,13],
      [18,11,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.55,-1.18],[5.869,4.456]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.84,0.72],[4.03,5.86,0.65],[6.87,8.71,0.65],[9.72,11.55,0.65],[12.56,14.39,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.03,
    sill: false,
    ledge: 3.36,
  },
];

await canalBuilding(survey, facades, {
  slug: "nassaukade-52-amsterdam",
  name: "Nassaukade 52",
  description: "De gevel aan de waterzijde is circa 5,68 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_11-17-15_01317/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
