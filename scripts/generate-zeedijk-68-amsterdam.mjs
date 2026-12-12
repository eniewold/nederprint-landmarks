// Zeedijk 68 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182377",
  origin: [121862.75,487534.68],
  groundHeight: 44.253,
  groundSamplePoints: [[-4.988,-1.672],[-0.796,5.061]],
  groundNapM: 1.263,
  parts: [
  {
    vertices: [
      [7.038,-1.043,-0.55],
      [4.578,-5.657,-0.55],
      [-7.272,1.219,-0.55],
      [-4.312,5.542,-0.55],
      [6.871,-1.357,-0.55],
      [4.381,-5.543,-0.55],
      [-5.746,3.447,-0.55],
      [-5.746,3.447,17.155],
      [-7.272,1.219,12.994],
      [-4.312,5.542,13.319],
      [4.381,-5.543,13.463],
      [4.578,-5.657,13.213],
      [7.038,-1.043,12.901],
      [6.871,-1.357,13.233],
      [6.871,-1.357,13.44],
      [6.668,-1.263,13.478],
      [2.629,-1.66,17.166],
    ],
    faces: [
      [4,1,5],
      [5,2,6],
      [4,3,0],
      [6,4,5],
      [3,4,6],
      [8,6,2],
      [6,8,7],
      [9,3,6],
      [6,7,9],
      [11,5,1],
      [5,11,10],
      [8,2,5],
      [5,10,8],
      [3,9,12],
      [12,0,3],
      [13,14,15],
      [0,12,4],
      [13,4,12],
      [14,13,12],
      [4,13,11],
      [11,1,4],
      [13,15,11],
      [10,11,15],
      [16,10,15],
      [12,9,15],
      [15,14,12],
      [7,16,9],
      [15,9,16],
      [16,7,8],
      [8,10,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.311,5.539],[-7.273,1.215]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.66,0.72],[3.85,5.49,0.65],[6.5,8.15,0.65],[9.16,10.81,0.65],[11.82,13.47,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.11,
    sill: false,
    ledge: 3.18,
    top: {"center":2.62,"width":4.16,"peak":16.97,"eave":13.96,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "zeedijk-68-amsterdam",
  name: "Zeedijk 68",
  description: "De gevel aan de waterzijde is circa 5,24 m breed met tuitgevel. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/25/TMX7316010203-001981/pano_0000_000373/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
