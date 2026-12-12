// Bilderdijkstraat 13 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012061963",
  origin: [119871.02,487253.77],
  groundHeight: 44.347,
  groundSamplePoints: [[-7.493,3.087],[-8.062,1.699],[-6.923,4.475],[-8.464,3.486]],
  groundNapM: 1.357,
  parts: [
  {
    vertices: [
      [5.108,-5.345,-0.55],
      [-7.383,-0.204,-0.55],
      [-5.104,5.347,-0.55],
      [7.392,0.204,-0.55],
      [6.464,0.585,-0.55],
      [3.106,-4.521,-0.55],
      [7.392,0.204,14.076],
      [6.464,0.585,15.255],
      [3.632,-4.239,17.205],
      [3.632,-4.239,16.414],
      [6.464,0.585,17.177],
      [-5.104,5.347,17.297],
      [-7.383,-0.204,17.319],
      [3.106,-4.521,16.88],
      [3.106,-4.521,17.21],
      [5.108,-5.345,14.333],
    ],
    faces: [
      [5,2,4],
      [4,3,0],
      [2,5,1],
      [4,0,5],
      [4,7,6],
      [6,3,4],
      [7,10,9],
      [8,9,10],
      [11,2,1],
      [1,12,11],
      [13,1,5],
      [13,14,12],
      [1,13,12],
      [3,6,0],
      [15,0,6],
      [2,11,7],
      [7,4,2],
      [10,7,11],
      [15,5,0],
      [5,15,13],
      [8,13,9],
      [13,8,14],
      [11,12,14],
      [8,10,14],
      [11,14,10],
      [6,7,9],
      [9,13,15],
      [15,6,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.105,5.35],[-7.383,-0.201]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.72,0.72],[3.91,5.65,0.65],[6.66,8.39,0.65],[9.4,11.13,0.65],[12.14,13.88,0.65],[14.89,16.62,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 17.26,
    sill: false,
    ledge: 3.24,
  },
];

await canalBuilding(survey, facades, {
  slug: "bilderdijkstraat-13-amsterdam",
  name: "Bilderdijkstraat 13",
  description: "De gevel aan de waterzijde is circa 6,0 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 6 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_08-56-14_00978/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
