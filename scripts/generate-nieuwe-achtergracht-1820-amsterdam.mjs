// Nieuwe Achtergracht 18–20 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182008",
  origin: [122181.0,486099.16],
  groundHeight: 43.576,
  groundSamplePoints: [[-2.208,7.13],[0.116,7.85],[-4.531,6.41],[-2.518,8.133]],
  groundNapM: 0.586,
  parts: [
  {
    vertices: [
      [-6.458,4.404,-0.55],
      [2.836,7.284,-0.55],
      [6.457,-4.402,-0.55],
      [-2.837,-7.282,-0.55],
      [2.836,7.284,15.251],
      [-6.458,4.404,15.237],
      [6.457,-4.402,15.106],
      [-2.837,-7.282,15.092],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.839,7.28],[-6.455,4.4]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,2.88,0.72],[4.07,5.93,0.65],[6.94,8.81,0.65],[9.82,11.68,0.65],[12.69,14.56,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.2,
    sill: false,
    ledge: 3.4,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-achtergracht-1820-amsterdam",
  name: "Nieuwe Achtergracht 18–20",
  description: "De gevel aan de waterzijde is circa 9,73 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_00312/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
