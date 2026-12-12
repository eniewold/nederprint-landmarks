// Recht Boomssloot 94 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182079",
  origin: [122099.65,487197.02],
  groundHeight: 44.386,
  groundSamplePoints: [[2.926,3.026],[2.131,3.809],[3.721,2.244],[3.663,3.775]],
  groundNapM: 1.396,
  parts: [
  {
    vertices: [
      [-0.383,-3.62,-0.55],
      [-3.566,-0.535,-0.55],
      [0.39,3.616,-0.55],
      [3.57,0.484,-0.55],
      [-3.314,-0.27,-0.55],
      [1.489,-1.677,-0.55],
      [-0.646,0.109,9.928],
      [-0.646,0.109,8.738],
      [1.489,-1.677,8.612],
      [1.489,-1.677,9.967],
      [-0.383,-3.62,8.73],
      [-3.314,-0.27,8.902],
      [-3.566,-0.535,8.918],
      [0.39,3.616,9.965],
      [-3.314,-0.27,9.868],
      [3.57,0.484,10.022],
    ],
    faces: [
      [0,1,4],
      [5,2,3],
      [4,5,0],
      [2,5,4],
      [9,7,8],
      [7,9,6],
      [5,8,0],
      [10,0,8],
      [11,4,1],
      [1,12,11],
      [11,2,4],
      [11,14,13],
      [2,11,13],
      [3,15,8],
      [8,5,3],
      [9,8,15],
      [2,13,3],
      [15,3,13],
      [10,1,0],
      [1,10,12],
      [6,11,7],
      [11,6,14],
      [9,15,6],
      [13,14,6],
      [13,6,15],
      [10,8,7],
      [11,12,10],
      [10,7,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.569,0.499],[0.389,3.63]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.1,0.72],[4.29,6.29,0.65],[7.3,9.29,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.93,
    sill: false,
    ledge: 3.62,
  },
];

await canalBuilding(survey, facades, {
  slug: "recht-boomssloot-94-amsterdam",
  name: "Recht Boomssloot 94",
  description: "De gevel aan de waterzijde is circa 4,46 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_01161/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
