// Stettineiland 18 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012247654",
  origin: [120363.07,489628.5],
  groundHeight: 42.661,
  groundSamplePoints: [[2.539,2.12],[-2.529,-2.115]],
  groundNapM: -0.329,
  parts: [
  {
    vertices: [
      [5.193,-3.149,-0.55],
      [2.198,-5.655,-0.55],
      [-5.187,3.162,-0.55],
      [-2.187,5.662,-0.55],
      [-0.654,3.831,-0.55],
      [-3.636,1.312,-0.55],
      [2.552,0.003,-0.55],
      [-0.453,-2.49,-0.55],
      [-0.654,3.831,10.348],
      [-0.654,3.831,8.304],
      [-3.636,1.312,7.771],
      [-3.636,1.312,10.375],
      [-0.453,-2.49,14.799],
      [-5.187,3.162,8.09],
      [-2.187,5.662,8.619],
      [2.198,-5.655,11.128],
      [5.193,-3.149,11.148],
      [-0.453,-2.49,14.855],
      [2.552,0.003,14.803],
      [2.552,0.003,14.862],
    ],
    faces: [
      [6,0,1],
      [2,4,5],
      [4,2,3],
      [7,6,1],
      [5,4,7],
      [6,7,4],
      [10,11,9],
      [8,9,11],
      [10,5,7],
      [10,12,11],
      [12,10,7],
      [10,2,5],
      [2,10,13],
      [2,13,3],
      [14,3,13],
      [3,14,9],
      [9,4,3],
      [15,1,0],
      [0,16,15],
      [15,7,1],
      [12,15,17],
      [7,15,12],
      [18,19,16],
      [0,6,16],
      [18,16,6],
      [12,17,18],
      [19,18,17],
      [9,8,18],
      [6,4,9],
      [9,18,6],
      [13,10,9],
      [9,14,13],
      [15,16,19],
      [19,17,15],
      [11,12,8],
      [18,8,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.198,-5.657],[5.194,-3.153]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.71,0.72],[3.9,5.57,0.65],[6.58,8.25,0.65],[9.26,10.93,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.57,
    sill: false,
    ledge: 3.23,
  },
];

await canalBuilding(survey, facades, {
  slug: "stettineiland-18-amsterdam",
  name: "Stettineiland 18",
  description: "De gevel aan de waterzijde is circa 3,9 m breed met een uitstekende daklijst. Het model heeft 1 vensteras en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_29_07_54_42_00110/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
