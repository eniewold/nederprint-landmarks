// Nieuwe Prinsengracht 26 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170841",
  origin: [122225.69,486247.87],
  groundHeight: 44.089,
  groundSamplePoints: [[-2.045,6.923],[-4.116,6.314],[0.026,7.531],[-2.341,7.93]],
  groundNapM: 1.099,
  parts: [
  {
    vertices: [
      [-5.81,4.413,-0.55],
      [2.475,6.848,-0.55],
      [3.862,2.131,-0.55],
      [5.819,-4.383,-0.55],
      [-2.494,-6.833,-0.55],
      [2.475,6.848,16.022],
      [-5.81,4.413,16.037],
      [3.862,2.131,15.981],
      [-2.494,-6.833,15.94],
      [5.819,-4.383,15.924],
    ],
    faces: [
      [0,1,2],
      [2,3,4],
      [4,0,2],
      [0,6,5],
      [5,1,0],
      [1,5,7],
      [7,2,1],
      [8,0,4],
      [0,8,6],
      [9,4,3],
      [4,9,8],
      [2,7,9],
      [9,3,2],
      [6,8,7],
      [7,5,6],
      [9,7,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.478,6.845],[-5.807,4.41]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,3.48,0.72],[4.56,6.58,0.58],[7.48,9.5,0.58],[10.4,12.42,0.58],[13.32,15.34,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 15.98,
    sill: true,
    ledge: 4.0,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-prinsengracht-26-amsterdam",
  name: "Nieuwe Prinsengracht 26",
  description: "De gevel aan de waterzijde is circa 8,64 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_00439/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
