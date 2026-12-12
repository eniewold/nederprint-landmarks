// Bloemgracht 49 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174017",
  origin: [120556.97,487539.63],
  groundHeight: 43.741,
  groundSamplePoints: [[-2.883,7.875],[-1.62,8.314],[-4.146,7.436],[-3.228,8.867]],
  groundNapM: 0.751,
  parts: [
  {
    vertices: [
      [4.955,-5.701,-0.55],
      [-0.033,-7.55,-0.55],
      [-4.962,5.711,-0.55],
      [0.09,7.47,-0.55],
      [2.302,-6.685,-0.55],
      [-1.926,-2.457,-0.55],
      [-3.174,0.9,-0.55],
      [-2.793,6.466,-0.55],
      [-2.793,6.466,17.139],
      [-4.962,5.711,13.426],
      [-3.174,0.9,13.291],
      [-3.174,0.9,15.089],
      [-1.926,-2.457,13.196],
      [-1.926,-2.457,15.047],
      [4.955,-5.701,12.701],
      [0.09,7.47,12.417],
      [-0.033,-7.55,13.053],
      [2.302,-6.685,17.081],
      [-1.781,0.387,15.088],
      [-1.143,-1.284,15.067],
    ],
    faces: [
      [5,4,1],
      [7,6,2],
      [5,3,0],
      [4,5,0],
      [3,6,7],
      [6,3,5],
      [2,9,7],
      [8,7,9],
      [10,2,6],
      [2,10,9],
      [12,6,5],
      [10,13,11],
      [6,12,10],
      [13,10,12],
      [3,15,0],
      [14,0,15],
      [16,5,1],
      [5,16,12],
      [7,8,15],
      [15,3,7],
      [16,1,4],
      [4,17,16],
      [14,4,0],
      [4,14,17],
      [11,18,10],
      [12,19,13],
      [11,13,18],
      [19,18,13],
      [18,9,10],
      [17,12,16],
      [9,18,8],
      [12,17,19],
      [17,8,18],
      [18,19,17],
      [14,15,8],
      [8,17,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.087,7.479],[-4.965,5.721]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.64,0.72],[3.83,5.46,0.65],[6.47,8.11,0.65],[9.12,10.75,0.65],[11.76,13.39,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.03,
    sill: false,
    ledge: 3.16,
    top: {"center":2.67,"width":4.27,"peak":16.84,"eave":13.88,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "bloemgracht-49-amsterdam",
  name: "Bloemgracht 49",
  description: "De gevel aan de waterzijde is circa 5,35 m breed met tuitgevel. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_00690/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
