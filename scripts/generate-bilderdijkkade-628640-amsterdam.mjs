// Bilderdijkkade 628–640 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012084689",
  origin: [119828.86,486585.33],
  groundHeight: 43.517,
  groundSamplePoints: [[7.931,3.277],[9.679,-0.959],[6.182,7.513],[8.901,3.678]],
  groundNapM: 0.527,
  parts: [
  {
    vertices: [
      [10.181,-5.698,-0.55],
      [-3.186,-11.214,-0.55],
      [-10.179,5.731,-0.55],
      [3.187,11.247,-0.55],
      [1.966,10.742,-0.55],
      [8.994,-6.188,-0.55],
      [3.187,11.247,16.062],
      [1.966,10.742,19.539],
      [-3.186,-11.214,19.598],
      [8.994,-6.188,19.532],
      [10.181,-5.698,16.152],
      [-10.179,5.731,19.605],
    ],
    faces: [
      [5,3,0],
      [4,5,1],
      [1,2,4],
      [3,5,4],
      [4,7,6],
      [6,3,4],
      [9,1,5],
      [1,9,8],
      [3,6,0],
      [10,0,6],
      [8,2,1],
      [2,8,11],
      [10,5,0],
      [5,10,9],
      [2,11,7],
      [7,4,2],
      [6,7,10],
      [9,10,7],
      [8,9,7],
      [7,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[10.18,-5.71],[3.186,11.234]],
    margin: 0.24,
    bays: 6,
    entrance: 3,
    storeys: [[0.81,3.04,0.72],[3.84,5.6,0.65],[6.62,8.38,0.65],[9.21,10.98,0.65],[11.99,13.75,0.65],[14.76,16.53,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 17.45,
    sill: false,
    ledge: 3.28,
  },
];

await canalBuilding(survey, facades, {
  slug: "bilderdijkkade-628640-amsterdam",
  name: "Bilderdijkkade 628–640",
  description: "De gevel aan de waterzijde is circa 18,33 m breed met een uitstekende daklijst. Het model heeft 6 vensterassen en 6 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_10-53-44_00020/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
