// Oudezijds Voorburgwal 306 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179538",
  origin: [121426.72,487040.96],
  groundHeight: 43.647,
  groundSamplePoints: [[4.672,-0.702],[4.367,-2.219],[4.977,0.816],[5.701,-0.909]],
  groundNapM: 0.657,
  parts: [
  {
    vertices: [
      [-2.827,3.594,-0.55],
      [3.954,2.589,-0.55],
      [2.736,-3.481,-0.55],
      [-3.785,-2.851,-0.55],
      [-3.268,0.625,-0.55],
      [3.389,-0.226,-0.55],
      [-2.827,3.594,12.891],
      [-3.268,0.625,17.027],
      [3.954,2.589,13.118],
      [3.389,-0.226,17.062],
      [-3.785,-2.851,12.227],
      [2.736,-3.481,12.535],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [6,0,4],
      [4,7,6],
      [0,6,1],
      [8,1,6],
      [1,8,5],
      [9,5,8],
      [10,4,3],
      [4,10,7],
      [10,3,2],
      [2,11,10],
      [5,9,11],
      [11,2,5],
      [6,7,9],
      [9,8,6],
      [11,9,7],
      [7,10,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.739,-3.471],[3.958,2.599]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.42,3.66,0.72],[4.56,6.72,0.58],[7.62,9.77,0.58],[10.67,12.83,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 13.75,
    sill: true,
    ledge: 4.28,
    top: {"center":3.1,"width":5.11,"peak":17.79,"eave":13.6,"form":"trap","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "oudezijds-voorburgwal-306-amsterdam",
  name: "Oudezijds Voorburgwal 306",
  description: "De gevel aan de waterzijde is circa 6,19 m breed met trapgevel. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_02162/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
