// Rapenburg 105 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170670",
  origin: [122544.7,487040.24],
  groundHeight: 45.082,
  groundSamplePoints: [[4.621,-4.557],[5.481,-4.014],[3.761,-5.1],[5.181,-5.445]],
  groundNapM: 2.092,
  parts: [
  {
    vertices: [
      [5.621,-2.343,-0.55],
      [2.181,-4.515,-0.55],
      [-5.241,1.925,-0.55],
      [-2.774,4.823,-0.55],
      [5.59,-2.295,-0.55],
      [2.181,-4.515,15.225],
      [5.621,-2.343,15.274],
      [5.59,-2.295,15.275],
      [-5.241,1.925,15.236],
      [-2.774,4.823,15.285],
    ],
    faces: [
      [3,1,2],
      [1,3,4],
      [1,4,0],
      [5,1,0],
      [0,6,5],
      [4,7,6],
      [6,0,4],
      [5,2,1],
      [2,5,8],
      [8,3,2],
      [3,8,9],
      [3,9,7],
      [7,4,3],
      [5,6,7],
      [9,8,5],
      [5,7,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.18,-4.501],[5.62,-2.33]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.19,0.72],[5.27,7.76,0.58],[8.66,11.16,0.58],[12.06,14.56,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 15.2,
    sill: true,
    ledge: 4.71,
  },
];

await canalBuilding(survey, facades, {
  slug: "rapenburg-105-amsterdam",
  name: "Rapenburg 105",
  description: "De gevel aan de waterzijde is circa 4,07 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_06-21-49_01445/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
