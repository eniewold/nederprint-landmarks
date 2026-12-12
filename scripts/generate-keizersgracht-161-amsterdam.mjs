// Keizersgracht 161 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176426",
  origin: [120878.19,487583.26],
  groundHeight: 44.147,
  groundSamplePoints: [[-3.738,3.382],[-3.953,2.998],[-3.524,3.765],[-4.655,3.895]],
  groundNapM: 1.157,
  courts: 0,
  parts: [
  {
    vertices: [
      [-2.13,3.497,-0.55],
      [3.534,0.273,-0.55],
      [1.466,-3.348,-0.55],
      [-3.139,-0.719,-0.55],
      [-1.961,1.385,-0.55],
      [-2.989,1.962,-0.55],
      [-1.346,-1.742,-0.55],
      [0.738,1.863,-0.55],
      [-2.13,3.497,13.302],
      [-2.989,1.962,13.351],
      [-1.961,1.385,14.525],
      [-3.139,-0.719,14.594],
      [-1.346,-1.742,16.648],
      [3.534,0.273,12.399],
      [0.738,1.863,16.588],
      [1.466,-3.348,12.432],
    ],
    faces: [
      [7,2,6],
      [6,3,4],
      [4,5,0],
      [2,7,1],
      [7,4,0],
      [4,7,6],
      [8,0,5],
      [5,9,8],
      [9,5,4],
      [4,10,9],
      [10,4,3],
      [3,11,10],
      [11,3,6],
      [6,12,11],
      [7,14,13],
      [13,1,7],
      [15,6,2],
      [6,15,12],
      [1,13,2],
      [15,2,13],
      [0,8,7],
      [14,7,8],
      [14,12,13],
      [15,13,12],
      [11,12,10],
      [8,9,10],
      [14,10,12],
      [14,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.121,2.878],[-3.119,-0.691]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.81,4.42,0.72],[5.5,7.94,0.58],[8.84,11.29,0.58],[11.78,14.22,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 14.99,
    sill: true,
    ledge: 4.66,
    step: 0.83,
  },
];

await canalBuilding(survey, facades, {
  slug: "keizersgracht-161-amsterdam",
  name: "Keizersgracht 161",
  description: "De gevel aan de waterzijde is circa 4,09 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_01505/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
