// Prinsengracht 261 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169584",
  origin: [120749.76,487612.52],
  groundHeight: 43.637,
  groundSamplePoints: [[-11.131,6.34],[-10.425,7.603],[-11.836,5.076],[-12.048,6.851]],
  groundNapM: 0.647,
  parts: [
  {
    vertices: [
      [-9.085,6.931,-0.55],
      [-8.598,7.803,-0.55],
      [-8.729,7.877,-0.55],
      [-8.539,8.217,-0.55],
      [11.364,-3.134,-0.55],
      [8.495,-8.164,-0.55],
      [-11.362,3.161,-0.55],
      [-9.216,7.004,-0.55],
      [10.01,-5.51,-0.55],
      [-9.822,5.917,-0.55],
      [-8.598,7.803,11.469],
      [-9.085,6.931,13.027],
      [-8.729,7.877,11.472],
      [-8.539,8.217,10.867],
      [11.364,-3.134,10.68],
      [-9.216,7.004,13.03],
      [-9.822,5.917,14.968],
      [-11.362,3.161,10.114],
      [8.495,-8.164,10.239],
      [10.01,-5.51,14.94],
    ],
    faces: [
      [8,5,6],
      [9,7,0],
      [1,2,3],
      [0,4,8],
      [8,6,9],
      [4,1,3],
      [8,9,0],
      [4,0,1],
      [10,1,0],
      [0,11,10],
      [10,2,1],
      [2,10,12],
      [13,3,2],
      [2,12,13],
      [3,13,14],
      [14,4,3],
      [7,15,11],
      [11,0,7],
      [15,7,9],
      [9,16,15],
      [17,9,6],
      [9,17,16],
      [17,6,5],
      [5,18,17],
      [4,14,8],
      [19,8,14],
      [8,19,18],
      [18,5,8],
      [15,16,11],
      [13,12,10],
      [19,14,13],
      [19,11,16],
      [19,13,10],
      [10,11,19],
      [18,19,16],
      [16,17,18],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-8.541,8.209],[-11.363,3.154]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,3.38,0.72],[4.46,6.13,0.58],[7.03,8.7,0.58],[9.6,11.27,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 11.63,
    sill: true,
    ledge: 3.62,
    top: {"center":2.89,"width":4.71,"peak":17.77,"eave":11.48,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-261-amsterdam",
  name: "Prinsengracht 261",
  description: "De gevel aan de waterzijde is circa 5,79 m breed met halsgevel. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_03189/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
