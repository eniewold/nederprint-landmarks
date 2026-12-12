// Kadijksplein 5 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170737",
  origin: [122646.4,487019.75],
  groundHeight: 45.356,
  groundSamplePoints: [[-5.209,3.445],[-4.271,4.44],[-6.146,2.45],[-5.973,4.165]],
  groundNapM: 2.366,
  parts: [
  {
    vertices: [
      [3.068,-4.697,-0.55],
      [-5.929,0.401,-0.55],
      [-6.099,0.54,-0.55],
      [-2.349,4.52,-0.55],
      [5.642,-0.155,-0.55],
      [4.442,-2.274,-0.55],
      [-4.178,2.579,-0.55],
      [1.043,2.535,-0.55],
      [4.442,-2.274,13.214],
      [4.442,-2.274,12.44],
      [-0.55,0.537,12.386],
      [-0.55,0.537,13.18],
      [3.068,-4.697,9.067],
      [-5.929,0.401,9.048],
      [-2.349,4.52,9.577],
      [-4.178,2.579,13.156],
      [-6.099,0.54,9.103],
      [1.043,2.535,9.69],
      [5.642,-0.155,12.358],
      [1.043,2.535,12.305],
      [-0.178,1.002,12.367],
    ],
    faces: [
      [7,5,0],
      [6,1,2],
      [7,6,3],
      [5,7,4],
      [7,1,6],
      [1,7,0],
      [10,11,9],
      [8,9,11],
      [9,8,12],
      [0,5,12],
      [9,12,5],
      [13,1,0],
      [0,12,13],
      [14,3,6],
      [6,15,14],
      [13,2,1],
      [2,13,16],
      [3,14,7],
      [17,7,14],
      [17,19,18],
      [4,7,17],
      [17,18,4],
      [16,6,2],
      [6,16,15],
      [4,18,5],
      [9,5,18],
      [10,20,11],
      [19,17,20],
      [15,16,13],
      [11,12,8],
      [11,15,13],
      [12,11,13],
      [14,15,20],
      [20,17,14],
      [11,20,15],
      [9,18,19],
      [20,10,9],
      [9,19,20],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.351,4.509],[-6.101,0.529]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.79,3.53,0.72],[4.73,6.89,0.65],[7.34,9.5,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.42,
    sill: false,
    ledge: 3.78,
    top: {"center":2.73,"width":4.39,"peak":13.01,"eave":10.27,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "kadijksplein-5-amsterdam",
  name: "Kadijksplein 5",
  description: "De gevel aan de waterzijde is circa 5,47 m breed met tuitgevel. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_07-14-50_00077/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
