// Wim Noordhoekkade 666 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012244122",
  origin: [129558.27,484458.21],
  groundHeight: 45.494,
  groundSamplePoints: [[6.43,3.78],[7.143,2.567],[5.717,4.993],[7.335,4.312]],
  groundNapM: 2.504,
  parts: [
  {
    vertices: [
      [-6.679,-0.656,-0.55],
      [3.841,5.523,-0.55],
      [6.692,0.67,-0.55],
      [-3.834,-5.515,-0.55],
      [-6.133,-0.336,-0.55],
      [-3.106,-5.087,-0.55],
      [4.513,-0.61,-0.55],
      [1.05,3.884,-0.55],
      [-6.133,-0.336,3.168],
      [-6.679,-0.656,3.231],
      [1.05,3.884,12.142],
      [1.05,3.884,9.11],
      [-6.133,-0.336,12.093],
      [-3.834,-5.515,3.327],
      [-3.106,-5.087,3.243],
      [-3.106,-5.087,12.07],
      [6.692,0.67,9.205],
      [3.841,5.523,9.124],
      [4.513,-0.61,9.195],
      [4.513,-0.61,12.122],
    ],
    faces: [
      [4,3,0],
      [6,7,1],
      [1,2,6],
      [3,4,5],
      [5,7,6],
      [7,5,4],
      [0,9,8],
      [8,4,0],
      [8,12,11],
      [7,4,8],
      [10,11,12],
      [11,7,8],
      [14,3,5],
      [3,14,13],
      [12,8,14],
      [14,15,12],
      [1,17,2],
      [16,2,17],
      [9,0,3],
      [3,13,9],
      [18,6,2],
      [2,16,18],
      [7,11,1],
      [17,1,11],
      [14,5,6],
      [18,19,15],
      [18,14,6],
      [14,18,15],
      [11,10,18],
      [19,18,10],
      [14,8,13],
      [9,13,8],
      [16,17,18],
      [11,18,17],
      [12,15,10],
      [19,10,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.692,0.67],[3.84,5.522]],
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
  slug: "wim-noordhoekkade-666-amsterdam",
  name: "Wim Noordhoekkade 666",
  description: "De gevel aan de waterzijde is circa 5,63 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_02501/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
