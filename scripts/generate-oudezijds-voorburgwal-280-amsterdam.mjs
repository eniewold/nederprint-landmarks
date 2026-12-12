// Oudezijds Voorburgwal 280 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167913",
  origin: [121453.77,487137.2],
  groundHeight: 43.715,
  groundSamplePoints: [[5.562,-1.443],[5.765,-3.214],[5.055,-4.468],[6.475,-1.96]],
  groundNapM: 0.725,
  parts: [
  {
    vertices: [
      [2.253,-4.549,-0.55],
      [-4.366,-1.24,-0.55],
      [-3.335,4.388,-0.55],
      [-0.409,3.549,-0.55],
      [5.111,0.495,-0.55],
      [-2.532,4.158,-0.55],
      [-3.706,2.36,-0.55],
      [3.729,-1.944,-0.55],
      [2.253,-4.549,12.331],
      [3.729,-1.944,17.167],
      [-4.366,-1.24,11.414],
      [-2.532,4.158,13.531],
      [-2.532,4.158,3.055],
      [-3.131,2.027,3.004],
      [-3.131,2.027,16.968],
      [-3.706,2.36,2.968],
      [-3.706,2.36,16.951],
      [5.111,0.495,12.69],
      [-0.409,3.549,12.729],
      [-3.335,4.388,3.003],
    ],
    faces: [
      [7,3,4],
      [7,0,1],
      [6,2,5],
      [1,3,7],
      [3,1,6],
      [3,6,5],
      [7,9,8],
      [8,0,7],
      [10,1,0],
      [0,8,10],
      [11,12,13],
      [13,14,11],
      [15,16,13],
      [14,13,16],
      [3,18,17],
      [17,4,3],
      [4,17,7],
      [9,7,17],
      [2,19,5],
      [12,5,19],
      [15,2,6],
      [2,15,19],
      [15,6,1],
      [15,10,16],
      [10,15,1],
      [12,11,18],
      [3,5,12],
      [12,18,3],
      [13,12,15],
      [19,15,12],
      [14,10,8],
      [8,9,14],
      [10,14,16],
      [9,17,18],
      [11,14,18],
      [9,18,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.257,-4.539],[5.097,0.476]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.69,0.72],[4.77,6.87,0.58],[7.77,9.87,0.58],[10.77,12.87,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 13.51,
    sill: true,
    ledge: 4.21,
    top: {"center":2.88,"width":4.68,"peak":19.61,"eave":13.36,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "oudezijds-voorburgwal-280-amsterdam",
  name: "Oudezijds Voorburgwal 280",
  description: "De gevel aan de waterzijde is circa 5,76 m breed met halsgevel. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_02143/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
