// Da Costakade 87 · pand 158443 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012158443",
  origin: [119944.97,487029.26],
  groundHeight: 43.99,
  groundSamplePoints: [[-8.163,-2.984],[-8.508,-1.566],[-7.819,-4.403],[-9.184,-3.232]],
  groundNapM: 1.0,
  parts: [
  {
    vertices: [
      [-6.162,-5.505,-0.55],
      [-7.54,0.169,-0.55],
      [5.782,5.405,-0.55],
      [7.908,0.028,-0.55],
      [-7.002,-2.046,-0.55],
      [4.349,4.841,-0.55],
      [6.306,-0.602,-0.55],
      [-4.982,-5.041,-0.55],
      [-7.54,0.169,16.474],
      [-7.002,-2.046,13.554],
      [-7.002,-2.046,16.482],
      [5.782,5.405,12.52],
      [4.349,4.841,16.18],
      [7.908,0.028,12.096],
      [6.306,-0.602,16.188],
      [-4.982,-5.041,16.467],
      [-6.162,-5.505,13.871],
      [-6.066,-1.697,16.46],
      [-6.066,-1.697,15.606],
      [-5.423,-2.84,16.456],
    ],
    faces: [
      [4,1,5],
      [5,2,3],
      [5,7,4],
      [7,0,4],
      [6,5,3],
      [7,5,6],
      [9,1,4],
      [9,10,8],
      [1,9,8],
      [5,12,11],
      [11,2,5],
      [2,11,13],
      [13,3,2],
      [13,6,3],
      [6,13,14],
      [14,7,6],
      [7,14,15],
      [16,0,7],
      [7,15,16],
      [1,8,12],
      [12,5,1],
      [9,4,0],
      [0,16,9],
      [17,18,19],
      [10,9,18],
      [18,17,10],
      [19,9,16],
      [16,15,19],
      [9,19,18],
      [13,11,12],
      [12,14,13],
      [12,8,17],
      [15,14,19],
      [10,17,8],
      [12,19,14],
      [12,17,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-7.54,0.171],[-6.163,-5.503]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.8,0.72],[3.99,5.79,0.65],[6.8,8.59,0.65],[9.6,11.4,0.65],[12.41,14.2,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.84,
    sill: false,
    ledge: 3.32,
    top: {"center":2.92,"width":4.76,"peak":17.52,"eave":14.69,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "da-costakade-87-12158443-amsterdam",
  name: "Da Costakade 87 · pand 158443",
  description: "De gevel aan de waterzijde is circa 5,84 m breed met tuitgevel. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_10-58-37_00976/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
