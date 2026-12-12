// Nieuwe Prinsengracht 10 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012183090",
  origin: [122159.21,486228.32],
  groundHeight: 44.455,
  groundSamplePoints: [[-2.033,6.933],[0.053,7.546],[-4.119,6.319],[-2.329,7.94]],
  groundNapM: 1.465,
  parts: [
  {
    vertices: [
      [-5.826,4.413,-0.55],
      [2.518,6.867,-0.55],
      [5.795,-4.435,-0.55],
      [-2.478,-6.872,-0.55],
      [2.518,6.867,16.702],
      [-5.826,4.413,16.732],
      [5.795,-4.435,16.581],
      [-2.478,-6.872,16.611],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.52,6.864],[-5.824,4.411]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,3.17,0.72],[4.36,6.52,0.65],[7.53,9.69,0.65],[10.7,12.86,0.65],[13.87,16.02,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 16.66,
    sill: false,
    ledge: 3.69,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-prinsengracht-10-amsterdam",
  name: "Nieuwe Prinsengracht 10",
  description: "De gevel aan de waterzijde is circa 8,7 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_00425/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
