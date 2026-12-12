// Lijnbaansgracht 346 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178181",
  origin: [121373.86,485914.27],
  groundHeight: 43.591,
  groundSamplePoints: [[-0.848,-6.764],[-1.957,-6.643],[0.261,-6.886],[-0.962,-7.808]],
  groundNapM: 0.601,
  parts: [
  {
    vertices: [
      [1.517,-5.652,-0.55],
      [-2.92,-5.166,-0.55],
      [-1.973,3.981,-0.55],
      [-0.136,3.791,-0.55],
      [0.139,6.455,-0.55],
      [2.738,6.186,-0.55],
      [-2.92,-5.166,12.416],
      [1.517,-5.652,12.318],
      [0.139,6.455,11.85],
      [-0.136,3.791,11.969],
      [2.738,6.186,11.792],
      [-1.973,3.981,12.01],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [7,1,0],
      [1,7,6],
      [8,4,3],
      [3,9,8],
      [4,8,10],
      [10,5,4],
      [5,10,0],
      [7,0,10],
      [2,11,9],
      [9,3,2],
      [11,2,1],
      [1,6,11],
      [10,8,9],
      [6,7,9],
      [9,11,6],
      [10,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.919,-5.18],[1.517,-5.665]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.3,0.72],[4.38,6.21,0.58],[7.11,8.93,0.58],[9.83,11.65,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 12.29,
    sill: true,
    ledge: 3.82,
  },
];

await canalBuilding(survey, facades, {
  slug: "lijnbaansgracht-346-amsterdam",
  name: "Lijnbaansgracht 346",
  description: "De gevel aan de waterzijde is circa 4,46 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_00658/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
