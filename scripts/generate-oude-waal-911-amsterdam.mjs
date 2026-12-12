// Oude Waal 9–11 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171843",
  origin: [122051.45,487364.83],
  groundHeight: 44.532,
  groundSamplePoints: [[5.54,5.827],[6.902,4.545],[4.178,7.11],[6.26,6.592]],
  groundNapM: 1.542,
  parts: [
  {
    vertices: [
      [1.889,7.409,-0.55],
      [7.338,2.28,-0.55],
      [-1.641,-7.371,-0.55],
      [-7.452,-2.252,-0.55],
      [-6.726,-1.501,-0.55],
      [4.675,4.786,-0.55],
      [-0.711,-6.371,-0.55],
      [1.889,7.409,9.743],
      [-6.726,-1.501,9.626],
      [-3.639,-4.0,10.281],
      [-3.639,-4.0,14.852],
      [-6.382,-1.78,10.209],
      [-6.726,-1.501,10.199],
      [-7.452,-2.252,9.822],
      [4.675,4.786,14.793],
      [7.338,2.28,10.06],
      [-1.641,-7.371,9.865],
      [-0.711,-6.371,9.989],
      [-0.711,-6.371,10.359],
      [-0.93,-6.194,10.353],
    ],
    faces: [
      [4,0,5],
      [5,1,6],
      [4,2,3],
      [6,4,5],
      [2,4,6],
      [8,0,4],
      [0,8,7],
      [9,10,11],
      [12,11,8],
      [8,4,3],
      [8,13,12],
      [13,8,3],
      [0,7,5],
      [14,5,7],
      [5,14,15],
      [15,1,5],
      [13,3,2],
      [2,16,13],
      [1,15,17],
      [17,6,1],
      [17,18,16],
      [2,6,16],
      [17,16,6],
      [17,19,18],
      [10,9,19],
      [13,16,9],
      [11,12,13],
      [19,9,16],
      [18,19,16],
      [11,13,9],
      [8,11,7],
      [14,7,10],
      [11,10,7],
      [17,15,19],
      [10,19,14],
      [14,19,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.339,2.28],[1.89,7.409]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.37,3.19,0.72],[4.82,7.07,0.65],[7.66,9.9,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.69,
    sill: false,
    ledge: 3.87,
    top: {"center":3.74,"width":6.4,"peak":15.61,"eave":10.54,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "oude-waal-911-amsterdam",
  name: "Oude Waal 9–11",
  description: "De gevel aan de waterzijde is circa 7,48 m breed met halsgevel. Het model heeft 5 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_01994/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
