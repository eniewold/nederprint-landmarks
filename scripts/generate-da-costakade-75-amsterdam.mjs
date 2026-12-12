// Da Costakade 75 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012161828",
  origin: [119938.21,487092.93],
  groundHeight: 43.935,
  groundSamplePoints: [[-7.562,1.115],[-7.46,2.625],[-7.665,-0.396],[-8.61,1.186]],
  groundNapM: 0.945,
  parts: [
  {
    vertices: [
      [5.635,-4.038,-0.55],
      [-6.421,-1.999,-0.55],
      [-6.009,4.043,-0.55],
      [6.771,1.882,-0.55],
      [-4.764,-2.279,-0.55],
      [-6.192,1.361,-0.55],
      [6.771,1.882,16.41],
      [-6.009,4.043,16.169],
      [-6.192,1.361,13.287],
      [-6.192,1.361,16.181],
      [-4.855,-0.838,15.938],
      [-4.855,-0.838,16.217],
      [5.635,-4.038,16.422],
      [-6.421,-1.999,13.147],
      [-4.72,-1.253,16.221],
      [-4.764,-2.279,16.226],
    ],
    faces: [
      [4,3,0],
      [4,1,5],
      [3,5,2],
      [3,4,5],
      [2,7,3],
      [6,3,7],
      [8,2,5],
      [8,9,7],
      [2,8,7],
      [9,8,10],
      [10,11,9],
      [3,6,0],
      [12,0,6],
      [13,5,1],
      [5,13,8],
      [11,10,14],
      [13,1,4],
      [4,15,13],
      [15,4,0],
      [0,12,15],
      [15,14,10],
      [10,8,13],
      [13,15,10],
      [7,9,11],
      [12,6,14],
      [14,15,12],
      [7,11,6],
      [14,6,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.01,4.044],[-6.421,-1.998]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.66,0.72],[3.85,5.5,0.65],[6.51,8.17,0.65],[9.18,10.83,0.65],[11.84,13.49,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.13,
    sill: false,
    ledge: 3.18,
    top: {"center":3.03,"width":4.98,"peak":18.06,"eave":13.98,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "da-costakade-75-amsterdam",
  name: "Da Costakade 75",
  description: "De gevel aan de waterzijde is circa 6,06 m breed met tuitgevel. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_10-58-37_00709/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
