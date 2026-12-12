// Da Costakade 34 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012160170",
  origin: [119881.79,487135.7],
  groundHeight: 44.551,
  groundSamplePoints: [[4.41,-0.642],[4.995,2.093],[3.825,-3.377],[5.437,-0.862]],
  groundNapM: 1.561,
  parts: [
  {
    vertices: [
      [3.971,3.149,-0.55],
      [2.751,-1.862,-0.55],
      [1.92,-5.833,-0.55],
      [-4.386,-5.639,-0.55],
      [-1.748,5.921,-0.55],
      [-0.718,6.302,-0.55],
      [4.261,5.109,-0.55],
      [3.8,3.188,-0.55],
      [1.92,-5.833,16.225],
      [2.751,-1.862,16.237],
      [-4.386,-5.639,16.405],
      [3.8,3.188,16.254],
      [4.261,5.109,16.258],
      [3.971,3.149,16.249],
      [-0.718,6.302,16.41],
      [-1.748,5.921,16.435],
    ],
    faces: [
      [1,2,3],
      [7,4,5],
      [5,6,7],
      [7,0,1],
      [4,1,3],
      [4,7,1],
      [1,9,8],
      [8,2,1],
      [8,3,2],
      [3,8,10],
      [6,12,11],
      [11,7,6],
      [7,11,13],
      [13,0,7],
      [4,15,14],
      [14,5,4],
      [5,14,12],
      [12,6,5],
      [10,4,3],
      [4,10,15],
      [0,13,9],
      [9,1,0],
      [10,8,9],
      [14,15,11],
      [11,12,14],
      [9,13,11],
      [10,9,15],
      [9,11,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.92,-5.83],[4.26,5.11]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,3.08,0.72],[4.27,6.33,0.65],[7.34,9.41,0.65],[10.42,12.49,0.65],[13.5,15.57,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 16.21,
    sill: false,
    ledge: 3.6,
  },
];

await canalBuilding(survey, facades, {
  slug: "da-costakade-34-amsterdam",
  name: "Da Costakade 34",
  description: "De gevel aan de waterzijde is circa 11,19 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_10-53-44_00592/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
