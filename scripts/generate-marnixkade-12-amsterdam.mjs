// Marnixkade 12 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173739",
  origin: [120573.08,488479.95],
  groundHeight: 43.365,
  groundSamplePoints: [[-7.455,2.921],[-6.927,4.271],[-7.984,1.571],[-8.433,3.304]],
  groundNapM: 0.375,
  parts: [
  {
    vertices: [
      [5.134,-5.138,-0.55],
      [-7.256,-0.27,-0.55],
      [-5.142,5.129,-0.55],
      [7.256,0.26,-0.55],
      [3.633,1.682,-0.55],
      [1.607,-3.753,-0.55],
      [-3.857,-1.606,-0.55],
      [-5.671,-0.894,-0.55],
      [-5.729,3.629,-0.55],
      [-1.64,3.753,-0.55],
      [7.256,0.26,12.197],
      [3.633,1.682,17.731],
      [-1.64,3.753,17.598],
      [-5.142,5.129,13.567],
      [5.134,-5.138,12.256],
      [-3.857,-1.606,17.508],
      [1.607,-3.753,17.646],
      [-5.729,3.629,13.785],
      [-5.729,3.629,13.575],
      [-7.256,-0.27,15.431],
      [-5.671,-0.894,15.42],
      [-5.671,-0.894,15.472],
    ],
    faces: [
      [5,3,0],
      [9,6,8],
      [8,7,1],
      [8,2,9],
      [3,5,4],
      [7,8,6],
      [4,5,9],
      [6,9,5],
      [4,11,10],
      [10,3,4],
      [2,13,9],
      [12,9,13],
      [9,12,4],
      [11,4,12],
      [3,10,0],
      [14,0,10],
      [15,6,5],
      [5,16,15],
      [14,5,0],
      [5,14,16],
      [18,8,1],
      [18,19,17],
      [19,18,1],
      [13,2,8],
      [8,18,13],
      [20,7,6],
      [6,15,20],
      [18,17,20],
      [21,20,17],
      [20,1,7],
      [20,21,19],
      [1,20,19],
      [10,11,16],
      [16,14,10],
      [16,11,12],
      [12,15,16],
      [12,13,18],
      [20,15,18],
      [12,18,15],
      [21,17,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.141,5.129],[-7.255,-0.271]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.88,0.72],[4.96,7.19,0.58],[8.09,10.33,0.58],[11.23,13.46,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 14.1,
    sill: true,
    ledge: 4.4,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixkade-12-amsterdam",
  name: "Marnixkade 12",
  description: "De gevel aan de waterzijde is circa 5,8 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_02217/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
