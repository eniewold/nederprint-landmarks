// Westlandgracht 103–105 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012093081",
  origin: [118141.27,485086.73],
  groundHeight: 43.642,
  groundSamplePoints: [[-7.122,-0.022],[-7.116,-1.661],[-7.127,1.618],[-8.172,-0.025]],
  groundNapM: 0.652,
  parts: [
  {
    vertices: [
      [5.777,-3.266,-0.55],
      [-5.756,-3.305,-0.55],
      [-5.779,3.253,-0.55],
      [5.756,3.293,-0.55],
      [1.455,3.279,-0.55],
      [1.791,-3.28,-0.55],
      [-2.954,3.263,-0.55],
      [-2.948,-3.295,-0.55],
      [5.756,3.293,12.36],
      [1.455,3.279,12.419],
      [1.791,-3.28,14.758],
      [1.791,-3.28,12.435],
      [1.455,3.279,14.893],
      [-5.779,3.253,12.826],
      [-5.756,-3.305,12.872],
      [-2.948,-3.295,16.995],
      [5.777,-3.266,12.381],
      [-2.954,3.263,16.974],
    ],
    faces: [
      [7,2,6],
      [5,4,3],
      [3,0,5],
      [2,7,1],
      [7,4,5],
      [4,7,6],
      [4,9,8],
      [8,3,4],
      [9,12,10],
      [10,11,9],
      [13,2,1],
      [1,14,13],
      [14,1,7],
      [7,15,14],
      [3,8,0],
      [16,0,8],
      [16,5,0],
      [5,16,11],
      [11,7,5],
      [11,10,15],
      [7,11,15],
      [6,17,9],
      [9,4,6],
      [12,9,17],
      [2,13,6],
      [17,6,13],
      [8,9,11],
      [11,16,8],
      [10,12,15],
      [17,15,12],
      [17,13,14],
      [14,15,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.783,3.262],[-5.76,-3.296]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.21,0.72],[4.4,6.57,0.65],[7.58,9.75,0.65],[10.76,12.93,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.57,
    sill: false,
    ledge: 3.73,
  },
];

await canalBuilding(survey, facades, {
  slug: "westlandgracht-103105-amsterdam",
  name: "Westlandgracht 103–105",
  description: "De gevel aan de waterzijde is circa 6,56 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_10_01_09_07_51_00548/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
