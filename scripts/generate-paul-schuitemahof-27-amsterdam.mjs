// Paul Schuitemahof 27 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012135533",
  origin: [128416.38,485620.54],
  groundHeight: 43.172,
  groundSamplePoints: [[-1.584,4.99],[-2.373,5.683]],
  groundNapM: 0.182,
  parts: [
  {
    vertices: [
      [5.928,1.991,-0.55],
      [-1.211,-6.134,-0.55],
      [-5.926,-2.0,-0.55],
      [1.215,6.128,-0.55],
      [-2.716,1.653,-0.55],
      [0.481,-4.207,-0.55],
      [1.215,6.128,13.086],
      [-2.716,1.653,10.106],
      [-2.716,1.653,13.08],
      [-0.021,-0.67,10.277],
      [-0.021,-0.67,13.114],
      [-5.926,-2.0,10.114],
      [5.928,1.991,13.146],
      [-1.211,-6.134,10.415],
      [0.481,-4.207,13.137],
      [0.481,-4.207,10.411],
      [-0.485,-1.623,10.292],
      [-0.485,-1.623,13.116],
      [-0.219,-1.857,10.309],
      [-0.219,-1.857,13.119],
    ],
    faces: [
      [4,3,0],
      [5,1,2],
      [5,4,0],
      [4,5,2],
      [7,3,4],
      [7,8,6],
      [3,7,6],
      [8,7,9],
      [9,10,8],
      [7,4,2],
      [2,11,7],
      [3,6,0],
      [12,0,6],
      [11,2,1],
      [1,13,11],
      [0,12,15],
      [15,5,0],
      [14,15,12],
      [5,15,1],
      [13,1,15],
      [10,9,16],
      [16,17,10],
      [17,16,18],
      [18,19,17],
      [19,18,15],
      [15,14,19],
      [11,13,16],
      [9,7,16],
      [15,18,13],
      [11,16,7],
      [16,13,18],
      [10,17,19],
      [6,8,10],
      [14,12,10],
      [10,19,14],
      [6,10,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.928,1.995],[1.215,6.131]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.08,0.72],[4.27,6.31,0.65],[7.32,9.36,0.65],[10.37,12.42,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.06,
    sill: false,
    ledge: 3.6,
  },
];

await canalBuilding(survey, facades, {
  slug: "paul-schuitemahof-27-amsterdam",
  name: "Paul Schuitemahof 27",
  description: "De gevel aan de waterzijde is circa 6,27 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000567/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
