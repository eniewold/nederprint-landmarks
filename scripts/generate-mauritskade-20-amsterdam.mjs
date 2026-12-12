// Mauritskade 20 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012147496",
  origin: [122709.34,485993.73],
  groundHeight: 43.728,
  groundSamplePoints: [[-0.798,7.269],[-4.361,6.874],[2.766,7.663],[-0.913,8.312]],
  groundNapM: 0.738,
  parts: [
  {
    vertices: [
      [-7.78,5.137,-0.55],
      [6.476,6.716,-0.55],
      [7.781,-5.148,-0.55],
      [-6.476,-6.715,-0.55],
      [6.476,6.716,15.525],
      [-7.78,5.137,15.536],
      [7.781,-5.148,15.661],
      [-6.476,-6.715,15.672],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.479,6.716],[-7.777,5.138]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.81,3.21,0.72],[4.4,6.33,0.65],[7.34,9.26,0.65],[10.27,12.2,0.65],[13.21,15.13,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.49,
    sill: false,
    ledge: 3.45,
  },
];

await canalBuilding(survey, facades, {
  slug: "mauritskade-20-amsterdam",
  name: "Mauritskade 20",
  description: "De gevel aan de waterzijde is circa 14,34 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-20_10-43-25_01979/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
