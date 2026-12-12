// Nassaukade 148 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012157426",
  origin: [120031.7,487262.5],
  groundHeight: 43.995,
  groundSamplePoints: [[8.042,0.083],[8.051,1.607],[8.032,-1.442],[9.092,0.076]],
  groundNapM: 1.005,
  parts: [
  {
    vertices: [
      [-6.486,3.369,-0.55],
      [6.71,3.137,-0.55],
      [6.674,-2.96,-0.55],
      [-6.329,-3.588,-0.55],
      [5.562,-3.014,-0.55],
      [5.666,3.155,-0.55],
      [5.666,3.155,17.143],
      [-6.486,3.369,16.582],
      [6.71,3.137,14.605],
      [-6.329,-3.588,16.61],
      [5.562,-3.014,17.156],
      [6.674,-2.96,14.457],
    ],
    faces: [
      [0,4,3],
      [4,0,5],
      [5,1,2],
      [4,5,2],
      [0,7,5],
      [6,5,7],
      [5,6,8],
      [8,1,5],
      [7,0,3],
      [3,9,7],
      [9,3,4],
      [4,10,9],
      [1,8,11],
      [11,2,1],
      [11,4,2],
      [4,11,10],
      [7,9,10],
      [10,6,7],
      [11,8,10],
      [6,10,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.673,-2.958],[6.71,3.14]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.98,0.72],[4.17,6.15,0.65],[7.16,9.13,0.65],[10.14,12.11,0.65],[13.12,15.09,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.73,
    sill: false,
    ledge: 3.5,
  },
];

await canalBuilding(survey, facades, {
  slug: "nassaukade-148-amsterdam",
  name: "Nassaukade 148",
  description: "De gevel aan de waterzijde is circa 6,1 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_08-56-14_01115/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
