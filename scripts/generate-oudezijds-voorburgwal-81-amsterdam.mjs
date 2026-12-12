// Oudezijds Voorburgwal 81 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177704",
  origin: [121732.21,487424.98],
  groundHeight: 44.053,
  groundSamplePoints: [[-10.964,5.209],[-10.268,6.115],[-11.66,4.303],[-11.797,5.849]],
  groundNapM: 1.063,
  parts: [
  {
    vertices: [
      [10.817,-2.325,-0.55],
      [9.024,-6.387,-0.55],
      [-11.286,2.578,-0.55],
      [-8.501,6.203,-0.55],
      [0.993,2.012,-0.55],
      [-0.99,-1.967,-0.55],
      [-9.6,4.771,-0.55],
      [-8.501,6.203,10.09],
      [-9.6,4.771,10.699],
      [-9.6,4.771,13.338],
      [0.18,0.381,10.371],
      [0.18,0.381,13.379],
      [-11.286,2.578,14.423],
      [-0.99,-1.967,4.432],
      [-0.99,-1.967,13.981],
      [9.024,-6.387,4.311],
      [10.817,-2.325,4.272],
      [0.18,0.381,4.408],
      [0.993,2.012,4.391],
      [0.993,2.012,10.009],
    ],
    faces: [
      [5,2,6],
      [5,3,4],
      [4,0,1],
      [3,5,6],
      [5,4,1],
      [7,3,6],
      [8,9,7],
      [7,6,8],
      [11,8,10],
      [8,11,9],
      [13,2,5],
      [13,14,12],
      [2,13,12],
      [8,6,2],
      [2,12,8],
      [15,5,1],
      [5,15,13],
      [0,16,1],
      [15,1,16],
      [17,10,13],
      [14,13,10],
      [18,19,17],
      [10,17,19],
      [11,10,19],
      [3,7,18],
      [18,4,3],
      [19,18,7],
      [4,18,16],
      [16,0,4],
      [8,12,14],
      [14,10,8],
      [9,11,7],
      [19,7,11],
      [13,15,17],
      [18,17,16],
      [15,16,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-8.501,6.199],[-11.286,2.574]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.81,4.07,0.72],[5.26,7.95,0.65],[8.96,11.65,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.01,
    sill: false,
    ledge: 4.31,
    top: {"center":2.29,"width":3.49,"peak":16.89,"eave":11.86,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "oudezijds-voorburgwal-81-amsterdam",
  name: "Oudezijds Voorburgwal 81",
  description: "De gevel aan de waterzijde is circa 4,57 m breed met halsgevel. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_01758/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
