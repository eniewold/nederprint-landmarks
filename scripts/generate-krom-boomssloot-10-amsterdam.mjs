// Krom Boomssloot 10 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182969",
  origin: [121987.66,487261.04],
  groundHeight: 44.784,
  groundSamplePoints: [[2.586,-1.083],[2.145,-2.492],[3.027,0.326],[3.588,-1.397]],
  groundNapM: 1.794,
  parts: [
  {
    vertices: [
      [0.415,-3.499,-0.55],
      [-2.658,-0.865,-0.55],
      [0.62,3.346,-0.55],
      [2.179,2.139,-0.55],
      [1.351,-0.508,-0.55],
      [-0.951,1.327,-0.55],
      [1.351,-0.508,16.27],
      [2.179,2.139,12.169],
      [0.62,3.346,12.18],
      [-0.951,1.327,16.223],
      [-2.658,-0.865,11.541],
      [0.415,-3.499,11.365],
    ],
    faces: [
      [4,0,1],
      [5,2,3],
      [5,4,1],
      [4,5,3],
      [3,7,4],
      [6,4,7],
      [8,2,5],
      [5,9,8],
      [2,8,7],
      [7,3,2],
      [10,5,1],
      [5,10,9],
      [11,1,0],
      [1,11,10],
      [4,6,11],
      [11,0,4],
      [9,6,8],
      [7,8,6],
      [11,6,9],
      [9,10,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.415,-3.498],[2.18,2.139]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.05,0.72],[4.24,6.25,0.65],[7.26,9.27,0.65],[10.28,12.29,0.65]],
    depth: 0.26,
    arch: 0,
    crown: 12.93,
    sill: false,
    ledge: 3.57,
  },
];

await canalBuilding(survey, facades, {
  slug: "krom-boomssloot-10-amsterdam",
  name: "Krom Boomssloot 10",
  description: "De gevel aan de waterzijde is circa 5,91 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_00923/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
