// Jacob Husleystraat 2–4 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012145604",
  origin: [114770.37,488242.35],
  groundHeight: 42.296,
  groundSamplePoints: [[0.313,-11.73],[2.431,-11.685],[-1.805,-11.774],[0.335,-12.78]],
  groundNapM: -0.694,
  parts: [
  {
    vertices: [
      [-4.158,-1.213,-0.55],
      [-5.156,-1.234,-0.55],
      [-5.207,1.205,-0.55],
      [-4.209,1.225,-0.55],
      [-4.397,10.277,-0.55],
      [4.103,10.454,-0.55],
      [4.525,-10.286,-0.55],
      [-3.947,-10.464,-0.55],
      [0.31,-10.375,-0.55],
      [-0.138,10.366,-0.55],
      [-4.209,1.225,6.066],
      [-5.207,1.205,5.448],
      [4.525,-10.286,6.05],
      [4.103,10.454,6.045],
      [-0.138,10.366,8.716],
      [-4.397,10.277,6.075],
      [-5.156,-1.234,5.445],
      [-4.158,-1.213,6.063],
      [-3.947,-10.464,6.066],
      [0.31,-10.375,8.704],
    ],
    faces: [
      [8,7,0],
      [3,1,2],
      [3,4,9],
      [0,5,6],
      [6,8,0],
      [1,3,0],
      [5,3,9],
      [5,0,3],
      [2,11,3],
      [10,3,11],
      [5,13,6],
      [12,6,13],
      [9,14,13],
      [13,5,9],
      [10,4,3],
      [4,10,15],
      [16,1,0],
      [0,17,16],
      [16,2,1],
      [2,16,11],
      [18,7,8],
      [8,19,18],
      [17,0,7],
      [7,18,17],
      [12,8,6],
      [8,12,19],
      [4,15,9],
      [14,9,15],
      [17,18,19],
      [11,16,10],
      [14,15,10],
      [17,19,14],
      [17,10,16],
      [17,14,10],
      [12,13,19],
      [14,19,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.951,-10.469],[4.52,-10.291]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.02,0.72],[4.21,5.96,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.6,
    sill: false,
    ledge: 3.54,
    top: {"center":4.24,"width":7.39,"peak":8.99,"eave":6.45,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-husleystraat-24-amsterdam",
  name: "Jacob Husleystraat 2–4",
  description: "De gevel aan de waterzijde is circa 8,47 m breed met tuitgevel. Het model heeft 3 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-15_07-39-50_00750/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
