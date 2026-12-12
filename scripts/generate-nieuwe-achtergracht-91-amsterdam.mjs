// Nieuwe Achtergracht 91 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170303",
  origin: [122449.33,486237.49],
  groundHeight: 43.8,
  groundSamplePoints: [[2.067,-6.845],[3.405,-6.442],[0.728,-7.249],[2.37,-7.851]],
  groundNapM: 0.81,
  parts: [
  {
    vertices: [
      [4.351,-4.744,-0.55],
      [-1.003,-6.357,-0.55],
      [-4.356,4.75,-0.55],
      [0.995,6.366,-0.55],
      [0.113,6.1,-0.55],
      [3.567,-4.98,-0.55],
      [-1.185,-5.758,-0.55],
      [-1.972,5.47,-0.55],
      [-1.003,-6.357,15.235],
      [3.567,-4.98,15.268],
      [4.351,-4.744,14.332],
      [0.995,6.366,14.111],
      [-1.185,-5.758,16.22],
      [3.567,-4.98,16.239],
      [3.383,-4.39,16.24],
      [-1.972,5.47,17.601],
      [-4.356,4.75,16.251],
      [0.113,6.1,16.26],
      [1.005,-4.19,17.604],
    ],
    faces: [
      [5,3,0],
      [5,1,6],
      [6,2,7],
      [3,5,4],
      [7,5,6],
      [4,5,7],
      [8,1,5],
      [5,9,8],
      [3,11,0],
      [10,0,11],
      [8,6,1],
      [6,8,12],
      [9,13,14],
      [10,5,0],
      [9,10,13],
      [5,10,9],
      [2,16,7],
      [15,7,16],
      [7,15,17],
      [17,4,7],
      [12,2,6],
      [2,12,16],
      [4,17,11],
      [11,3,4],
      [18,15,16],
      [16,12,18],
      [8,18,12],
      [18,8,9],
      [18,9,14],
      [10,11,14],
      [14,13,10],
      [17,14,11],
      [15,18,17],
      [14,17,18],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.0,-6.36],[4.354,-4.746]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,4.1,0.72],[5.29,8.08,0.65],[8.53,11.31,0.65],[12.32,15.1,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 16.02,
    sill: false,
    ledge: 4.34,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-achtergracht-91-amsterdam",
  name: "Nieuwe Achtergracht 91",
  description: "De gevel aan de waterzijde is circa 5,59 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_02333/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
