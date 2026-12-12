// Wim Noordhoekkade 658 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012244118",
  origin: [129547.8,484477.24],
  groundHeight: 45.507,
  groundSamplePoints: [[5.901,3.465],[6.584,2.301],[5.217,4.628],[6.806,3.997]],
  groundNapM: 2.517,
  parts: [
  {
    vertices: [
      [5.677,0.204,-0.55],
      [-3.371,-5.111,-0.55],
      [-6.105,-0.454,-0.55],
      [3.37,5.108,-0.55],
      [6.077,0.502,-0.55],
      [5.653,0.255,-0.55],
      [-6.105,-0.454,9.079],
      [-3.371,-5.111,9.013],
      [6.077,0.502,9.082],
      [3.37,5.108,9.147],
      [5.653,0.255,9.079],
      [5.677,0.204,9.078],
    ],
    faces: [
      [5,1,2],
      [5,3,4],
      [1,5,0],
      [3,5,2],
      [7,2,1],
      [2,7,6],
      [3,9,8],
      [8,4,3],
      [2,6,3],
      [9,3,6],
      [10,5,4],
      [4,8,10],
      [5,10,11],
      [11,0,5],
      [7,1,0],
      [0,11,7],
      [9,6,10],
      [10,8,9],
      [7,11,10],
      [7,10,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.104,0.454],[3.37,5.108]],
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
  slug: "wim-noordhoekkade-658-amsterdam",
  name: "Wim Noordhoekkade 658",
  description: "De gevel aan de waterzijde is circa 5,4 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_02506/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
