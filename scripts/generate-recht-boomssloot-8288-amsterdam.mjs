// Recht Boomssloot 82–88 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182080",
  origin: [122088.38,487200.62],
  groundHeight: 44.178,
  groundSamplePoints: [[6.615,6.904],[7.99,5.553],[5.24,8.256],[7.351,7.653]],
  groundNapM: 1.188,
  parts: [
  {
    vertices: [
      [-2.899,-8.633,-0.55],
      [-8.437,-3.268,-0.55],
      [2.919,8.643,-0.55],
      [8.419,3.238,-0.55],
      [5.822,5.79,-0.55],
      [-5.492,-6.121,-0.55],
      [8.419,3.238,11.155],
      [5.822,5.79,16.978],
      [-8.437,-3.268,10.651],
      [-5.492,-6.121,17.096],
      [-2.899,-8.633,11.32],
      [2.919,8.643,10.581],
    ],
    faces: [
      [5,3,0],
      [4,1,2],
      [3,5,4],
      [1,4,5],
      [4,7,6],
      [6,3,4],
      [8,1,5],
      [5,9,8],
      [3,6,0],
      [10,0,6],
      [11,2,1],
      [1,8,11],
      [10,5,0],
      [5,10,9],
      [2,11,4],
      [7,4,11],
      [6,7,9],
      [9,10,6],
      [7,11,8],
      [8,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[8.419,3.239],[2.919,8.644]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.86,0.72],[4.05,5.88,0.65],[6.89,8.71,0.65],[9.72,11.55,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.19,
    sill: false,
    ledge: 3.38,
    top: {"center":3.86,"width":6.63,"peak":16.87,"eave":12.04,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "recht-boomssloot-8288-amsterdam",
  name: "Recht Boomssloot 82–88",
  description: "De gevel aan de waterzijde is circa 7,71 m breed met tuitgevel. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_01159/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
