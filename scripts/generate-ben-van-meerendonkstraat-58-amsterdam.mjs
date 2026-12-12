// Ben van Meerendonkstraat 58 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012077666",
  origin: [129121.48,484886.37],
  groundHeight: 45.971,
  groundSamplePoints: [[-4.196,-4.79],[-3.295,-5.581],[-5.097,-3.999],[-4.888,-5.579]],
  groundNapM: 2.981,
  courts: 0,
  parts: [
  {
    vertices: [
      [-1.503,-5.356,-0.55],
      [-5.108,-2.193,-0.55],
      [1.646,5.517,-0.55],
      [1.866,5.323,-0.55],
      [1.708,5.142,-0.55],
      [4.876,2.361,-0.55],
      [5.036,2.542,-0.55],
      [5.256,2.345,-0.55],
      [-5.108,-2.193,9.081],
      [-1.503,-5.356,9.095],
      [5.036,2.542,9.234],
      [4.876,2.361,9.231],
      [5.256,2.345,9.235],
      [1.708,5.142,9.218],
      [1.866,5.323,9.222],
      [1.646,5.517,9.221],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [5,6,7],
      [5,1,4],
      [5,7,0],
      [1,5,0],
      [8,1,0],
      [0,9,8],
      [11,6,5],
      [6,11,10],
      [6,10,7],
      [12,7,10],
      [3,14,13],
      [13,4,3],
      [2,15,3],
      [14,3,15],
      [4,13,5],
      [11,5,13],
      [7,12,9],
      [9,0,7],
      [8,2,1],
      [2,8,15],
      [13,14,15],
      [12,10,11],
      [8,9,11],
      [13,15,8],
      [12,11,9],
      [11,13,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.108,-2.194],[-1.503,-5.357]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.8,0.72],[3.99,5.7,0.65],[6.71,8.41,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.05,
    sill: false,
    ledge: 3.32,
  },
];

await canalBuilding(survey, facades, {
  slug: "ben-van-meerendonkstraat-58-amsterdam",
  name: "Ben van Meerendonkstraat 58",
  description: "De gevel aan de waterzijde is circa 4,8 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/360geo/recording_2024-09-19_11-04-07_04942/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
