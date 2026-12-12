// Johan Coltermanpad 5 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012239337",
  origin: [115398.16,488173.04],
  groundHeight: 42.32,
  groundSamplePoints: [[-0.139,7.599],[-1.57,7.571],[1.291,7.628],[-0.16,8.649]],
  groundNapM: -0.67,
  parts: [
  {
    vertices: [
      [-2.969,6.197,-0.55],
      [2.752,6.311,-0.55],
      [2.959,-6.199,-0.55],
      [-2.725,-6.31,-0.55],
      [-2.837,-0.589,-0.55],
      [2.875,-1.163,-0.55],
      [-2.837,-0.589,5.966],
      [2.919,-3.801,-0.55],
      [-2.776,-3.726,-0.55],
      [-2.969,6.197,9.021],
      [-2.837,-0.589,8.922],
      [-2.776,-3.726,6.029],
      [-2.776,-3.726,3.078],
      [2.919,-3.801,3.058],
      [2.919,-3.801,6.009],
      [-2.725,-6.31,3.177],
      [2.875,-1.163,8.895],
      [2.875,-1.163,5.955],
      [2.752,6.311,9.005],
      [2.959,-6.199,3.15],
      [-0.223,-0.499,8.914],
      [-0.223,-0.499,5.954],
    ],
    faces: [
      [4,0,1],
      [7,2,3],
      [5,8,4],
      [4,1,5],
      [8,7,3],
      [7,8,5],
      [6,0,4],
      [6,10,9],
      [0,6,9],
      [14,12,13],
      [12,14,11],
      [12,8,3],
      [3,15,12],
      [1,18,17],
      [17,5,1],
      [16,17,18],
      [5,17,13],
      [13,7,5],
      [14,13,17],
      [19,3,2],
      [3,19,15],
      [16,21,17],
      [21,16,20],
      [7,13,2],
      [19,2,13],
      [0,9,18],
      [18,1,0],
      [20,6,21],
      [6,20,10],
      [12,4,8],
      [12,11,6],
      [4,12,6],
      [12,15,13],
      [19,13,15],
      [18,9,20],
      [20,16,18],
      [10,20,9],
      [17,21,14],
      [11,14,21],
      [6,11,21],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.749,6.307],[-2.973,6.192]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,3.05,0.72],[3.94,5.62,0.65],[6.49,8.17,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.96,
    sill: false,
    ledge: 3.29,
  },
];

await canalBuilding(survey, facades, {
  slug: "johan-coltermanpad-5-amsterdam",
  name: "Johan Coltermanpad 5",
  description: "De gevel aan de waterzijde is circa 5,72 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2020/08/20/TMX7316010203-001883/pano_0001_003846/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
