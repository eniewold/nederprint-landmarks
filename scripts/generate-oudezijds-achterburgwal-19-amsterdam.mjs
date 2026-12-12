// Oudezijds Achterburgwal 19 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177986",
  origin: [121826.82,487474.2],
  groundHeight: 43.409,
  groundSamplePoints: [[-7.469,4.251],[-6.733,5.388],[-8.206,3.113],[-8.351,4.821]],
  groundNapM: 0.419,
  parts: [
  {
    vertices: [
      [7.623,-1.115,-0.55],
      [5.12,-5.865,-0.55],
      [-7.809,1.245,-0.55],
      [-4.863,5.797,-0.55],
      [6.393,-3.451,-0.55],
      [-5.873,0.181,-0.55],
      [-7.192,2.197,-0.55],
      [-6.235,3.676,-0.55],
      [-5.873,0.181,8.15],
      [5.12,-5.865,8.451],
      [-7.809,1.245,12.599],
      [-5.873,0.181,12.459],
      [7.623,-1.115,8.762],
      [-4.863,5.797,8.833],
      [6.393,-3.451,12.645],
      [-7.192,2.197,10.982],
      [-7.192,2.197,9.837],
      [-6.539,1.782,11.004],
      [-6.539,1.782,9.78],
      [-6.235,3.676,12.541],
    ],
    faces: [
      [5,4,1],
      [5,2,6],
      [5,3,0],
      [4,5,0],
      [5,6,7],
      [3,5,7],
      [8,5,1],
      [1,9,8],
      [8,2,5],
      [8,11,10],
      [2,8,10],
      [3,13,12],
      [12,0,3],
      [4,14,9],
      [9,1,4],
      [16,6,2],
      [16,10,15],
      [10,16,2],
      [16,15,17],
      [17,18,16],
      [16,7,6],
      [7,16,19],
      [13,3,7],
      [7,19,13],
      [0,12,4],
      [14,4,12],
      [18,17,11],
      [11,8,18],
      [15,10,17],
      [11,17,10],
      [18,19,16],
      [19,8,9],
      [8,19,18],
      [19,9,14],
      [12,13,14],
      [19,14,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.863,5.792],[-7.809,1.242]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,4.05,0.72],[5.13,7.14,0.58],[8.04,10.05,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 10.41,
    sill: true,
    ledge: 4.29,
  },
];

await canalBuilding(survey, facades, {
  slug: "oudezijds-achterburgwal-19-amsterdam",
  name: "Oudezijds Achterburgwal 19",
  description: "De gevel aan de waterzijde is circa 5,42 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_01539/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
