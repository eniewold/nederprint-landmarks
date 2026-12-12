// Nieuwe Herengracht 67 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170261",
  origin: [122250.26,486706.73],
  groundHeight: 44.395,
  groundSamplePoints: [[4.801,-2.995],[3.828,-4.035],[5.773,-1.956],[5.567,-3.713]],
  groundNapM: 1.405,
  parts: [
  {
    vertices: [
      [1.872,-4.138,-0.55],
      [-5.827,0.298,-0.55],
      [-4.298,2.956,-0.55],
      [-2.404,1.866,-0.55],
      [-1.17,4.009,-0.55],
      [5.762,0.018,-0.55],
      [1.177,2.658,-0.55],
      [-4.389,2.797,-0.55],
      [-5.827,0.298,12.648],
      [1.872,-4.138,12.672],
      [-1.17,4.009,6.37],
      [-2.404,1.866,6.35],
      [5.762,0.018,12.606],
      [1.177,2.658,6.387],
      [1.177,2.658,12.591],
      [-4.298,2.956,6.337],
      [-4.389,2.797,6.336],
      [-4.389,2.797,12.612],
      [0.118,0.602,6.369],
      [0.118,0.602,12.621],
    ],
    faces: [
      [3,4,6],
      [6,5,0],
      [3,1,7],
      [7,2,3],
      [3,6,0],
      [1,3,0],
      [8,1,0],
      [0,9,8],
      [11,4,3],
      [4,11,10],
      [5,12,0],
      [9,0,12],
      [13,14,12],
      [5,6,13],
      [13,12,5],
      [2,15,3],
      [11,3,15],
      [16,2,7],
      [2,16,15],
      [16,7,1],
      [16,8,17],
      [8,16,1],
      [14,13,18],
      [18,19,14],
      [4,10,6],
      [13,6,10],
      [16,17,18],
      [19,18,17],
      [12,14,19],
      [8,9,19],
      [19,17,8],
      [12,19,9],
      [11,15,16],
      [13,10,18],
      [11,16,18],
      [11,18,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.87,-4.151],[5.76,0.005]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.81,3.68,0.72],[4.2,6.08,0.58],[6.98,8.87,0.58],[9.77,11.66,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 12.58,
    sill: true,
    ledge: 3.92,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-herengracht-67-amsterdam",
  name: "Nieuwe Herengracht 67",
  description: "De gevel aan de waterzijde is circa 5,69 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_02057/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
