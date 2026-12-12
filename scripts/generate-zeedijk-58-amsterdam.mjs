// Zeedijk 58 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171644",
  origin: [121871.68,487550.47],
  groundHeight: 43.469,
  groundSamplePoints: [[-1.216,4.915],[-4.741,-1.472]],
  groundNapM: 0.479,
  parts: [
  {
    vertices: [
      [-7.032,1.413,-0.55],
      [-4.911,5.512,-0.55],
      [7.144,-1.527,-0.55],
      [7.108,-1.617,-0.55],
      [4.828,-5.437,-0.55],
      [1.338,1.863,-0.55],
      [5.885,-3.668,-0.55],
      [-6.087,3.239,-0.55],
      [-5.356,4.653,-0.55],
      [-4.911,5.512,13.416],
      [-5.356,4.653,13.624],
      [-6.087,3.239,16.176],
      [5.885,-3.668,16.305],
      [7.108,-1.617,12.476],
      [7.144,-1.527,12.322],
      [1.338,1.863,12.202],
      [1.338,1.863,13.441],
      [-7.032,1.413,12.69],
      [4.828,-5.437,12.806],
      [0.091,1.547,13.632],
    ],
    faces: [
      [5,2,3],
      [5,4,0],
      [5,0,7],
      [5,8,1],
      [6,5,3],
      [5,7,8],
      [4,5,6],
      [9,1,8],
      [8,10,9],
      [10,8,7],
      [7,11,10],
      [3,13,6],
      [12,6,13],
      [5,15,2],
      [14,2,15],
      [2,14,3],
      [13,3,14],
      [1,9,15],
      [15,5,1],
      [16,15,9],
      [17,0,4],
      [4,18,17],
      [6,12,18],
      [18,4,6],
      [17,7,0],
      [7,17,11],
      [15,16,19],
      [18,11,17],
      [11,18,12],
      [13,14,15],
      [11,12,19],
      [19,10,11],
      [13,15,12],
      [19,12,15],
      [9,10,19],
      [19,16,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.911,5.509],[-7.031,1.409]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.71,0.72],[4.79,6.9,0.58],[7.8,9.92,0.58],[10.82,12.93,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 13.57,
    sill: true,
    ledge: 4.23,
    top: {"center":2.31,"width":3.54,"peak":15.96,"eave":13.42,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "zeedijk-58-amsterdam",
  name: "Zeedijk 58",
  description: "De gevel aan de waterzijde is circa 4,62 m breed met tuitgevel. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/25/TMX7316010203-001981/pano_0000_000375/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
