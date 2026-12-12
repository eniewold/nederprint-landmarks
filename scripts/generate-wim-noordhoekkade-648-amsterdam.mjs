// Wim Noordhoekkade 648 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012244105",
  origin: [129532.84,484501.55],
  groundHeight: 45.516,
  groundSamplePoints: [[6.415,3.782],[5.702,4.995],[7.127,2.569],[7.32,4.313]],
  groundNapM: 2.526,
  parts: [
  {
    vertices: [
      [-6.686,-0.668,-0.55],
      [3.827,5.525,-0.55],
      [6.676,0.673,-0.55],
      [-3.828,-5.519,-0.55],
      [-5.73,-0.105,-0.55],
      [-2.83,-4.931,-0.55],
      [1.424,4.111,-0.55],
      [4.382,-0.68,-0.55],
      [4.382,-0.68,9.17],
      [6.676,0.673,9.208],
      [-3.828,-5.519,3.209],
      [-2.83,-4.931,3.174],
      [-5.73,-0.105,12.006],
      [-5.73,-0.105,3.18],
      [-2.83,-4.931,11.937],
      [3.827,5.525,9.201],
      [-6.686,-0.668,3.214],
      [1.424,4.111,9.162],
      [3.997,-0.247,12.259],
      [3.997,-0.247,9.168],
      [1.424,4.111,12.322],
      [4.382,-0.68,12.256],
    ],
    faces: [
      [4,3,0],
      [7,6,1],
      [1,2,7],
      [3,4,5],
      [5,6,7],
      [6,5,4],
      [8,7,2],
      [2,9,8],
      [11,3,5],
      [3,11,10],
      [14,13,11],
      [13,14,12],
      [1,15,2],
      [9,2,15],
      [10,0,3],
      [0,10,16],
      [6,17,1],
      [15,1,17],
      [0,16,13],
      [13,4,0],
      [17,20,18],
      [18,19,17],
      [13,12,17],
      [6,4,13],
      [20,17,12],
      [17,6,13],
      [19,18,21],
      [21,8,19],
      [11,5,7],
      [8,21,14],
      [8,11,7],
      [11,8,14],
      [10,11,13],
      [13,16,10],
      [15,17,19],
      [8,9,19],
      [15,19,9],
      [20,12,18],
      [14,21,18],
      [14,18,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.675,0.672],[3.826,5.525]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.84,0.72],[4.03,5.77,0.65],[6.78,8.52,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.16,
    sill: false,
    ledge: 3.36,
  },
];

await canalBuilding(survey, facades, {
  slug: "wim-noordhoekkade-648-amsterdam",
  name: "Wim Noordhoekkade 648",
  description: "De gevel aan de waterzijde is circa 5,63 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_02511/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
