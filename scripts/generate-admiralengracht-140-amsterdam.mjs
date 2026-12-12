// Admiralengracht 140 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012129472",
  origin: [118929.36,486977.59],
  groundHeight: 43.576,
  groundSamplePoints: [[-6.308,-1.14],[-6.023,-2.739],[-6.594,0.46],[-7.342,-1.324]],
  groundNapM: 0.586,
  parts: [
  {
    vertices: [
      [-5.55,2.29,-0.55],
      [4.406,4.09,-0.55],
      [5.562,-2.305,-0.55],
      [-4.408,-4.109,-0.55],
      [0.191,3.328,-0.55],
      [1.492,-3.042,-0.55],
      [4.406,4.09,12.295],
      [0.191,3.328,12.391],
      [1.492,-3.042,14.584],
      [1.492,-3.042,12.408],
      [0.191,3.328,14.56],
      [-4.408,-4.109,14.668],
      [5.562,-2.305,12.315],
      [-5.55,2.29,14.642],
    ],
    faces: [
      [5,1,2],
      [4,5,3],
      [3,0,4],
      [1,5,4],
      [4,7,6],
      [6,1,4],
      [7,10,9],
      [8,9,10],
      [9,3,5],
      [9,8,11],
      [3,9,11],
      [1,6,2],
      [12,2,6],
      [13,0,3],
      [3,11,13],
      [0,13,7],
      [7,4,0],
      [10,7,13],
      [12,5,2],
      [5,12,9],
      [11,8,10],
      [10,13,11],
      [6,7,9],
      [9,12,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.55,2.297],[-4.408,-4.102]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.76,0.72],[3.95,5.69,0.65],[6.7,8.45,0.65],[9.46,11.21,0.65],[12.22,13.96,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.6,
    sill: false,
    ledge: 3.28,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-140-amsterdam",
  name: "Admiralengracht 140",
  description: "De gevel aan de waterzijde is circa 6,5 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_12-19-21_01228/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
