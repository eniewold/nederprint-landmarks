// Passeerdersgracht 2 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173814",
  origin: [120594.79,486744.34],
  groundHeight: 44.151,
  groundSamplePoints: [[2.031,-3.633],[2.808,-3.199],[1.254,-4.067],[2.543,-4.55]],
  groundNapM: 1.161,
  parts: [
  {
    vertices: [
      [-2.928,1.577,-0.55],
      [0.179,3.314,-0.55],
      [2.927,-1.602,-0.55],
      [1.552,-2.371,-0.55],
      [1.328,-1.977,-0.55],
      [0.105,-3.178,-0.55],
      [-0.181,-3.339,-0.55],
      [-1.242,2.519,-0.55],
      [0.179,3.314,10.685],
      [-1.242,2.519,12.764],
      [-2.928,1.577,9.955],
      [-0.181,-3.339,9.982],
      [0.105,-3.178,10.46],
      [2.927,-1.602,10.86],
      [1.328,-1.977,12.861],
      [1.552,-2.371,12.87],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [0,5,6],
      [4,0,7],
      [1,4,7],
      [0,4,5],
      [7,9,8],
      [8,1,7],
      [10,0,6],
      [6,11,10],
      [11,6,5],
      [5,12,11],
      [1,8,2],
      [13,2,8],
      [12,5,4],
      [4,14,12],
      [0,10,7],
      [9,7,10],
      [14,4,3],
      [3,15,14],
      [13,3,2],
      [3,13,15],
      [12,10,11],
      [10,12,14],
      [10,14,9],
      [8,9,13],
      [15,13,14],
      [14,13,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.182,-3.323],[2.926,-1.586]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.08,0.72],[5.16,7.39,0.58],[8.29,10.52,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 11.16,
    sill: true,
    ledge: 4.6,
  },
];

await canalBuilding(survey, facades, {
  slug: "passeerdersgracht-2-amsterdam",
  name: "Passeerdersgracht 2",
  description: "De gevel aan de waterzijde is circa 3,56 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_10-00-02_00014/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
