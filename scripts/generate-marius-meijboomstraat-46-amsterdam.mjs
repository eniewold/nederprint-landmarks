// Marius Meijboomstraat 46 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012102580",
  origin: [129307.16,484848.98],
  groundHeight: 45.249,
  groundSamplePoints: [[4.378,4.994],[3.363,5.886],[5.392,4.103],[5.071,5.783]],
  groundNapM: 2.259,
  parts: [
  {
    vertices: [
      [5.416,2.084,-0.55],
      [-1.451,-5.753,-0.55],
      [-5.523,-2.2,-0.55],
      [1.457,5.764,-0.55],
      [5.345,2.35,-0.55],
      [5.238,2.229,-0.55],
      [2.289,-1.484,-0.55],
      [-1.762,2.091,-0.55],
      [-5.523,-2.2,6.169],
      [-1.451,-5.753,6.155],
      [-1.762,2.091,6.126],
      [-1.762,2.091,9.114],
      [2.289,-1.484,6.112],
      [2.289,-1.484,9.107],
      [5.345,2.35,9.14],
      [1.457,5.764,9.147],
      [5.238,2.229,9.139],
      [5.416,2.084,9.139],
    ],
    faces: [
      [5,0,6],
      [6,1,2],
      [5,3,4],
      [7,6,2],
      [3,5,7],
      [6,7,5],
      [9,2,1],
      [2,9,8],
      [10,7,2],
      [2,8,10],
      [13,10,12],
      [10,13,11],
      [3,15,14],
      [14,4,3],
      [10,3,7],
      [10,11,15],
      [3,10,15],
      [4,14,16],
      [16,5,4],
      [6,12,1],
      [9,1,12],
      [0,17,12],
      [12,6,0],
      [13,12,17],
      [16,17,5],
      [0,5,17],
      [10,8,12],
      [9,12,8],
      [11,13,16],
      [14,15,16],
      [17,16,13],
      [11,16,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.516,2.197],[1.457,5.763]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.82,0.72],[4.01,5.73,0.65],[6.74,8.46,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.1,
    sill: false,
    ledge: 3.34,
  },
];

await canalBuilding(survey, facades, {
  slug: "marius-meijboomstraat-46-amsterdam",
  name: "Marius Meijboomstraat 46",
  description: "De gevel aan de waterzijde is circa 5,4 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_13-31-04_00236/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
