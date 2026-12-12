// Prinsengracht 1 · pand 177419 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177419",
  origin: [121040.41,488140.13],
  groundHeight: 44.147,
  groundSamplePoints: [[-3.501,2.005],[-3.032,2.869],[-4.424,2.505],[-3.955,3.369]],
  groundNapM: 1.157,
  parts: [
  {
    vertices: [
      [-1.378,3.099,-0.55],
      [3.377,0.236,-0.55],
      [1.232,-3.015,-0.55],
      [-3.253,-0.355,-0.55],
      [-2.21,1.565,-0.55],
      [2.75,-0.714,-0.55],
      [-1.378,3.099,9.081],
      [-2.21,1.565,11.74],
      [-3.253,-0.355,8.38],
      [3.377,0.236,9.456],
      [1.232,-3.015,8.175],
      [2.75,-0.714,12.401],
      [2.75,-0.714,11.184],
      [0.15,0.264,11.764],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [6,0,4],
      [4,7,6],
      [8,4,3],
      [4,8,7],
      [0,6,1],
      [9,1,6],
      [10,3,2],
      [3,10,8],
      [12,13,11],
      [1,9,5],
      [12,5,9],
      [12,11,10],
      [2,5,10],
      [12,10,5],
      [7,13,6],
      [9,6,13],
      [12,9,13],
      [10,11,13],
      [13,7,8],
      [8,10,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.377,3.089],[-3.252,-0.367]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.7,3.64,0.72],[4.82,6.62,0.58],[7.52,9.32,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 9.68,
    sill: true,
    ledge: 3.98,
    top: {"center":1.97,"width":2.85,"peak":15.16,"eave":9.53,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-1-12177419-amsterdam",
  name: "Prinsengracht 1 · pand 177419",
  description: "De gevel aan de waterzijde is circa 3,93 m breed met halsgevel. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_02051/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
