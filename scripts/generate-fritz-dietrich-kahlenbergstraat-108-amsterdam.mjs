// Fritz Dietrich Kahlenbergstraat 108 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012252058",
  origin: [129328.91,484683.31],
  groundHeight: 46.26,
  groundSamplePoints: [[-5.056,1.715],[-5.846,2.407]],
  groundNapM: 3.27,
  parts: [
  {
    vertices: [
      [-1.604,3.343,-0.55],
      [-1.74,3.462,-0.55],
      [-0.09,5.334,-0.55],
      [3.632,2.054,-0.55],
      [3.86,2.314,-0.55],
      [5.466,0.9,-0.55],
      [-0.049,-5.357,-0.55],
      [-5.357,-0.677,-0.55],
      [-2.319,2.788,-0.55],
      [-2.184,2.669,-0.55],
      [3.632,2.054,8.883],
      [-0.09,5.334,8.866],
      [3.86,2.314,8.881],
      [5.466,0.9,8.889],
      [-1.74,3.462,8.88],
      [-1.604,3.343,8.88],
      [-2.184,2.669,8.885],
      [-0.049,-5.357,8.935],
      [-5.357,-0.677,8.91],
      [-2.319,2.788,8.884],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [9,6,7],
      [7,8,9],
      [0,2,3],
      [6,3,5],
      [9,0,3],
      [6,9,3],
      [2,11,3],
      [10,3,11],
      [12,4,3],
      [3,10,12],
      [4,12,5],
      [13,5,12],
      [14,1,0],
      [0,15,14],
      [11,2,1],
      [1,14,11],
      [15,0,9],
      [9,16,15],
      [5,13,6],
      [17,6,13],
      [18,7,6],
      [6,17,18],
      [8,19,9],
      [16,9,19],
      [19,8,7],
      [7,18,19],
      [11,14,15],
      [13,12,10],
      [18,17,16],
      [16,19,18],
      [10,11,15],
      [13,10,17],
      [10,15,16],
      [10,16,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.358,-0.678],[-0.05,-5.358]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.74,0.72],[3.93,5.58,0.65],[6.59,8.23,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.87,
    sill: false,
    ledge: 3.26,
  },
];

await canalBuilding(survey, facades, {
  slug: "fritz-dietrich-kahlenbergstraat-108-amsterdam",
  name: "Fritz Dietrich Kahlenbergstraat 108",
  description: "De gevel aan de waterzijde is circa 7,08 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_02816/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
