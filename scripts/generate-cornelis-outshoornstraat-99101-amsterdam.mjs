// Cornelis Outshoornstraat 99–101 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012096184",
  origin: [114669.83,488240.49],
  groundHeight: 42.228,
  groundSamplePoints: [[-1.859,-11.803],[-1.84,-12.853],[0.259,-11.765],[2.376,-11.727]],
  groundNapM: -0.762,
  parts: [
  {
    vertices: [
      [-4.145,-1.244,-0.55],
      [-5.184,-1.264,-0.55],
      [-5.215,1.165,-0.55],
      [-4.164,1.175,-0.55],
      [-4.364,10.334,-0.55],
      [4.131,10.495,-0.55],
      [4.474,-10.336,-0.55],
      [-3.995,-10.487,-0.55],
      [-0.103,10.415,-0.55],
      [0.234,-10.411,-0.55],
      [-4.164,1.175,6.155],
      [-5.215,1.165,5.504],
      [-4.364,10.334,6.12],
      [-5.184,-1.264,5.499],
      [-4.145,-1.244,6.144],
      [-3.995,-10.487,6.147],
      [-0.103,10.415,8.762],
      [4.131,10.495,6.108],
      [0.234,-10.411,8.77],
      [4.474,-10.336,6.112],
    ],
    faces: [
      [0,1,2],
      [3,4,8],
      [3,5,6],
      [9,7,0],
      [0,2,3],
      [5,3,8],
      [6,9,0],
      [0,3,6],
      [2,11,3],
      [10,3,11],
      [12,4,3],
      [3,10,12],
      [13,1,0],
      [0,14,13],
      [13,2,1],
      [2,13,11],
      [14,0,7],
      [7,15,14],
      [4,12,8],
      [16,8,12],
      [8,16,17],
      [17,5,8],
      [15,7,9],
      [9,18,15],
      [5,17,6],
      [19,6,17],
      [19,9,6],
      [9,19,18],
      [14,15,18],
      [11,13,14],
      [16,12,10],
      [14,18,10],
      [10,11,14],
      [16,10,18],
      [17,16,19],
      [18,19,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.0,-10.491],[4.469,-10.34]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.06,0.72],[4.25,6.02,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.66,
    sill: false,
    ledge: 3.58,
    top: {"center":4.24,"width":7.39,"peak":10.39,"eave":6.51,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "cornelis-outshoornstraat-99101-amsterdam",
  name: "Cornelis Outshoornstraat 99–101",
  description: "De gevel aan de waterzijde is circa 8,47 m breed met tuitgevel. Het model heeft 3 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-15_07-39-50_00656/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
