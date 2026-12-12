// Keizersgracht 502 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169295",
  origin: [120850.78,486567.9],
  groundHeight: 44.007,
  groundSamplePoints: [[5.604,4.465],[4.698,5.377],[6.511,3.553],[6.349,5.205]],
  groundNapM: 1.017,
  parts: [
  {
    vertices: [
      [-3.397,-5.49,-0.55],
      [-6.301,-1.722,-0.55],
      [2.834,5.323,-0.55],
      [6.528,1.801,-0.55],
      [6.458,1.675,-0.55],
      [-5.396,-1.024,-0.55],
      [5.015,3.243,-0.55],
      [-2.452,-4.804,-0.55],
      [5.015,3.243,15.004],
      [2.834,5.323,10.214],
      [6.528,1.801,10.755],
      [6.458,1.675,10.636],
      [-3.596,-3.335,14.942],
      [-3.596,-3.335,10.493],
      [-2.452,-4.804,10.469],
      [-2.452,-4.804,11.111],
      [-3.397,-5.49,10.293],
      [-6.301,-1.722,10.356],
      [-5.396,-1.024,10.231],
      [-5.283,-1.169,10.527],
      [-5.396,-1.024,10.53],
    ],
    faces: [
      [6,5,2],
      [6,3,4],
      [5,7,0],
      [5,0,1],
      [7,6,4],
      [5,6,7],
      [2,9,6],
      [8,6,9],
      [6,8,10],
      [10,3,6],
      [3,10,11],
      [11,4,3],
      [15,13,14],
      [13,15,12],
      [16,0,7],
      [7,14,16],
      [16,1,0],
      [1,16,17],
      [14,7,4],
      [14,11,15],
      [11,14,4],
      [5,18,9],
      [9,2,5],
      [13,12,19],
      [20,19,18],
      [1,17,18],
      [18,5,1],
      [20,18,17],
      [8,11,10],
      [15,8,12],
      [11,8,15],
      [8,9,12],
      [19,12,9],
      [18,19,9],
      [16,13,17],
      [16,14,13],
      [20,17,19],
      [19,17,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.459,1.689],[2.834,5.338]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.5,3.62,0.72],[4.57,7.12,0.65],[8.13,10.69,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.61,
    sill: false,
    ledge: 4.18,
    top: {"center":2.57,"width":4.06,"peak":14.72,"eave":11.46,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "keizersgracht-502-amsterdam",
  name: "Keizersgracht 502",
  description: "De gevel aan de waterzijde is circa 5,14 m breed met halsgevel. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-21-55_00163/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
