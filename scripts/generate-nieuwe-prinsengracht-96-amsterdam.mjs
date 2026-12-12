// Nieuwe Prinsengracht 96 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181198",
  origin: [122466.84,486317.88],
  groundHeight: 43.933,
  groundSamplePoints: [[-2.392,8.138],[-3.594,7.781],[-1.19,8.496],[-2.692,9.145]],
  groundNapM: 0.943,
  parts: [
  {
    vertices: [
      [-4.414,6.131,-0.55],
      [0.393,7.562,-0.55],
      [4.418,-6.147,-0.55],
      [-0.394,-7.559,-0.55],
      [0.393,7.562,17.922],
      [-4.414,6.131,17.975],
      [4.418,-6.147,17.223],
      [-0.394,-7.559,17.277],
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
    line: [[0.397,7.56],[-4.411,6.129]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.96,0.72],[5.04,7.42,0.58],[8.32,10.69,0.58],[11.59,13.97,0.58],[14.87,17.24,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 17.88,
    sill: true,
    ledge: 4.48,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-prinsengracht-96-amsterdam",
  name: "Nieuwe Prinsengracht 96",
  description: "De gevel aan de waterzijde is circa 5,02 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_02522/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
