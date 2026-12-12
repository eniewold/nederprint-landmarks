// John Fernhouthof 12 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012246411",
  origin: [128409.44,485691.84],
  groundHeight: 43.877,
  groundSamplePoints: [[-4.255,-4.841],[-3.128,-5.831],[-5.383,-3.851],[-4.948,-5.63]],
  groundNapM: 0.887,
  parts: [
  {
    vertices: [
      [1.109,5.81,-0.55],
      [5.62,1.852,-0.55],
      [-1.109,-5.812,-0.55],
      [-5.619,-1.852,-0.55],
      [5.62,1.852,9.681],
      [-5.484,-1.699,-0.55],
      [-3.589,0.46,-0.55],
      [1.59,-2.737,-0.55],
      [1.59,-2.737,9.666],
      [1.59,-2.737,6.798],
      [-2.516,-0.203,9.682],
      [-2.516,-0.203,6.786],
      [-2.516,-0.203,6.707],
      [1.109,5.81,9.704],
      [-5.484,-1.699,6.698],
      [-5.619,-1.852,6.699],
      [-3.589,0.46,9.686],
      [-3.589,0.46,8.147],
      [-1.109,-5.812,6.818],
      [-5.484,-1.699,7.825],
      [-5.242,-1.932,6.705],
      [-5.242,-1.932,7.448],
    ],
    faces: [
      [2,3,5],
      [7,6,0],
      [0,1,7],
      [6,2,5],
      [2,6,7],
      [1,4,9],
      [9,7,1],
      [8,9,4],
      [11,12,9],
      [11,8,10],
      [8,11,9],
      [0,13,4],
      [4,1,0],
      [14,5,3],
      [3,15,14],
      [10,17,11],
      [17,10,16],
      [7,9,2],
      [18,2,9],
      [17,0,6],
      [17,16,13],
      [0,17,13],
      [21,14,20],
      [14,21,19],
      [14,6,5],
      [14,19,17],
      [6,14,17],
      [15,3,2],
      [2,18,15],
      [11,20,12],
      [20,11,21],
      [8,4,10],
      [16,10,13],
      [13,10,4],
      [18,9,12],
      [20,14,15],
      [18,12,20],
      [20,15,18],
      [17,19,21],
      [21,11,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.619,-1.847],[-1.11,-5.807]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.07,0.72],[4.26,6.04,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.68,
    sill: false,
    ledge: 3.59,
  },
];

await canalBuilding(survey, facades, {
  slug: "john-fernhouthof-12-amsterdam",
  name: "John Fernhouthof 12",
  description: "De gevel aan de waterzijde is circa 6,0 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000562/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
