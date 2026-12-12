// Warmondstraat 75 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012127809",
  origin: [118376.85,485502.12],
  groundHeight: 43.633,
  groundSamplePoints: [[-6.478,-0.026],[-6.484,1.499],[-6.473,-1.551],[-7.528,-0.03]],
  groundNapM: 0.643,
  parts: [
  {
    vertices: [
      [5.137,-3.044,-0.55],
      [-5.113,-3.08,-0.55],
      [-5.134,3.019,-0.55],
      [5.116,3.056,-0.55],
      [1.595,3.043,-0.55],
      [1.559,-3.057,-0.55],
      [-2.069,3.03,-0.55],
      [-2.057,-3.07,-0.55],
      [1.559,-3.057,13.374],
      [1.559,-3.057,13.165],
      [1.595,3.043,13.178],
      [1.595,3.043,13.306],
      [5.137,-3.044,13.098],
      [-2.069,3.03,18.909],
      [-5.134,3.019,13.872],
      [5.116,3.056,13.113],
      [-5.113,-3.08,13.884],
      [-2.057,-3.07,18.904],
    ],
    faces: [
      [5,4,0],
      [4,3,0],
      [6,7,2],
      [7,1,2],
      [4,5,6],
      [7,6,5],
      [10,11,9],
      [8,9,11],
      [12,5,0],
      [5,12,9],
      [2,14,6],
      [13,6,14],
      [3,15,12],
      [12,0,3],
      [14,2,1],
      [1,16,14],
      [4,10,15],
      [15,3,4],
      [6,13,10],
      [10,4,6],
      [11,10,13],
      [16,1,7],
      [7,17,16],
      [9,7,5],
      [9,8,17],
      [7,9,17],
      [9,12,10],
      [15,10,12],
      [14,17,13],
      [17,14,16],
      [11,13,8],
      [17,8,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.139,3.029],[-5.117,-3.071]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.3,3.26,0.72],[4.4,6.85,0.65],[7.86,10.32,0.65],[11.33,13.78,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.7,
    sill: false,
    ledge: 4.01,
  },
];

await canalBuilding(survey, facades, {
  slug: "warmondstraat-75-amsterdam",
  name: "Warmondstraat 75",
  description: "De gevel aan de waterzijde is circa 6,1 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_10_01_06_47_55_00729/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
