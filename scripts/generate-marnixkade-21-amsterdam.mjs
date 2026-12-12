// Marnixkade 21 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168680",
  origin: [120554.03,488431.38],
  groundHeight: 42.956,
  groundSamplePoints: [[-7.421,2.92],[-7.952,1.574],[-6.891,4.267],[-8.398,3.305]],
  groundNapM: -0.034,
  parts: [
  {
    vertices: [
      [-5.105,5.118,-0.55],
      [7.231,0.274,-0.55],
      [5.114,-5.116,-0.55],
      [-7.227,-0.269,-0.55],
      [-1.233,3.598,-0.55],
      [1.223,2.633,-0.55],
      [3.87,1.594,-0.55],
      [1.772,-3.803,-0.55],
      [-0.862,-2.769,-0.55],
      [-3.316,-1.804,-0.55],
      [-0.862,-2.769,15.09],
      [1.772,-3.803,18.089],
      [1.223,2.633,15.06],
      [-1.233,3.598,17.936],
      [5.114,-5.116,12.831],
      [7.231,0.274,12.786],
      [-3.316,-1.804,17.964],
      [3.87,1.594,18.074],
      [-7.227,-0.269,13.73],
      [-5.105,5.118,13.746],
    ],
    faces: [
      [1,7,6],
      [7,1,2],
      [6,7,8],
      [4,3,0],
      [6,8,5],
      [5,8,9],
      [3,4,9],
      [5,9,4],
      [10,8,7],
      [7,11,10],
      [4,13,12],
      [12,5,4],
      [1,15,2],
      [14,2,15],
      [14,7,2],
      [7,14,11],
      [10,9,8],
      [9,10,16],
      [5,12,6],
      [17,6,12],
      [6,17,15],
      [15,1,6],
      [18,3,9],
      [9,16,18],
      [0,19,4],
      [13,4,19],
      [18,0,3],
      [0,18,19],
      [12,13,16],
      [16,10,12],
      [10,11,17],
      [17,12,10],
      [11,14,15],
      [15,17,11],
      [16,13,18],
      [19,18,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.104,5.118],[-7.227,-0.268]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.91,0.72],[4.99,7.26,0.58],[8.16,10.42,0.58],[11.32,13.59,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 14.23,
    sill: true,
    ledge: 4.43,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixkade-21-amsterdam",
  name: "Marnixkade 21",
  description: "De gevel aan de waterzijde is circa 5,79 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_02206/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
