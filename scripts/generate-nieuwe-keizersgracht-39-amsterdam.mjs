// Nieuwe Keizersgracht 39 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012183066",
  origin: [122267.08,486532.06],
  groundHeight: 43.51,
  groundSamplePoints: [[2.518,-8.931],[1.367,-9.28],[3.67,-8.581],[2.823,-9.936]],
  groundNapM: 0.52,
  parts: [
  {
    vertices: [
      [4.431,-6.925,-0.55],
      [-0.176,-8.324,-0.55],
      [-4.003,4.314,-0.55],
      [-1.61,5.039,-0.55],
      [-2.989,9.591,-0.55],
      [-0.775,10.262,-0.55],
      [0.647,5.569,-0.55],
      [2.244,-7.589,-0.55],
      [4.431,-6.925,13.021],
      [0.647,5.569,4.592],
      [0.647,5.569,13.227],
      [-0.176,-8.324,12.643],
      [2.244,-7.589,16.987],
      [-4.003,4.314,12.345],
      [-1.61,5.039,16.642],
      [-1.61,5.039,4.577],
      [-2.989,9.591,4.526],
      [-1.432,5.053,16.942],
      [-1.432,5.053,4.579],
      [-0.775,10.262,4.54],
      [-0.651,5.145,4.585],
      [-0.651,5.145,15.597],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [7,6,0],
      [1,3,7],
      [6,3,5],
      [6,7,3],
      [9,10,8],
      [0,6,9],
      [9,8,0],
      [11,1,7],
      [7,12,11],
      [13,2,1],
      [1,11,13],
      [8,7,0],
      [7,8,12],
      [2,13,15],
      [15,3,2],
      [14,15,13],
      [16,4,3],
      [3,15,16],
      [15,14,18],
      [17,18,14],
      [4,16,5],
      [19,5,16],
      [20,21,10],
      [10,9,20],
      [5,19,6],
      [9,6,19],
      [18,17,21],
      [21,20,18],
      [8,10,21],
      [17,12,8],
      [8,21,17],
      [16,15,18],
      [9,19,20],
      [18,20,16],
      [19,16,20],
      [12,17,14],
      [12,13,11],
      [13,12,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.177,-8.338],[4.429,-6.94]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.81,0.72],[4.89,7.08,0.58],[7.98,10.17,0.58],[11.07,13.26,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 13.9,
    sill: true,
    ledge: 4.33,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-keizersgracht-39-amsterdam",
  name: "Nieuwe Keizersgracht 39",
  description: "De gevel aan de waterzijde is circa 4,81 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_02821/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
