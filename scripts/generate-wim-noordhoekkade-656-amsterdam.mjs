// Wim Noordhoekkade 656 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012244117",
  origin: [129545.06,484481.89],
  groundHeight: 45.51,
  groundSamplePoints: [[5.906,3.469],[6.59,2.306],[5.222,4.633],[6.811,4.001]],
  groundNapM: 2.52,
  parts: [
  {
    vertices: [
      [6.11,0.458,-0.55],
      [-3.365,-5.105,-0.55],
      [-6.1,-0.451,-0.55],
      [3.375,5.112,-0.55],
      [-3.721,0.946,-0.55],
      [-1.456,-3.984,-0.55],
      [3.375,5.112,9.039],
      [-3.721,0.946,6.506],
      [-3.721,0.946,8.936],
      [6.11,0.458,9.059],
      [-6.1,-0.451,6.311],
      [-1.456,-3.984,6.381],
      [-1.456,-3.984,8.95],
      [-3.365,-5.105,6.225],
    ],
    faces: [
      [4,3,0],
      [5,1,2],
      [5,4,0],
      [4,5,2],
      [7,8,6],
      [3,4,7],
      [7,6,3],
      [3,6,0],
      [9,0,6],
      [2,10,4],
      [7,4,10],
      [12,7,11],
      [7,12,8],
      [13,2,1],
      [2,13,10],
      [11,5,0],
      [11,9,12],
      [9,11,0],
      [13,1,5],
      [5,11,13],
      [6,8,9],
      [12,9,8],
      [7,10,11],
      [13,11,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.11,0.458],[3.374,5.112]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.79,0.72],[3.98,5.66,0.65],[6.67,8.36,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.0,
    sill: false,
    ledge: 3.31,
  },
];

await canalBuilding(survey, facades, {
  slug: "wim-noordhoekkade-656-amsterdam",
  name: "Wim Noordhoekkade 656",
  description: "De gevel aan de waterzijde is circa 5,4 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_02507/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
