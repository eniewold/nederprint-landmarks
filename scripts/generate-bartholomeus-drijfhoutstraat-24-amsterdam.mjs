// Bartholomeus Drijfhoutstraat 2–4 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012126410",
  origin: [114720.13,488241.13],
  groundHeight: 42.312,
  groundSamplePoints: [[0.28,-11.45],[2.408,-11.41],[-1.847,-11.491],[0.3,-12.5]],
  groundNapM: -0.678,
  parts: [
  {
    vertices: [
      [-4.155,-0.935,-0.55],
      [-5.155,-0.945,-0.55],
      [-5.204,1.486,-0.55],
      [-4.184,1.506,-0.55],
      [-4.359,10.026,-0.55],
      [4.119,10.2,-0.55],
      [4.515,-10.015,-0.55],
      [-3.995,-10.176,-0.55],
      [-0.149,10.112,-0.55],
      [0.244,-10.096,-0.55],
      [-5.155,-0.945,5.469],
      [-4.155,-0.935,6.091],
      [-4.184,1.506,6.102],
      [-5.204,1.486,5.467],
      [-3.995,-10.176,6.077],
      [-0.149,10.112,8.716],
      [-4.359,10.026,6.097],
      [0.244,-10.096,8.714],
      [4.515,-10.015,6.037],
      [4.119,10.2,6.041],
    ],
    faces: [
      [3,1,2],
      [3,4,8],
      [0,5,6],
      [0,9,7],
      [1,3,0],
      [5,3,8],
      [9,0,6],
      [5,0,3],
      [10,1,0],
      [0,11,10],
      [2,13,3],
      [12,3,13],
      [13,2,1],
      [1,10,13],
      [14,0,7],
      [0,14,11],
      [4,16,8],
      [15,8,16],
      [16,4,3],
      [3,12,16],
      [14,7,9],
      [9,17,14],
      [5,19,18],
      [18,6,5],
      [8,15,19],
      [19,5,8],
      [18,9,6],
      [9,18,17],
      [11,14,17],
      [13,10,12],
      [15,16,12],
      [11,17,15],
      [11,12,10],
      [11,15,12],
      [19,15,18],
      [17,18,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.0,-10.181],[4.51,-10.02]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.02,0.72],[4.21,5.95,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.59,
    sill: false,
    ledge: 3.54,
    top: {"center":4.26,"width":7.43,"peak":8.98,"eave":6.44,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "bartholomeus-drijfhoutstraat-24-amsterdam",
  name: "Bartholomeus Drijfhoutstraat 2–4",
  description: "De gevel aan de waterzijde is circa 8,51 m breed met tuitgevel. Het model heeft 3 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-15_07-39-50_00736/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
