// Majanggracht 8 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012121782",
  origin: [123851.06,487943.1],
  groundHeight: 43.533,
  groundSamplePoints: [[6.709,-1.888],[7.022,-0.81],[6.396,-2.966],[7.717,-2.181]],
  groundNapM: 0.543,
  parts: [
  {
    vertices: [
      [-5.985,-0.665,-0.55],
      [-4.54,3.198,-0.55],
      [-4.884,3.291,-0.55],
      [-4.777,3.66,-0.55],
      [6.04,0.631,-0.55],
      [4.788,-3.681,-0.55],
      [-1.406,2.716,-0.55],
      [-2.758,-1.569,-0.55],
      [4.788,-3.681,17.217],
      [6.04,0.631,17.204],
      [-4.777,3.66,15.468],
      [-4.884,3.291,15.468],
      [-4.54,3.198,15.471],
      [-2.758,-1.569,17.199],
      [-2.758,-1.569,15.493],
      [-5.985,-0.665,15.467],
      [-1.406,2.716,15.495],
      [-1.406,2.716,17.187],
    ],
    faces: [
      [1,3,6],
      [6,4,5],
      [1,7,0],
      [3,1,2],
      [7,6,5],
      [7,1,6],
      [4,9,5],
      [8,5,9],
      [10,3,2],
      [2,11,10],
      [11,2,1],
      [1,12,11],
      [14,7,5],
      [14,8,13],
      [8,14,5],
      [15,1,0],
      [1,15,12],
      [16,17,9],
      [4,6,16],
      [16,9,4],
      [15,0,7],
      [7,14,15],
      [17,16,14],
      [14,13,17],
      [3,10,6],
      [16,6,10],
      [8,9,17],
      [17,13,8],
      [15,14,12],
      [10,11,12],
      [16,12,14],
      [16,10,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.786,-3.667],[6.039,0.645]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.71,0.72],[3.9,5.62,0.65],[6.63,8.34,0.65],[9.35,11.07,0.65],[12.08,13.8,0.65],[14.81,16.53,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 17.17,
    sill: false,
    ledge: 3.23,
  },
];

await canalBuilding(survey, facades, {
  slug: "majanggracht-8-amsterdam",
  name: "Majanggracht 8",
  description: "De gevel aan de waterzijde is circa 4,49 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 6 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_08-26-12_02659/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
