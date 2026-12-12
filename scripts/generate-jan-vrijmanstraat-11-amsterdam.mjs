// Jan Vrijmanstraat 11 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167405",
  origin: [128633.13,484892.55],
  groundHeight: 44.904,
  groundSamplePoints: [[4.535,5.173],[3.522,6.064],[5.548,4.283],[5.229,5.962]],
  groundNapM: 1.914,
  courts: 0,
  parts: [
  {
    vertices: [
      [-1.629,-5.94,-0.55],
      [-5.672,-2.379,-0.55],
      [1.618,5.937,-0.55],
      [5.67,2.375,-0.55],
      [-3.999,-0.469,-0.55],
      [-0.392,3.645,-0.55],
      [1.618,5.937,9.022],
      [-0.392,3.645,9.107],
      [2.938,0.831,11.689],
      [2.938,0.831,9.05],
      [-0.392,3.645,11.675],
      [-3.999,-0.469,9.26],
      [-3.999,-0.469,11.728],
      [-1.629,-5.94,9.264],
      [5.67,2.375,8.954],
      [-5.672,-2.379,9.331],
      [-0.943,-2.862,9.205],
      [-0.943,-2.862,11.739],
    ],
    faces: [
      [0,1,4],
      [3,5,2],
      [5,3,0],
      [5,0,4],
      [6,2,5],
      [5,7,6],
      [7,10,8],
      [8,9,7],
      [7,5,4],
      [11,12,10],
      [11,7,4],
      [7,11,10],
      [3,14,0],
      [13,0,14],
      [11,4,1],
      [1,15,11],
      [2,6,14],
      [14,3,2],
      [13,1,0],
      [1,13,15],
      [17,11,16],
      [11,17,12],
      [8,16,9],
      [16,8,17],
      [10,12,17],
      [17,8,10],
      [6,7,9],
      [11,15,16],
      [14,6,9],
      [13,16,15],
      [14,9,13],
      [16,13,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.67,2.378],[1.618,5.941]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.77,0.72],[3.96,5.62,0.65],[6.63,8.3,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.94,
    sill: false,
    ledge: 3.29,
  },
];

await canalBuilding(survey, facades, {
  slug: "jan-vrijmanstraat-11-amsterdam",
  name: "Jan Vrijmanstraat 11",
  description: "De gevel aan de waterzijde is circa 5,4 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000139/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
