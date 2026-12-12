// George Sliekerkade 16 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012113984",
  origin: [128747.35,485056.29],
  groundHeight: 44.752,
  groundSamplePoints: [[-4.039,4.299],[-5.542,2.587],[-2.536,6.011],[-4.828,4.991]],
  groundNapM: 1.762,
  parts: [
  {
    vertices: [
      [-6.031,-0.019,-0.55],
      [-0.019,6.829,-0.55],
      [4.356,2.96,-0.55],
      [2.02,0.308,-0.55],
      [5.313,-2.579,-0.55],
      [1.646,-6.76,-0.55],
      [-3.07,3.352,-0.55],
      [2.533,-0.142,-0.55],
      [5.313,-2.579,6.137],
      [2.533,-0.142,6.172],
      [-0.019,6.829,9.004],
      [-3.07,3.352,6.212],
      [-3.07,3.352,9.205],
      [4.356,2.96,8.972],
      [2.02,0.308,9.125],
      [-6.031,-0.019,6.127],
      [1.646,-6.76,6.032],
      [2.533,-0.142,9.121],
      [2.498,-0.256,9.126],
      [2.498,-0.256,6.169],
    ],
    faces: [
      [3,1,2],
      [7,4,5],
      [3,0,6],
      [1,3,6],
      [3,7,5],
      [0,3,5],
      [7,9,8],
      [8,4,7],
      [11,1,6],
      [11,12,10],
      [1,11,10],
      [1,10,13],
      [13,2,1],
      [2,13,3],
      [14,3,13],
      [15,6,0],
      [6,15,11],
      [16,0,5],
      [0,16,15],
      [4,8,16],
      [16,5,4],
      [3,14,9],
      [9,7,3],
      [17,9,14],
      [9,17,19],
      [18,19,17],
      [18,11,19],
      [11,18,12],
      [8,9,19],
      [15,16,19],
      [19,11,15],
      [8,19,16],
      [13,10,14],
      [18,17,14],
      [12,14,10],
      [12,18,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.018,6.832],[-6.03,-0.016]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.78,0.72],[3.97,5.47,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.11,
    sill: false,
    ledge: 3.3,
    top: {"center":4.56,"width":8.03,"peak":9.18,"eave":5.96,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "george-sliekerkade-16-amsterdam",
  name: "George Sliekerkade 16",
  description: "De gevel aan de waterzijde is circa 9,11 m breed met tuitgevel. Het model heeft 3 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_13-46-33_00025/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
